(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Do="180",wh=0,ll=1,bh=2,Tc=1,Ac=2,Un=3,ti=0,We=1,Ve=2,On=0,qi=1,cn=2,cl=3,hl=4,Eh=5,mi=100,Th=101,Ah=102,Rh=103,Ch=104,Ph=200,Dh=201,Lh=202,Ih=203,Na=204,Ua=205,Nh=206,Uh=207,Fh=208,Oh=209,Bh=210,kh=211,zh=212,Hh=213,Gh=214,Fa=0,Oa=1,Ba=2,Ji=3,ka=4,za=5,Ha=6,Ga=7,Rc=0,Vh=1,Wh=2,jn=0,Cc=1,Pc=2,Dc=3,Lo=4,Lc=5,Ic=6,Nc=7,Uc=300,Zi=301,ji=302,Va=303,Wa=304,Or=306,Ts=1e3,vi=1001,Xa=1002,nn=1003,Xh=1004,zs=1005,Sn=1006,Hr=1007,_i=1008,Tn=1009,Fc=1010,Oc=1011,As=1012,Io=1013,yi=1014,wn=1015,En=1016,No=1017,Uo=1018,Rs=1020,Bc=35902,kc=35899,zc=1021,Hc=1022,gn=1023,Cs=1026,Ps=1027,Fo=1028,Oo=1029,Gc=1030,Bo=1031,ko=1033,gr=33776,vr=33777,_r=33778,xr=33779,Ya=35840,qa=35841,$a=35842,Ka=35843,Ja=36196,Za=37492,ja=37496,Qa=37808,to=37809,eo=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,vo=36283,_o=36284,xo=36285,yo=36286,Yh=3200,qh=3201,Vc=0,$h=1,$n="",we="srgb",Qi="srgb-linear",Ar="linear",Qt="srgb",bi=7680,ul=519,Kh=512,Jh=513,Zh=514,Wc=515,jh=516,Qh=517,tu=518,eu=519,Mo=35044,dl=35048,fl="300 es",bn=2e3,Rr=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gr=Math.PI/180,Cr=180/Math.PI;function Qn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[r&255]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function nu(r,t){return(r%t+t)%t}function Vr(r,t,e){return(1-e)*r+e*t}function Mn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ne(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ns{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const E=Math.sqrt(b),T=Math.atan2(E,p*S);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E}const _=o*S;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wr.copy(this).projectOnVector(t),this.sub(Wr)}reflect(t){return this.sub(Wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new P,pl=new Ns;class zt{constructor(t,e,n,i,s,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],S=i[1],b=i[4],_=i[7],E=i[2],T=i[5],C=i[8];return s[0]=a*v+o*S+l*E,s[3]=a*m+o*b+l*T,s[6]=a*p+o*_+l*C,s[1]=c*v+h*S+u*E,s[4]=c*m+h*b+u*T,s[7]=c*p+h*_+u*C,s[2]=d*v+f*S+g*E,s[5]=d*m+f*b+g*T,s[8]=d*p+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new zt;function Xc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Pr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function iu(){const r=Pr("canvas");return r.style.display="block",r}const ml={};function Ds(r){r in ml||(ml[r]=!0,console.warn(r))}function su(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const gl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ru(){const r={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Qt&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Qi]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),r}const $t=ru();function Bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $i(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ei;class au{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=Pr("canvas")),Ei.width=t.width,Ei.height=t.height;const i=Ei.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Bn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ou=0;class zo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Yr(i[a].image)):s.push(Yr(i[a]))}else s=Yr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Yr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?au.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lu=0;const qr=new P;class Fe extends is{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=vi,i=vi,s=Sn,a=_i,o=gn,l=Tn,c=Fe.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Qn(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qr).x}get height(){return this.source.getSize(qr).y}get depth(){return this.source.getSize(qr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Uc;Fe.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(f+1)/2,E=(p+1)/2,T=(h+d)/4,C=(u+v)/4,D=(g+m)/4;return b>_&&b>E?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=T/n,s=C/n):_>E?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=D/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=C/s,i=D/s),this.set(n,i,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cu extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Fe(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new zo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yc extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hu extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Gs.subVectors(this.max,ls),Ti.subVectors(t.a,ls),Ai.subVectors(t.b,ls),Ri.subVectors(t.c,ls),zn.subVectors(Ai,Ti),Hn.subVectors(Ri,Ai),si.subVectors(Ti,Ri);let e=[0,-zn.z,zn.y,0,-Hn.z,Hn.y,0,-si.z,si.y,zn.z,0,-zn.x,Hn.z,0,-Hn.x,si.z,0,-si.x,-zn.y,zn.x,0,-Hn.y,Hn.x,0,-si.y,si.x,0];return!$r(e,Ti,Ai,Ri,Gs)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,Ti,Ai,Ri,Gs))?!1:(Vs.crossVectors(zn,Hn),e=[Vs.x,Vs.y,Vs.z],$r(e,Ti,Ai,Ri,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Cn=[new P,new P,new P,new P,new P,new P,new P,new P],dn=new P,Hs=new Mi,Ti=new P,Ai=new P,Ri=new P,zn=new P,Hn=new P,si=new P,ls=new P,Gs=new P,Vs=new P,ri=new P;function $r(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ri.fromArray(r,s);const o=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const uu=new Mi,cs=new P,Kr=new P;class ss{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):uu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Kr)),this.expandByPoint(cs.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Pn=new P,Jr=new P,Ws=new P,Gn=new P,Zr=new P,Xs=new P,jr=new P;class qc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jr.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Jr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),o=Gn.dot(this.direction),l=-Gn.dot(Ws),c=Gn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jr).addScaledVector(Ws,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,s){Zr.subVectors(e,t),Xs.subVectors(n,t),jr.crossVectors(Zr,Xs);let a=this.direction.dot(jr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);const l=o*this.direction.dot(Xs.crossVectors(Gn,Xs));if(l<0)return null;const c=o*this.direction.dot(Zr.cross(Gn));if(c<0||l+c>a)return null;const h=-o*Gn.dot(jr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,g,v,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ci.setFromMatrixColumn(t,0).length(),s=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(du,t,fu)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Vn.crossVectors(n,je),Vn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Vn.crossVectors(n,je)),Vn.normalize(),Ys.crossVectors(je,Vn),i[0]=Vn.x,i[4]=Ys.x,i[8]=je.x,i[1]=Vn.y,i[5]=Ys.y,i[9]=je.y,i[2]=Vn.z,i[6]=Ys.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],b=n[7],_=n[11],E=n[15],T=i[0],C=i[4],D=i[8],M=i[12],y=i[1],A=i[5],I=i[9],U=i[13],V=i[2],z=i[6],G=i[10],$=i[14],H=i[3],nt=i[7],dt=i[11],gt=i[15];return s[0]=a*T+o*y+l*V+c*H,s[4]=a*C+o*A+l*z+c*nt,s[8]=a*D+o*I+l*G+c*dt,s[12]=a*M+o*U+l*$+c*gt,s[1]=h*T+u*y+d*V+f*H,s[5]=h*C+u*A+d*z+f*nt,s[9]=h*D+u*I+d*G+f*dt,s[13]=h*M+u*U+d*$+f*gt,s[2]=g*T+v*y+m*V+p*H,s[6]=g*C+v*A+m*z+p*nt,s[10]=g*D+v*I+m*G+p*dt,s[14]=g*M+v*U+m*$+p*gt,s[3]=S*T+b*y+_*V+E*H,s[7]=S*C+b*A+_*z+E*nt,s[11]=S*D+b*I+_*G+E*dt,s[15]=S*M+b*U+_*$+E*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+v*(+e*l*f-e*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,b=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,E=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*S+n*b+i*_+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=S*C,t[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*p+n*l*p)*C,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*C,t[4]=b*C,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*p-e*l*p)*C,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*f+e*l*f)*C,t[8]=_*C,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*C,t[10]=(a*v*s-g*o*s+g*n*c-e*v*c-a*n*p+e*o*p)*C,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=E*C,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*C,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,S=l*c,b=l*h,_=l*u,E=n.x,T=n.y,C=n.z;return i[0]=(1-(v+p))*E,i[1]=(f+_)*E,i[2]=(g-b)*E,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(m+S)*T,i[7]=0,i[8]=(g+b)*C,i[9]=(m-S)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ci.set(i[0],i[1],i[2]).length();const a=Ci.set(i[4],i[5],i[6]).length(),o=Ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);const c=1/s,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=bn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===bn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Rr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=bn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===bn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Rr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new P,fn=new se,du=new P(0,0,0),fu=new P(1,1,1),Vn=new P,Ys=new P,je=new P,_l=new se,xl=new Ns;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pu=0;const yl=new P,Pi=new Ns,Dn=new se,qs=new P,hs=new P,mu=new P,gu=new Ns,Ml=new P(1,0,0),Sl=new P(0,1,0),wl=new P(0,0,1),bl={type:"added"},vu={type:"removed"},Di={type:"childadded",child:null},Qr={type:"childremoved",child:null};class ve extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new P,e=new An,n=new Ns,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new zt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(hs,qs,this.up):Dn.lookAt(qs,hs,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vu),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new P(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new P,Ln=new P,ta=new P,In=new P,Li=new P,Ii=new P,El=new P,ea=new P,na=new P,ia=new P,sa=new ie,ra=new ie,aa=new ie;class hn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pn.subVectors(i,e),Ln.subVectors(n,e),ta.subVectors(t,e);const a=pn.dot(pn),o=pn.dot(Ln),l=pn.dot(ta),c=Ln.dot(Ln),h=Ln.dot(ta),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return sa.setScalar(0),ra.setScalar(0),aa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(sa,s.x),a.addScaledVector(ra,s.y),a.addScaledVector(aa,s.z),a}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Ln.subVectors(t,e),pn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),pn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Li.subVectors(i,n),Ii.subVectors(s,n),ea.subVectors(t,n);const l=Li.dot(ea),c=Ii.dot(ea);if(l<=0&&c<=0)return e.copy(n);na.subVectors(t,i);const h=Li.dot(na),u=Ii.dot(na);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Li,a);ia.subVectors(t,s);const f=Li.dot(ia),g=Ii.dot(ia);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ii,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return El.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(El,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Li,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function oa(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=nu(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=oa(a,s,t+1/3),this.g=oa(a,s,t),this.b=oa(a,s,t-1/3)}return $t.colorSpaceToWorking(this,i),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return $t.workingToColorSpace(Le.copy(this),t),Math.round(Wt(Le.r*255,0,255))*65536+Math.round(Wt(Le.g*255,0,255))*256+Math.round(Wt(Le.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,s=Le.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=we){$t.workingToColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL($s);const n=Vr(Wn.h,$s.h,e),i=Vr(Wn.s,$s.s,e),s=Vr(Wn.l,$s.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Ft;Ft.NAMES=Kc;let _u=0;class Si extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=qi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Ua,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ne extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new P,Ks=new lt;let xu=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mo&&(t.usage=this.usage),t}}class Jc extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zc extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yu=0;const an=new se,la=new ve,Ni=new P,Qe=new Mi,us=new Mi,Re=new P;class Se extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xc(t)?Zc:Jc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Qe.min,us.min),Qe.expandByPoint(Re),Re.addVectors(Qe.max,us.max),Qe.expandByPoint(Re)):(Qe.expandByPoint(us.min),Qe.expandByPoint(us.max))}Qe.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(t,c),Re.add(Ni)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new P,l[D]=new P;const c=new P,h=new P,u=new P,d=new lt,f=new lt,g=new lt,v=new P,m=new P;function p(D,M,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),o[D].add(v),o[M].add(v),o[y].add(v),l[D].add(m),l[M].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,M=S.length;D<M;++D){const y=S[D],A=y.start,I=y.count;for(let U=A,V=A+I;U<V;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const b=new P,_=new P,E=new P,T=new P;function C(D){E.fromBufferAttribute(i,D),T.copy(E);const M=o[D];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);const A=_.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,A)}for(let D=0,M=S.length;D<M;++D){const y=S[D],A=y.start,I=y.count;for(let U=A,V=A+I;U<V;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tl=new se,ai=new qc,Js=new ss,Al=new P,Zs=new P,js=new P,Qs=new P,ca=new P,tr=new P,Rl=new P,er=new P;class Q extends ve{constructor(t=new Se,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){tr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(ca.fromBufferAttribute(u,t),a?tr.addScaledVector(ca,h):tr.addScaledVector(ca.sub(e),h))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),ai.copy(t.ray).recast(t.near),!(Js.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Js,Al)===null||ai.origin.distanceToSquared(Al)>(t.far-t.near)**2))&&(Tl.copy(s).invert(),ai.copy(t.ray).applyMatrix4(Tl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,E=b;_<E;_+=3){const T=o.getX(_),C=o.getX(_+1),D=o.getX(_+2);i=nr(this,p,t,n,c,h,u,T,C,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);i=nr(this,a,t,n,c,h,u,S,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,E=b;_<E;_+=3){const T=_,C=_+1,D=_+2;i=nr(this,p,t,n,c,h,u,T,C,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=m,b=m+1,_=m+2;i=nr(this,a,t,n,c,h,u,S,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Mu(r,t,e,n,i,s,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===ti,o),l===null)return null;er.copy(o),er.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:r}}function nr(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Zs),r.getVertexPosition(l,js),r.getVertexPosition(c,Qs);const h=Mu(r,t,e,n,Zs,js,Qs,Rl);if(h){const u=new P;hn.getBarycoord(Rl,Zs,js,Qs,u),i&&(h.uv=hn.getInterpolatedAttribute(i,o,l,c,u,new lt)),s&&(h.uv1=hn.getInterpolatedAttribute(s,o,l,c,u,new lt)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};hn.getNormal(Zs,js,Qs,d.normal),h.face=d,h.barycoord=u}return h}class Ge extends Se{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(v,m,p,S,b,_,E,T,C,D,M){const y=_/C,A=E/D,I=_/2,U=E/2,V=T/2,z=C+1,G=D+1;let $=0,H=0;const nt=new P;for(let dt=0;dt<G;dt++){const gt=dt*A-U;for(let Vt=0;Vt<z;Vt++){const ae=Vt*y-I;nt[v]=ae*S,nt[m]=gt*b,nt[p]=V,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Vt/C),u.push(1-dt/D),$+=1}}for(let dt=0;dt<D;dt++)for(let gt=0;gt<C;gt++){const Vt=d+gt+z*dt,ae=d+gt+z*(dt+1),he=d+(gt+1)+z*(dt+1),Zt=d+(gt+1)+z*dt;l.push(Vt,ae,Zt),l.push(ae,he,Zt),H+=6}o.addGroup(f,H,M),f+=H,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(r){const t={};for(let e=0;e<r.length;e++){const n=ts(r[e]);for(const i in n)t[i]=n[i]}return t}function Su(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function jc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Ls={clone:ts,merge:He};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qc extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new P,Cl=new lt,Pl=new lt;class Ke extends Qc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Cl,Pl),e.subVectors(Pl,Cl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,Fi=1;class Eu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(Ui,Fi,t,e);i.layers=this.layers,this.add(i);const s=new Ke(Ui,Fi,t,e);s.layers=this.layers,this.add(s);const a=new Ke(Ui,Fi,t,e);a.layers=this.layers,this.add(a);const o=new Ke(Ui,Fi,t,e);o.layers=this.layers,this.add(o);const l=new Ke(Ui,Fi,t,e);l.layers=this.layers,this.add(l);const c=new Ke(Ui,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class th extends Fe{constructor(t=[],e=Zi,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tu extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new th(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ge(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:On});s.uniforms.tEquirect.value=e;const a=new Q(i,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Sn),new Eu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Me extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Au={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Au)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ho{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new Ho(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ru extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mo,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new P;class Dr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Is extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Oi;const ds=new P,Bi=new P,ki=new P,zi=new lt,fs=new lt,eh=new se,ir=new P,ps=new P,sr=new P,Dl=new lt,ua=new lt,Ll=new lt;class Lr extends ve{constructor(t=new Is){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cu(e,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new Dr(n,3,0,!1)),Oi.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=Oi,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-ki.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;rr(ir.set(-.5,-.5,0),ki,a,Bi,i,s),rr(ps.set(.5,-.5,0),ki,a,Bi,i,s),rr(sr.set(.5,.5,0),ki,a,Bi,i,s),Dl.set(0,0),ua.set(1,0),Ll.set(1,1);let o=t.ray.intersectTriangle(ir,ps,sr,!1,ds);if(o===null&&(rr(ps.set(-.5,.5,0),ki,a,Bi,i,s),ua.set(0,1),o=t.ray.intersectTriangle(ir,sr,ps,!1,ds),o===null))return;const l=t.ray.origin.distanceTo(ds);l<t.near||l>t.far||e.push({distance:l,point:ds.clone(),uv:hn.getInterpolation(ds,ir,ps,sr,Dl,ua,Ll,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function rr(r,t,e,n,i,s){zi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(fs.x=s*zi.x-i*zi.y,fs.y=i*zi.x+s*zi.y):fs.copy(zi),r.copy(t),r.x+=fs.x,r.y+=fs.y,r.applyMatrix4(eh)}class Pu extends Fe{constructor(t=null,e=1,n=1,i,s,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends Xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new se,Nl=new se,ar=[],Ul=new Mi,Du=new se,ms=new Q,gs=new ss;class vs extends Q{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Du)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Ul.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Ul)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),gs.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Hi),Nl.multiplyMatrices(n,Hi),ms.matrixWorld=Nl,ms.raycast(t,ar);for(let a=0,o=ar.length;a<o;a++){const l=ar[a];l.instanceId=s,l.object=this,e.push(l)}ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(i*this.count),i,this.count,Fo,wn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const da=new P,Lu=new P,Iu=new zt;class fi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=da.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Iu.getNormalMatrix(t),i=this.coplanarPoint(da).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new ss,Nu=new lt(.5,.5),or=new P;class Go{constructor(t=new fi,e=new fi,n=new fi,i=new fi,s=new fi,a=new fi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],S=s[12],b=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-a,f-h,p-g,E-S).normalize(),i[1].setComponents(c+a,f+h,p+g,E+S).normalize(),i[2].setComponents(c+o,f+u,p+v,E+b).normalize(),i[3].setComponents(c-o,f-u,p-v,E-b).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,p-m,E-_).normalize();else if(i[4].setComponents(c-l,f-d,p-m,E-_).normalize(),e===bn)i[5].setComponents(c+l,f+d,p+m,E+_).normalize();else if(e===Rr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);const e=Nu.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(or.x=i.normal.x>0?t.max.x:t.min.x,or.y=i.normal.y>0?t.max.y:t.min.y,or.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class So extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fl=new se,wo=new qc,lr=new ss,cr=new P;class Ol extends ve{constructor(t=new Se,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=s,t.ray.intersectsSphere(lr)===!1)return;Fl.copy(i).invert(),wo.copy(t.ray).applyMatrix4(Fl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);cr.fromBufferAttribute(u,m),Bl(cr,m,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)cr.fromBufferAttribute(u,g),Bl(cr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Bl(r,t,e,n,i,s,a){const o=wo.distanceSqToPoint(r);if(o<e){const l=new P;wo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class es extends Fe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nh extends Fe{constructor(t,e,n=yi,i,s,a,o=nn,l=nn,c,h=Cs,u=1){if(h!==Cs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ih extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vo extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new P,h=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $e extends Se{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;S(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function S(){const _=new P,E=new P;let T=0;const C=(e-t)/n;for(let D=0;D<=s;D++){const M=[],y=D/s,A=y*(e-t)+t;for(let I=0;I<=i;I++){const U=I/i,V=U*l+o,z=Math.sin(V),G=Math.cos(V);E.x=A*z,E.y=-y*n+m,E.z=A*G,u.push(E.x,E.y,E.z),_.set(z,C,G).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-y),M.push(g++)}v.push(M)}for(let D=0;D<i;D++)for(let M=0;M<s;M++){const y=v[M][D],A=v[M+1][D],I=v[M+1][D+1],U=v[M][D+1];(t>0||M!==0)&&(h.push(y,A,U),T+=3),(e>0||M!==s-1)&&(h.push(A,I,U),T+=3)}c.addGroup(p,T,0),p+=T}function b(_){const E=g,T=new lt,C=new P;let D=0;const M=_===!0?t:e,y=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const A=g;for(let I=0;I<=i;I++){const V=I/i*l+o,z=Math.cos(V),G=Math.sin(V);C.x=M*G,C.y=m*y,C.z=M*z,u.push(C.x,C.y,C.z),d.push(0,y,0),T.x=z*.5+.5,T.y=G*.5*y+.5,f.push(T.x,T.y),g++}for(let I=0;I<i;I++){const U=E+I,V=A+I;_===!0?h.push(V,V+1,U):h.push(V+1,V,U),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class en extends $e{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new en(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Us extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(s.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const b=new P,_=new P,E=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],_),f(e[T+2],E),l(b,_,E,S)}function l(S,b,_,E){const T=E+1,C=[];for(let D=0;D<=T;D++){C[D]=[];const M=S.clone().lerp(_,D/T),y=b.clone().lerp(_,D/T),A=T-D;for(let I=0;I<=A;I++)I===0&&D===T?C[D][I]=M:C[D][I]=M.clone().lerp(y,I/A)}for(let D=0;D<T;D++)for(let M=0;M<2*(T-D)-1;M++){const y=Math.floor(M/2);M%2===0?(d(C[D][y+1]),d(C[D+1][y]),d(C[D][y])):(d(C[D][y+1]),d(C[D+1][y+1]),d(C[D+1][y]))}}function c(S){const b=new P;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(S),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function h(){const S=new P;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const _=m(S)/2/Math.PI+.5,E=p(S)/Math.PI+.5;a.push(_,1-E)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const b=a[S+0],_=a[S+2],E=a[S+4],T=Math.max(b,_,E),C=Math.min(b,_,E);T>.9&&C<.1&&(b<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),E<.2&&(a[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function f(S,b){const _=S*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const S=new P,b=new P,_=new P,E=new P,T=new lt,C=new lt,D=new lt;for(let M=0,y=0;M<s.length;M+=9,y+=6){S.set(s[M+0],s[M+1],s[M+2]),b.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),E.copy(S).add(b).add(_).divideScalar(3);const A=m(E);v(T,y+0,S,A),v(C,y+2,b,A),v(D,y+4,_,A)}}function v(S,b,_,E){E<0&&S.x===1&&(a[b]=S.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.vertices,t.indices,t.radius,t.details)}}class Kn extends Us{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kn(t.radius,t.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new lt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],s=[],a=[],o=new P,l=new se;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Wt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Wt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sh extends kn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uu extends sh{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wo(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const hr=new P,fa=new Wo,pa=new Wo,ma=new Wo;class Ms extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(hr.subVectors(i[0],i[1]).add(i[0]),c=hr);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(hr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=hr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),pa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ma.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ma.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(fa.calc(l),pa.calc(l),ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function Fu(r,t){const e=1-r;return e*e*t}function Ou(r,t){return 2*(1-r)*r*t}function Bu(r,t){return r*r*t}function bs(r,t,e,n){return Fu(r,t)+Ou(r,e)+Bu(r,n)}function ku(r,t){const e=1-r;return e*e*e*t}function zu(r,t){const e=1-r;return 3*e*e*r*t}function Hu(r,t){return 3*(1-r)*r*r*t}function Gu(r,t){return r*r*r*t}function Es(r,t,e,n,i){return ku(r,t)+zu(r,e)+Hu(r,n)+Gu(r,i)}class Vu extends kn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,s.x,a.x,o.x),Es(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wu extends kn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,s.x,a.x,o.x),Es(t,i.y,s.y,a.y,o.y),Es(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xu extends kn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends kn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends kn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(bs(t,i.x,s.x,a.x),bs(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends kn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(bs(t,i.x,s.x,a.x),bs(t,i.y,s.y,a.y),bs(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(kl(o,l.x,c.x,h.x,u.x),kl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new lt().fromArray(i))}return this}}var Ku=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:Ms,CubicBezierCurve:Vu,CubicBezierCurve3:Wu,EllipseCurve:sh,LineCurve:Xu,LineCurve3:Yu,QuadraticBezierCurve:qu,QuadraticBezierCurve3:rh,SplineCurve:$u});class Xo extends Us{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xo(t.radius,t.detail)}}class ei extends Us{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ei(t.radius,t.detail)}}class Ye extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let b=0;b<c;b++){const _=b*u-s;g.push(_,-S,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const b=S+c*p,_=S+c*(p+1),E=S+1+c*(p+1),T=S+1+c*p;f.push(b,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yo extends Se{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new P,g=new lt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const S=p+m,b=S,_=S+n+1,E=S+n+2,T=S+1;o.push(b,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ie extends Se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],b=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(i+T*s)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(i+T*s)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-b),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const b=h[p][S+1],_=h[p][S],E=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&f.push(b,_,T),(p!==n-1||l<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vn extends Se{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,S=(i+1)*f+g;a.push(v,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qo extends Se{constructor(t=new rh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,l=new P,c=new lt;let h=new P;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function v(){for(let b=0;b<e;b++)m(b);m(s===!1?e:0),S(),p()}function m(b){h=t.getPointAt(b/e,h);const _=a.normals[b],E=a.binormals[b];for(let T=0;T<=i;T++){const C=T/i*Math.PI*2,D=Math.sin(C),M=-Math.cos(C);l.x=M*_.x+D*E.x,l.y=M*_.y+D*E.y,l.z=M*_.z+D*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let _=1;_<=i;_++){const E=(i+1)*(b-1)+(_-1),T=(i+1)*b+(_-1),C=(i+1)*b+_,D=(i+1)*(b-1)+_;g.push(E,T,D),g.push(T,C,D)}}function S(){for(let b=0;b<=e;b++)for(let _=0;_<=i;_++)c.x=b/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qo(new Ku[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ju extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mt extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zu extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ju extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fs extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qu extends Fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new se,zl=new P,Hl=new P;class $o{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(zl),Hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hl),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class td extends $o{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Cr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ed extends Fs{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gl=new se,_s=new P,va=new P;class nd extends $o{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Gl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl,n.coordinateSystem,n.reversedDepth)}}class Ce extends Fs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ko extends Qc{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends $o{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sd extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rd extends Fs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class ad extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class od{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Vl(r,t,e,n){const i=ld(n);switch(e){case zc:return r*t;case Fo:return r*t/i.components*i.byteLength;case Oo:return r*t/i.components*i.byteLength;case Gc:return r*t*2/i.components*i.byteLength;case Bo:return r*t*2/i.components*i.byteLength;case Hc:return r*t*3/i.components*i.byteLength;case gn:return r*t*4/i.components*i.byteLength;case ko:return r*t*4/i.components*i.byteLength;case gr:case vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _r:case xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ka:return Math.max(r,16)*Math.max(t,8)/4;case Ya:case $a:return Math.max(r,8)*Math.max(t,8)/2;case Ja:case Za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case po:case mo:case go:return Math.ceil(r/4)*Math.ceil(t/4)*16;case vo:case _o:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xo:case yo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ld(r){switch(r){case Tn:case Fc:return{byteLength:1,components:1};case As:case Oc:case En:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case yi:case Io:case wn:return{byteLength:4,components:1};case Bc:case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Do}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Do);function ah(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function cd(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ef=`uniform bool receiveShadow;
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
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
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
#endif`,cf=`struct PhysicalMaterial {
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
}`,hf=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,Af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Op=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:hd,alphahash_pars_fragment:ud,alphamap_fragment:dd,alphamap_pars_fragment:fd,alphatest_fragment:pd,alphatest_pars_fragment:md,aomap_fragment:gd,aomap_pars_fragment:vd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:yd,beginnormal_vertex:Md,bsdfs:Sd,iridescence_fragment:wd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ad,clipping_planes_vertex:Rd,color_fragment:Cd,color_pars_fragment:Pd,color_pars_vertex:Dd,color_vertex:Ld,common:Id,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:Bd,emissivemap_pars_fragment:kd,colorspace_fragment:zd,colorspace_pars_fragment:Hd,envmap_fragment:Gd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:nf,envmap_vertex:Yd,fog_vertex:qd,fog_pars_vertex:$d,fog_fragment:Kd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:tf,lights_pars_begin:ef,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:af,lights_phong_pars_fragment:of,lights_physical_fragment:lf,lights_physical_pars_fragment:cf,lights_fragment_begin:hf,lights_fragment_maps:uf,lights_fragment_end:df,logdepthbuf_fragment:ff,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:mf,logdepthbuf_vertex:gf,map_fragment:vf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:yf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:Sf,morphinstance_vertex:wf,morphcolor_vertex:bf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Tf,morphtarget_vertex:Af,normal_fragment_begin:Rf,normal_fragment_maps:Cf,normal_pars_fragment:Pf,normal_pars_vertex:Df,normal_vertex:Lf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Of,opaque_fragment:Bf,packing:kf,premultiplied_alpha_fragment:zf,project_vertex:Hf,dithering_fragment:Gf,dithering_pars_fragment:Vf,roughnessmap_fragment:Wf,roughnessmap_pars_fragment:Xf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:qf,shadowmap_vertex:$f,shadowmask_pars_fragment:Kf,skinbase_vertex:Jf,skinning_pars_vertex:Zf,skinning_vertex:jf,skinnormal_vertex:Qf,specularmap_fragment:tp,specularmap_pars_fragment:ep,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:ap,uv_pars_vertex:op,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:fp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:vp,distanceRGBA_vert:_p,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:wp,meshbasic_vert:bp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:Ap,meshmatcap_vert:Rp,meshmatcap_frag:Cp,meshnormal_vert:Pp,meshnormal_frag:Dp,meshphong_vert:Lp,meshphong_frag:Ip,meshphysical_vert:Np,meshphysical_frag:Up,meshtoon_vert:Fp,meshtoon_frag:Op,points_vert:Bp,points_frag:kp,shadow_vert:zp,shadow_frag:Hp,sprite_vert:Gp,sprite_frag:Vp},ot={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},yn={basic:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:He([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:He([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:He([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:He([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:He([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:He([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:He([ot.common,ot.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:He([ot.lights,ot.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};yn.physical={uniforms:He([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ur={r:0,b:0,g:0},li=new An,Wp=new se;function Xp(r,t,e,n,i,s,a){const o=new Ft(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1;const E=g(b);E===null?p(o,l):E&&E.isColor&&(p(E,1),_=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(b,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===Or)?(h===void 0&&(h=new Q(new Ge(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:ts(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),li.copy(_.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(li)),h.material.toneMapped=$t.getTransfer(E.colorSpace)!==Qt,(u!==E||d!==E.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Q(new Ye(2,2),new Ue({name:"BackgroundMaterial",uniforms:ts(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=$t.getTransfer(E.colorSpace)!==Qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(ur,jc(r)),n.buffers.color.setClear(ur.r,ur.g,ur.b,_,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m,dispose:S}}function Yp(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(y,A,I,U,V){let z=!1;const G=u(U,I,A);s!==G&&(s=G,c(s.object)),z=f(y,U,I,V),z&&g(y,U,I,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(y,A,I,U),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,A,I){const U=I.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let z=V[A.id];z===void 0&&(z={},V[A.id]=z);let G=z[U];return G===void 0&&(G=d(l()),z[U]=G),G}function d(y){const A=[],I=[],U=[];for(let V=0;V<e;V++)A[V]=0,I[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,A,I,U){const V=s.attributes,z=A.attributes;let G=0;const $=I.getAttributes();for(const H in $)if($[H].location>=0){const dt=V[H];let gt=z[H];if(gt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),dt===void 0||dt.attribute!==gt||gt&&dt.data!==gt.data)return!0;G++}return s.attributesNum!==G||s.index!==U}function g(y,A,I,U){const V={},z=A.attributes;let G=0;const $=I.getAttributes();for(const H in $)if($[H].location>=0){let dt=z[H];dt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));const gt={};gt.attribute=dt,dt&&dt.data&&(gt.data=dt.data),V[H]=gt,G++}s.attributes=V,s.attributesNum=G,s.index=U}function v(){const y=s.newAttributes;for(let A=0,I=y.length;A<I;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){const I=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;I[y]=1,U[y]===0&&(r.enableVertexAttribArray(y),U[y]=1),V[y]!==A&&(r.vertexAttribDivisor(y,A),V[y]=A)}function S(){const y=s.newAttributes,A=s.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==y[I]&&(r.disableVertexAttribArray(I),A[I]=0)}function b(y,A,I,U,V,z,G){G===!0?r.vertexAttribIPointer(y,A,I,V,z):r.vertexAttribPointer(y,A,I,U,V,z)}function _(y,A,I,U){v();const V=U.attributes,z=I.getAttributes(),G=A.defaultAttributeValues;for(const $ in z){const H=z[$];if(H.location>=0){let nt=V[$];if(nt===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const dt=nt.normalized,gt=nt.itemSize,Vt=t.get(nt);if(Vt===void 0)continue;const ae=Vt.buffer,he=Vt.type,Zt=Vt.bytesPerElement,K=he===r.INT||he===r.UNSIGNED_INT||nt.gpuType===Io;if(nt.isInterleavedBufferAttribute){const j=nt.data,vt=j.stride,Ut=nt.offset;if(j.isInstancedInterleavedBuffer){for(let Tt=0;Tt<H.locationSize;Tt++)p(H.location+Tt,j.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)m(H.location+Tt);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let Tt=0;Tt<H.locationSize;Tt++)b(H.location+Tt,gt/H.locationSize,he,dt,vt*Zt,(Ut+gt/H.locationSize*Tt)*Zt,K)}else{if(nt.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,nt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let j=0;j<H.locationSize;j++)b(H.location+j,gt/H.locationSize,he,dt,gt*Zt,gt/H.locationSize*j*Zt,K)}}else if(G!==void 0){const dt=G[$];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(H.location,dt);break;case 3:r.vertexAttrib3fv(H.location,dt);break;case 4:r.vertexAttrib4fv(H.location,dt);break;default:r.vertexAttrib1fv(H.location,dt)}}}}S()}function E(){D();for(const y in n){const A=n[y];for(const I in A){const U=A[I];for(const V in U)h(U[V].object),delete U[V];delete A[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const A=n[y.id];for(const I in A){const U=A[I];for(const V in U)h(U[V].object),delete U[V];delete A[I]}delete n[y.id]}function C(y){for(const A in n){const I=n[A];if(I[y.id]===void 0)continue;const U=I[y.id];for(const V in U)h(U[V].object),delete U[V];delete I[y.id]}}function D(){M(),a=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function qp(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $p(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==gn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!D)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function Kp(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new fi,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:n,b=S*4;let _=p.clippingState||null;l.value=_,_=h(g,d,b,f);for(let E=0;E!==b;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)a.copy(u[b]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Jp(r){let t=new WeakMap;function e(a,o){return o===Va?a.mapping=Zi:o===Wa&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Va||o===Wa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Tu(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Xi=4,Wl=[.125,.215,.35,.446,.526,.582],gi=20,_a=new Ko,Xl=new Ft;let xa=null,ya=0,Ma=0,Sa=!1;const pi=(1+Math.sqrt(5))/2,Gi=1/pi,Yl=[new P(-pi,Gi,0),new P(pi,Gi,0),new P(-Gi,0,pi),new P(Gi,0,pi),new P(0,pi,-Gi),new P(0,pi,Gi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Zp=new P;class ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=Zp}=s;xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,ya,Ma),this._renderer.xr.enabled=Sa,t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:En,format:gn,colorSpace:Qi,depthBuffer:!1},i=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(s)),this._blurMaterial=Qp(s,t,e)}return i}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,i,s){const l=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xl),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Ne({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new Q(new Ge,v);let p=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,p=!0):(v.color.copy(Xl),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));const E=this._cubeSize;dr(i,_*E,b>2?E:0,E,E),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Zi||t.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Q(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Yl[(i-s-1)%Yl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Q(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let S=0;for(let C=0;C<gi;++C){const D=C/v,M=Math.exp(-D*D/2);p.push(M),C===0?S+=M:C<m&&(S+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const _=this._sizeLods[i],E=3*_*(i>b-Xi?i-b+Xi:0),T=4*(this._cubeSize-_);dr(e,E,T,3*_,2*_),l.setRenderTarget(e),l.render(u,_a)}}function jp(r){const t=[],e=[],n=[];let i=r;const s=r-Xi+1+Wl.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Xi?l=Wl[a-r+Xi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,D=T>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];S.set(M,v*g*T),b.set(d,m*g*T);const y=[T,T,T,T,T,T];_.set(y,p*g*T)}const E=new Se;E.setAttribute("position",new Xe(S,v)),E.setAttribute("uv",new Xe(b,m)),E.setAttribute("faceIndex",new Xe(_,p)),t.push(E),i>Xi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(r,t,e){const n=new un(r,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Qp(r,t,e){const n=new Float32Array(gi),i=new P(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Kl(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Jl(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Jo(){return`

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
	`}function tm(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Va||l===Wa,h=l===Zi||l===ji;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ql(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new ql(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function em(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nm(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let b=0,_=S.length;b<_;b+=3){const E=S[b+0],T=S[b+1],C=S[b+2];d.push(E,T,T,C,C,E)}}else if(g!==void 0){const S=g.array;v=g.version;for(let b=0,_=S.length/3-1;b<_;b+=3){const E=b+0,T=b+1,C=b+2;d.push(E,T,T,C,C,E)}}else return;const m=new(Xc(d)?Zc:Jc)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function im(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rm(r,t,e){const n=new WeakMap,i=new ie;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let E=o.attributes.position.count*_,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*T*4*u),D=new Yc(C,E,T,u);D.type=wn,D.needsUpdate=!0;const M=_*4;for(let A=0;A<u;A++){const I=p[A],U=S[A],V=b[A],z=E*T*4*A;for(let G=0;G<I.count;G++){const $=G*M;g===!0&&(i.fromBufferAttribute(I,G),C[z+$+0]=i.x,C[z+$+1]=i.y,C[z+$+2]=i.z,C[z+$+3]=0),v===!0&&(i.fromBufferAttribute(U,G),C[z+$+4]=i.x,C[z+$+5]=i.y,C[z+$+6]=i.z,C[z+$+7]=0),m===!0&&(i.fromBufferAttribute(V,G),C[z+$+8]=i.x,C[z+$+9]=i.y,C[z+$+10]=i.z,C[z+$+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:D,size:new lt(E,T)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function am(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const oh=new Fe,Zl=new nh(1,1),lh=new Yc,ch=new hu,hh=new th,jl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function rs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=jl[i];if(s===void 0&&(s=new Float32Array(i),jl[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ee(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Te(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Br(r,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function om(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function lm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2fv(this.addr,t),Te(e,t)}}function cm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;r.uniform3fv(this.addr,t),Te(e,t)}}function hm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4fv(this.addr,t),Te(e,t)}}function um(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;nc.set(n),r.uniformMatrix2fv(this.addr,!1,nc),Te(e,n)}}function dm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ec.set(n),r.uniformMatrix3fv(this.addr,!1,ec),Te(e,n)}}function fm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;tc.set(n),r.uniformMatrix4fv(this.addr,!1,tc),Te(e,n)}}function pm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function mm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2iv(this.addr,t),Te(e,t)}}function gm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;r.uniform3iv(this.addr,t),Te(e,t)}}function vm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4iv(this.addr,t),Te(e,t)}}function _m(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function xm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2uiv(this.addr,t),Te(e,t)}}function ym(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;r.uniform3uiv(this.addr,t),Te(e,t)}}function Mm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4uiv(this.addr,t),Te(e,t)}}function Sm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Zl.compareFunction=Wc,s=Zl):s=oh,e.setTexture2D(t||s,i)}function wm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ch,i)}function bm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hh,i)}function Em(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||lh,i)}function Tm(r){switch(r){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return _m;case 36294:return xm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(r,t){r.uniform1fv(this.addr,t)}function Rm(r,t){const e=rs(t,this.size,2);r.uniform2fv(this.addr,e)}function Cm(r,t){const e=rs(t,this.size,3);r.uniform3fv(this.addr,e)}function Pm(r,t){const e=rs(t,this.size,4);r.uniform4fv(this.addr,e)}function Dm(r,t){const e=rs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Lm(r,t){const e=rs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Im(r,t){const e=rs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Nm(r,t){r.uniform1iv(this.addr,t)}function Um(r,t){r.uniform2iv(this.addr,t)}function Fm(r,t){r.uniform3iv(this.addr,t)}function Om(r,t){r.uniform4iv(this.addr,t)}function Bm(r,t){r.uniform1uiv(this.addr,t)}function km(r,t){r.uniform2uiv(this.addr,t)}function zm(r,t){r.uniform3uiv(this.addr,t)}function Hm(r,t){r.uniform4uiv(this.addr,t)}function Gm(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||oh,s[a])}function Vm(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ch,s[a])}function Wm(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||hh,s[a])}function Xm(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||lh,s[a])}function Ym(r){switch(r){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Dm;case 35675:return Lm;case 35676:return Im;case 5124:case 35670:return Nm;case 35667:case 35671:return Um;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return km;case 36295:return zm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}}class Km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function ic(r,t){r.seq.push(t),r.map[t.id]=t}function Jm(r,t,e){const n=r.name,i=n.length;for(wa.lastIndex=0;;){const s=wa.exec(n),a=wa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ic(e,c===void 0?new qm(o,r,t):new $m(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Km(o),ic(e,u)),e=u}}}class yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Jm(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function sc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Zm=37297;let jm=0;function Qm(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const rc=new zt;function t0(r){$t._getMatrix(rc,$t.workingColorSpace,r);const t=`mat3( ${rc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(r)){case Ar:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ac(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Qm(r.getShaderSource(t),o)}else return s}function e0(r,t){const e=t0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n0(r,t){let e;switch(t){case Cc:e="Linear";break;case Pc:e="Reinhard";break;case Dc:e="Cineon";break;case Lo:e="ACESFilmic";break;case Ic:e="AgX";break;case Nc:e="Neutral";break;case Lc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fr=new P;function i0(){$t.getLuminanceCoefficients(fr);const r=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function r0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ss(r){return r!==""}function oc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(r){return r.replace(o0,c0)}const l0=new Map;function c0(r,t){let e=Gt[t];if(e===void 0){const n=l0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bo(e)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(r){return r.replace(h0,u0)}function u0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function d0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function f0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Zi:case ji:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p0(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ji&&(t="ENVMAP_MODE_REFRACTION"),t}function m0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Rc:t="ENVMAP_BLENDING_MULTIPLY";break;case Vh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function g0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function v0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=d0(e),c=f0(e),h=p0(e),u=m0(e),d=g0(e),f=s0(e),g=r0(s),v=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(m=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==jn?n0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),i0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),a=bo(a),a=oc(a,e),a=lc(a,e),o=bo(o),o=oc(o,e),o=lc(o,e),a=cc(a),o=cc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+m+a,_=S+p+o,E=sc(i,i.VERTEX_SHADER,b),T=sc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(A){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",U=i.getShaderInfoLog(E)||"",V=i.getShaderInfoLog(T)||"",z=I.trim(),G=U.trim(),$=V.trim();let H=!0,nt=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,E,T);else{const dt=ac(i,E,"vertex"),gt=ac(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+dt+`
`+gt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||$==="")&&(nt=!1);nt&&(A.diagnostics={runnable:H,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:$,prefix:p}})}i.deleteShader(E),i.deleteShader(T),D=new yr(i,v),M=a0(i,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let _0=0;class x0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y0(t),e.set(t,n)),n}}class y0{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}}function M0(r,t,e,n,i,s,a){const o=new $c,l=new x0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,A,I,U){const V=I.fog,z=U.geometry,G=M.isMeshStandardMaterial?I.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),H=$&&$.mapping===Or?$.image.height:null,nt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const dt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=dt!==void 0?dt.length:0;let Vt=0;z.morphAttributes.position!==void 0&&(Vt=1),z.morphAttributes.normal!==void 0&&(Vt=2),z.morphAttributes.color!==void 0&&(Vt=3);let ae,he,Zt,K;if(nt){const jt=yn[nt];ae=jt.vertexShader,he=jt.fragmentShader}else ae=M.vertexShader,he=M.fragmentShader,l.update(M),Zt=l.getVertexShaderID(M),K=l.getFragmentShaderID(M);const j=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,Tt=U.isBatchedMesh===!0,qt=!!M.map,Pe=!!M.matcap,L=!!$,ue=!!M.aoMap,Bt=!!M.lightMap,Lt=!!M.bumpMap,yt=!!M.normalMap,de=!!M.displacementMap,Mt=!!M.emissiveMap,Ht=!!M.metalnessMap,Ae=!!M.roughnessMap,_e=M.anisotropy>0,R=M.clearcoat>0,x=M.dispersion>0,k=M.iridescence>0,q=M.sheen>0,Z=M.transmission>0,Y=_e&&!!M.anisotropyMap,Et=R&&!!M.clearcoatMap,rt=R&&!!M.clearcoatNormalMap,St=R&&!!M.clearcoatRoughnessMap,wt=k&&!!M.iridescenceMap,it=k&&!!M.iridescenceThicknessMap,ut=q&&!!M.sheenColorMap,Dt=q&&!!M.sheenRoughnessMap,bt=!!M.specularMap,ct=!!M.specularColorMap,kt=!!M.specularIntensityMap,N=Z&&!!M.transmissionMap,st=Z&&!!M.thicknessMap,at=!!M.gradientMap,pt=!!M.alphaMap,tt=M.alphaTest>0,J=!!M.alphaHash,xt=!!M.extensions;let Ot=jn;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ot=r.toneMapping);const oe={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:he,defines:M.defines,customVertexShaderID:Zt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?r.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qi,alphaToCoverage:!!M.alphaToCoverage,map:qt,matcap:Pe,envMap:L,envMapMode:L&&$.mapping,envMapCubeUVHeight:H,aoMap:ue,lightMap:Bt,bumpMap:Lt,normalMap:yt,displacementMap:d&&de,emissiveMap:Mt,normalMapObjectSpace:yt&&M.normalMapType===$h,normalMapTangentSpace:yt&&M.normalMapType===Vc,metalnessMap:Ht,roughnessMap:Ae,anisotropy:_e,anisotropyMap:Y,clearcoat:R,clearcoatMap:Et,clearcoatNormalMap:rt,clearcoatRoughnessMap:St,dispersion:x,iridescence:k,iridescenceMap:wt,iridescenceThicknessMap:it,sheen:q,sheenColorMap:ut,sheenRoughnessMap:Dt,specularMap:bt,specularColorMap:ct,specularIntensityMap:kt,transmission:Z,transmissionMap:N,thicknessMap:st,gradientMap:at,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:pt,alphaTest:tt,alphaHash:J,combine:M.combine,mapUv:qt&&v(M.map.channel),aoMapUv:ue&&v(M.aoMap.channel),lightMapUv:Bt&&v(M.lightMap.channel),bumpMapUv:Lt&&v(M.bumpMap.channel),normalMapUv:yt&&v(M.normalMap.channel),displacementMapUv:de&&v(M.displacementMap.channel),emissiveMapUv:Mt&&v(M.emissiveMap.channel),metalnessMapUv:Ht&&v(M.metalnessMap.channel),roughnessMapUv:Ae&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:Et&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(M.sheenRoughnessMap.channel),specularMapUv:bt&&v(M.specularMap.channel),specularColorMapUv:ct&&v(M.specularColorMap.channel),specularIntensityMapUv:kt&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:st&&v(M.thicknessMap.channel),alphaMapUv:pt&&v(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(yt||_e),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(qt||pt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ot,decodeVideoTexture:qt&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===Qt,decodeVideoTextureEmissive:Mt&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===Qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ve,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&M.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)y.push(A),y.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(S(y,M),b(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const y=g[M.type];let A;if(y){const I=yn[y];A=Ls.clone(I.uniforms)}else A=M.uniforms;return A}function E(M,y){let A;for(let I=0,U=h.length;I<U;I++){const V=h[I];if(V.cacheKey===y){A=V,++A.usedTimes;break}}return A===void 0&&(A=new v0(r,y,M,s),h.push(A)),A}function T(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:D}}function S0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function w0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function uc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function dc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||w0),n.length>1&&n.sort(d||uc),i.length>1&&i.sort(d||uc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function b0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new dc,r.set(n,[a])):i>=s.length?(a=new dc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function E0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function T0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let A0=0;function R0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function C0(r){const t=new E0,e=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,b=0,_=0,E=0,T=0,C=0;c.sort(R0);for(let M=0,y=c.length;M<y;M++){const A=c[M],I=A.color,U=A.intensity,V=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],U);C++}else if(A.isDirectionalLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const $=A.shadow,H=e.get(A);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=A.shadow.matrix,S++}n.directional[f]=G,f++}else if(A.isSpotLight){const G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(I).multiplyScalar(U),G.distance=V,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;const $=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,$.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,A.castShadow){const H=e.get(A);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=z,_++}v++}else if(A.isRectAreaLight){const G=t.get(A);G.color.copy(I).multiplyScalar(U),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=G,m++}else if(A.isPointLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const $=A.shadow,H=e.get(A);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=G,g++}else if(A.isHemisphereLight){const G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(U),G.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=G,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=C,n.version=A0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const b=c[p];if(b.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function fc(r){const t=new C0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function P0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new fc(r),t.set(i,[o])):s>=a.length?(o=new fc(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`;function I0(r,t,e){let n=new Go;const i=new lt,s=new lt,a=new ie,o=new Zu({depthPacking:qh}),l=new ju,c={},h=e.maxTextureSize,u={[ti]:We,[We]:ti,[Ve]:Ve},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:D0,fragmentShader:L0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Q(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(T,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=r.getRenderTarget(),y=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),I=r.state;I.setBlending(On),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==Un&&this.type===Un,V=p===Un&&this.type!==Un;for(let z=0,G=T.length;z<G;z++){const $=T[z],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const nt=H.getFrameExtents();if(i.multiply(nt),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,H.mapSize.y=s.y)),H.map===null||U===!0||V===!0){const gt=this.type!==Un?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new un(i.x,i.y,gt),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const dt=H.getViewportCount();for(let gt=0;gt<dt;gt++){const Vt=H.getViewport(gt);a.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),I.viewport(a),H.updateMatrices($,gt),n=H.getFrustum(),_(C,D,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===Un&&S(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,y,A)};function S(T,C){const D=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new un(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,D,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,D,f,v,null)}function b(T,C,D,M){let y=null;const A=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)y=A;else if(y=D.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=y.uuid,U=C.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let z=V[U];z===void 0&&(z=y.clone(),V[U]=z,C.addEventListener("dispose",E)),y=z}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Un?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=r.properties.get(y);I.light=D}return y}function _(T,C,D,M,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const U=t.update(T),V=T.material;if(Array.isArray(V)){const z=U.groups;for(let G=0,$=z.length;G<$;G++){const H=z[G],nt=V[H.materialIndex];if(nt&&nt.visible){const dt=b(T,nt,M,y);T.onBeforeShadow(r,T,C,D,U,dt,H),r.renderBufferDirect(D,null,U,dt,T,H),T.onAfterShadow(r,T,C,D,U,dt,H)}}}else if(V.visible){const z=b(T,V,M,y);T.onBeforeShadow(r,T,C,D,U,z,null),r.renderBufferDirect(D,null,U,z,T,null),T.onAfterShadow(r,T,C,D,U,z,null)}}const I=T.children;for(let U=0,V=I.length;U<V;U++)_(I[U],C,D,M,y)}function E(T){T.target.removeEventListener("dispose",E);for(const D in c){const M=c[D],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const N0={[Fa]:Oa,[Ba]:Ha,[ka]:Ga,[Ji]:za,[Oa]:Fa,[Ha]:Ba,[Ga]:ka,[za]:Ji};function U0(r,t){function e(){let N=!1;const st=new ie;let at=null;const pt=new ie(0,0,0,0);return{setMask:function(tt){at!==tt&&!N&&(r.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){N=tt},setClear:function(tt,J,xt,Ot,oe){oe===!0&&(tt*=Ot,J*=Ot,xt*=Ot),st.set(tt,J,xt,Ot),pt.equals(st)===!1&&(r.clearColor(tt,J,xt,Ot),pt.copy(st))},reset:function(){N=!1,at=null,pt.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,at=null,pt=null,tt=null;return{setReversed:function(J){if(st!==J){const xt=t.get("EXT_clip_control");J?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),st=J;const Ot=tt;tt=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(J){J?j(r.DEPTH_TEST):vt(r.DEPTH_TEST)},setMask:function(J){at!==J&&!N&&(r.depthMask(J),at=J)},setFunc:function(J){if(st&&(J=N0[J]),pt!==J){switch(J){case Fa:r.depthFunc(r.NEVER);break;case Oa:r.depthFunc(r.ALWAYS);break;case Ba:r.depthFunc(r.LESS);break;case Ji:r.depthFunc(r.LEQUAL);break;case ka:r.depthFunc(r.EQUAL);break;case za:r.depthFunc(r.GEQUAL);break;case Ha:r.depthFunc(r.GREATER);break;case Ga:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pt=J}},setLocked:function(J){N=J},setClear:function(J){tt!==J&&(st&&(J=1-J),r.clearDepth(J),tt=J)},reset:function(){N=!1,at=null,pt=null,tt=null,st=!1}}}function i(){let N=!1,st=null,at=null,pt=null,tt=null,J=null,xt=null,Ot=null,oe=null;return{setTest:function(jt){N||(jt?j(r.STENCIL_TEST):vt(r.STENCIL_TEST))},setMask:function(jt){st!==jt&&!N&&(r.stencilMask(jt),st=jt)},setFunc:function(jt,Rn,_n){(at!==jt||pt!==Rn||tt!==_n)&&(r.stencilFunc(jt,Rn,_n),at=jt,pt=Rn,tt=_n)},setOp:function(jt,Rn,_n){(J!==jt||xt!==Rn||Ot!==_n)&&(r.stencilOp(jt,Rn,_n),J=jt,xt=Rn,Ot=_n)},setLocked:function(jt){N=jt},setClear:function(jt){oe!==jt&&(r.clearStencil(jt),oe=jt)},reset:function(){N=!1,st=null,at=null,pt=null,tt=null,J=null,xt=null,Ot=null,oe=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,b=null,_=null,E=null,T=null,C=new Ft(0,0,0),D=0,M=!1,y=null,A=null,I=null,U=null,V=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=$>=2);let nt=null,dt={};const gt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),ae=new ie().fromArray(gt),he=new ie().fromArray(Vt);function Zt(N,st,at,pt){const tt=new Uint8Array(4),J=r.createTexture();r.bindTexture(N,J),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let xt=0;xt<at;xt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,pt,0,r.RGBA,r.UNSIGNED_BYTE,tt):r.texImage2D(st+xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,tt);return J}const K={};K[r.TEXTURE_2D]=Zt(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=Zt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=Zt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=Zt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(r.DEPTH_TEST),a.setFunc(Ji),Lt(!1),yt(ll),j(r.CULL_FACE),ue(On);function j(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function vt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ut(N,st){return u[N]!==st?(r.bindFramebuffer(N,st),u[N]=st,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Tt(N,st){let at=f,pt=!1;if(N){at=d.get(st),at===void 0&&(at=[],d.set(st,at));const tt=N.textures;if(at.length!==tt.length||at[0]!==r.COLOR_ATTACHMENT0){for(let J=0,xt=tt.length;J<xt;J++)at[J]=r.COLOR_ATTACHMENT0+J;at.length=tt.length,pt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,pt=!0);pt&&r.drawBuffers(at)}function qt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Pe={[mi]:r.FUNC_ADD,[Th]:r.FUNC_SUBTRACT,[Ah]:r.FUNC_REVERSE_SUBTRACT};Pe[Rh]=r.MIN,Pe[Ch]=r.MAX;const L={[Ph]:r.ZERO,[Dh]:r.ONE,[Lh]:r.SRC_COLOR,[Na]:r.SRC_ALPHA,[Bh]:r.SRC_ALPHA_SATURATE,[Fh]:r.DST_COLOR,[Nh]:r.DST_ALPHA,[Ih]:r.ONE_MINUS_SRC_COLOR,[Ua]:r.ONE_MINUS_SRC_ALPHA,[Oh]:r.ONE_MINUS_DST_COLOR,[Uh]:r.ONE_MINUS_DST_ALPHA,[kh]:r.CONSTANT_COLOR,[zh]:r.ONE_MINUS_CONSTANT_COLOR,[Hh]:r.CONSTANT_ALPHA,[Gh]:r.ONE_MINUS_CONSTANT_ALPHA};function ue(N,st,at,pt,tt,J,xt,Ot,oe,jt){if(N===On){v===!0&&(vt(r.BLEND),v=!1);return}if(v===!1&&(j(r.BLEND),v=!0),N!==Eh){if(N!==m||jt!==M){if((p!==mi||_!==mi)&&(r.blendEquation(r.FUNC_ADD),p=mi,_=mi),jt)switch(N){case qi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cn:r.blendFunc(r.ONE,r.ONE);break;case cl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case hl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case qi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,b=null,E=null,T=null,C.set(0,0,0),D=0,m=N,M=jt}return}tt=tt||st,J=J||at,xt=xt||pt,(st!==p||tt!==_)&&(r.blendEquationSeparate(Pe[st],Pe[tt]),p=st,_=tt),(at!==S||pt!==b||J!==E||xt!==T)&&(r.blendFuncSeparate(L[at],L[pt],L[J],L[xt]),S=at,b=pt,E=J,T=xt),(Ot.equals(C)===!1||oe!==D)&&(r.blendColor(Ot.r,Ot.g,Ot.b,oe),C.copy(Ot),D=oe),m=N,M=!1}function Bt(N,st){N.side===Ve?vt(r.CULL_FACE):j(r.CULL_FACE);let at=N.side===We;st&&(at=!at),Lt(at),N.blending===qi&&N.transparent===!1?ue(On):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const pt=N.stencilWrite;o.setTest(pt),pt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(N){y!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),y=N)}function yt(N){N!==wh?(j(r.CULL_FACE),N!==A&&(N===ll?r.cullFace(r.BACK):N===bh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):vt(r.CULL_FACE),A=N}function de(N){N!==I&&(G&&r.lineWidth(N),I=N)}function Mt(N,st,at){N?(j(r.POLYGON_OFFSET_FILL),(U!==st||V!==at)&&(r.polygonOffset(st,at),U=st,V=at)):vt(r.POLYGON_OFFSET_FILL)}function Ht(N){N?j(r.SCISSOR_TEST):vt(r.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=r.TEXTURE0+z-1),nt!==N&&(r.activeTexture(N),nt=N)}function _e(N,st,at){at===void 0&&(nt===null?at=r.TEXTURE0+z-1:at=nt);let pt=dt[at];pt===void 0&&(pt={type:void 0,texture:void 0},dt[at]=pt),(pt.type!==N||pt.texture!==st)&&(nt!==at&&(r.activeTexture(at),nt=at),r.bindTexture(N,st||K[N]),pt.type=N,pt.texture=st)}function R(){const N=dt[nt];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(N){ae.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ae.copy(N))}function Dt(N){he.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function bt(N,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let pt=at.get(N);pt===void 0&&(pt=r.getUniformBlockIndex(st,N.name),at.set(N,pt))}function ct(N,st){const pt=c.get(st).get(N);l.get(st)!==pt&&(r.uniformBlockBinding(st,pt,N.__bindingPointIndex),l.set(st,pt))}function kt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},nt=null,dt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,b=null,_=null,E=null,T=null,C=new Ft(0,0,0),D=0,M=!1,y=null,A=null,I=null,U=null,V=null,ae.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:vt,bindFramebuffer:Ut,drawBuffers:Tt,useProgram:qt,setBlending:ue,setMaterial:Bt,setFlipSided:Lt,setCullFace:yt,setLineWidth:de,setPolygonOffset:Mt,setScissorTest:Ht,activeTexture:Ae,bindTexture:_e,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:wt,texImage3D:it,updateUBOMapping:bt,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:St,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:Y,compressedTexSubImage3D:Et,scissor:ut,viewport:Dt,reset:kt}}function F0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return f?new OffscreenCanvas(R,x):Pr("canvas")}function v(R,x,k){let q=1;const Z=_e(R);if((Z.width>k||Z.height>k)&&(q=k/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(q*Z.width),Et=Math.floor(q*Z.height);u===void 0&&(u=g(Y,Et));const rt=x?g(Y,Et):u;return rt.width=Y,rt.height=Et,rt.getContext("2d").drawImage(R,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+Et+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(R,x,k,q,Z=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=x;if(x===r.RED&&(k===r.FLOAT&&(Y=r.R32F),k===r.HALF_FLOAT&&(Y=r.R16F),k===r.UNSIGNED_BYTE&&(Y=r.R8)),x===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.R8UI),k===r.UNSIGNED_SHORT&&(Y=r.R16UI),k===r.UNSIGNED_INT&&(Y=r.R32UI),k===r.BYTE&&(Y=r.R8I),k===r.SHORT&&(Y=r.R16I),k===r.INT&&(Y=r.R32I)),x===r.RG&&(k===r.FLOAT&&(Y=r.RG32F),k===r.HALF_FLOAT&&(Y=r.RG16F),k===r.UNSIGNED_BYTE&&(Y=r.RG8)),x===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RG8UI),k===r.UNSIGNED_SHORT&&(Y=r.RG16UI),k===r.UNSIGNED_INT&&(Y=r.RG32UI),k===r.BYTE&&(Y=r.RG8I),k===r.SHORT&&(Y=r.RG16I),k===r.INT&&(Y=r.RG32I)),x===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),k===r.UNSIGNED_INT&&(Y=r.RGB32UI),k===r.BYTE&&(Y=r.RGB8I),k===r.SHORT&&(Y=r.RGB16I),k===r.INT&&(Y=r.RGB32I)),x===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),k===r.UNSIGNED_INT&&(Y=r.RGBA32UI),k===r.BYTE&&(Y=r.RGBA8I),k===r.SHORT&&(Y=r.RGBA16I),k===r.INT&&(Y=r.RGBA32I)),x===r.RGB&&(k===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),x===r.RGBA){const Et=Z?Ar:$t.getTransfer(q);k===r.FLOAT&&(Y=r.RGBA32F),k===r.HALF_FLOAT&&(Y=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Y=Et===Qt?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(R,x){let k;return R?x===null||x===yi||x===Rs?k=r.DEPTH24_STENCIL8:x===wn?k=r.DEPTH32F_STENCIL8:x===As&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===yi||x===Rs?k=r.DEPTH_COMPONENT24:x===wn?k=r.DEPTH_COMPONENT32F:x===As&&(k=r.DEPTH_COMPONENT16),k}function E(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==Sn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function T(R){const x=R.target;x.removeEventListener("dispose",T),D(x),x.isVideoTexture&&h.delete(x)}function C(R){const x=R.target;x.removeEventListener("dispose",C),y(x)}function D(R){const x=n.get(R);if(x.__webglInit===void 0)return;const k=R.source,q=d.get(k);if(q){const Z=q[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(R),Object.keys(q).length===0&&d.delete(k)}n.remove(R)}function M(R){const x=n.get(R);r.deleteTexture(x.__webglTexture);const k=R.source,q=d.get(k);delete q[x.__cacheKey],a.memory.textures--}function y(R){const x=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let Z=0;Z<x.__webglFramebuffer[q].length;Z++)r.deleteFramebuffer(x.__webglFramebuffer[q][Z]);else r.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)r.deleteFramebuffer(x.__webglFramebuffer[q]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=R.textures;for(let q=0,Z=k.length;q<Z;q++){const Y=n.get(k[q]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(R)}let A=0;function I(){A=0}function U(){const R=A;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),A+=1,R}function V(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function z(R,x){const k=n.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,R,x);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+x)}function G(R,x){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){K(k,R,x);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+x)}function $(R,x){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){K(k,R,x);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+x)}function H(R,x){const k=n.get(R);if(R.version>0&&k.__version!==R.version){j(k,R,x);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+x)}const nt={[Ts]:r.REPEAT,[vi]:r.CLAMP_TO_EDGE,[Xa]:r.MIRRORED_REPEAT},dt={[nn]:r.NEAREST,[Xh]:r.NEAREST_MIPMAP_NEAREST,[zs]:r.NEAREST_MIPMAP_LINEAR,[Sn]:r.LINEAR,[Hr]:r.LINEAR_MIPMAP_NEAREST,[_i]:r.LINEAR_MIPMAP_LINEAR},gt={[Kh]:r.NEVER,[eu]:r.ALWAYS,[Jh]:r.LESS,[Wc]:r.LEQUAL,[Zh]:r.EQUAL,[tu]:r.GEQUAL,[jh]:r.GREATER,[Qh]:r.NOTEQUAL};function Vt(R,x){if(x.type===wn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Sn||x.magFilter===Hr||x.magFilter===zs||x.magFilter===_i||x.minFilter===Sn||x.minFilter===Hr||x.minFilter===zs||x.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,nt[x.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,nt[x.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,nt[x.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,dt[x.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===nn||x.minFilter!==zs&&x.minFilter!==_i||x.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(R,x){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",T));const q=x.source;let Z=d.get(q);Z===void 0&&(Z={},d.set(q,Z));const Y=V(x);if(Y!==R.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[Y].usedTimes++;const Et=Z[R.__cacheKey];Et!==void 0&&(Z[R.__cacheKey].usedTimes--,Et.usedTimes===0&&M(x)),R.__cacheKey=Y,R.__webglTexture=Z[Y].texture}return k}function he(R,x,k){return Math.floor(Math.floor(R/k)/x)}function Zt(R,x,k,q){const Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,k,q,x.data);else{Y.sort((it,ut)=>it.start-ut.start);let Et=0;for(let it=1;it<Y.length;it++){const ut=Y[Et],Dt=Y[it],bt=ut.start+ut.count,ct=he(Dt.start,x.width,4),kt=he(ut.start,x.width,4);Dt.start<=bt+1&&ct===kt&&he(Dt.start+Dt.count-1,x.width,4)===ct?ut.count=Math.max(ut.count,Dt.start+Dt.count-ut.start):(++Et,Y[Et]=Dt)}Y.length=Et+1;const rt=r.getParameter(r.UNPACK_ROW_LENGTH),St=r.getParameter(r.UNPACK_SKIP_PIXELS),wt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,x.width);for(let it=0,ut=Y.length;it<ut;it++){const Dt=Y[it],bt=Math.floor(Dt.start/4),ct=Math.ceil(Dt.count/4),kt=bt%x.width,N=Math.floor(bt/x.width),st=ct,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,kt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),e.texSubImage2D(r.TEXTURE_2D,0,kt,N,st,at,k,q,x.data)}R.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,St),r.pixelStorei(r.UNPACK_SKIP_ROWS,wt)}}function K(R,x,k){let q=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=r.TEXTURE_3D);const Z=ae(R,x),Y=x.source;e.bindTexture(q,R.__webglTexture,r.TEXTURE0+k);const Et=n.get(Y);if(Y.version!==Et.__version||Z===!0){e.activeTexture(r.TEXTURE0+k);const rt=$t.getPrimaries($t.workingColorSpace),St=x.colorSpace===$n?null:$t.getPrimaries(x.colorSpace),wt=x.colorSpace===$n||rt===St?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let it=v(x.image,!1,i.maxTextureSize);it=Ae(x,it);const ut=s.convert(x.format,x.colorSpace),Dt=s.convert(x.type);let bt=b(x.internalFormat,ut,Dt,x.colorSpace,x.isVideoTexture);Vt(q,x);let ct;const kt=x.mipmaps,N=x.isVideoTexture!==!0,st=Et.__version===void 0||Z===!0,at=Y.dataReady,pt=E(x,it);if(x.isDepthTexture)bt=_(x.format===Ps,x.type),st&&(N?e.texStorage2D(r.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,bt,it.width,it.height,0,ut,Dt,null));else if(x.isDataTexture)if(kt.length>0){N&&st&&e.texStorage2D(r.TEXTURE_2D,pt,bt,kt[0].width,kt[0].height);for(let tt=0,J=kt.length;tt<J;tt++)ct=kt[tt],N?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Dt,ct.data):e.texImage2D(r.TEXTURE_2D,tt,bt,ct.width,ct.height,0,ut,Dt,ct.data);x.generateMipmaps=!1}else N?(st&&e.texStorage2D(r.TEXTURE_2D,pt,bt,it.width,it.height),at&&Zt(x,it,ut,Dt)):e.texImage2D(r.TEXTURE_2D,0,bt,it.width,it.height,0,ut,Dt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,bt,kt[0].width,kt[0].height,it.depth);for(let tt=0,J=kt.length;tt<J;tt++)if(ct=kt[tt],x.format!==gn)if(ut!==null)if(N){if(at)if(x.layerUpdates.size>0){const xt=Vl(ct.width,ct.height,x.format,x.type);for(const Ot of x.layerUpdates){const oe=ct.data.subarray(Ot*xt/ct.data.BYTES_PER_ELEMENT,(Ot+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Ot,ct.width,ct.height,1,ut,oe)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,bt,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,it.depth,ut,Dt,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,bt,ct.width,ct.height,it.depth,0,ut,Dt,ct.data)}else{N&&st&&e.texStorage2D(r.TEXTURE_2D,pt,bt,kt[0].width,kt[0].height);for(let tt=0,J=kt.length;tt<J;tt++)ct=kt[tt],x.format!==gn?ut!==null?N?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,bt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Dt,ct.data):e.texImage2D(r.TEXTURE_2D,tt,bt,ct.width,ct.height,0,ut,Dt,ct.data)}else if(x.isDataArrayTexture)if(N){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,bt,it.width,it.height,it.depth),at)if(x.layerUpdates.size>0){const tt=Vl(it.width,it.height,x.format,x.type);for(const J of x.layerUpdates){const xt=it.data.subarray(J*tt/it.data.BYTES_PER_ELEMENT,(J+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,ut,Dt,xt)}x.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Dt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,ut,Dt,it.data);else if(x.isData3DTexture)N?(st&&e.texStorage3D(r.TEXTURE_3D,pt,bt,it.width,it.height,it.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Dt,it.data)):e.texImage3D(r.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,ut,Dt,it.data);else if(x.isFramebufferTexture){if(st)if(N)e.texStorage2D(r.TEXTURE_2D,pt,bt,it.width,it.height);else{let tt=it.width,J=it.height;for(let xt=0;xt<pt;xt++)e.texImage2D(r.TEXTURE_2D,xt,bt,tt,J,0,ut,Dt,null),tt>>=1,J>>=1}}else if(kt.length>0){if(N&&st){const tt=_e(kt[0]);e.texStorage2D(r.TEXTURE_2D,pt,bt,tt.width,tt.height)}for(let tt=0,J=kt.length;tt<J;tt++)ct=kt[tt],N?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ut,Dt,ct):e.texImage2D(r.TEXTURE_2D,tt,bt,ut,Dt,ct);x.generateMipmaps=!1}else if(N){if(st){const tt=_e(it);e.texStorage2D(r.TEXTURE_2D,pt,bt,tt.width,tt.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Dt,it)}else e.texImage2D(r.TEXTURE_2D,0,bt,ut,Dt,it);m(x)&&p(q),Et.__version=Y.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function j(R,x,k){if(x.image.length!==6)return;const q=ae(R,x),Z=x.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+k);const Y=n.get(Z);if(Z.version!==Y.__version||q===!0){e.activeTexture(r.TEXTURE0+k);const Et=$t.getPrimaries($t.workingColorSpace),rt=x.colorSpace===$n?null:$t.getPrimaries(x.colorSpace),St=x.colorSpace===$n||Et===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const wt=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let J=0;J<6;J++)!wt&&!it?ut[J]=v(x.image[J],!0,i.maxCubemapSize):ut[J]=it?x.image[J].image:x.image[J],ut[J]=Ae(x,ut[J]);const Dt=ut[0],bt=s.convert(x.format,x.colorSpace),ct=s.convert(x.type),kt=b(x.internalFormat,bt,ct,x.colorSpace),N=x.isVideoTexture!==!0,st=Y.__version===void 0||q===!0,at=Z.dataReady;let pt=E(x,Dt);Vt(r.TEXTURE_CUBE_MAP,x);let tt;if(wt){N&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,kt,Dt.width,Dt.height);for(let J=0;J<6;J++){tt=ut[J].mipmaps;for(let xt=0;xt<tt.length;xt++){const Ot=tt[xt];x.format!==gn?bt!==null?N?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,kt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,Ot.width,Ot.height,bt,ct,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,kt,Ot.width,Ot.height,0,bt,ct,Ot.data)}}}else{if(tt=x.mipmaps,N&&st){tt.length>0&&pt++;const J=_e(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,kt,J.width,J.height)}for(let J=0;J<6;J++)if(it){N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ut[J].width,ut[J].height,bt,ct,ut[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,kt,ut[J].width,ut[J].height,0,bt,ct,ut[J].data);for(let xt=0;xt<tt.length;xt++){const oe=tt[xt].image[J].image;N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,oe.width,oe.height,bt,ct,oe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,kt,oe.width,oe.height,0,bt,ct,oe.data)}}else{N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,bt,ct,ut[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,kt,bt,ct,ut[J]);for(let xt=0;xt<tt.length;xt++){const Ot=tt[xt];N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,bt,ct,Ot.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,kt,bt,ct,Ot.image[J])}}}m(x)&&p(r.TEXTURE_CUBE_MAP),Y.__version=Z.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function vt(R,x,k,q,Z,Y){const Et=s.convert(k.format,k.colorSpace),rt=s.convert(k.type),St=b(k.internalFormat,Et,rt,k.colorSpace),wt=n.get(x),it=n.get(k);if(it.__renderTarget=x,!wt.__hasExternalTextures){const ut=Math.max(1,x.width>>Y),Dt=Math.max(1,x.height>>Y);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?e.texImage3D(Z,Y,St,ut,Dt,x.depth,0,Et,rt,null):e.texImage2D(Z,Y,St,ut,Dt,0,Et,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),Mt(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,Z,it.__webglTexture,0,de(x)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,Z,it.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(R,x,k){if(r.bindRenderbuffer(r.RENDERBUFFER,R),x.depthBuffer){const q=x.depthTexture,Z=q&&q.isDepthTexture?q.type:null,Y=_(x.stencilBuffer,Z),Et=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=de(x);Mt(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,Y,x.width,x.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,Y,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,Y,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Et,r.RENDERBUFFER,R)}else{const q=x.textures;for(let Z=0;Z<q.length;Z++){const Y=q[Z],Et=s.convert(Y.format,Y.colorSpace),rt=s.convert(Y.type),St=b(Y.internalFormat,Et,rt,Y.colorSpace),wt=de(x);k&&Mt(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,St,x.width,x.height):Mt(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt,St,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,St,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);const Z=q.__webglTexture,Y=de(x);if(x.depthTexture.format===Cs)Mt(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(x.depthTexture.format===Ps)Mt(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function qt(R){const x=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=q}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?Tt(x.__webglFramebuffer[0],R):Tt(x.__webglFramebuffer,R)}else if(k){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=r.createRenderbuffer(),Ut(x.__webglDepthbuffer[q],R,!1);else{const Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,Y)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Ut(x.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(R,x,k){const q=n.get(R);x!==void 0&&vt(q.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&qt(R)}function L(R){const x=R.texture,k=n.get(R),q=n.get(x);R.addEventListener("dispose",C);const Z=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Et=Z.length>1;if(Et||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=x.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[rt]=[];for(let St=0;St<x.mipmaps.length;St++)k.__webglFramebuffer[rt][St]=r.createFramebuffer()}else k.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)k.__webglFramebuffer[rt]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(Et)for(let rt=0,St=Z.length;rt<St;rt++){const wt=n.get(Z[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&Mt(R)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const St=Z[rt];k.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[rt]);const wt=s.convert(St.format,St.colorSpace),it=s.convert(St.type),ut=b(St.internalFormat,wt,it,St.colorSpace,R.isXRRenderTarget===!0),Dt=de(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,ut,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,k.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Ut(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)vt(k.__webglFramebuffer[rt][St],R,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else vt(k.__webglFramebuffer[rt],R,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(x)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let rt=0,St=Z.length;rt<St;rt++){const wt=Z[rt],it=n.get(wt);let ut=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Vt(ut,wt),vt(k.__webglFramebuffer,R,wt,r.COLOR_ATTACHMENT0+rt,ut,0),m(wt)&&p(ut)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,q.__webglTexture),Vt(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)vt(k.__webglFramebuffer[St],R,x,r.COLOR_ATTACHMENT0,rt,St);else vt(k.__webglFramebuffer,R,x,r.COLOR_ATTACHMENT0,rt,0);m(x)&&p(rt),e.unbindTexture()}R.depthBuffer&&qt(R)}function ue(R){const x=R.textures;for(let k=0,q=x.length;k<q;k++){const Z=x[k];if(m(Z)){const Y=S(R),Et=n.get(Z).__webglTexture;e.bindTexture(Y,Et),p(Y),e.unbindTexture()}}}const Bt=[],Lt=[];function yt(R){if(R.samples>0){if(Mt(R)===!1){const x=R.textures,k=R.width,q=R.height;let Z=r.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=n.get(R),rt=x.length>1;if(rt)for(let wt=0;wt<x.length;wt++)e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const St=R.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<x.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);const it=n.get(x[wt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,it,0)}r.blitFramebuffer(0,0,k,q,0,0,k,q,Z,r.NEAREST),l===!0&&(Bt.length=0,Lt.length=0,Bt.push(r.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Bt.push(Y),Lt.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Lt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<x.length;wt++){e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);const it=n.get(x[wt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,it,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const x=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function de(R){return Math.min(i.maxSamples,R.samples)}function Mt(R){const x=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ht(R){const x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function Ae(R,x){const k=R.colorSpace,q=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Qi&&k!==$n&&($t.getTransfer(k)===Qt?(q!==gn||Z!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Pe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Mt}function O0(r,t){function e(n,i=$n){let s;const a=$t.getTransfer(i);if(n===Tn)return r.UNSIGNED_BYTE;if(n===No)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fc)return r.BYTE;if(n===Oc)return r.SHORT;if(n===As)return r.UNSIGNED_SHORT;if(n===Io)return r.INT;if(n===yi)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===En)return r.HALF_FLOAT;if(n===zc)return r.ALPHA;if(n===Hc)return r.RGB;if(n===gn)return r.RGBA;if(n===Cs)return r.DEPTH_COMPONENT;if(n===Ps)return r.DEPTH_STENCIL;if(n===Fo)return r.RED;if(n===Oo)return r.RED_INTEGER;if(n===Gc)return r.RG;if(n===Bo)return r.RG_INTEGER;if(n===ko)return r.RGBA_INTEGER;if(n===gr||n===vr||n===_r||n===xr)if(a===Qt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===qa||n===$a||n===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Za||n===ja)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===Za)return a===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mo||n===go)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===po)return a===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===_o||n===xo||n===yo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`;class z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ih(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:B0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H0 extends is{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new z0,p={},S=e.getContextAttributes();let b=null,_=null;const E=[],T=[],C=new lt;let D=null;const M=new Ke;M.viewport=new ie;const y=new Ke;y.viewport=new ie;const A=[M,y],I=new ad;let U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=E[K];return j===void 0&&(j=new ha,E[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=E[K];return j===void 0&&(j=new ha,E[K]=j),j.getGripSpace()},this.getHand=function(K){let j=E[K];return j===void 0&&(j=new ha,E[K]=j),j.getHandSpace()};function z(K){const j=T.indexOf(K.inputSource);if(j===-1)return;const vt=E[j];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",$);for(let K=0;K<E.length;K++){const j=T[K];j!==null&&(T[K]=null,E[K].disconnect(j))}U=null,V=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(b),f=null,d=null,u=null,i=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ut=null,Tt=null;S.depth&&(Tt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=S.stencil?Ps:Cs,Ut=S.stencil?Rs:yi);const qt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(qt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new un(d.textureWidth,d.textureHeight,{format:gn,type:Tn,depthTexture:new nh(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new un(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let j=0;j<K.removed.length;j++){const vt=K.removed[j],Ut=T.indexOf(vt);Ut>=0&&(T[Ut]=null,E[Ut].disconnect(vt))}for(let j=0;j<K.added.length;j++){const vt=K.added[j];let Ut=T.indexOf(vt);if(Ut===-1){for(let qt=0;qt<E.length;qt++)if(qt>=T.length){T.push(vt),Ut=qt;break}else if(T[qt]===null){T[qt]=vt,Ut=qt;break}if(Ut===-1)break}const Tt=E[Ut];Tt&&Tt.connect(vt)}}const H=new P,nt=new P;function dt(K,j,vt){H.setFromMatrixPosition(j.matrixWorld),nt.setFromMatrixPosition(vt.matrixWorld);const Ut=H.distanceTo(nt),Tt=j.projectionMatrix.elements,qt=vt.projectionMatrix.elements,Pe=Tt[14]/(Tt[10]-1),L=Tt[14]/(Tt[10]+1),ue=(Tt[9]+1)/Tt[5],Bt=(Tt[9]-1)/Tt[5],Lt=(Tt[8]-1)/Tt[0],yt=(qt[8]+1)/qt[0],de=Pe*Lt,Mt=Pe*yt,Ht=Ut/(-Lt+yt),Ae=Ht*-Lt;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ae),K.translateZ(Ht),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const _e=Pe+Ht,R=L+Ht,x=de-Ae,k=Mt+(Ut-Ae),q=ue*L/R*_e,Z=Bt*L/R*_e;K.projectionMatrix.makePerspective(x,k,q,Z,_e,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function gt(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let j=K.near,vt=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),I.near=y.near=M.near=j,I.far=y.far=M.far=vt,(U!==I.near||V!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,V=I.far),I.layers.mask=K.layers.mask|6,M.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const Ut=K.parent,Tt=I.cameras;gt(I,Ut);for(let qt=0;qt<Tt.length;qt++)gt(Tt[qt],Ut);Tt.length===2?dt(I,M,y):I.projectionMatrix.copy(M.projectionMatrix),Vt(K,I,Ut)};function Vt(K,j,vt){vt===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let ae=null;function he(K,j){if(h=j.getViewerPose(c||a),g=j,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ut=!1;vt.length!==I.cameras.length&&(I.cameras.length=0,Ut=!0);for(let L=0;L<vt.length;L++){const ue=vt[L];let Bt=null;if(f!==null)Bt=f.getViewport(ue);else{const yt=u.getViewSubImage(d,ue);Bt=yt.viewport,L===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let Lt=A[L];Lt===void 0&&(Lt=new Ke,Lt.layers.enable(L),Lt.viewport=new ie,A[L]=Lt),Lt.matrix.fromArray(ue.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(ue.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),L===0&&(I.matrix.copy(Lt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ut===!0&&I.cameras.push(Lt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const L=u.getDepthInformation(vt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<vt.length;L++){const ue=vt[L].camera;if(ue){let Bt=p[ue];Bt||(Bt=new ih,p[ue]=Bt);const Lt=u.getCameraImage(ue);Bt.sourceTexture=Lt}}}}for(let vt=0;vt<E.length;vt++){const Ut=T[vt],Tt=E[vt];Ut!==null&&Tt!==void 0&&Tt.update(Ut,j,c||a)}ae&&ae(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const Zt=new ah;Zt.setAnimationLoop(he),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}}const ci=new An,G0=new se;function V0(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),b=S.envMap,_=S.envMapRotation;b&&(m.envMap.value=b,ci.copy(_),ci.x*=-1,ci.y*=-1,ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(ci)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function W0(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const _=b.program;n.uniformBlockBinding(S,_)}function c(S,b){let _=i[S.id];_===void 0&&(g(S),_=h(S),i[S.id]=_,S.addEventListener("dispose",m));const E=b.program;n.updateUBOMapping(S,E);const T=t.render.frame;s[S.id]!==T&&(d(S),s[S.id]=T)}function h(S){const b=u();S.__bindingPointIndex=b;const _=r.createBuffer(),E=S.__size,T=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,E,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,_),_}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const b=i[S.id],_=S.uniforms,E=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let T=0,C=_.length;T<C;T++){const D=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=D.length;M<y;M++){const A=D[M];if(f(A,T,M,E)===!0){const I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value];let V=0;for(let z=0;z<U.length;z++){const G=U[z],$=v(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,I+V,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(S,b,_,E){const T=S.value,C=b+"_"+_;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const D=E[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return E[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(S){const b=S.uniforms;let _=0;const E=16;for(let C=0,D=b.length;C<D;C++){const M=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,A=M.length;y<A;y++){const I=M[y],U=Array.isArray(I.value)?I.value:[I.value];for(let V=0,z=U.length;V<z;V++){const G=U[V],$=v(G),H=_%E,nt=H%$.boundary,dt=H+nt;_+=nt,dt!==0&&E-dt<$.storage&&(_+=E-dt),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=$.storage}}}const T=_%E;return T>0&&(_+=E-T),S.__size=_,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function p(){for(const S in i)r.deleteBuffer(i[S]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class X0{constructor(t={}){const{canvas:e=iu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=we;let T=0,C=0,D=null,M=-1,y=null;const A=new ie,I=new ie;let U=null;const V=new Ft(0);let z=0,G=e.width,$=e.height,H=1,nt=null,dt=null;const gt=new ie(0,0,G,$),Vt=new ie(0,0,G,$);let ae=!1;const he=new Go;let Zt=!1,K=!1;const j=new se,vt=new P,Ut=new ie,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Pe(){return D===null?H:1}let L=n;function ue(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Do}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){const F="webgl2";if(L=ue(F,w),L===null)throw ue(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Bt,Lt,yt,de,Mt,Ht,Ae,_e,R,x,k,q,Z,Y,Et,rt,St,wt,it,ut,Dt,bt,ct,kt;function N(){Bt=new em(L),Bt.init(),bt=new O0(L,Bt),Lt=new $p(L,Bt,t,bt),yt=new U0(L,Bt),Lt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),de=new sm(L),Mt=new S0,Ht=new F0(L,Bt,yt,Mt,Lt,bt,de),Ae=new Jp(_),_e=new tm(_),R=new cd(L),ct=new Yp(L,R),x=new nm(L,R,de,ct),k=new am(L,x,R,de),it=new rm(L,Lt,Ht),rt=new Kp(Mt),q=new M0(_,Ae,_e,Bt,Lt,ct,rt),Z=new V0(_,Mt),Y=new b0,Et=new P0(Bt),wt=new Xp(_,Ae,_e,yt,k,f,l),St=new I0(_,k,Lt),kt=new W0(L,de,Lt,yt),ut=new qp(L,Bt,de),Dt=new im(L,Bt,de),de.programs=q.programs,_.capabilities=Lt,_.extensions=Bt,_.properties=Mt,_.renderLists=Y,_.shadowMap=St,_.state=yt,_.info=de}N();const st=new H0(_,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(G,$,!1))},this.getSize=function(w){return w.set(G,$)},this.setSize=function(w,F,W=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,$=F,e.width=Math.floor(w*H),e.height=Math.floor(F*H),W===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(G*H,$*H).floor()},this.setDrawingBufferSize=function(w,F,W){G=w,$=F,H=W,e.width=Math.floor(w*W),e.height=Math.floor(F*W),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,F,W,X){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,F,W,X),yt.viewport(A.copy(gt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,F,W,X){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,F,W,X),yt.scissor(I.copy(Vt).multiplyScalar(H).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){yt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,W=!0){let X=0;if(w){let O=!1;if(D!==null){const et=D.texture.format;O=et===ko||et===Bo||et===Oo}if(O){const et=D.texture.type,ht=et===Tn||et===yi||et===As||et===Rs||et===No||et===Uo,_t=wt.getClearColor(),ft=wt.getClearAlpha(),Pt=_t.r,It=_t.g,At=_t.b;ht?(g[0]=Pt,g[1]=It,g[2]=At,g[3]=ft,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Pt,v[1]=It,v[2]=At,v[3]=ft,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),wt.dispose(),Y.dispose(),Et.dispose(),Mt.dispose(),Ae.dispose(),_e.dispose(),k.dispose(),ct.dispose(),kt.dispose(),q.dispose(),st.dispose(),st.removeEventListener("sessionstart",_n),st.removeEventListener("sessionend",nl),ni.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=de.autoReset,F=St.enabled,W=St.autoUpdate,X=St.needsUpdate,O=St.type;N(),de.autoReset=w,St.enabled=F,St.autoUpdate=W,St.needsUpdate=X,St.type=O}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){const F=w.target;F.removeEventListener("dispose",J),xt(F)}function xt(w){Ot(w),Mt.remove(w)}function Ot(w){const F=Mt.get(w).programs;F!==void 0&&(F.forEach(function(W){q.releaseProgram(W)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,W,X,O,et){F===null&&(F=Tt);const ht=O.isMesh&&O.matrixWorld.determinant()<0,_t=vh(w,F,W,X,O);yt.setMaterial(X,ht);let ft=W.index,Pt=1;if(X.wireframe===!0){if(ft=x.getWireframeAttribute(W),ft===void 0)return;Pt=2}const It=W.drawRange,At=W.attributes.position;let Xt=It.start*Pt,ee=(It.start+It.count)*Pt;et!==null&&(Xt=Math.max(Xt,et.start*Pt),ee=Math.min(ee,(et.start+et.count)*Pt)),ft!==null?(Xt=Math.max(Xt,0),ee=Math.min(ee,ft.count)):At!=null&&(Xt=Math.max(Xt,0),ee=Math.min(ee,At.count));const ge=ee-Xt;if(ge<0||ge===1/0)return;ct.setup(O,X,_t,W,ft);let ce,re=ut;if(ft!==null&&(ce=R.get(ft),re=Dt,re.setIndex(ce)),O.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*Pe()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(O.isLine){let Rt=X.linewidth;Rt===void 0&&(Rt=1),yt.setLineWidth(Rt*Pe()),O.isLineSegments?re.setMode(L.LINES):O.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else O.isPoints?re.setMode(L.POINTS):O.isSprite&&re.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Rt=O._multiDrawStarts,fe=O._multiDrawCounts,Kt=O._multiDrawCount,Je=ft?R.get(ft).bytesPerElement:1,wi=Mt.get(X).currentProgram.getUniforms();for(let Ze=0;Ze<Kt;Ze++)wi.setValue(L,"_gl_DrawID",Ze),re.render(Rt[Ze]/Je,fe[Ze])}else if(O.isInstancedMesh)re.renderInstances(Xt,ge,O.count);else if(W.isInstancedBufferGeometry){const Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fe=Math.min(W.instanceCount,Rt);re.renderInstances(Xt,ge,fe)}else re.render(Xt,ge)};function oe(w,F,W){w.transparent===!0&&w.side===Ve&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,ks(w,F,W),w.side=ti,w.needsUpdate=!0,ks(w,F,W),w.side=Ve):ks(w,F,W)}this.compile=function(w,F,W=null){W===null&&(W=w),p=Et.get(W),p.init(F),b.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==W&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const et=O.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){const _t=et[ht];oe(_t,W,O),X.add(_t)}else oe(et,W,O),X.add(et)}),p=b.pop(),X},this.compileAsync=function(w,F,W=null){const X=this.compile(w,F,W);return new Promise(O=>{function et(){if(X.forEach(function(ht){Mt.get(ht).currentProgram.isReady()&&X.delete(ht)}),X.size===0){O(w);return}setTimeout(et,10)}Bt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let jt=null;function Rn(w){jt&&jt(w)}function _n(){ni.stop()}function nl(){ni.start()}const ni=new ah;ni.setAnimationLoop(Rn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){jt=w,st.setAnimationLoop(w),w===null?ni.stop():ni.start()},st.addEventListener("sessionstart",_n),st.addEventListener("sessionend",nl),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,F,D),p=Et.get(w,b.length),p.init(F),b.push(p),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),he.setFromProjectionMatrix(j,bn,F.reversedDepth),K=this.localClippingEnabled,Zt=rt.init(this.clippingPlanes,K),m=Y.get(w,S.length),m.init(),S.push(m),st.enabled===!0&&st.isPresenting===!0){const et=_.xr.getDepthSensingMesh();et!==null&&kr(et,F,-1/0,_.sortObjects)}kr(w,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(nt,dt),qt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,qt&&wt.addToRenderList(m,w),this.info.render.frame++,Zt===!0&&rt.beginShadows();const W=p.state.shadowsArray;St.render(W,w,F),Zt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const et=F.cameras;if(O.length>0)for(let ht=0,_t=et.length;ht<_t;ht++){const ft=et[ht];sl(X,O,w,ft)}qt&&wt.render(w);for(let ht=0,_t=et.length;ht<_t;ht++){const ft=et[ht];il(m,w,ft,ft.viewport)}}else O.length>0&&sl(X,O,w,F),qt&&wt.render(w),il(m,w,F);D!==null&&C===0&&(Ht.updateMultisampleRenderTarget(D),Ht.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(_,w,F),ct.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],Zt===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function kr(w,F,W,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||he.intersectsSprite(w)){X&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);const ht=k.update(w),_t=w.material;_t.visible&&m.push(w,ht,_t,W,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||he.intersectsObject(w))){const ht=k.update(w),_t=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ut.copy(ht.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(j)),Array.isArray(_t)){const ft=ht.groups;for(let Pt=0,It=ft.length;Pt<It;Pt++){const At=ft[Pt],Xt=_t[At.materialIndex];Xt&&Xt.visible&&m.push(w,ht,Xt,W,Ut.z,At)}}else _t.visible&&m.push(w,ht,_t,W,Ut.z,null)}}const et=w.children;for(let ht=0,_t=et.length;ht<_t;ht++)kr(et[ht],F,W,X)}function il(w,F,W,X){const O=w.opaque,et=w.transmissive,ht=w.transparent;p.setupLightsView(W),Zt===!0&&rt.setGlobalState(_.clippingPlanes,W),X&&yt.viewport(A.copy(X)),O.length>0&&Bs(O,F,W),et.length>0&&Bs(et,F,W),ht.length>0&&Bs(ht,F,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function sl(w,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new un(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?En:Tn,minFilter:_i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const et=p.state.transmissionRenderTarget[X.id],ht=X.viewport||A;et.setSize(ht.z*_.transmissionResolutionScale,ht.w*_.transmissionResolutionScale);const _t=_.getRenderTarget(),ft=_.getActiveCubeFace(),Pt=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(V),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),qt&&wt.render(W);const It=_.toneMapping;_.toneMapping=jn;const At=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Zt===!0&&rt.setGlobalState(_.clippingPlanes,X),Bs(w,W,X),Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ee=0,ge=F.length;ee<ge;ee++){const ce=F[ee],re=ce.object,Rt=ce.geometry,fe=ce.material,Kt=ce.group;if(fe.side===Ve&&re.layers.test(X.layers)){const Je=fe.side;fe.side=We,fe.needsUpdate=!0,rl(re,W,X,Rt,fe,Kt),fe.side=Je,fe.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et))}_.setRenderTarget(_t,ft,Pt),_.setClearColor(V,z),At!==void 0&&(X.viewport=At),_.toneMapping=It}function Bs(w,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,et=w.length;O<et;O++){const ht=w[O],_t=ht.object,ft=ht.geometry,Pt=ht.group;let It=ht.material;It.allowOverride===!0&&X!==null&&(It=X),_t.layers.test(W.layers)&&rl(_t,F,W,ft,It,Pt)}}function rl(w,F,W,X,O,et){w.onBeforeRender(_,F,W,X,O,et),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,F,W,X,w,et),O.transparent===!0&&O.side===Ve&&O.forceSinglePass===!1?(O.side=We,O.needsUpdate=!0,_.renderBufferDirect(W,F,X,O,w,et),O.side=ti,O.needsUpdate=!0,_.renderBufferDirect(W,F,X,O,w,et),O.side=Ve):_.renderBufferDirect(W,F,X,O,w,et),w.onAfterRender(_,F,W,X,O,et)}function ks(w,F,W){F.isScene!==!0&&(F=Tt);const X=Mt.get(w),O=p.state.lights,et=p.state.shadowsArray,ht=O.state.version,_t=q.getParameters(w,O.state,et,F,W),ft=q.getProgramCacheKey(_t);let Pt=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?_e:Ae).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",J),Pt=new Map,X.programs=Pt);let It=Pt.get(ft);if(It!==void 0){if(X.currentProgram===It&&X.lightsStateVersion===ht)return ol(w,_t),It}else _t.uniforms=q.getUniforms(w),w.onBeforeCompile(_t,_),It=q.acquireProgram(_t,ft),Pt.set(ft,It),X.uniforms=_t.uniforms;const At=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=rt.uniform),ol(w,_t),X.needsLights=xh(w),X.lightsStateVersion=ht,X.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=It,X.uniformsList=null,It}function al(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=yr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function ol(w,F){const W=Mt.get(w);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function vh(w,F,W,X,O){F.isScene!==!0&&(F=Tt),Ht.resetTextureUnits();const et=F.fog,ht=X.isMeshStandardMaterial?F.environment:null,_t=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qi,ft=(X.isMeshStandardMaterial?_e:Ae).get(X.envMap||ht),Pt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,It=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,Xt=!!W.morphAttributes.normal,ee=!!W.morphAttributes.color;let ge=jn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ge=_.toneMapping);const ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=ce!==void 0?ce.length:0,Rt=Mt.get(X),fe=p.state.lights;if(Zt===!0&&(K===!0||w!==y)){const Oe=w===y&&X.id===M;rt.setState(X,w,Oe)}let Kt=!1;X.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==fe.state.version||Rt.outputColorSpace!==_t||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==ft||X.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Pt||Rt.vertexTangents!==It||Rt.morphTargets!==At||Rt.morphNormals!==Xt||Rt.morphColors!==ee||Rt.toneMapping!==ge||Rt.morphTargetsCount!==re)&&(Kt=!0):(Kt=!0,Rt.__version=X.version);let Je=Rt.currentProgram;Kt===!0&&(Je=ks(X,F,O));let wi=!1,Ze=!1,os=!1;const pe=Je.getUniforms(),sn=Rt.uniforms;if(yt.useProgram(Je.program)&&(wi=!0,Ze=!0,os=!0),X.id!==M&&(M=X.id,Ze=!0),wi||y!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(L,"projectionMatrix",w.projectionMatrix),pe.setValue(L,"viewMatrix",w.matrixWorldInverse);const qe=pe.map.cameraPosition;qe!==void 0&&qe.setValue(L,vt.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&pe.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Ze=!0,os=!0)}if(O.isSkinnedMesh){pe.setOptional(L,O,"bindMatrix"),pe.setOptional(L,O,"bindMatrixInverse");const Oe=O.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),pe.setValue(L,"boneTexture",Oe.boneTexture,Ht))}O.isBatchedMesh&&(pe.setOptional(L,O,"batchingTexture"),pe.setValue(L,"batchingTexture",O._matricesTexture,Ht),pe.setOptional(L,O,"batchingIdTexture"),pe.setValue(L,"batchingIdTexture",O._indirectTexture,Ht),pe.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&pe.setValue(L,"batchingColorTexture",O._colorsTexture,Ht));const rn=W.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&it.update(O,W,Je),(Ze||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,pe.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(sn.envMap.value=ft,sn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),Ze&&(pe.setValue(L,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&_h(sn,os),et&&X.fog===!0&&Z.refreshFogUniforms(sn,et),Z.refreshMaterialUniforms(sn,X,H,$,p.state.transmissionRenderTarget[w.id]),yr.upload(L,al(Rt),sn,Ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(yr.upload(L,al(Rt),sn,Ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(L,"center",O.center),pe.setValue(L,"modelViewMatrix",O.modelViewMatrix),pe.setValue(L,"normalMatrix",O.normalMatrix),pe.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Oe=X.uniformsGroups;for(let qe=0,zr=Oe.length;qe<zr;qe++){const ii=Oe[qe];kt.update(ii,Je),kt.bind(ii,Je)}}return Je}function _h(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function xh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,F,W){const X=Mt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Mt.get(w.texture).__webglTexture=F,Mt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const W=Mt.get(w);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const yh=L.createFramebuffer();this.setRenderTarget=function(w,F=0,W=0){D=w,T=F,C=W;let X=!0,O=null,et=!1,ht=!1;if(w){const ft=Mt.get(w);if(ft.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(ft.__hasExternalTextures)Ht.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const At=w.depthTexture;if(ft.__boundDepthTexture!==At){if(At!==null&&Mt.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}const Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ht=!0);const It=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[F])?O=It[F][W]:O=It[F],et=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?O=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[W]:O=It,A.copy(w.viewport),I.copy(w.scissor),U=w.scissorTest}else A.copy(gt).multiplyScalar(H).floor(),I.copy(Vt).multiplyScalar(H).floor(),U=ae;if(W!==0&&(O=yh),yt.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&yt.drawBuffers(w,O),yt.viewport(A),yt.scissor(I),yt.setScissorTest(U),et){const ft=Mt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,W)}else if(ht){const ft=F;for(let Pt=0;Pt<w.textures.length;Pt++){const It=Mt.get(w.textures[Pt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pt,It.__webglTexture,W,ft)}}else if(w!==null&&W!==0){const ft=Mt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(w,F,W,X,O,et,ht,_t=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){yt.bindFramebuffer(L.FRAMEBUFFER,ft);try{const Pt=w.textures[_t],It=Pt.format,At=Pt.type;if(!Lt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&W>=0&&W<=w.height-O&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(F,W,X,O,bt.convert(It),bt.convert(At),et))}finally{const Pt=D!==null?Mt.get(D).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,F,W,X,O,et,ht,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(F>=0&&F<=w.width-X&&W>=0&&W<=w.height-O){yt.bindFramebuffer(L.FRAMEBUFFER,ft);const Pt=w.textures[_t],It=Pt.format,At=Pt.type;if(!Lt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(F,W,X,O,bt.convert(It),bt.convert(At),0);const ee=D!==null?Mt.get(D).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ee);const ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await su(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Xt),L.deleteSync(ge),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,W=0){const X=Math.pow(2,-W),O=Math.floor(w.image.width*X),et=Math.floor(w.image.height*X),ht=F!==null?F.x:0,_t=F!==null?F.y:0;Ht.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,ht,_t,O,et),yt.unbindTexture()};const Mh=L.createFramebuffer(),Sh=L.createFramebuffer();this.copyTextureToTexture=function(w,F,W=null,X=null,O=0,et=null){et===null&&(O!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let ht,_t,ft,Pt,It,At,Xt,ee,ge;const ce=w.isCompressedTexture?w.mipmaps[et]:w.image;if(W!==null)ht=W.max.x-W.min.x,_t=W.max.y-W.min.y,ft=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,It=W.min.y,At=W.isBox3?W.min.z:0;else{const rn=Math.pow(2,-O);ht=Math.floor(ce.width*rn),_t=Math.floor(ce.height*rn),w.isDataArrayTexture?ft=ce.depth:w.isData3DTexture?ft=Math.floor(ce.depth*rn):ft=1,Pt=0,It=0,At=0}X!==null?(Xt=X.x,ee=X.y,ge=X.z):(Xt=0,ee=0,ge=0);const re=bt.convert(F.format),Rt=bt.convert(F.type);let fe;F.isData3DTexture?(Ht.setTexture3D(F,0),fe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),fe=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Kt=L.getParameter(L.UNPACK_ROW_LENGTH),Je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wi=L.getParameter(L.UNPACK_SKIP_PIXELS),Ze=L.getParameter(L.UNPACK_SKIP_ROWS),os=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,It),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);const pe=w.isDataArrayTexture||w.isData3DTexture,sn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const rn=Mt.get(w),Oe=Mt.get(F),qe=Mt.get(rn.__renderTarget),zr=Mt.get(Oe.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,qe.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,zr.__webglFramebuffer);for(let ii=0;ii<ft;ii++)pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,O,At+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,et,ge+ii)),L.blitFramebuffer(Pt,It,ht,_t,Xt,ee,ht,_t,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||Mt.has(w)){const rn=Mt.get(w),Oe=Mt.get(F);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Mh),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sh);for(let qe=0;qe<ft;qe++)pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,O,At+qe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,O),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.__webglTexture,et,ge+qe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Oe.__webglTexture,et),O!==0?L.blitFramebuffer(Pt,It,ht,_t,Xt,ee,ht,_t,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(fe,et,Xt,ee,ge+qe,Pt,It,ht,_t):L.copyTexSubImage2D(fe,et,Xt,ee,Pt,It,ht,_t);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(fe,et,Xt,ee,ge,ht,_t,ft,re,Rt,ce.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(fe,et,Xt,ee,ge,ht,_t,ft,re,ce.data):L.texSubImage3D(fe,et,Xt,ee,ge,ht,_t,ft,re,Rt,ce):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,Xt,ee,ht,_t,re,Rt,ce.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,Xt,ee,ce.width,ce.height,re,ce.data):L.texSubImage2D(L.TEXTURE_2D,et,Xt,ee,ht,_t,re,Rt,ce);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,os),et===0&&F.generateMipmaps&&L.generateMipmap(fe),yt.unbindTexture()},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Y0=new Ko(-1,1,1,-1,0,1);class q0 extends Se{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const $0=new q0;class Zo{constructor(t){this._mesh=new Q($0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Y0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class K0 extends as{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ls.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Zo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pc extends as{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class J0 extends as{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Z0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new K0(Mr),this.copyPass.material.blending=On,this.clock=new od}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pc!==void 0&&(a instanceof pc?n=!0:a instanceof J0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class j0 extends as{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const Q0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ns extends as{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(s,a,{type:En}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new un(s,a,{type:En});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new un(s,a,{type:En});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=Q0;this.highPassUniforms=Ls.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ls.clone(Mr.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Ne,this._fsQuad=new Zo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ns.BlurDirectionX=new lt(1,0);ns.BlurDirectionY=new lt(0,1);const pr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class tg extends as{constructor(){super(),this.uniforms=Ls.clone(pr.uniforms),this.material=new Ju({name:pr.name,uniforms:this.uniforms,vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader}),this._fsQuad=new Zo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===Qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ki=360,ba=96,mc=1.72,hi={camp:{x:0,z:0,name:"Your Camp"},ranger:{x:8,z:-46,name:"Ranger Station 07"},tower:{x:58,z:-10,name:"Relay Tower 07"},echo:{x:-56,z:-18,name:"The Echo Cabin"},bunker:{x:36,z:-42,name:"The Relay"}},uh={wood:5,stone:3,fiber:2,ember:0,ration:1},Sr={wood:{name:"Wood",short:"WD",color:"#c99762"},stone:{name:"Stone",short:"ST",color:"#b7c0c2"},fiber:{name:"Fiber",short:"FB",color:"#9ec88a"},ember:{name:"Ember",short:"EM",color:"#ffb056"},ration:{name:"Ration",short:"RT",color:"#e5d6ae"}},jo=[{id:"campfire",name:"Campfire",tag:"WARMTH · LIGHT · REST",cost:{wood:5,stone:3,fiber:1},desc:"A warm heart for the camp. Stand near it to recover, or rest here to let the night turn.",hotkey:"1"},{id:"floor",name:"Timber Floor",tag:"FOUNDATION · 4 × 4 M",cost:{wood:3},desc:"Four metres of timber decking. The first mark of a home.",hotkey:"2"},{id:"wall",name:"Cabin Wall",tag:"SHELTER · BLOCKS THE DARK",cost:{wood:4},desc:"A solid four-metre wall. The forest is watching how you build it.",hotkey:"3"},{id:"door",name:"Door Frame",tag:"SHELTER · OPEN PASSAGE",cost:{wood:3,fiber:1},desc:"A timber frame with an open door. Walk through, and let the light in.",hotkey:"4"},{id:"roof",name:"Hipped Roof",tag:"SHELTER · CROWN",cost:{wood:5,fiber:2},desc:"A dark roof to finish the cabin. Large camps leave a deeper impression.",hotkey:"5"},{id:"bed",name:"Camp Bed",tag:"REST · RECOVERY",cost:{wood:3,fiber:4},desc:"A rough cot. Sleep here to advance the night and wake with your strength back.",hotkey:"6"},{id:"lantern",name:"Hanging Lantern",tag:"LIGHT · WARMTH",cost:{wood:1,ember:1},desc:"A small amber light. Keeps a little warmth in the surrounding dark.",hotkey:"7"},{id:"ward",name:"Hush Ward",tag:"PROTECTION · SAFE RADIUS",cost:{stone:4,fiber:2,ember:2},desc:"A humming stone that pushes the Hollow back. The dark will not cross its ring.",hotkey:"8"},{id:"beacon",name:"Echo Beacon",tag:"SIGNAL · RADIO BOOST",cost:{wood:2,stone:2,ember:1},desc:"A copper relay that answers your radio pulse with a wider call.",hotkey:"9"}],ws=jo.reduce((r,t)=>(r[t.id]=t,r),{}),eg={wood:3,stone:2,fiber:2,ember:1},ng={wood:"Gather fallen branches",stone:"Collect loose stones",fiber:"Harvest pale reeds",ember:"Pick embercap mushrooms",ration:"Search the supply crate"},wr={arrival:{id:"arrival",title:"Patient 09 — Intake",source:"A card pinned inside your jacket",kind:"note",meta:"CAMP CLEARING · BEFORE NIGHT 01",body:`SUBJECT: 09. VOLUNTEER ANCHOR.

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

There is no third option. We checked.`}},Ea=["arrival","ranger_note","alpha","tower_tape","beta","echo_note","gamma","relay_note"],Ta=[{title:"THE SIGNAL",line:"The first night is always a question.",tint:"#79d5d2"},{title:"THE REFLECTION",line:"It has started to copy what you build.",tint:"#ffb056"},{title:"THE ECHO",line:"It no longer knows which home is yours.",tint:"#ff7b93"},{title:"THE LISTENING",line:"Every step is becoming a path it can follow.",tint:"#a58cff"},{title:"THE RETURN",line:"The forest has learned the shape of your name.",tint:"#ffcf7c"}];function Ir(r){return Ta[Math.min(r-1,Ta.length-1)]??Ta[0]}const tn={intro:[{speaker:"WREN",text:"You are awake. Good. Do not trust the path behind you. It is already learning it."},{speaker:"WREN",text:"This is Wren. Follow the trail north to Ranger Station 07. Find Echo Core Alpha. Then build a fire and rest."},{speaker:"WREN",text:"One more thing. The forest copies what you do. If you make a home, it will want one too."}],campfire:{speaker:"WREN",text:"A fire. Smart. Stand close to stay warm. Rest at it when you are ready to let the night turn."},shelter:{speaker:"WREN",text:"It is watching you build. Every wall is a sentence in a language it understands."},alpha:{speaker:"WREN",text:"That hum in your hand is a piece of the machine. One core found. Now build a fire and rest. Let the night show you what it learned."},night2:{speaker:"WREN",text:"Look east. The tower was not there a moment ago. It copied the idea of a radio tower from somewhere in your head. Climb it. Find Core Beta."},beta:{speaker:"WREN",text:"Two cores. The forest is building something west of your camp now. A house. It is copying your idea of home. Do not take it as a compliment."},night3:{speaker:"WREN",text:"The Echo Cabin is west of your camp. The third core is inside. After that, the Relay opens to the north-east. Finish this."},gamma:{speaker:"WREN",text:"All three cores. The hatch in the north-east will open now. Whatever it offers you down there, choose with your eyes open."},lowWarmth:{speaker:"WREN",text:"You are going cold. Find heat, or build a fire. The forest takes the cold ones first."},lowHunger:{speaker:"WREN",text:"Eat something. Press G. A starving anchor makes a poor witness."},lowResolve:{speaker:"WREN",text:"Breathe. Do not let it into your head. Stand in the light."},repelled:{speaker:"RADIO",text:"Hollow repelled. Keep moving. It will remember your face."},rescue:{speaker:"WREN",text:"You slipped under. The fire pulled you back. You lost time — and some of what you carried."}},ig={sever:{kicker:"ENDING I — SEVER THE LOOP",title:"THE LONG DAWN",paragraphs:["You drive the three cores into the engine and turn them against each other. For one breath the whole forest holds its shape — every copied wall, every borrowed fire, every table set for someone who never came home.","Then it lets go. The Echo Cabin folds into pine needles. The tower becomes a single, ordinary tree. Far above you, for the first time in years, the sky begins to pale.","Wren is not on the radio anymore. You climb out of the Relay into a grey, wet morning. You do not remember the way back to the clearing. You do not need to. The forest is only a forest now.","Somewhere behind you, a kettle sings. You do not turn around."],lastLine:"You chose to lose the archive, and keep the morning."},become:{kicker:"ENDING II — BECOME THE SIGNAL",title:"THE SIGNAL KEEPS",paragraphs:["You lay your hands on the engine. The cores turn warm, then weightless, then part of you. Wren’s voice fades from the radio like someone setting down a heavy bag.","You feel every path at once. The clearing. The tower. A house with a door on the wrong side. The campfire you built on the first night, burning in a dozen copied rooms, in a dozen copied lives.","The forest settles. The Hollow stop at the edge of the light and wait, patient as furniture. Outside the Relay, a new cabin stands beside your old one. Its windows are lit.","Someone will wake there tomorrow with a flashlight, a radio, and no memory. You will be the voice that guides them. You will be very kind. You will not tell them everything."],lastLine:"You chose to remember everything, and never leave."}},Eo={alpha:"Echo Core Alpha",beta:"Echo Core Beta",gamma:"Echo Core Gamma"},sg=["The forest cannot invent. It can only copy what you show it.","Paths you walk often return as standing stones. Builds you make return as glass echoes.","Each night, trees move and new structures appear where your habits were strongest."];function Nt(r,t,e){return Math.max(t,Math.min(e,r))}function br(r,t,e){return r+(t-r)*e}function rg(r,t,e){const n=Nt((e-r)/(t-r),0,1);return n*n*(3-2*n)}function ke(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mr(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,n=(n^n>>>16)>>>0,n/4294967295}function Aa(r,t,e=1337){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),l=a*a*(3-2*a),c=mr(n,i,e),h=mr(n+1,i,e),u=mr(n,i+1,e),d=mr(n+1,i+1,e);return br(br(c,h,o),br(u,d,o),l)}function gc(r,t){const e=Aa(r*.032+11.3,t*.032+4.7,91)*2.5,n=Aa(r*.085-2.1,t*.085+8.4,47)*.55,i=Aa(r*.016+1.5,t*.016-7.2,13)*1.1;return e+n+i-2.1}function To(r){let t=r%360;return t>180&&(t-=360),t<-180&&(t+=360),t}function me(r,t,e,n){const i=r-e,s=t-n;return Math.hypot(i,s)}function ag(r,t,e,n,i,s){const a=i-e,o=s-n,l=a*a+o*o;if(l===0)return me(r,t,e,n);let c=((r-e)*a+(t-n)*o)/l;return c=Nt(c,0,1),me(r,t,e+a*c,n+o*c)}const Nr={wood:new mt({color:7295033,roughness:.92}),woodLight:new mt({color:9004615,roughness:.9}),woodDark:new mt({color:3877409,roughness:.95}),roof:new mt({color:1844523,roughness:.78,metalness:.12,flatShading:!0}),stone:new mt({color:6055275,roughness:.96,flatShading:!0}),stoneDark:new mt({color:3489091,roughness:.95,flatShading:!0}),metal:new mt({color:4938335,roughness:.48,metalness:.7}),metalDark:new mt({color:1844779,roughness:.55,metalness:.65}),fabric:new mt({color:8217930,roughness:1}),fabricDark:new mt({color:4930094,roughness:1}),paper:new mt({color:14208950,roughness:1,emissive:3352859,emissiveIntensity:.4}),glow:new mt({color:16765578,roughness:.4,emissive:16751421,emissiveIntensity:2.8}),glowSoft:new mt({color:7163439,roughness:.6,emissive:16747051,emissiveIntensity:1.15}),cyan:new mt({color:11072756,roughness:.25,emissive:4381160,emissiveIntensity:2.6}),flameOuter:new Ne({color:16743214,transparent:!0,opacity:.42,blending:cn,depthWrite:!1,toneMapped:!1}),flameInner:new Ne({color:16768402,transparent:!0,opacity:.56,blending:cn,depthWrite:!1,toneMapped:!1}),echoEdge:new mt({color:10351871,emissive:4446190,emissiveIntensity:2.4,roughness:.25})},Vi=new mt({color:532523,emissive:1534854,emissiveIntensity:.9,roughness:.18,metalness:.78,transparent:!0,opacity:.88}),xs=new mt({color:265491,emissive:934487,emissiveIntensity:.65,roughness:.24,metalness:.82,transparent:!0,opacity:.9}),Qo=new mt({color:11992063,emissive:5497590,emissiveIntensity:2.9,roughness:.2,metalness:.3}),Fn=new mt({color:11860223,emissive:4379887,emissiveIntensity:2.7,roughness:.14,metalness:.25,transparent:!0,opacity:.92}),dh={wood:Vi,woodLight:Vi,woodDark:xs,roof:xs,stone:Vi,stoneDark:xs,metal:Vi,metalDark:xs,fabric:Vi,fabricDark:xs,paper:Fn,glow:Fn,glowSoft:Vi,cyan:Fn,flameOuter:Fn,flameInner:Fn,echoEdge:Qo},fh=new Ne({color:6540722,transparent:!0,opacity:.3,depthWrite:!1}),og=new Ne({color:15755868,transparent:!0,opacity:.28,depthWrite:!1}),te=Nr,qn=Qo,lg=Fn;function cg(r){return r==="echo"?dh:Nr}function hg(r,t){const e=t?fh:og;r.traverse(n=>{const i=n;i.isMesh&&(i.material=e)})}function Yt(r,t,e,n,i,s,a,o,l=0,c=0,h=0){const u=new Q(new Ge(t,e,n),i);return u.position.set(s,a,o),u.rotation.set(l,c,h),u.castShadow=!0,u.receiveShadow=!0,r.add(u),u}function Jn(r,t,e,n,i,s,a,o,l,c=0,h=0,u=0){const d=new Q(new $e(t,e,n,i),s);return d.position.set(a,o,l),d.rotation.set(c,h,u),d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}function Ao(r,t,e,n,i,s,a,o=0,l=0,c=0){const h=new Q(new vn(t,e,6,28),n);return h.position.set(i,s,a),h.rotation.set(o,l,c),r.add(h),h}function Ra(r,t,e,n,i,s,a,o=0,l=0){const c=new Q(new ei(t,0),n);return c.scale.y=e,c.position.set(i,s,a),c.rotation.set(o,0,l),r.add(c),c}function be(r,t,e,n,i,s,a,o=0){const l=Yt(r,t,e,n,Qo,i,s,a,0,o,0);l.castShadow=!1,l.receiveShadow=!1}function ug(r,t,e){for(let l=0;l<9;l++){const c=l/9*Math.PI*2,h=new Q(new Kn(.21+l%3*.035,0),e.stone);h.position.set(Math.cos(c)*.66,.14+l%2*.03,Math.sin(c)*.66),h.scale.y=.75,h.rotation.set(l*.7,l*1.3,l*.4),h.castShadow=!0,h.receiveShadow=!0,r.add(h)}if(Jn(r,.5,.56,.06,10,e.stoneDark,0,.06,0),Jn(r,.085,.1,1.28,6,e.woodDark,0,.2,.05,0,.5,Math.PI/2),Jn(r,.08,.095,1.22,6,e.woodDark,.04,.27,-.04,.2,-.7,Math.PI/2),Jn(r,.07,.085,1.05,6,dh.woodDark,-.02,.33,.02,-.55,.15,Math.PI/2),t==="ghost")return;if(t==="echo"){const l=Ra(r,.24,2.2,Fn,0,.7,0,.08,.12),c=Ra(r,.16,1.9,Fn,.2,.58,.1,.2,-.3),h=Ra(r,.14,1.7,Fn,-.17,.55,-.08,-.24,.35);r.userData.spin=[l,c,h],r.userData.kind="echo-campfire";return}const n=Nr.flameOuter,i=Nr.flameInner,s=new Q(new en(.37,1.05,7),n);s.position.set(0,.68,0);const a=new Q(new en(.26,.82,6),n);a.position.set(.16,.58,.08),a.rotation.z=-.22;const o=new Q(new en(.2,.62,6),i);o.position.set(-.03,.55,-.02),s.renderOrder=3,a.renderOrder=3,o.renderOrder=4,r.add(s,a,o),r.userData.flames=[s,a,o],r.userData.kind="campfire"}function dg(r,t,e){for(let n=0;n<4;n++){const i=-1.5+n;Yt(r,3.98,.16,.94,n%2===0?e.wood:e.woodLight,0,.08,i)}Yt(r,3.8,.12,.18,e.woodDark,0,-.02,-1.3),Yt(r,3.8,.12,.18,e.woodDark,0,-.02,1.3),t==="echo"&&(be(r,4.02,.035,.05,0,.172,-1.98),be(r,4.02,.035,.05,0,.172,1.98),be(r,.05,.035,4.02,-1.98,.172,0),be(r,.05,.035,4.02,1.98,.172,0))}function fg(r,t,e){Yt(r,4.04,.22,.28,e.woodDark,0,.2,0),Yt(r,4.04,.24,.28,e.woodDark,0,2.68,0);const n=[.7,.76,.72,.8,.72,.76,.7];let i=-1.98;n.forEach((s,a)=>{const o=i+s/2,l=a===2||a===5?e.woodLight:e.wood;Yt(r,s,2.36,.17,l,o,1.44,.02+a%2*.012),i+=s+.035}),Yt(r,.11,2.85,.24,e.woodDark,-.28,1.48,.115,0,0,.64),t==="echo"&&(be(r,4.06,.045,.03,0,2.83,.16),be(r,.045,2.62,.03,-1.97,1.44,.16),be(r,.045,2.62,.03,1.97,1.44,.16))}function pg(r,t,e){Yt(r,.28,2.86,.32,e.woodDark,-1.87,1.47,0),Yt(r,.28,2.86,.32,e.woodDark,1.87,1.47,0),Yt(r,4.04,.34,.34,e.woodDark,0,2.72,0),Yt(r,3.44,.12,.2,e.woodLight,0,2.5,.02);const n=new Me;n.position.set(-1.68,0,.06),n.rotation.y=-1.12,Yt(n,1.42,2.3,.11,e.wood,.71,1.3,0),Yt(n,.1,2.25,.14,e.woodDark,1.36,1.3,.02),Yt(n,1.25,.12,.14,e.woodDark,.71,2.35,.02),Yt(n,1.25,.12,.14,e.woodDark,.71,.3,.02);const i=new Q(new Ie(.065,8,6),e.metal);i.position.set(1.2,1.3,.1),n.add(i),r.add(n),t==="echo"&&(be(r,.05,2.55,.04,-1.7,1.5,.18),be(r,.05,2.55,.04,1.7,1.5,.18))}function mg(r,t,e){Yt(r,4.72,.16,4.72,e.woodDark,0,.08,0);const n=new Q(new en(3.32,1.45,4),e.roof);n.rotation.y=Math.PI/4,n.position.y=.86,n.castShadow=!0,n.receiveShadow=!0,r.add(n);const i=new Q(new Ie(.11,8,6),t==="echo"?e.echoEdge:e.metalDark);i.position.y=1.64,r.add(i),t==="echo"&&(be(r,4.76,.045,.05,0,.17,-2.32),be(r,4.76,.045,.05,0,.17,2.32),be(r,.05,.045,4.76,-2.32,.17,0),be(r,.05,.045,4.76,2.32,.17,0))}function gg(r,t,e){[[-.9,-.42],[.9,-.42],[-.9,.42],[.9,.42]].forEach(([i,s])=>Yt(r,.11,.36,.11,e.woodDark,i,.18,s)),Yt(r,2.06,.18,1.04,e.woodDark,0,.37,0),Yt(r,1.92,.17,.9,e.fabric,0,.55,0),Yt(r,1.08,.09,.94,e.fabricDark,.4,.655,0),Yt(r,.46,.14,.62,e.paper,-.67,.69,0,0,.05,0),Yt(r,.09,.86,1.04,e.woodDark,-1.04,.62,0),t==="echo"&&(be(r,2.08,.035,.04,0,.47,-.53),be(r,2.08,.035,.04,0,.47,.53))}function vg(r,t,e){Jn(r,.06,.1,2.45,6,e.woodDark,0,1.225,0),Yt(r,.82,.08,.08,e.woodDark,.34,2.42,0),Yt(r,.07,.38,.07,e.metalDark,.66,2.27,0),Jn(r,.04,.2,.16,6,e.metalDark,.66,2,0),Yt(r,.25,.34,.25,e.glow,.66,1.77,0),Yt(r,.31,.06,.31,e.metalDark,.66,1.57,0),Yt(r,.045,.4,.045,e.metalDark,.52,1.77,-.12),Yt(r,.045,.4,.045,e.metalDark,.8,1.77,-.12),Yt(r,.045,.4,.045,e.metalDark,.52,1.77,.12),Yt(r,.045,.4,.045,e.metalDark,.8,1.77,.12),Yt(r,.5,.08,.5,e.stone,0,.04,0),r.userData.kind="lantern",t==="echo"&&be(r,.03,2.4,.03,.1,1.24,.08)}function _g(r,t,e){[[.58,.22,0,.24],[.42,.42,.04,.62],[.32,.35,-.03,.98]].forEach(([o,l,c,h],u)=>{const d=new Q(new Kn(o,0),e.stone);d.position.set(c,h,.03*u),d.scale.y=l*2.2,d.rotation.set(.2*u,.6*u,.1),d.castShadow=!0,r.add(d)}),Yt(r,.34,.8,.34,e.stoneDark,0,1.22,0,.02,.2,.02);const i=new Q(new ei(.28,0),e.cyan);i.scale.y=1.5,i.position.set(0,2,0),r.add(i);const s=Ao(r,.56,.026,e.echoEdge,0,1.98,0,Math.PI/2,0,.15),a=Ao(r,.72,.018,e.echoEdge,0,1.96,0,Math.PI/2+.4,.3,0);r.userData.spin=[i,s,a],r.userData.kind="ward",t==="echo"&&(be(r,.04,1.9,.04,-.52,1.1,.1,.1),be(r,.04,1.9,.04,.52,1.1,-.1,.1))}function xg(r,t,e){for(let s=0;s<3;s++){const a=s/3*Math.PI*2+.4,o=Jn(r,.045,.06,1.75,5,e.metalDark,Math.cos(a)*.34,.72,Math.sin(a)*.34);o.rotation.z=Math.cos(a)*.28,o.rotation.x=-Math.sin(a)*.28}Jn(r,.055,.08,2.4,6,e.metal,0,2,0),Yt(r,.34,.42,.26,e.metalDark,0,.78,.2),Yt(r,.22,.15,.03,e.cyan,0,.85,.34);const n=Ao(r,.4,.035,e.metal,0,2.65,0,Math.PI/2,0,0);r.add(n);const i=new Q(new Ie(.15,12,10),e.cyan);i.position.set(0,3.25,0),r.add(i),Yt(r,.035,.72,.035,e.metalDark,.12,3.02,.04),r.userData.spin=[i],r.userData.kind="beacon",t==="echo"&&be(r,.03,2.4,.03,.12,2,.12)}function Ca(r,t){const e=new Me,n=cg(t);switch(r){case"campfire":ug(e,t,n);break;case"floor":dg(e,t,n);break;case"wall":fg(e,t,n);break;case"door":pg(e,t,n);break;case"roof":mg(e,t,n);break;case"bed":gg(e,t,n);break;case"lantern":vg(e,t,n);break;case"ward":_g(e,t,n);break;case"beacon":xg(e,t,n);break}return t==="ghost"&&(e.traverse(i=>{const s=i;s.isMesh&&(s.material=fh,s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=5)}),e.userData.isGhost=!0),e}function vc(r){switch(r){case"campfire":return{w:1.45,d:1.45,blocking:!0};case"floor":return{w:4,d:4,blocking:!1};case"wall":return{w:4,d:.4,blocking:!0};case"door":return{w:4,d:.4,blocking:!1};case"roof":return{w:4.4,d:4.4,blocking:!1};case"bed":return{w:2.05,d:1.05,blocking:!0};case"lantern":return{w:.4,d:.4,blocking:!1};case"ward":return{w:1.2,d:1.2,blocking:!0};case"beacon":return{w:1,d:1,blocking:!0}}}let Pa=null;function Yi(){if(Pa)return Pa;const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,0.78)"),e.addColorStop(.5,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new es(r);return n.colorSpace=we,Pa=n,n}function ph(r,t={}){const i=document.createElement("canvas");i.width=768,i.height=320;const s=i.getContext("2d"),a=t.bg??"#0d1718",o=t.fg??"#e5d9bb",l=t.accent??"#e2a45b";s.fillStyle=a,s.fillRect(0,0,768,320);for(let d=0;d<700;d++)s.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,s.fillRect(Math.random()*768,Math.random()*320,Math.random()*90+10,Math.random()*2+1);s.strokeStyle=t.border??"rgba(226,164,91,0.55)",s.lineWidth=5,s.strokeRect(16,16,736,288),s.strokeStyle="rgba(229,217,187,0.16)",s.lineWidth=2,s.strokeRect(28,28,712,264),s.textAlign="center",s.textBaseline="middle";const c=r[0]??"",h=r[1]??"";if(s.fillStyle=l,s.fillRect(768/2-44,54,88,4),s.fillStyle=o,s.font="700 86px Cinzel, Georgia, serif",s.fillText(c,768/2,142,648),h){s.fillStyle=l,s.font='600 36px "Barlow Condensed", "Arial Narrow", sans-serif';const d=h.toUpperCase().split("");s.fillText(d.join(" "),768/2,232,658)}const u=new es(i);return u.colorSpace=we,u.anisotropy=4,u}function Ro(r){const n=document.createElement("canvas");n.width=640,n.height=360;const i=n.getContext("2d");if(i.fillStyle=r==="wall"?"#02080b":"#041216",i.fillRect(0,0,640,360),r==="wall"){const c=i.createLinearGradient(0,0,0,360);c.addColorStop(0,"rgba(41,189,214,0.12)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,640,360),i.textAlign="center",i.fillStyle="#c9fbff",i.shadowColor="#45d9f0",i.shadowBlur=26,i.font="700 112px Cinzel, Georgia, serif",i.fillText("AFTERLIGHT",640/2,160,600),i.shadowBlur=12,i.font='600 30px "Barlow Condensed", sans-serif',i.fillStyle="#6ce2f2",i.fillText("M E M O R Y   A N C H O R   ·   0 9",640/2,238),i.fillStyle="rgba(108,226,242,0.4)",i.fillRect(120,272,400,2),i.font='500 20px "IBM Plex Mono", monospace',i.fillStyle="rgba(160,236,244,0.7)",i.fillText("BLACKPINE FOREST  //  LOOP ACTIVE  //  03 CORES",640/2,312);const h=new es(n);return h.colorSpace=we,h}i.strokeStyle="rgba(89,208,226,0.11)",i.lineWidth=1;for(let c=0;c<640;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,360),i.stroke();for(let c=0;c<360;c+=32)i.beginPath(),i.moveTo(0,c),i.lineTo(640,c),i.stroke();const s={tower:["RELAY TOWER 07",["SIGNAL LOCK: 87.6 MHz","MEMORY DENSITY: 0.82","ECHO SOURCE: UNKNOWN"]],relay:["AFTERLIGHT // ENGINE",["CORES: 0 / 3","ANCHOR STABILITY: 61%","SUBJECT 09: AWAKE"]],terminal:["MEMORY ENGINE",["SELECT PROCESS","> SEVER LOOP","> BECOME SIGNAL"]]},[a,o]=s[r]??s.terminal;i.fillStyle="#8cecf5",i.shadowColor="#40d4e8",i.shadowBlur=12,i.font='700 40px "IBM Plex Mono", monospace',i.fillText(a,34,62),i.shadowBlur=0,i.fillStyle="rgba(140,236,245,0.8)",i.font='500 24px "IBM Plex Mono", monospace',o.forEach((c,h)=>{i.fillText(c,34,118+h*42)}),i.strokeStyle="#ffb056",i.lineWidth=3,i.beginPath();for(let c=30;c<610;c+=5){const h=292+Math.sin(c*.04)*18*Math.sin(c*.011)+Math.sin(c*.17)*6;c===30?i.moveTo(c,h):i.lineTo(c,h)}i.stroke(),r==="terminal"&&(i.strokeStyle="rgba(255,176,86,0.75)",i.lineWidth=2,i.strokeRect(26,78,588,174),i.fillStyle="#ffb056",i.fillRect(46,98,12,22));const l=new es(n);return l.colorSpace=we,l.anisotropy=4,l}function yg(){const r=document.createElement("canvas");r.width=256,r.height=64;const t=r.getContext("2d");t.fillStyle="#0b0e0e",t.fillRect(0,0,256,64),t.fillStyle="#d49a3f";for(let n=-64;n<300;n+=56)t.beginPath(),t.moveTo(n,64),t.lineTo(n+28,64),t.lineTo(n+76,0),t.lineTo(n+48,0),t.closePath(),t.fill();for(let n=0;n<240;n++)t.fillStyle=`rgba(0,0,0,${Math.random()*.35})`,t.fillRect(Math.random()*256,Math.random()*64,Math.random()*14+2,Math.random()*3+1);const e=new es(r);return e.colorSpace=we,e.wrapS=Ts,e.wrapT=Ts,e}const Ur=-42,ui=new P(0,Ur,320),Yn={minX:-6.35,maxX:6.35,minZ:316.25,maxZ:323.95},ln=new mt({color:5265756,roughness:.93}),xi=new mt({color:2173229,roughness:.95}),Zn=new mt({color:6845045,roughness:.9}),mh=new mt({color:16742251,emissive:16724772,emissiveIntensity:2.8,roughness:.4}),_c=new mt({color:16764554,emissive:16751429,emissiveIntensity:1.5,roughness:.5}),Wi=new mt({color:10023413,emissive:4183527,emissiveIntensity:1.8,roughness:.4}),Mg=new mt({color:14866621,emissive:7298364,emissiveIntensity:.5,roughness:1,side:Ve}),Da=new mt({color:5193265,roughness:.93}),xc=new mt({color:6508605,roughness:.92}),yc=new mt({color:3484194,roughness:.95,side:Ve}),mn=new mt({color:465701,emissive:1134698,emissiveIntensity:.85,roughness:.2,metalness:.78,transparent:!0,opacity:.9}),on=new mt({color:265491,emissive:931143,emissiveIntensity:.75,roughness:.24,metalness:.8}),Mc=new mt({color:332829,emissive:867666,emissiveIntensity:.8,roughness:.25,metalness:.7,side:Ve,transparent:!0,opacity:.92}),Er=new mt({map:yg(),roughness:.75,metalness:.2});function B(r,t,e,n,i,s,a,o,l=0,c=0,h=0,u=!0){const d=new Q(new Ge(t,e,n),i);return d.position.set(s,a,o),d.rotation.set(l,c,h),d.castShadow=u,d.receiveShadow=!0,r.add(d),d}function le(r,t,e,n,i,s,a,o,l=0,c=0,h=0,u=8,d=!0){const f=new Q(new $e(t,e,n,u),i);return f.position.set(s,a,o),f.rotation.set(l,c,h),f.castShadow=d,f.receiveShadow=!0,r.add(f),f}function xn(r,t,e,n,i,s=6){const a=new P(...t),o=new P(...e),l=a.distanceTo(o),c=new Q(new $e(n,n,l,s),i);return c.position.copy(a).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new P(0,1,0),o.clone().sub(a).normalize()),c.castShadow=!0,c.receiveShadow=!0,r.add(c),c}function Fr(r,t,e,n,i,s,a){const o=new Se,l=t/2;o.setAttribute("position",new Jt([-l,0,0,l,0,0,0,e,0],3)),o.setIndex([0,1,2]),o.computeVertexNormals();const c=new Q(o,n);c.position.set(i,s,a),r.add(c)}function Os(r,t,e,n,i,s,a,o=!0){const l=new Is({map:Yi(),color:t,transparent:!0,opacity:e,blending:cn,depthWrite:!1,depthTest:o,toneMapped:!1}),c=new Lr(l);return c.scale.set(n,n,1),c.position.set(i,s,a),r.add(c),c}function tl(r,t,e,n,i,s,a,o={},l=0){const c=ph(t,o),h=new mt({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.55,roughness:.75}),u=new Q(new Ye(e,n),h);return u.position.set(i,s,a),u.rotation.y=l,r.add(u),u}function el(r,t,e,n,i=.2){const s=new Q(new Ye(.38,.5),Mg);return s.rotation.x=-Math.PI/2,s.rotation.z=i,s.position.set(t,e,n),r.add(s),Os(r,16761709,.26,1.25,t,e+.22,n),s}function xe(r,t,e,n,i,s){return{minX:r+e-i/2,maxX:r+e+i/2,minZ:t+n-s/2,maxZ:t+n+s/2}}function Sg(r,t,e,n){const i=new Me;i.position.set(t,e,n),r.add(i);const s=te;B(i,8.2,.22,6.6,s.woodDark,0,.09,0);for(let u=0;u<8;u++)B(i,.94,.12,6.3,u%2?s.wood:s.woodLight,-3.5+u,.24,0);B(i,8.2,3.35,.26,Da,0,1.82,-3.13),B(i,.26,3.35,6.4,Da,-3.97,1.82,0),B(i,.26,3.35,6.4,xc,3.97,1.82,0),B(i,2.43,3.35,.26,Da,-2.66,1.82,3.13),B(i,2.43,3.35,.26,xc,2.66,1.82,3.13),B(i,2.95,.52,.28,s.woodDark,0,3.24,3.13),[.75,1.72,2.7].forEach(u=>{B(i,8.12,.07,.3,s.woodDark,0,u,3.14,0,0,0,!1),B(i,.3,.07,6.3,s.woodDark,3.98,u,0,0,0,0,!1),B(i,.3,.07,6.3,s.woodDark,-3.98,u,0,0,0,0,!1)}),Fr(i,8.1,1.9,yc,0,3.48,-3.12),Fr(i,8.1,1.9,yc,0,3.48,3.12),B(i,9,.2,4.25,s.roof,0,4.42,1.72,.55,0,0),B(i,9,.2,4.25,s.roof,0,4.42,-1.72,-.55,0,0),B(i,9.1,.18,.24,s.metalDark,0,5.47,0,0,0,0,!1),B(i,.72,2.2,.72,ln,2.55,5.15,-1.15),[2.66,-2.66].forEach(u=>{B(i,1.1,.9,.05,_c,u,2.12,3.28,0,0,0,!1),B(i,1.2,.09,.11,s.woodDark,u,2.62,3.3,0,0,0,!1),B(i,1.2,.09,.11,s.woodDark,u,1.62,3.3,0,0,0,!1),B(i,.08,.9,.11,s.woodDark,u,2.12,3.3,0,0,0,!1)}),B(i,.05,.95,1.55,_c,4.12,2.1,.9,0,0,0,!1),B(i,.09,.09,1.65,s.woodDark,4.14,2.6,.9,0,0,0,!1),B(i,.09,.09,1.65,s.woodDark,4.14,1.6,.9,0,0,0,!1),B(i,.09,.95,.08,s.woodDark,4.14,2.1,.9,0,0,0,!1),B(i,7.5,.16,2.15,s.wood,0,.12,4.32),B(i,2.6,.13,.62,s.woodLight,0,.08,5.68),[-3.25,3.25].forEach(u=>{B(i,.2,3,.2,s.woodDark,u,1.58,5.1),B(i,.13,.85,.13,s.wood,u,2.2,4.2,.65,0,0)}),B(i,7.9,.15,2.5,s.roof,0,3.12,4.25,.12,0,0),B(i,7.9,.13,.16,s.woodDark,0,3.02,5.48,0,0,0,!1),tl(i,["RANGER STATION","07  ·  BLACKPINE"],2.65,1.02,0,3.33,3.3),B(i,.05,.45,.05,s.metalDark,-1.7,2.86,3.55,0,0,0,!1),B(i,.24,.3,.24,s.glow,-1.7,2.54,3.55,0,0,0,!1),B(i,.3,.06,.3,s.metalDark,-1.7,2.72,3.55,0,0,0,!1),B(i,.3,.06,.3,s.metalDark,-1.7,2.37,3.55,0,0,0,!1),B(i,2.45,.1,1,s.woodLight,1.2,1.02,-1.95),B(i,.12,.78,.9,s.woodDark,.05,.62,-1.95),B(i,.12,.78,.9,s.woodDark,2.35,.62,-1.95),B(i,.72,.74,.82,s.wood,1.92,.6,-1.95),B(i,.68,.24,.06,s.woodDark,1.92,.76,-1.52),B(i,.68,.24,.06,s.woodDark,1.92,.42,-1.52),B(i,.58,.32,.3,s.metalDark,.9,1.24,-1.98),B(i,.4,.12,.03,s.cyan,.9,1.28,-1.82,0,0,0,!1),le(i,.02,.02,.55,s.metal,.7,1.5,-2.05,0,0,.25,5,!1),le(i,.13,.16,.05,s.metalDark,2,1.1,-2.1,0,0,0,10,!1),le(i,.025,.025,.42,s.metal,2,1.32,-2.1,0,0,0,5,!1);const a=new Q(new en(.22,.24,10,1,!0),s.glowSoft);a.position.set(2,1.53,-2.1),a.rotation.x=Math.PI,i.add(a),el(i,1.28,1.1,-1.72,.22),B(i,.02,.02,.25,s.metal,1.62,1.09,-1.68,0,.5,0,!1),B(i,.55,.08,.55,s.woodDark,1.25,.62,-.7),B(i,.55,.7,.08,s.wood,1.25,1,-.44),[[1,-.45],[1.5,-.45],[1,-.95],[1.5,-.95]].forEach(([u,d])=>B(i,.07,.44,.07,s.woodDark,u,.42,d)),[1.05,1.72,2.38].forEach(u=>{B(i,.32,.07,2.3,s.woodDark,-3.72,u,-1.1)}),B(i,.26,.42,1.2,s.fabricDark,-3.68,1.32,-1.5),B(i,.28,.36,.4,s.paper,-3.66,1.96,-1.75),B(i,.3,.34,.34,s.metalDark,-3.66,1.96,-1.2),B(i,.26,.3,.5,s.fabric,-3.7,2.6,-.7),B(i,.96,.22,2.1,s.woodDark,3.12,.48,.82),B(i,.86,.16,1.95,s.fabric,3.12,.64,.82),B(i,.74,.1,.9,s.fabricDark,3.12,.76,1.25),B(i,.6,.14,.42,s.paper,3.12,.8,-.02),le(i,.5,.6,.76,s.woodDark,-1.35,.7,-.75,0,0,0,10),B(i,1.1,.12,1.1,s.woodLight,-1.35,1.12,-.75),le(i,.34,.4,.16,s.metalDark,-1.35,1.25,-.75,0,0,0,12);const o=new Ce(16754518,42,15,1.7);o.position.set(-1.7,2.6,3.7),i.add(o);const l=new Ce(16756838,58,13,1.7);l.position.set(.8,2.35,-1),i.add(l);const c=new Ce(16760698,18,6,1.8);c.position.set(2,1.45,-2.05),i.add(c);const h=[xe(t,n,0,-3.13,8.2,.36),xe(t,n,-3.97,0,.36,6.4),xe(t,n,3.97,0,.36,6.4),xe(t,n,-2.66,3.13,2.45,.36),xe(t,n,2.66,3.13,2.45,.36),xe(t,n,1.2,-1.95,2.5,1.05),xe(t,n,3.12,.82,1.02,2.15),xe(t,n,-1.35,-.75,1.15,1.15)];return{group:i,colliders:h,corePos:new P(t-1.35,e+1.82,n-.75),notePos:new P(t+1.28,e+1.2,n-1.72)}}function wg(r,t,e,n){const i=new Me;i.position.set(t,e,n),i.visible=!1,r.add(i);const s=te;B(i,5.4,.2,5.4,xi,0,.05,0),B(i,4.7,.12,4.7,ln,0,.16,0);const a=[.2,4.1,8,11.9,15.8,19.7],o=E=>1.58-(1.58-.34)*E,l=(E,T,C)=>{const D=o(C/5);return[E*D,a[C],T*D]};for(let E=0;E<5;E++){const T=(E+1)/5;for(const U of[-1,1])for(const V of[-1,1])xn(i,l(U,V,E),l(U,V,E+1),.085,s.metal);const C=o(T),D=a[E+1];xn(i,[-C,D,-C],[C,D,-C],.045,s.metal),xn(i,[-C,D,C],[C,D,C],.045,s.metal),xn(i,[-C,D,-C],[-C,D,C],.045,s.metal),xn(i,[C,D,-C],[C,D,C],.045,s.metal);const M=l(-1,1,E),y=l(1,1,E+1);xn(i,M,y,.04,s.metal);const A=l(1,-1,E),I=l(-1,-1,E+1);xn(i,A,I,.04,s.metal)}le(i,.05,.09,3.1,s.metalDark,0,21.25,0,0,0,0,6),le(i,.025,.035,1.4,s.metal,0,23.2,0,0,0,0,5);for(const[E,T]of[[9,1],[14.2,-1]]){const C=new Q(new Ie(.72,12,8,0,Math.PI*2,0,Math.PI/2),s.metal);C.position.set(T*1.15,E,.25),C.rotation.set(Math.PI/2,0,T*.9),C.castShadow=!0,i.add(C),xn(i,[T*o(E/20),E,0],[T*1.1,E,.2],.05,s.metalDark)}le(i,.03,.03,2.5,s.metal,.9,18.6,0,0,0,0,5,!1),le(i,.03,.03,2,s.metal,-.9,18,0,0,0,0,5,!1);const c=new Q(new Ie(.2,12,10),mh);c.position.set(0,24,0),i.add(c);const h=new Ce(16728374,95,46,1.6);h.position.set(0,24,0),i.add(h);const u=Os(i,16730684,.6,5.5,0,24,0),d=-3.85,f=1.95;[[d-1.65,f-1.45],[d+1.65,f-1.45],[d-1.65,f+1.45],[d+1.65,f+1.45]].forEach(([E,T])=>B(i,.1,2.7,.1,s.metalDark,E,1.42,T)),B(i,3.7,.13,3.25,s.roof,d,2.85,f,0,0,.035),B(i,3.7,.1,.1,s.metalDark,d,2.68,f-1.5);for(let E=-2;E<=2;E++)B(i,.05,.05,3.2,s.metalDark,d+E*.7,2.93-E*.025,f,0,0,0,!1);B(i,.5,.06,.14,s.glow,d-.4,2.62,f);const v=new Ce(7333106,52,12,1.7);v.position.set(d-.2,2.35,f+.4),i.add(v),B(i,1.75,.95,.68,s.metalDark,-4.55,.66,1.15),B(i,1.82,.1,.78,s.metal,-4.55,1.16,1.15);const m=Ro("tower"),p=new Ne({map:m,toneMapped:!1}),S=new Q(new Ye(1.15,.62),p);S.position.set(-4.5,1.46,1.38),S.rotation.set(-.48,-.12,0),i.add(S),B(i,1,.4,.08,s.metalDark,-4.55,.86,1.51);for(let E=0;E<5;E++)B(i,.07,.07,.04,E%2?s.cyan:s.glow,-4.92+E*.18,.9,1.56,0,0,0,!1);xn(i,[-4.2,.19,1.5],[-1.7,.25,1.2],.035,s.metalDark,5),xn(i,[-3.7,.2,2.2],[-1.5,.28,1.6],.03,s.metalDark,5),B(i,1.1,.92,1,s.woodDark,-3.35,.66,2.55),B(i,1.16,.1,1.06,s.wood,-3.35,1.11,2.55),B(i,.9,.08,.05,s.metal,-3.35,.7,3.07),B(i,.05,.76,.08,s.metal,-3.8,.66,2.58),B(i,.05,.76,.08,s.metal,-2.9,.66,2.58),el(i,-4.24,1.22,1.14,-.35),le(i,.02,.02,.55,s.metal,-5.12,1.46,1.14,0,0,.18,5,!1);const b=new Q(new en(.15,.2,8,1,!0),s.glowSoft);b.position.set(-5.06,1.72,1.2),b.rotation.set(.5,0,.3),i.add(b),B(i,1.05,.78,.68,s.metalDark,-5.05,.55,2.65),B(i,.8,.08,.05,s.glowSoft,-5.05,.62,3,0,0,0,!1),le(i,.07,.07,.45,s.metal,-4.55,.82,2.8),tl(i,["RELAY TOWER","07  ·  KEEP CLEAR"],2.5,.98,-1.95,1.65,1.92,{bg:"#12100c",fg:"#f2dfb7",accent:"#ffb056"},-.35),B(i,.1,1.65,.1,s.metalDark,-2.8,.9,1.95),B(i,.1,1.65,.1,s.metalDark,-1.1,.9,1.95);const _=[xe(t,n,0,0,4,4),xe(t,n,-4.55,1.15,1.85,.8),xe(t,n,-3.35,2.55,1.2,1.1),xe(t,n,-5.05,2.65,1.1,.75)];return{group:i,colliders:_,corePos:new P(t-3.35,e+1.72,n+2.55),notePos:new P(t-4.24,e+1.32,n+1.14),beaconLight:h,beaconSprite:u}}function bg(r,t,e,n){const i=new Me;i.position.set(t,e,n),i.visible=!1,r.add(i);for(let f=0;f<8;f++)B(i,.94,.14,6.3,f%2?mn:on,-3.5+f,.15,0,0,0,(f%3-1)*.012);B(i,8.25,.1,.05,qn,0,.23,3.18,0,0,0,!1),B(i,8.2,3.35,.26,mn,0,1.82,-3.13,0,0,.014),B(i,.26,3.35,6.4,mn,-3.97,1.82,0,0,0,-.02),B(i,.26,3.35,6.4,on,3.97,1.82,0,.018,0,0),B(i,2.43,3.35,.26,mn,-2.66,1.82,3.13,0,0,.022),B(i,2.43,3.35,.26,on,2.66,1.82,3.13,0,0,-.025),B(i,2.95,.52,.28,on,0,3.24,3.13),[[.045,2,.05,-1.44,2.02,3.28],[.045,2,.05,1.44,2.02,3.28],[2.92,.045,.05,0,3.27,3.29],[.05,2.6,.05,-4.12,1.86,0],[.05,3.2,.05,-4.11,1.84,-2.75],[.05,3.2,.05,4.11,1.84,2.6],[2.6,.05,.05,1.9,1.45,-3.28],[2.4,.045,.05,-1.8,2.45,-3.28],[.045,3.1,.05,3.15,1.8,3.29]].forEach(([f,g,v,m,p,S])=>B(i,f,g,v,qn,m,p,S,0,0,0,!1)),Fr(i,8.1,1.9,Mc,0,3.48,-3.12),Fr(i,8.1,1.9,Mc,0,3.48,3.12),B(i,9.15,.2,4.35,on,-.08,4.52,1.75,.56,0,.035),B(i,9.15,.2,4.35,on,.08,4.42,-1.72,-.52,0,-.045),B(i,9.2,.06,.1,qn,0,5.58,.06,0,0,.035,!1),B(i,9.25,.06,.1,qn,-.08,5.25,3.68,0,0,.035,!1),[2.66,-2.66].forEach(f=>{B(i,1.25,.11,.06,Wi,f,2.12,3.3,0,0,-.05,!1),B(i,1.25,.11,.06,Wi,f,1.62,3.3,0,0,-.05,!1),B(i,.11,.6,.06,Wi,f,1.87,3.3,0,0,0,!1)}),B(i,.05,1.1,1.9,Wi,-4.13,2.1,-1,0,0,.08,!1),B(i,.05,1.3,.12,Wi,4.13,2.05,.9,0,0,0,!1),B(i,.05,.12,1.6,Wi,4.13,1.9,.9,0,0,0,!1),B(i,7.5,.16,2.2,on,0,.1,4.32,0,0,.012),[-3.25,3.25].forEach((f,g)=>{B(i,.2,3,.2,mn,f,1.58,5.1,.05*(g?1:-1),0,.08*(g?1:-1))}),B(i,7.95,.15,2.5,on,0,3.1,4.25,.14,0,.02),B(i,7.8,.045,.06,qn,0,2.95,5.48,0,0,0,!1);const a=new mt({map:ph(["ECHO CABIN","IT REMEMBERS YOU"],{bg:"#06141b",fg:"#c9f7fb",accent:"#65e0f0",border:"rgba(101,224,240,0.55)"}),emissive:16777215,emissiveIntensity:.6,roughness:.6});a.emissiveMap=a.map;const o=new Q(new Ye(2.6,1.02),a);o.position.set(0,3.34,3.3),o.rotation.z=-.035,i.add(o),B(i,2.05,.12,1.05,mn,-1.5,1.02,-1.8),B(i,.12,.8,.9,on,-2.4,.6,-1.8),B(i,.12,.8,.9,on,-.6,.6,-1.8),el(i,-1.5,1.1,-1.72,-.18),le(i,.13,.16,.05,mn,-2.15,1.11,-1.95,0,0,0,10,!1),le(i,.03,.03,.45,mn,-2.05,1.36,-1.95,0,0,.35,5,!1),le(i,.5,.62,.78,on,.75,.7,-.55,0,0,0,8),B(i,1.2,.12,1.2,mn,.75,1.13,-.55,0,0,.02),le(i,.38,.44,.16,qn,.75,1.28,-.55,0,0,0,14,!1),B(i,.55,.08,.55,mn,.55,.62,.85),B(i,.55,.7,.08,mn,.55,1,1.1),[[.3,1.08],[.8,1.08],[.3,.6],[.8,.6]].forEach(([f,g])=>B(i,.07,.44,.07,on,f,.4,g));const l=[];[[-3.2,3.7,3,.28,1.8],[3.1,4.1,3.3,.2,1.5],[.2,5,4.1,.18,1.6],[-4.9,2.8,1.4,.16,1.3]].forEach(([f,g,v,m,p])=>{const S=new Q(new ei(m,0),lg);S.position.set(f,g,v),S.scale.y=p,i.add(S),l.push(S)});const h=new Ce(5890034,78,19,1.7);h.position.set(0,2.5,-.4),i.add(h);const u=new Ce(4704226,36,13,1.8);u.position.set(0,2.8,4.2),i.add(u),Os(i,5822702,.36,9,0,2.6,1);const d=[xe(t,n,0,-3.13,8.2,.36),xe(t,n,-3.97,0,.36,6.4),xe(t,n,3.97,0,.36,6.4),xe(t,n,-2.66,3.13,2.45,.36),xe(t,n,2.66,3.13,2.45,.36),xe(t,n,-1.5,-1.8,2.1,1.1),xe(t,n,.75,-.55,1.2,1.2),xe(t,n,.55,.85,.6,.65)];return{group:i,colliders:d,corePos:new P(t+.75,e+1.82,n-.55),notePos:new P(t-1.5,e+1.22,n-1.72),spins:l}}function Eg(r,t,e,n){const i=new Me;i.position.set(t,e,n),i.visible=!1,r.add(i),B(i,6.4,3.6,5,xi,0,1.85,-.65),B(i,2.3,2.7,1.3,ln,-3.45,1.4,.95,0,.52,0),B(i,2.3,2.7,1.3,ln,3.45,1.4,.95,0,-.52,0),B(i,6.9,.5,5.4,ln,0,3.72,-.6),B(i,4.2,.3,1,xi,1,4.05,-1.8),le(i,.24,.3,.8,ln,-1.7,4.35,-1.6,0,0,0,10),B(i,1.2,.7,.7,ln,-2,4.2,-.4),B(i,5.2,.14,1.9,ln,0,.05,3.05),B(i,4.4,.12,.6,Zn,0,.12,4.15),B(i,.5,3.15,.75,Zn,-1.62,1.6,1.96),B(i,.5,3.15,.75,Zn,1.62,1.6,1.96),B(i,3.75,.52,.8,Zn,0,3.14,1.96),B(i,4.2,1.25,.45,ln,0,3.86,1.72),B(i,2.78,2.8,.2,xi,0,1.44,1.72),B(i,2.55,2.62,.18,te.metalDark,0,1.43,2.03),B(i,2.1,2.2,.06,te.metal,0,1.43,2.13);for(let m=-1;m<=1;m++)B(i,.11,2.25,.08,te.metalDark,m*.68,1.43,2.15);B(i,2.12,.11,.08,te.metalDark,0,1.43,2.15);const s=new Q(new vn(.52,.06,8,28),te.metal);s.position.set(0,1.5,2.22),i.add(s),B(i,.94,.08,.06,te.metal,0,1.5,2.23),B(i,.08,.94,.06,te.metal,0,1.5,2.23),le(i,.13,.13,.12,te.metalDark,0,1.5,2.26,Math.PI/2,0,0,10);const a=new mt({color:2825501,emissive:3805712,emissiveIntensity:.35,roughness:.5});B(i,.055,2.52,.04,a,0,1.43,2.17,0,0,0,!1).visible=!1,B(i,.05,2.75,.06,a,-1.33,1.55,2.36,0,0,0,!1),B(i,.05,2.75,.06,a,1.33,1.55,2.36,0,0,0,!1),B(i,2.7,.05,.06,a,0,2.91,2.36,0,0,0,!1),B(i,.36,.5,.1,te.metalDark,1.14,1.55,2.26);const o=new mt({color:3808796,emissive:16729656,emissiveIntensity:1.8,roughness:.4});B(i,.22,.24,.04,o,1.14,1.6,2.33,0,0,0,!1);for(let m=0;m<3;m++)B(i,.26,.03,.03,te.metal,1.14,1.4-m*.07,2.33,0,0,0,!1);const l=new Q(new Ye(3.3,.28),Er);l.position.set(0,2.87,2.37),i.add(l);const c=new Q(new Ye(.26,2.55),Er);c.position.set(-1.36,1.55,2.35),c.rotation.z=Math.PI/2,i.add(c);const h=new Q(new Ye(.26,2.55),Er);h.position.set(1.75,1.55,2.95),h.rotation.y=0,h.visible=!1,i.add(h),tl(i,["RELAY 09","AUTHORIZED MINDS ONLY"],3.3,1.03,0,3.86,1.96,{bg:"#0c1214",fg:"#dfe6df",accent:"#e3a44c"}),le(i,.05,.09,3,te.metalDark,-2.2,5.4,-1.6,0,0,0,6),le(i,.025,.03,1.1,te.metal,-2.2,7.3,-1.6,0,0,0,5);const u=mh.clone(),d=new Q(new Ie(.15,10,8),u);d.position.set(-2.2,7.95,-1.6),i.add(d);const f=new Ce(16730687,55,26,1.7);f.position.set(-2.2,7.95,-1.6),i.add(f),Os(i,16731201,.5,4,-2.2,7.95,-1.6),B(i,.9,.8,.9,te.woodDark,4.35,.45,2.85,0,.25,0),B(i,.95,.1,.95,te.wood,4.35,.88,2.85,0,.25,0),le(i,.34,.34,.95,te.metalDark,-4.4,.5,2.75,0,0,0,12),B(i,.02,.4,.05,te.metal,4.35,.55,3.31,0,.25,0,!1).visible=!1;const g=new Ce(6611700,0,14,1.8);g.position.set(0,2.9,3.4),i.add(g);const v=[xe(t,n,0,-.35,8.6,6.1)];return{group:i,colliders:v,doorPos:new P(t,e+1.5,n+2.8),unlockLight:g,keypadMat:o,seamMat:a,beaconMat:u}}function Tg(r){const t=new Me;t.position.copy(ui),t.visible=!1,r.add(t);const e=te;B(t,14.6,.24,9.6,xi,0,-.12,-.05),B(t,14.6,.24,9.6,xi,0,4.5,-.05),B(t,14.6,4.7,.3,xi,0,2.25,-4.8),B(t,14.6,4.7,.3,ln,0,2.25,4.68),B(t,.3,4.7,9.6,ln,-7.1,2.25,-.05),B(t,.3,4.7,9.6,ln,7.1,2.25,-.05);for(let A=-4;A<=4;A++)B(t,.06,.025,9,e.metalDark,A*1.55,.015,0,0,0,0,!1);for(let A=-2;A<=2;A++)B(t,13.4,.025,.06,e.metalDark,0,.016,A*1.7,0,0,0,!1);[-6.8,-4.4,-2,.4,2.8,5.2,6.8].forEach(A=>{B(t,.22,4.4,.28,Zn,A,2.22,-4.6,0,0,0,!1),B(t,.22,4.4,.28,Zn,A,2.22,4.5,0,0,0,!1)}),[-4,-1.3,1.3,4].forEach(A=>{B(t,13.9,.24,.28,Zn,0,4.36,A,0,0,0,!1)}),[-6.92,6.92].forEach(A=>{B(t,.06,.09,7.4,e.cyan,A,3.35,-.1,0,0,0,!1),B(t,.06,.05,7.4,e.cyan,A,.42,-.1,0,0,0,!1)});const n=Ro("wall"),i=new Ne({map:n,toneMapped:!0,color:12899290}),s=new Q(new Ye(6.8,3.5),i);s.position.set(0,3.05,-4.62),t.add(s),[-5.95,5.95].forEach((A,I)=>{[-2.7,-.85,1].forEach((U,V)=>{B(t,1.15,2.55,.9,e.metalDark,A,1.3,U),B(t,.96,.06,.06,Zn,A,2.55,U);for(let z=0;z<5;z++){const G=(z+V+I)%3===0?e.glow:e.cyan;B(t,.04,.035,.5,G,A+(I===0?.6:-.6),.55+z*.34,U,0,0,0,!1)}})});const a=new mt({color:1054748,roughness:.6,metalness:.4});[new Ms([new P(-5.8,4.35,-2.6),new P(-4.6,3.3,-2.2),new P(-2.2,3.6,-2),new P(-.6,3.45,-1)]),new Ms([new P(5.8,4.35,-2.6),new P(4.4,3.1,-2.35),new P(2.4,3.75,-2.2),new P(.6,3.45,-1)]),new Ms([new P(-5.6,4.35,1),new P(-4.5,2.6,1.2),new P(-2.4,1.25,.3),new P(-1.8,.7,-.55)]),new Ms([new P(5.6,4.35,1),new P(4.5,2.6,1.2),new P(2.4,1.25,.3),new P(1.8,.7,-.55)])].forEach(A=>{const I=new Q(new qo(A,28,.075,6,!1),a);I.castShadow=!0,t.add(I)});const l=0,c=-1.05;le(t,2.05,2.25,.42,e.metalDark,l,.21,c,0,0,0,28),le(t,1.72,1.92,.5,e.metal,l,.67,c,0,0,0,28),le(t,1.2,1.45,.34,e.metalDark,l,1.08,c,0,0,0,28),le(t,.62,.82,1.2,e.metal,l,1.82,c,0,0,0,16),le(t,.34,.46,.65,e.metalDark,l,2.66,c,0,0,0,12);const h=new Q(new vn(2.55,.035,6,54),e.cyan);h.rotation.x=Math.PI/2,h.position.set(l,.05,c),t.add(h);for(let A=0;A<12;A++){const I=A/12*Math.PI*2;B(t,.09,.03,.2,A%3===0?e.glow:e.cyan,l+Math.cos(I)*2.14,.44,c+Math.sin(I)*2.14,0,-I,0,!1)}const u=new mt({color:4008482,emissive:16747578,emissiveIntensity:1.2,roughness:.5}),d=new mt({color:11991551,emissive:4708848,emissiveIntensity:1.8,roughness:.3}),f=[];[-1.35,0,1.35].forEach(A=>{le(t,.22,.28,.58,e.metalDark,A,.72,c+.8,0,0,0,8);const I=new Q(new ei(.17,0),u);I.position.set(A,1.18,c+.8),I.scale.y=1.45,t.add(I),f.push(I)});const g=new Q(new Ie(.42,20,16),new Ne({color:7653594,toneMapped:!0}));g.position.set(l,3.2,c),t.add(g),Os(t,7333883,.22,3.2,l,3.2,c);const v=new mt({color:10285048,emissive:4511981,emissiveIntensity:1.3,roughness:.25,metalness:.6}),m=new Q(new vn(1.05,.045,8,48),v);m.position.set(l,3.2,c),m.rotation.x=1.1,t.add(m);const p=new Q(new vn(1.45,.035,8,54),v);p.position.set(l,3.2,c),p.rotation.x=-.7,t.add(p);const S=new Q(new vn(.86,.03,8,42),e.glow);S.position.set(l,3.2,c),S.rotation.y=1.2,t.add(S),B(t,2.1,.82,.62,e.metalDark,0,.55,1.38),B(t,2.2,.12,.85,e.metal,0,1,1.32,-.25,0,0);const b=Ro("terminal"),_=new Ne({map:b,toneMapped:!0,color:13622754}),E=new Q(new Ye(1.45,.54),_);E.position.set(0,1.16,1.54),E.rotation.x=-.62,t.add(E),B(t,1.5,.05,.3,e.metalDark,0,1.08,1.05,.15,0,0,!1);for(let A=0;A<8;A++)B(t,.1,.035,.07,A%3===0?e.glow:e.cyan,-.6+A*.17,1.13,1.04,.15,0,0,!1);B(t,2.7,3,.16,e.metalDark,0,1.5,4.52),B(t,.06,2.8,.06,e.glow,-1.38,1.5,4.42,0,0,0,!1),B(t,.06,2.8,.06,e.glow,1.38,1.5,4.42,0,0,0,!1),B(t,2.82,.06,.06,e.glow,0,2.95,4.42,0,0,0,!1);for(let A=0;A<4;A++)B(t,.12,.65,.05,Er,-.9+A*.6,3.55,4.44,0,0,0,!1);const T=new Ce(8251899,34,20,1.8);T.position.set(l,3.1,c),t.add(T);const C=new Ce(16755550,10,13,1.85);C.position.set(-4.5,3.3,2.2),t.add(C);const D=new Ce(5560302,12,13,1.85);D.position.set(4.5,3.3,2),t.add(D);const M=new Ce(5035758,10,11,1.85);M.position.set(0,3.1,-3.7),t.add(M);const y=[{minX:-2.1,maxX:2.1,minZ:ui.z-3.45,maxZ:ui.z+1.72},{minX:-6.9,maxX:-5.3,minZ:ui.z-3.3,maxZ:ui.z+1.55},{minX:5.3,maxX:6.9,minZ:ui.z-3.3,maxZ:ui.z+1.55}];return{group:t,colliders:y,terminalPos:new P(0,Ur+1.3,320+1.15),orb:g,rings:[m,p,S],sockets:f,socketOnMat:d,coreLight:T,entry:new P(0,0,323.5)}}const La=[{fog:266262,fogDensity:.028,skyTop:133135,skyHorizon:663592,hemiSky:6989252,hemiGround:1384730,hemiIntensity:.4,sunColor:10996975,sunIntensity:.62,ambient:.13,moonColor:14675711,starOpacity:.72},{fog:461848,fogDensity:.03,skyTop:197647,skyHorizon:1382965,hemiSky:8226503,hemiGround:1579816,hemiIntensity:.4,sunColor:11057391,sunIntensity:.6,ambient:.14,moonColor:14870271,starOpacity:.78},{fog:985362,fogDensity:.031,skyTop:525068,skyHorizon:2758185,hemiSky:10779304,hemiGround:2103328,hemiIntensity:.44,sunColor:13937112,sunIntensity:.62,ambient:.14,moonColor:16770272,starOpacity:.74},{fog:395542,fogDensity:.032,skyTop:132113,skyHorizon:1448770,hemiSky:8031196,hemiGround:1119782,hemiIntensity:.4,sunColor:10467071,sunIntensity:.6,ambient:.14,moonColor:14674175,starOpacity:.8},{fog:920339,fogDensity:.033,skyTop:459786,skyHorizon:2695219,hemiSky:11900089,hemiGround:1971996,hemiIntensity:.4,sunColor:14398665,sunIntensity:.6,ambient:.14,moonColor:16771548,starOpacity:.76}],Sc={camp:74,wild:74};function Nn(r,t,e){const n=new Is({map:Yi(),color:r,transparent:!0,opacity:t,blending:cn,depthWrite:!1,toneMapped:!1,fog:!1}),i=new Lr(n);return i.scale.set(e,e,1),i}class Ag{scene;skyGroup=new Me;skyMat;stars;starsMat;moon;moonHalo;hemi;sun;ambient;theme=La[0];time=0;features=[];featureByKey=new Map;terrain;trees=[];trunkMesh;foliageMeshes=[];dummy=new ve;treeColor=new Ft;ranger;tower;echo;bunker;relay;relayActive=!1;staticColliders=[];notePositions={};cores;echoGroup=new Me;trailGroup=new Me;nodes=[];placedBuilds=[];fires=[];ghost=null;ghostType=null;focusedNode=null;pulseWave;pulseWaveMat;pulseStarted=-10;pulseRadius=36;hollows=[];hollowMat=new mt({color:329996,roughness:1,metalness:0});hollowEyeMat=new Ne({color:16760178,toneMapped:!1});motes=[];fogWisps=[];flashlightRig=null;flashlightLight=null;flashlightOn=!1;flashlightActive=!1;currentNight=1;bunkerUnlocked=!1;coreSocketsOn=0;constructor(t){this.scene=t,this.setupFeatures(),this.scene.add(this.echoGroup),this.scene.add(this.trailGroup),this.echoGroup.name="echo-camp",this.trailGroup.name="echo-trail",this.buildSky(),this.buildTerrain(),this.buildForest(),this.buildLandmarks(),this.buildCores(),this.buildResources(),this.buildMotes(),this.addStartDecor(),this.pulseWaveMat=new Ne({color:9169397,transparent:!0,opacity:0,blending:cn,depthWrite:!1,side:Ve,toneMapped:!1}),this.pulseWave=new Q(new Yo(.96,1,80),this.pulseWaveMat),this.pulseWave.rotation.x=-Math.PI/2,this.pulseWave.visible=!1,this.scene.add(this.pulseWave),this.setNightEnvironment(1)}setupFeatures(){const t=[{key:"camp",flatR:15,clearR:15.5},{key:"ranger",flatR:13,clearR:15},{key:"tower",flatR:11,clearR:12.5},{key:"echo",flatR:13,clearR:15},{key:"bunker",flatR:11.5,clearR:12.5}];for(const e of t){const n=hi[e.key],i={key:e.key,x:n.x,z:n.z,flatR:e.flatR,blend:8,clearR:e.clearR,h:gc(n.x,n.z)};this.features.push(i),this.featureByKey.set(e.key,i)}}terrainHeight(t,e){let n=gc(t,e);for(const i of this.features){const s=Math.hypot(t-i.x,e-i.z);if(s<i.flatR+i.blend){const a=rg(i.flatR,i.flatR+i.blend,s);n=br(i.h,n,a)}}return n}featureHeight(t){return this.featureByKey.get(t).h}pathPolylines(){const t=hi.camp,e=hi.ranger,n=hi.tower,i=hi.echo,s=hi.bunker;return[[[t.x,t.z],[3,-12],[0,-28],[e.x,e.z]],[[t.x,t.z],[16,2],[37,-2],[n.x,n.z]],[[t.x,t.z],[-17,-3],[-37,-10],[i.x,i.z]],[[t.x,t.z],[14,-12],[27,-28],[s.x,s.z]],[[e.x,e.z],[20,-35],[29,-38],[s.x,s.z]]]}distanceToPaths(t,e){let n=1/0;for(const i of this.pathPolylines())for(let s=0;s<i.length-1;s++){const a=i[s],o=i[s+1];n=Math.min(n,ag(t,e,a[0],a[1],o[0],o[1]))}return n}insideClearing(t,e,n=0){for(const i of this.features)if(me(t,e,i.x,i.z)<i.clearR+n)return!0;return!1}makeGroundTexture(){const n=4.266666666666667,i=document.createElement("canvas");i.width=1024,i.height=1024;const s=i.getContext("2d"),a=d=>(d/240+.5)*1024;s.fillStyle="#16251d",s.fillRect(0,0,1024,1024);const o=ke(90210),l=["#112019","#1b2e23","#1e3528","#243a2c","#19271d","#283223","#1a2a25"];for(let d=0;d<360;d++){const f=o()*1024,g=o()*1024,v=35+o()*120,m=s.createRadialGradient(f,g,0,f,g,v),p=l[Math.floor(o()*l.length)];m.addColorStop(0,p),m.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=.34,s.fillStyle=m,s.fillRect(f-v,g-v,v*2,v*2)}s.globalAlpha=1;const c=(d,f,g)=>{s.globalAlpha=g,s.strokeStyle=f,s.lineWidth=d*n,s.lineCap="round",s.lineJoin="round";for(const v of this.pathPolylines())s.beginPath(),v.forEach(([m,p],S)=>{const b=a(m)+(S>0&&S<v.length-1?Math.sin(m*.3)*7:0),_=a(p)+(S>0&&S<v.length-1?Math.cos(p*.2)*7:0);S===0?s.moveTo(b,_):s.lineTo(b,_)}),s.stroke()};c(6.2,"#242e25",.65),c(4.5,"#3f3d31",.9),c(2.5,"#5a503f",.72);const h=[["camp",14.5,.82],["ranger",11.5,.9],["tower",10.2,.88],["echo",11.5,.88],["bunker",10.4,.92]];for(const[d,f,g]of h){const v=this.featureByKey.get(d),m=a(v.x),p=a(v.z),S=f*n,b=s.createRadialGradient(m,p,0,m,p,S);b.addColorStop(0,`rgba(86,76,59,${g})`),b.addColorStop(.62,`rgba(70,63,49,${g*.82})`),b.addColorStop(.86,`rgba(51,52,41,${g*.45})`),b.addColorStop(1,"rgba(35,44,34,0)"),s.globalAlpha=1,s.fillStyle=b,s.beginPath(),s.arc(m,p,S,0,Math.PI*2),s.fill();for(let _=0;_<90;_++){const E=o()*Math.PI*2,T=Math.pow(o(),.7)*S*.85;s.fillStyle=o()>.5?"rgba(116,103,80,0.22)":"rgba(31,37,30,0.24)",s.beginPath(),s.ellipse(m+Math.cos(E)*T,p+Math.sin(E)*T,2+o()*9,1+o()*4,o()*3,0,Math.PI*2),s.fill()}}for(let d=0;d<7e3;d++){const f=o()*1024,g=o()*1024,v=1+o()*7,m=o();s.fillStyle=m>.62?`rgba(112,128,88,${.035+o()*.05})`:`rgba(5,12,9,${.05+o()*.08})`,s.beginPath(),s.arc(f,g,v,0,Math.PI*2),s.fill()}for(let d=0;d<2400;d++){const f=o()*1024,g=o()*1024;s.strokeStyle=o()>.5?"rgba(88,112,76,0.22)":"rgba(35,58,45,0.3)",s.lineWidth=1,s.beginPath(),s.moveTo(f,g),s.lineTo(f+(o()-.5)*5,g-2-o()*5),s.stroke()}const u=new es(i);return u.colorSpace=we,u.anisotropy=8,u}buildTerrain(){const n=new Ye(240,240,150,150);n.rotateX(-Math.PI/2);const i=n.attributes.position;for(let a=0;a<i.count;a++){const o=i.getX(a),l=i.getZ(a);i.setY(a,this.terrainHeight(o,l))}n.computeVertexNormals();const s=new mt({map:this.makeGroundTexture(),roughness:.98,metalness:.02});this.terrain=new Q(n,s),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildSky(){this.scene.add(this.skyGroup),this.skyMat=new Ue({side:We,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Ft(133135)},horizonColor:{value:new Ft(928305)}},vertexShader:`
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
      `});const t=new Q(new Ie(190,32,18),this.skyMat);t.renderOrder=-20,this.skyGroup.add(t);const e=560,n=ke(5519),i=new Float32Array(e*3);for(let a=0;a<e;a++){const o=n()*Math.PI*2,l=.08+Math.pow(n(),.7)*.92,c=Math.sqrt(Math.max(0,1-l*l)),h=168+n()*12;i[a*3]=Math.cos(o)*c*h,i[a*3+1]=l*h,i[a*3+2]=Math.sin(o)*c*h}const s=new Se;s.setAttribute("position",new Xe(i,3)),this.starsMat=new So({color:13821951,size:1.35,map:Yi(),transparent:!0,opacity:.72,depthWrite:!1,blending:cn,fog:!1,sizeAttenuation:!0,toneMapped:!1}),this.stars=new Ol(s,this.starsMat),this.skyGroup.add(this.stars),this.moon=new Q(new Ie(3.9,24,18),new Ne({color:14675711,fog:!1,toneMapped:!1})),this.moon.position.set(38,62,-128),this.skyGroup.add(this.moon),this.moonHalo=new Lr(new Is({map:Yi(),color:10471167,transparent:!0,opacity:.18,blending:cn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.moonHalo.scale.set(30,30,1),this.moonHalo.position.copy(this.moon.position),this.skyGroup.add(this.moonHalo),this.hemi=new Qu(6989252,1384730,.4),this.scene.add(this.hemi),this.sun=new sd(10996975,.62),this.sun.position.set(-32,48,-52),this.sun.target.position.set(0,0,0),this.scene.add(this.sun),this.scene.add(this.sun.target),this.ambient=new rd(2767436,.13),this.scene.add(this.ambient),this.scene.fog=new Ho(266262,.028),this.scene.background=new Ft(266262)}setNightEnvironment(t){const e=La[Math.min(t-1,La.length-1)];this.theme=e,this.skyMat.uniforms.topColor.value.setHex(e.skyTop),this.skyMat.uniforms.horizonColor.value.setHex(e.skyHorizon);const n=this.scene.fog;n.color.setHex(e.fog),n.density=this.relayActive?.012:e.fogDensity,this.scene.background.setHex(e.fog),this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiIntensity,this.sun.color.setHex(e.sunColor),this.sun.intensity=e.sunIntensity,this.ambient.intensity=e.ambient,this.ambient.color.setHex(2636364),this.moon.material.color.setHex(e.moonColor),this.starsMat.opacity=e.starOpacity,this.moonHalo.material.color.setHex(e.moonColor);for(const i of this.fogWisps)i.sprite.material.color.setHex(e.skyHorizon).lerp(new Ft(10466998),.4)}treeSpotAllowed(t,e,n=-1){const i=Math.hypot(t,e);if(i<17||i>91)return!1;for(const s of this.features)if(me(t,e,s.x,s.z)<s.clearR+3.5)return!1;if(this.distanceToPaths(t,e)<5)return!1;for(let s=0;s<this.trees.length;s++){if(s===n)continue;const a=this.trees[s];if(me(t,e,a.x,a.z)<2.7)return!1}return!0}buildForest(){const t=ke(7731),e=470;let n=0;for(;this.trees.length<e&&n<9e3;){n++;let U;t()<.36?U=92+t()*24:U=9+Math.sqrt(t())*102;const V=t()*Math.PI*2,z=Math.cos(V)*U,G=Math.sin(V)*U;if(Math.abs(z)>132||Math.abs(G)>132)continue;let $=!0;for(const gt of this.features)if(me(z,G,gt.x,gt.z)<gt.clearR+(U>92?-3:1.2)){$=!1;break}if(!$||U<92&&this.distanceToPaths(z,G)<4.4||U>=92&&this.distanceToPaths(z,G)<2.2)continue;const H=t()<.06&&U<88,nt=.8+t()*.65,dt=(H?4.6:5.6)+t()*(H?2.2:4.8);this.trees.push({x:z,z:G,ox:z,oz:G,radius:.34*nt+.12,height:dt,width:nt,rot:t()*Math.PI*2,kind:H?1:0,phase:t()*Math.PI*2})}const i=this.trees.length,s=new $e(.26,.4,1,6),a=new mt({color:16777215,roughness:.96});this.trunkMesh=new vs(s,a,i),this.trunkMesh.castShadow=!0,this.trunkMesh.receiveShadow=!1,this.trunkMesh.instanceMatrix.setUsage(dl),this.scene.add(this.trunkMesh);const o=new mt({color:16777215,roughness:1,flatShading:!0}),l=new en(1,1,7);for(let U=0;U<3;U++){const V=new vs(l,o,i);V.castShadow=!0,V.receiveShadow=!1,V.instanceMatrix.setUsage(dl),this.foliageMeshes.push(V),this.scene.add(V)}const c=ke(991);for(let U=0;U<i;U++){this.trees[U];const V=c();this.treeColor.setHSL(.075+V*.04,.22+c()*.12,.115+c()*.055),this.trunkMesh.setColorAt(U,this.treeColor);for(let z=0;z<3;z++){const G=.38+c()*.055,$=.34+c()*.18,H=.095+z*.016+c()*.04;this.treeColor.setHSL(G,$,H),this.foliageMeshes[z].setColorAt(U,this.treeColor)}this.setTreeInstance(U)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.trunkMesh.instanceColor&&(this.trunkMesh.instanceColor.needsUpdate=!0),this.foliageMeshes.forEach(U=>{U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0)});const h=new Xo(1,1),u=new mt({color:16777215,roughness:1,flatShading:!0}),d=300,f=new vs(h,u,d);f.receiveShadow=!0;let g=0,v=0;const m=ke(312);for(;g<d&&v<5e3;){v++;const U=12+Math.sqrt(m())*88,V=m()*Math.PI*2,z=Math.cos(V)*U,G=Math.sin(V)*U;if(this.insideClearing(z,G,-.5)||this.distanceToPaths(z,G)<2.8)continue;const $=this.terrainHeight(z,G),H=.55+m()*.95;this.dummy.position.set(z,$+H*.34,G),this.dummy.rotation.set(0,m()*6.28,0),this.dummy.scale.set(H*(.9+m()*.5),H*.55,H*(.9+m()*.5)),this.dummy.updateMatrix(),f.setMatrixAt(g,this.dummy.matrix),this.treeColor.setHSL(.33+m()*.07,.28+m()*.16,.1+m()*.055),f.setColorAt(g,this.treeColor),g++}f.count=g,this.scene.add(f);const p=new en(.085,.72,3);p.translate(0,.36,0);const S=new mt({color:16777215,roughness:1,flatShading:!0}),b=1500,_=new vs(p,S,b);let E=0;v=0;const T=ke(818);for(;E<b&&v<7e3;){v++;const U=5+Math.sqrt(T())*88,V=T()*Math.PI*2,z=Math.cos(V)*U,G=Math.sin(V)*U;if(this.insideClearing(z,G,-4.5)&&T()<.78||this.distanceToPaths(z,G)<1.7&&T()<.85)continue;const $=this.terrainHeight(z,G),H=.6+T()*1.15;this.dummy.position.set(z,$,G),this.dummy.rotation.set((T()-.5)*.25,T()*6.28,(T()-.5)*.25),this.dummy.scale.set(H,H*(.7+T()*.8),H),this.dummy.updateMatrix(),_.setMatrixAt(E,this.dummy.matrix),this.treeColor.setHSL(.3+T()*.08,.26+T()*.14,.115+T()*.06),_.setColorAt(E,this.treeColor),E++}_.count=E,this.scene.add(_);const C=new Kn(.6,0),D=new mt({color:16777215,roughness:.95,flatShading:!0}),M=34,y=new vs(C,D,M);y.castShadow=!0,y.receiveShadow=!0;let A=0;v=0;const I=ke(2323);for(;A<M&&v<900;){v++;const U=14+Math.sqrt(I())*74,V=I()*Math.PI*2,z=Math.cos(V)*U,G=Math.sin(V)*U;if(this.insideClearing(z,G,0)||this.distanceToPaths(z,G)<3)continue;const $=.5+I()*1.6;this.dummy.position.set(z,this.terrainHeight(z,G)+$*.18,G),this.dummy.rotation.set(I()*2,I()*6.28,I()*2),this.dummy.scale.set($,$*(.45+I()*.4),$*(.7+I()*.5)),this.dummy.updateMatrix(),y.setMatrixAt(A,this.dummy.matrix);const H=.17+I()*.1;this.treeColor.setRGB(H*.92,H*1.02,H*1.05),y.setColorAt(A,this.treeColor),A++}y.count=A,this.scene.add(y)}setTreeInstance(t){const e=this.trees[t],n=this.terrainHeight(e.x,e.z);this.dummy.rotation.set(0,e.rot,0),this.dummy.position.set(e.x,n+e.height/2,e.z),this.dummy.scale.set(e.width,e.height,e.width),this.dummy.updateMatrix(),this.trunkMesh.setMatrixAt(t,this.dummy.matrix);const i=[{cy:.56,h:.46,r:2.25},{cy:.73,h:.38,r:1.78},{cy:.88,h:.31,r:1.3}];for(let s=0;s<3;s++){const a=i[s];e.kind===1?(this.dummy.position.set(e.x,-100,e.z),this.dummy.scale.set(1e-4,1e-4,1e-4)):(this.dummy.position.set(e.x,n+e.height*a.cy,e.z),this.dummy.rotation.set(0,e.rot+s*.5,0),this.dummy.scale.set(a.r*e.width,e.height*a.h,a.r*e.width)),this.dummy.updateMatrix(),this.foliageMeshes[s].setMatrixAt(t,this.dummy.matrix)}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.foliageMeshes.forEach(s=>s.instanceMatrix.needsUpdate=!0)}shiftTrees(t){if(t<2)return 0;const e=ke(t*811+53),n=[];for(let a=0;a<this.trees.length;a++){const o=this.trees[a],l=Math.hypot(o.x,o.z);l>20&&l<88&&n.push(a)}for(let a=n.length-1;a>0;a--){const o=Math.floor(e()*(a+1));[n[a],n[o]]=[n[o],n[a]]}const i=Math.min(26,8+t*4);let s=0;for(const a of n){if(s>=i)break;const o=this.trees[a],l=e()*Math.PI*2,c=2.4+e()*4.2,h=o.x+Math.cos(l)*c,u=o.z+Math.sin(l)*c;if(!this.treeSpotAllowed(h,u,a))continue;let d=!1;for(const f of this.nodes)if(f.active&&me(h,u,f.x,f.z)<2.4){d=!0;break}d||(o.x=h,o.z=u,this.setTreeInstance(a),s++)}return s}buildLandmarks(){const t=this.featureHeight("ranger"),e=this.featureHeight("tower"),n=this.featureHeight("echo"),i=this.featureHeight("bunker"),s=hi;this.ranger=Sg(this.scene,s.ranger.x,t,s.ranger.z),this.tower=wg(this.scene,s.tower.x,e,s.tower.z),this.echo=bg(this.scene,s.echo.x,n,s.echo.z),this.bunker=Eg(this.scene,s.bunker.x,i,s.bunker.z),this.relay=Tg(this.scene),this.notePositions.ranger_note=this.ranger.notePos.clone(),this.notePositions.tower_tape=this.tower.notePos.clone(),this.notePositions.echo_note=this.echo.notePos.clone();for(const a of this.ranger.colliders)this.staticColliders.push({box:a,active:()=>this.ranger.group.visible});for(const a of this.tower.colliders)this.staticColliders.push({box:a,active:()=>this.tower.group.visible});for(const a of this.echo.colliders)this.staticColliders.push({box:a,active:()=>this.echo.group.visible});for(const a of this.bunker.colliders)this.staticColliders.push({box:a,active:()=>this.bunker.group.visible});for(const a of this.relay.colliders)this.staticColliders.push({box:a,active:()=>this.relayActive})}buildCores(){const t=["alpha","beta","gamma"],e={alpha:this.ranger.corePos.clone(),beta:this.tower.corePos.clone(),gamma:this.echo.corePos.clone()},n=new mt({color:16766619,emissive:16747060,emissiveIntensity:2.9,roughness:.16,metalness:.22,transparent:!0,opacity:.96}),i=new Ne({color:16774102,toneMapped:!1}),s=new mt({color:12572889,emissive:5425112,emissiveIntensity:1.8,roughness:.3,metalness:.6}),a={};for(const o of t){const l=e[o],c=new Me;c.position.copy(l),c.visible=!1,this.scene.add(c);const h=new Q(new ei(.29,0),n);h.scale.y=1.55,c.add(h);const u=new Q(new ei(.13,0),i);u.scale.y=1.5,c.add(u);const d=new Q(new vn(.48,.026,6,30),s);d.rotation.x=1.1,c.add(d);const f=new Q(new vn(.62,.018,6,32),s);f.rotation.x=-.6,f.rotation.y=.8,c.add(f);const g=Nn(16756062,.55,3.4);c.add(g);const v=new Ce(16752715,46,12,1.75);c.add(v),a[o]={id:o,group:c,base:l,crystal:h,rings:[d,f],light:v,halo:g}}this.cores=a}setCoreVisible(t,e){this.cores[t].group.visible=e}getNotePosition(t){return this.notePositions[t]}setRelayActive(t){this.relayActive=t,this.relay.group.visible=t,this.bunker.group.visible=!t&&this.currentNight>=3;const e=this.scene.fog;e.density=t?.011:this.theme.fogDensity,this.hemi.intensity=t?.06:this.theme.hemiIntensity,this.sun.intensity=t?.08:this.theme.sunIntensity,this.ambient.intensity=t?.04:this.theme.ambient,this.moon.visible=!t,this.moonHalo.visible=!t,this.stars.visible=!t,this.coreSocketsOn=t?3:0,this.refreshRelaySockets()}refreshRelaySockets(){this.relay.sockets.forEach((t,e)=>{const n=t;n.material=e<this.coreSocketsOn?this.relay.socketOnMat:te.glowSoft})}addStartDecor(){const t=new Me;this.scene.add(t);const e=0,n=-2.4,i=this.terrainHeight(e,n);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new Q(new Kn(.2+f%2*.05,0),te.stone);v.position.set(e+Math.cos(g)*.64,i+.12,n+Math.sin(g)*.64),v.rotation.set(f,f*1.7,f*.3),v.castShadow=!0,t.add(v)}const s=new Q(new $e(.46,.52,.05,12),te.stoneDark);s.position.set(e,i+.04,n),t.add(s);const a=new Q(new Ge(.9,.7,.7),te.woodDark),o=this.terrainHeight(2.5,3.1);a.position.set(2.5,o+.35,3.1),a.rotation.y=.4,a.castShadow=!0,a.receiveShadow=!0,t.add(a);const l=new Q(new Ge(.98,.08,.78),te.wood);l.position.set(2.5,o+.72,3.1),l.rotation.y=.4,t.add(l);const c=new Q(new Ye(1.4,1),new mt({color:4083525,roughness:1,side:Ve}));c.rotation.x=-Math.PI/2,c.rotation.z=.5,c.position.set(-2,this.terrainHeight(-2,3.7)+.04,3.7),t.add(c);const h=this.terrainHeight(-4,-6.2),u=new Q(new $e(.06,.08,1.8,6),te.woodDark);u.position.set(-4,h+.85,-6.2),u.rotation.z=.14,u.castShadow=!0,t.add(u);const d=new Q(new Ge(1.1,.34,.07),te.wood);d.position.set(-3.65,h+1.5,-6.2),d.rotation.z=-.16,d.rotation.y=.3,t.add(d)}resourceColors={wood:14727040,stone:12641008,fiber:11005354,ember:16756822,ration:16769418};nodeVisual(t){const e=new Me;if(t==="wood"){const n=new $e(.08,.09,.95,6),i=new mt({color:6046513,roughness:.95}),s=new mt({color:4600357,roughness:.95}),a=new Q(n,i);a.rotation.set(Math.PI/2,0,.5),a.position.set(0,.1,0);const o=new Q(n,s);o.rotation.set(0,.6,Math.PI/2),o.position.set(.05,.2,.05);const l=new Q(n,i);l.scale.set(.85,.85,.85),l.rotation.set(1.2,.2,Math.PI/2),l.position.set(-.03,.28,-.02),[a,o,l].forEach(h=>{h.castShadow=!0,h.receiveShadow=!0,e.add(h)});const c=new mt({color:8623469,roughness:1,side:Ve});for(let h=0;h<2;h++){const u=new Q(new Vo(.16,5),c);u.rotation.x=-Math.PI/2+.4,u.position.set(.35-h*.5,.18,.25+h*.1),e.add(u)}}else if(t==="stone"){const n=new mt({color:8029320,roughness:.95,flatShading:!0}),i=new mt({color:5594723,roughness:.95,flatShading:!0});[[.28,.22,.24,.2],[-.22,.16,.2,-.03],[.02,.46,.16,.18],[.3,.1,-.25,.1]].forEach(([a,o,l,c],h)=>{const u=new Q(new Kn(c+.08,0),h%2?i:n);u.position.set(a,o,l),u.rotation.set(h*.9,h*1.4,h*.6),u.castShadow=!0,e.add(u)})}else if(t==="fiber"){const n=new mt({color:11128729,emissive:4022864,emissiveIntensity:.55,roughness:.85});for(let s=0;s<7;s++){const a=s/7*Math.PI*2+.3,o=.22+s%3*.12,l=new Q(new en(.05,.62+s%2*.2,4),n);l.position.set(Math.cos(a)*.2,.28,Math.sin(a)*.2),l.rotation.set(Math.sin(a)*o,a,-Math.cos(a)*o),l.castShadow=!0,e.add(l)}const i=new Q(new Ie(.09,6,5),te.paper);i.position.set(.04,.58,.02),e.add(i)}else if(t==="ember"){const n=new mt({color:14075301,emissive:7232576,emissiveIntensity:.35,roughness:.85}),i=new mt({color:16761709,emissive:16747574,emissiveIntensity:2.3,roughness:.5});[[0,.3,0,.2,.5],[.24,.2,.1,.14,.34],[-.2,.2,-.1,.15,.36],[.04,.16,-.24,.11,.28]].forEach(([o,l,c,h,u],d)=>{const f=new Q(new $e(.04,.055,u,6),n);f.position.set(o,l,c),f.rotation.z=(d-1.5)*.08,e.add(f);const g=new Q(new Ie(h,10,6,0,Math.PI*2,0,Math.PI/2),i);g.position.set(o+(d-1.5)*.02,l+u/2-.02,c),g.scale.y=.72,e.add(g)});const a=Nn(16752456,.34,1.7);a.position.set(0,.42,0),e.add(a)}else if(t==="ration"){const n=new mt({color:3819325,roughness:.8,metalness:.2}),i=new Q(new Ge(.78,.48,.58),n);i.position.y=.25,i.castShadow=!0,e.add(i);const s=new Q(new Ge(.84,.08,.64),new mt({color:5991e3,roughness:.8}));s.position.y=.52,e.add(s);const a=new Q(new Ge(.3,.06,.04),te.cyan);a.position.set(0,.4,.31),e.add(a);const o=new Q(new Ge(.3,.06,.04),te.glow);o.position.set(0,.26,.31),e.add(o);const l=Nn(16767116,.26,1.5);l.position.y=.45,e.add(l)}return e}addNode(t,e,n,i,s,a){if(Math.hypot(e,n)>ba-4||this.nodes.some(v=>me(v.x,v.z,e,n)<1.75))return null;for(const v of this.trees)if(me(v.x,v.z,e,n)<v.radius+1.25)return null;for(const v of this.features)if(v.key!=="camp"&&me(e,n,v.x,v.z)<v.clearR-3.2)return null;const o=this.terrainHeight(e,n),l=this.nodeVisual(t);l.position.set(e,o,n);const c=this.nodes.length;l.rotation.y=c*1.37%(Math.PI*2);const h=this.resourceColors[t],u=new Ne({color:h,transparent:!0,opacity:0,blending:cn,depthWrite:!1,toneMapped:!1}),d=new Q(new $e(.045,.02,5.5,6,1,!0),u);d.position.y=2.75,d.visible=!1,l.add(d);const f=Nn(13629439,0,2.3);f.material.depthTest=!1,f.position.set(0,.45,0),l.add(f),this.scene.add(l);const g={id:c,type:t,x:e,z:n,amount:i,group:l,beam:d,beamMat:u,focus:f,active:!0,pulseUntil:-1,phase:c*1.71%6.28,procedural:s,movable:a};return this.nodes.push(g),g}buildResources(){const t=[["wood",2.9,-4.4,3],["wood",-4.2,-3.6,3],["wood",3.4,1.1,3],["stone",-4.6,2.4,2],["stone",4.8,4,2],["fiber",2.3,5.1,2],["fiber",-3.3,5.4,2],["ember",-5.7,-1.4,1],["ember",5.6,-2.2,1]];for(const[s,a,o,l]of t){const c=this.addNode(s,a,o,l,!1,!1);c&&(c.movable=!1)}const e=ke(60417),n=[{type:"wood",count:20,minR:8,maxR:58},{type:"stone",count:15,minR:9,maxR:62},{type:"fiber",count:15,minR:8,maxR:58},{type:"ember",count:17,minR:10,maxR:68}];for(const s of n){let a=0,o=0;for(;a<s.count&&o<500;){o++;const l=s.minR+Math.sqrt(e())*(s.maxR-s.minR),c=e()*Math.PI*2,h=Math.cos(c)*l,u=Math.sin(c)*l,d=this.nodes.length;this.addNode(s.type,h,u,eg[s.type],!0,!0)&&this.nodes.length>d&&a++}}const i=[["fiber",11.5,-39.5,2],["ember",4.2,-37.6,1],["wood",15.6,-38.2,3],["stone",49.5,-14,2],["fiber",50.5,-4,2],["ember",49,-5,1],["wood",-48,-12,3],["ember",-47,-22.8,1],["fiber",-49.2,-24,2],["wood",30.5,-34,3],["stone",42,-33.5,2]];for(const[s,a,o,l]of i){const c=this.addNode(s,a,o,l,!1,!1);c&&(c.movable=!1)}this.addNode("ration",11.7,-42.2,2,!1,!1),this.addNode("ration",50.2,-12,2,!1,!1),this.addNode("ration",-52.9,-14.8,2,!1,!1)}scatterNodes(t){if(t<2)return;const e=ke(t*313+7);for(const n of this.nodes)if(!(!n.movable||n.type!=="ember"&&n.type!=="fiber"||n.id%3!==0))for(let i=0;i<8;i++){const s=9+Math.sqrt(e())*56,a=e()*Math.PI*2,o=Math.cos(a)*s,l=Math.sin(a)*s;if(!this.insideClearing(o,l,-1)&&!this.trees.some(c=>me(c.x,c.z,o,l)<c.radius+1.8)&&!this.nodes.some(c=>c!==n&&me(c.x,c.z,o,l)<2)){n.x=o,n.z=l,n.group.position.set(o,this.terrainHeight(o,l),l);break}}}collectNode(t){t.active=!1,t.pulseUntil=-1,t.group.visible=!1,this.focusedNode===t&&(this.focusedNode=null,t.focus.material.opacity=0)}resetResources(){this.setFocusedNode(null);for(const t of this.nodes)t.active=!0,t.group.visible=!0,t.pulseUntil=-1,t.beam.visible=!1,t.beamMat.opacity=0,t.focus.material.opacity=0}setFocusedNode(t){this.focusedNode!==t&&(this.focusedNode&&(this.focusedNode.focus.material.opacity=0),this.focusedNode=t,t&&t.active&&(t.focus.material.opacity=.55))}triggerPulse(t,e,n){const i=36+e;this.pulseStarted=n,this.pulseRadius=i,this.pulseWave.visible=!0,this.pulseWave.position.set(t.x,this.terrainHeight(t.x,t.z)+.16,t.z);let s=0;for(const o of this.nodes){if(!o.active)continue;me(t.x,t.z,o.x,o.z)<=i&&(o.pulseUntil=n+9,o.beam.visible=!0,s++)}const a=this.repelHollows(t,Math.min(i,26),n);return{revealed:s,repelled:a,radius:i}}footprintHalf(t,e){const n=vc(t);return Math.abs(Math.sin(e))>.7?{hw:n.d/2,hd:n.w/2}:{hw:n.w/2,hd:n.d/2}}placementY(t,e,n){const i=this.terrainHeight(e,n);if(t==="wall"||t==="door"){const s=this.placedBuilds.some(a=>a.data.type==="floor"&&Math.abs(a.data.x-e)<=2.1&&Math.abs(a.data.z-n)<=2.1);return i+(s?.16:0)}if(t==="roof"){const s=this.placedBuilds.some(a=>a.data.type==="floor"&&Math.abs(a.data.x-e)<=2.1&&Math.abs(a.data.z-n)<=2.1);return i+(s?2.88:2.72)}return i}canPlaceAt(t,e,n,i,s,a){if(this.relayActive)return"Cannot build down here.";if(Math.hypot(e,n)>ba-5)return"The forest will not hold it.";if(me(e,n,s,a)<1.5)return"Step back to place it.";const{hw:o,hd:l}=this.footprintHalf(t,i),c=t==="roof"||t==="floor"?0:.18;for(const u of this.features){if(u.key==="camp")continue;if(me(e,n,u.x,u.z)<9.2)return"The landmark memory is too strong here."}const h=[{x:2.5,z:3.1,r:.95},{x:0,z:-2.4,r:1.05},{x:-4,z:-6.2,r:.65}];for(const u of h)if(me(e,n,u.x,u.z)<u.r+Math.max(o,l)*.85)return"The old campsite clutter is in the way.";for(const u of this.trees){const d=Math.abs(e-u.x),f=Math.abs(n-u.z);if(d<o+u.radius+.15&&f<l+u.radius+.15)return"A tree is in the way."}for(const u of this.staticColliders){if(!u.active())continue;const d=u.box;if(e+o+c>d.minX&&e-o-c<d.maxX&&n+l+c>d.minZ&&n-l-c<d.maxZ)return"Something is already here."}for(const u of this.placedBuilds)if(me(e,n,u.data.x,u.data.z)<(t==="wall"||t==="door"||t==="roof"?1.15:1.2))return"Too close to another structure.";return null}setGhost(t){this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),this.ghostType=t,t&&(this.ghost=Ca(t,"ghost"),this.ghost.visible=!0,this.scene.add(this.ghost))}positionGhost(t,e,n,i){this.ghost&&(this.ghost.position.set(t,e,n),this.ghost.rotation.y=i)}setGhostValid(t){this.ghost&&hg(this.ghost,t)}addBuild(t){const e=Ca(t.type,"real");e.position.set(t.x,t.y,t.z),e.rotation.y=t.ry,this.scene.add(e);const n={data:t,group:e};this.placedBuilds.push(n);const i=(t.x*.37+t.z*.21+this.placedBuilds.length)%6.28;if(t.type==="campfire"){const s=new Ce(16751173,22,15,1.8);s.position.set(0,.95,0),e.add(s),n.light=s,n.fire={kind:"campfire",group:e,light:s,baseIntensity:22,safeRadius:9.2,warmRadius:8.6,strength:1,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="lantern"){const s=new Ce(16754775,14,9,1.85);s.position.set(.66,1.77,0),e.add(s);const a=Nn(16755550,.38,1.6);a.position.set(.66,1.77,0),e.add(a),n.light=s,n.fire={kind:"lantern",group:e,light:s,baseIntensity:14,safeRadius:0,warmRadius:5,strength:.4,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="ward"){const s=new Ce(5692658,24,14,1.75);s.position.set(0,2,0),e.add(s);const a=Nn(6284277,.26,3.2);a.position.set(0,2,0),e.add(a),n.light=s,n.fire={kind:"ward",group:e,light:s,baseIntensity:24,safeRadius:14,warmRadius:0,strength:.55,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}else if(t.type==="beacon"){const s=new Ce(5692658,18,11,1.8);s.position.set(0,3.2,0),e.add(s);const a=Nn(6546933,.32,2);a.position.set(0,3.25,0),e.add(a),n.light=s,n.fire={kind:"beacon",group:e,light:s,baseIntensity:18,safeRadius:0,warmRadius:0,strength:.2,phase:i,x:t.x,z:t.z},this.fires.push(n.fire)}if(vc(t.type).blocking){const{hw:s,hd:a}=this.footprintHalf(t.type,t.ry);n.collider={minX:t.x-s,maxX:t.x+s,minZ:t.z-a,maxZ:t.z+a}}return n}getSafeStatus(t,e,n){if(n)return{safe:!0,safeRadius:99,fireLevel:.5,nearFire:!0};let i=!1,s=0,a=0,o=!1;for(const l of this.fires){const c=me(t,e,l.x,l.z);if(l.safeRadius>0&&c<=l.safeRadius&&(i=!0,s=Math.max(s,l.safeRadius)),l.warmRadius>0&&c<l.warmRadius){l.kind==="campfire"&&(o=!0);const h=Nt((1-c/l.warmRadius)*l.strength,0,1);a=Math.max(a,h)}}return{safe:i,safeRadius:s,fireLevel:a,nearFire:o}}pushOutBox(t,e,n,i){if(t>i.minX-n&&t<i.maxX+n&&e>i.minZ-n&&e<i.maxZ+n){const s=t-(i.minX-n),a=i.maxX+n-t,o=e-(i.minZ-n),l=i.maxZ+n-e,c=Math.min(s,a,o,l);return c===s?t=i.minX-n:c===a?t=i.maxX+n:c===o?e=i.minZ-n:e=i.maxZ+n,{x:t,z:e,hit:!0}}return{x:t,z:e,hit:!1}}resolveMovement(t,e,n,i,s,a){let o=n,l=i;if(a){o=Nt(o,Yn.minX,Yn.maxX),l=Nt(l,Yn.minZ,Yn.maxZ);for(let u=0;u<2;u++){for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(o,l,s,d.box);o=f.x,l=f.z}o=Nt(o,Yn.minX,Yn.maxX),l=Nt(l,Yn.minZ,Yn.maxZ)}return{x:o,z:l}}const c=ba-.65;let h=Math.hypot(o,l);h>c&&(o=o/h*c,l=l/h*c);for(let u=0;u<2;u++){for(const d of this.trees){const f=o-d.x,g=l-d.z,v=d.radius+s,m=f*f+g*g;if(m<v*v){const p=Math.sqrt(m)||.001;o=d.x+f/p*v,l=d.z+g/p*v}}for(const d of this.staticColliders){if(!d.active())continue;const f=this.pushOutBox(o,l,s,d.box);o=f.x,l=f.z}for(const d of this.placedBuilds){if(!d.collider)continue;const f=this.pushOutBox(o,l,s,d.collider);o=f.x,l=f.z}h=Math.hypot(o,l),h>c&&(o=o/h*c,l=l/h*c)}return{x:o,z:l}}attachFlashlight(t){t.parent||this.scene.add(t);const e=new Me;t.add(e),this.flashlightRig=e;const n=new ed(13953279,105,42,.56,.68,1.42);n.position.set(.18,-.16,.02),n.target.position.set(.02,-.03,-12),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=.4,n.shadow.camera.far=48,n.shadow.bias=-8e-4,n.shadow.normalBias=.035,n.shadow.camera.updateProjectionMatrix(),e.add(n),e.add(n.target),this.flashlightLight=n,e.traverse(i=>{i.visible=!1})}setFlashlight(t,e,n){this.flashlightActive=t,this.flashlightOn=e,this.flashlightRig&&(this.flashlightRig.visible=t,this.flashlightLight&&(this.flashlightLight.visible=t&&e))}makeHollowMesh(){const t=new Me,e=new Q(new en(.5,2.35,7),this.hollowMat);e.position.y=1.18,e.castShadow=!0,t.add(e);const n=new Q(new Ie(.34,8,7),this.hollowMat);n.scale.set(1.2,.62,.8),n.position.y=2.25,t.add(n);const i=new Q(new Ie(.25,10,8),this.hollowMat);i.scale.set(.85,1.22,.92),i.position.set(0,2.62,.03),t.add(i);for(const o of[-1,1]){const l=new Q(new $e(.035,.075,1.7,5),this.hollowMat);l.position.set(o*.52,1.55,.05),l.rotation.z=o*.16,l.rotation.x=.1,t.add(l);const c=new Q(new en(.06,.35,4),this.hollowMat);c.position.set(o*.66,.68,.14),c.rotation.x=Math.PI,t.add(c)}const s=this.hollowMat,a=[[-.12,2.82,0,-.42,3.55,0,.018,0,-.35],[.12,2.82,0,.42,3.55,0,.018,0,.35],[-.3,3.32,0,-.62,3.72,.05,.014,.1,-.5],[.3,3.32,0,.62,3.72,.05,.014,.1,.5],[-.38,3.5,0,-.3,3.9,-.05,.012,-.2,.12],[.38,3.5,0,.3,3.9,-.05,.012,-.2,-.12]];for(const o of a){const l=Math.hypot(o[3]-o[0],o[4]-o[1],o[5]-o[2]),c=new Q(new $e(o[6],o[6]*1.5,l,4),s);c.position.set((o[0]+o[3])/2,(o[1]+o[4])/2,(o[2]+o[5])/2),c.rotation.z=o[8],c.rotation.x=o[7],t.add(c)}for(const o of[-1,1]){const l=new Q(new Ie(.055,8,6),this.hollowEyeMat);l.position.set(o*.095,2.66,.24),t.add(l);const c=Nn(16756062,.65,.62);c.position.set(o*.095,2.66,.27),t.add(c)}return t}spawnHollows(t){for(const i of this.hollows)this.scene.remove(i.group);this.hollows=[];const e=Math.min(5,t+1),n=ke(t*919+11);for(let i=0;i<e;i++){const s=this.makeHollowMesh(),a=n()*Math.PI*2,o=34+n()*16,l=Math.cos(a)*o,c=Math.sin(a)*o;s.position.set(l,this.terrainHeight(l,c),c),s.visible=!1,this.scene.add(s),this.hollows.push({group:s,phase:n()*6.28,stun:0,exposure:0,cooldown:0,orbitDir:i%2===0?1:-1,speed:1.65+t*.12+n()*.2})}}repelHollows(t,e,n){let i=0;for(const s of this.hollows){const a=s.group.position.x-t.x,o=s.group.position.z-t.z,l=Math.hypot(a,o);if(l<e){const c=l>.001?a/l:1,h=l>.001?o/l:0,u=28;s.group.position.x=Nt(t.x+c*u,-88,88),s.group.position.z=Nt(t.z+h*u,-88,88),s.stun=Math.max(s.stun,7.5),s.exposure=0,i++}}return i}updateHollows(t,e,n,i,s,a,o,l){if(o){for(const g of this.hollows)g.group.visible=!1;return{danger:0,damage:0,repelled:0,nearest:999}}let c=0,h=0,u=0,d=999;const f=27+l*2.2;for(const g of this.hollows){g.group.visible=!0;const v=g.group;let m=v.position.x,p=v.position.z;const S=n.x-m,b=n.z-p,_=Math.hypot(S,b)||.001;d=Math.min(d,_),g.cooldown>0&&(g.cooldown-=t),g.stun>0&&(g.stun-=t);const E=S/_,T=b/_;let D=Math.atan2(E,T)-v.rotation.y;for(;D>Math.PI;)D-=Math.PI*2;for(;D<-Math.PI;)D+=Math.PI*2;v.rotation.y+=D*Math.min(1,t*3.2),s&&g.stun<=0&&_<25?new P(m,v.position.y+1.9,p).sub(n.clone()).normalize().dot(i)>.955?(g.exposure+=t*(1.15-_/50),g.exposure>1.25&&(g.exposure=0,g.stun=11,v.position.x=Nt(m-E*18,-88,88),v.position.z=Nt(p-T*18,-88,88),u++)):g.exposure=Math.max(0,g.exposure-t*.9):g.exposure=Math.max(0,g.exposure-t);const M=g.exposure>.05?.28:1;if(g.stun>0)m-=E*3.3*t,p-=T*3.3*t,c=Math.max(c,0);else if(a.safe){const A=Math.max(a.safeRadius+10,22);if(_<A){const I=Math.min(A-_,4.5*t+.4*t*(A-_));m-=E*I*2.4,p-=T*I*2.4}else{const I=g.orbitDir;m+=-T*I*.55*t,p+=E*I*.55*t}}else if(_<f){const A=g.speed*(_<8?1.22:1)*M*t;m+=E*A,p+=T*A;const I=Nt(1-(_-2.8)/15,0,1);if(c=Math.max(c,I),_<1.5&&g.cooldown<=0){h+=17,g.cooldown=7.5,c=1;const U=Math.random()*Math.PI*2;m=Nt(n.x+Math.cos(U)*27,-88,88),p=Nt(n.z+Math.sin(U)*27,-88,88),g.stun=2.5}}else{const A=g.orbitDir;m+=-T*A*.5*t,p+=E*A*.5*t,m+=E*.35*t,p+=T*.35*t}if(a.safe){const A=m-n.x,I=p-n.z,U=Math.hypot(A,I)||.001,V=a.safeRadius+6;U<V&&(m=n.x+A/U*V,p=n.z+I/U*V)}const y=Math.hypot(m,p);y>90&&(m=m/y*90,p=p/y*90),v.position.x=m,v.position.z=p,v.position.y=this.terrainHeight(m,p)+.07+Math.sin(e*1.7+g.phase)*.07,v.rotation.z=Math.sin(e*.8+g.phase)*.035}return{danger:c,damage:h,repelled:u,nearest:d}}clearGroup(t){for(;t.children.length>0;)t.children.pop().traverse(n=>{const i=n;i.isMesh&&i.geometry&&i.geometry.dispose()})}rebuildEchoCamp(t,e){this.clearGroup(this.echoGroup);const n=e.builds;if(n.length===0||t<2)return 0;const i=ke(t*431+71),s=n.reduce((c,h)=>(c.x+=h.x,c.z+=h.z,c),{x:0,z:0});s.x/=n.length,s.z/=n.length;const a=Math.hypot(s.x,s.z);a>66&&(s.x*=66/a,s.z*=66/a);const o=Math.min(12,n.length*(t-1));let l=0;for(let c=0;c<o;c++){const u=n[(c*5+t)%n.length].type;let d=null;for(let g=0;g<6;g++){const v=c/o*Math.PI*2+t*.83+g*.61+(i()-.5)*.22,m=13.5+c%3*3.1+i()*1.2,p=s.x+Math.cos(v)*m,S=s.z+Math.sin(v)*m;if(!(Math.hypot(p,S)>86)&&!this.insideClearing(p,S,-.5)&&!n.some(b=>me(b.x,b.z,p,S)<4.2)&&!this.trees.some(b=>me(b.x,b.z,p,S)<2)){d={x:p,z:S};break}}if(!d)continue;const f=Ca(u,"echo");f.position.set(d.x,this.placementY(u,d.x,d.z)+(u==="roof"?.5:0),d.z),f.rotation.y=Math.floor(i()*4)*Math.PI/2+(i()-.5)*.24,f.rotation.z=(i()-.5)*.045,f.scale.setScalar(1),this.echoGroup.add(f),l++}return l}rebuildTrailStones(t,e){if(this.clearGroup(this.trailGroup),t<2)return 0;const n=Object.entries(e.pathMemory).filter(([,c])=>c>=4).sort((c,h)=>h[1]-c[1]);if(n.length===0)return 0;const i=Math.min(8,1+t*2),s=ke(t*733+19),a=new mt({color:2436661,emissive:867666,emissiveIntensity:.55,roughness:.8,flatShading:!0});let o=0;const l=new Set;for(const[c]of n){if(o>=i)break;const h=c.split(","),u=Number(h[0]),d=Number(h[1]);if(!Number.isFinite(u)||!Number.isFinite(d))continue;const f=u*4+2+(s()-.5)*1.2,g=d*4+2+(s()-.5)*1.2,v=me(f,g,0,0);if(v<7||v>84||this.insideClearing(f,g,1)||this.distanceToPaths(f,g)>5.5||l.has(`${u},${d}`))continue;l.add(`${u},${d}`);const m=new Me,p=this.terrainHeight(f,g);m.position.set(f,p,g),m.rotation.y=s()*Math.PI*2;const S=new Q(new Kn(.42,0),a);S.scale.set(.85,3,.7),S.position.y=1.16,S.rotation.set((s()-.5)*.3,0,(s()-.5)*.32),S.castShadow=!0,m.add(S);const b=new Q(new Ge(.055,1.35,.05),qn);b.position.set(0,1.3,.3),b.rotation.set(0,0,(s()-.5)*.2),m.add(b);const _=new Q(new vn(.15,.024,6,18),qn);_.position.set(0,1.72,.33),m.add(_);const E=Nn(6283762,.26,1.9);E.position.set(0,1.5,.2),m.add(E),this.trailGroup.add(m),o++}return o}applyNight(t,e){this.currentNight=t,this.setNightEnvironment(t),this.tower.group.visible=t>=2,this.echo.group.visible=t>=3,this.bunker.group.visible=t>=3&&!this.relayActive,this.setCoreVisible("alpha",!e.cores.alpha),this.setCoreVisible("beta",t>=2&&!e.cores.beta),this.setCoreVisible("gamma",t>=3&&!e.cores.gamma),this.scatterNodes(t);const n=this.shiftTrees(t),i=this.rebuildEchoCamp(t,e),s=this.rebuildTrailStones(t,e),a=e.cores.alpha&&e.cores.beta&&e.cores.gamma;this.setBunkerUnlocked(a);const o=[];return t===2&&o.push("Relay Tower 07 has risen in the east."),t===3&&(o.push("The Echo Cabin now stands in the west."),o.push("The Relay bunker has surfaced in the north-east.")),t>=2?(n>0&&o.push(`${n} trees pulled up their roots and moved.`),i>0?o.push(`${i} structure${i===1?"":"s"} copied from your camp.`):e.builds.length===0&&o.push("It had nothing of yours to copy. Yet."),s>0?o.push(`${s} standing stones grew along the trail you use most.`):o.push("It watched where you walked, and remembered.")):o.push("Resources have returned to the clearing."),{lines:o,echoCount:i,movedTrees:n,pathStones:s}}setBunkerUnlocked(t){this.bunkerUnlocked=t;const e=this.bunker;t?(e.keypadMat.color.setHex(11991551),e.keypadMat.emissive.setHex(4708848),e.keypadMat.emissiveIntensity=2.6,e.seamMat.color.setHex(10285048),e.seamMat.emissive.setHex(4380654),e.seamMat.emissiveIntensity=2.2,e.unlockLight.intensity=55):(e.keypadMat.color.setHex(3808796),e.keypadMat.emissive.setHex(16729656),e.keypadMat.emissiveIntensity=1.8,e.seamMat.color.setHex(2825501),e.seamMat.emissive.setHex(3805712),e.seamMat.emissiveIntensity=.35,e.unlockLight.intensity=0)}isBunkerUnlocked(){return this.bunkerUnlocked}getBunkerDoorPos(){return this.bunker.doorPos}getTerminalPos(){return this.relay.terminalPos}getRelayEntry(){return this.relay.entry}makeMoteCloud(t,e,n,i,s,a,o,l,c){const h=ke(o),u=new Float32Array(t*3),d=new Float32Array(t*3),f=new Float32Array(t),g=new Float32Array(t),v=new Float32Array(t),m=new Float32Array(t*3),p=new Ft;for(let E=0;E<t;E++){const T=i+Math.sqrt(h())*(s-i),C=h()*Math.PI*2,D=e+Math.cos(C)*T,M=n+Math.sin(C)*T,y=this.terrainHeight(D,M)+.35+h()*4.2;u[E*3]=D,u[E*3+2]=M,u[E*3+1]=y,d[E*3]=D,d[E*3+1]=y,d[E*3+2]=M,f[E]=h()*Math.PI*2,g[E]=.25+h()*.6,v[E]=.4+h()*1.3,p.setHex(l[Math.floor(h()*l.length)]),m[E*3]=p.r,m[E*3+1]=p.g,m[E*3+2]=p.b}const S=new Se;S.setAttribute("position",new Xe(u,3)),S.setAttribute("color",new Xe(m,3));const b=new So({size:a,map:Yi(),vertexColors:!0,transparent:!0,opacity:c,depthWrite:!1,blending:cn,sizeAttenuation:!0,toneMapped:!1}),_=new Ol(S,b);_.frustumCulled=!1,this.scene.add(_),this.motes.push({points:_,base:d,phase:f,speed:g,amp:v})}buildMotes(){this.makeMoteCloud(Sc.camp,0,0,3,26,.36,512,[16757852,16765564,8382207],.82),this.makeMoteCloud(Sc.wild,0,0,18,82,.48,620,[8380655,16760176,10152143,7261152],.62);const t=ke(1701);for(let e=0;e<10;e++){const n=new Is({map:Yi(),color:5140600,transparent:!0,opacity:.05+t()*.035,depthWrite:!1,fog:!1,toneMapped:!1}),i=new Lr(n),s=t()*Math.PI*2,a=10+t()*55,o=Math.cos(s)*a,l=Math.sin(s)*a,c=16+t()*18;i.scale.set(c,c*.36,1),i.position.set(o,this.terrainHeight(o,l)+1.2+t()*1.2,l),this.scene.add(i),this.fogWisps.push({sprite:i,x:o,z:l,phase:t()*6.28,speed:.05+t()*.08})}}updateVisuals(t,e,n,i){this.time=e,this.skyGroup.position.set(n.x,0,n.z),this.spinObjects(t,e);for(const s of this.fires){const a=s.kind==="campfire"?.86+.1*Math.sin(e*11+s.phase)+.05*Math.sin(e*23+s.phase*2):s.kind==="lantern"?.92+.06*Math.sin(e*5+s.phase)+.03*Math.sin(e*13+s.phase):.88+.12*Math.sin(e*2.3+s.phase);s.light.intensity=s.baseIntensity*a}if(Object.keys(this.cores).forEach((s,a)=>{const o=this.cores[s];if(!o.group.visible)return;o.group.position.y=o.base.y+Math.sin(e*1.7+a*2.1)*.13,o.crystal.rotation.y=e*.8+a,o.rings[0].rotation.z=e*.7+a,o.rings[1].rotation.z=-e*.55+a,o.light.intensity=26+Math.sin(e*2.4+a)*5;const l=1+Math.sin(e*2.2+a)*.08;o.halo.scale.set(3.4*l,3.4*l,1)}),this.tower.group.visible){const s=Math.pow(Math.max(0,Math.sin(e*2.1)),8);this.tower.beaconLight.intensity=10+s*170;const a=4.2+s*3.2;this.tower.beaconSprite.scale.set(a,a,1),this.tower.beaconSprite.material.opacity=.2+s*.6}if(this.bunker.group.visible){const s=Math.pow(Math.max(0,Math.sin(e*2.6+1.2)),8);this.bunker.beaconMat.emissiveIntensity=.8+s*4.5}this.echoGroup.traverse(s=>{const a=s.userData.spin;a&&a.forEach((o,l)=>{o.rotation.y=e*(.5+l*.17)+l,o.position.y=(o.userData.baseY??=o.position.y)+Math.sin(e*1.5+l)*.04})}),this.relayActive&&(this.relay.orb.position.y=3.2+Math.sin(e*1.4)*.09,this.relay.orb.scale.setScalar(1+Math.sin(e*2.2)*.05),this.relay.rings[0].rotation.set(e*.65,e*.4,.4),this.relay.rings[1].rotation.set(e*.5,-e*.55,.2),this.relay.rings[2].rotation.set(.6,e*.8,e*.3),this.relay.coreLight.intensity=20+Math.sin(e*2.6)*4);for(const s of this.nodes)s.active&&(e<s.pulseUntil?(s.beam.visible=!0,s.beamMat.opacity=.4+.2*Math.sin(e*5+s.phase),s.group.position.y=this.terrainHeight(s.x,s.z)):s.beam.visible&&(s.beam.visible=!1,s.beamMat.opacity=0));if(this.pulseWave.visible){const s=e-this.pulseStarted,a=1.35;if(s>a)this.pulseWave.visible=!1,this.pulseWaveMat.opacity=0;else{const o=Nt(s/a,0,1),l=1-Math.pow(1-o,3),c=Math.max(.1,l*this.pulseRadius);this.pulseWave.scale.set(c,c,1),this.pulseWaveMat.opacity=(1-o)*.65}}for(const s of this.motes){const a=s.points.geometry.attributes.position,o=a.array;for(let l=0;l<s.phase.length;l++){const c=s.phase[l],h=s.speed[l],u=s.amp[l];o[l*3]=s.base[l*3]+Math.sin(e*h+c)*u,o[l*3+1]=s.base[l*3+1]+Math.sin(e*h*1.7+c*2.1)*.45,o[l*3+2]=s.base[l*3+2]+Math.cos(e*h*.8+c)*u}a.needsUpdate=!0}for(const s of this.fogWisps){const a=Math.sin(e*s.speed+s.phase)*3.8,o=Math.cos(e*s.speed*.7+s.phase)*2.6;s.sprite.position.x=s.x+a,s.sprite.position.z=s.z+o}}spinObjects(t,e){for(const i of this.placedBuilds){const s=i.group,a=s.userData.flames;a&&a.forEach((l,c)=>{const h=c+1;l.scale.x=1+.1*Math.sin(e*13*h+c*1.7),l.scale.y=1+.16*Math.sin(e*17*h+c*2.3),l.scale.z=1+.1*Math.cos(e*11*h+c),l.rotation.y=e*(1.2+c*.3),l.position.x=Math.sin(e*6*h+c)*(.015+c*.02)});const o=s.userData.spin;o&&o.forEach((l,c)=>{l.userData.baseY===void 0&&(l.userData.baseY=l.position.y),l.rotation.y=e*(.7+c*.25)+c,s.userData.kind==="ward"&&(l.rotation.z=e*.45*(c%2?-1:1)),(s.userData.kind==="ward"||s.userData.kind==="beacon")&&(l.position.y=l.userData.baseY+Math.sin(e*1.6+c)*.08)})}this.echoGroup.children.forEach((i,s)=>{const a=i.userData.spin;a&&a.forEach((o,l)=>{o.userData.baseY===void 0&&(o.userData.baseY=o.position.y),o.rotation.y=e*(.6+l*.2)+s,o.position.y=o.userData.baseY+Math.sin(e*1.5+l+s)*.06})})}getTime(){return this.time}getNightTheme(){return this.theme}}const Rg={campfire:'<svg viewBox="0 0 24 24"><path d="M12 3c1.6 3.4 4.5 4.6 4.5 8.2a4.5 4.5 0 0 1-9 0c0-1.7.8-2.7 1.8-3.6.2 1.2.8 1.8 1.6 2.2-.1-2.3.3-4.5 1.1-6.8Z"/><path d="M4.5 20.5h15M6.5 20.5l1.7-2.2m9.3 2.2-1.7-2.2"/></svg>',floor:'<svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM3 12h18M8 8v8m8-8v8M6 8l-2 8m14-8 2 8"/></svg>',wall:'<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7m6 0v4.6m-9 0v4.7m6-14.3v4.7"/></svg>',door:'<svg viewBox="0 0 24 24"><path d="M5 21V4h14v17M5 21h14M8 8h8v10H8zM14 13h.01"/></svg>',roof:'<svg viewBox="0 0 24 24"><path d="M2.5 12 12 4l9.5 8M5 11v9h14v-9M9.5 20v-5h5v5"/></svg>',bed:'<svg viewBox="0 0 24 24"><path d="M3 19V7m0 8h18v4M3 13h18v2M7 11a2 2 0 1 0 0-.01M11 12h8a2 2 0 0 1 2 2"/></svg>',lantern:'<svg viewBox="0 0 24 24"><path d="M12 2v3m-4 4h8l1 10H7l1-10Zm2-4h4l1 4H9l1-4Zm2 7v6"/></svg>',ward:'<svg viewBox="0 0 24 24"><path d="m12 2 5 6-5 14L7 8l5-6Zm0 0v20M2 11h20M7 8h10"/></svg>',beacon:'<svg viewBox="0 0 24 24"><path d="M12 13v9m-4 0h8M8 5a6 6 0 0 1 8 0m-10 3a9 9 0 0 1 12 0M12 10a2 2 0 1 0 0 .01"/></svg>'},Ia=["wood","stone","fiber","ember","ration"];function ze(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Cg(r){return r.split(/\n\s*\n/).map(t=>`<p>${ze(t.trim()).replace(/\n/g,"<br>")}</p>`).join("")}function Pg(r){const t=Math.max(0,Math.ceil(r)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function di(r){return String(r).padStart(2,"0")}function Ct(r){const t=document.getElementById(r);if(!t)throw new Error(`Missing element #${r}`);return t}class Dg{actions;modal=null;titleScreen;hud;modalRoot;endingRoot;nightOverlay;fadeEl;toastsEl;promptEl;promptText;buildBanner;crosshair;fxStatus;nightActive=!1;nightTimer=0;nightStartedAt=0;nightCallback=null;radioTimer=0;cache={};compassLabels=[];inventoryEls=new Map;lastInv=null;lastDanger=0;lastCold=0;memoryBars=[];corePips=[];vitalsEls={};constructor(t){this.actions=t,this.titleScreen=Ct("title-screen"),this.hud=Ct("hud"),this.modalRoot=Ct("modal-root"),this.endingRoot=Ct("ending-root"),this.nightOverlay=Ct("night-overlay"),this.fadeEl=Ct("fade"),this.toastsEl=Ct("toasts"),this.promptEl=Ct("prompt"),this.promptText=Ct("prompt-text"),this.buildBanner=Ct("build-banner"),this.crosshair=Ct("crosshair"),this.fxStatus=Ct("fx-status"),this.bindStatic(),this.buildCompass(),this.buildInventory(),this.buildVitalRefs(),this.modalRoot.addEventListener("mousedown",e=>{e.target===this.modalRoot&&this.modal&&!["ending-choice","death"].includes(this.modal)&&this.actions.onCancelModal()}),window.addEventListener("keydown",e=>{if(e.code==="Escape"){if(this.nightActive||!this.modal||this.modal==="ending-choice"||this.modal==="death")return;e.preventDefault(),this.actions.onCancelModal()}else(e.code==="Enter"||e.code==="Space")&&this.nightActive&&(e.preventDefault(),this.dismissNightOverlay())})}bindStatic(){Ct("btn-start").addEventListener("click",()=>this.actions.onStartNew()),Ct("btn-continue").addEventListener("click",()=>this.actions.onContinue()),Ct("btn-title-manual").addEventListener("click",()=>this.actions.onOpenManual()),Ct("btn-title-sound").addEventListener("click",()=>this.actions.onToggleSound()),Ct("night-continue").addEventListener("click",t=>{t.stopPropagation(),this.dismissNightOverlay()}),this.nightOverlay.addEventListener("click",()=>{this.nightActive&&Date.now()-this.nightStartedAt>500&&this.dismissNightOverlay()})}buildCompass(){const t=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SW",225],["W",270],["NW",315]],e=Ct("compass-labels");for(const[n,i]of t){const s=document.createElement("span");s.className="c-label"+(n.length===1?" cardinal":"")+(n==="N"?" north":""),s.textContent=n,e.appendChild(s),this.compassLabels.push({el:s,bearing:i})}}buildInventory(){const t=Ct("inventory");for(const e of Ia){const n=Sr[e],i=document.createElement("div");i.className="inv-chip",i.innerHTML=`<i style="--c:${n.color}"></i><span class="short">${n.short}</span><b>0</b>`,t.appendChild(i),this.inventoryEls.set(e,{root:i,value:i.querySelector("b")})}}buildVitalRefs(){for(const t of["warmth","hunger","resolve","health"]){const e=document.querySelector(`.vital[data-vital="${t}"]`);if(!e)continue;const n=e.querySelector(".v-fill"),i=e.querySelector(".v-num");this.vitalsEls[t]={fill:n,num:i,row:e}}if(this.memoryBars=Array.from(document.querySelectorAll("#hud-memory-bars i")),this.memoryBars.length===0){const t=Ct("hud-memory-bars");for(let e=0;e<5;e++){const n=document.createElement("i");t.appendChild(n),this.memoryBars.push(n)}}this.corePips=Array.from(document.querySelectorAll("#hud-cores i"))}setTitle(t,e,n){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden"),this.endingRoot.classList.add("hidden");const i=Ct("btn-start"),s=Ct("btn-continue"),a=i.parentElement,o=Ct("btn-start-label");t?(s.classList.remove("hidden"),s.classList.add("btn"),s.classList.add("primary"),s.classList.remove("ghost"),i.classList.add("ghost"),i.classList.remove("primary"),o.textContent="NEW ARRIVAL",a.insertBefore(s,i),Ct("title-save-note").textContent=e?"Journey complete. Start a new arrival to walk the loop again.":"Saved journey found. Continue where the forest remembers you."):(s.classList.add("hidden"),i.classList.add("primary"),i.classList.remove("ghost"),o.textContent="ENTER THE FOREST",a.insertBefore(i,s),Ct("title-save-note").textContent=e?"Both endings uncovered. Start a new arrival to walk the loop again.":"Three nights. One cabin. One way out."),this.setMuted(n)}setMuted(t){Ct("btn-title-sound").textContent=t?"SOUND: OFF":"SOUND: ON"}showHud(){this.titleScreen.classList.add("hidden"),this.hud.classList.remove("hidden"),this.cache={}}hideHud(){this.hud.classList.add("hidden")}showTitleChrome(){this.titleScreen.classList.remove("hidden"),this.hud.classList.add("hidden")}setText(t,e){if(this.cache[t]===e)return;this.cache[t]=e;const n=document.getElementById(t);n&&(n.textContent=e)}updateHud(t){const e=Ir(t.night);this.setText("hud-night",`NIGHT ${di(t.night)}`),this.setText("hud-night-title",e.title),this.setText("hud-dawn-time",`${Pg(t.timeLeft)} TO DAWN`);const n=Math.round(Nt(t.timeLeft/Ki,0,1)*100);this.cache.dawnPct!==n&&(this.cache.dawnPct=n,Ct("hud-dawn-fill").style.width=`${n}%`),this.setText("hud-objective",t.objective),this.setText("hud-objective-detail",t.objectiveDetail),this.setText("hud-objective-dist",t.targetDist!==null?`${Math.round(t.targetDist)} M`:"");const i=[["warmth",t.warmth],["hunger",t.hunger],["resolve",t.resolve],["health",t.hp]];for(const[v,m]of i){const p=this.vitalsEls[v];if(!p)continue;const S=Math.round(Nt(m,0,100)),b=`v-${v}`;this.cache[b]!==S&&(this.cache[b]=S,p.fill.style.width=`${S}%`,p.num.textContent=String(S));const _=m<28,E=`v-low-${v}`;this.cache[E]!==_&&(this.cache[E]=_,p.row.classList.toggle("low",_))}[t.cores.alpha,t.cores.beta,t.cores.gamma].forEach((v,m)=>{const p=`core-${m}`;this.cache[p]!==v&&(this.cache[p]=v,this.corePips[m]?.classList.toggle("on",v))});const a=Math.round(Nt(t.imitation,0,100));this.setText("hud-imitation",`${a}%`);const o=a<=0?0:Nt(Math.ceil(a/20),1,5);this.cache.memoryBars!==o&&(this.cache.memoryBars=o,this.memoryBars.forEach((v,m)=>v.classList.toggle("on",m<o)));for(const v of Ia){const m=this.inventoryEls.get(v);if(!m)continue;const p=t.inv[v];if(this.cache[`inv-${v}`]!==p){const S=this.lastInv?this.lastInv[v]:p;this.cache[`inv-${v}`]=p,m.value.textContent=String(p),p>S&&(m.root.classList.remove("bump"),m.root.offsetWidth,m.root.classList.add("bump"))}}this.lastInv={...t.inv};const l=t.prompt??"";this.cache.prompt!==l&&(this.cache.prompt=l,t.prompt?(this.promptText.textContent=t.prompt,this.promptEl.classList.remove("hidden")):this.promptEl.classList.add("hidden"));const c=t.buildMode?t.ghostValid?"build":"invalid":"idle";if(this.cache.crosshair!==c&&(this.cache.crosshair=c,this.crosshair.classList.toggle("build",c==="build"),this.crosshair.classList.toggle("invalid",c==="invalid")),t.buildMode){this.cache.buildBanner!=="on"&&(this.cache.buildBanner="on",this.buildBanner.classList.remove("hidden")),this.setText("build-banner-name",ws[t.buildMode].name),this.setText("build-banner-msg",t.buildMsg);const v=!t.ghostValid;this.cache.buildBad!==v&&(this.cache.buildBad=v,Ct("build-banner-msg").classList.toggle("bad",v))}else this.cache.buildBanner!=="off"&&(this.cache.buildBanner="off",this.buildBanner.classList.add("hidden"));const h=t.pulseCooldown>.05?`${Math.ceil(t.pulseCooldown)}s`:"READY";if(this.cache.pulse!==h){this.cache.pulse=h;const v=Ct("radio-pulse");v.textContent=h,v.classList.toggle("cooling",h!=="READY")}const u=Nt(t.danger,0,1),d=Nt(t.cold,0,1);(Math.abs(u-this.lastDanger)>.025||Math.abs(d-this.lastCold)>.025)&&(this.lastDanger=u,this.lastCold=d,this.fxStatus.style.setProperty("--danger",(u*.82).toFixed(2)),this.fxStatus.style.setProperty("--cold",(d*.7).toFixed(2)));for(const{el:v,bearing:m}of this.compassLabels){const p=To(m+t.yawDeg);if(Math.abs(p)>82){v.style.display!=="none"&&(v.style.display="none");continue}v.style.display==="none"&&(v.style.display=""),v.style.left=`${50+p*.62}%`;const S=Nt((82-Math.abs(p))/16,0,1);v.style.opacity=String((m%90===0?.85:.5)*S)}const f=Ct("compass-target");if(t.targetRel!==null&&t.targetDistCompass!==null){const v=t.targetRel;Math.abs(v)<=80?(f.style.display="",f.style.left=`${Nt(50+v*.62,6,94)}%`,f.style.opacity=String(Nt((80-Math.abs(v))/12,0,1))):f.style.display="none",Ct("compass-caption").textContent=`${t.targetLabel.toUpperCase()} · ${Math.round(t.targetDistCompass)} M`}else f.style.display="none",Ct("compass-caption").textContent=t.inRelay?"THE RELAY · BELOW THE FOREST":"NO ACTIVE SIGNAL";const g=Ct("compass-home");t.homeRel!==null&&t.homeDist>8&&Math.abs(t.homeRel)<=80?(g.style.display="",g.style.left=`${Nt(50+t.homeRel*.62,6,94)}%`,g.style.opacity=String(.75*Nt((80-Math.abs(t.homeRel))/12,0,1))):g.style.display="none"}showRadio(t,e,n=9e3){window.clearTimeout(this.radioTimer);const i=Ct("radio-panel");i.classList.add("talking"),Ct("radio-speaker").textContent=t,Ct("radio-status").textContent="RECEIVING",Ct("radio-text").textContent=e,this.radioTimer=window.setTimeout(()=>{i.classList.remove("talking"),Ct("radio-speaker").textContent="CARRIER WAVE",Ct("radio-status").textContent="LISTENING",Ct("radio-text").textContent="Only the wind on this channel."},n)}clearRadio(){window.clearTimeout(this.radioTimer),Ct("radio-panel").classList.remove("talking"),Ct("radio-speaker").textContent="CARRIER WAVE",Ct("radio-status").textContent="LISTENING",Ct("radio-text").textContent="Only the wind on this channel."}toast(t,e="info",n=3200){for(;this.toastsEl.children.length>=3;)this.toastsEl.firstElementChild?.remove();const i=document.createElement("div");i.className=`toast ${e}`,i.textContent=t,i.style.animationDuration="0.3s, 0.45s",i.style.animationDelay=`0s, ${(n/1e3).toFixed(2)}s`,this.toastsEl.appendChild(i),window.setTimeout(()=>i.remove(),n*1e3+600)}fadeTo(t,e=550){return this.fadeEl.style.transitionDuration=`${e}ms`,t?this.fadeEl.classList.remove("clear"):(this.fadeEl.offsetWidth,this.fadeEl.classList.add("clear")),new Promise(n=>window.setTimeout(n,e+40))}showNightOverlay(t,e,n,i,s){window.clearTimeout(this.nightTimer),this.nightActive=!0,this.nightStartedAt=Date.now(),this.nightCallback=s,Ct("night-kicker").textContent=`NIGHT ${di(t)}`,Ct("night-title").textContent=e,Ct("night-line").textContent=n;const a=Ct("night-lines");a.innerHTML="",i.forEach((o,l)=>{const c=document.createElement("li");c.textContent=o,c.style.animationDelay=`${.25+l*.18}s`,a.appendChild(c)}),this.nightOverlay.classList.add("active"),this.nightTimer=window.setTimeout(()=>this.dismissNightOverlay(),5200)}dismissNightOverlay(){if(!this.nightActive)return;this.nightActive=!1,window.clearTimeout(this.nightTimer),this.nightOverlay.classList.remove("active");const t=this.nightCallback;this.nightCallback=null,t&&t()}showModal(t,e){this.modal=t,this.modalRoot.innerHTML=e,this.modalRoot.classList.remove("hidden"),this.modalRoot.scrollTop=0}closeModal(){this.modal=null,this.modalRoot.classList.add("hidden"),this.modalRoot.innerHTML=""}closeEnding(){this.endingRoot.classList.add("hidden"),this.endingRoot.innerHTML="",this.endingRoot.classList.remove("become")}bindCancel(t=this.modalRoot){t.querySelectorAll('[data-action="cancel"]').forEach(e=>{e.addEventListener("click",()=>this.actions.onCancelModal())})}openBuildMenu(t){const e=Ia.map(i=>{const s=Sr[i];return`<span class="bank-chip"><i style="--c:${s.color}"></i><span>${s.short}</span>${t[i]}</span>`}).join(""),n=jo.map(i=>{const s=Object.entries(i.cost).every(([o,l])=>t[o]>=(l??0)),a=Object.entries(i.cost).map(([o,l])=>{const c=o;return`<span class="cost-chip${t[c]<(l??0)?" missing":""}">${Sr[c].name} ${l}</span>`}).join("");return`
        <button class="build-card" type="button" data-build="${i.id}" ${s?"":"disabled"}>
          <span class="bc-key">${i.hotkey}</span>
          <div class="bc-top">
            <span class="bc-icon">${Rg[i.id]}</span>
            <span class="bc-name">${i.name}</span>
          </div>
          <div class="bc-tag">${i.tag}</div>
          <div class="bc-desc">${i.desc}</div>
          <div class="bc-cost">${a}</div>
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
      </div>`),this.modalRoot.querySelectorAll(".build-card").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.build;this.actions.onSelectBuild(s)})}),this.bindCancel()}openJournal(t,e){const n=new Set(t.clues),i=t.clues.length,s=Ea.map((h,u)=>{const d=wr[h];if(!n.has(h))return`<div class="clue-item locked">
          <span class="clue-icon">?</span>
          <span class="clue-text"><strong>Unrecovered memory ${di(u+1)}</strong><small>Still out there in the dark.</small></span>
        </div>`;const f=d.kind==="core"?"CORE":d.kind==="recording"?"REC":"NOTE";return`<button class="clue-item${d.kind==="core"?" core":""}" type="button" data-clue="${h}">
        <span class="clue-icon">${f}</span>
        <span class="clue-text"><strong>${ze(d.title)}</strong><small>${ze(d.meta)}</small></span>
        <span class="clue-open">OPEN →</span>
      </button>`}).join(""),a=t.memory.buildsPlaced,o=Math.round(t.memory.distance),l=`
      <div class="jm-stats">
        <div class="jm-stat"><span>NIGHTS</span><strong>${t.memory.nightsSurvived+1}</strong></div>
        <div class="jm-stat"><span>STEPS</span><strong>${t.memory.steps}</strong></div>
        <div class="jm-stat"><span>DISTANCE</span><strong>${o} m</strong></div>
        <div class="jm-stat"><span>BUILDS</span><strong>${a}</strong></div>
      </div>`,c=sg.map(h=>`<li>${ze(h)}</li>`).join("");this.showModal("journal",`<div class="sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">FIELD JOURNAL · ${di(i)} / ${Ea.length} FRAGMENTS</div>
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
      </div>`),this.modalRoot.querySelectorAll(".clue-item[data-clue]").forEach(h=>{h.addEventListener("click",()=>this.actions.onClueOpen(h.dataset.clue))}),this.bindCancel(),this.drawHeatmap(t)}drawHeatmap(t){const e=document.getElementById("journal-heatmap");if(!e)return;const n=e.getContext("2d");if(!n)return;const i=e.width,s=e.height,a=176,o=g=>(g+a/2)/a*i,l=g=>(g+a/2)/a*s;n.fillStyle="#041012",n.fillRect(0,0,i,s),n.strokeStyle="rgba(122,182,184,0.08)",n.lineWidth=1;for(let g=0;g<=11;g++){const v=g/11*i,m=g/11*s;n.beginPath(),n.moveTo(v,0),n.lineTo(v,s),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(i,m),n.stroke()}n.strokeStyle="rgba(122,182,184,0.09)";for(const g of[22,44,66,86])n.beginPath(),n.ellipse(o(0),l(0),g/a*i,g/a*s,0,0,Math.PI*2),n.stroke();const c=Object.entries(t.pathMemory);let h=1;for(const[,g]of c)h=Math.max(h,g);const u=4/a*i,d=4/a*s;for(const[g,v]of c){if(v<=0)continue;const[m,p]=g.split(",").map(Number);if(!Number.isFinite(m)||!Number.isFinite(p))continue;const S=m*4,b=p*4,_=Math.pow(Nt(v/h,0,1),.6),E=Math.round(45+_*210),T=Math.round(135+_*45),C=Math.round(165-_*80),D=.12+_*.78,M=o(S),y=l(b);M<-u||y<-d||M>i||y>s||(n.fillStyle=`rgba(${E},${T},${C},${D.toFixed(2)})`,n.fillRect(M,y,u-1,d-1))}const f=[[0,0,"CAMP","#ffb056"],[8,-46,"RANGER","#d6e5df"],[58,-10,"TOWER","#d6e5df"],[-56,-18,"ECHO","#d6e5df"],[36,-42,"RELAY","#d6e5df"]];n.font='600 15px "IBM Plex Mono", monospace';for(const[g,v,m,p]of f){const S=o(g),b=l(v);n.save(),n.translate(S,b),n.rotate(Math.PI/4),n.fillStyle=p,n.fillRect(-4,-4,8,8),n.restore(),n.fillStyle=p,n.textAlign="left",n.fillText(m,S+9,b+5)}n.strokeStyle="rgba(127,227,230,0.35)",n.lineWidth=1.5,n.strokeRect(.5,.5,i-1,s-1),n.fillStyle="rgba(127,227,230,0.5)",n.font='500 13px "IBM Plex Mono", monospace',n.textAlign="left",n.fillText("BLACKPINE SECTOR · 176 M",14,s-14)}openNote(t,e){const n=t.id,i=t.kind==="recording"||t.kind==="core",s=t.kind==="core"?"RECOVERED ECHO CORE":t.kind==="recording"?"AUDIO LOG // TRANSCRIPT":"RECOVERED DOCUMENT",a=i?`<div class="rec-bar"><div class="rec-wave" aria-hidden="true">${Array.from({length:22}).map(()=>"<i></i>").join("")}</div><span class="rec-label">PLAYBACK RECOVERED · TRANSCRIPT ONLY</span></div>`:"",o=t.kind==="core"?"MEMORY FRAGMENT SECURED":t.kind==="recording"?"RECORDING ARCHIVED":"DOCUMENT ARCHIVED";this.showModal("note",`<article class="paper-sheet${i?" recording":""}" data-clue-id="${n}">
        <div class="note-meta"><span>${s}</span><span>${ze(t.meta)}</span></div>
        <h2 class="note-title">${ze(t.title)}${e?'<span class="new-badge">NEW</span>':""}</h2>
        <div class="note-source">${ze(t.source)}</div>
        ${a}
        <div class="note-body">${Cg(t.body)}</div>
        <div class="note-footer">
          <span class="note-tag">${o}</span>
          <button class="btn ghost small" type="button" data-action="cancel">CLOSE <span class="btn-arrow">→</span></button>
        </div>
      </article>`),this.bindCancel()}openRest(t,e){const n=Ir(t),i=e.map(s=>`<li>${ze(s)}</li>`).join("");this.showModal("rest",`<div class="sheet narrow confirm-sheet">
        <div class="sheet-head">
          <div>
            <div class="eyebrow">LET THE NIGHT TURN</div>
            <h2>Rest until Night ${di(t)}?</h2>
          </div>
          <button class="sheet-close" type="button" data-action="cancel" aria-label="Cancel rest">✕</button>
        </div>
        <p class="sub">The fire will hold. When you wake, Night ${di(t)} — ${ze(n.title)} — will have already rearranged itself around what the forest remembers.</p>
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
            <p class="sub">${ze(e??"The forest waits. It is patient.")}</p>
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
      </div>`);const s={...t},a=document.getElementById("set-sens"),o=document.getElementById("set-vol");a.addEventListener("input",()=>{s.sensitivity=Number(a.value),Ct("set-sens-out").textContent=`${s.sensitivity.toFixed(2)}×`,this.actions.onSettingsChange({...s})}),o.addEventListener("input",()=>{s.volume=Number(o.value)/100,Ct("set-vol-out").textContent=`${Math.round(s.volume*100)}%`,this.actions.onSettingsChange({...s})}),this.modalRoot.querySelector('[data-pause="resume"]')?.addEventListener("click",()=>this.actions.onResume()),this.modalRoot.querySelector('[data-pause="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.bindCancel()}openManual(){this.showModal("manual",`<div class="sheet medium">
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
        <p class="sub">${ze(t??"Cold, hunger, or something in the trees caught up with you. The clearing still remembers your name.")}</p>
        <ul class="confirm-list">
          <li>You wake beside the cold fire ring.</li>
          <li>Warmth and body return to a weak flicker.</li>
          <li>You lose a quarter of what you carried.</li>
          <li>The forest does not forget. Your buildings remain.</li>
        </ul>
        <div class="sheet-actions">
          <button class="btn primary" type="button" data-death="respawn">WAKE BESIDE THE CLEARING <span class="btn-arrow">→</span></button>
        </div>
      </div>`),this.modalRoot.querySelector('[data-death="respawn"]')?.addEventListener("click",()=>this.actions.onRespawn())}openEndingChoice(){const t=["alpha","beta","gamma"].map(e=>`<span class="core-chip">◆ ${Eo[e]}</span>`).join("");this.showModal("ending-choice",`<div class="sheet">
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
      </div>`),this.modalRoot.querySelectorAll("[data-ending]").forEach(e=>{e.addEventListener("click",()=>this.actions.onChooseEnding(e.dataset.ending))})}showEnding(t,e){const n=ig[t];this.closeModal(),this.hideHud(),this.endingRoot.className=`ending-root${t==="become"?" become":""}`;const i=n.paragraphs.map((s,a)=>`<p style="animation-delay:${(.7+a*.45).toFixed(2)}s">${ze(s)}</p>`).join("");this.endingRoot.innerHTML=`
      <div class="ending-inner">
        <div class="ending-kicker">${ze(n.kicker)}</div>
        <h2 class="ending-title">${ze(n.title)}</h2>
        <div class="ending-body">${i}</div>
        <div class="ending-last">${ze(n.lastLine)}</div>
        <div class="ending-stats">
          <div class="ending-stat"><span>NIGHTS SURVIVED</span><strong>${di(e.nights)}</strong></div>
          <div class="ending-stat"><span>FRAGMENTS</span><strong>${e.clues} / ${Ea.length}</strong></div>
          <div class="ending-stat"><span>STRUCTURES LEFT</span><strong>${e.builds}</strong></div>
          <div class="ending-stat"><span>WALKED</span><strong>${Math.round(e.distance)} m</strong></div>
          <div class="ending-stat"><span>ECHO CORES</span><strong>${e.cores} / 3</strong></div>
        </div>
        <div class="ending-actions">
          <button class="btn ghost" type="button" data-end="title"><span>RETURN TO TITLE</span><span class="btn-arrow">↩</span></button>
          <button class="btn ${t==="become"?"cyan":"primary"}" type="button" data-end="again"><span>BEGIN AGAIN</span><span class="btn-arrow">→</span></button>
        </div>
      </div>`,this.endingRoot.classList.remove("hidden"),this.endingRoot.scrollTop=0,this.endingRoot.querySelector('[data-end="title"]')?.addEventListener("click",()=>this.actions.onReturnTitle()),this.endingRoot.querySelector('[data-end="again"]')?.addEventListener("click",()=>this.actions.onPlayAgain())}}class Lg{ctx=null;master=null;sfx=null;noiseBuffer=null;windFilter=null;windGain=null;droneGain=null;padGain=null;fireGain=null;dangerGain=null;started=!1;volume=.7;muted=!1;firePopTimer=0;chimeTimer=6;heartTimer=0;env={fire:0,danger:0,cold:0,inRelay:!1};get ready(){return this.started&&!!this.ctx}async init(){if(this.started){this.ctx?.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e,this.started=!0;const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=20,i.ratio.value=5,i.attack.value=.005,i.release.value=.25,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=.9,s.connect(n),this.sfx=s;const a=Math.floor(e.sampleRate*2),o=e.createBuffer(1,a,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=Math.random()*2-1;this.noiseBuffer=o,this.buildWind(e,n),this.buildDrone(e,n),this.buildPad(e,n),this.buildFire(e,n),this.buildDanger(e,n),e.state==="suspended"&&await e.resume()}catch{this.started=!1,this.ctx=null}}loopNoise(t){const e=t.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(),e}lfo(t,e,n,i){const s=t.createOscillator(),a=t.createGain();s.frequency.value=e,a.gain.value=n,s.connect(a),a.connect(i),s.start()}buildWind(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.7;const s=t.createGain();s.gain.value=.14,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.061,180,i.frequency),this.lfo(t,.093,.045,s.gain),this.windFilter=i,this.windGain=s}buildDrone(t,e){const n=t.createGain();n.gain.value=.055;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=230,i.Q.value=.6,i.connect(n),n.connect(e),[43.65,65.41,87.31,110].forEach((a,o)=>{const l=t.createOscillator();l.type=o%2===0?"sine":"triangle",l.frequency.value=a*(1+(o===3?.0025:0));const c=t.createGain();c.gain.value=o===3?.16:.36,l.connect(c),c.connect(i),l.start(),o<2&&this.lfo(t,.031+o*.017,.1,c.gain)}),this.droneGain=n}buildPad(t,e){const n=t.createGain();n.gain.value=.035;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=640,i.Q.value=.4,i.connect(n),n.connect(e),[220,261.63,329.63,392,493.88].forEach((a,o)=>{const l=t.createOscillator();l.type="sine",l.frequency.value=a,l.detune.value=(o-2)*3.5;const c=t.createGain();c.gain.value=.11+(o===4?-.04:0),l.connect(c),c.connect(i),l.start(),this.lfo(t,.043+o*.021,.08,c.gain)}),this.lfo(t,.027,180,i.frequency),this.padGain=n}buildFire(t,e){const n=this.loopNoise(t),i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=720,i.Q.value=.55;const s=t.createGain();s.gain.value=0,n.connect(i),i.connect(s),s.connect(e),this.lfo(t,.8,170,i.frequency),this.fireGain=s}buildDanger(t,e){const n=t.createGain();n.gain.value=0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=150;const s=t.createOscillator();s.type="sawtooth",s.frequency.value=38;const a=t.createOscillator();a.type="triangle",a.frequency.value=57.3;const o=t.createGain();o.gain.value=.35,s.connect(i),a.connect(o),o.connect(i),i.connect(n),n.connect(e),s.start(),a.start(),this.lfo(t,.19,.04,n.gain),this.dangerGain=n}setVolume(t,e){this.volume=Nt(t,0,1),this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.08)}update(t,e){this.env=e;const n=this.ctx;if(!n||!this.started)return;const i=n.currentTime,s=Nt(e.fire,0,1),a=Nt(e.danger,0,1),o=e.inRelay?.065:.032+a*.018;if(this.fireGain?.gain.setTargetAtTime(s*.12,i,.25),this.dangerGain?.gain.setTargetAtTime(a*.14+e.cold*.05,i,.6),this.padGain?.gain.setTargetAtTime(o,i,1.4),this.windGain?.gain.setTargetAtTime(e.inRelay?.018:.13,i,1),this.droneGain?.gain.setTargetAtTime(e.inRelay?.085:.052,i,1.2),s>.12&&(this.firePopTimer-=t,this.firePopTimer<=0&&(this.firePopTimer=.08+Math.random()*.35,this.firePop(s))),this.chimeTimer-=t,this.chimeTimer<=0){this.chimeTimer=9+Math.random()*15;const c=[440,523.25,587.33,659.25,783.99,880],h=c[Math.floor(Math.random()*c.length)];this.tone(h,3.4,"sine",.022,h*.997,0,.8),Math.random()>.5&&this.tone(h*1.5,2.6,"sine",.011,h*1.5,.35,1)}if(a>.25||e.cold>.45){if(this.heartTimer-=t,this.heartTimer<=0){this.heartTimer=.82-Math.min(.25,a*.22);const c=.13*Math.max(a,e.cold*.8);this.thump(56,c),setTimeout(()=>this.thump(48,c*.72),160)}}else this.heartTimer=0}firePop(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuffer)return;const n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=900+Math.random()*1800,i.Q.value=1.8;const s=e.createGain(),a=e.currentTime,o=(.025+Math.random()*.075)*t;s.gain.setValueAtTime(o,a),s.gain.exponentialRampToValueAtTime(1e-4,a+.06+Math.random()*.05),n.connect(i),i.connect(s),s.connect(this.sfx),n.start(a,Math.random(),.16)}thump(t,e){const n=this.ctx;if(!n||!this.sfx)return;const i=n.currentTime,s=n.createOscillator(),a=n.createGain();s.type="sine",s.frequency.setValueAtTime(t*1.35,i),s.frequency.exponentialRampToValueAtTime(t*.72,i+.16),a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),i+.018),a.gain.exponentialRampToValueAtTime(1e-4,i+.22),s.connect(a),a.connect(this.sfx),s.start(i),s.stop(i+.25)}tone(t,e,n,i,s,a=0,o=.01){const l=this.ctx;if(!l||!this.sfx)return;const c=l.currentTime+a,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(Math.max(20,t),c),s!==void 0&&h.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+e),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(this.sfx),h.start(c),h.stop(c+e+.05)}noiseBurst(t,e,n,i,s="bandpass",a=0){const o=this.ctx;if(!o||!this.sfx||!this.noiseBuffer)return;const l=o.currentTime+a,c=o.createBufferSource();c.buffer=this.noiseBuffer;const h=o.createBiquadFilter();h.type=s,h.frequency.value=e,h.Q.value=n;const u=o.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),l+.015),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(u),u.connect(this.sfx),c.start(l,Math.random(),t+.05)}click(){this.tone(620,.06,"triangle",.04,440)}select(){this.tone(330,.09,"sine",.05,494),this.tone(660,.14,"sine",.03,880,.05)}pickup(t){const e={wood:220,stone:140,fiber:392,ember:587,ration:330}[t];this.noiseBurst(.09,e*2,1.1,.05),this.tone(e,.16,"triangle",.055,e*1.5,.02),t==="ember"&&this.tone(e*2,.6,"sine",.035,e*2.02,.06,.05)}build(){this.noiseBurst(.12,180,.7,.12,"lowpass"),this.tone(92,.18,"triangle",.09,58),this.noiseBurst(.08,1300,1.2,.05,"bandpass",.07),this.tone(392,.2,"sine",.035,587,.1)}deny(){this.tone(130,.12,"square",.025,96)}step(t){this.noiseBurst(t?.09:.12,t?320:230,.8,t?.07:.045,"lowpass"),this.noiseBurst(.04,1900,1,.012)}radioStart(){this.noiseBurst(.26,1500,.7,.055),this.tone(880,.05,"sine",.03,720,.02),this.tone(660,.06,"sine",.025,990,.1),this.noiseBurst(.14,900,.9,.035,"bandpass",.18)}pulse(){this.noiseBurst(.3,500,.6,.04),this.tone(880,.55,"sine",.085,440,.02,.02),this.tone(880,.9,"sine",.035,440,.34,.03),this.tone(1320,.4,"sine",.025,660,.18)}damage(){this.noiseBurst(.25,130,.8,.16,"lowpass"),this.tone(70,.35,"sawtooth",.07,42),this.noiseBurst(.12,2400,2,.05,"bandpass",.02)}corePickup(){[392,523.25,659.25,783.99].forEach((t,e)=>{this.tone(t,1.6,"sine",.055,t*1.002,e*.12,.04),this.tone(t*2,.9,"triangle",.015,t*2,e*.12+.02,.04)}),this.noiseBurst(.8,5e3,.8,.025,"highpass")}nightShift(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(164.8,e),n.frequency.exponentialRampToValueAtTime(55,e+2.6),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.1,e+.6),i.gain.exponentialRampToValueAtTime(1e-4,e+3.1),n.connect(i),i.connect(this.sfx),n.start(e),n.stop(e+3.2),this.noiseBurst(2.4,320,.4,.1,"lowpass",.1),[659.25,587.33,440,329.63].forEach((s,a)=>{this.tone(s,2.2,"sine",.03,s*.995,.5+a*.32,.15)})}gainBurst(){this.noiseBurst(.08,2600,2,.05),this.tone(330,.12,"square",.03,495)}ending(){this.noiseBurst(2.8,180,.5,.09,"lowpass"),[110,220,277.18,329.63,440,554.37].forEach((t,e)=>{this.tone(t,5.5,"sine",.045,t,e*.28,1.4)})}}const Tr="afterlight_save_v1",gh="afterlight_settings_v1",Ig=10,wc=.0022;function Ng(r){return jo[r]}function Co(){return{sensitivity:1,volume:.75,muted:!1}}function Ug(){try{const r=localStorage.getItem(gh);if(!r)return Co();const t=JSON.parse(r);return{sensitivity:Nt(Number(t.sensitivity??1),.4,2),volume:Nt(Number(t.volume??.75),0,1),muted:!!(t.muted??!1)}}catch{return Co()}}function bc(r){try{localStorage.setItem(gh,JSON.stringify(r))}catch{}}function Po(r){return{version:1,night:1,timeLeft:Ki,inv:{...uh},hp:100,warmth:100,hunger:100,resolve:100,cores:{alpha:!1,beta:!1,gamma:!1},clues:["arrival"],builds:[],pathMemory:{},memory:{steps:0,distance:0,buildsPlaced:0,nightsSurvived:0,pulseCount:0},inRelay:!1,completed:null,flashlightOn:!0,settings:{...r},savedAt:Date.now(),player:{x:0,z:5.5,yaw:0,pitch:0}}}function Ec(){try{const r=localStorage.getItem(Tr);if(!r)return null;const t=JSON.parse(r);if(!t||t.version!==1)return null;const e=Po(Co()),n={...e.inv,...t.inv??{}},i={...e,...t,inv:n,cores:{...e.cores,...t.cores??{}},memory:{...e.memory,...t.memory??{}},clues:Array.isArray(t.clues)?t.clues:["arrival"],builds:Array.isArray(t.builds)?t.builds:[],pathMemory:t.pathMemory&&typeof t.pathMemory=="object"?t.pathMemory:{},player:{...e.player,...t.player??{}},settings:{...e.settings,...t.settings??{}}};return(typeof i.night!="number"||i.night<1)&&(i.night=1),(typeof i.timeLeft!="number"||i.timeLeft<=0)&&(i.timeLeft=Ki),i}catch{return null}}function ys(r){return r*180/Math.PI}class Fg{canvas;renderer;scene;camera;composer;bloom;world;ui;audio=new Lg;state;settings;mode="title";hasSave=!1;savedCompleted=null;elapsed=0;lastFrame=performance.now();keys=new Set;player={x:0,z:5.5};yaw=0;pitch=0;velX=0;velZ=0;bobPhase=0;bobAmp=0;fovCurrent=52;stepTimer=0;pathTimer=0;saveTimer=15;hudTimer=0;radioTimer=0;pulseCooldown=0;currentDanger=0;shake=0;warnAt={};transitioning=!1;busyFade=!1;dead=!1;endingOpen=!1;noteContext={fromJournal:!1};suppressUnlock=!1;pointerLocked=!1;dragging=!1;lockWarnShown=!1;buildMode=null;ghostValid=!1;buildMsg="";ghostX=0;ghostY=0;ghostZ=0;ghostRy=0;nextBuildId=1;shelterNotified=!1;deniedAt=0;interaction=null;radioQueue=[];radioBusy=!1;hudView;frameHandle=0;constructor(t){this.canvas=t,this.settings=Ug(),this.state=Po(this.settings),this.renderer=new X0({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1});const e=Math.min(window.devicePixelRatio||1,1.6);this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=we,this.renderer.toneMapping=Lo,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ac,this.scene=new Ru,this.camera=new Ke(52,window.innerWidth/window.innerHeight,.06,260),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.world=new Ag(this.scene),this.world.attachFlashlight(this.camera),this.world.setFlashlight(!1,!1,!1);const n=new un(1,1,{type:En,samples:4});this.composer=new Z0(this.renderer,n),this.composer.setPixelRatio(e),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new j0(this.scene,this.camera)),this.bloom=new ns(new lt(window.innerWidth,window.innerHeight),.5,.6,.72),this.composer.addPass(this.bloom),this.composer.addPass(new tg),this.ui=new Dg({onStartNew:()=>this.handleStartNew(),onContinue:()=>this.handleContinue(),onOpenManual:()=>{this.audio.init(),this.audio.click(),this.ui.openManual()},onToggleSound:()=>this.handleToggleSound(),onSelectBuild:i=>this.handleSelectBuild(i),onCancelModal:()=>this.handleCancelModal(),onResume:()=>this.handleResume(),onReturnTitle:()=>this.handleReturnTitle(),onConfirmRest:()=>this.handleConfirmRest(),onChooseEnding:i=>this.handleChooseEnding(i),onRespawn:()=>this.handleRespawn(),onPlayAgain:()=>this.handlePlayAgain(),onSettingsChange:i=>this.handleSettingsChange(i),onClueOpen:i=>this.handleClueOpen(i),onConfirmNewGame:()=>this.handleConfirmNewGame()}),this.hudView={night:1,timeLeft:Ki,objective:"",objectiveDetail:"",targetLabel:"",targetDist:null,hp:100,warmth:100,hunger:100,resolve:100,inv:{...uh},imitation:0,cores:{alpha:!1,beta:!1,gamma:!1},prompt:null,buildMode:null,ghostValid:!0,buildMsg:"",pulseCooldown:0,danger:0,cold:0,yawDeg:0,targetRel:null,targetDistCompass:null,homeRel:null,homeDist:0,inRelay:!1},this.bindEvents(),this.bootTitle(),this.installDebug(),this.lastFrame=performance.now(),this.loop()}bindEvents(){window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),document.addEventListener("pointerlockchange",()=>this.onPointerLockChange()),document.addEventListener("pointerlockerror",()=>this.onPointerLockUnavailable()),window.addEventListener("mousemove",t=>{this.simRunning&&(document.pointerLockElement===this.canvas?this.applyLook(t.movementX||0,t.movementY||0):this.dragging&&!this.buildMode&&this.applyLook(t.movementX||0,t.movementY||0))}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("mousedown",t=>{this.simRunning&&(t.button===0?this.buildMode?this.tryPlaceBuild():document.pointerLockElement!==this.canvas&&(this.dragging=!0,this.requestPointerLock()):t.button===2&&this.buildMode&&this.cancelBuildMode())}),window.addEventListener("mouseup",()=>{this.dragging=!1})}handleResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.composer.setSize(t,e),this.bloom.setSize(t,e)}applyLook(t,e){const n=this.state.settings.sensitivity,i=Nt(t,-120,120),s=Nt(e,-120,120);this.yaw-=i*wc*n,this.pitch-=s*wc*n,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2),this.pitch=Nt(this.pitch,-1.32,1.32)}onPointerLockChange(){const t=document.pointerLockElement===this.canvas;if(this.pointerLocked=t,t){this.suppressUnlock=!1;return}if(this.suppressUnlock){this.suppressUnlock=!1;return}this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.endingOpen&&!this.dead&&!this.busyFade&&this.openPause("The forest waits. It is patient.")}onPointerLockUnavailable(){this.lockWarnShown||(this.lockWarnShown=!0,this.mode==="playing"&&this.ui.toast("Mouse capture is unavailable. Drag to look, or click the world to try again.","info",4200))}requestPointerLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.onPointerLockUnavailable())}catch{this.onPointerLockUnavailable()}}releasePointerForModal(){this.keys.clear(),document.pointerLockElement===this.canvas&&(this.suppressUnlock=!0,document.exitPointerLock())}get simRunning(){return this.mode==="playing"&&!this.ui.modal&&!this.transitioning&&!this.busyFade&&!this.dead&&!this.endingOpen}onKeyDown(t){if(this.ui.modal==="build"){if(t.code==="KeyB"||t.code==="Tab"){t.preventDefault(),this.ui.closeModal(),this.handleResume();return}const e=/^Digit([1-9])$/.exec(t.code);if(e){const n=Number(e[1])-1,i=Ng(n);i&&this.canAfford(i.id)?this.handleSelectBuild(i.id):this.audio.deny()}return}if(this.ui.modal==="journal"){(t.code==="Tab"||t.code==="KeyJ")&&(t.preventDefault(),this.handleCancelModal());return}if(!this.ui.modal&&!(this.mode!=="playing"||this.transitioning||this.dead||this.endingOpen))switch(t.code){case"KeyW":case"KeyA":case"KeyS":case"KeyD":case"ShiftLeft":case"ShiftRight":case"ArrowLeft":case"ArrowRight":case"ArrowUp":case"ArrowDown":this.keys.add(t.code),t.code.startsWith("Arrow")&&t.preventDefault();break;case"KeyE":t.repeat||this.handleInteract();break;case"KeyF":t.repeat||this.toggleFlashlight();break;case"KeyB":t.repeat||this.openBuildWorkbench();break;case"Tab":case"KeyJ":t.preventDefault(),t.repeat||this.openJournal();break;case"KeyR":t.repeat||this.doRadioPulse();break;case"KeyG":t.repeat||this.eatRation();break;case"Escape":document.pointerLockElement||this.openPause("The forest waits. It is patient.");break}}onKeyUp(t){this.keys.delete(t.code)}bootTitle(){const t=Ec();this.hasSave=t!==null,this.savedCompleted=t?.completed??null,this.mode="title",this.ui.setTitle(this.hasSave,this.savedCompleted!==null,this.settings.muted),this.world.setFlashlight(!1,!1,!1),this.camera.fov=52,this.camera.updateProjectionMatrix(),this.ui.fadeTo(!1,950)}handleStartNew(){if(this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click(),this.hasSave||this.savedCompleted){this.ui.openNewConfirm();return}this.startFresh()}handleConfirmNewGame(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();try{localStorage.removeItem(Tr)}catch{}this.hasSave=!1,this.savedCompleted=null,this.startFresh()}startFresh(){this.state=Po(this.settings),this.settings={...this.settings},this.state.settings={...this.settings},this.beginSession(!0)}handleContinue(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.audio.click();const t=Ec();if(!t){this.startFresh();return}t.settings={...this.settings},this.state=t,this.hasSave=!0,this.beginSession(!1)}beginSession(t){if(this.ui.closeEnding(),this.ui.closeModal(),this.mode="playing",this.endingOpen=!1,this.dead=!1,this.transitioning=!1,this.busyFade=!1,this.noteContext.fromJournal=!1,this.keys.clear(),this.radioQueue=[],this.radioBusy=!1,this.radioTimer=0,this.introQueue=[],this.pulseCooldown=0,this.currentDanger=0,this.velX=0,this.velZ=0,this.shake=0,this.warnAt={},this.buildMode=null,this.world.setGhost(null),this.state.settings={...this.settings},this.state.player={...this.state.player},t)this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.shelterNotified=!1;else{this.player.x=this.state.player.x,this.player.z=this.state.player.z,this.yaw=this.state.player.yaw,this.pitch=this.state.player.pitch,this.shelterNotified=this.state.builds.some(e=>e.type==="wall"||e.type==="floor");for(const e of this.state.builds)this.world.addBuild({...e})}this.nextBuildId=this.state.builds.length+1,this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.state.inRelay&&this.world.setRelayActive(!0),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.camera.rotation.order="YXZ",this.fovCurrent=72,this.camera.fov=72,this.camera.updateProjectionMatrix(),this.ui.showHud(),this.ui.setMuted(this.settings.muted),this.ui.clearRadio(),this.audio.setVolume(this.settings.volume,this.settings.muted),this.saveTimer=15,this.hudTimer=0,this.lastFrame=performance.now(),t?(this.introQueue=tn.intro.map(e=>({speaker:e.speaker,text:e.text,duration:Math.max(5200,2800+e.text.length*42)})),this.save()):(this.queueRadio({speaker:"WREN",text:"Signal reacquired. The forest kept your place. Keep moving.",duration:5600}),this.ui.toast(`NIGHT ${String(this.state.night).padStart(2,"0")} — ${Ir(this.state.night).title}`,"memory",3600)),this.requestPointerLock(),this.ui.fadeTo(!1,750)}introQueue=[];handleToggleSound(){this.audio.init().then(()=>this.audio.setVolume(this.settings.volume,this.settings.muted)),this.settings.muted=!this.settings.muted,this.state.settings={...this.settings,muted:this.settings.muted},this.audio.setVolume(this.settings.volume,this.settings.muted),bc(this.settings),this.ui.setMuted(this.settings.muted),this.settings.muted&&this.ui.clearRadio()}handleSettingsChange(t){this.settings={...t},this.state.settings={...this.settings},this.audio.setVolume(this.settings.volume,this.settings.muted),bc(this.settings)}openPause(t){this.mode!=="playing"||this.ui.modal||this.transitioning||this.endingOpen||this.dead||(this.releasePointerForModal(),this.audio.click(),this.ui.openPause(this.settings,t))}save(){if(this.mode==="playing"){this.state.player={x:this.player.x,z:this.player.z,yaw:this.yaw,pitch:this.pitch},this.state.settings={...this.settings},this.state.savedAt=Date.now();try{localStorage.setItem(Tr,JSON.stringify(this.state)),this.hasSave=!0}catch{}}}handleReturnTitle(){this.save(),this.releasePointerForModal(),window.location.reload()}handlePlayAgain(){try{localStorage.removeItem(Tr)}catch{}window.location.reload()}handleCancelModal(){if(this.mode==="title"){this.ui.closeModal(),this.audio.click();return}const t=this.ui.modal;if(t==="note"&&this.noteContext.fromJournal){this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation());return}t==="pause"&&this.ui.modal!=="pause"||(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.mode==="playing"&&!this.transitioning&&!this.endingOpen&&this.requestPointerLock())}handleResume(){this.mode==="playing"&&(this.ui.closeModal(),this.noteContext.fromJournal=!1,this.audio.click(),this.requestPointerLock())}handleClueOpen(t){const e=wr[t];e&&(this.noteContext.fromJournal=!0,this.audio.click(),e.kind!=="note"&&this.audio.radioStart(),this.ui.openNote(e,!1))}queueRadio(t,e=!1,n){const i="duration"in t&&typeof t.duration=="number",s={speaker:t.speaker,text:t.text,duration:i?t.duration:n??Math.max(5200,2800+t.text.length*42)};this.introQueue=[],e?this.radioQueue.unshift(s):this.radioQueue.push(s)}startRadio(t){this.radioBusy=!0,this.radioTimer=t.duration/1e3+.35,this.ui.showRadio(t.speaker,t.text,t.duration),this.audio.radioStart()}updateRadio(t){this.radioBusy&&(this.radioTimer-=t,this.radioTimer<=0&&(this.radioBusy=!1)),this.radioBusy||(this.radioQueue.length>0?this.startRadio(this.radioQueue.shift()):this.introQueue.length>0&&this.startRadio(this.introQueue.shift()))}canAfford(t){const e=ws[t].cost;return Object.entries(e).every(([n,i])=>this.state.inv[n]>=(i??0))}payCost(t){const e=ws[t].cost;for(const[n,i]of Object.entries(e))this.state.inv[n]-=i??0}handleSelectBuild(t){if(!this.canAfford(t)){this.audio.deny(),this.ui.toast(`Missing resources for ${ws[t].name}.`,"warn",1900);return}this.ui.closeModal(),this.audio.select(),this.startBuildMode(t),this.requestPointerLock()}startBuildMode(t){this.cancelBuildMode(!1),this.buildMode=t,this.ghostValid=!0,this.buildMsg="Left click to place · it will remember this.",this.world.setGhost(t),this.updateBuildGhost()}cancelBuildMode(t=!0){this.buildMode&&(this.buildMode=null,this.ghostValid=!1,this.buildMsg="",this.world.setGhost(null),t&&this.audio.click())}openBuildWorkbench(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.ui.openBuildMenu(this.state.inv))}updateBuildGhost(){if(!this.buildMode)return;const t=this.buildMode,e=-Math.sin(this.yaw),n=-Math.cos(this.yaw);let i=this.player.x+e*4.3,s=this.player.z+n*4.3;const a=t==="floor"||t==="wall"||t==="door"||t==="roof",o=a||t==="bed"?2:1;i=Math.round(i/o)*o,s=Math.round(s/o)*o;const l=a?Math.round(this.yaw/(Math.PI/2))*(Math.PI/2):Math.round(this.yaw/(Math.PI/6))*(Math.PI/6),c=this.world.placementY(t,i,s),h=this.world.canPlaceAt(t,i,s,l,this.player.x,this.player.z),u=this.canAfford(t);this.ghostX=i,this.ghostY=c,this.ghostZ=s,this.ghostRy=l,this.ghostValid=!h&&u,this.buildMsg=u?h??"Left click to place · it will remember this.":"Not enough resources. Right-click to leave build mode.",this.world.positionGhost(i,c,s,l),this.world.setGhostValid(this.ghostValid)}tryPlaceBuild(){if(!this.buildMode)return;if(this.updateBuildGhost(),!this.ghostValid){this.audio.deny(),this.elapsed-this.deniedAt>.7&&(this.deniedAt=this.elapsed,this.buildMsg&&this.ui.toast(this.buildMsg,"warn",1700));return}const t=this.buildMode,e=ws[t];this.payCost(t);const n={id:`build-${this.nextBuildId++}`,type:t,x:this.ghostX,y:this.ghostY,z:this.ghostZ,ry:this.ghostRy};this.state.builds.push(n),this.state.memory.buildsPlaced++,this.world.addBuild(n),this.audio.build(),this.ui.toast(`${e.name} built`,"good",2e3),t==="campfire"?(this.queueRadio(tn.campfire),this.cancelBuildMode(!1)):(t==="wall"||t==="floor"||t==="roof"||t==="door")&&!this.shelterNotified&&(this.shelterNotified=!0,this.queueRadio(tn.shelter)),this.save()}openJournal(){this.simRunning&&(this.cancelBuildMode(!1),this.releasePointerForModal(),this.audio.click(),this.noteContext.fromJournal=!1,this.ui.openJournal(this.state,this.computeImitation()))}computeImitation(){const t=this.state;let e=0;for(const l of Object.values(t.pathMemory))e=Math.max(e,l);const n=Object.keys(t.pathMemory).length,i=Math.min(22,e*.5+n*.18),s=Math.min(46,t.builds.length*4.5),a=Math.max(0,t.night-1)*15,o=Math.min(4,t.memory.pulseCount*.6);return Math.round(Nt(a+s+i+o+(t.inRelay?6:0),0,100))}allCores(){return this.state.cores.alpha&&this.state.cores.beta&&this.state.cores.gamma}countCores(){return Number(this.state.cores.alpha)+Number(this.state.cores.beta)+Number(this.state.cores.gamma)}addClue(t){return this.state.clues.includes(t)?!1:(this.state.clues.push(t),t==="relay_note"&&(this.state.resolve=Math.min(100,this.state.resolve+8)),!0)}openNoteModal(t,e,n){this.noteContext.fromJournal=n;const i=wr[t];i.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(i,e)}openJournalNote(t){this.noteContext.fromJournal=!0;const e=wr[t];e.kind!=="note"?this.audio.radioStart():this.audio.click(),this.ui.openNote(e,!1)}collectNode(t){if(!t.active)return;const e=t.type,n=t.amount;this.world.collectNode(t),this.state.inv[e]+=n,this.audio.pickup(e);const i=Sr[e];this.ui.toast(e==="ration"?`Supply crate searched · Ration +${n}`:`${i.name} +${n}`,e==="ember"?"good":"info",1800),e==="ration"&&(this.state.memory.pulseCount=this.state.memory.pulseCount),this.save()}readNote(t){const e=this.addClue(t);e&&this.save(),this.releasePointerForModal(),this.openNoteModal(t,e,!1)}collectCore(t){this.state.cores[t]||(this.state.cores[t]=!0,this.world.setCoreVisible(t,!1),this.addClue(t),this.state.resolve=Math.min(100,this.state.resolve+18),this.audio.corePickup(),this.allCores()?(this.world.setBunkerUnlocked(!0),this.queueRadio(tn.gamma,!0)):t==="alpha"?this.queueRadio(tn.alpha,!0):t==="beta"&&this.queueRadio(tn.beta,!0),this.save(),this.releasePointerForModal(),this.openNoteModal(t,!0,!1),this.ui.toast(`${Eo[t]} recovered`,"good",2600))}interactBunker(){this.allCores()?this.enterRelay():(this.audio.deny(),this.ui.toast(`The keypad blinks red. Three Echo Cores are required (${this.countCores()} / 3).`,"warn",3e3))}async enterRelay(){if(this.transitioning||this.busyFade)return;this.cancelBuildMode(!1),this.keys.clear(),this.releasePointerForModal(),this.busyFade=!0,this.audio.click(),await this.ui.fadeTo(!0,620),this.state.inRelay=!0;const t=this.world.getRelayEntry();this.player.x=t.x,this.player.z=t.z,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.interaction=null,this.world.setFocusedNode(null),this.world.setRelayActive(!0),this.world.setFlashlight(!0,this.state.flashlightOn,!0),this.busyFade=!1;const e=this.addClue("relay_note");this.save(),this.releasePointerForModal(),this.openNoteModal("relay_note",e,!1),this.queueRadio({speaker:"WREN",text:"You are inside. The engine is listening. Whatever it offers you now — choose with your eyes open.",duration:6500},!0),this.ui.fadeTo(!1,720)}openRestModal(){if(!this.simRunning)return;this.cancelBuildMode(!1);const t=this.state.night+1,e=["Wounds, warmth, hunger and resolve recover partly.","Gathered resources return to the forest."];t===2?e.push("Relay Tower 07 will rise in the east, holding Echo Core Beta."):t===3?e.push("The Echo Cabin and the Relay bunker will surface. Echo Core Gamma waits inside."):e.push("The forest will rearrange itself around your habits."),this.releasePointerForModal(),this.audio.click(),this.ui.openRest(t,e)}handleConfirmRest(){this.ui.closeModal(),this.audio.click(),this.advanceNight(!0)}async advanceNight(t){if(this.transitioning||this.endingOpen||this.dead)return;this.transitioning=!0,this.keys.clear(),this.cancelBuildMode(!1),this.releasePointerForModal(),this.interaction=null,this.world.setFocusedNode(null),this.audio.click(),await this.ui.fadeTo(!0,600);const e=this.state.night+1;this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.state.night=e,this.state.timeLeft=Ki,this.state.memory.nightsSurvived=Math.max(this.state.memory.nightsSurvived,e-1),this.state.hp=Math.min(100,this.state.hp+(t?32:20)),this.state.warmth=Math.min(100,this.state.warmth+55),this.state.hunger=Math.min(100,this.state.hunger+16),this.state.resolve=100,this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.bobAmp=0,this.bobPhase=0,this.currentDanger=0,this.shake=0,this.pulseCooldown=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.world.resetResources();const n=this.world.applyNight(e,this.state);this.world.spawnHollows(e),this.save();const i=Ir(e);this.ui.fadeTo(!1,520),this.ui.showNightOverlay(e,i.title,i.line,n.lines,()=>{this.transitioning=!1,e===2?this.queueRadio(tn.night2,!0):e===3?this.queueRadio(tn.night3,!0):this.state.completed===null&&!this.allCores()&&this.queueRadio({speaker:"WREN",text:"It is still copying you. The loop has not let go. Find the Relay and finish this.",duration:6e3},!0),this.requestPointerLock()})}openEndingChoiceModal(){if(!this.allCores()){this.audio.deny(),this.ui.toast("The engine is silent. Three Echo Cores are required.","warn",2800);return}this.releasePointerForModal(),this.audio.select(),this.ui.openEndingChoice()}handleChooseEnding(t){this.state.completed||(this.state.completed=t,this.savedCompleted=t,this.endingOpen=!0,this.noteContext.fromJournal=!1,this.keys.clear(),this.save(),this.playEnding(t))}async playEnding(t){this.audio.ending(),await this.ui.fadeTo(!0,720),this.ui.showEnding(t,{nights:this.state.night,clues:this.state.clues.length,builds:this.state.memory.buildsPlaced,distance:this.state.memory.distance,cores:this.countCores()}),this.ui.fadeTo(!1,1400)}doRadioPulse(){if(!this.simRunning||this.state.inRelay)return;if(this.pulseCooldown>0){this.audio.deny();return}this.pulseCooldown=Ig,this.audio.pulse();const t=this.state.builds.filter(i=>i.type==="beacon").length,e=this.world.triggerPulse(new P(this.player.x,0,this.player.z),Math.min(30,t*12),this.elapsed);this.state.memory.pulseCount++,this.state.resolve=Math.min(100,this.state.resolve+5);const n=[`${e.revealed} source${e.revealed===1?"":"s"} marked`];e.repelled>0&&n.push(`${e.repelled} Hollow repelled`),this.ui.toast(`RADIO PULSE · ${n.join(" · ")}`,"memory",2600),e.repelled>0&&(this.queueRadio(tn.repelled,!0),this.audio.gainBurst()),this.save()}eatRation(){if(this.simRunning){if(this.state.inv.ration<=0){this.audio.deny(),this.ui.toast("No rations left. Search supply crates at the landmarks.","warn",2400);return}if(this.state.hunger>=99){this.audio.deny(),this.ui.toast("You are not hungry yet.","info",1600);return}this.state.inv.ration--,this.state.hunger=Math.min(100,this.state.hunger+34),this.state.warmth=Math.min(100,this.state.warmth+4),this.audio.pickup("ration"),this.ui.toast("Ration eaten · hunger restored","good",2e3),this.save()}}toggleFlashlight(){this.simRunning&&(this.state.flashlightOn=!this.state.flashlightOn,this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.audio.click(),this.ui.toast(`Flashlight ${this.state.flashlightOn?"on":"off"}`,"info",1200))}applyHollowHit(t){this.state.hp=Nt(this.state.hp-t,0,100),this.state.resolve=Nt(this.state.resolve-12,0,100),this.shake=Math.max(this.shake,.75),this.audio.damage(),this.ui.toast("Something cold closes around you.","warn",2e3),this.state.hp<=0&&this.triggerDeath("Something in the pines caught you.")}triggerDeath(t){this.dead||(this.dead=!0,this.cancelBuildMode(!1),this.interaction=null,this.world.setFocusedNode(null),this.keys.clear(),this.releasePointerForModal(),this.audio.damage(),this.ui.openDeath(t))}handleRespawn(){this.ui.closeModal(),this.dead=!1,this.keys.clear();const t=this.state.inv;["wood","stone","fiber","ember"].forEach(e=>{t[e]=Math.floor(t[e]*.75)}),t.ration>1&&(t.ration-=1),this.state.hp=62,this.state.warmth=58,this.state.hunger=55,this.state.resolve=76,this.state.inRelay&&(this.state.inRelay=!1,this.world.setRelayActive(!1)),this.player.x=0,this.player.z=5.5,this.yaw=0,this.pitch=0,this.velX=0,this.velZ=0,this.currentDanger=0,this.shake=0,this.warnAt={},this.world.setFlashlight(!0,this.state.flashlightOn,this.state.inRelay),this.queueRadio(tn.rescue,!0),this.audio.pickup("ration"),this.save(),this.requestPointerLock()}handleInteract(){!this.interaction||!this.simRunning||(this.audio.click(),this.interaction.action())}lookDir=new P(0,0,-1);loop=()=>{this.frameHandle=requestAnimationFrame(this.loop);const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastFrame)/1e3));if(this.lastFrame=t,this.elapsed+=e,this.mode==="title"){this.updateTitleCamera(),this.world.updateVisuals(e,this.elapsed,this.camera.position,!1),this.audio.ready&&this.audio.update(e,{fire:0,danger:0,cold:0,inRelay:!1}),this.composer.render();return}if(this.simRunning&&this.updateGame(e),this.world.updateVisuals(e,this.elapsed,this.camera.position,this.state.inRelay),this.audio.ready){const n=this.world.getSafeStatus(this.player.x,this.player.z,this.state.inRelay);this.audio.update(e,{fire:this.simRunning?n.fireLevel:0,danger:this.simRunning?this.currentDanger:0,cold:this.simRunning?Nt((32-this.state.warmth)/32,0,1):0,inRelay:this.state.inRelay})}this.composer.render()};updateTitleCamera(){Math.abs(this.camera.fov-52)>.01&&(this.camera.fov=52,this.camera.updateProjectionMatrix());const t=this.elapsed,e=6.3+Math.sin(t*.045)*1.7,n=12.7+Math.cos(t*.038)*.8,i=this.world.terrainHeight(e,n)+2.55+Math.sin(t*.21)*.12;this.camera.position.set(e,i,n),this.camera.up.set(0,1,0);const s=-2.8+Math.sin(t*.06)*.9,a=-13,o=this.world.terrainHeight(s,a)+3.7;this.camera.lookAt(s,o,a)}updateGame(t){const e=this.state;if(e.timeLeft=Math.max(0,e.timeLeft-t),e.timeLeft<=0){this.advanceNight(!1);return}this.pulseCooldown=Math.max(0,this.pulseCooldown-t);const n=(this.keys.has("ArrowLeft")?1:0)-(this.keys.has("ArrowRight")?1:0),i=(this.keys.has("ArrowUp")?1:0)-(this.keys.has("ArrowDown")?1:0);n!==0&&(this.yaw+=n*1.95*t,this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2)),i!==0&&(this.pitch=Nt(this.pitch+i*1.15*t,-1.32,1.32));const s=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),a=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),o=-Math.sin(this.yaw),l=-Math.cos(this.yaw),c=Math.cos(this.yaw),h=-Math.sin(this.yaw);let u=o*s+c*a,d=l*s+h*a;const f=Math.hypot(u,d);f>.001&&(u/=f,d/=f);const g=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&s>0&&f>.001,v=e.inRelay?g?4.1:3.3:g?5.8:3.6,m=u*v,p=d*v,S=Math.min(1,t*(f>.001?11:14));this.velX+=(m-this.velX)*S,this.velZ+=(p-this.velZ)*S;const b=this.player.x+this.velX*t,_=this.player.z+this.velZ*t,E=this.world.resolveMovement(this.player.x,this.player.z,b,_,.4,e.inRelay),T=Math.hypot(E.x-this.player.x,E.z-this.player.z);this.player.x=E.x,this.player.z=E.z;const D=(t>0?T/t:0)>.4;if(e.memory.distance+=T,D?(this.bobPhase+=t*(g?12.5:8.6),this.bobAmp+=(1-this.bobAmp)*Math.min(1,t*8)):this.bobAmp+=(0-this.bobAmp)*Math.min(1,t*8),D&&!e.inRelay){if(this.pathTimer-=t,this.pathTimer<=0){this.pathTimer=.26;const nt=Math.floor(this.player.x/4),dt=Math.floor(this.player.z/4),gt=`${nt},${dt}`;e.pathMemory[gt]=(e.pathMemory[gt]??0)+1}this.stepTimer-=t,this.stepTimer<=0&&(this.audio.step(g),e.memory.steps++,this.stepTimer=g?.31:.45)}else D||(this.stepTimer=Math.min(this.stepTimer,.08));const M=e.inRelay?Ur:this.world.terrainHeight(this.player.x,this.player.z),y=Math.sin(this.bobPhase*2)*.032*this.bobAmp*(g?1.3:1);this.camera.position.set(this.player.x,M+mc+y,this.player.z);let A=0,I=0,U=0;if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.1);const nt=this.shake;A=Math.sin(this.elapsed*53)*.03*nt,I=Math.cos(this.elapsed*47)*.025*nt,U=Math.sin(this.elapsed*39)*.028*nt}this.camera.rotation.set(this.pitch+I,this.yaw+A,Math.sin(this.bobPhase)*.007*this.bobAmp+U);const V=Math.cos(this.pitch);this.lookDir.set(-Math.sin(this.yaw)*V,Math.sin(this.pitch),-Math.cos(this.yaw)*V).normalize();const z=D&&g?76:72;Math.abs(this.camera.fov-z)>.02&&(this.fovCurrent+=(z-this.fovCurrent)*Math.min(1,t*5),this.camera.fov=this.fovCurrent,this.camera.updateProjectionMatrix());const G=this.world.getSafeStatus(this.player.x,this.player.z,e.inRelay),$=this.world.updateHollows(t,this.elapsed,this.camera.position,this.lookDir,e.flashlightOn,G,e.inRelay,e.night),H=e.inRelay?0:$.danger;if(H>this.currentDanger?this.currentDanger+=(H-this.currentDanger)*Math.min(1,t*4.5):this.currentDanger=Math.max(H,this.currentDanger-t*1.8),$.damage>0&&this.applyHollowHit($.damage),$.repelled>0&&(this.state.resolve=Math.min(100,this.state.resolve+6),this.audio.gainBurst(),this.ui.toast("Hollow repelled by the beam","good",1800)),!this.dead){e.inRelay?e.warmth+=4.2*t:G.fireLevel>.025?e.warmth+=(1.2+G.fireLevel*9.5)*t:e.warmth-=.48*t,e.warmth=Nt(e.warmth,0,100),e.hunger-=(.2+(D&&g?.13:0))*t,e.hunger=Nt(e.hunger,0,100),e.inRelay?e.resolve+=4.5*t:G.safe?e.resolve+=(1+G.fireLevel*2.6)*t:e.resolve+=(.22-this.currentDanger*5.2)*t,e.resolve=Nt(e.resolve,0,100);let nt="";e.warmth<=12&&(e.hp-=2*t,nt="The cold took you."),e.hunger<=10&&(e.hp-=1.4*t,nt="Hunger took you."),e.resolve<=1&&(e.hp-=1*t,nt="Your mind slipped beneath the dark."),G.nearFire&&e.hunger>35&&e.warmth>45&&(e.hp=Math.min(100,e.hp+.55*t)),e.inRelay&&(e.hp=Math.min(100,e.hp+.45*t)),e.hp=Nt(e.hp,0,100),e.hp<=0?this.triggerDeath(nt||"The night closed over you."):this.lowStatWarnings()}this.buildMode&&this.updateBuildGhost(),this.updateInteraction(),this.updateRadio(t),this.hudTimer-=t,this.hudTimer<=0&&(this.hudTimer=.07,this.refreshHud()),this.saveTimer-=t,this.saveTimer<=0&&(this.saveTimer=15,this.save())}lowStatWarnings(){const t=this.state,e=n=>this.elapsed-(this.warnAt[n]??-999)>58;t.warmth<28&&e("warmth")?(this.warnAt.warmth=this.elapsed,this.queueRadio(tn.lowWarmth,!0)):t.hunger<22&&e("hunger")?(this.warnAt.hunger=this.elapsed,this.queueRadio(tn.lowHunger,!0)):t.resolve<26&&e("resolve")&&(this.warnAt.resolve=this.elapsed,this.queueRadio(tn.lowResolve,!0))}updateInteraction(){if(this.buildMode){this.interaction=null,this.world.setFocusedNode(null);return}const t=this.camera.position,e=this.lookDir,n=[],i=(a,o,l,c,h,u)=>{const d=o-t.x,f=l-t.y,g=c-t.z,v=Math.hypot(d,f,g);if(v>h||v<.05)return;const m=(d*e.x+f*e.y+g*e.z)/v;m<u||n.push({it:a,score:m*2-v*.08})},s=this.state;if(s.inRelay){const a=this.world.getTerminalPos();i({kind:"terminal",label:"Use the Memory Engine",x:a.x,z:a.z,action:()=>this.openEndingChoiceModal()},a.x,a.y,a.z,5.4,.12)}else{for(const o of this.world.nodes){if(!o.active||me(o.x,o.z,this.player.x,this.player.z)>6.2)continue;const l=this.world.terrainHeight(o.x,o.z)+.38;i({kind:"node",label:ng[o.type],x:o.x,z:o.z,node:o,action:()=>this.collectNode(o)},o.x,l,o.z,5.3,.5)}["alpha","beta","gamma"].forEach(o=>{if(s.cores[o]||o==="beta"&&s.night<2||o==="gamma"&&s.night<3)return;const l=o==="alpha"?this.world.ranger.corePos:o==="beta"?this.world.tower.corePos:this.world.echo.corePos,c=`Take ${Eo[o]}`;i({kind:"core",label:c,x:l.x,z:l.z,action:()=>this.collectCore(o)},l.x,l.y,l.z,5,.32)});const a=[{id:"ranger_note",label:"Read the ranger's log"},{id:"tower_tape",label:"Play the console tape"},{id:"echo_note",label:"Read the note on the table"}];for(const o of a){if(o.id==="tower_tape"&&s.night<2||o.id==="echo_note"&&s.night<3)continue;const l=this.world.getNotePosition(o.id);i({kind:"note",label:o.label,x:l.x,z:l.z,action:()=>this.readNote(o.id)},l.x,l.y+.05,l.z,3.8,.4)}if(s.night>=3){const o=this.world.getBunkerDoorPos(),l=this.allCores()?"Enter the Relay":"Examine the sealed Relay door";i({kind:"bunker",label:l,x:o.x,z:o.z,action:()=>this.interactBunker()},o.x,o.y,o.z,6,.28)}for(const o of this.world.placedBuilds){if(o.data.type!=="campfire"&&o.data.type!=="bed"||me(o.data.x,o.data.z,this.player.x,this.player.z)>4.2)continue;const l=o.data.type==="campfire"?"Rest by the campfire until the next night":"Sleep until the next night";i({kind:"rest",label:l,x:o.data.x,z:o.data.z,action:()=>this.openRestModal()},o.data.x,o.data.y+.55,o.data.z,4.2,-.05)}}n.sort((a,o)=>o.score-a.score),this.interaction=n[0]?.it??null,this.world.setFocusedNode(this.interaction?.node??null)}refreshHud(){const t=this.state;let e="",n="",i=null,s="";t.inRelay?(e="Confront the Memory Engine",n="The Relay · below Blackpine Forest"):this.allCores()?(e="Enter the Relay and end the loop",n="Relay 09 · north-east of camp",i=this.world.getBunkerDoorPos(),s="RELAY 09"):t.night>=3&&!t.cores.gamma?(e="Recover Echo Core Gamma",n="The Echo Cabin · west of camp",i=this.world.echo.corePos,s="ECHO CABIN"):t.night>=2&&!t.cores.beta?(e="Recover Echo Core Beta",n="Relay Tower 07 · east of camp",i=this.world.tower.corePos,s="RELAY TOWER"):t.cores.alpha?(e="Rest until the forest turns",n="Build a campfire, then rest by the fire"):(e="Recover Echo Core Alpha",n="Ranger Station 07 · follow the north trail",i=this.world.ranger.corePos,s="RANGER STATION");let a=null,o=null;if(i){const u=i.x-this.player.x,d=i.z-this.player.z;a=Math.hypot(u,d),o=To(ys(Math.atan2(u,-d))+ys(this.yaw))}let l=null,c=0;if(!t.inRelay){const u=0-this.player.x,d=3.2-this.player.z;c=Math.hypot(u,d),l=To(ys(Math.atan2(u,-d))+ys(this.yaw))}const h=this.hudView;h.night=t.night,h.timeLeft=t.timeLeft,h.objective=e,h.objectiveDetail=n,h.targetLabel=s,h.targetDist=a,h.targetDistCompass=a,h.targetRel=o,h.hp=t.hp,h.warmth=t.warmth,h.hunger=t.hunger,h.resolve=t.resolve,h.inv=t.inv,h.imitation=this.computeImitation(),h.cores=t.cores,h.prompt=this.buildMode||!this.simRunning?null:this.interaction?.label??null,h.buildMode=this.buildMode,h.ghostValid=this.ghostValid,h.buildMsg=this.buildMsg,h.pulseCooldown=this.pulseCooldown,h.danger=this.simRunning?this.currentDanger:0,h.cold=Nt((32-t.warmth)/32,0,1),h.yawDeg=ys(this.yaw),h.homeRel=l,h.homeDist=c,h.inRelay=t.inRelay,this.ui.updateHud(h)}debugSetNight(t){this.mode!=="playing"&&this.startFresh(),this.ui.dismissNightOverlay(),this.ui.closeModal(),this.ui.closeEnding(),this.transitioning=!1,this.busyFade=!1,this.dead=!1,this.endingOpen=!1,this.state.completed=null,this.ui.showHud(),this.state.night=Math.max(1,Math.floor(t)),this.state.timeLeft=Ki,this.currentDanger=0,this.shake=0,this.state.inRelay=!1,this.world.setRelayActive(!1),this.world.resetResources(),this.world.applyNight(this.state.night,this.state),this.world.spawnHollows(this.state.night),this.world.setFlashlight(!0,this.state.flashlightOn,!1),this.save(),this.ui.fadeTo(!1,100),this.requestPointerLock()}installDebug(){const t=this,e={game:t,get state(){return t.state},startFresh:()=>t.startFresh(),teleport:(n,i,s=0,a=0)=>{t.player.x=n,t.player.z=i,t.yaw=s*Math.PI/180,t.pitch=a*Math.PI/180,t.velX=0,t.velZ=0,t.bobAmp=0},lookAt:(n,i,s)=>{const o=(t.state.inRelay?Ur:t.world.terrainHeight(t.player.x,t.player.z))+mc,l=n-t.player.x,c=i-t.player.z;t.yaw=Math.atan2(-l,-c),t.pitch=Nt(Math.atan2(s-o,Math.hypot(l,c)),-1.3,1.3)},give:(n,i)=>{t.state.inv[n]+=i},setNight:n=>t.debugSetNight(n),skipOverlay:()=>t.ui.dismissNightOverlay(),closeModal:()=>{t.ui.closeModal()},openBuild:()=>t.openBuildWorkbench(),openJournal:()=>t.openJournal(),selectBuild:n=>t.handleSelectBuild(n),place:()=>t.tryPlaceBuild(),interact:()=>t.handleInteract(),pulse:()=>t.doRadioPulse(),getBuildMode:()=>t.buildMode,getInteraction:()=>t.interaction?.label??null,getPrompt:()=>document.getElementById("prompt-text")?.textContent??null,isSimRunning:()=>t.simRunning,enterRelayForTest:()=>{t.state.inRelay=!0,t.player.x=0,t.player.z=323.5,t.yaw=0,t.pitch=0,t.world.setRelayActive(!0),t.world.setFlashlight(!0,t.state.flashlightOn,!0),t.ui.closeModal()},chooseEnding:n=>{t.ui.closeModal(),t.handleChooseEnding(n)}};window.__afterlight=e}}async function Og(){try{await document.fonts.ready}catch{}const r=document.getElementById("scene");if(r)try{const t=new Fg(r);window.__afterlightGame=t}catch(t){console.error("AFTERLIGHT failed to start",t);const e=document.getElementById("app");if(e){const n=document.createElement("div");n.style.cssText="position:absolute;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:32px;background:#04090b;color:#e9eee8;text-align:center;font-family:Georgia,serif;",n.innerHTML='<div><div style="font-size:12px;letter-spacing:.3em;color:#ffb056;margin-bottom:14px">AFTERLIGHT</div><h1 style="margin:0 0 12px;font-weight:600">The forest could not load.</h1><p style="max-width:520px;margin:0 auto;color:#9fb0a9;font-family:Arial,sans-serif;line-height:1.5">This game needs WebGL 2 and hardware acceleration. Try a current desktop browser such as Chrome, Edge, Firefox, or Safari with graphics acceleration enabled.</p></div>',e.appendChild(n)}}}Og();
