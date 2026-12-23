(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,ee=35841,te=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,L=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,je=2301,R=2302,Me=2303,Ne=2400,Pe=2401,z=2402,Fe=3200,Ie=3201,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=35040,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Qe(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function $e(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,Qe(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function lt(e,t,n){return Math.max(t,Math.min(n,e))}function ut(e,t){return(e%t+t)%t}function dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ft(e,t,n){return e===t?0:(n-e)/(t-e)}function pt(e,t,n){return(1-n)*e+n*t}function mt(e,t,n,r){return pt(e,t,1-Math.exp(-n*r))}function ht(e,t=1){return t-Math.abs(ut(e,t*2)-t)}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function vt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function yt(e,t){return e+Math.random()*(t-e)}function bt(e){return e*(.5-Math.random())}function xt(e){e!==void 0&&(at=e);let t=at+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function St(e){return e*ot}function Ct(e){return e*st}function wt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Tt(e){return 2**Math.ceil(Math.log2(e))}function Et(e){return 2**Math.floor(Math.log2(e))}function Dt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Qe(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ot(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function At(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var jt={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:lt,euclideanModulo:ut,mapLinear:dt,inverseLerp:ft,lerp:pt,damp:mt,pingpong:ht,smoothstep:gt,smootherstep:_t,randInt:vt,randFloat:yt,randFloatSpread:bt,seededRandom:xt,degToRad:St,radToDeg:Ct,isPowerOfTwo:wt,ceilPowerOfTwo:Tt,floorPowerOfTwo:Et,setQuaternionFromProperEuler:Dt,normalize:At,denormalize:kt},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Qe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nt.copy(this).projectOnVector(e),this.sub(Nt)}reflect(e){return this.sub(Nt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nt=new V,Pt=new Mt,Ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(It.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(It.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(It.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},It=new Ft,Lt=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rt=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zt(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var Bt=zt();function Vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ht(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ut,Wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ut===void 0&&(Ut=qe(`canvas`)),Ut.width=e.width,Ut.height=e.height;let t=Ut.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ut}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vt(t[e]/255)*255):t[e]=Vt(t[e]);return{data:t,width:e.width,height:e.height}}return Qe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gt=0,Kt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qt(r[t].image)):e.push(qt(r[t]))}else e=qt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Qe(`Texture: Unable to serialize Texture.`),{})}var Jt=0,Yt=new V,Xt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=ct(),this.name=``,this.source=new Kt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yt).x}get height(){return this.source.getSize(Yt).y}get depth(){return this.source.getSize(Yt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Qe(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=300,Xt.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Kt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$t=class extends Qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},en=class extends Xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tn=class extends Xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rn.setFromMatrixColumn(e,0).length(),i=1/rn.setFromMatrixColumn(e,1).length(),a=1/rn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(on,e,sn)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),cn.crossVectors(n,un),cn.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),cn.crossVectors(n,un)),cn.normalize(),ln.crossVectors(un,cn),r[0]=cn.x,r[4]=ln.x,r[8]=un.x,r[1]=cn.y,r[5]=ln.y,r[9]=un.y,r[2]=cn.z,r[6]=ln.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rn.set(r[0],r[1],r[2]).length(),o=rn.set(r[4],r[5],r[6]).length(),s=rn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),an.copy(this);let c=1/a,l=1/o,u=1/s;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=l,an.elements[5]*=l,an.elements[6]*=l,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rn=new V,an=new nn,on=new V(0,0,0),sn=new V(1,1,1),cn=new V,ln=new V,un=new V,dn=new nn,fn=new Mt,pn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Qe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fn.setFromEuler(this),this.setFromQuaternion(fn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER=`XYZ`;var mn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hn=0,gn=new V,_n=new Mt,vn=new nn,yn=new V,bn=new V,xn=new V,Sn=new Mt,Cn=new V(1,0,0),wn=new V(0,1,0),Tn=new V(0,0,1),En={type:`added`},Dn={type:`removed`},On={type:`childadded`,child:null},kn={type:`childremoved`,child:null},An=!0,jn=!0,Mn=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new pn,r=new Mt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ft}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=An,this.matrixWorldAutoUpdate=jn,this.matrixWorldNeedsUpdate=!1,this.layers=new mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(Cn,e)}rotateY(e){return this.rotateOnAxis(wn,e)}rotateZ(e){return this.rotateOnAxis(Tn,e)}translateOnAxis(e,t){return gn.copy(e).applyQuaternion(this.quaternion),this.position.add(gn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cn,e)}translateY(e){return this.translateOnAxis(wn,e)}translateZ(e){return this.translateOnAxis(Tn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yn.copy(e):yn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(bn,yn,this.up):vn.lookAt(yn,bn,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),_n.setFromRotationMatrix(vn),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?($e(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null):$e(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,e,xn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,Sn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),An}static set DEFAULT_MATRIX_AUTO_UPDATE(e){et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),An=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),jn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),jn=e}};Mn.DEFAULT_UP=new V(0,1,0);var Nn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Pn={type:`move`},Fn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},In={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ln={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function zn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Bn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bt.workingColorSpace){if(e=ut(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=zn(i,r,e+1/3),this.g=zn(i,r,e),this.b=zn(i,r,e-1/3)}return Bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&Qe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Qe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Qe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=In[e.toLowerCase()];return n===void 0?Qe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}copyLinearToSRGB(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return Bt.workingToColorSpace(Vn.copy(this),e),Math.round(lt(Vn.r*255,0,255))*65536+Math.round(lt(Vn.g*255,0,255))*256+Math.round(lt(Vn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,r=Vn.g,i=Vn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Le){Bt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,r=Vn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Rn),Ln.s===0&&(Ln.h=Rn.h),Rn.s===0&&(Rn.h=Ln.h);let n=pt(Ln.h,Rn.h,t),r=pt(Ln.s,Rn.s,t),i=pt(Ln.l,Rn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Bn;Bn.NAMES=In;var Hn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Bn(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Un=class extends Mn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new V,Yn=new V,Xn=new V,Zn=new V,Qn=new V,$n=new V,er=new Zt,tr=new Zt,nr=new Zt,rr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wn.subVectors(e,t),r.cross(Wn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Wn.subVectors(r,t),Gn.subVectors(n,t),Kn.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(Gn),s=Wn.dot(Kn),c=Gn.dot(Gn),l=Gn.dot(Kn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,qn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,qn.x),s.addScaledVector(a,qn.y),s.addScaledVector(o,qn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return er.setScalar(0),tr.setScalar(0),nr.setScalar(0),er.fromBufferAttribute(e,t),tr.fromBufferAttribute(e,n),nr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(er,i.x),a.addScaledVector(tr,i.y),a.addScaledVector(nr,i.z),a}static isFrontFacing(e,t,n,r){return Wn.subVectors(n,t),Gn.subVectors(e,t),Wn.cross(Gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Wn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Jn.subVectors(r,n),Yn.subVectors(i,n),Zn.subVectors(e,n);let s=Jn.dot(Zn),c=Yn.dot(Zn);if(s<=0&&c<=0)return t.copy(n);Qn.subVectors(e,r);let l=Jn.dot(Qn),u=Yn.dot(Qn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Jn,a);$n.subVectors(e,i);let f=Jn.dot($n),p=Yn.dot($n);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Xn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Xn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Jn,a).addScaledVector(Yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ir=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,or):or.fromBufferAttribute(r,t),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),hr.subVectors(this.max,mr),cr.subVectors(e.a,mr),lr.subVectors(e.b,mr),ur.subVectors(e.c,mr),!yr(vr,cr,lr,ur,hr)))return!1;dr.subVectors(lr,cr),fr.subVectors(ur,lr),pr.subVectors(cr,ur);let t=[0,-dr.z,dr.y,0,-fr.z,fr.y,0,-pr.z,pr.y,dr.z,0,-dr.x,fr.z,0,-fr.x,pr.z,0,-pr.x,-dr.y,dr.x,0,-fr.y,fr.x,0,-pr.y,pr.x,0];return yr(t,cr,lr,ur,hr)?(gr.crossVectors(dr,fr),t=[gr.x,gr.y,gr.z],yr(t,cr,lr,ur,hr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new V,new V,new V,new V,new V,new V,new V,new V],or=new V,sr=new ir,cr=new V,lr=new V,ur=new V,dr=new V,fr=new V,pr=new V,mr=new V,hr=new V,gr=new V,_r=new V,vr=[1,0,0,0,1,0,0,0,1];function yr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_r.fromArray(e,a);let o=i.x*Math.abs(_r.x)+i.y*Math.abs(_r.y)+i.z*Math.abs(_r.z),s=t.dot(_r),c=n.dot(_r),l=r.dot(_r);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var br=new V,xr=new B,Sr=0,Cr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Ot(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix4(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyNormalMatrix(e),this.setXYZ(t,br.x,br.y,br.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.transformDirection(e),this.setXYZ(t,br.x,br.y,br.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.round(e*t)}},wr=class extends Cr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tr=class extends Cr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Er=class extends Cr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dr=new ir,Or=new V,kr=new V,Ar=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Dr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Or,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(kr)),this.expandByPoint(Or.copy(e.center).sub(kr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jr=0,Mr=new nn,Nr=new Mn,Pr=new V,Fr=new ir,Ir=new ir,Lr=new V,Rr=new V,zr=new V,Br=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?Tr:wr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ft().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mr.makeRotationFromQuaternion(e),this.applyMatrix4(Mr),this}rotateX(e){return Mr.makeRotationX(e),this.applyMatrix4(Mr),this}rotateY(e){return Mr.makeRotationY(e),this.applyMatrix4(Mr),this}rotateZ(e){return Mr.makeRotationZ(e),this.applyMatrix4(Mr),this}translate(e,t,n){return Mr.makeTranslation(e,t,n),this.applyMatrix4(Mr),this}scale(e,t,n){return Mr.makeScale(e,t,n),this.applyMatrix4(Mr),this}lookAt(e){return Nr.lookAt(e),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Er(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Qe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fr.setFromBufferAttribute(n),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,Fr.min),zr.addVectors(this.boundingBox.max,Fr.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Fr.min),this.boundingBox.expandByPoint(Fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Fr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ir.setFromBufferAttribute(n),this.morphTargetsRelative?(Rr.addVectors(Fr.min,Ir.min),zr.addVectors(Fr.max,Ir.max),Fr.expandByPoint(Rr),Fr.expandByPoint(zr)):(Fr.expandByPoint(Ir.min),Fr.expandByPoint(Ir.max))}Fr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Lr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Lr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Lr.fromBufferAttribute(a,t),o&&(Pr.fromBufferAttribute(e,t),Lr.add(Pr)),r=Math.max(r,n.distanceToSquared(Lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lr.fromBufferAttribute(e,t),Lr.normalize(),e.setXYZ(t,Lr.x,Lr.y,Lr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cr(a,r,i)}if(this.index===null)return Qe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vr=new V,Hr=new V,Ur=new Ft,Wr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vr.subVectors(n,t).cross(Hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Vr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ur.getNormalMatrix(e),r=this.coplanarPoint(Vr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gr=0,Kr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Qe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},qr=new V,Jr=new V,Yr=new V,Xr=new V,Zr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jr.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(Jr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=Xr.dot(this.direction),s=-Xr.dot(Yr),c=Xr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jr).addScaledVector(Yr,d),f}intersectSphere(e,t){if(e.radius<0)return null;qr.subVectors(e.center,this.origin);let n=qr.dot(this.direction),r=qr.dot(qr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,L=ee*ae-te*ie,se=ne*te-re*ee;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=I*(oe*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qr=class extends Kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Bn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$r=new nn,ei=new Zr,ti=new Ar,ni=new V,ri=new V,ii=new V,ai=new V,oi=new V,si=new V,ci=new V,li=new B,ui=new B,di=new B,fi=new Zt,pi=new Zt,mi=new V,hi=new V,gi=class extends Mn{constructor(e=new Br,t=new Qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pi.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fi.fromBufferAttribute(a[e],t),o?pi.addScaledVector(fi,r):pi.addScaledVector(fi.sub(n),r))}n.add(pi)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ti.copy(n.boundingSphere),ti.applyMatrix4(i),ei.copy(e.ray).recast(e.near),ti.containsPoint(ei.origin)===!1&&(ei.intersectSphere(ti,ni)===null||ei.origin.distanceToSquared(ni)>(e.far-e.near)**2)||($r.copy(i).invert(),ei.copy(e.ray).applyMatrix4($r),(n.boundingBox===null||ei.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=vi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=vi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=vi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=vi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _i(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;hi.copy(s),hi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(hi);return l<n.near||l>n.far?null:{distance:l,point:hi.clone(),object:e}}function vi(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ri),e.getVertexAttribute(`position`,c,ii),e.getVertexAttribute(`position`,l,ai);let u=_i(e,t,n,r,ri,ii,ai,mi);if(u){let t=new V;rr.getBarycoord(mi,ri,ii,ai,t),i&&(e.getVertexAttribute(`uv`,s,li),e.getVertexAttribute(`uv`,c,ui),e.getVertexAttribute(`uv`,l,di),u.uv=new B().addScaledVector(li,t.x).addScaledVector(ui,t.y).addScaledVector(di,t.z)),a&&(e.getVertexAttribute(`uv1`,s,li),e.getVertexAttribute(`uv1`,c,ui),e.getVertexAttribute(`uv1`,l,di),u.uv1=new B().addScaledVector(li,t.x).addScaledVector(ui,t.y).addScaledVector(di,t.z)),o&&(e.getVertexAttribute(`normal`,s,oi),e.getVertexAttribute(`normal`,c,si),e.getVertexAttribute(`normal`,l,ci),u.normal=new V().addScaledVector(oi,t.x).addScaledVector(si,t.y).addScaledVector(ci,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};rr.getNormal(ri,ii,ai,n.normal),u.face=n,u.barycoord=t}return u}var yi=class extends Xt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class extends Cr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xi=new nn,Si=new nn,Ci=[],wi=new ir,Ti=new nn,Ei=new gi,Di=new Ar,Oi=class extends gi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ti)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xi),wi.copy(e.boundingBox).applyMatrix4(xi),this.boundingBox.union(wi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xi),Di.copy(e.boundingSphere).applyMatrix4(xi),this.boundingSphere.union(Di)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ei.geometry=this.geometry,Ei.material=this.material,Ei.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(n),e.ray.intersectsSphere(Di)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xi),Si.multiplyMatrices(n,xi),Ei.matrixWorld=Si,Ei.raycast(e,Ci);for(let e=0,n=Ci.length;e<n;e++){let n=Ci[e];n.instanceId=i,n.object=this,t.push(n)}Ci.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ki=new Ar,Ai=new B(.5,.5),ji=new V,Mi=class{constructor(e=new Wr,t=new Wr,n=new Wr,r=new Wr,i=new Wr,a=new Wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476+Ai.distanceTo(e.center),ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ji.x=r.normal.x>0?e.max.x:e.min.x,ji.y=r.normal.y>0?e.max.y:e.min.y,ji.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ji)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ni=new nn,Pi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ni.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Mi),n[e].setFromProjectionMatrix(Ni,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Mi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Fi=class extends Kr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Bn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ii=new nn,Li=new Zr,Ri=new Ar,zi=new V,Bi=class extends Mn{constructor(e=new Br,t=new Fi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ri.copy(n.boundingSphere),Ri.applyMatrix4(r),Ri.radius+=i,e.ray.intersectsSphere(Ri)===!1)return;Ii.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Ii);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);zi.fromBufferAttribute(l,n),Vi(zi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)zi.fromBufferAttribute(l,a),Vi(zi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Vi(e,t,n,r,i,a,o){let s=Li.distanceSqToPoint(e);if(s<n){let n=new V;Li.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hi=class extends Xt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Xt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends Xt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gi=class extends Wi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ki=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qi=class e extends Br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Er(c,3)),this.setAttribute(`normal`,new Er(l,3)),this.setAttribute(`uv`,new Er(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ji=class e extends Br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Er(u,3)),this.setAttribute(`normal`,new Er(d,3)),this.setAttribute(`uv`,new Er(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends Br{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Er(i,3)),this.setAttribute(`normal`,new Er(i.slice(),3)),this.setAttribute(`uv`,new Er(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Xi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new nn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(lt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(lt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zi=class extends Xi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qi=class extends Zi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function $i(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ea=new V,ta=new V,na=new $i,ra=new $i,ia=new $i,aa=class extends Xi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ta.subVectors(r[0],r[1]).add(r[0]),c=ta);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ea.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ea),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),na.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ra.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ia.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(na.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ra.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ia.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(na.calc(s),ra.calc(s),ia.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sa(e,t){let n=1-e;return n*n*t}function ca(e,t){return 2*(1-e)*e*t}function la(e,t){return e*e*t}function ua(e,t,n,r){return sa(e,t)+ca(e,n)+la(e,r)}function da(e,t){let n=1-e;return n*n*n*t}function fa(e,t){let n=1-e;return 3*n*n*e*t}function pa(e,t){return 3*(1-e)*e*e*t}function ma(e,t){return e*e*e*t}function ha(e,t,n,r,i){return da(e,t)+fa(e,n)+pa(e,r)+ma(e,i)}var ga=class extends Xi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,r.x,i.x,a.x,o.x),ha(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Xi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,r.x,i.x,a.x,o.x),ha(e,r.y,i.y,a.y,o.y),ha(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Xi{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Xi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Xi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ua(e,r.x,i.x,a.x),ua(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Xi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ua(e,r.x,i.x,a.x),ua(e,r.y,i.y,a.y),ua(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(oa(o,s.x,c.x,l.x,u.x),oa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Qi,CatmullRomCurve3:aa,CubicBezierCurve:ga,CubicBezierCurve3:_a,EllipseCurve:Zi,LineCurve:va,LineCurve3:ya,QuadraticBezierCurve:ba,QuadraticBezierCurve3:xa,SplineCurve:Sa}),wa=class extends Xi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ca[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ta=class extends wa{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ba(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ga(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Sa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Zi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ea=class extends Ta{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ta().fromJSON(n))}return this}};function Da(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Oa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Fa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Aa(a,o,n,s,c,l,0),o}function Oa(e,t,n,r,i){let a;if(i===ao(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=no(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=no(i/r|0,e[i],e[i+1],a);return a&&Ja(a,a.next)&&(ro(a),a=a.next),a}function ka(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ja(n,n.next)||qa(n.prev,n,n.next)===0)){if(ro(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Aa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ba(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ma(e,r,i,a):ja(e))t.push(c.i,e.i,l.i),ro(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Na(ka(e),t),Aa(e,t,n,r,i,a,2)):o===2&&Pa(e,t,n,r,i,a):Aa(ka(e),t,n,r,i,a,1);break}}}function ja(e){let t=e.prev,n=e,r=e.next;if(qa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ga(i,s,a,c,o,l,m.x,m.y)&&qa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ma(e,t,n,r){let i=e.prev,a=e,o=e.next;if(qa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ha(p,m,t,n,r),v=Ha(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ga(s,u,c,d,l,f,y.x,y.y)&&qa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ga(s,u,c,d,l,f,b.x,b.y)&&qa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ga(s,u,c,d,l,f,y.x,y.y)&&qa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ga(s,u,c,d,l,f,b.x,b.y)&&qa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Na(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ja(r,i)&&Ya(r,n,n.next,i)&&$a(r,i)&&$a(i,r)&&(t.push(r.i,n.i,i.i),ro(n),ro(n.next),n=e=i),n=n.next}while(n!==e);return ka(n)}function Pa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ka(o,e)){let s=to(o,e);o=ka(o,o.next),s=ka(s,s.next),Aa(o,t,n,r,i,a,0),Aa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Fa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Oa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ua(o))}i.sort(Ia);for(let e=0;e<i.length;e++)n=La(i[e],n);return n}function Ia(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function La(e,t){let n=Ra(e,t);if(!n)return t;let r=to(n,e);return ka(r,r.next),ka(n,n.next)}function Ra(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ja(e,n))return n;do{if(Ja(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Wa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);$a(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&za(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function za(e,t){return qa(e.prev,e,t.prev)<0&&qa(t.next,e,e.next)<0}function Ba(e,t,n,r){let i=e;do i.z===0&&(i.z=Ha(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Va(i)}function Va(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ha(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ua(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Wa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ga(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Wa(e,t,n,r,i,a,o,s)}function Ka(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Qa(e,t)&&($a(e,t)&&$a(t,e)&&eo(e,t)&&(qa(e.prev,e,t.prev)||qa(e,t.prev,t))||Ja(e,t)&&qa(e.prev,e,e.next)>0&&qa(t.prev,t,t.next)>0)}function qa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ja(e,t){return e.x===t.x&&e.y===t.y}function Ya(e,t,n,r){let i=Za(qa(e,t,n)),a=Za(qa(e,t,r)),o=Za(qa(n,r,e)),s=Za(qa(n,r,t));return!!(i!==a&&o!==s||i===0&&Xa(e,n,t)||a===0&&Xa(e,r,t)||o===0&&Xa(n,e,r)||s===0&&Xa(n,t,r))}function Xa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Za(e){return e>0?1:e<0?-1:0}function Qa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ya(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function $a(e,t){return qa(e.prev,e,e.next)<0?qa(e,t,e.next)>=0&&qa(e,e.prev,t)>=0:qa(e,t,e.prev)<0||qa(e,e.next,t)<0}function eo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function to(e,t){let n=io(e.i,e.x,e.y),r=io(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function no(e,t,n,r){let i=io(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ro(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function io(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ao(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var oo=class{static triangulate(e,t,n=2){return Da(e,t,n)}},so=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];co(e),lo(n,e);let a=e.length;t.forEach(co);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,lo(n,t[e]);let o=oo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function co(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function lo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var uo=class e extends Br{constructor(e=new Ea([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Er(r,3)),this.setAttribute(`uv`,new Er(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;so.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];so.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||$e(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=so.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=so.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}te(),ne();function te(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ae(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ne(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function oe(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return po(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ca[i.type]().fromJSON(i)),new e(r,t.options)}},fo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function po(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var mo=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ho=class e extends Br{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Er(a,3)),this.setAttribute(`uv`,new Er(o,2)),this.setAttribute(`normal`,new Er(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},go=class e extends Br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Er(p,3)),this.setAttribute(`normal`,new Er(m,3)),this.setAttribute(`uv`,new Er(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class e extends Br{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Er(s,3)),this.setAttribute(`normal`,new Er(c,3)),this.setAttribute(`uv`,new Er(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vo=class e extends Br{constructor(e=new Ea([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Er(r,3)),this.setAttribute(`normal`,new Er(i,3)),this.setAttribute(`uv`,new Er(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;so.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];so.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=so.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function yo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var bo=class e extends Br{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Er(p,3)),this.setAttribute(`normal`,new Er(m,3)),this.setAttribute(`uv`,new Er(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xo=class e extends Br{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Er(c,3)),this.setAttribute(`normal`,new Er(l,3)),this.setAttribute(`uv`,new Er(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},So=class e extends Br{constructor(e=new xa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Er(u,3)),this.setAttribute(`normal`,new Er(d,3)),this.setAttribute(`uv`,new Er(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Co(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(To(i))i.isRenderTargetTexture?(Qe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(To(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wo(e){let t={};for(let n=0;n<e.length;n++){let r=Co(e[n]);for(let e in r)t[e]=r[e]}return t}function To(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Do(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var Oo={clone:Co,merge:wo},ko=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ao=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jo=class extends Kr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ko,this.fragmentShader=Ao,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=Eo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Bn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ft().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new nn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends jo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},No=class extends Kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Bn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Po=class extends No{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fo=class extends Kr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Bn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Io=class extends Kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Fe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ro(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function zo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Bo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Vo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pe:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Pe:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ho=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Uo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends Bo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=qo(n,t,g,y,r);i[p]=Go(x,o,_,b,m)}return i}};function Go(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ko(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function qo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Go(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ko(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Jo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),zo(e.settings)&&(n.settings={inTangents:Ro(e.settings.inTangents,Array),outTangents:Ro(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Qe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;zo(this.settings)&&(Yo(this.settings.inTangents,e),Yo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;zo(this.settings)&&(Xo(this.settings.inTangents,e),Xo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&($e(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){$e(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){$e(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){$e(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,zo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Yo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Xo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Jo.prototype.ValueTypeName=``,Jo.prototype.TimeBufferType=Float32Array,Jo.prototype.ValueBufferType=Float32Array,Jo.prototype.DefaultInterpolation=je;var Zo=class extends Jo{constructor(e,t,n){super(e,t,n)}};Zo.prototype.ValueTypeName=`bool`,Zo.prototype.ValueBufferType=Array,Zo.prototype.DefaultInterpolation=Ae,Zo.prototype.InterpolantFactoryMethodLinear=void 0,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};Qo.prototype.ValueTypeName=`color`;var $o=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName=`number`;var es=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ts=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new es(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName=`quaternion`,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Jo{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName=`string`,ns.prototype.ValueBufferType=Array,ns.prototype.DefaultInterpolation=Ae,ns.prototype.InterpolantFactoryMethodLinear=void 0,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`vector`;var is={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(as(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!as(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function as(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var os=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ss=class{constructor(e){this.manager=e===void 0?os:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var cs={},ls=class extends Error{constructor(e,t){super(e),this.response=t}},us=class extends ss{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=is.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:r});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&Qe(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=cs[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ls(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{is.add(`file:${e}`,t);let n=cs[e];delete cs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=cs[e];if(n===void 0)throw this.manager.itemError(e),t;delete cs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ds=new WeakMap,fs=class extends ss{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=is.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ds.get(a);e===void 0&&(e=[],ds.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=qe(`img`);function s(){l(),t&&t(this);let n=ds.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ds.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),is.remove(`image:${e}`);let n=ds.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ds.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),is.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ps=class extends ss{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new yi,o=new us(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?$e(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new yi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,n){n.image===void 0?n.data!==void 0&&(e.image.width=n.width,e.image.height=n.height,e.image.data=n.data):e.image=n.image,e.wrapS=n.wrapS===void 0?t:n.wrapS,e.wrapT=n.wrapT===void 0?t:n.wrapT,e.magFilter=n.magFilter===void 0?o:n.magFilter,e.minFilter=n.minFilter===void 0?o:n.minFilter,e.anisotropy=n.anisotropy===void 0?1:n.anisotropy,n.colorSpace!==void 0&&(e.colorSpace=n.colorSpace),n.flipY!==void 0&&(e.flipY=n.flipY),n.format!==void 0&&(e.format=n.format),n.type!==void 0&&(e.type=n.type),n.mipmaps!==void 0&&(e.mipmaps=n.mipmaps,e.minFilter=c),n.mipmapCount===1&&(e.minFilter=o),n.generateMipmaps!==void 0&&(e.generateMipmaps=n.generateMipmaps),e.needsUpdate=!0}},ms=class extends ss{constructor(e){super(e)}load(e,t,n,r){let i=new Xt,a=new fs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hs=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Bn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gs=class extends hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_s=new nn,vs=new V,ys=new V,bs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vs.setFromMatrixPosition(e.matrixWorld),t.position.copy(vs),ys.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ys),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_s,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_s)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xs=new V,Ss=new Mt,Cs=new V,ws=class extends Mn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xs,Ss,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,Ss,Cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xs,Ss,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,Ss,Cs.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ts=new V,Es=new B,Ds=new B,Os=class extends ws{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Es,Ds),t.subVectors(Ds,Es)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=class extends ws{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=-90,js=1,Ms=class extends Mn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Os(As,js,e,t);r.layers=this.layers,this.add(r);let i=new Os(As,js,e,t);i.layers=this.layers,this.add(i);let a=new Os(As,js,e,t);a.layers=this.layers,this.add(a);let o=new Os(As,js,e,t);o.layers=this.layers,this.add(o);let s=new Os(As,js,e,t);s.layers=this.layers,this.add(s);let c=new Os(As,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ns=class extends Os{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ps=`\\[\\]\\.:\\/`,Fs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Is=`[^\\[\\]\\.:\\/]`,Ls=`[^`+Ps.replace(`\\.`,``)+`]`,Rs=`((?:WC+[\\/:])*)`.replace(`WC`,Is),zs=`(WCOD+)?`.replace(`WCOD`,Ls),Bs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Is),Vs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Is),Hs=RegExp(`^`+Rs+zs+Bs+Vs+`$`),Us=[`material`,`materials`,`bones`,`map`],Ws=[`__proto__`,`constructor`,`prototype`],Gs=class{constructor(e,t,n){let r=n||Ks.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ks=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Fs,``)}static parseTrackName(e){let t=Hs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Us.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ws.includes(r)||Ws.includes(n.objectIndex)||Ws.includes(i)||Ws.includes(a)){$e(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$e(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$e(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$e(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$e(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){$e(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){$e(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){$e(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ks.Composite=Gs,Ks.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ks.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ks.prototype.GetterByBindingType=[Ks.prototype._getValue_direct,Ks.prototype._getValue_array,Ks.prototype._getValue_arrayElement,Ks.prototype._getValue_toArray],Ks.prototype.SetterByBindingTypeAndVersioning=[[Ks.prototype._setValue_direct,Ks.prototype._setValue_direct_setNeedsUpdate,Ks.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_array,Ks.prototype._setValue_array_setNeedsUpdate,Ks.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_arrayElement,Ks.prototype._setValue_arrayElement_setNeedsUpdate,Ks.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ks.prototype._setValue_fromArray,Ks.prototype._setValue_fromArray_setNeedsUpdate,Ks.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var qs=Js();function Js(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Ys(e){Math.abs(e)>65504&&Qe(`DataUtils.toHalfFloat(): Value out of range.`),e=lt(e,-65504,65504),qs.floatView[0]=e;let t=qs.uint32View[0],n=t>>23&511;return qs.baseTable[n]+((t&8388607)>>qs.shiftTable[n])}function Xs(e){let t=e>>10;return qs.uint32View[0]=qs.mantissaTable[qs.offsetTable[t]+(e&1023)]+qs.exponentTable[t],qs.floatView[0]}var Zs=class{static toHalfFloat(e){return Ys(e)}static fromHalfFloat(e){return Xs(e)}};function Qs(e,t,n,r){let i=$s(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ee:case ne:return Math.max(e,16)*Math.max(t,8)/4;case I:case te:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function $s(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Qe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ec(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var nc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},rc=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qi(5,5,5),i=new jo({name:`CubemapFromEquirect`,uniforms:Co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gi(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ms(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ic=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new gi(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(e,t,n){return new rc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Re,depthBuffer:n})}function oc(e,t,n){return new jo({name:e,uniforms:t,vertexShader:nc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sc(e){return oc(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function cc(e){return oc(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lc=256,uc=256,dc=512,fc=class{constructor(e){this._cubeMapGenerator=new ic(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Et(6/i),16),lc),s=Math.min(2*a,uc),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pc());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Et(n),uc),dc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pc(){return oc(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var H={common:{diffuse:{value:new Bn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bn(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Bn(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},mc={basic:{uniforms:wo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:nc.meshbasic_vert,fragmentShader:nc.meshbasic_frag},lambert:{uniforms:wo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new Bn(0)},envMapIntensity:{value:1}}]),vertexShader:nc.meshlambert_vert,fragmentShader:nc.meshlambert_frag},phong:{uniforms:wo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new Bn(0)},specular:{value:new Bn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nc.meshphong_vert,fragmentShader:nc.meshphong_frag},standard:{uniforms:wo([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new Bn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nc.meshphysical_vert,fragmentShader:nc.meshphysical_frag},toon:{uniforms:wo([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new Bn(0)}}]),vertexShader:nc.meshtoon_vert,fragmentShader:nc.meshtoon_frag},matcap:{uniforms:wo([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:nc.meshmatcap_vert,fragmentShader:nc.meshmatcap_frag},points:{uniforms:wo([H.points,H.fog]),vertexShader:nc.points_vert,fragmentShader:nc.points_frag},dashed:{uniforms:wo([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nc.linedashed_vert,fragmentShader:nc.linedashed_frag},depth:{uniforms:wo([H.common,H.displacementmap]),vertexShader:nc.depth_vert,fragmentShader:nc.depth_frag},normal:{uniforms:wo([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:nc.meshnormal_vert,fragmentShader:nc.meshnormal_frag},sprite:{uniforms:wo([H.sprite,H.fog]),vertexShader:nc.sprite_vert,fragmentShader:nc.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nc.background_vert,fragmentShader:nc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:nc.backgroundCube_vert,fragmentShader:nc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nc.cube_vert,fragmentShader:nc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nc.equirect_vert,fragmentShader:nc.equirect_frag},distance:{uniforms:wo([H.common,H.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nc.distance_vert,fragmentShader:nc.distance_frag},shadow:{uniforms:wo([H.lights,H.fog,{color:{value:new Bn(0)},opacity:{value:1}}]),vertexShader:nc.shadow_vert,fragmentShader:nc.shadow_frag}};mc.physical={uniforms:wo([mc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Bn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Bn(0)},specularColor:{value:new Bn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:nc.meshphysical_vert,fragmentShader:nc.meshphysical_frag};var hc={r:0,b:0,g:0},gc=new nn,_c=new Ft;_c.set(-1,0,0,0,1,0,0,0,1);function vc(e,t,n,r,i,a){let o=new Bn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new fc(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gi(new qi(1,1,1),new jo({name:`BackgroundCubeMaterial`,uniforms:Co(mc.backgroundCube.uniforms),vertexShader:mc.backgroundCube.vertexShader,fragmentShader:mc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_c),l.material.toneMapped=Bt.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gi(new go(2,2),new jo({name:`BackgroundMaterial`,uniforms:Co(mc.background.uniforms),vertexShader:mc.background.vertexShader,fragmentShader:mc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(hc,Do(e)),n.buffers.color.setClear(hc.r,hc.g,hc.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function yc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Qe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Qe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Qe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Sc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wr,s=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cc=256,wc=3,Tc=20,Ec=256,Dc=16,Oc=3,kc=new V,Ac=new Bn,jc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ac));let h=new Ms(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cc,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ac(e,!1,!1),n=Math.log2(e)-wc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mc(),this._integrationMaterial=Nc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Oc)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ec*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Mc(){return oc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ec}u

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
	`)}function Nc(){return oc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dc}},`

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
	`)}function Pc(){return oc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tc}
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
	`)}function Fc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new rc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ic(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Lc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tr:wr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Rc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function zc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Bc(e,t,n){let r=new WeakMap,i=new Zt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new en(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Vc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Hc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Uc(e,t,n,r,i,a){let o=new $t(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Br;u.setAttribute(`position`,new Er([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Er([0,2,0,0,2,0],2));let d=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gi(u,d),p=new ks(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new $t(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new $t(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Wi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Bt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Hc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Wc=new Xt,Gc=new Wi(1,1),Kc=new Gi(1),qc=new en,Jc=new tn,Yc=new Hi,Xc=[],Zc=[],Qc=new Float32Array(16),$c=new Float32Array(9),el=new Float32Array(4);function tl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Xc[i];if(a===void 0&&(a=new Float32Array(i),Xc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function il(e,t){let n=Zc[t];n===void 0&&(n=new Int32Array(t),Zc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function al(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nl(n,t))return;e.uniform2fv(this.addr,t),rl(n,t)}}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nl(n,t))return;e.uniform3fv(this.addr,t),rl(n,t)}}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nl(n,t))return;e.uniform4fv(this.addr,t),rl(n,t)}}function ll(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rl(n,t)}else{if(nl(n,r))return;el.set(r),e.uniformMatrix2fv(this.addr,!1,el),rl(n,r)}}function ul(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rl(n,t)}else{if(nl(n,r))return;$c.set(r),e.uniformMatrix3fv(this.addr,!1,$c),rl(n,r)}}function dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rl(n,t)}else{if(nl(n,r))return;Qc.set(r),e.uniformMatrix4fv(this.addr,!1,Qc),rl(n,r)}}function fl(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nl(n,t))return;e.uniform2iv(this.addr,t),rl(n,t)}}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nl(n,t))return;e.uniform3iv(this.addr,t),rl(n,t)}}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nl(n,t))return;e.uniform4iv(this.addr,t),rl(n,t)}}function gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nl(n,t))return;e.uniform2uiv(this.addr,t),rl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nl(n,t))return;e.uniform3uiv(this.addr,t),rl(n,t)}}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nl(n,t))return;e.uniform4uiv(this.addr,t),rl(n,t)}}function bl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?bl(Gc):Wc,n.setTexture2D(t||a,i)}function Sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Jc,i)}function Cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?bl(Kc):Yc,n.setTextureCube(t||a,i)}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||qc,i)}function Tl(e){switch(e){case 5126:return al;case 35664:return ol;case 35665:return sl;case 35666:return cl;case 35674:return ll;case 35675:return ul;case 35676:return dl;case 5124:case 35670:return fl;case 35667:case 35671:return pl;case 35668:case 35672:return ml;case 35669:case 35673:return hl;case 5125:return gl;case 36294:return _l;case 36295:return vl;case 36296:return yl;case 35678:case 36198:case 36298:case 36306:case 35682:return xl;case 35679:case 36299:case 36307:return Sl;case 35680:case 36300:case 36308:case 36293:return Cl;case 36289:case 36303:case 36311:case 36292:return wl}}function El(e,t){e.uniform1fv(this.addr,t)}function Dl(e,t){let n=tl(t,this.size,2);e.uniform2fv(this.addr,n)}function Ol(e,t){let n=tl(t,this.size,3);e.uniform3fv(this.addr,n)}function kl(e,t){let n=tl(t,this.size,4);e.uniform4fv(this.addr,n)}function Al(e,t){let n=tl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jl(e,t){let n=tl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ml(e,t){let n=tl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nl(e,t){e.uniform1iv(this.addr,t)}function Pl(e,t){e.uniform2iv(this.addr,t)}function Fl(e,t){e.uniform3iv(this.addr,t)}function Il(e,t){e.uniform4iv(this.addr,t)}function Ll(e,t){e.uniform1uiv(this.addr,t)}function Rl(e,t){e.uniform2uiv(this.addr,t)}function zl(e,t){e.uniform3uiv(this.addr,t)}function Bl(e,t){e.uniform4uiv(this.addr,t)}function Vl(e,t,n){let r=this.cache,i=t.length,a=il(n,i);nl(r,a)||(e.uniform1iv(this.addr,a),rl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?bl(Gc):Wc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Hl(e,t,n){let r=this.cache,i=t.length,a=il(n,i);nl(r,a)||(e.uniform1iv(this.addr,a),rl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Jc,a[e])}function Ul(e,t,n){let r=this.cache,i=t.length,a=il(n,i);nl(r,a)||(e.uniform1iv(this.addr,a),rl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?bl(Kc):Yc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Wl(e,t,n){let r=this.cache,i=t.length,a=il(n,i);nl(r,a)||(e.uniform1iv(this.addr,a),rl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||qc,a[e])}function Gl(e){switch(e){case 5126:return El;case 35664:return Dl;case 35665:return Ol;case 35666:return kl;case 35674:return Al;case 35675:return jl;case 35676:return Ml;case 5124:case 35670:return Nl;case 35667:case 35671:return Pl;case 35668:case 35672:return Fl;case 35669:case 35673:return Il;case 5125:return Ll;case 36294:return Rl;case 36295:return zl;case 36296:return Bl;case 35678:case 36198:case 36298:case 36306:case 35682:return Vl;case 35679:case 36299:case 36307:return Hl;case 35680:case 36300:case 36308:case 36293:return Ul;case 36289:case 36303:case 36311:case 36292:return Wl}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tl(t.type)}},ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gl(t.type)}},Jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function Xl(e,t){e.seq.push(t),e.map[t.id]=t}function Zl(e,t,n){let r=e.name,i=r.length;for(Yl.lastIndex=0;;){let a=Yl.exec(r),o=Yl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Xl(n,l===void 0?new Kl(s,e,t):new ql(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Jl(s),Xl(n,e)),n=e}}}var Ql=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Zl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function $l(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var eu=37297,tu=0;function nu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ru=new Ft;function iu(e){Bt._getMatrix(ru,Bt.workingColorSpace,e);let t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return Qe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function au(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+nu(e.getShaderSource(t),r)}return i}function ou(e,t){let n=iu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var su={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function cu(e,t){let n=su[t];return n===void 0?(Qe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var lu=new V;function uu(){return Bt.getLuminanceCoefficients(lu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${lu.x.toFixed(4)}, ${lu.y.toFixed(4)}, ${lu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function du(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mu).join(`
`)}function fu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mu(e){return e!==``}function hu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _u=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(e){return e.replace(_u,yu)}function yu(e,t){let n=nc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vu(n)}var bu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(e){return e.replace(bu,Su)}function Su(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Cu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var wu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Tu(e){return wu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Eu={302:`ENVMAP_MODE_REFRACTION`};function Du(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ou={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ku(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ou[e.combine]||`ENVMAP_BLENDING_NONE`}function Au(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Tu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Du(n),d=ku(n),f=du(n),p=fu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mu).join(`
`),g.length>0&&(g+=`
`)):(h=[Cu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mu).join(`
`),g=[Cu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:nc.tonemapping_pars_fragment,n.toneMapping===0?``:cu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,nc.colorspace_pars_fragment,ou(`linearToOutputTexel`,n.outputColorSpace),uu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mu).join(`
`)),o=vu(o),o=hu(o,n),o=gu(o,n),s=vu(s),s=hu(s,n),s=gu(s,n),o=xu(o),s=xu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=$l(i,i.VERTEX_SHADER,v),x=$l(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=au(i,b,`vertex`),n=au(i,x,`fragment`);$e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Qe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ql(i,m),w=pu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,eu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ju=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=ju++,this.code=e,this.usedTimes=0}};function Pu(e){return e===1030||e===37490||e===36285}function Fu(e,t,n,r,i,a){let o=new mn,s=new Mu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Qe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=mc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?z.length-1:null,envMapSize:ee?z[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&Pu(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=mc[t];n=Oo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Au(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Iu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Lu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ru(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Lu),r.length>1&&r.sort(t||Ru),i.length>1&&i.sort(t||Ru)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Bu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new zu,e.set(t,[i])):n>=r.length?(i=new zu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Vu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new Bn};break;case`SpotLight`:n={position:new V,direction:new V,color:new Bn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new Bn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new Bn,groundColor:new Bn};break;case`RectAreaLight`:n={color:new Bn,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Hu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Uu=0;function Wu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Gu(e){let t=new Vu,n=Hu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new nn,o=new nn;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Wu);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Uu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ku(e){let t=new Gu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function qu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ku(e),t.set(n,[a])):r>=i.length?(a=new Ku(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ju=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yu=`uniform sampler2D shadow_pass;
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
}`,Xu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Zu=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Qu=new nn,$u=new V,ed=new V;function td(e,t,n){let i=new Mi,a=new B,s=new B,c=new Zt,l=new Io,u=new Lo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new jo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Ju,fragmentShader:Yu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Br;y.setAttribute(`position`,new Cr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gi(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Qe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Qe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Qe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new $t(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Wi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new rc(a.x),p.map.depthTexture=new Gi(a.x,m)):(p.map=new $t(a.x,a.y),p.map.depthTexture=new Wi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),$u.setFromMatrixPosition(d.matrixWorld),e.position.copy($u),ed.copy(e.position),ed.add(Xu[t]),e.up.copy(Zu[t]),e.lookAt(ed),e.updateMatrixWorld(),n.makeTranslation(-$u.x,-$u.y,-$u.z),Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new $t(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function nd(e,t){function n(){let t=!1,n=new Zt,r=null,i=new Zt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Bn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Zt().fromArray(te),ie=new Zt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),L(e.CULL_FACE),me(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,!0)}function le(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function be(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function Se(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Ce(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function R(){try{e.texImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function z(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Fe(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Bn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,getBoundFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:R,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:z,viewport:Fe,reset:Re}}function rd(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Qe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Qe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Qe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||Qe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?ze:Bt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Qe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,ee),I(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),I(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ne(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(e,t){let n=f.get(e);if(e.isVideoTexture&&Ee(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Qe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Qe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ue={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,ue[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ue[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ue[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee),F(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=o+1&&s===c&&he(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function _e(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Bt.getPrimaries(Bt.workingColorSpace),n=t.colorSpace===``?null:Bt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=De(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=M(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=P(t,s);if(t.isDepthTexture)f=N(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&ge(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=Qs(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=Qs(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r;try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=Oe(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=Oe(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Bt.getPrimaries(Bt.workingColorSpace),o=t.colorSpace===``?null:Bt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=De(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);pe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Oe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,we(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?le(t.depthTexture,0):ce(t.depthTexture,0);let o=i.__webglTexture,s=we(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Qe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$e(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&Qe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=le,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,te),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=we(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Se(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ce.length=0,Ce.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ce.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function id(e,t){function n(n,r=``){let i,a=Bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ad=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,od=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ki(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jo({vertexShader:ad,fragmentShader:od,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gi(new go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new sd,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=null,j=new Os;j.viewport=new Zt;let M=new Os;M.viewport=new Zt;let N=[j,M],P=new Ns,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getHandSpace()};function ee(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $t(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Wi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new $t(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Os,o.layers.enable(n),o.viewport=new Zt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ki,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new ec;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},ld=new nn,ud=new Ft;ud.set(-1,0,0,0,1,0,0,0,1);function dd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Do(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ld.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ud),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function fd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Qe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Qe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var pd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),md=null;function hd(){return md===null&&(md=new yi(pd,16,16,k,g),md.name=`DFG_LUT`,md.minFilter=o,md.magFilter=o,md.wrapS=t,md.wrapT=t,md.generateMipmaps=!1,md.needsUpdate=!0),md}var gd=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,te=null,ne=null,re=null,ie=null;this._outputColorSpace=Le;let ae=0,oe=0,L=null,se=-1,ce=null,le=new Zt,ue=new Zt,de=null,fe=new Bn(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Zt(0,0,me,he),be=new Zt(0,0,me,he),xe=!1,Se=new Mi,Ce=new Pi,we=!1,Te=!1,Ee=new nn,De=new V,Oe=new Zt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return L===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,Ie,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,et,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),$e(`WebGLRenderer: `+e.message),e}function ct(){Ne=new Ic(R),Ne.init(),at=new id(R,Ne),Pe=new xc(R,Ne,e,at),z=new nd(R,Ne),Pe.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),ne=R.createFramebuffer(),re=R.createFramebuffer(),ie=R.createFramebuffer(),Fe=new zc(R),Ie=new Iu,Re=new rd(R,Ne,z,Ie,Pe,at,Fe),ze=new Fc(I),Be=new tc(R),ot=new yc(R,Be),Ve=new Lc(R,Be,Fe,ot),He=new Vc(R,Ve,Be,ot,Fe),nt=new Bc(R,Pe,Re),Ye=new Sc(Ie),Ue=new Fu(I,ze,Ne,Pe,ot,Ye),Ge=new dd(I,Ie),Ke=new Bu,qe=new qu(Ne),et=new vc(I,ze,z,He,x,s),Ze=new td(I,He,Pe),st=new fd(R,Fe,Pe,z),rt=new bc(R,Ne,Fe),it=new Rc(R,Ne,Fe),Fe.programs=Ue.programs,I.capabilities=Pe,I.extensions=Ne,I.properties=Ie,I.renderLists=Ke,I.shadowMap=Ze,I.state=z,I.info=Fe}S!==1009&&(F=new Uc(S,t.width,t.height,o,r,i));let lt=new cd(I,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){lt.isPresenting?Qe(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)$e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Qe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),F!==null&&F.dispose(),et.dispose(),Ke.dispose(),qe.dispose(),Re.dispose(),Ie.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),ot.dispose(),st.dispose(),Ue.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ee=!0}function dt(){Xe(`WebGLRenderer: Context Restored.`),ee=!1;let e=Fe.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ct(),Fe.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function ft(e){$e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),Ie.remove(e)}function ht(e){let t=Ie.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=B(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Be.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Ie.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),we===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),M=qe.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),te!==null&&te.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,we=Ye.init(this.clippingPlanes,Te),we===!0&&Ye.setGlobalState(this.clippingPlanes,t),te!==null&&Ze.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),M=P.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ie.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new ec;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){$e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;te!==null&&te.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=F!==null&&(L===null||n)&&F.begin(I,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,L),M=qe.get(e,P.length),M.init(t),M.state.textureUnits=Re.getTextureUnits(),P.push(M),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,We,t.reversedDepth),Te=this.localClippingEnabled,we=Ye.init(this.clippingPlanes,Te),k=Ke.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,I.sortObjects)}St(e,t,0,I.sortObjects),k.finish(),te!==null&&te.updateLights(M.state.lightsArray),I.sortObjects===!0&&k.sort(_e,ve),Ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ae&&et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ye.beginShadows();let i=M.state.shadowsArray;if(Ze.render(i,e,t),we===!0&&Ye.endShadows(),(r&&F.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Ae&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(k,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Ae&&et.render(e),Ct(k,e,t)}L!==null&&oe===0&&(Re.updateMultisampleRenderTarget(L),Re.updateRenderTargetMipmap(L)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),ot.resetDefaultState(),se=-1,ce=null,P.pop(),P.length>0?(M=P[P.length-1],Re.setTextureUnits(M.state.textureUnits),we===!0&&Ye.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,te!==null&&te.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=He.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),we===!0&&Ye.setGlobalState(I.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new $t(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(fe),pe=I.getClearAlpha(),pe<1&&I.setClearColor(0xffffff,.5),I.clear(),Ae&&et.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),we===!0&&Ye.setGlobalState(I.clippingPlanes,r),Tt(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),I.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=ke);let r=Ie.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ue.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,I),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),jt(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=Ie.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ql.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=Ie.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function B(e,t,n,r,i){t.isScene!==!0&&(t=ke),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?I.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ie.get(r),y=M.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Ye.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,Re),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,Re),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,Re));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=hd()),w){if(E.setValue(R,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ge,he,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Ql.upload(R,At(v),O,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ql.upload(R,At(v),O,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=Ie.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ie.get(e.texture).__webglTexture=t,Ie.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ie.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Ie.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,Ie.get(e.texture).__webglTexture,Ie.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ie.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ie.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?Ie.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=ne),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=Ie.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ie.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ie.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Pt(e){let t=Ie.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ie.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ie.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Pt(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,at.convert(u),at.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await tt(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ie.get(e),r=Ie.get(t),h=Ie.get(n.__renderTarget),g=Ie.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ie.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ie.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ie.has(e)){let n=Ie.get(e),r=Ie.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,re),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){Ie.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}},_d=1870,vd=585.5,yd=1013,bd=630.12,xd=[586.94,590.74],Sd=2820,Cd=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),wd=(e,t,n)=>e+(t-e)*n,Td=(e,t,n,r)=>wd(e,t,1-Math.exp(-r*n));function U(e,t,n){let r=Cd((n-e)/(t-e));return r*r*(3-2*r)}function Ed(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function Dd(e){return 63e-5*Math.cos((e-12)*.02)*(.28+.72*U(0,55,e))*U(520,390,e)+31e-5*Math.sin(e*.036)*U(440,330,e)+(U(808.82,866.82,e)-U(898.18,962.18,e))/105+97e-5*(U(1093,1191,e)-U(1192,1290,e))-.00109*(U(1192,1290,e)-U(1324,1429,e))+.00123*(U(1320,1416,e)-U(1453,1567,e))-.00129*(U(1451,1573,e)-U(1595,1716,e))+.00124*(U(1602,1728,e)-U(1747,1865,e))-97e-5*(U(1740,1857,e)-U(1903,2030,e))+.00118*U(1960,2120,e)}function Od(e,t,n){let r=Cd((e-t)/(n-t));return(n-t)*r*r*r*(1-.5*r)+Math.max(0,e-n)}function kd(e,t,n){let r=Cd(e-t,0,n-t);return .5*r*r/(n-t)+Math.max(0,e-n)}var Ad=[[1201.3,22.75],[1506.4,34.71],[1706.5,14.82]],jd=[];for(let e of[[13.7,-1.63,.076,.0034],[78.6,1.38,-.14,.0057],[153.1,-1.17,-.209,.0043],[203.5,2.12,.165,.0039],[278.2,-2.28,.104,.0058],[364.7,.92,-.095,.0037],[448.2,-1.37,.27,.0053],[537.3,2.39,-.116,.0033],[747.9,-2.59,.151,.0038],[829.1,1.6,-.18,.0046],[977.2,-2.44,.132,.0042],[1135.4,1.97,.189,.0045],[1314.8,-2.47,-.24,.0057],[1436.3,2.1,-.061,.0047],[1618.9,-1.62,-.118,.0054],[1788.1,2.4,.206,.0038],[1840.6,-1.93,-.047,.0049]])for(let t=Math.floor(e[0])-10;t<e[0]+10;t++)jd[t]=e;var Md=e=>jd[Math.floor(e)];function Nd(e,t){let n=Md(e),r=n?e-n[0]+n[2]*t:0,i=n?n[3]*(.31*U(3.4,0,Math.abs(r+3.7))-U(2.82,0,Math.abs(r))):0,a=.68+.27*Math.sin(e*.087+.69*t)+.19*Math.cos(e*.043-t*1.35),o=.00187*Math.sin(e*.892+t)+.00117*Math.cos(e*1.53-t*.72);return(i+a*(.00314*Math.cos(.407*e+.632*t)+.00238*Math.sin(.296*e-t)+o))*U(4.2,2.79,Math.abs(t))}function Pd(e){if(e<1135||e>1765)return 0;let t=1/0;for(let[n,r]of Ad)t=Math.min(t,Math.abs(n-e)-r);return .009*U(4,-4,t)-.005*U(15,4,Math.abs(t-6))+U(42,6,Math.abs(t))*(.0041*Math.cos(.551*e-.63)+.00287*Math.sin(.456*e+.33))}function Fd(e){let t=e-vd;return Pd(e)-13.108+.06562*e-.334*U(39,-8,e)-.00208*(Od(e,227,381)-Od(e,437,545))+.024293*Od(e,40,146)+.020412*Od(e,344,421)+.0132743*Od(e,344.648,464.648)-.080293*Od(e,395,587)-.0133063*Od(e,486.581,588)+.067*(Od(e,503,577)-Od(e,658,773))-.023972477*(Od(e,161,289)-Od(e,658,773))-.05*Od(e,581.5,589.5)+.032*Od(e,601.5,617.5)-.108*kd(e,624.5,703.5)+.07*Od(e,705,773)-.057*Od(e,790,898)-.017997437*Od(e,724.971,838.971)+.046997437*Od(e,717,924)+.095*(Od(e,801,867)-Od(e,888,954))-.0442*(Od(e,746,814)-Od(e,941,993))+.055*Math.max(0,e-996)*U(940,1260,e)+(1.35*Math.sin(e*.021)+.47*Math.sin(e*.034+.2))*U(516,306,e)-5.96*U(1130,1299,e)*U(1570,1316,e)+(2.1*Math.cos(e*.011)+1.4*Math.sin(e*.016))*U(1180,1430,e)+(1.5*Math.cos(.0201*(e-1279))-.645*Math.cos(.0154*(e-1623)))*U(1070,1230,e)*U(1950,1790,e)+(.129*Math.sin(.049*e+.83)+.078*Math.cos(.074*e))*U(1054,1203,e)+(.014*Math.sin(.157*e)+.003*Math.cos(e*.313))*U(111,174,Math.abs(t))}var Id=(e,t)=>.109*U(-.413,-1.316,t)*(U(579.505,584.695,e)*U(606.5,591.5,e)-.44*U(559.5,579.505,e)*U(603.5,589.5,e));function Ld(e,t){if(e<1024||e>1066||t>=0)return 0;let n=U(1024,1034,e)*U(1066,1057,e),r=Math.sin(.441*(e-1044.6))*.0093+.0033*Math.sin(.612*(e-1044.8));return n*U(0,-.81,t)*U(-3.4,-1.95,t)*r}function Rd(e,t){return t>=-.55||e<=588||e>=697?0:.173*U(-1.42,-3.82,t)*U(616,645,e)*U(697,668,e)-.197*U(-.826,-3.693,t)*U(588,617,e)*U(646,617,e)}var zd=(e,t=0)=>Fd(e)+Id(e,t)+Ld(e,t)-Rd(e,t),Bd=(e,t=0,n=0)=>(zd(e+.705,t+.705*n)-zd(e-.705,t-.705*n))/1.41,Vd=[[1179,1],[1431,-1],[1484.28,-1],[1708,1]],Hd=[[1194.18,-1],[1330,1],[1569,1]],Ud=e=>e>0?Vd:Hd;function Wd(e,t,n){if(e<1162||e>1732||n>18)return 0;for(let[r,i]of Ud(t)){let a=e-r;if(Math.abs(a)>19)continue;let o=i*.058*Math.max(0,n-2)**2;return U(3.29+.515*U(2,0,n),1.94,Math.abs(a-o))*U(t>0?16:13,5,n)}return 0}var Gd=[[31,57.4,4.826],[64,96,4.33],[128,156,5.33],[164,189,4.82],[205,227,4.97],[233,259,5.93],[282,313,6.8],[346,383,4.7],[420,461,6.7]],Kd=[[54,84,7.42],[113,138,4.39],[144,166,5.76],[183,211,4.21],[248,282,4.25],[304,350,5.2],[385,426,6.4]],qd=e=>e<0?Gd:Kd,Jd=[[-27,-1,5,.184],[181,-1,2,.177],[245,1,3,.286],[390,-1,3,.188],[811,-1,13,.51],[846,-1,9,.48],[875,-1,6,.586],[926,-1,7,.553],[1104,1,4,.672],[1570,1,3,.458],[1829,-1,9,.541],[1853,1,7,.214],[1874,-1,8,.524]],Yd=[658,708,758,810,843,868,921,946],Xd=[10.83,44.6,80.24,132,166.86,214.4,250.9,283.32,324.9,359.36,398.21,441.1,482,529.55,560.36,583.35,602.2,630.36,660.25,734],Zd=e=>e===630.36?.743:e===602.2?1.525:.54,Qd=[1079,1131,1170,1216,1251,1296,1330,1377,1417,1462,1497,1545,1592,1632,1678,1715,1756,1802,1841,1880,1916],$d=[[30.92,44.6],[66,80.24],[176,166.86],[461,441.1]],ef=[[-18.39,-1,13,`wall`],[18.698,-1,9,`open`],[34.41,-1,6,`paving`],[86,1,17,`wall`],[190,-1,17,`open`],[266,-1,12,`wall`],[285,1,9,`open`],[372,1,11,`wall`],[407,-1,7,`wall`],[477,1,5,`wall`],[548,-1,5,`bank`],[562,1,4,`open`],[642,1,4,`bank`],[721,-1,6,`fence`],[995,-1,9,`fence`],[1105,1,4,`bank`],[1214,-1,7,`fence`],[1280,1,6,`bank`],[1568,1,3,`bank`],[1687,-1,11,`fence`],[1834,-1,21,`fence`],[1851,1,15,`wall`],[1862,-1,15,`fence`],[1877,1,12,`wall`]].map(([e,t,n,r])=>{let i={s:e,side:t,n,area:r};if(r===`open`||r===`paving`){let t=Math.ceil(n*.705/2.33);i.rails={start:e-.5*(2.33*t-.679*(n-1)),count:t}}return i});function tf(e){let t=3.12+.42*U(460,660,e)+.08*Math.sin(e*.04),n=U(5,31,e)*U(481,406,e),r=U(661,777,e),i=.058*Math.cos(.117*e)+.125*Math.sin(.053*e)+.119*Math.cos(.029*e),a=.317*U(1022,1058,e)*U(1109,1081,e)+.258*U(1249,1284,e)*U(1311,1299,e)+.264*U(1730,1756,e)*U(1783,1765,e),o=.704*U(819,867,e)*U(936,893,e)+.29*af(e,1149,1161,19)+.324*af(e,1397,1415,22)+.218*af(e,1529,1552,16)+.256*af(e,1613,1647,18)-.359*af(e,1192,1197,13)-.434*af(e,1481,1488,13)-.158*af(e,1706,1726,17);return t+(n*.78+r)*i+.061*n+a+.075*r*Math.sin(.016*e)-o}function*nf(e){let t=e<0?[[-49,-6.5],[12.48,16.88],[26.9,30.37],[57.8,62],[97,126],[128,146],[148,168],[171,186],[263,295],[298,317],[320,345],[391,427],[429,452],[454,470],[472,xd[0]],[xd[1],bd]]:[[-51,3.39],[4.31,9.93],[11.02,43],[48,62],[64,78],[81,111],[165,182],[215,245],[295,303],[310,323],[326,345],[360,397],[399,416],[419,440],[442,529],[711,755],[790,yd],[1054,1172],[1184,1270],[1282,1422],[1510,1650],[1740,2260]];for(let[n,r]of t)yield[n,r,e>0&&n>1e3?.754:e<0&&n>470?1.435:1.054+.063*Math.sin(n)]}var rf=e=>U(851,869,e)*U(915,893,e);function af(e,t,n,r){return U(t-r,t,e)*U(n+r,n,e)}function of(e,t){let n=t===1?U(765,839,e)*U(1004,942,e):0,r=.377+(.067*Math.sin(e*.25)+.046*Math.sin(e*1.09))-.25*n+.016*rf(e),i=.43*af(e,483,507,6)+.314*af(e,582,601,4)+.279*af(e,701,716,6)+.261*af(e,630,636,10)+.463*af(e,871,875,4)+.132*af(e,886,905,5)+.273*af(e,937,945,3)+1.158*af(e,1103,1127,14)+.86*af(e,1248,1262,8)+1.117*af(e,1328,1344,11)+1.315*af(e,1568,1576,8)+.664*af(e,1750,1813,12),a=U(986,1052,e)*(.292+.291*Math.sin(.071*e)+.178*Math.cos(.173*e)+.295*Math.sin(.037*e));return tf(e)+Math.max(.103,r+a+i)}function sf(e){let t=[];for(let[n,r,i,a]of Jd)e===r&&t.push([n,n+i*2.05,a-.035]);for(let{side:n,rails:r}of ef)e===n&&r&&t.push([r.start,r.start+r.count*2.33,.334]);for(let n of Yd)(e<0||n<810)&&t.push([n-.15,n+.15,n<810?.13:.39]);if(e>0){for(let e of Xd)t.push([e-.24,e+.24,Zd(e)-.24]);for(let e of Qd)t.push([e-.24,e+.24,of(e,1)+.62-tf(e)-.24])}else for(let[e]of $d)t.push([e-.24,e+.24,.566-.24]);return t}var cf=sf(-1),lf=sf(1),uf=e=>e<0?cf:lf,df=e=>U(579,587,e)*U(604,591,e);function ff(e,t){let n=.061*Math.sin(e*.49)+.089*Math.sin(e*.183)+.037*Math.sin(2.04*e)+.048*Math.cos(.891*e),r=-.264*af(e,609,631,6)-.624*df(e)+.137*rf(e)-.295*af(e,863,882,4)-.242*af(e,874,877,2)+.115*af(e,881,882,2)-.379*af(e,886,901,4)-.118*af(e,1067,1088,6)+.176*af(e,1089,1129,4)-.218*af(e,1227,1254,8)+.235*af(e,1304,1325,8)-.245*af(e,1351,1377,5)+.36*af(e,1384,1403,3)-.309*af(e,1520,1544,7)+.291*af(e,1594,1633,4)-.224*af(e,1761,1777,5)+.319*af(e,1801,1826,3);return Math.max(.476,t+n+r)}var pf=(e,t=0)=>.025*Math.sin(.016*e)-Dd(e)*6+(Rd(e,t-.05)-Rd(e,t+.05))/.1,mf=(e,t)=>t*pf(e)-.004*t*t,hf=-2.75,gf=[],_f=[],vf=[];for(let e=0,t=0,n=0,r=0;e<=3070;e++){let i=e-125;gf.push(t),_f.push(n),vf.push(r);let a=Dd(i+.5);t+=Math.sin(r+a*.5),n-=Math.cos(r+a*.5),r+=a}function yf(e){let t=Cd(e+125,0,vf.length-2),n=t|0;return wd(vf[n],vf[n+1],t-n)}function W(e,t=0,n=0){let r=Cd(e+125,0,vf.length-2),i=r|0,a=wd(vf[i],vf[i+1],r-i);return[wd(gf[i],gf[i+1],r-i)+t*Math.cos(a),zd(e,t)+n+mf(e,Cd(t,-3.8,3.8)),wd(_f[i],_f[i+1],r-i)+t*Math.sin(a)]}var bf=1/180,xf=9.81,Sf=.035,Cf=.706,wf=[0,30,42,52,62,71,81];function Tf(e,t,n=62){let r=521/n,i=r*.0043;return{number:0,position:4,s:e,x:t,v:n,vx:0,y:zd(e,t),vy:n*Bd(e),air:0,wheelLift:0,flight:0,closing:0,lean:Math.atan(n*n*Dd(e)/xf),pitch:Bd(e),pitchV:0,rollRate:0,bar:0,heave:0,heaveV:0,dive:i,diveV:0,brace:0,braceV:0,flex:0,flexV:0,nod:0,nodV:0,load:1,accel:0,brake:0,gas:1,posture:0,postureV:0,fold:0,foldV:0,tuck:1,tuckV:0,hips:0,hipsV:0,shoulders:0,shouldersV:0,gaze:0,gazeV:0,surge:0,surgeV:0,frontStep:Nd(e+Cf,t),rearStep:Nd(e-Cf,t),ripple:0,rippleV:0,rock:0,rockV:0,gear:5,rpm:14e3*n/wf[5],cut:0,power:1,thrust:r,frontLoad:.515-i*9.6,cornerGrip:17.8,scrub:0,verge:0,frontSpeed:n,rearSpeed:n,frontRoll:0,rearRoll:0,landed:0,finish:0}}function Ef(e,t,n,r){return{...Tf(-30.445+t,n,r),number:e,check:0,checkV:0,passSide:0,passTarget:-1,yieldTime:0}}function Df(e=0){let t=Tf(-30.445,e?e*.84:-.34,60.409),n=e?[]:[Ef(27,3.374,-1.21,61.737),Ef(8,6.56,1.36,58.68),Ef(64,14.5,.44,60.7)],r={side:e,time:-.5,player:t,rival:n[0],rivals:n,riders:[t,...n],pressure:0,effort:0,offTime:0,sight:0,sightV:0,horizon:0,horizonV:0,tilt:0,tiltV:0,sway:0,swayV:0,result:``,gap:0,contacts:0,attention:0,look:-.026,lookV:0,head:0,headV:0,buffet:0,buffetV:0,reach:0,reachV:0,lift:0,liftV:0,following:.926,followingV:0,bump:0};return rp(r.riders),Qf(r,0),r}var Of={gas:1,brake:0,steer:0};function kf(e,t,n){let r=Cd(t),i=-.5+r*r*r*(1-.5*r);for(;e.time+.005555555555555556<=i+1e-9&&!e.result;)e.time+.011111111111111112>i+1e-9&&n?.(),ep(e,Of);return r===1&&(e.time=0),Math.max(0,i-e.time)}function Af(e=0){let t=Df(e);return kf(t,1),t}var jf;function Mf(){if(!jf){let e=Af();for(;!e.result&&e.player.s<463;)ep(e,Of);jf={...e,time:-.5,practice:!0}}return structuredClone(jf)}function Nf(e,t,n,r,i,a){let o=2*Math.PI*r,s=t+`V`;e[s]+=((n-e[t])*o*o-2*i*o*e[s])*a,e[t]+=e[s]*a}function Pf(e,t,n,r,i,a=!1){e.gas=Td(e.gas,t*(1-n),t>e.gas?11:15,i),e.brake=Td(e.brake,n,12,i),e.cut=Math.max(0,e.cut-i);let o=e.v/wf[e.gear],s=e.air===0,c=.88+.044*e.brake-.142*U(.52,.88,Math.abs(e.lean));s&&e.cut===0&&(o>.974&&e.gear<6||e.gear>1&&e.v<wf[e.gear-1]*c)&&(e.gear+=o>.974?1:-1,e.cut=.067);let l=521+(a?Gf[e.number].pull*U(54,49,e.v):0),u=.82+.18*U(8940,11550,e.rpm),d=Math.min(a?11.1:10.7,l/Math.max(1,e.v))*u,f=(.001075-r*74e-6)*e.v*e.v+.25,p=s?1:U(1,.976,e.rearSpeed/wf[e.gear]),m=U(.006,.035,e.cut)*U(.067,.045,e.cut);e.power=e.gas*p*(1-m);let h=e.power*d-1.5*(1-e.gas),g=e.load-e.frontLoad,_=s?e.verge:0,v=_*(1.4+.04*e.v)*U(0,6,e.v),y=(17.8-11.4*_)*e.load**.88,b=xf*Math.tan(e.lean),x=Math.sqrt(Math.max(.16*y*y,y*y-b*b)),S=x*g/Math.max(.001,e.load),C=h-(12.1-f-1.5)*e.brake,w=.13*S,T=w>0?Math.max(0,1-Math.abs(C-S)/w):0,E=Cd(C,-Math.min(x,e.v/i),S)-.25*w*T*T;e.thrust=E-v,e.cornerGrip=Math.sqrt(Math.max(0,y*y-E*E)),e.accel=e.thrust-f-xf*(s?Bd(e.s,e.x):e.vy/Math.max(1,e.v)),e.v=Cd(e.v+e.accel*i,0,81.5);let D=E/Math.max(.1,E>0?S:x),O=Math.min(e.v,58);if(s){let t=Cd((C-E)/8,-1,1),n=O*(D*.017+t*.044);e.rearSpeed=Td(e.rearSpeed,e.v+n,36,i);let r=Math.hypot(E,b)/Math.max(.1,y);e.scrub=Td(e.scrub,U(.72,1.14,r)*U(0,.45,e.load),27,i)}else{e.scrub=0;let t=Math.max(0,e.rearSpeed+(h*7.6-14*e.brake-.43)*i);e.pitchV+=.0067*(t-e.rearSpeed),e.rearSpeed=t}if(e.frontLoad>0)e.frontSpeed=Td(e.frontSpeed,e.v+Math.min(0,D)*O*.034,48,i);else{let t=Math.max(0,e.frontSpeed-(.45+132*e.brake)*i);e.pitchV+=.0038*(t-e.frontSpeed),e.frontSpeed=t}e.rpm=Td(e.rpm,Math.max(1650,14e3*e.rearSpeed/wf[e.gear]),29,i),e.frontRoll-=e.frontSpeed*i,e.rearRoll-=e.rearSpeed*i}function Ff(e,t,n){let r=Dd(e.s),i=xf*Math.cos(e.pitch),a=e.v*e.v*r/(1-r*e.x),o=-9.81*pf(e.s,e.x),s=Dd(e.s+.243*e.v),c=e.v*e.v*s/(1-s*e.x),l=i*Math.tan(e.lean)+o-a,u=t-e.vx-.205*l,d=Cd(c+4.3*Math.tanh(3.22*u/4.3)-o,-17.8,17.8),f=Math.atan(d/i)*U(0,9,e.v),p=1.56-.12*U(33,77,e.v),m=p*Math.tanh((f-e.lean)*5.14/p),h=6.2+2.6*Math.max(0,e.rollRate*(e.rollRate-m)),g=h*Math.tanh(16*(m-e.rollRate)/h);e.air?e.rollRate*=Math.exp(-2.78*n):e.rollRate+=g*U(0,.47,e.load)*n,e.lean=Cd(e.lean+e.rollRate*n,-1.096,1.096);let _=1.41*i*Math.tan(e.lean)/Math.max(80,e.v*e.v);if(e.bar=Td(e.bar,e.air?0:_-g*1.21/Math.max(430,e.v*e.v),26,n),!e.air){let t=Cd(i*Math.tan(e.lean),-e.cornerGrip,e.cornerGrip)+o;e.vx+=(t-a)*n}e.vx=Cd(e.vx,-e.v*.22,e.v*.22),e.x+=e.vx*n}function If(e){let t=Math.tan(e.lean);return t*(.012+.008*t*t+.012*e.scrub)*U(.034,.87,e.load)}function Lf(e,t){return Math.abs(t)<2.4?0:U(.02,.3,Math.abs(t)-tf(e))}function Rf(e,t,n){if(!n)return Nd(e,t);let r=-.044+.014*Math.sin(e*1.16+t)+.009*Math.cos(e*2.23-.7*t)+.005*Math.sin(e*4.07);return(1-n)*Nd(e,t)+n*r}function zf(e,t){let n=Cf*e.vx/Math.max(1,e.v),r=U(.033,.66,e.load),i=Lf(e.s+Cf,e.x+n),a=Lf(e.s-Cf,e.x-n);e.verge=e.load?(i*e.frontLoad+a*(e.load-e.frontLoad))/e.load:0;let o=e.frontLoad>0?Rf(e.s+Cf,e.x+n,i)*r:0,s=e.load>e.frontLoad?Rf(e.s-Cf,e.x-n,a)*r:0,c=o-e.frontStep,l=s-e.rearStep;e.frontStep=o,e.rearStep=s;let u=e.rippleV;return e.rippleV+=12.6*(c+l),e.rockV+=19.9*(c-l),Nf(e,`ripple`,.5*(o+s),3.15,.75,t),Nf(e,`rock`,(o-s)/(2*Cf),3.72,.73,t),(e.rippleV-u)/t}function Bf(e,t){if(e>.035)return 0;let n=2*(t<0?.68:1.1)*Math.sqrt(390),r=Math.max(0,-e-.039);return Math.max(0,xf-390*e+15e3*r*r-(n+1500*r)*t)}function Vf(e,t,n,r=!1){let i=e.s,a=Math.sqrt(Math.max(0,e.v*e.v-e.vx*e.vx)),o=e.flight>0?Math.sqrt(Math.max(0,a*a-e.vy*e.vy)):a/Math.hypot(1,Bd(i,e.x));e.s+=o*n/(1-Dd(i)*e.x),!e.finish&&e.s>=1870&&(e.finish=t+n*(_d-i)/(e.s-i));let s=zd(e.s,e.x),c=Bd(e.s,e.x,e.vx/Math.max(1,o)),l=o*c,u=Math.atan(c),d=e.vy+e.heaveV,f=r?U(.01,.12,e.landed):0,p=e.air>0?0:Bf(e.heave,e.heaveV),m=0,h;if(f&&!e.air){let t=e.heave+e.wheelLift,n=Cf*Math.sin(e.pitch+e.dive-Math.atan(Bd(i,e.x))),r=Cf*(e.pitchV+e.diveV),a=Bf(t-n,e.heaveV-r),o=Bf(t+n,e.heaveV+r);p+=f*(.5*(a+o)-p),m=.5*Cf*(o-a),o+a>0&&(h=o/(o+a))}let g=d+(p-xf)*n,_=e.y+e.heave+(d+g)*.5*n-s,v=Cf*Math.sin(e.pitch+e.dive-u);e.wheelLift=Math.max(0,_-Sf);let y=r&&e.wheelLift>0;if(e.air=y?Math.max(0,e.wheelLift-Math.abs(v)):e.wheelLift,e.y=s+e.wheelLift,e.heave=Math.min(Sf,_),e.vy=e.air>0?g:l,e.heaveV=g-e.vy,e.landed*=Math.exp(-12*n),e.closing=!e.air&&e.flight>.1?Math.max(0,-e.heaveV):0,e.closing&&(e.landed=Cd(e.closing/6)),e.flight=e.air>0?e.flight+n:0,e.load=e.air?0:Td(e.load,Math.min(3,p/xf),52,n),p>0||!r&&e.air>0&&Math.abs(v)>e.air&&g<l){let t=e.pitchV;if(Nf(e,`pitch`,u,3.5+3.8*U(.045,.094,Math.abs(v)-_),.83,n),f){let r=f*(t+m*n/.43-e.pitchV);e.pitchV+=r,e.pitch+=r*n}}else{let t=Math.atan2(g,o),r=e.v*e.v*536e-6,i=y?.026:.105;e.pitchV+=n*r*(t-e.pitch-i-.65*e.pitchV),e.pitch+=n*e.pitchV}let b=Cd(e.thrust*.0043,-.05,.043),x=e.dive;Nf(e,`dive`,b,3.55,.76,n),y&&!p&&(e.pitch+=x-e.dive),e.frontLoad=Cd(.515*e.load-e.dive*9.6,.025*e.load,.97*e.load),h!==void 0&&(e.frontLoad+=f*(h*e.load-e.frontLoad)),r&&(!p||f||y)&&_+Math.abs(v)>.035&&(e.frontLoad=v>0?0:e.load);let S=Gf[e.number],C=S?.prepare??0,w=C?Bd(e.s+C*o,e.x+C*e.vx):c,T=C+.26,E=o*(w-Bd(e.s+T*o,e.x+T*e.vx))/.26,D=(r?.84:.68)*U(1.05*xf,1.75*xf,E),O=r&&e.air?1:Math.max(D,U(0,.145,e.air));Nf(e,`brace`,O,O>e.brace?1.62:1.15,.97,n);let k=e.pitch-Math.atan2(g,o),A=r?U(.043,.09,k):U(.01,.085,k);Nf(e,`fold`,e.brace*A,r?1.85:1.38,.935,n),Nf(e,`surge`,e.air?0:Cd(-.0047*e.accel,-.035,.055),2.67,.73,n);let j=(.74*e.brake+.26*U(1.9,9,-e.accel))*U(2,13,e.v)*U(.05,.42,e.load);Nf(e,`posture`,j,j>e.posture?1.52:.97,.96,n),Nf(e,`tuck`,U(.24,.94,e.gas)*U(16,46,e.v)*(1-.71*e.brace),1.15,.93,n);let M=yf(e.s+e.v*.82)-yf(e.s+.28*e.v),N=Math.atan(e.v*M/(.54*xf)),P=e.lean+.118*e.rollRate,F=.48*U(.02,.54,Math.abs(N))*(1-U(.51,.86,Math.abs(P))),I=Math.sin(P+(N-P)*F),ee=I*(.21+.79*U(.02,.77,Math.abs(I)))*(1-.75*e.brace);Nf(e,`hips`,ee,Math.abs(ee)>Math.abs(e.hips)?S?.shift??1.61:1.18,.96,n),Nf(e,`shoulders`,.69*e.hips+.31*Math.sin(e.lean)-.037*e.rollRate,2.03,.92,n),Nf(e,`gaze`,yf(e.s+e.v*1.55)-yf(e.s)+.071*N+.032*e.rollRate,1.83,.9,n);let te=zf(e,n);e.flexV+=.43*(p-xf+te)*n,Nf(e,`flex`,0,2.11,.97,n),Nf(e,`nod`,e.flex,2.32,.95,n)}function Hf(e){return .066*e.brace-.034*e.fold-.16*e.flex}function Uf(e){let t=-.983+.288*Math.sin(e*.016-1.2)+.26*Math.sin(e*.027),n=U(vd+4,vd+70,e),r=t+.493*U(5,54,e)*U(119,54,e)-(t+.938+.068*n)*U(435,516,e)*U(760,630,e)+.272*(n-U(vd+73,766,e))+2.25*(U(732,861,e)-U(862,1016,e)),i=U(930,1020,e);return r*(1-i)+i*(-.584+.125*Math.cos(e*.012)-.098*Math.sin(e*.021+.23))}function Wf(e,t){return U(26,2,e)*U(0,2,e)*U(.69,.16,Math.abs(t))}var Gf={27:{pull:77,prepare:.11,shift:1.61,brakeAt:836.9,apex:39.5,exit:951.13,release:.4,space:1.08,cover:.31},8:{pull:56,prepare:.155,shift:1.46,brakeAt:820,apex:37.85,exit:945,release:.59,space:1.22,cover:.19},64:{pull:66,prepare:.085,shift:1.78,brakeAt:834,apex:37.4,exit:957,release:.48,space:1.02,cover:.39}};function Kf(e,t){let n=Uf(t);if(e===27)return n;let r=e===8,i=r?1.67+.21*Math.sin(.017*t+.8):.73-.11*Math.sin(.021*t),a=i+((r?1.57:1.13)-i)*U(429,527,t),o=a+((r?-1.87:1.95)-a)*U(r?644:621,r?812:770,t),s=r?n-1.52:2.28,c=r?-1.46+.23*Math.sin(.016*t):2.14+U(1050,1190,t)*(.31*Math.cos(.017*t)-1.31),l=o+(s-o)*U(r?805:765,863,t);return l+(c-l)*U(927,1010,t)}function qf(e,t){let n=0;for(let r of t){let t=r.s-e.s;t>0&&t<26&&(n=Math.max(n,Wf(t,e.x-r.x)))}return n}function Jf(e,t,n,r,i,a){let o=a-Math.abs(r);for(let a of n){if(a===e||a===t)continue;let n=a.s-e.s+i*(a.v-e.v);if(Math.abs(n)>3.6)continue;let s=a.x+a.vx*i+.38*Math.sin(a.lean);o=Math.min(o,Math.abs(r-s)-.97)}return o}function Yf(e,t,n){let r=Gf[e.number],i=e.s,a=r.apex-.61*U(844,903,i),{brakeAt:o,exit:s}=r,c=i<o?Math.sqrt(a*a+24.14*(o-i)):i<s?a:Math.sqrt(a*a+17.06*(i-s)),l=(.001075*e.v*e.v+.25+1.5+xf*Bd(i))/(Math.min(10.7,521/e.v)+1.5),u=U(o-7,o-17,i),d=Cd((e.v-c)*.67+.88*u),f=r.prepare*e.v,p=r.release*U(vd-20-f,vd-6-f,i)*U(vd+1,vd-12,i),m=e.flight>.1?e.v*Bd(i,e.x)-e.vy:0,h=m>0?.48*U(.13,.018,e.air/m):0,g=Math.max(h,(1-p)*(1-U(.006,.084,e.flight))*(1-.52*U(.018,.135,e.landed))),_=i<675?g:Cd(l+(c-e.v)*.51+1.1*U(s-3,s+3,i),0,1-.038*U(65,68,e.v)),v=i+Math.min(25,e.v*.43),y=Math.min(tf(i),tf(v))-.95,b=Kf(e.number,v),x=0;for(let n of t){let t=i-n.s;t>4&&t<13&&n.v>e.v&&Math.abs(n.x-e.x)<1.12&&(x=Math.max(x,U(13,6,t)*U(4,7,t)*U(.5,2.5,n.v-e.v)))}if(b+=r.cover*x*U(658,723,i)*U(810,753,i),i>s)for(let n of t){let t=i-n.s,a=e.x-n.x;if(t<0||t>14||Math.abs(a)<.21||n.v<=e.v)continue;let o=U(4+1.6*(n.v-e.v),2,t)*U(.145,.385,Math.abs(a)),s=Math.sign(a),c=s*(b-n.x);c<r.space&&(b+=s*(r.space-c)*o*U(.54,.04,s*(e.vx-n.vx)))}e.yieldTime=Math.max(0,e.yieldTime-n);let S=-y,C=y,w=0,T=-1,E=1/0,D=!1;for(let n of t){let a=n.s-i,o=e.passTarget===n.number&&e.passSide;if(n===e||a<=(o?-5.8:-2.05)||a>=26)continue;let s=e.x-n.x,c=e.v-n.v,l=a<2.05,u=o&&(a<1.9||c>=-.15&&a<6),f=U(3,12,c),p=Math.max(0,c)+Math.max(f,n.brake)*Cd(e.accel-n.accel,0,9)*.52;if(!(a>0&&a<1.6+p*(1.27+.42*f))&&!u&&a>=1.6)continue;let m=n.x+Cd(.29*n.vx,-.65,.65),h=Cd((a-1)/Math.max(1,c),.22,.8),g=Math.sin(n.lean)-Math.sin(e.lean),v=m+.61*g,x=r.space+.23,O=a<2.2||a<7&&n.brake>.2&&Math.abs(s)>.54,k=u?e.passSide:Math.sign(O?s:b-m+.46*s)||1;if(!l&&k*s<x){let r=Jf(e,n,t,v+k*x,h,y),i=Jf(e,n,t,v-k*x,h,y);if(!u&&r<0&&i>r&&(k=-k),r<0&&(u||i<0)&&(e.yieldTime=.32),e.yieldTime){_=0,d=Math.max(d,Cd((c+4.3-a)*.28));continue}}(u||Math.abs(a)<E)&&(w=k,T=n.number,D=l,E=u?-1:Math.abs(a));let A=Cd(r.space+.61*k*g,.9,1.7),j=U(-5.8,-3.65,a)*U(3.5,1.5,a),M=U(6+p*(1.27+.68*f),3+f*p*.64,a)*U(-.2,1.4,a),N=.36*Math.max(0,-k*(e.vx-n.vx)-.32),P=Math.max(0,A+N+.34*M*U(-.6,.4,c)-k*(b-m))*Math.max(j,M);P&&k>0?S=Math.max(S,b+P):P&&(C=Math.min(C,b-P));let F=k*(s+.18*(e.vx-n.vx));if(a>0&&F<A&&c>0){let e=U(A,.48,F)*U(2.9+.77*c,2.05+.22*c,a);_*=1-e,d=Math.max(d,e*U(.45,4,c))}}e.yieldTime&&(_=0,D||(w=0,T=-1)),e.passSide=w,e.passTarget=T,S>C?(_=0,b=(S+C)*.5):b=Cd(b,S,C),e.drive=_,e.stop=d,e.line=Cd((Cd(b,-y,y)-e.x-.14*e.vx)*2.5,-2.6,2.6),e.draft=qf(e,t)}function Xf(e,t,n){let r=e.number!==0;Pf(e,e.drive,e.stop,e.draft,n,r),Ff(e,e.line,n),Vf(e,t,n,r)}function Zf(e){let t=e.player,n=Math.abs(t.lean),r=U(54,72,t.v)*(1-U(.61,.906,n)),i=t.lean-(.327-.079*r)*t.hips,a=(.66*t.shoulders+.34*t.hips)*(1-.399*r),o=U(.996,1.529,tf(t.s)-Math.abs(t.x)),s=U(.016,.147,-e.look*Math.sign(a)),c=a*s*(.53+.47*o),l=Math.abs(t.hips),u=U(.015,.51,l)*(1-U(.49,.92,l))*(1-.656*r),d=(.244+.116*o)*a+.109*c+.118*e.look+.016*e.lift+e.sway+.79*e.buffet,f=1.248-.04*t.tuck+.046*e.following+e.head+.31*Hf(t)-.17*t.flex-.65*t.nod+.102*t.posture-.016*e.lift-.024*t.brace+(.199-.039*o)*a*a+.046*s*Math.abs(a)+.043*u*(1-t.posture)-.068*Math.abs(e.look),p=.081*a*a+.156*s*Math.abs(a)+.055*u*(1-t.posture);return{x:d,y:f,z:-.038-.023*t.tuck+.109*t.posture+.046*Math.abs(e.look)-e.reach+.024*e.lift-.019*t.brace+.023*e.following-.69*t.surge,roll:i,hang:a,forward:p,chin:.089*e.lift-.055*e.following-.38*t.nod-.021*t.posture}}function Qf(e,t){let n=e.player,r=n.s,i=n.v/70,{hang:a,chin:o}=Zf(e),s=0;for(let t of e.rivals){let e=t.s-r;s=Math.max(s,U(-3,-.4,e)*U(17,8,e))}let c=(1-s)*U(.89,.33,Math.abs(n.lean)),l=yf(r+i*31),u=yf(r+i*69)-l,d=Math.atan2(zd(r+i*14+9,n.x)-zd(r+i*14-9,n.x),18),f=c*.185*(Bd(r+i*46,n.x)-d),p=.57*n.pitch+.43*d-.246+o+f+.16*n.dive+.032*Math.abs(e.look)+.143*e.look*a-.043*a*a-.17*n.surge+.017*n.posture,m=-Math.atan2(n.vx,n.v||1)-.37*(l-yf(r))+.179*a-c*(.31*u+.073*a)-.79*e.look-.105*n.gaze,h=-.267*n.lean-(.031+.066*Math.abs(a))*a+.049*e.look;t?(Nf(e,`sway`,-.034*n.rollRate,2.18,.92,t),Nf(e,`sight`,m,1.79,.97,t),Nf(e,`horizon`,p,2.27,.86,t),Nf(e,`tilt`,h,1.74,.93,t)):(e.sight=m,e.horizon=p,e.tilt=h)}function $f(e,t){let n=e.player,r=Math.sign(n.x),{roll:i,x:a,y:o,z:s}=Zf(e),c=r*Math.sin(i),l=Math.cos(i),u=r*n.x,d=u+r*a*l+o*c+.148,f=u+.405*l+.907*c+.54*r*(If(n)+n.vx/Math.max(1,n.v));for(let[e,t,i]of nf(r)){if(n.s+.6<e||n.s-.2>t)continue;if(u+.1>of(n.s,r)||n.s+.52<=t&&f>of(n.s+.52,r)-.103)return!0;let p=of(n.s-s,r);if(d<p-.103||n.s-s+.148<e)continue;let m=ff(n.s-s,i)+.162+mf(n.s,r*p)-mf(n.s,n.x);if(o*l-r*a*c+n.heave+n.air-.15<m)return!0}if(t<=0)return!1;let p=t+Math.max(.1,f-u);for(let[e,t,i]of uf(r))if(n.s+Cf>=e&&n.s-Cf<=t&&p>i)return!0;return!1}function ep(e,t,n=bf){if(e.result)return;let r=e.player,i=r.s,a=r.v,o=e.riders;for(let e of o)e.lastS=e.s;for(let t of e.rivals)Yf(t,o,n);let s=qf(r,o);Pf(r,t.gas,t.brake,s,n);let c=Dd(r.s+.28*r.v),l=c*r.v*r.v,u=Math.sign(c)*U(3.16,12,Math.abs(l))*U(.0014,.004,Math.abs(c));e.pressure=Td(e.pressure,t.steer,10,n),e.effort=Td(e.effort,u,Math.abs(u)>Math.abs(e.effort)?18:3.65,n);let d=e.pressure-e.effort,f=Math.abs(l)-Math.abs(Dd(r.s+.45*r.v)*r.v*r.v),p=U(.02,.52,d*Math.sign(c))*U(.18,1.7,f);Ff(r,Math.min(3,r.v*.064)*d*(1-.62*p),n),Vf(r,e.time,n);for(let t of e.rivals)t.s<2045&&Xf(t,e.time,n);e.time+=n,e.bump=Math.max(0,e.bump-n),np(e);let m=Math.abs(r.x)-tf(r.s);e.offTime=m>0?e.offTime+n*r.verge:0,(m>(r.s<470?.17:.85)||e.offTime>.9||m>-1.57&&$f(e,m))&&(e.result=`Off course`),i>=585.5&&i<810&&t.brake>.12&&(e.brakeAt??=i),i<810&&r.s>=810&&(e.entrySpeed=a+(r.v-a)*(810-i)/(r.s-i)),e.practice&&r.s>=1013&&!e.result&&(e.practiceTime=e.time-n*(r.s-yd)/(r.s-i),e.result=`Bend clear`),r.finish&&!e.result&&tp(e,n),op(e,n)}function tp(e,t){let n=structuredClone(e);for(;n.riders.some(e=>!e.finish);)ap(n,t);e.standings=n.riders.map(e=>({number:e.number,time:e.finish})).sort((e,t)=>e.time-t.time),e.gap=n.rival?n.rival.finish-e.player.finish:0;for(let t of e.riders)t.position=e.standings.findIndex(e=>e.number===t.number)+1;e.result=[`Victory`,`Second place`,`Third place`,`Fourth place`][e.player.position-1]}function np(e){let t=e.riders,n=0;for(let r=0;r<t.length;r++){let i=t[r];for(let a=r+1;a<t.length;a++){let o=1<<t.length*r+a;ip(e,i,t[a],o)&&(n|=o)}}e.contacts=n,e.result||rp(t)}function rp(e){for(let t of e){t.position=1;for(let n of e)(t.finish?n.finish&&n.finish<t.finish:n.s>t.s)&&t.position++}}function ip(e,t,n,r){let i=n.lastS-t.lastS,a=n.s-t.s,o=t.x-n.x,s=Math.abs(a),c=Math.sign(o)||1;if(s<2.05){let l=1.52,u=Cd((1.91-s)/l),d=u*u*(3-2*u),f=c*(Math.sin(n.lean)-Math.sin(t.lean)),p=Math.max(.23,.638+.72*f),m=.174+d*p;if(Math.abs(o)<m){let s=c*(n.vx-t.vx),d=Math.abs(i)>=2.05-1e-6,f=6*u*(1-u)*p/l,h=Math.hypot(1,f),g=Math.sign(a)*(t.v-n.v),_=Math.max(0,d?g:(s+f*g)/h),v=a>Cf&&g>6.5&&_>2.5,y=!(e.contacts&r);if(t===e.player&&!e.result&&(v||!d&&_>5))e.result=`Contact`;else{if(d){let e=a>0?t:n,r=a>0?n:t;e.s=r.s-2.05,e.v=Math.max(0,Math.min(e.v,r.v-.16*_))}else{let e=.5*c*(m-Math.abs(o));t.x+=e,n.x-=e;let r=.64*c*Math.max(s,_/h);if(t.vx+=r,n.vx-=r,y){t.rollRate-=.09*r,n.rollRate+=.09*r;let e=Math.min(1.3,.12+.28*Math.abs(r));t.v=Math.max(0,t.v-e),n.v=Math.max(0,n.v-e)}}return t===e.player&&y&&(e.bump=Math.max(e.bump,.06+.22*Cd(_/5))),!0}}}}function ap(e,t=bf){let n=e.riders;for(let r of n){if(r.lastS=r.s,!r.finish&&!e.practice){Yf(r,n,t);continue}let i=0,a=0,o=0;for(let e of n){if(r===e)continue;let t=r.x-e.x,n=Math.abs(r.s-e.s),s=Math.abs(t+.33*(r.vx-e.vx));r.s>e.s?i=Math.max(i,U(5.9,2.3,n)*U(1.2,.53,s)):a=Math.max(a,U(1.12,.46,s)*U(4.6,2.2,n-.51*(r.v-e.v))),o+=Math.sign(t||1)*U(5,1.6,n)*U(1.55,.74,s)}r.drive=i,r.stop=a,r.draft=0,r.line=o-Math.sign(r.x)*Math.max(0,Math.abs(r.x)-1.9)*1.63}for(let r of n)Xf(r,e.time,t);e.time+=t,e.bump=Math.max(0,e.bump-t),np(e),op(e,t)}function op(e,t){let n=e.player;if(e.side){Qf(e,t);return}let r=e.rival;for(let i of e.rivals){let a=0;for(let t of e.riders){if(t===i)continue;let e=i.s-t.s,n=t.x-i.x,r=U(1.68,.54,e)*U(-2.7,-.74,e)*U(.36,1.15,Math.abs(n));a+=Math.sign(n)*r*U(4.6,1.9,Math.abs(n))}Nf(i,`check`,Cd(a,-1,1)*U(.54,.16,Math.abs(i.lean)),2.44,.839,t),i.s>n.s-1.7&&(r.s<n.s-1.7||Math.abs(i.s-n.s)<Math.abs(r.s-n.s))&&(r=i)}e.focus!==r.number&&(e.attention=0),e.focus=r.number;let i=r.s-n.s,a=n.x-r.x,o=U(6.3,1.35,i)*U(-1.7,-.42,i)*U(.54,1.13,Math.abs(a));e.attention=Cd(e.attention+t*(o-.36)*1.398,0,2.43);let s=.317*Math.tanh(Math.atan2(-a,Math.max(.5,i))/.317),c=U(.48,.046,Math.abs(n.lean)),l=(1-.883*U(1.43,2.41,e.attention))*(.162+.838*c),u=Math.atan2(r.y+r.heave-n.y-n.heave,Math.max(2,i))-n.pitch,d=U(0,.54,r.air)*U(19,5,i)*U(1,4,i)*Cd(u*5.38,0,1);Nf(e,`lift`,d,d>e.lift?1.42:1.15,.975,t);let f=U(5.43,3.4,i)*U(2,3,i)*U(.62,.23,Math.abs(n.lean)),p=U(.241,.843,Math.abs(n.lean))*U(1,2.11,i)*U(9,4,i),m=o*l+(1-o)*f*.127;Nf(e,`look`,s*(m+(.403-m)*p),1.21,1,t),Nf(e,`reach`,Zf(e).forward,1.97,.96,t),Nf(e,`following`,f*n.gas*(1-r.brace),1.95,.962,t);let h=U(13,2,i)*U(1,2,i)*U(1.49,.434,Math.abs(a)),g=Math.sin(.217*n.s+1.61*Math.sin(.084*n.s))+.637*Math.cos(.387*n.s+.76*Math.sin(.158*n.s));Nf(e,`buffet`,(.007+.006*h)*(n.v/72)**2*g,3.39,.762,t),Nf(e,`head`,n.air?0:.0039*n.accel,2.37,.91,t),Qf(e,t)}var sp=`s x v vx lean rollRate pitch air wheelLift heave ripple dive rock hips shoulders brace fold flex nod posture tuck surge gaze frontSpeed rearSpeed frontRoll rearRoll frontStep rearStep frontLoad load scrub gas brake bar gear rpm power cut accel verge vy`.split(` `);function cp(e,t,n=0){return{bike:1,time:n,pose:sp.map(t=>Math.round(e[t]*1e4)/1e4),steer:t}}function lp(e){let t=e?.pose;if(e?.bike!==1||!Array.isArray(t)||t.length!==sp.length||!Number.isFinite(e.steer)||Math.abs(e.steer)>1||!t.every(e=>Number.isFinite(e)&&Math.abs(e)<1e5)||!Number.isFinite(e.time)||e.time<-.51||e.time>61)return;let n={check:0,steer:e.steer,time:e.time};if(sp.forEach((e,r)=>n[e]=t[r]),!(n.s<-32||n.s>1872||Math.abs(n.x)>15||n.v<0||n.v>100||Math.abs(n.vx)>40||Math.abs(n.lean)>1.55||n.gas<0||n.gas>1||n.brake<0||n.brake>1||n.rpm<0||n.rpm>2e4||!Number.isInteger(n.gear)||n.gear<1||n.gear>6)){for(let e of sp)if(![`s`,`frontRoll`,`rearRoll`,`rpm`].includes(e)&&Math.abs(n[e])>150)return;return n}}function up(e,t,n,r){return!!e?.previewDirect?.(cp(t,n,r))}function dp(e,t){if(e.time<0)return;let n=t/1e3,r=Math.min(n,.15,e.accel<0?-e.v/e.accel:1/0);e.s=Math.min(_d,e.s+e.v*n+e.accel*r*(n-r/2)),e.v=Math.max(0,e.v+e.accel*r),e.x+=e.vx*Math.min(n,.22)}function fp(e,t){return t?{...e,...t,number:e.number}:e}function pp(e,t){let n=new e({fields:[...sp.filter(e=>e!==`gear`),`steer`],intervalMs:40,maxDelayMs:120,maxAheadMs:760,correctionMs:90,staleMs:1100,advance:dp}),r=2*Df(-t).player.x,i,a=!1;function o(){a||i===void 0||(n.push({...Af(-t).player,time:0,steer:0},0,i),a=!0)}return{push(e,t){let r=lp(e);return r?r.time<0?!a&&(i=t,!0):(r.time>0&&o(),n.push(r,r.time*1e3,t)?(a=!0,!0):!1):!1},read(e,t,i){return t<0&&i?{...i,x:i.x+r,steer:0}:(o(),n.read(e,t===void 0?void 0:t*1e3))},get received(){return a||i!==void 0},stats:e=>n.stats(e)}}var mp=new nn,hp=new nn,gp=new V,_p=new V,vp=new V,yp=[new V,new V,new V,new V],bp=[new V,new V,new V,new V],xp=[new V,new V,new V,new V,new V,new V,new V,new V],Sp=2,Cp=.1,wp=class extends bs{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=Sp,this._frameExtents.set(2,1);for(let e=0;e<Sp;e++)this._cameras.push(new ks),this._matrices.push(new nn),this._frustums.push(new Mi),this._cascadeData.push(new Zt);for(;this._viewports.length<Sp;)this._viewports.push(new Zt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<Sp;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<Sp;e++){let t=e/Sp,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[Sp]=l,gp.setFromMatrixPosition(e.matrixWorld).negate().normalize(),_p.set(0,1,0),Math.abs(_p.dot(gp))>.99&&_p.set(0,0,1),mp.lookAt(vp.set(0,0,0),gp,_p),hp.copy(mp).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=yp[e].set(n,r,d).applyMatrix4(f),a=bp[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(hp),a.applyMatrix4(hp),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<Sp;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-Cp*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);vp.set(0,0,0);for(let e=0;e<4;e++)xp[e*2].lerpVectors(yp[e],bp[e],d),xp[e*2+1].lerpVectors(yp[e],bp[e],f),vp.add(xp[e*2]).add(xp[e*2+1]);vp.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,xp[e].distanceToSquared(vp)),g=Math.min(g,xp[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;vp.x=Math.round(vp.x/e)*e,vp.y=Math.round(vp.y/t)*t}vp.z=p+m,vp.applyMatrix4(mp);let v=this._cameras[e];v.position.copy(vp),v.quaternion.setFromRotationMatrix(mp),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},Tp=class extends hs{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.shadow=new wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},Ep=class extends ps{constructor(e){super(e),this.type=g}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},s=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Zs.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Zs.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Zs.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Zs.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,_;switch(this.type){case h:_=f.length/4;let e=new Float32Array(_*4);for(let t=0;t<_;t++)a(f,t*4,e,t*4);p=e,m=h;break;case g:_=f.length/4;let t=new Uint16Array(_*4);for(let e=0;e<_;e++)s(f,e*4,t,e*4);p=t,m=g;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:Re,minFilter:o,magFilter:o,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},Dp=new Ft,Op=new V,kp=new Mi;function Ap(e,t){Dp.setFromMatrix4(t).transpose(),Op.setFromMatrixPosition(t);for(let t=0;t<6;t++){let n=e.planes[t],r=kp.planes[t];r.normal.copy(n.normal).applyMatrix3(Dp),r.constant=n.distanceToPoint(Op)}return kp}function jp(e,t,n=!1,r=null){let i=e.geometry,a=i.index?.array,o=i.attributes.position;if(e.isInstancedMesh||i.hasAttribute(`joint`))return t;let s=3*(n?768:256),c=a&&a.length>=s*3&&o.usage===35044;if(n&&!c)return t;!n&&!i.boundingBox&&i.computeBoundingBox();let l=[],u=new V;for(let t=0;c&&t<a.length;t+=s){let r=new ir,i=Math.min(a.length,t+s);for(let e=t;e<i;e++)r.expandByPoint(u.fromBufferAttribute(o,a[e]));n&&r.applyMatrix4(e.matrixWorld),l.push(r.expandByScalar(n?.014:1e-4))}return r&&c&&(r.blocks=l),o=>{if(!t(o))return!1;let u=n?o:Ap(o,e.matrixWorld);if(!n&&!u.intersectsBox(i.boundingBox))return!1;if(!c)return!0;let d=r?.start??0,f=(r?Math.min(r.end,l.length):l.length)-1;for(;d<=f&&!u.intersectsBox(l[d]);)d++;if(d>f)return!1;for(;f>d&&!u.intersectsBox(l[f]);)f--;return i.setDrawRange(d*s,Math.min(a.length,(f+1)*s)-d*s),!0}}function Mp(e){let t=2048,n=t/(2*Math.PI),r=Array.from({length:7},()=>new Float32Array(t)),i=Uint8Array.from({length:3901},(e,t)=>Math.max(0,Math.ceil(Math.log2(t/64)))),a=Uint16Array.from({length:t},(e,r)=>Math.floor(Math.atan(r/t)*n)),o=Float64Array.from({length:t/8},(e,t)=>Math.tan((t+1)/n));function s(e,r){let i=Math.abs(e),s=Math.abs(r);if(i===s||!i||!s)return Math.floor(Math.atan2(e,r)*n);let c=i<s?i/s:s/i,l=a[Math.floor(c*t)];return c>=o[l]&&l++,i>s&&(l=t/4-1-l),r<0&&(l=t/2-1-l),e<0?-1-l:l}function c(e){let t=e.getCenter(new V);return{x:t.x,z:t.z,y:e.max.y+.39,r:Math.hypot(e.max.x-t.x,e.max.z-t.z)+.72}}function l({x:e,z:t,y:i,r:a},o){let s=e-o.x,c=t-o.z,l=Math.sqrt(s*s+c*c),u=l-a;if(u<142)return!1;let d=r[Math.min(6,Math.floor(Math.log2(u/64)))],f=(i-o.y)/(i>o.y?u:l+a),p=Math.atan2(s,c)*n;if(d[Math.floor(p)&2047]<f)return!1;let m=Math.asin(a/l)*n+1;for(let e=Math.floor(p-m);e<=p+m;e++)if(d[e&2047]<f)return!1;return!0}let u=[],d=[0,1,2].map(e=>new Io({side:e,colorWrite:!1}));e.updateMatrixWorld();for(let t of e.children){let e=new ir().setFromObject(t),n=c(e),r=e.expandByScalar(t.geometry.hasAttribute(`joint`)?1.25:.014),i={start:0,end:1/0};t.intersectsFrustum=jp(t,e=>e.intersectsObject(t)&&e.intersectsBox(r),!0,i),t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1;let{geometry:a,material:o}=t,s;!o.isMeshStandardMaterial&&!a.hasAttribute(`gravel`)||t.isInstancedMesh||a.hasAttribute(`joint`)||o.transparent||o.alphaTest||(s=new gi(a,d[o.side]),s.layers.set(4),s.renderOrder=-1,s.matrixAutoUpdate=!1,s.intersectsFrustum=t.intersectsFrustum,t.add(s));let l=[];if(n.r>12&&i.blocks)for(let e=0;e<i.blocks.length;e+=6){let t=i.blocks[e].clone();for(let n=e+1;n<e+6&&n<i.blocks.length;n++)t.union(i.blocks[n]);l.push(c(t))}u.push({obj:t,depth:s,whole:n,runs:l,trim:i})}let f=e.userData.ridges;return e=>{for(let e of r)e.fill(-1/0);for(let n of f){let a=0,o=0,c=0,l=0,u=0,d=0;for(let f=0;f<n.length;f+=3){let p=n[f]-e.x,m=n[f+2]-e.z,h=Math.sqrt(p*p+m*m),g=s(p,m),_=(n[f+1]-e.y-.31)/h;if(f===0){a=o=g,c=u=_,l=d=h;continue}let v=g;if(v-a>t/2&&(v-=t),v-a<-1024&&(v+=t),c=Math.min(_,c),l=Math.max(l,h),a!==v){let e=v>a?1:-1;if(f>3&&l<i.length-1&&l>3&&Math.abs(v-a)<t*.19){let t=r[i[Math.ceil(l)]];for(let n=a+e;n!==v;n+=e){let e=n&2047;t[e]<c&&(t[e]=c)}if(a!==o){let e=a&2047;t[e]<c&&(t[e]=c)}}a=g,c=Math.min(_,u),l=Math.max(h,d)}u=_,d=h}}for(let e=1;e<r.length;e++){let n=r[e],i=r[e-1];for(let e=0;e<t;e++)n[e]<i[e]&&(n[e]=i[e])}for(let{obj:t,depth:n,whole:r,runs:i,trim:a}of u){let o=r.x-e.x,s=r.z-e.z,c=o*o+s*s<(142+r.r)**2;if(n&&(n.visible=c),t.visible=c||!l(r,e),a.start=0,a.end=1/0,!t.visible||c||i.length<2)continue;let u=0,d=i.length-1;for(;u<=d&&l(i[u],e);)u++;if(u>d)t.visible=!1;else{for(;d>u&&l(i[d],e);)d--;a.start=6*u,a.end=6*(d+1)}}}}var G=Math.PI*2,Np=e=>new V(...e),K=e=>new Bn(e);function Pp(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`,r),e,t);let a=new Ui(i);return a.colorSpace=Le,a.anisotropy=8,a}function Fp(e){let t=new Map;function n(e){if(e.usage!==35044||e.isInterleavedBufferAttribute)return e;let n=e.array,r=[n.constructor.name,e.itemSize,e.normalized,n.length,n[0],n[n.length>>1],n[n.length-1]].join(`/`),i=t.get(r);if(!i)return t.set(r,e),e;if(i===e||i.constructor!==e.constructor||i.gpuType!==e.gpuType)return e;let a=new Uint8Array(n.buffer,n.byteOffset,n.byteLength),o=new Uint8Array(i.array.buffer,i.array.byteOffset,n.byteLength);for(let t=0;t<a.length;t++)if(a[t]!==o[t])return e;return i}e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry;t.index&&t.setIndex(n(t.index));for(let e in t.attributes)t.setAttribute(e,n(t.attributes[e]))})}function Ip(e,t,n,r,i){let a=new Br;a.setIndex(r);let o=(e,t,n)=>a.setAttribute(e,new Er(n,t));return o(`position`,3,n),t.length&&o(`uv`,2,t),e.length&&o(`color`,3,e),i?.length?o(`normal`,3,i):a.computeVertexNormals(),a}var Lp=class{constructor(){this.vertices=[],this.colors=[],this.uv=[],this.index=[]}vertex(e,t,n,r){this.vertices.push(...e),t.isColor?this.colors.push(t.r,t.g,t.b):this.colors.push(...t),this.uv.push(n,r)}quad(e,t,n,r,i,a=1,o=1,s=0,c=0,l=i){let u=this.vertices.length/3;this.vertex(e,l,s,c),this.vertex(t,l,s+a,c),this.vertex(n,i,s+a,c+o),this.vertex(r,i,s,c+o),this.index.push(u,u+1,u+2,u,u+2,u+3)}box(e,t,n,r,i,a,o=a){let[s,c,l]=e,u=Math.cos(i),d=Math.sin(i),f=[];for(let e=0;e<8;e++){let i=e&1?t*.5:-t*.5,a=e&2?r*.5:-r*.5;f.push([s+u*i-d*a,c+(e&4?n:0),l+d*i+u*a])}for(let[e,i]of[[0,2],[2,3],[3,1],[1,0]])this.quad(f[e],f[i],f[i+4],f[e+4],a,(e^i)===1?t:r,n,0,0,o);this.quad(f[6],f[7],f[5],f[4],a,t,r),this.quad(f[0],f[1],f[3],f[2],o,t,r)}line(e,t,n,r,i=n,a=6){let o=Np(t).sub(Np(e)).normalize(),s=new V().crossVectors(o,Math.abs(o.y)>.99?new V(0,0,1):new V(0,1,0)).normalize(),c=new V().crossVectors(o,s),l,u;for(let o=0;o<=a;o++){let d=o*G/a,f=s.clone().multiplyScalar(Math.cos(d)).addScaledVector(c,Math.sin(d)),p=Np(e).addScaledVector(f,n).toArray(),m=Np(t).addScaledVector(f,i).toArray();o&&this.quad(l,p,m,u,r,1/a,Np(e).distanceTo(Np(t)),(o-1)/a),l=p,u=m}}add(e,t,n=!0,r=!0){if(!this.index.length)return;let i=new gi(Ip(this.colors,this.uv,this.vertices,this.index,this.normals),t);return i.castShadow=n,i.receiveShadow=r,e.add(i),i}};function Rp(e,t,n){let r=new Lp;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){if(n(r,a/e,i/t,a,i),a===e||i===t)continue;let o=i*(e+1)+a;r.index.push(o,o+1,o+e+2,o,o+e+2,o+e+1)}return Ip(r.colors,r.uv,r.vertices,r.index)}var zp=new V;function Bp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;zp.copy(t),zp[r]=0,zp.normalize();let l=.5*o/(o+s),u=1-zp.angleTo(e)/c;return Math.sign(zp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Vp=class e extends qi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Bp(m,c,`z`,`y`,i,n),f[a+1]=1-Bp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Bp(m,c,`z`,`y`,i,n),f[a+1]=1-Bp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Bp(m,c,`x`,`z`,i,e),f[a+1]=Bp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Bp(m,c,`x`,`z`,i,e),f[a+1]=1-Bp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Bp(m,c,`x`,`y`,i,e),f[a+1]=1-Bp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Bp(m,c,`x`,`y`,i,e),f[a+1]=1-Bp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Hp(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Br;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Up(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Up(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Up(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Wp=new Float64Array(1),Gp=new Int32Array(Wp.buffer);function Kp(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)Wp[0]=u[e+t],n^=Gp[0]^Gp[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,qp(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>qp(e,y,b));return x.setIndex(v>65535?new Tr(_.buffer,1):new wr(_,1)),x}function qp(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function Jp(e){let t=[];e.traverse(e=>{e.layers.enable(3),e.isGroup&&t.push(e),e.castShadow&&e.layers.enable(5),e.isMesh&&(e.intersectsFrustum=jp(e,t=>t.intersectsObject(e)))});for(let e of t){let t=new Map;for(let n of e.children){if(!n.isMesh||!n.castShadow||n.geometry.attributes.position.usage!==35044)continue;let e=n.material.shadowSide??[1,0,2][n.material.side];t.has(e)||t.set(e,[]),t.get(e).push(n)}for(let[n,r]of t){if(r.length<2)continue;let t=new gi(Hp(r.map(e=>{let t=new Br,n=e.geometry;return t.setAttribute(`position`,n.attributes.position.clone().applyMatrix4(e.matrix)),t.setIndex(n.index??Array.from({length:n.attributes.position.count},(e,t)=>t)),e.castShadow=!1,e.layers.disable(5),t})),new Io({shadowSide:n}));t.castShadow=!0,t.layers.set(5),e.add(t)}}}var Yp=new nn,Xp=Array.from({length:3},(e,t)=>({riderLight:{value:new nn},riderTravel:{value:new V},riderTile:{value:new B(t===1?.25:.75,t===0?.25:.75)},overTank:{value:new V},bodywork:{value:null}})),Zp=new Wi(4096,4096,h);Zp.compareFunction=515,Zp.minFilter=Zp.magFilter=o;var Qp=new $t(4096,4096,{depthTexture:Zp,format:D}),$p=new ks(-1,1,1,-1,.1,5),em=2.45,tm=1.357;$p.layers.set(5);var nm=new Io({side:2,colorWrite:!1}),rm=new V,im={value:new V};function am(e,t,n,r,i,a,o){im.value.set(0,0,-a.player.v*o).applyQuaternion(n.quaternion);let s=(n,r,a,o,s,c,l)=>{rm.set(a,o,s).applyQuaternion(n.quaternion).add(n.position),$p.position.copy(rm).addScaledVector(i,em),$p.zoom=1/c,$p.lookAt(rm),$p.updateProjectionMatrix(),$p.updateMatrixWorld(),r.multiplyMatrices($p.projectionMatrix,$p.matrixWorldInverse),Qp.viewport.set(l%2*2048,(l>>1)*2048,2048,2048),e.setRenderTarget(Qp),e.render(t,$p)};t.overrideMaterial=nm,e.autoClear=!1,e.setRenderTarget(Qp),e.clear(!1,!0,!1),s(n,Yp,0,.961,-.361,.724,0);for(let[e,t]of r.entries()){let{riderLight:n,riderTravel:r}=Xp[e];r.value.set(0,0,-a.rivals[e].v*o).applyQuaternion(t.quaternion),t.visible?s(t,n.value,0,.683,0,tm,e+1):n.value.makeScale(0,0,0).setPosition(10,0,0)}e.autoClear=!0,t.overrideMaterial=null}var om={motorDepth:{value:Zp},lights:{value:Xp.map(e=>e.riderLight.value)},tiles:{value:Xp.map(e=>e.riderTile.value)}},sm=new B($p.far-$p.near,$p.near-em).multiplyScalar(.00465/(2*tm));function cm(e){let t=e?7:4;return(e?``:`float roadSun=1.;
`)+nc.shadowmap_pars_fragment.replace(/float cascadeShadow = getShadow\([\s\S]*?\);/,`
    mat4 projection=sunShadowMatrix[cascadeOffset+i];
    mat3 axes=transpose(mat3(projection));
    vec3 scale=vec3(length(axes[0]),length(axes[1]),length(axes[2]));
    vec3 q=(projection*shadowWorldPosition).xyz;
    q.z+=sunLightShadow.shadowBias;
    // Sample the passing scenery over one exposure. The small moving
    // parts cast sharp shadows on one another in a separate atlas.
    vec3 motion=vec3(0.);
    ${e?`
      vec3 travel=max(localLight.x,localLight.y)<.5?handTravel:riderTravel;
      motion=mat3(projection)*travel;
      q.z-=scale.z*(.024+length(travel)*.87);
    `:``}
    vec3 split=vec3(0.,0.,5.*scale.z);
    vec2 texel=sunLightShadow.shadowRadius/sunLightShadow.shadowMapSize;
    float angle=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
    float closeCover=0.,highLight=0.;
    for(int j=0;j<${t};j++){
      vec2 offset=vogelDiskSample(j,${t},angle)*max(texel,.006*scale.xy);
      vec3 tap=q+vec3(offset,0.)+motion*((float(j)+.5)/${t}.-.5);
      closeCover+=texture(shadowMap,tap-split)-texture(shadowMap,tap);
    }
    for(int j=0;j<13;j++){
      vec2 offset=vogelDiskSample(j,13,angle)*max(texel,.05*scale.xy);
      highLight+=texture(shadowMap,q-split+vec3(offset,0.)+motion*((float(j)-6.)/13.));
    }
    highLight/=13.;
    ${e?``:`
      // Keep the light above the bikes for the road's motion blur.
      // Match the cascade fade used for the combined shadow below.
      float openSun=mix(1.,highLight,sunLightShadow.shadowIntensity);
      roadSun=mix(openSun,roadSun,smoothstep(cascade.z,cascade.y,viewDepth));
    `}
    float cascadeShadow=mix(1.,(1.-closeCover/${t}.)*highLight,sunLightShadow.shadowIntensity);
  `)}function lm(e,t=Xp[0]){let{riderLight:n,riderTravel:r,riderTile:i}=t;Object.assign(e.uniforms,{motorDepth:om.motorDepth,riderLight:n,riderTravel:r,riderTile:i,handTravel:im,stemLight:{value:Yp}}),e.vertexShader=`uniform mat4 riderLight,stemLight; uniform vec2 riderTile; varying vec3 localLight;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      vec3 n=normalize(transformedNormal*mat3(viewMatrix));
      vec3 p=(modelMatrix*vec4(transformed,1.)).xyz;
      vec3 front=(stemLight*vec4(p+.00132*n,1.)).xyz;
      bool mount=max(max(abs(front.x),abs(front.y)),abs(front.z)*2.87)<.997;
      vec3 q=mount?front:(riderLight*vec4(p+.00235*n,1.)).xyz;
      localLight=q*vec3(.25,.25,.5)+vec3(mount?vec2(.25):riderTile,.499897);
    `),e.fragmentShader=`uniform highp sampler2DShadow motorDepth;
    uniform vec3 handTravel,riderTravel;
    varying vec3 localLight;
    float closeShadow(){
      vec2 t=vec2(.82/4096.);
      vec3 a=vec3(t.x,t.y*.334,0.);
      vec3 b=vec3(t.x*.334,-t.y,0.);
      return .247*(texture(motorDepth,localLight-a)+texture(motorDepth,localLight+a)+
        texture(motorDepth,localLight-b)+texture(motorDepth,localLight+b))+.012;
    }
    `+e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,cm(!0)).replace(`#include <lights_fragment_begin>`,nc.lights_fragment_begin.replace(`getSunLightInfo( sunLight, directLight );`,`getSunLightInfo( sunLight, directLight );
 directLight.color *= closeShadow();`))}var um=new nn,dm=new Wi(6144,3072,m);dm.compareFunction=515,dm.minFilter=dm.magFilter=o;function fm(e,t,n,r){let i=new $t(dm.image.width,dm.image.height,{depthTexture:dm,format:D}),a=new ks;a.layers.set(6),a.position.copy(r).multiplyScalar(3100),a.lookAt(0,0,0),a.updateMatrixWorld();let o=new ir;for(let e of n.children)e.material.transparent||e.material.isShaderMaterial||e.material.alphaTest>0||(e.layers.enable(6),o.union(new ir().setFromObject(e).applyMatrix4(a.matrixWorldInverse)));a.left=o.min.x-3,a.right=o.max.x+3,a.bottom=o.min.y-3,a.top=o.max.y+3,a.near=-o.max.z-1,a.far=-o.min.z+1,a.updateProjectionMatrix(),um.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),t.overrideMaterial=nm,e.shadowMap.autoUpdate=!1,e.setRenderTarget(i),e.render(t,a),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,t.overrideMaterial=null}var pm={reliefDepth:{value:dm},terrainMatrix:{value:um}};function mm(e){Object.assign(e.uniforms,pm),e.vertexShader=`uniform mat4 terrainMatrix; varying vec3 hillside;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      vec3 worldN=normalize(transformedNormal*mat3(viewMatrix));
      vec3 p=(modelMatrix*vec4(transformed,1.)).xyz;
      hillside=.5+.5*(terrainMatrix*vec4(p+.274*worldN,1.)).xyz;
    `),e.fragmentShader=`uniform highp sampler2DShadow reliefDepth;
    varying vec3 hillside;
    float otherSide(){
      vec3 c=hillside-vec3(0.,0.,.000126);
      vec2 t=vec2(.62)/vec2(textureSize(reliefDepth,0));
      vec3 a=vec3(t.x,t.y*.35,0.);
      vec3 b=vec3(t.x*.35,-t.y,0.);
      return .083+.22925*(texture(reliefDepth,c+a)+texture(reliefDepth,c-a)
        +texture(reliefDepth,c+b)+texture(reliefDepth,c-b));
    }
    `+e.fragmentShader.replace(`#include <lights_fragment_begin>`,nc.lights_fragment_begin.replace(`getSunLightInfo( sunLight, directLight );`,`getSunLightInfo( sunLight, directLight );
 directLight.color *= mix(1.,otherSide(),smoothstep(31.,67.,length(vViewPosition)));`))}var hm=(e,t=[0,0,0])=>{let n=new Nn;return e.add(n),n.position.set(...t),n},gm=new V(1.39,1,.61).normalize(),_m=3.054,vm=`
  vec2 skyUv(vec3 d){
    // A single turn of the panorama. Open out the cumulus ahead while
    // keeping the bright part of the source over the sun behind us.
    float halfAngle=.5*(atan(d.x,-d.z)-(${(Math.atan2(gm.x,-gm.z)-2*Math.atan(Math.tan(Math.PI*(1.0412-.59497))/_m)).toFixed(5)}));
    float longitude=-2.*atan(${_m}*sin(halfAngle),cos(halfAngle));
    float altitude=asin(clamp(d.y,0.,1.));
    // Triple the angle in Mercator space so the sky opens up
    // vertically as well as horizontally without stretching the clouds.
    float t=tan(min(altitude,1.57));
    float scaled=atan(t*(3.+4.*t*t))+.028*sin(altitude*8.12)*exp(-altitude*2.8);
    return vec2(longitude*.159155+.0412,(scaled+.046*cos(altitude))*.31831+.5);
  }`,ym=1/408,bm={value:new V},xm=5.96/gm.y,Sm={value:null},Cm={value:null},wm={value:null},Tm={value:new V},Em={value:new V},Dm=`
uniform vec3 shutterPath;
vec3 exterior(vec3 ray,float lod){
  // A curved surface can reflect many texels into a single pixel even
  // on polished paint. Combine that footprint with the material lobe.
  float scale=.5*float(textureSize(surroundings,0).x);
  vec3 dx=dFdx(ray)*scale,dy=dFdy(ray)*scale;
  lod=.5*log2(exp2(2.*lod)+max(dot(dx,dx),dot(dy,dy)));
  vec4 centre=textureLod(surroundings,ray,lod);
  // Alpha stores 1 + inverse range. Include the edges of passing objects
  // on the sky side of the silhouette so both sides fade together.
  float around=textureLod(surroundings,ray,max(lod,3.5)).a;
  float invRange=max(0.,mix(centre.a,around,.58)-1.);
  vec3 arc=(shutterPath-ray*dot(ray,shutterPath))*invRange*${Math.max(1,1/(120*ym)).toFixed(4)};
  float extent=scale*length(arc)*exp2(-lod);
  if(extent<.5)return centre.rgb;
  // Combine the width of one third of the streak with the surface
  // roughness. Three overlapping footprints span the full exposure.
  float level=lod+.5*log2(1.+extent*extent/9.);
  vec3 streak=textureLod(surroundings,ray-arc/3.,level).rgb
             +textureLod(surroundings,ray,level).rgb
             +textureLod(surroundings,ray+arc/3.,level).rgb;
  return mix(centre.rgb,streak/3.,.88*smoothstep(.5,1.6,extent));
}
`,Om=`
vec3 nearby(highp samplerCube photo,vec3 rel,vec3 dir,vec3 fallback,float lod,float guess){
  float d=dot(dir,rel);
  vec3 v=rel+dir*max(.047,guess-d*.86);
  vec4 sample1=textureLod(photo,v,max(.74,lod*.71));
  float z=-sample1.a;
  float q=z*z-dot(rel,rel)+d*d;
  float travel=sqrt(max(.0001,q))-d;
  if(z<=0.||travel<=.009||q<=0.)return fallback;
  vec4 hit=textureLod(photo,rel+dir*travel,lod);
  // Fade tangential intersections and the boundary of the local
  // capture instead of switching from bodywork to open sky in one pixel.
  float valid=smoothstep(0.,.007,q)*smoothstep(0.,.065,-hit.a)
    *(1.-smoothstep(.02,.147,abs(z+hit.a)))*smoothstep(.009,.072,travel);
  return mix(fallback,hit.rgb,valid*.947);
}
`,km=new WeakSet;function q(e,t=.4,n=.06,r={}){let i=new(r.clearcoat||r.specularIntensity!==void 0?Po:No)({color:e,roughness:t,metalness:n,...r});return Object.keys(r).length||km.add(i),r.transparent||(i.onBeforeCompile=e=>{lm(e,i.userData.lighting),Object.assign(e.uniforms,{surroundings:Sm,controls:Cm,bodywork:wm,overStem:Em,overTank:Tm,shutterPath:bm},i.userData.lighting),e.vertexShader=`attribute float skyAccess; centroid varying float visibility;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 visibility=skyAccess;`),e.fragmentShader=`uniform highp samplerCube surroundings,controls,bodywork;
      uniform vec3 overStem,overTank;
      centroid varying float visibility;
      ${Dm}
      ${Om}
      `+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,nc.envmap_physical_pars_fragment.replace(`return envMapColor.rgb * envMapIntensity;`,`float lod=clamp(log2(1.+88.*roughness*roughness),0.,8.);
         vec3 r=exterior(reflectVec,lod);
         vec3 point=cameraPosition-transformDirectionByInverseViewMatrix(normalize(vViewPosition),viewMatrix)*length(vViewPosition);
         vec3 rel=point-overStem;
         vec3 dist=point-overTank;
         // Use the depth of the instrument or garment seen by the probe.
         // Exit rays that miss a nearby part keep the unshifted sky.
         float d=length(rel);
         if(d<.79) r=mix(r,nearby(controls,rel,reflectVec,r,lod,.44),1.-smoothstep(.48,.79,d));
         float e=length(dist);
         if(e<1.3) r=mix(r,nearby(bodywork,dist,reflectVec,r,lod,.51),1.-smoothstep(.57,1.3,e));
         // Preserve the sky reflected in polished metal without clipping
         // it to the same value as a glint of direct sunlight.
         float contrast=.406+.619*smoothstep(.143,.972,max(r.b,r.r));
         return mix(r*(1.30-.52*smoothstep(.183,.427,roughness))*contrast,envMapColor.rgb*envMapIntensity,smoothstep(.445,.81,roughness));`)).replace(`#include <lights_fragment_maps>`,`
        radiance=vec3(0.);
        clearcoatRadiance=vec3(0.);
        #include <lights_fragment_maps>
      `).replace(`#include <lights_physical_fragment>`,nc.lights_physical_fragment.replace(`material.roughness += geometryRoughness;`,`material.roughness = length(vec2(material.roughness,geometryRoughness*.52));`)).replace(`#include <aomap_fragment>`,`
        // Local diffuse bounce from the roadside and tarmac. Use
        // broad lobes of the helmet probe to retain the sky direction
        // and the colour of the ground through passing shadows.
        vec3 nw=normal*mat3(viewMatrix);
        vec3 side=normalize(cross(nw,abs(nw.y)<.9?vec3(0.,1.,0.):vec3(0.,0.,1.)));
        vec3 tangent=cross(side,nw);
        vec3 bounce=.25*(textureLod(surroundings,nw+.81*side,6.77).rgb+
          textureLod(surroundings,nw-.81*side,6.77).rgb+
          textureLod(surroundings,nw+.81*tangent,6.77).rgb+
          textureLod(surroundings,nw-.81*tangent,6.77).rgb);
        // The underside sees a large solid angle of sunlit aggregate.
        // Use the low-frequency road reflection to fill it as the rider
        // rises out of the shadow of the bike and returns to the road.
        float down=1.-smoothstep(-.72,.36,nw.y);
        vec3 ground=textureLod(surroundings,vec3(.28*nw.x,-1.,.28*nw.z),6.5).rgb;
        vec3 roadBounce=min(bounce,vec3(.75))*vec3(.517,.535,.57)+min(ground,vec3(.415))*(.239+.916*down);
        reflectedLight.indirectDiffuse+=roadBounce*diffuseColor.rgb*(1.-metalnessFactor);
        float access=.139+.861*pow(saturate(visibility),1.317);
        reflectedLight.indirectDiffuse *= access;
        // Tight specular lobes are already occluded along the reflected
        // ray by the two local probes. Only broad lobes see the full
        // hemisphere sampled by the diffuse visibility bake.
        float broad=smoothstep(.089,.476,material.roughness);
        reflectedLight.indirectSpecular *= mix(sqrt(access),access,broad);
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= mix(1.,access,.246+.754*smoothstep(.089,.476,material.clearcoatRoughness));
        #endif
      `).replace(`#include <opaque_fragment>`,`
        #include <opaque_fragment>
        // Only the local reflection probes need distance in alpha.
        // The main camera keeps the actual coverage of each part.
        #ifdef OPAQUE
          if(overTank.x>9000.)gl_FragColor.a=-length(vViewPosition);
        #endif
      `)}),i}function Am(e,t,n,r=[0,0,0]){let i=new gi(t,n);return i.position.set(...r),i.receiveShadow=!0,i.castShadow=!n.transparent,e.add(i),i}function jm(e,t,n,r,i=.003){return Am(e,Kp(new Vp(...r,2,i),1e-8),t,n)}function Mm(e,t,n,r){let i=Am(e,new bo(1,36,24),t,n);return i.scale.set(...r),i}function J(e,t,n,r,i,a=i,o=24,s=!1){let c=Np(n),l=Np(r),u=l.clone().sub(c),d=Am(e,new Ji(a,i,u.length(),o,1,s),t,c.lerp(l,.5).toArray());return d.quaternion.setFromUnitVectors(new V(0,1,0),u.normalize()),d}function Y(e,t,n,r,i=8,a=!1){return Am(e,new So(new aa(n.map(Np),a),Math.max(n.length*4,18),r,i,a),t)}function Nm(e,t,n,r,i,a=`x`){let o=Am(e,new xo(r,i,10,64),t,n);return a===`x`&&(o.rotation.y=Math.PI*.5),a===`y`&&(o.rotation.x=Math.PI*.5),o}function Pm(e,t,n,r=1,i=`z`,a=40,o=4){let s=[0,1,2,3,4].map(e=>new Sa(n.map((t,n)=>new B(n,t[e])))),c=e=>Math.sign(e)*Math.abs(e)**r,l=Rp(a,(n.length-1)*o,(e,t,n)=>{let[r,a,o,l,u]=s.map(e=>e.getPoint(n).y),d=(t-.5)*G,f=l*c(Math.sin(d)),p=u*c(Math.cos(d)),m=i===`y`?[r+f,a,o+p]:[r+f,a+p,o];e.vertex(m,[1,1,1],t,n)});if(i===`y`&&n[0][1]>n.at(-1)[1]||i===`z`&&n[0][2]<n.at(-1)[2]){let e=l.index.array;for(let t=0;t<e.length;t+=3)[e[t],e[t+2]]=[e[t+2],e[t]];l.computeVertexNormals()}let u=l.attributes.normal,d=new V,f=new V;for(let e=0;e<u.count;e+=a+1)d.fromBufferAttribute(u,e).add(f.fromBufferAttribute(u,e+a)).normalize(),u.setXYZ(e,d.x,d.y,d.z),u.setXYZ(e+a,d.x,d.y,d.z);return Am(e,l,t)}function Fm(){let e=q(0xffffff,1,1,{vertexColors:!0}),t=e.onBeforeCompile;return e.onBeforeCompile=e=>{t(e),e.vertexShader=`attribute vec2 surface; flat varying vec2 finishRG;
`+e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
finishRG=surface;`),e.fragmentShader=`flat varying vec2 finishRG;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=finishRG.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=finishRG.y;`)},e}var Im=Fm();function Lm(e,t){let n=Fm();e.traverse(e=>{if(!e.isMesh)return;e.material===Im&&(e.material=n);let r=e.material;r.uniforms?.tankProbe?(r.uniforms.tankProbe=t.bodywork,r.uniforms.overTank=t.overTank):r.transparent||(r.userData.lighting=t)})}function Rm(e,t){let n=e.attributes.position.count,r=new Cr(new Float32Array(n*3),3),i=new Cr(new Float32Array(n*2),2);for(let e=0;e<n;e++)r.setXYZ(e,t.color.r,t.color.g,t.color.b),i.setXY(e,t.roughness,t.metalness);e.setAttribute(`color`,r),e.setAttribute(`surface`,i)}function zm(e){let t=new Map;for(let n of e.children)if(n.isMesh&&!n.material.transparent){let e=km.has(n.material)?Im:n.material;t.has(e)||t.set(e,[]),t.get(e).push(n)}for(let[n,r]of t){if(r.length<2)continue;let t=Hp(r.map(e=>{e.updateMatrix();let t=e.geometry;return t.index||t.setIndex(Array.from({length:t.attributes.position.count},(e,t)=>t)),n===Im?e.material!==Im&&Rm(t,e.material):t.deleteAttribute(`color`),t.applyMatrix4(e.matrix)}));if(t){for(let t of r)e.remove(t),t.geometry.dispose();Am(e,t,n)}}}function Bm(e){let t=e.leatherN;t.repeat.set(1.95,1.38);let n={normalMap:t,normalScale:new B(.68,.68)};return{black:q(1315861,.283,.24),rubber:q(1184020,.67,.03),alloy:q(0xaaa9a6,.143,.938),chrome:q(0xd7d6d1,.114,.916),steel:q(3487032,.215,.79),gun:q(1513241,.207,.57),ti:q(9602423,.32,.81),gold:q(0xfdd172,.108,.938),blue:q(14284,.113,.241,{clearcoat:.899,clearcoatRoughness:.041}),red:q(9568274,.18,.359,{clearcoat:1,clearcoatRoughness:.105}),white:q(0xf9eedc,.39,.02,n),suede:q(1381655,.48,.02,n),hide:q(9439504,.43,.035,n),visor:q(790291,.088,.15,{clearcoat:.57,clearcoatRoughness:.072}),yellow:q(0x9cb802,.161,.086,{clearcoat:1,clearcoatRoughness:.09}),glass:q(0xa2b9d5,.15,.46,{transparent:!0,depthWrite:!1,opacity:.18,side:2})}}var Vm=1280,Hm={value:new Zt(1/Vm,-.5/Vm,.2,.05)},Um={value:new B(gm.x,gm.z).divideScalar(gm.y)},Wm={value:null},Gm={value:!1},Km={lightField:Wm,toMap:Hm,sunSlope:Um},qm=`
  uniform highp sampler2D lightField;
  uniform vec4 toMap;
  uniform vec2 sunSlope;
  float sunshine(vec3 p){
    vec2 uv=(p.xz-sunSlope*p.y)*toMap.xy+toMap.zw;
    vec2 edge=min(uv,1.-uv);
    float cover=textureLod(lightField,uv,4.).g;
    return 1.-.816*cover*smoothstep(0.,.05,min(edge.x,edge.y));
  }
`;function Jm(e,t,n){let r=new $t(2048,4096,{format:k,type:g,generateMipmaps:!0,minFilter:c}),i=new ks(-640,Vm/2,Vm,-1280,1,512);i.up.set(0,0,-1);let a=Hm.value;i.position.set((.5-a.z)/a.x,256,(.5-a.w)/a.y),i.lookAt(i.position.x,0,i.position.z);let o=new Un,s=new Map;t.updateMatrixWorld();for(let e of t.children){if(e.material.transparent||e.material.isShaderMaterial)continue;let t=e.material.alphaTest>0?e.material.map:null;s.has(t)||s.set(t,new jo({side:2,uniforms:{sky:{value:n},sunSlope:Um,leaves:{value:t}},vertexShader:`varying vec3 p;varying vec2 st;
        void main(){
          p=(modelMatrix*vec4(position,1.)).xyz;
          st=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,fragmentShader:`uniform sampler2D leaves,sky;
        uniform vec2 sunSlope;
        varying vec3 p;
        varying vec2 st;
        ${vm}
        void main(){
          ${t?`if(textureLod(leaves,st,2.).a<.36)discard;`:``}
          // A low bank of broken cumulus. Neutral areas of the HDR sky
          // intercept more of the solar disc than the clear blue gaps.
          vec2 at=p.xz-vec2(600.,-500.)+490.*sunSlope;
          vec3 ray=normalize(vec3(at.x,490.,at.y));
          vec3 cloud=texture2D(sky,skyUv(ray)).rgb;
          float density=smoothstep(.48,.89,cloud.r/max(.001,cloud.b));
          gl_FragColor=vec4(p.y,density,0.,1.);
        }`}));let r=new gi(e.geometry,s.get(t));r.matrixAutoUpdate=!1,r.matrix.copy(e.matrixWorld),o.add(r)}let l=new gi(new go(Vm,Vm*2),s.get(null));l.rotation.x=-Math.PI/2,l.position.copy(i.position).setY(-128),o.add(l),e.setRenderTarget(r),e.render(o,i),e.setRenderTarget(null),l.geometry.dispose();for(let e of s.values())e.dispose();Wm.value=r.texture}var Ym=`
  // A wall with elevation angle a blocks sin²(a) of diffuse skylight
  // above horizontal ground in that direction. Look past the kerb for
  // tall roofs and canopies, and weight the side facing the surface.
  vec2 shelter(vec3 p,vec3 n){
    vec2 uv=p.xz*toMap.xy+toMap.zw;
    if(any(greaterThan(abs(uv-.5),vec2(.49))))return vec2(0.);
    vec2 d=vec2(1.,0.);
    vec2 sum=vec2(0.);
    for(int i=0;i<8;i++){
      vec2 stepUV=d*toMap.xy;
      float nearH=textureLod(lightField,uv+stepUV*1.8,1.).r;
      float farH=textureLod(lightField,uv+stepUV*5.6,2.25).r;
      float h=max(0.,max((nearH-p.y-.22)/1.8,(farH-p.y-.56)/5.6));
      float weight=max(0.,dot(n.xz,d)*1.72+n.y);
      // A sun-facing bank or frontage returns some of the blocked
      // sky energy to the opposite wall and the riders below it.
      float lit=clamp(-dot(d,sunSlope),0.,1.);
      float horizon=h*h/(1.+h*h);
      sum+=weight*horizon*vec2(1.,lit);
      d=mat2(.707107,.707107,-.707107,.707107)*d;
    }
    return min(vec2(1.),sum*.125);
  }
`,Xm=nc.shadowmap_pars_fragment.replace(`vSunShadowWorldNormal * sunLightShadow.shadowNormalBias`,`vSunShadowWorldNormal * (gl_FrontFacing?1.:-1.) * sunLightShadow.shadowNormalBias`).replace(`sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition`,`projection * receiver`).replace(`float cascadeShadow = getShadow(`,`
    mat4 projection=sunShadowMatrix[cascadeOffset+i];
    vec3 n=vSunShadowWorldNormal*(gl_FrontFacing?1.:-1.);
    vec3 axis=transpose(mat3(projection))[0];
    float slope=length((mat3(projection)*n).xy)/max(1e-8,dot(axis,axis));
    vec4 receiver=shadowWorldPosition+vec4(n*(slope/sunLightShadow.shadowMapSize.x),0.);
    float cascadeShadow = getShadow(`);function Zm(e,t,n,r){Jm(e,n,r);let i=new Set;t.traverse(({material:e})=>{if(!(e?.isMeshStandardMaterial||e?.isMeshLambertMaterial)||i.has(e))return;i.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`-daylight`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,Km,{probeRange:Gm}),e.fragmentShader=`uniform bool probeRange;
`+qm+Ym+e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,Xm).replace(`#include <clipping_planes_fragment>`,`
          #include <clipping_planes_fragment>
          vec3 surfacePos=cameraPosition-vViewPosition*mat3(viewMatrix);
          float sunThrough=sunshine(surfacePos);
        `).replace(`#include <lights_fragment_begin>`,nc.lights_fragment_begin).replace(`getSunLightInfo( sunLight, directLight );`,`sunLight.color*=sunThrough;
 getSunLightInfo( sunLight, directLight );`).replace(`#include <lights_fragment_end>`,`
          #include <lights_fragment_end>
          vec2 exposure=shelter(surfacePos,nonPerturbedNormal*mat3(viewMatrix));
          float cover=exposure.x;
          vec3 openSky=1.-cover*vec3(.837,.812,.752);
          vec3 reflectedSun=vec3(.91,.658,.391)*(exposure.y*sunThrough);
          reflectedLight.indirectDiffuse*=openSky+reflectedSun;
          reflectedLight.indirectSpecular*=1.-cover*.71;
        `).replace(`#include <fog_fragment>`,`
          #ifdef USE_FOG
            float path=max(0.,length(vViewPosition)-4.);
            // The marine layer lies below the upland road. Distant cliff
            // bases soften more than ridges viewed through clear air.
            float marine=exp(-.037*max(0.,surfacePos.y))*smoothstep(78.,586.,path);
            float opticalDepth=fogDensity*path+.213*marine;
            vec3 air=mix(vec3(.222,.336,.526),fogColor,smoothstep(108.,826.,path));
            vec3 transmission=exp(-opticalDepth*vec3(.87,1.,1.26));
            gl_FragColor.rgb=mix(air,gl_FragColor.rgb,transmission);
          #endif
          if(probeRange) gl_FragColor.a=1.+1./max(.25,length(vViewPosition));
        `)}})}function Qm(e,t){let n=2*e-1,r=Math.abs(n),i=.868+.114*r*r-.013*Math.sin(3.14*r)**2-.017*Math.exp(-(((r-.31)/.084)**2)),a=-.689+.182*r**1.92+.07*(r*r-r**5),o=1.074-.091*n*n,s=.126*(t-t**5)*(.54+2.11*r**8)*(1-r*r);return[.262*n,i+(o-i)*t,a+(-.56+.053*n*n-a)*t-s]}function $m(){let e=Ed(716);return Pp(1536,640,(t,n,r)=>{function i(n,r,i,a){t.fillStyle=a,t.beginPath(),t.ellipse(n,r,i,i*(.37+e()*.7),e()*G,0,G),t.fill()}for(let t=0;t<5824;t++)i(e()*n,e()*r,.236+e()**12*2.43,e()<.37?`#644c34aa`:`#fff6e7bb`);for(let[a,o,s]of[[.102,.418,19],[.277,.36,7.8],[.237,.532,4.3],[.81,.25,13],[.909,.385,6],[.532,.801,4.5],[.382,.527,3.1],[.548,.232,6.1],[.872,.405,3.2],[.132,.427,5]]){let c=n*a,l=r*o,u=(a-.5)*1.56;t.save(),t.translate(c,l),t.rotate(u);let d=s*.912;for(let n=0;n<124;n++){let r=e()*G,a=d*e()**3*(n<75?2.3:7.1),o=a*Math.cos(r),s=a*Math.sin(r)*.69;i(o,s,(.49+d*.318)*e()**3+.333,n%4?`#f1e3bf86`:`#45281a92`),n%6==0&&(t.beginPath(),t.moveTo(o,s),t.lineTo(o+e()*5,s-6-e()**2*d*3),t.strokeStyle=`#fff0c62d`,t.lineWidth=.51+e()*1.18,t.stroke())}i(-d*.33,-d*.28,.58*d,`#fffde7da`),i(d*.22,d*.27,.42*d,`#452612b7`),t.restore()}for(let i=0;i<414;i++){let a=e()*n,o=e()*r;t.strokeStyle=i%2?`#fffde837`:`#1415121d`,t.lineWidth=e()*.87+.26,t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+e()*56-23,o+36,a+7+e()*59,o+e()*174),t.stroke()}for(let i=0;i<291;i++){let a=e()*.767+4.231,o=e()*.087;t.beginPath(),t.arc((.384+.281*e())*n,(1.632+.438*e())*r,530+e()*481,a,a+o),t.lineWidth=.411+e()*.866,t.strokeStyle=i%4?`#fafffd2d`:`#fffeca65`,t.stroke()}})}function eh(e,t){let n=new Un,r=new gi(Rp(180,64,(e,t,n)=>{let r=Math.abs(2*t-1),i=Math.min(1,n/.144),a=Math.max(0,(n-.144)/.856),o=Qm(t,a),s=(1-i)*(.003+.001*r*r+.008*Math.exp(-(((r-.916)/.064)**2)));o[1]-=s,o[2]+=s*(.421+.56*i)+.0038*(1-i*i),e.vertex(o,[1,1,1],t,a-s/Math.max(.036,.206-.205*r*r))}),new jo({side:2,uniforms:{...Km,roadDepth:{value:e},grime:{value:$m()},surroundings:Sm,controls:Cm,overStem:Em,shutterPath:bm,toSun:{value:t}},vertexShader:`varying vec3 eye,face;
      varying vec2 st;
      void main(){
        face=mat3(modelMatrix)*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=p.xyz*mat3(viewMatrix);
        st=uv;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:qm+`uniform highp samplerCube surroundings, controls;
      uniform vec3 toSun,overStem;
      ${Dm}
      ${Om}
      layout(location=1) out highp vec4 deflection;
      uniform highp sampler2D roadDepth,grime;
      varying vec3 eye,face;
      varying vec2 st;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        if(gl_FragCoord.z>texelFetch(roadDepth,p,0).r+.000021)discard;
        vec3 ray=normalize(eye);
        vec3 n=faceforward(normalize(face),ray,normalize(face));
        float x=st.x*2.-1.;
        float span=.213-.205*x*x;
        float delta=(1.-st.y)*span;
        // A rounded bead has a finite projected thickness even where the
        // sheet turns almost edge-on at the fasteners.
        float footprint=length(vec2(dFdx(delta),dFdy(delta)));
        delta/=max(1.,.76*footprint*float(textureSize(roadDepth,0).y));
        float base=st.y*span;
        vec2 q=vec2(st.x,max(0.,st.y)*(1.-.7*x*x)+x*x*.54);
        vec4 dust=texture2D(grime,q);
        // Trace the offset between the two faces of a 3.2 mm bubble.
        // The polished, thicker edge turns the rays towards the road.
        float rolled=1.-smoothstep(.0007,.0117,delta);
        float mount=smoothstep(.34,.864,abs(x));
        float apron=1.-smoothstep(-.001,.0023,base);
        float seat=1.-smoothstep(.001,.009+.007*mount,base)*(1.-.711*apron);
        vec3 across=normalize(cross(n,dFdx(eye)));
        vec3 lensN=normalize(n+across*(.81*rolled-.62*seat));
        vec3 bent=refract(ray,lensN,1./1.58);
        vec3 travel=bent*(.0032+.003*seat+.0012*mount)/max(.67,abs(dot(bent,lensN)));
        vec3 localRay=mat3(viewMatrix)*eye;
        vec3 outRay=localRay+mat3(viewMatrix)*travel;
        vec2 uvShift=outRay.xy/max(.01,-outRay.z)-localRay.xy/max(.01,-localRay.z);
        // At the second surface the ray has moved along both principal
        // curves. Use the normal derivatives of the actual mould to
        // find the angle at exit, including the turn into the fasteners.
        vec3 dx=dFdx(eye),dy=dFdy(eye);
        float a=dot(cross(dx,dy),n);
        vec3 slope=(dFdx(n)*dot(cross(travel,dy),n)+dFdy(n)*dot(cross(dx,travel),n))
                   *sign(a)/max(1.e-9,abs(a));
        vec3 outN=normalize(lensN+slope);
        vec3 through=mat3(viewMatrix)*refract(bent,outN,1.58);
        vec2 shift=through.xy/max(.15,-through.z)-localRay.xy/-localRay.z;
        uvShift+=shift*min(.86,(.003+.005*mount)/max(.001,length(shift)));
        deflection=vec4(uvShift*(1.+.86*rolled),0.,1.);
        vec3 refl=reflect(ray,lensN);
        vec3 street=exterior(refl,1.37);
        // A reflected fork cap is only a few hand widths from the
        // bubble. Account for the offset from the steering stem.
        vec3 rel=cameraPosition+eye-overStem;
        vec3 hardware=nearby(controls,rel,refl,street,1.68,.211);
        hardware/=1.+hardware*.48;
        float f=pow(1.-clamp(abs(dot(lensN,ray)),0.,1.),3.23);
        float glint=exp(-pow(abs(delta-.00316)*698.,2.));
        float rim=1.-smoothstep(.0058,.0094,delta);
        float rollR=exp(-pow(abs(delta-.00751)*1212.,2.));
        float blur=1.+37.*dot(fwidth(refl),fwidth(refl));
        float light=sunshine(cameraPosition+eye)*smoothstep(.394,1.56,exterior(toSun,1.8).g);
        float sun=light*pow(max(0.,dot(refl,toSun)),267./blur)/blur;
        // Two acrylic interfaces. A slight change in curvature across
        // the sheet doubles the reflection on the outside of a bend.
        vec3 second=reflect(ray,normalize(outN+.006*across));
        vec3 reflection=mix(street,exterior(second,1.92),.374);
        vec3 transmitted=mix(reflection,hardware,.547+.31*mount);
        float alpha=.335+.347*f+.047*pow(max(st.y,0.),5.);
        vec3 col=vec3(.014,.014,.013)+transmitted*(.073+.166*mount+.304*f)+1.88*sun;
        vec3 edges=vec3(.015,.016,.018)+transmitted*.09+street*.018+glint*(.068+street*.547+hardware*.983)+rollR*.041;
        edges+=vec3(.262,.243,.216)*max(0.,hardware.r-hardware.b);
        col=mix(col,edges,rim*.954);
        alpha=mix(alpha,.739,rim*.791);
        float ear=smoothstep(.649,.979,abs(x))*(1.-.43*st.y);
        float band=max(seat,.581*ear);
        // A thick clear flange seats the upper bolts. The return bends
        // towards the sky and picks up a narrow image of the controls.
        vec3 returnRay=reflect(ray,normalize(n+across*(.34+.22*st.y)));
        vec3 lip=nearby(controls,rel,returnRay,exterior(returnRay,1.38),1.21,.22);
        // Keep the very bright reflection of the fork adjusters in
        // the narrow return. A face-on view transmits most of the light.
        float angle=pow(1.-abs(dot(n,ray)),3.);
        lip*=((.113+.283*angle)*(.46+.54*light))/(1.+.24*max(lip.g,lip.r));
        col+=ear*(lip+.234*street*pow(1.-max(0.,st.y),3.));
        col+=seat*glint*(.186+hardware*.812);
        col+=band*(transmitted*.244+vec3(.041,.042,.043)+hardware*.174);
        alpha+=band*.081;
        // Rubber behind the clear tab masks the reflected sky.
        col*=1.-.894*apron;
        alpha*=1.-.482*apron;
        // Fine scuffs light up as they pass into sun. Dried specks
        // nearer the lip remain visible in ambient skylight.
        float incidence=light*abs(dot(n,toSun));
        float flash=light*pow(max(0.,dot(refl,toSun)),18.);
        float mark=min(1.,dust.a*(.872+1.13*incidence+.922*flash));
        float sky=textureLod(surroundings,vec3(0.,1.,0.),5.1).g;
        vec3 grit=dust.rgb*(.192+.231*min(sky,1.2)+1.43*incidence+1.69*flash);
        // Fine abrasion scatters the solar reflection over a wider angle
        // than the undamaged acrylic. It disappears as the sun is occluded.
        col+=vec3(1.,.91,.74)*flash*(.062+.32*dust.a);
        col=mix(col,grit,mark);
        alpha=mix(alpha,1.,mark);
        gl_FragColor=vec4(col,min(1.,alpha));
      }`}));n.add(r);let i=new gi(Rp(384,36,(e,t,n)=>{let r=e=>new V(...Qm(Math.max(0,Math.min(1,e)),1)),i=r(t+.001).sub(r(t-.001)).normalize(),a=r(t).sub(new V(...Qm(t,.62))).normalize(),o=i.clone().cross(a).normalize();a.crossVectors(o,i);let s=Math.abs(t*2-1),c=G*n,l=.0032+.00665*s**6,u=r(t).addScaledVector(a,l*(Math.cos(c)-.67)).addScaledVector(o,l*.88*Math.sin(c));e.vertex(u.toArray(),i.toArray(),t,n)}),new jo({side:2,uniforms:r.material.uniforms,vertexShader:`attribute vec3 color; varying vec3 beadAxis;
`+r.material.vertexShader.replace(`face=mat3(modelMatrix)*normal;`,`face=mat3(modelMatrix)*normal; beadAxis=mat3(modelMatrix)*color;`),fragmentShader:qm+`uniform highp samplerCube surroundings,controls;
      ${Dm}
      uniform highp sampler2D roadDepth,grime;
      uniform vec3 toSun;
      varying vec3 eye,face;
      varying vec2 st;
      varying vec3 beadAxis;
      layout(location=1) out highp vec4 deflection;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        if(gl_FragCoord.z>texelFetch(roadDepth,p,0).x+.000023)discard;
        vec3 v=normalize(eye);
        vec3 n=faceforward(normalize(face),v,normalize(face));
        vec3 ray=reflect(v,n);
        float f=.083+.84*pow(1.-max(0.,dot(-v,n)),3.2);
        vec3 inner=refract(v,n,1./1.58);
        // Environment seen through the cylinder on its way back out.
        vec3 leaving=normalize(2.*inner-v);
        // The cylindrical edge spans only a few pixels. Each one
        // reflects a much wider part of the world than the flat sheet.
        float lod=clamp(log2(103.*length(fwidth(ray))),2.1,5.67);
        vec3 street=exterior(ray,lod);
        vec3 instrument=textureLod(controls,ray,lod).rgb;
        vec3 through=textureLod(controls,leaving,max(2.36,lod-1.)).rgb;
        vec3 glint=mix(instrument,street,.474);
        float light=max(glint.r,glint.g);
        glint*=.766+.441*smoothstep(.397,1.294,light);
        // Reflection off the cylindrical cross-section is narrow along
        // the rim but fans out across it. Integrate the solar disc over
        // that fan, allowing trees and houses to interrupt the streak.
        vec3 h=normalize(toSun-v);
        float axis=dot(normalize(beadAxis),h);
        float spread=1.-abs(dot(h,n));
        float unshaded=sunshine(cameraPosition+eye)*smoothstep(.517,1.93,exterior(toSun,1.6).g);
        float sun=unshaded*exp(-1630.*axis*axis-14.32*spread);
        float t=2.*st.x-1.;
        vec3 c=vec3(.035,.034,.034)+glint*(.176+.863*f)+through*.063;
        c+=vec3(1.,.954,.893)*sun*5.12;
        c+=vec3(.042,.041,.033)*max(0.,n.y);
        vec2 bend=vec2(mat3(viewMatrix)*inner);
        deflection=vec4(bend*.025,0.,1.);
        gl_FragColor=vec4(c,.694+.188*f+.068*t*t);
      }`}));return r.add(i),{screen:n,pane:r}}function th(e,t,n){let r=(e,t,n)=>{let r=Qm(.5+e*.5*t,0);return[e*(.262*t+.016*(1-n)*t),r[1]-(.136-.009*t**6)*(1-n),r[2]-.056*(1-n)]},i=q(987155,.341,.3,{side:2,clearcoat:.35,clearcoatRoughness:.237}),a=q(3421754,.356,.63);Y(e,i,Array.from({length:91},(e,t)=>Qm(t/90,0)),.004,12);for(let o of[-1,1]){let s=(e,t)=>{let n=(.008+.029*e*e+.012*Math.sin(1.81*Math.PI*e)**2)*Math.min(1,Math.sqrt(10*(1-e))),r=Qm(.5+o*.5*e,t*Math.min(.71,n/(.204-.197*e*e)));return r[2]-=.006+.002*Math.sin(t*Math.PI),r},c=Rp(72,14,(e,t,n)=>e.vertex(s(t,n),[1,1,1],t,n)),l=q(599420,.194,.292,{side:2,clearcoat:.62,clearcoatRoughness:.071});Am(e,c,l),Y(e,l,Array.from({length:60},(e,t)=>s(t/59,1)),.00138),Am(e,Rp(72,14,(e,t,n)=>e.vertex(r(o,t,n),[1,1,1],t,n)),n);let u=e=>new aa(e.map(e=>new V(...e))),d=u([Qm(.5+.5*o,0),[o*.281,.969,-.507],[o*.323,.945,-.512],[o*.351,.928,-.517],[o*.378,.901,-.516],[o*.388,.881,-.518],[o*.393,.855,-.523],[o*.391,.828,-.532],[o*.378,.802,-.547],[o*.344,.772,-.561],[o*.302,.735,-.581]]),f=u([r(o,1,0),[o*.266,.855,-.563],[o*.277,.886,-.561],[o*.295,.896,-.557],[o*.313,.899,-.558],[o*.328,.888,-.559],[o*.341,.867,-.56],[o*.349,.831,-.559],[o*.349,.8,-.56],[o*.333,.766,-.568],[o*.302,.735,-.581]]),p=(e,t)=>{let n=d.getPoint(e).lerp(f.getPoint(e),t),r=Math.sin(t*Math.PI)*Math.sin(e*Math.PI);return n.x+=o*.004*r,n.y+=.006*r,n.z-=.017*r,n.toArray()};Am(e,Rp(58,28,(e,t,n)=>e.vertex(p(t,n),[1,1,1],t,n)),n),Am(e,Rp(56,12,(e,t,n)=>{let r=f.getPoint(t),i=.249*(1-.98*Math.min(1,(t/.282)**2))+.021*Math.max(0,t-.616);e.vertex([r.x*(1-.24*n)-o*.107*(1-t)**3,r.y-n*i,r.z-i*((.35+.36*t)*n+.135*Math.sin(Math.PI*n))],[1,1,1],t,n)}),n),Y(e,t.blue,Array.from({length:42},(e,t)=>p(.76*t/41,0)),.00458,24),Y(e,i,Array.from({length:19},(e,t)=>p(.76+.24*t/18,0)),.0046,18),Y(e,i,Array.from({length:48},(e,t)=>p(t/47,1)),.0032);for(let[n,r]of[[.274,.0044],[.584,.0045],[.923,.0087]]){let[i,s,c]=Qm(.5+o*.5*n,.012);J(e,t.black,[i,s-.008,c-.009],[i,s,c],r*1.43,r*1.02),J(e,a,[i,s-.004,c],[i,s+.004,c+.004],r*1.21,r),J(e,t.steel,[i,s+.002,c+.0025],[i,s+.0038,c+.0045],r*1.178,r*1.107),J(e,t.chrome,[i,s+.004,c+.004],[i,s+.007,c+.005],r*1.041,r*.78,36),J(e,t.gun,[i,s+.007,c+.005],[i,s+.0073,c+.0053],r*.37,r*.37,6)}}}var nh=new V;function rh(e,t){return(e.z>.92)-(t.z>.92)||e.renderOrder-t.renderOrder||e.material.id-t.material.id||e.z-t.z||e.id-t.id}async function ih(){let t={},n=new ms;return await Promise.all(Object.entries({road:`asphalt_02_diff_2k`,roadN:`asphalt_02_nor_gl_1k`,broad:`aerial_asphalt_01_diff_2k`,damage:`road_damaged_diff_1k`,stone:`rock_wall_08_diff_2k`,stoneN:`rock_wall_08_nor_gl_1k`,lichen:`lichen_rock_diff_2k`,lichenN:`lichen_rock_nor_gl_2k`,relief:`rock_wall_08_disp_1k`,moss:`mossy_stone_wall_diff_1k`,mossN:`mossy_stone_wall_nor_gl_1k`,lime:`white_stucco_02_diff_1k`,limeN:`white_stucco_02_nor_gl_1k`,slate:`roof_slates_02_diff_1k`,slateN:`roof_slates_02_nor_gl_1k`,lawn:`leafy_grass_diff_1k`,field:`aerial_grass_rock_diff_2k`,cliff:`aerial_rocks_02_diff_2k`,bark:`bark_willow_diff_1k`,leatherN:`leather_red_02_nor_gl_1k`,grass:`grass_ground_diff_1k`,leaf:`island_tree_01_leaves_diff_2k`,leafAlpha:`island_tree_01_leaves_alpha_2k`,sprig:`shrub_01_diff_2k`,sprigAlpha:`shrub_01_alpha_2k`,blades:`grass_medium_02_diff_2k`,bladesAlpha:`grass_medium_02_alpha_2k`,sky:`sky.hdr`,environment:`environment.hdr`}).map(async([r,i])=>{if(i.endsWith(`.hdr`)){let n=await new Ep().loadAsync(`/blind-crest-online/textures/`+i);if(r===`environment`){let e=n.image.data,t=Zs.toHalfFloat(5.2);for(let n=0;n<e.length;n+=4){let r=Math.max(e[n],e[n+1],e[n+2]);if(r<=t)continue;let i=5.2/Zs.fromHalfFloat(r);for(let t=n;t<n+3;t++)e[t]=Zs.toHalfFloat(Zs.fromHalfFloat(e[t])*i)}}n.mapping=303,n.wrapS=e,t[r]=n}else{let a=await n.loadAsync(`/blind-crest-online/textures/`+i+(r.endsWith(`Alpha`)?`.png`:`.jpg`));!r.endsWith(`N`)&&r!==`relief`&&(a.colorSpace=Le),a.wrapS=a.wrapT=e,a.anisotropy=12,t[r]=a}})),t}function ah(e,t){let n=new gd({canvas:e,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=1;let r=new Un;r.fog=new Hn(0xadc8e7,68e-5);let i=new Os(61,1,.046,6200);i.layers.enable(4),r.environment=t.environment,r.environmentIntensity=.338,r.environmentRotation.y=.626-Math.atan2(gm.z,gm.x);let a=new gi(new bo(4800,56,24),new jo({side:1,depthWrite:!1,uniforms:{sky:{value:t.sky},lightPos:{value:gm}},vertexShader:`varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`varying vec3 ray;uniform sampler2D sky;uniform vec3 lightPos;
      ${vm}
      void main(){
        vec3 d=normalize(ray);
        vec2 uv=skyUv(d);
        vec3 raw=texture2D(sky,uv).rgb;
        vec2 pixel=1./vec2(textureSize(sky,0));
        vec2 q=pixel*vec2(1.,-1.);
        vec3 soft=.25*(texture2D(sky,uv+pixel).rgb+texture2D(sky,uv-pixel).rgb+
          texture2D(sky,uv+q).rgb+texture2D(sky,uv-q).rgb);
        // Haze scatters the light of low cloud banks over a wider angle.
        vec2 span=pixel*vec2(5.7,3.2);
        vec3 bank=.25*(texture2D(sky,uv+span).rgb+texture2D(sky,uv-span).rgb+
          texture2D(sky,uv+span*vec2(-1.,1.)).rgb+texture2D(sky,uv-span*vec2(-1.,1.)).rgb);
        vec3 cloud=mix(max(vec3(0.),mix(raw,soft,-.141)),bank,.57*(1.-smoothstep(.019,.082,d.y)));
        cloud*=2.61/max(2.61,max(max(cloud.r,cloud.g),cloud.b));
        // Thin high cloud strands above the cumulus layer.
        vec2 high=vec2(uv.x*.699+.098,uv.y*1.471+.178*uv.x-.328);
        high.y+=.015*sin(27.*high.x+1.5*high.y)+.003*sin(26.*high.y);
        float cirrus=smoothstep(.237,.853,texture2D(sky,high).g)*smoothstep(.042,.168,d.y)*(1.-smoothstep(.732,.851,high.y));
        float lum=dot(cloud,vec3(.24,.71,.05));
        float mist=mix(.127,.0,smoothstep(.0,.273,d.y));
        float height=smoothstep(.018,.089,d.y);
        float white=smoothstep(.292,.774,lum);
        // Light scattered through the longest paths near the sea softens
        // the underside of far cloud banks before the highlights clip.
        cloud*=mix(.763,1.,height);
        white*=mix(.437,.988,height);
        vec3 c=cloud*vec3(.904,1.48,1.823)+white*vec3(.817,.614,.414);
        c=mix(c,vec3(.752,.829,1.175),cirrus*.079*(1.-white));
        vec3 skyColor=mix(c,vec3(.581,.866,1.247),mist+.019);
        float nearSun=clamp(dot(d,lightPos),0.,1.);
        vec3 halo=vec3(1.,.928,.791)*(.28*pow(nearSun,9.)+.707*pow(nearSun,72.)+3.48*pow(nearSun,644.));
        vec3 blue=vec3(.024,.047,.086)*smoothstep(-.09,.19,d.y)*(1.-white);
        gl_FragColor=vec4(mix(vec3(.711,.841,1.161),skyColor+blue+halo,smoothstep(-.006,.027,d.y)),1.);
      }`}));a.renderOrder=100,r.add(a);let o=new Tp(0xfff4e3,xm);o.castShadow=!0,o.shadow.mapSize.set(4096,4096),o.position.copy(gm),o.shadow.camera.far=91,o.shadow.bias=-32e-6,o.shadow.normalBias=.00361,o.shadow.radius=.894;let s=new gs(0xb6d5ff,0xe5c29a,.618);o.layers.enable(3),o.layers.enable(7);let l=i.layers.mask;o.shadow.camera.layers.mask=l,o.shadow.camera.layers.enable(5),s.layers.enable(3),r.add(o,s);let u=new rc(256,{type:g,generateMipmaps:!0,minFilter:c}),d=new Ms(.09,5200,u);Sm.value=u.texture;let f=new rc(256,{type:g,generateMipmaps:!0,minFilter:c}),p=new Mi,h=new nn,_=new Ar(new V,1.62),v=Xp.map(e=>{let t=new rc(384,{type:g,generateMipmaps:!0,minFilter:c}),n=new Ms(.018,3.02,t);return n.layers.set(3),{light:e,map:t,camera:n}}),y=new Ms(.022,.86,f);y.layers.set(3);let b=new gi(new bo(1,48,32,0,Math.PI*2,0,2.38),new No({color:922140,metalness:.59,roughness:.19}));b.scale.set(.153,.158,.17),b.layers.set(3),b.layers.enable(5),r.add(b);let x,S,C,w=new $t(1,1,{type:g,samples:4,depthTexture:new Wi(1,1,m)}),T=new $t(1,1,{type:g,samples:4,count:2,resolveDepthBuffer:!1}),{screen:E,pane:D}=eh(w.depthTexture,gm),O=new Un,k=new ks(-1,1,1,-1,0,1),A=new $t(1,1,{depthBuffer:!1,type:g}),j=A.clone(),M={colorMap:{value:A.texture},riderMap:{value:j.texture}},N=new $t(1,1,{type:g,depthBuffer:!1}),P=N.clone(),F=-1,I=new gi(new go(2,2),new jo({uniforms:{...M,history:{value:null},interval:{value:0}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D colorMap,riderMap,history;
    uniform float interval;
    void main(){
      // Centre-weight the road ahead. A passing white wall or a sliver
      // of sky at the edge of a turn should have less pull on the iris.
      float logSum=0.,weight=0.;
      for(int y=0;y<14;y++)for(int x=0;x<24;x++){
        vec2 q=(vec2(x,y)+.5)/vec2(24.,14.)-.5;
        vec2 p=vec2(.5,.625)+q*vec2(.94,.69);
        vec4 bike=textureLod(riderMap,p,0.);
        vec3 color=bike.rgb+(1.-bike.a)*textureLod(colorMap,p,0.).rgb;
        float light=dot(color,vec3(.2126,.7152,.0722));
        float w=1./(1.+5.*dot(q,q));
        logSum+=w*log2(clamp(light,.022,.85));
        weight+=w;
      }
      float targetEv=clamp(.56*(-2.64-logSum/weight),-.35,.65);
      float old=log2(max(.01,textureLod(history,vec2(.5),0.).r));
      float speed=targetEv>old?3.1:5.7;
      float ev=interval<0.?targetEv:mix(old,targetEv,1.-exp(-speed*interval));
      gl_FragColor=vec4(exp2(ev),0.,0.,1.);
    }`}));I.frustumCulled=!1;let ee=new $t(1,1,{depthBuffer:!1,type:g,generateMipmaps:!0,minFilter:c}),te={value:new B(i.near,i.far)},ne=new gi(new go(2,2),new jo({uniforms:{...M,depth:{value:w.depthTexture},planes:te},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform highp sampler2D colorMap,riderMap,depth;
    uniform vec2 planes;
    vec4 sampleLight(ivec2 p){
      vec4 bike=texelFetch(riderMap,p,0);
      vec3 c=bike.rgb+(1.-bike.a)*texelFetch(colorMap,p,0).rgb;
      float x=max(max(c.r,c.g),c.b);
      float z=texelFetch(depth,p,0).r;
      float inv=mix(1./planes.x,1./planes.y,z);
      return vec4(min(c,vec3(10.))*smoothstep(.78,1.96,x),bike.a==0.?inv:0.);
    }
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy)*2;
      // Repeat the last pixel of a partial 2x2 block. An out-of-bounds
      // depth of zero would put a fast foreground strip along the edge.
      ivec2 q=min(p+1,textureSize(depth,0)-1);
      vec4 a=sampleLight(p),b=sampleLight(ivec2(q.x,p.y));
      vec4 c=sampleLight(ivec2(p.x,q.y)),d=sampleLight(q);
      gl_FragColor=vec4(.25*(a+b+c+d).rgb,max(max(a.w,b.w),max(c.w,d.w)));
    }`}));ne.frustumCulled=!1;let re={value:new B},ie={value:new B},ae=new gi(new go(2,2),new jo({uniforms:{planes:te,lens:re,invSize:ie,zMap:{value:w.depthTexture},source:{value:w.texture},...Km,eye:{value:i.matrixWorld},sunAtlas:{value:null},nearLight:{value:o.shadow.getMatrix(0)},farLight:{value:o.shadow.getMatrix(1)}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform highp sampler2D zMap,source;
    ${qm}
    uniform highp sampler2DShadow sunAtlas;
    uniform mat4 eye,nearLight,farLight;
    uniform vec2 lens,invSize,planes;
    varying vec2 v;
    float hash(vec2 p){
      vec3 n=fract(p.xyx*vec3(.1031,.11369,.13787));
      n+=dot(n,n.yzx+19.19);
      return fract((n.x+n.y)*n.z);
    }
    float depthAt(vec2 uv) {
      return planes.x*planes.y/mix(planes.y,planes.x,textureLod(zMap,uv,0.).x);
    }
    vec3 unproject(vec2 uv,float z){
      return vec3((uv-.5)/lens,-1.)*z;
    }
    // Integrate sunlight in the first stretch of air up to the actual
    // surface. The two shadow cascades include the moving bikes and leaves.
    vec3 scatterAir(vec3 rgb,float z,float seed){
      vec3 ray=mat3(eye)*unproject(v,min(z,74.));
      if(length(ray)<3.)return rgb;
      float through=sunshine(eye[3].xyz+.5*ray);
      float lit=0.;
      for(int i=0;i<12;i++){
        float f=(float(i)+seed)/12.;
        vec4 p=vec4(eye[3].xyz+f*ray,1.);
        // The 91 m shadow range splits at 23.8 m with a short overlap.
        vec4 q=f*min(z,74.)<22.?nearLight*p:farLight*p;
        lit+=textureLod(sunAtlas,q.xyz,0.);
      }
      float mu=dot(normalize(ray),normalize(vec3(sunSlope.x,1.,sunSlope.y)));
      float phase=.51+.31/pow(1.25-mu,1.5);
      // The longest rays into the sky leave the low haze above
      // the road. Only the segment in the marine layer scatters.
      float depth=.00106*(length(ray)-3.)*exp(-.052*max(0.,ray.y));
      vec3 beam=vec3(1.,.898,.763)*through*(lit/12.)*phase;
      return mix(rgb,beam,1.-exp(-depth));
    }
    // Short-range horizon samples in view space, with the projection radius
    // scaled in metres. This brings out hardware seams and tyre contacts.
    float occlusion(vec2 uv,float z,float seed) {
      if(z>64.)return 1.;
      uv=(floor(uv/invSize)+.5)*invSize;
      vec3 pos=unproject(uv,z);
      vec2 dx=vec2(invSize.x,0.),dy=vec2(0.,invSize.y);
      vec3 l=pos-unproject(uv-dx,depthAt(uv-dx)),r=unproject(uv+dx,depthAt(uv+dx))-pos;
      vec3 b=pos-unproject(uv-dy,depthAt(uv-dy)),t=unproject(uv+dy,depthAt(uv+dy))-pos;
      vec3 normal=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
      float radius=clamp(z*.112,.045,1.06);
      vec2 stepSize=lens*radius/z;
      vec2 dir=vec2(cos(seed*6.283),sin(seed*6.283));
      float sum=0.;
      for(int i=0;i<28;i++){
        float t=(float(i)+.7)/28.;
        vec2 q=uv+floor(dir*stepSize*(.035+t*t)/invSize+.5)*invSize;
        vec3 d=unproject(q,depthAt(q))-pos;
        float lengthD=length(d);
        sum+=max(0.,dot(normal,d)/max(lengthD,.0001)-.065)*(1.-smoothstep(.12,1.,lengthD/radius));
        dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
      }
      return max(.28,1.-sum*.104);
    }

    void main(){
      vec4 c=texelFetch(source,ivec2(gl_FragCoord.xy),0);
      if(c.a==0.){gl_FragColor=c;return;}
      float z=depthAt(v);
      float seed=hash(floor(gl_FragCoord.xy));
      float ao=occlusion(v,z,seed);
      gl_FragColor=vec4(scatterAir(c.rgb*ao,z,seed),c.a);
    }`}));ae.frustumCulled=!1;let oe=new jo({uniforms:{...M,metering:{value:null},zMap:{value:w.depthTexture},windshield:{value:T.texture},warp:{value:T.textures[1]},glare:{value:ee.texture},velocity:{value:new V},rotation:{value:new V},invSize:ie,lens:re,planes:te,frame:{value:0}},vertexShader:`varying vec2 v;
    void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform highp sampler2D colorMap, riderMap, zMap, metering, glare, windshield, warp;
    vec3 scatter(vec2 uv,float lod){
      vec2 d=.626/vec2(textureSize(glare,int(lod)));
      return .25*(textureLod(glare,uv-d,lod).rgb+textureLod(glare,uv+d,lod).rgb
        +textureLod(glare,uv-vec2(d.x,-d.y),lod).rgb+textureLod(glare,uv+vec2(d.x,-d.y),lod).rgb);
    }
    uniform vec3 velocity,rotation;
    uniform vec2 invSize, lens, planes;
    uniform float frame;
    varying vec2 v;
    float hash(vec2 p){
      vec3 n=fract(p.xyx*vec3(.1031,.11369,.13787));
      n+=dot(n,n.yzx+19.19);
      return fract((n.x+n.y)*n.z);
    }
    // For forward travel the direction of translation is independent
    // of the depth at a pixel. Look both ways along that line for nearer
    // surfaces that can cross the pixel while the shutter is open.
    float crossing(vec2 uv,vec2 translation,float original){
      float inverseRange=original;
      // Each cell spans two source pixels even when the final cell is partial.
      vec2 size=.5*vec2(textureSize(zMap,0));
      vec2 hi=vec2(textureSize(glare,0))-1.;
      vec2 h=uv*size;
      vec2 travel=translation*size*.5;
      float pixels=length(travel);
      // Sample at least once per texel across the first part of the
      // exposure. Otherwise thin rails can slip between adjacent taps.
      float stepSize=min(.033,.865/max(1.,pixels));
      for(int i=0;i<=28;i++){
        float tail=max(0.,float(i)-21.);
        float near=min(float(i),21.)*stepSize+(.81-21.*stepSize)*tail*tail/49.;
        vec2 gap=travel*near;
        float a=texelFetch(glare,ivec2(clamp(h+gap,vec2(0.),hi)),0).a;
        float b=texelFetch(glare,ivec2(clamp(h-gap,vec2(0.),hi)),0).a;
        float rate=min(.93,max(a,b));
        float overlap=smoothstep(-2.51,-.76,(rate-near)*pixels);
        inverseRange=max(inverseRange,rate*overlap);
      }
      return inverseRange;
    }
    // Highlight shoulder. Preserve midtone contrast and carry bright specular
    // reflections towards the white of an exposed action-camera sensor.
    vec3 filmic(vec3 c) {
      c=max(c,vec3(0.));
      c*=c/(c+.00596);
      float peak=max(max(c.r,c.g),c.b);
      float hi=max(0.,peak-.613);
      c*=(peak-hi+.433*hi/(hi+.433))/max(peak,.0001);
      return mix(c,vec3(1.),hi/(hi+5.5));
    }
    void main(){
      vec2 p=v-.5;
      float r2=dot(p,p);
      vec2 uv=.5+p*(.946+.113*r2);
      // The visor sits between the focus plane and the top yoke.
      // Filter both the rim glints and their refracted image together.
      vec4 pane=texture2D(windshield,uv);
      vec3 distortion=texture2D(warp,uv).xyz;
      vec2 offset=distortion.xy;
      // A highlight on the round return is often narrower than one
      // photosite. Resolve the image over the lens aperture before ISP.
      const float samples=29.;
      vec2 pixel=invSize*2.;
      float edge=max(textureLod(windshield,uv+pixel,0.).a,textureLod(windshield,uv-pixel,0.).a);
      if(pane.a>0. || edge>0. || textureLod(windshield,uv+vec2(pixel.x,-pixel.y),0.).a>0. ||
         textureLod(windshield,uv-vec2(pixel.x,-pixel.y),0.).a>0.){
        float remote=max(distortion.z,max(textureLod(warp,uv+pixel,0.).z,textureLod(warp,uv-pixel,0.).z));
        float coc=mix(.00241,.00055,smoothstep(.01,.26,remote));
        vec2 d=vec2(.851,.526)*coc*lens;
        for(int i=0;i<29;i++){
          vec2 p=uv+d*sqrt((float(i)+.4)/samples);
          pane+=textureLod(windshield,p,0.);
          offset+=textureLod(warp,p,0.).xy;
          d=mat2(-.73737,-.67549,.67549,-.73737)*d;
        }
        offset/=samples+1.;
        pane/=samples+1.;
      }
      uv+=offset*lens;
      float z=textureLod(zMap,uv,0.).x;
      float inv=mix(1./planes.x,1./planes.y,z);
      vec4 bike=texture2D(riderMap,uv);
      // Integrate the near cockpit over the aperture. Filter premultiplied
      // light and coverage together, including just outside the silhouette.
      float focusZ=z;
      if(bike.a<1.){
        vec2 d=lens*.00121,q=vec2(-d.x,d.y);
        focusZ=min(focusZ,min(min(textureLod(zMap,uv+d,0.).r,textureLod(zMap,uv-d,0.).r),
                              min(textureLod(zMap,uv+q,0.).r,textureLod(zMap,uv-q,0.).r)));
      }
      float nearInv=mix(1./planes.x,1./planes.y,focusZ);
      if(nearInv>.58){
        vec2 d=vec2(.921,.389)*lens*(min(1./.246,nearInv)-.58)*.000981;
        for(int i=0;i<13;i++){
          bike+=textureLod(riderMap,uv+d*sqrt((float(i)+.7)/13.),0.);
          d=mat2(-.73737,-.67549,.67549,-.73737)*d;
        }
        bike/=14.;
      }
      // Rotational blur follows the helmet as it looks into the turn.
      // Translation varies with depth, in contrast to rotation.
      vec3 ray=vec3((uv-.5)/lens,-1.);
      vec3 spin=cross(ray,rotation);
      vec2 translation=(velocity.xy+ray.xy*velocity.z)*lens;
      vec2 angular=(spin.xy+ray.xy*spin.z)*lens;
      vec3 c=bike.rgb;
      float seed=hash(gl_FragCoord.xy+frame);
      if(bike.a<1.) {
        // Mixed pixels can contain the depth of the bike. Use the
        // neighbouring scenery for their shutter speed instead.
        float rate=crossing(uv,translation,bike.a>0.?0.:min(1./.32,inv));
        vec2 smear=translation*rate+angular;
        smear/=max(1.,length(smear)*9.48);
        // Blur the road along the exposure, keeping the moving shadow
        // and tyre contact sharp. Only combine similar coverage. Dividing
        // out the shadow would invent sunlight in the shade of a wall.
        vec4 tex=textureLod(colorMap,uv,0.);
        float shade=max(tex.a,1.);
        // Keep at least one sample per pixel along long, bright streaks.
        float taps=ceil(clamp(1.36*length(smear/invSize),38.,192.));
        float count=.087;
        vec3 road=tex.rgb*count;
        for(int i=0;i<int(taps);i++) {
          float t=(float(i)+.25+.5*seed)/taps-.5;
          vec4 b=textureLod(colorMap,uv+smear*(1.12*t),0.);
          float w=1.-smoothstep(.381,.5,abs(t));
          w*=1.-smoothstep(.025,.2,abs(max(b.a,1.)-shade));
          road+=min(b.rgb,vec3(96.))*w;
          count+=w;
        }
        c+=(1.-bike.a)*road/count;
      }
      vec3 bloom=.036*scatter(uv,0.)+.035*scatter(uv,1.)+.034*scatter(uv,2.)
        +.029*scatter(uv,3.)+.024*scatter(uv,4.)+.015*scatter(uv,5.);
      c=((c+bloom)*(1.-pane.a)+pane.rgb)*(1.294-.425*r2)*texture2D(metering,vec2(.5)).r;
      c=filmic(c);
      // Low-end toe and a small black level retain shape in the fairing.
      // Ease back the chroma before bringing up the deepest shadows.
      c=pow(c*vec3(1.014,1.,.992),vec3(.49));
      float lum=dot(c,vec3(.221,.697,.082));
      float mid=smoothstep(.11,.38,lum)*(1.-smoothstep(.683,.99,lum));
      c-=mid*(c-lum)*.064;
      c=vec3(.012,.013,.016)+.987*c*(.748+.282*smoothstep(.055,.514,c));
      gl_FragColor=vec4(c,bike.a);
    }`});O.add(new gi(new go(2,2),oe));let L=new $t(1,1,{depthBuffer:!1,type:g}),se=new gi(new go(2,2),new jo({uniforms:{source:{value:L.texture},invSize:ie,frame:oe.uniforms.frame},vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D source;
    uniform vec2 invSize;
    uniform float frame;
    varying vec2 uv0;
    const vec3 y=vec3(.228,.684,.088);
    vec4 box(vec2 p,vec2 d) {
      vec2 q=vec2(-d.x,d.y);
      return .25*(texture2D(source,p+d)+texture2D(source,p-d)+
                   texture2D(source,p+q)+texture2D(source,p-q));
    }
    float noise(vec2 p){
      vec3 n=fract(p.xyx*vec3(.1031,.11369,.13787));
      n+=dot(n,n.yzx+19.19);
      return fract((n.x+n.y)*n.z);
    }
    void main(){
      vec2 p=uv0-.5;
      vec2 shift=p*dot(p,p)*invSize*1.82;
      vec3 c=texture2D(source,uv0).rgb;
      c.r=mix(c.r,texture2D(source,uv0+shift).r,.45);
      c.b=mix(c.b,texture2D(source,uv0-shift).b,.45);
      // Sample the neighbouring photosites before the wider unsharp
      // mask. This also integrates thin leaf edges and distant sunflecks.
      vec4 adjacent=box(uv0,invSize*.746);
      float fine=dot(y,c-adjacent.rgb);
      c=mix(c,adjacent.rgb,.228+.14*smoothstep(.018,.089,abs(fine)));
      float l=dot(y,c);
      vec4 wide=.5*(box(uv0,invSize*vec2(4.312,1.713))+box(uv0,invSize*vec2(1.713,4.312)));
      float medium=l-dot(y,wide.rgb);
      // Taper sharpening wherever the filter spans both layers. The
      // unsharp mask would otherwise paint a bright line beside dark tyres.
      float coverage=(adjacent.a+2.*wide.a)/3.;
      float local=(fine*.292+medium*.161)*(1.-4.*coverage*(1.-coverage));
      float gain=local/(1.+abs(local)*11.);
      c+=gain*mix(.33,1.06,smoothstep(.015,.195,l))*(1.-.52*smoothstep(.834,.976,l));
      vec2 pos=gl_FragCoord.xy+frame;
      float n=noise(pos)+noise(pos.yx*1.754)-1.;
      float detail=smoothstep(.002,.023,abs(fine)+abs(medium));
      c+=mix(.006,.021,detail)*n;
      gl_FragColor=vec4(c,1.);
    }`}));se.frustumCulled=!1;function ce(){let e=innerWidth,t=innerHeight;i.aspect=e/t,i.fov=jt.radToDeg(2*Math.atan(Math.max(.553,Math.min(1.19,.982/i.aspect)))),i.updateProjectionMatrix(),n.setPixelRatio(devicePixelRatio),n.setSize(e,t,!1);let r=n.getDrawingBufferSize(new B);w.setSize(r.x,r.y),L.setSize(r.x,r.y),A.setSize(r.x,r.y),j.setSize(r.x,r.y),T.setSize(r.x,r.y),ee.setSize(Math.ceil(r.x/2),Math.ceil(r.y/2)),oe.uniforms.invSize.value.set(1/r.x,1/r.y);let a=i.projectionMatrix.elements;oe.uniforms.lens.value.set(a[0]*.5,a[5]*.5)}ce(),addEventListener(`resize`,ce);let le=new Nn;r.add(le);let ue=new Mt,de=new Mt,fe=new Mt,pe=new V;function me(e){let t=e.player,s=t.s,c=yf(s)+Math.atan2(t.vx,t.v||1),m=e.bump*.03*Math.sin(s*1.22),g=t.pitch+t.dive+t.rock;le.position.set(...W(s,t.x,t.air+t.heave+t.ripple));let{roll:M,x:te,y:re,z:ie}=Zf(e);le.rotation.set(g,-c-If(t),-M,`YXZ`),i.position.set(te,re,ie),i.position.applyQuaternion(le.quaternion).add(le.position),i.rotation.set(e.horizon+.21*t.rock+m,e.sight-yf(s)-.47*e.buffet,e.tilt-m+.674*e.buffet,`YXZ`),e.side&&oh(i,e),a.position.copy(i.position),nh.set(Math.sin(c),(t.vy+t.heaveV)/Math.max(1,t.v),-Math.cos(c)).normalize(),bm.value.copy(nh).multiplyScalar(t.v*ym);let ce=e.time-F,me=oe.uniforms.rotation.value;if(me.set(0,0,0),ce>0&&ce<.095&&(bm.value.subVectors(i.position,pe).multiplyScalar(ym/ce),fe.copy(de).invert().multiply(i.quaternion),me.set(fe.x,fe.y,fe.z).multiplyScalar(2*Math.sign(fe.w)*ym/ce).clampLength(0,.0055)),pe.copy(i.position),de.copy(i.quaternion),oe.uniforms.velocity.value.copy(bm.value).negate().applyQuaternion(ue.copy(i.quaternion).invert()),oe.uniforms.frame.value=e.time*61%120,!S){C=r.getObjectByName(`opponents`),x=r.getObjectByName(`terrain`),fm(n,r,x,gm),S=Mp(x),r.matrixWorldAutoUpdate=!1;for(let[e,t]of C.children.entries()){let n=t.getObjectByName(`rivalScreen`);Object.assign(v[e],{root:t,glass:n,mount:n.parent}),n.matrixAutoUpdate=!1;for(let e of n.children)e.material.uniforms.roadDepth.value=w.depthTexture;E.add(n)}}le.visible=b.visible=!e.side,S(i.position),x.visible=!0,b.position.copy(i.position),b.quaternion.copy(i.quaternion),b.translateZ(.119),b.translateY(.036),r.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,i.layers.set(7),n.setRenderTarget(N),n.render(r,i),i.layers.mask=l,x.visible=!1,am(n,r,le,C.children,gm,e,ym),x.visible=!0,le.visible=C.visible=!1,d.position.copy(i.position),Gm.value=!0,d.update(n,r),Gm.value=!1,n.setRenderTarget(w),n.render(r,i),n.setRenderTarget(A),ae.material.uniforms.sunAtlas.value=o.shadow.map.depthTexture,n.render(ae,k),x.visible=!1,le.visible=!e.side,wm.value=Cm.value=u.texture,Tm.value.set(1e4,1e4,1e4),Em.value.set(1e4,1e4,1e4);for(let e of Xp)e.bodywork.value=u.texture,e.overTank.value.set(1e4,1e4,1e4);r.background=u.texture,n.setOpaqueSort(rh),y.position.set(0,1.006,-.422).applyQuaternion(le.quaternion).add(le.position),e.side||y.update(n,r),C.visible=!0,p.setFromProjectionMatrix(h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let he=1/0;for(let e of v)e.visible=e.root.visible,_.center.set(0,.72,0).applyMatrix4(e.root.matrixWorld),e.camera.position.set(.207,.917,-.126).applyMatrix4(e.root.matrixWorld),e.distance=e.camera.position.distanceTo(y.position),e.active=e.visible&&(e.distance<2.39||p.intersectsSphere(_));for(let t of v)if(t.active){let i=t.camera.children[0].far*Math.sqrt(3)+2;for(let e of v)e.root.visible=e.visible&&e.camera.position.distanceTo(t.camera.position)<i;le.visible=b.visible=!e.side&&t.distance<i,t.camera.update(n,r),t.distance<he&&(he=t.distance,wm.value=t.map.texture)}le.visible=b.visible=!e.side,Tm.value.set(-1e4,0,0);for(let{light:e,map:t,camera:n,active:r,root:i,visible:a}of v)i.visible=a,r?(e.overTank.value.copy(n.position),e.bodywork.value=t.texture,t.texture===wm.value&&Tm.value.copy(n.position)):e.overTank.value.set(-1e4,0,0);e.side||(Em.value.copy(y.position),Cm.value=f.texture),n.setOpaqueSort(null),r.background=null,a.visible=!1,n.setClearAlpha(0),n.autoClearDepth=!1,n.setRenderTarget(w),n.render(r,i),n.autoClearDepth=!0,x.visible=a.visible=!0,n.setRenderTarget(j),n.render(ae,k),n.setRenderTarget(T);for(let{root:e,glass:t,mount:n}of v)t.visible=e.visible,t.visible&&(t.matrix.copy(n.matrixWorld),t.matrixWorldNeedsUpdate=!0);D.visible=!e.side,D.position.copy(le.position),D.quaternion.copy(le.quaternion),n.render(E,i),n.setClearAlpha(1),n.setRenderTarget(ee),n.render(ne,k),I.material.uniforms.interval.value=ce<0||ce>.25||F<0?-1:ce,F=e.time,I.material.uniforms.history.value=P.texture,n.setRenderTarget(N),n.render(I,k),oe.uniforms.metering.value=N.texture;let ge=N;N=P,P=ge,n.setRenderTarget(L),n.render(O,k),n.setRenderTarget(null),n.render(se,k)}return{renderer:n,scene:r,camera:i,bike:le,render:me}}function oh(e,t){let n=t.player,r=n.s-(t.remote?.s??n.s),i=Math.min(32,Math.max(0,r))*(1-U(32,48,r)),a=Math.max(0,t.time-(e.userData.duelTime??t.time)),o=e.userData.behind??0,s=t.time<0?0:o+(i-o)*(1-Math.exp(-a*7));e.userData.duelTime=t.time,e.userData.behind=s;let c=5.1+s+Math.max(0,1/e.aspect-1)*1.8;e.position.set(...W(n.s-c,n.x*.68,1.95+.055*s)),e.lookAt(...W(n.s+4,n.x*.68,.52))}var sh={en:{language:`Language`,"canvas.aria":`Blind Crest. Race three riders. Enter to start, B to practice the bend. Hold W for throttle, S for brakes, A and D to steer, Q and E for fine adjustments. H toggles the race HUD. R restarts and Escape pauses.`,"intro.distance":`1.87 km`,"intro.start":`Rolling start`,"intro.riders":`4 riders`,practice:`Practice bend`,"online.play":`Play online`,"online.room":`Room {code}`,"online.openRoom":`Room`,"online.you":`You`,"online.opponent":`Opponent`,"online.retiredProgress":`Retired · {pct}%`,"online.reconnecting":`Reconnecting…`,"online.waitingOpponent":`Waiting for opponent…`,"online.starting":`Starting…`,"online.directWait":`Waiting for P2P…`,"online.finished":`Finished`,"online.retired":`Retired`,"online.waitingOpponentSuffix":` · Waiting for opponent`,"online.confirmingFinish":` · Confirming finish…`,"online.retiredAt":`Retired at {pct}% · `,"online.confirmingResult":`Confirming result…`,"online.leaveRoom":`Leave room`,"online.victory":`Victory`,"online.defeat":`Defeat`,"online.draw":`Draw`,"online.deadHeat":`Dead heat`,"online.ahead":`{gap} ahead of {name}`,"online.behind":`{gap} behind {name}`,"online.opponentRetired":`{time} · {name} retired at {pct}%`,"online.iRetired":`Retired at {pct}% · {name} finished in {time}`,"online.bothRetired":`Both retired · {mine}% vs {rival}%`,"online.readyRematch":`Ready for rematch`,"online.cancelReady":`Cancel ready`,"online.unavailable":`Online multiplayer is unavailable. Single-player still works.`,"race.start":`Start race`,"key.throttle":`Throttle`,"key.brake":`Brake`,"key.steer":`Steer`,"key.fine":`Fine steer`,"pad.gas":`RT Gas`,"pad.brake":`LT Brake`,"pad.steer":`Left stick Steer`,"throttle.hold":`Hold`,"throttle.gas":`Gas`,"throttle.pad":`RT`,"throttle.after":`for throttle`,"count.go":`GO!`,"coach.title":`Practice`,"coach.brake":`Brake between 150 and 100`,"coach.turn":`Hold right at the first chevron`,"coach.exit":`Stand the bike up and accelerate`,"hud.aria":`Race HUD`,"hud.position":`Position`,"hud.elapsed":`Elapsed time`,"hud.left":`Rider alongside on the left`,"hud.right":`Rider alongside on the right`,"hud.ahead":` ahead`,"hud.behind":` behind`,"hud.seconds":`s`,"touch.left":`Lean left`,"touch.right":`Lean right`,"touch.brake":`Brake`,"touch.gas":`Gas`,pause:`Pause race`,"standings.aria":`Finish order`,"standings.you":`You`,"standings.number":`No. {number}`,"time.seconds":`{value} s`,paused:`Paused`,"pause.pad.retry":`RT  Throttle   /   LT  Brake   /   Left stick  Steer   /   X  Retry`,"pause.pad.restart":`RT  Throttle   /   LT  Brake   /   Left stick  Steer   /   Y  Restart`,"pause.touch":`Slide between the arrows to fine-tune your line.`,"pause.keys.retry":`W  Throttle   /   S  Brake   /   A D  Steer   /   Q E  Fine steer   /   B  Retry`,"pause.keys.restart":`W  Throttle   /   S  Brake   /   A D  Steer   /   Q E  Fine steer   /   R  Restart`,"result.bendPractice":`BEND PRACTICE`,"result.brand":`BLIND CREST`,"result.onlineEvent":`BLIND CREST · ONLINE`,"result.resume":`Resume`,"result.retryBend":`Retry bend`,"result.again":`Race again`,"result.raceMenu":`Race menu`,"result.victory":`Victory`,"result.second":`Second place`,"result.third":`Third place`,"result.fourth":`Fourth place`,"result.offCourse":`Off course`,"result.contact":`Contact`,"result.bendClear":`Bend clear`,"best.improved":`New best   /   {gap} s faster`,"best.first":`First time recorded`,"best.matched":`Matched best`,"best.gap":`+{gap} s`,"best.line":`Best {best} s   /   {gap}`,"feedback.practice":`{time} s from the crest approach to the exit`,"feedback.ahead":`{finish} s   /   {split} s ahead of No. 27`,"feedback.behind":`{finish} s   /   {split} s behind No. 27`,"feedback.brakeBoards":`Brake between the 150 and 100 boards.`,"feedback.giveRoom":`Leave a bike’s width before pulling alongside.`,"feedback.turnLater":`Turn in later, at the first chevron.`,"feedback.slowMore":`Slow down more before the first chevron.`,"feedback.holdRight":`Hold right through the bend.`,"feedback.keepTyres":`Keep both wheels on the road.`,"feedback.distance":`{distance} m   /   {advice}`,"braking.atBoard":`Braked at the 100 board`,"braking.before":`Braked {distance} m before the 100 board`,"braking.after":`Braked {distance} m after the 100 board`,"braking.none":`No braking after the crest`,"braking.entrySpeed":`{speed} km/h at the first chevron`,"load.failed":`Could not load the game: {message}`},"zh-CN":{language:`语言`,"canvas.aria":`Blind Crest 盲脊飞车。与另外三名车手竞速。按回车开始，按 B 练习弯道。按住 W 给油，S 刹车，A、D 转向，Q、E 微调。H 切换比赛 HUD，R 重新开始，Escape 暂停。`,"intro.distance":`1.87 公里`,"intro.start":`动态起跑`,"intro.riders":`4 名车手`,practice:`弯道练习`,"online.play":`联机对战`,"online.room":`房间 {code}`,"online.openRoom":`房间`,"online.you":`你`,"online.opponent":`对手`,"online.retiredProgress":`退赛 · {pct}%`,"online.reconnecting":`正在重连…`,"online.waitingOpponent":`等待对手…`,"online.starting":`即将开始…`,"online.directWait":`等待直连…`,"online.finished":`已完赛`,"online.retired":`已退赛`,"online.waitingOpponentSuffix":` · 等待对手`,"online.confirmingFinish":` · 正在确认成绩…`,"online.retiredAt":`在 {pct}% 处退赛 · `,"online.confirmingResult":`正在确认结果…`,"online.leaveRoom":`离开房间`,"online.victory":`胜利`,"online.defeat":`落败`,"online.draw":`平局`,"online.deadHeat":`同时冲线`,"online.ahead":`领先 {name} {gap}`,"online.behind":`落后 {name} {gap}`,"online.opponentRetired":`{time} · {name} 在 {pct}% 处退赛`,"online.iRetired":`在 {pct}% 处退赛 · {name} 以 {time} 完赛`,"online.bothRetired":`双方均退赛 · {mine}% 对 {rival}%`,"online.readyRematch":`准备再来一局`,"online.cancelReady":`取消准备`,"online.unavailable":`联机服务暂时不可用，单机玩法不受影响`,"race.start":`开始比赛`,"key.throttle":`油门`,"key.brake":`刹车`,"key.steer":`转向`,"key.fine":`微调`,"pad.gas":`RT 油门`,"pad.brake":`LT 刹车`,"pad.steer":`左摇杆 转向`,"throttle.hold":`按住`,"throttle.gas":`油门`,"throttle.pad":`RT`,"throttle.after":`给油`,"count.go":`出发!`,"coach.title":`弯道练习`,"coach.brake":`在 150 到 100 米牌之间刹车`,"coach.turn":`第一个箭头处守住右侧`,"coach.exit":`扶正车身并加速`,"hud.aria":`比赛 HUD`,"hud.position":`排名`,"hud.elapsed":`用时`,"hud.left":`左侧有车手并排`,"hud.right":`右侧有车手并排`,"hud.ahead":` 前方`,"hud.behind":` 后方`,"hud.seconds":`秒`,"touch.left":`向左压弯`,"touch.right":`向右压弯`,"touch.brake":`刹车`,"touch.gas":`油门`,pause:`暂停比赛`,"standings.aria":`完赛顺序`,"standings.you":`你`,"standings.number":`{number} 号`,"time.seconds":`{value} 秒`,paused:`已暂停`,"pause.pad.retry":`RT 油门  /  LT 刹车  /  左摇杆 转向  /  X 重试`,"pause.pad.restart":`RT 油门  /  LT 刹车  /  左摇杆 转向  /  Y 重新开始`,"pause.touch":`在箭头之间滑动可以微调行车线。`,"pause.keys.retry":`W 油门  /  S 刹车  /  A D 转向  /  Q E 微调  /  B 重试`,"pause.keys.restart":`W 油门  /  S 刹车  /  A D 转向  /  Q E 微调  /  R 重新开始`,"result.bendPractice":`弯道练习`,"result.brand":`BLIND CREST`,"result.onlineEvent":`BLIND CREST · 联机对战`,"result.resume":`继续`,"result.retryBend":`重试弯道`,"result.again":`再来一局`,"result.raceMenu":`返回主菜单`,"result.victory":`胜利`,"result.second":`第二名`,"result.third":`第三名`,"result.fourth":`第四名`,"result.offCourse":`冲出赛道`,"result.contact":`发生碰撞`,"result.bendClear":`弯道通过`,"best.improved":`新纪录   /   快了 {gap} 秒`,"best.first":`首次记录`,"best.matched":`追平最佳`,"best.gap":`+{gap} 秒`,"best.line":`最佳 {best} 秒   /   {gap}`,"feedback.practice":`从坡顶入口到出口用时 {time} 秒`,"feedback.ahead":`{finish} 秒   /   {split} 秒，领先 27 号`,"feedback.behind":`{finish} 秒   /   {split} 秒，落后 27 号`,"feedback.brakeBoards":`在 150 与 100 米牌之间刹车。`,"feedback.giveRoom":`并排前先留出一辆车的宽度。`,"feedback.turnLater":`在第一个箭头处再晚一点入弯。`,"feedback.slowMore":`在第一个箭头前再多减速。`,"feedback.holdRight":`守住右侧通过弯道。`,"feedback.keepTyres":`保持两轮都在路面上。`,"feedback.distance":`{distance} 米   /   {advice}`,"braking.atBoard":`在 100 米牌处刹车`,"braking.before":`在 100 米牌前 {distance} 米刹车`,"braking.after":`在 100 米牌后 {distance} 米刹车`,"braking.none":`坡顶之后未刹车`,"braking.entrySpeed":`第一个箭头处 {speed} km/h`,"load.failed":`游戏加载失败：{message}`}},ch=[{code:`en`,label:`English`},{code:`zh-CN`,label:`简体中文`}];function lh(e){if(typeof e!=`string`||!e)return null;let t=e.toLowerCase();return t.startsWith(`zh`)?`zh-CN`:t.startsWith(`en`)?`en`:null}function uh(){try{let e=localStorage.getItem(`blind-crest:lang`),t=e&&lh(e);if(t)return t}catch{}let e=typeof navigator<`u`?navigator.languages?.length?navigator.languages:[navigator.language]:[];for(let t of e){let e=lh(t);if(e)return e}return`en`}var dh=uh(),fh=new Set;function ph(){return dh}function mh(e,{persist:t=!0,notify:n=!0}={}){let r=lh(e)||`en`,i=r!==dh;if(dh=r,t)try{localStorage.setItem(`blind-crest:lang`,dh)}catch{}if(typeof document<`u`&&(document.documentElement.lang=dh,i&&gh()),n&&i)for(let e of fh)e(dh);return i}function hh(e){return fh.add(e),()=>fh.delete(e)}function X(e,t){let n=(sh[dh]||sh.en)[e]??sh.en[e]??e;if(t)for(let e in t)n=n.replaceAll(`{`+e+`}`,String(t[e]));return n}function gh(e=document){for(let t of e.querySelectorAll(`[data-i18n]`)){let e=X(t.dataset.i18n);t.textContent!==e&&(t.textContent=e)}for(let t of e.querySelectorAll(`[data-i18n-aria]`))t.setAttribute(`aria-label`,X(t.dataset.i18nAria));for(let t of e.querySelectorAll(`[data-i18n-title]`))t.title=X(t.dataset.i18nTitle)}typeof document<`u`&&(document.documentElement.lang=dh);var _h=new Map,vh=new Map;function yh(e,t){let n=`blind-crest:best:`+e,r=Math.round(t*1e3),i=_h.get(n)??1/0;try{let e=Number(localStorage.getItem(n));Number.isSafeInteger(e)&&e>0&&(i=Math.min(i,e))}catch{}if(r<i){let e=i;_h.set(n,r),vh.set(n,{seconds:t,previous:e});try{localStorage.setItem(n,String(r))}catch{}return Number.isFinite(e)?X(`best.improved`,{gap:((e-r)/1e3).toFixed(3)}):X(`best.first`)}let a=vh.get(n);if(a?.seconds===t)return Number.isFinite(a.previous)?X(`best.improved`,{gap:((a.previous-r)/1e3).toFixed(3)}):X(`best.first`);let o=r===i?X(`best.matched`):X(`best.gap`,{gap:((r-i)/1e3).toFixed(3)});return X(`best.line`,{best:(i/1e3).toFixed(3),gap:o})}function bh(e){let t=e.player;if(e.practiceTime)return X(`feedback.practice`,{time:e.practiceTime.toFixed(3)});if(e.standings){let n=Math.abs(e.gap).toFixed(3);return X(e.gap>=0?`feedback.ahead`:`feedback.behind`,{finish:t.finish.toFixed(3),split:n})}let n=t.s>585.5&&t.s<=1014,r=n&&(!e.brakeAt||e.brakeAt>708)&&t.s>708?`feedback.brakeBoards`:e.result===`Contact`?`feedback.giveRoom`:n&&t.s>790&&t.x>0?`feedback.turnLater`:n&&e.entrySpeed>51?`feedback.slowMore`:n&&t.s>790?`feedback.holdRight`:`feedback.keepTyres`;return X(`feedback.distance`,{distance:Math.floor(t.s),advice:X(r)})}function xh(e){let t=[];if(e.brakeAt){let n=Math.round(708-e.brakeAt);t.push(n===0?X(`braking.atBoard`):X(n>0?`braking.before`:`braking.after`,{distance:Math.abs(n)}))}else e.entrySpeed&&t.push(X(`braking.none`));return e.entrySpeed&&t.push(X(`braking.entrySpeed`,{speed:Math.round(e.entrySpeed*3.6)})),t.join(`   /   `)}function Sh(e,t,n){let r=(e-t)/n;return Math.exp(-r*r)}var Ch=[[1100,8.15],[1111,8],[1125,12],[1130,21],[1157,15],[1163,11.6],[1182,21],[1189,24],[1194,18],[1212,17],[1225,28],[1231,33],[1236,29],[1244,46],[1259,25],[1265,38],[1278,91],[1285,96],[1289,62],[1295,63],[1300,34],[1314,51],[1317,47],[1334,68],[1344,39],[1351,91],[1357,127],[1365,98],[1371,161],[1385,131],[1391,85],[1406,29],[1413,22],[1416,11],[1434,8],[1476,9],[1495,11],[1504,21],[1513,23],[1522,16],[1531,18],[1543,56],[1553,67],[1559,121],[1562,107],[1569,147],[1576,219],[1585,241],[1594,206],[1601,205],[1605,235],[1616,223],[1624,156],[1646,176],[1655,261],[1659,254],[1676,394],[1689,411],[1695,371],[1706,358],[1718,223],[1736,135],[1741,164],[1751,116],[1768,51],[1780,64],[1793,66],[1807,32],[1825,17.88]];function wh(e){if(e>=1100&&e<=1825){let t=1;for(;e>Ch[t][0];)t++;let[n,r]=Ch[t-1],[i,a]=Ch[t],o=Z(.068*e,27.84)+.37*Z(.216*e,39.62);return wd(r,a,(e-n)/(i-n))+(1.7+.033*Math.min(r,a))*o*U(1100,1118,e)*U(1825,1810,e)}let t=(t,n)=>Sh(e,t,n),n=e<1100?56*t(456,101)+13*t(706,38)+24*t(856,55)+73*t(948,42):66*t(1773,39)+17*t(1880,37)+76*t(2051,55)+48*t(2027,20)+63*t(2086,19)+483*t(2260,134)+298*t(2390,105)+616*t(2671,101)+126*t(2239,24)+65*t(2161,23)-55*t(2188,21)+9*t(2105,18)-21*t(2069,6)+18*t(2041,8)-24*t(2017,5);return 8.6+1.7*Math.sin(.113*e)+.88*Math.sin(.43*e)+.35*Math.cos(.811*e)+n*(.949+.061*Math.sin(e*.054)+.023*Math.cos(.161*e))}function Th(e,t){let n=Math.imul(e,0xac564b05)^Math.imul(t,0x3dfa1f6d);return n=Math.imul(n^n>>>16,0x85ebca77),((n^n>>>13)>>>0)/0x80000000-1}function Z(e,t){let n=Math.floor(e),r=Math.floor(t),i=U(0,1,e-n),a=U(0,1,t-r);return wd(wd(Th(n,r),Th(n+1,r),i),wd(Th(n,r+1),Th(n+1,r+1),i),a)}function Eh(e,t){return U(-.651,.792,Z(.034*e+.073*t,.054*t)+.547*Z(.143*e-.091*t,.174*t+.023*e)+.421*Sh(e,1098,52)*U(1,4,t))}function Dh(e,t){return Z(.072*e+.114*t+.46*Z(.057*e,.151*t),e*.032-t*.011)+.341*Z(.177*e,.271*t)}function Oh(e,t){let n=Z(.017*e+.041*t,.013*t),r=Z(.067*e,.162*t-.103*e),i=Z(.026*e+.112*t+n*.41,.025*t),a=Z(.327*e-.173*t,.498*t),o=1.56*i+.614*r+1.02*U(.076,.419,i+.178*r),s=.16*t+3.22*n+2.51*Z(e*.023,t*.043)+o*(1-.823*U(19,68,t)),c=U(.126,6.2+2.72*n,t),l=Dh(e,t),u=U(1190,1260,e)*U(3.1,17,t)*(.581*l+1.443*U(.266,.541,l));return-.083+c*(1.73+.49*n+.84*i+.439*r+.299*a)+U(3.16,24+5*n,t)*s+u+U(2,42,t)*Sh(e,1116,101)*(8.81+.92*n+.948*i)+U(13,101,t)*(8.81*Z(.009*e,.009*t)+.056*t)}function kh(e,t){if(e<1180||t<11)return 0;let n=.69*Sh(e,1247+.128*t,44)+.844*Sh(e,1358+.113*t,49)+Sh(e,1551+.082*t,47)+.58*Sh(e,1621-.092*t,42)+.776*Sh(e,1744+.117*t,71)+Sh(e,2007+.18*t,49)+Sh(e,2172+.061*t,47);if(n<.022)return 0;let r=wh(e)-t,i=U(.022,.946,n)*U(11,41,t)*U(1180,1217,e)*U(36,0,r);if(!i)return 0;let a=t-.434*e+3.8*Z(e*.052,t*.065)+1.23*Z(e*.194,t*.23),o=Z(.058*a,.017*e)+.271*Z(.106*a,e*.044),s=Z(.163*a,e*.088),c=Z(.024*a,.013*e),l=U(.094,.762,c+.723*o+.157*s),u=U(.027,.241,-o+.164*s),d=Z(.234*a+.24*s,.062*e),f=U(.213,.718,s+.297*d),p=(Z(.34*e,.294*t)+.371*Z(.77*e,.73*t))*(.253+1.148*u+.348*l),m=4.15*l+1.08*c+1.13*s+2.04*f+.83*d-u*(1.37+.813*o)+1.41*o;return i*(p*.84+Math.max(.34*m,m))}function Ah(e,t){let n=U(530,640,e),r=.104*Z(e*.53,t*.43)+.043*Math.sin(e*.26-t),i=(.175+.031*Z(e*.027,t*.049))*(1+-.36*Sh(e,1063,57)+.547*Sh(e,1165,94)+.88*Sh(e,1392,116)),a=.197*Z(e*.13,t*.096)+.152*Z(e*.15,t*.44),o=.79*Z(e*.012,t*.014)+.31*Z(e*.028,t*.021)+.97*Math.cos(.014*e+.021*t),s=Sh(e,1271,54)+.94*Sh(e,1357,47),c=Sh(e,1398,24)+.61*Sh(e,1189,43)+.47*Sh(e,1739,36),l=4.03*s-4.63*c+2.45*Sh(e,1621,86)+2.09*Sh(e,2022,73),u=Sh(e,1581,29)+.449*Sh(e,1713,39)+1.28*Sh(e,2102,37),d=.023*t+2.63*Z(e*.009,t*.007)+1.35*Z(e*.014,t*.012),f=-.37*Sh(e,1254+.19*t,42)*U(15,37,t)+4.96*Sh(e,1656-.19*t,83)*Sh(t,192,84)+6.06*Sh(e,1352+.071*t,22)*Sh(t,97,39)+7.32*Sh(e,1674+.048*t,46)*Sh(t,356,132)+7.9*Sh(e,2033+.47*t,59)*Sh(t,81,63)+21.4*Sh(e,2164+.37*t,127)*Sh(t,278,178)+31*Sh(e,2510-.33*t,146)*Sh(t,136,131),p=U(609,628,e)*U(714,668,e);return-.064-kh(e,t)-p*U(.14,3.17,t)*(.24+.224*Math.min(t,4))+U(.14,2.3,t)*(r+.226-.34*n)+U(1,8,t)*a-n*i*Math.min(25,t)*U(.89,5.1,t)+U(6,42,t)*o+U(7,34,t)*(l+f)-U(1.8,15,t)*(2.95*Sh(e,1484,58)+1.73*Sh(e,1646,73)+2*Sh(e,1739,35))+U(1.3,9,t)*Sh(e,901,43)*(.183-.051*Math.min(t,23)+.18*Z(e*.094,t*.12))+U(32,165,t)*(d-8.26*u-1.64*Sh(e,1399,81))-U(117,313,t)*10.2*Sh(e,1687,74)-U(89,218,t)*(13.63*Sh(e,2158+.073*(t-372),28)+12.16*Sh(e,2192-.02*(t-493),52)*U(385,516,t))}function jh(e,t){return[(e-992+.247*t+6.2*Math.sin(t*.034+e*.009))/76,(t+.088*e+6.8*Math.sin(e*.042))/64]}function Mh(e,t,n){let[r,i]=jh(e,t),a=Math.floor(r),o=Math.floor(i),s=Th(a,o),c=Th(a+1,o-4),l=Z(.043*e,.068*t),u=Th(a-4,o+1)*1.034,d=e*Math.cos(u)+t*Math.sin(u),f=Z(d*.334+l*.21,e*.016),p=Math.min(Math.abs(Math.round(r)-r),Math.abs(Math.round(i)-i)),m=U(.06,.184,p),h=(.54*f+.43*Math.sin(d*1.14+l*.59))*(.017+.021*c)*m,g=.935+.138*l+s*.203+h,_=.058*Z(e*.144,t*.096)+.148*s,v=(1-.411*(U(3,13,t)*U(.381,.924,Eh(e,t)+.26*Z(e*.451,t*.217))))*wd(1,g*(.517+.483*U(0,.048,p)),U(1,15,t))*n,y=m*U(13,54,t)*c;return[v*(.934+_+y*.153),v*(.941+.076*s),v*(.897-_*.5-.183*y)]}function Nh(e,t,n,r,i){let a=new Lp,o=new Lp,s=Ed(29823+t),c=K(0xcfccc2).multiplyScalar(1.926),l=K(0xa6aa93);function u(e,r,i){let u;for(let d=0;d<=e;d++){let[e,f]=r(d),p=Z(e*.025+2.41,f*.019)+.166*Z(e*.093,f*.115),m=wh(e)-f-11*U(.215,3.48,Math.abs(kh(e,f)));if(f<8.2||m<1.6||e<t-.75||e>t+n+.75||p<-.649){u=void 0;continue}let h=-tf(e)-f,g=Ah(e,f),_=Z(e*.42,f*.36);if(u&&Math.abs(g-u.p)>.817){u=void 0;continue}let v=U(8.2,13.5,f)*U(1.6,9,m)*U(-.649,-.244,p),y=(.586+.282*_+.261*Z(e*.12,f*.082))*v-.073,b=W(e,h,g-1.35),x=W(e,h,g+y),S=W(e+i*.69,h+.69*(1-i),g+y-.06),C=W(e+i*.69,h+.69*(1-i),g-1.35),w=v*U(-.77,.568,Z(e*.058+14,f*.042)+Z(e*.364,f*.272)*.258);if(v>.14){let t=.866+.655*w,n=Z(e*.033,f*.048)>.697;for(let r=0;r<3;r++){let a=.352*e+2.09*r,c=(.742+s()*.657)*t,l=c*Math.cos(a),u=c*Math.sin(a),d=g-.324,f=.33+(s()-.5)*1.76,p=W(e+f*i,h+f*(1-i),d),m=y+.642*v+1.051*w*(.458+.575*s()),_=(e,t)=>[p[0]+e*l+.19*t,p[1]+t,p[2]+e*u-.326*t],b=K(n?0xc1af8a:0xa4a390);b.multiplyScalar(.661+.37*s()),o.quad(_(-1,0),_(1,0),_(1,m*.949),_(-1,m*1.06),b,.496,.496,n?.502:.002,.502,b.clone().multiplyScalar(.274))}}let T=w*(.166+.174*Z(e*.368,f*.252)),E=W(e+i*.33,h+.33*(1-i),g+y+.064+T);if(u){let e=c.clone().multiplyScalar(1.171+.676*_),t=K(0xb8b68e).lerp(K(7896388),w).multiplyScalar(1+.53*_);a.quad(u.a,b,x,u.b,e,.62,.73,d*.62,0,l),a.quad(u.c,S,C,u.e,l,.62,.73,d*.62,0,e),a.quad(u.b,x,E,u.d,t,.64,.58,d*.64,0,e),a.quad(u.d,E,S,u.c,e,.64,.58,d*.64,0,t)}u={a:b,b:x,c:S,d:E,e:C,p:g}}}let d=10;for(let e=0;e<=n;e+=3)d=Math.max(d,wh(t+e));for(let e=1;e<12;e++)u(n,n=>{let r=t+n;return[r,e*64-.088*r-6.8*Math.sin(r*.042)]},0);for(let e=Math.floor((t-1008)/76);e<=Math.ceil((t+n-960+d*.25)/76);e++)u(Math.ceil(d),t=>{let n=e*76+992-.247*t;for(let r=0;r<3;r++)n+=(e-jh(n,t)[0])*76;return[n,t]},1);a.add(e,r,!0),o.add(e,i,!0)}var Ph=[];function Fh(e){let t=2*e;if(Ph[t]===void 0){let n=19.91+4.89*Math.sin(e*.055)+3.97*Z(e*.023,54)+9.3*Sh(e,1242,64)+11.52*Sh(e,1646,157)+U(1910,2150,e)*(19.51+10.81*Z(e*.029,611)),r=0;for(let t=-24;t<=24;t++){let i=t*n/24;r=Math.max(r,wh(e+i)+Math.sqrt(Math.max(0,n*n-i*i)))}Ph[t]=r+2.7*Z(e*.081,17)+1.74*Z(e*.32,12)}return Ph[t]}function Ih(e,t){let n=wh(e),r=Fh(e)-n,i=Math.sin(t*Math.PI),a=Z(.091*e,t*5)*1.65+Z(e*.37-t,9*t)*1.19,o=U(1161,1296,e),s=Sh(e,1252,106),c=n+r*t+i*(.741*a+o*(1.88*Z(.053*e,t*4)+1.137*Z(.118*e-t,3*t))),[l,u,d]=W(e,-tf(e)-c,Ah(e,n)+kh(e,n)),f=.83*l+.56*d,p=.83*d-.56*l,m=Math.max(2.23,u-hf),h=Z(f*.079,p*.067)+.38*Z(p*.18,f*.197),g=Z(p*.016,f*.009),_=f*.137+t*(1.13+g*1.17)+1.02*g-.363*h,v=Z(_,p*.041)+.78*Z(_*1.87,p*.197),y=Z(f*.35+.07*p+t*1.9,p*.48)+.43*Z(f*.78+t*4,p*.32),b=Math.max(0,1-Math.abs(v+.52)*4.14),x=U(0,.14,t),S=Z(p*.094+1.7*t,f*.147-t*2.58),C=Z(p*.26+3.6*t,f*.223+t*5.41),w=_*.389+.566*Z(.023*f,.021*p)-t*(1.724-.73*g)+h*.41+.107*S,T=w-Math.floor(w),E=Z(p*.031,f*.024),D=(.041+.091*U(-.47,.72,E+h))*(U(.016,.142,T)-U(.142,.996,T)),O=Z(f*.05-t*(1.11+g)+1.83*g,p*.037)+.157*C,k=U(-.21,.417,E+.137*h+.34*g),A=wd(wd(t**1.92,wd(t,U(0,.63,t),.86*k),U(-.417,.624,O+.79*E)),t**(1.12+.36*g),.201+.24*s)+i*(D-.038+h*.046+v*.033+.071*b+.091*O-.047*S)+o*i*(.106*Z(.032*f+.089*p-2.6*t,p*.023)+.049*C),j=U(0,.281-.176*k,t),M=U(.49,.79,t)*k*(1-U(.881,1,t)),N=kh(e,c),P=u-(m+1.79)*Math.max(A,.43*t)*(.27+.73*j)-N*(1-U(.681,1,t)),F=U(1489,1513,e)*U(1593,1567,e)*U(19,38,c)*U(273,229,c),I=U(1961,1983,e)*U(2045,2014,e)*U(17,37,c)*U(164,132,c),ee=U(1214,1238,e)*U(1309,1283,e)*U(19,38,c)*U(132,114,c),te=F+I+ee,ne=0;if(te){let r=ee?c+1.39*(e-1252):c-(F?1.68:2.24)*(e-(F?1520:1990)),i=ee?1225+.408*c+Math.max(0,10-.77*Math.abs(c-59))-Math.max(0,5-.714*Math.abs(c-84))+Math.max(0,4.5-.689*Math.abs(c-97)):F?Math.min(1529+.065*c,1496+.48*c)-Math.max(0,11-.63*Math.abs(c-57))+Math.max(0,12-.77*Math.abs(c-87))+Math.max(0,17-.61*Math.abs(c-163))+.32*Math.max(0,c-181):1968+.341*c+Math.max(0,8.76-.713*Math.abs(c-55))-Math.max(0,7.5-.31*Math.abs(c-104)),a=Z(r*.055,.024*e),o=Z(r*.215,.076*e)+.24*Z(.736*r,.196*e),s=1-U(1.9,7.3,Math.abs(r-(ee?71:105)+o)),l=(ee?.064:F?.043:.032)*r+.19*a+.065*o,d=l-Math.floor(l),f=Math.min(d*1.48,(1-d)*3.46)-.537,p=e-i+1.233*a+.67*o-(ee?5.465:10.24)*s+(ee?4.27:3.48)*f,h=U(76,161,c)+.245*a-.53*ee,g=u-.034*(c-n)+.465*a+.312*o+1.233*f,_=hf+.52+.142*p+2.31*a+.573*o,v=(ee?.413:F?.232:-.269)*c+2.38*Z(.043*r,42),y=p+v*.124,b=hf+m*.451+y*(1.367+.576*h+.135*o),x=hf+m*.403+3.74*Math.sin(v*.31)+.317*y+a,S=Math.min(b+4.41,x),w=Math.min(g,Math.max(_,b,S))-(.283+.55*ee)*N,T=te*U(0,.136,t)*U(1,.867,t);P=wd(P,w,T),ne=T*U(.742,-.09,g-w+.625*C+1.17*f)}let re=wd(P,hf+.317+1.093*h,M*(1-te))+x*(y*.617+v*.338+h*.353+C*.516)*(1-.57*te),ie=1-U(.011,.223-.126*k+.086*s,t+(.176*v+.135*h)*j),ae=1-U(.051,.544,t-.053*s+.34*E+.043*te+.104*h+.18*v-.067*y-.094*S-.066*Z(f,e)-.238*O),oe=(.829-.125*h+.079*y+.108*C+.081*Z(.92*f,c))*(1-.082*i-.61*b-.461*U(.016,.177,D)-.317*U(.18,.93,O));return{pos:[l,re,d],light:oe,moss:ae-.44*U(.1,4,Math.abs(N)),turf:Math.max(ie,ne)}}var Lh=`
  uniform highp sampler2DShadow reliefDepth;
  uniform float clock;
  varying vec3 seaShadow;
  float daylight(){
    if(any(greaterThan(abs(seaShadow-.5),vec3(.499))))return 1.;
    return texture(reliefDepth,seaShadow-vec3(0.,0.,.000137));
  }
  varying vec3 pos;
  varying float shore;
  float hash(vec2 p){
    vec3 q=fract(p.xyx*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float value(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
      mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
  float swell(vec2 p){
    return value(p+vec2(.31,-.56)*clock)+.51*value(p*2.37-.53*clock)+.28*value(p*5.66+.33*clock);
  }`,Rh=`uniform mat4 terrainMatrix;
  varying vec3 seaShadow,pos;
  varying float shore;
  void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    pos=p.xyz;shore=uv.y;
    seaShadow=.5+.5*(terrainMatrix*p).xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`;function zh(e,t){let n=new jo({uniforms:{clock:e,...pm,...Km,toSun:{value:gm},sky:{value:t}},vertexShader:Rh,fragmentShader:Lh+qm+`
    uniform sampler2D sky;
    uniform vec3 toSun;
    ${vm}
    // Resolve sunlit crests in world space. The projected footprint
    // expands quickly towards the horizon, where glints merge into haze.
    float sparkle(vec2 p, float phase){
      vec2 cell=floor(p),f=fract(p)-.5;
      float strength=hash(cell+phase);
      vec2 center=vec2(hash(cell.yx*.7+3.41),hash(cell*.47+1.89))-.5;
      vec2 rel=f-center*.618;
      rel.x+=.129*rel.y;
      rel.y+=sin(clock*3.93+strength*29.)*.082;
      float d=length(rel*vec2(1.,1.71));
      float radius=.026+.143*strength*strength*strength;
      vec2 fw=fwidth(p);
      float size=.327*min(1.,length(fw));
      float lit=1.-smoothstep(.011,radius+size,d);
      float fade=radius/(radius+size*.57);
      // Unresolved glints merge into the sheen of the water. Retain
      // their average luminance instead of flashing single distant cells.
      fade*=mix(1.,fade, smoothstep(.16,1.05,length(fw)));
      return lit*fade*(.237+.763*strength)*(.45+.55*abs(cos(clock*2.88+phase+strength*84.)));
    }

    void main(){
      if(pos.z>-527. && pos.x>-260.)discard;
      vec3 d=pos-cameraPosition;
      float dist=length(d);
      vec2 p=pos.xz;
      vec2 wave=vec2(.82*p.x-.57*p.y,.57*p.x+.82*p.y);
      // Wind streaks group the small reflecting facets into long runs.
      // At a grazing angle several wavelets contribute to the same pixel.
      vec2 path=wave*vec2(.0135,.052);
      float cloud=value(p*.0056+clock*.004);
      float spray=value(path+.012*clock+cloud*.61);
      float chop=swell(wave*vec2(.041,.195)+spray*.32);
      float n=swell(wave*vec2(.284,.858)+chop*.37);
      float t=value(p*.027+clock*.012);
      float footprint=length(fwidth(wave));
      float spread=smoothstep(.935,18.,footprint);
      float wind=smoothstep(.166,.773,.24*chop+.774*spray-.14*t);
      float shoreWind=value(path*.39+2.31);
      float roughness=clamp(.496+.777*wind-.54*cloud+.311*(shoreWind-.5),.17,1.);
      vec2 ray=normalize(d.xz);
      // The rough water broadens the reflected solar disc and stretches
      // it across the bay, especially on the windward faces.
      float alignment=dot(ray,normalize(toSun.xz));
      float axis=max(alignment,0.);
      // Light scattered by wave faces outside the narrow specular lobe.
      float scatter=smoothstep(-.18,.76,alignment);
      float sunTrail=.001+.074*scatter*scatter+1.08*pow(axis,mix(36.,14.,roughness));
      float sun=daylight()*sunshine(pos);
      vec3 waterN=normalize(vec3(.076*(chop-.91),1.,.138*(n-.91)));
      vec3 reflection=reflect(d/dist,waterN);
      float litSky=texture2D(sky,skyUv(reflection)).g;
      float cumulus=smoothstep(.305,.547,litSky)*smoothstep(.009,.046,reflection.y);
      float shafts=smoothstep(.27,.757,value(vec2(3.4*ray.x-5.6*ray.y,cloud*.65-spray*.22)));
      vec2 drift=p+vec2(.093,-.34)*clock+.186*chop;
      float fine=sparkle(drift*vec2(1.34,.23),8.13);
      float medium=sparkle((drift+17.54)*vec2(.673,.121),.941);
      float wide=sparkle((drift+49.61)*vec2(.294,.069),3.7);
      float glare=mix(1.865*fine,medium*1.234,smoothstep(93.,378.,dist));
      glare+=mix(.341*medium,.686*wide,smoothstep(287.,534.,dist));
      float band=smoothstep(.864,1.243,n+.29*wind-.226*cloud+.221*shafts);
      glare*=.024+band*(.047+2.736*shoreWind)*(.29+.923*smoothstep(.073,.84,spray));
      float shimmer=smoothstep(1.241,1.55,chop*.71+.31*n);
      vec3 blue=vec3(.061,.156,.237);
      vec3 base=mix(vec3(.033,.205,.217),blue,smoothstep(41.,216.,dist+t*64.));
      base*=.378+.29*t+n*.283+.238*chop+.193*wind;
      vec3 swellColor=vec3(.126,.247,.357)*(.912+.155*cloud);
      base=mix(base,swellColor,smoothstep(143.,1608.,dist));
      base+=vec3(.236,.292,.319)*shimmer*(1.-smoothstep(206.,763.,dist));
      float facing=clamp(-d.y/dist,0.,1.);
      float fresnel=.021+.979*pow(1.-facing,5.);
      float gleam=glare*mix(12.73,6.81,spread)*roughness*(.016+2.22*sunTrail+.112*cumulus)
        *(.322+chop*.86)*(.098+1.946*shafts)*(.39+1.31*fresnel);
      base+=sunTrail*vec3(.043,.052,.055)*(.31+.75*roughness)+pow(axis,18.)*vec3(.135,.122,.114)*smoothstep(300.,1706.,dist);
      base+=vec3(.086,.104,.132)*cumulus*(.42+.58*fresnel)*(1.-smoothstep(140.,936.,dist));
      base+=vec3(.024,.034,.036)*wind*spread;
      base*=mix(vec3(.612,.688,.777),vec3(1.),sun);
      base+=vec3(1.,1.04,1.13)*mix(.083,1.,sun)*gleam*(1.-smoothstep(337.,1126.,dist));
      base=mix(base,vec3(.415,.567,.771),.51*smoothstep(345.,1724.,dist)+.49*smoothstep(1448.,4842.,dist));
      gl_FragColor=vec4(base,1.);
    }`}),r=new gi(new go(1e4,1e4),n);return r.rotation.x=-Math.PI/2,r.position.set(0,hf,-1100),r}function Bh(e){return new jo({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:e,...pm,...Km},vertexShader:Rh,fragmentShader:Lh+qm+`
      void main(){
        // Swell advances along the same wind as the open sea. Only the
        // section over a shallow shelf curls, leaving streaks in the wash.
        vec2 wave=mat2(.82,.57,-.57,.82)*pos.xz;
        float set=value(wave*vec2(.031,.019)+.021*clock);
        float chop=swell(wave*vec2(.076,.162));
        float detail=swell(wave*vec2(.448,.871)+chop*.481);
        float run=value(wave*vec2(.080,.044)+vec2(.042,-.057)*clock+chop*.193);
        float beach=shore+.207*(chop-.91)+.239*(run-.56)+.29*(set-.61);
        float phase=.879*wave.y+2.16*clock+chop*2.52+3.43*run;
        float tide=.5+.5*cos(phase);
        // The lip breaks first on projecting rock. Farther out,
        // separate lines of white water dissolve into patches of spume.
        float surge=smoothstep(.138,.571,beach+.091*tide);
        float broken=.626*chop+.564*detail+.241*tide+.529*run+.247*set;
        float front=smoothstep(.48,.92,tide+.227*(run-.48));
        float foam=smoothstep(1.736,2.267,broken+.44*beach+.184*front);
        float lace=smoothstep(.338,.715,run+.226*chop-.171*set);
        float a=surge*(.278+.712*foam)*smoothstep(.209,.524,run+.247*shore);
        vec3 spray=mix(vec3(.038,.232,.285),vec3(1.42,1.594,1.769),foam*(.473+.527*lace));
        spray*=mix(vec3(.416,.515,.673),vec3(1.),daylight()*sunshine(pos));
        float mist=smoothstep(236.,1217.,length(pos-cameraPosition));
        gl_FragColor=vec4(mix(spray,vec3(.54,.702,.843),mist*.819),a);
      }`})}var Vh=`
  uniform sampler2D grass,detail;
  vec3 turfAt(vec2 uv,sampler2D soilMap,sampler2D scree,out vec2 reliefN){
      vec2 drift=texture2D(detail,uv*.133).rg;
      vec2 tile=uv+.541*drift;
      vec3 base=texture2D(soilMap,tile).rgb;
      vec3 fine=texture2D(grass,uv*6.7).rgb;
      vec3 leaf=texture2D(detail,uv*5.3).rgb;
      vec3 second=texture2D(soilMap,mat2(.354,.579,-.579,.354)*tile).rgb;
      float grassPatch=smoothstep(.018,.163,second.g-base.b*.46);
      float moss=dot(base,vec3(.2,.706,.094));
      vec3 clump=mix(base,vec3(moss)*vec3(.859,1.073,.405),.512+.209*grassPatch);
      vec3 c=clump*vec3(.882,1.092,1.184)*(.48+fine.g*1.933+leaf.y*1.194+.116*grassPatch);
      vec3 broken=texture2D(scree,uv*1.42).rgb;
      float outcrop=smoothstep(.099,.185,second.r+leaf.b*.32-base.g*.18);
      float soil=texture2D(soilMap,uv*.249+.643*drift).g;
      float gorse=texture2D(grass,mat2(.92,.39,-.39,.92)*uv*1.81,-.341).g;
      c=mix(c,broken*vec3(.83,.899,.932),outcrop*(.164+.261*smoothstep(.15,.257,soil)));
      reliefN=clamp(vec2(gorse-base.g,fine.g-second.g),-.17,.17);
      return c*clamp(.863+soil*.938+gorse*.733,.57,1.537);
  }
`;function Hh(e){let t=new Fo({map:e.cliff,vertexColors:!0,side:2});return t.onBeforeCompile=t=>{mm(t),t.uniforms.sward={value:e.field},t.uniforms.grass={value:e.grass},t.uniforms.detail={value:e.lawn};let n=`varying vec3 cliffPos, cliffN;
`;t.vertexShader=n+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      cliffPos=position;cliffN=normal;`),t.fragmentShader=`uniform sampler2D sward;
`+Vh+n+t.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 w=pow(abs(cliffN),vec3(4.));
      w/=max(.0001,w.x+w.y+w.z);
      // Project the scan at a fixed scale on each exposed plane.
      // Dip each set of joints by rotating the scan, without stretching
      // its fractures down the steep walls of the coves.
      vec3 p=cliffPos*.115;
      mat2 dip=mat2(.906,.423,-.423,.906);
      vec3 c=texture2D(map,dip*p.zy,-.57).rgb*w.x
        +texture2D(map,p.xz,-.41).rgb*w.y+texture2D(map,transpose(dip)*p.xy,-.57).rgb*w.z;
      // Local folds turn the exposed seams across a headland. Their
      // spacing carries through the wave-cut platforms at the water.
      float strike=dot(cliffPos.xz,vec2(.83,.56));
      float crossDip=dot(cliffPos.xz,vec2(.56,-.83));
      float fold=sin(.046*strike+.013*crossDip)+.418*cos(.029*strike-.071*crossDip);
      float bedslope=.86*fold+.173*sin(.245*strike-.068*crossDip);
      vec2 uv=vec2(.87*cliffPos.x-.49*cliffPos.z+.29*cliffPos.y,
                  -.87*cliffPos.z-.49*cliffPos.x-.182*cliffPos.y)/13.32;
      vec2 reliefN;
      vec3 g=turfAt(uv,sward,map,reliefN);
      float chips=texture2D(map,vec2(p.x+.64*p.z,p.y-.31*p.x)*3.76,-.48).g;
      float spray=smoothstep(${hf.toFixed(2)},${(hf+3.43).toFixed(2)},cliffPos.y+chips*1.93);
      float layer=strike*.061+.258*cliffPos.y+.871*bedslope+.61*sin(.069*crossDip);
      float beds=texture2D(map,vec2(layer*.156,crossDip*.039+.024*cliffPos.y),-.55).r;
      float seam=texture2D(map,vec2(layer*.498+chips*.074,crossDip*.072+.043*cliffPos.y),-.49).g;
      float chalk=smoothstep(.308,.425,1.15*beds+.247*seam+.385*chips+.027*fold);
      float moss=clamp(vColor.g*.681+smoothstep(.685,.927,abs(cliffN.y))*.577
        +.182*(chips-.159)+.213*(beds-.171)-chalk*.571,0.,1.);
      float joint=smoothstep(.062,.252,dot(c,vec3(.227,.686,.087))+.27*chips);
      float cut=smoothstep(.121,.236,beds+.413*chips-.192*seam);
      float strata=smoothstep(.027,.151,abs(fract(layer+.426*chips)-.521));
      vec3 dry=mix(c,vec3(dot(c,vec3(.28,.56,.16))),.86)*vec3(1.853,1.844,1.888);
      dry*=(.782+.47*chips+.176*joint)*(.217+.783*spray);
      dry=mix(dry,dry*1.024+vec3(.034,.031,.027),chalk*spray);
      dry*=mix(vec3(.815,.911,1.01),vec3(1.067,1.01,.934),smoothstep(-1.,1.,fold));
      dry*=.342+.413*smoothstep(.068,.226,seam)+.264*cut+.568*strata;
      vec3 fresh=mix(max(vec3(.007),dry*1.17/(.916+.641*dry)-.016),g*vec3(.922,1.,.974),moss*spray);
      diffuseColor.rgb*=mix(fresh*max(.118,vColor.r),g*vec3(.757,.781,.706),vColor.b*smoothstep(.281,.794,abs(cliffN.y)));`).replace(`#include <color_fragment>`,``).replace(`#include <normal_fragment_begin>`,`
        #include <normal_fragment_begin>
        vec3 planeN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
        vec3 grassN=mat3(viewMatrix)*vec3(reliefN.x,0.,reliefN.y);
        normal=normalize(mix(normal,planeN,.923-.668*moss)+grassN*max(moss,vColor.b));
      `)},t}function Uh(e,t,n){let r=Ed(8621),i=()=>2*r()-1,a=new Lp,o=new Lp;function s(e,t,n,r,i,s){let c=[];for(let o=0;o<=13;o++){let l=o/13;for(let u=0;u<=26;u++){let d=G*u/26,f=Math.cos(d),p=Math.sin(d),m=Z(3*f+s-l*.39,2.67*p+s+l*.74),h=Z(f*7+2*l,p*7-3*l),g=1+.436*m+.179*h,_=(1-l)**(.417+.198*Z(s,5))*(1-.234*U(.47,.62,l+.139*m)),v=e+n*(.926*f*g*_+i*l),y=t+n*(p*g*_+.26*l),b=hf+r*(-.24+(1.14+(.24*h+.19*m)*_)*l+.141*f*_),x=a.vertices.length/3;a.vertex([v,b,y],[.54+.253*m+.156*h,.041,0],f,l),o&&u&&a.index.push(x-26-2,x-26-1,x,x-26-2,x,x-1),!o&&u<26&&c.push([v,y])}}let l=(n,r)=>[e+(n[0]-e)*r,hf+.14,t+(n[1]-t)*r];for(let e=0;e<26;e++){let t=c[e],n=c[(e+1)%26];o.quad(l(t,1.94),l(n,1.94),l(n,.374),l(t,.374),[1,1,1])}}for(let[e,t,n,a]of[[1233,111,4.25,2.94],[1272,143,6.5,3.77],[1495,367,15,13.72],[1464,386,7.5,4.4],[1548,367,11,9.84],[1694,488,13,7.1],[1814,233,9,8],[1519,135,9.7,6.7],[1514,102,5.2,3.9],[1531,232,14.4,6.3],[1554,288,10.6,9.44],[2024,188,9.5,11.2],[2056,227,6.8,6.4],[2153,357,12.5,9.4],[2110,290,6.3,5.7],[2023,199,6.6,4.31],[1998,156,4.17,3.03],[915,127,3.79,3.2],[809,76,4.3,3.75],[2244,493,14,8.4]]){let[o,,c]=W(e,-t-tf(e));s(o,c,n,a,.471+.253*Z(e,t),r()*100);for(let e=0;e<12;e++){let t=G*e/12,l=n*(.77+1.47*r()),u=.084+.45*r()**1.53;s(o+Math.sin(t)*l,c+Math.cos(t)*l,n*u,a*u*(.8+.44*i()),.23+.29*i(),r()*100)}}for(let e=0;e<47;e++){let[e,,t]=Wh(796*r(),.922),n=4+16*r()**2;s(e+12*i(),t+13+i()*31,n,1.53+n*.481,.64,r()*100)}a.add(e,t,!1,!1),o.add(e,n,!1,!1)}function Wh(e,t){let n=U(0,35,e)*U(796,653,e),r=Z(e*.011,22),i=Z(e*.042,t*.79)+.55*Z(e*.157,t*6),a=(17.24+9.54*Sh(e,114,89)+34*Sh(e,495,137)+6.79*r+3.19*i)*n,o=.46+.09*r,s=Math.abs(t-o)/(t<o?o:1-o),c=Z(e*.113+t*.57,t*12)+.631*Z(e*.274,t*30),l=Z(e*.031-2.45*t,.007*e+t*.97),u=U(.417+.17*l,.886+.072*r,s+.078*i+.037*c),d=U(.24,.638,s),f=-314-e+i*4.604+d*(6.164*l+2.423*c),p=-1676+.298*e+.14*a+r*53+(t-.5)*(193+44*r)*Math.sqrt(n)+i*9+d*(23*l+5.328*c)+36*Sh(e,153,38)-23*Sh(e,92,44);return[f,hf-4.46+a*(1-.21*s-.757*u)+(1+1.47*d)*i+n*d*(7.32*l+4.42*c)-9*U(.89,1,s),p,.462+.137*i+.098*c+.173*l,.286+.318*r,U(.699,.401,s+.101*i+.213*l)]}function Gh(e){return new gi(Rp(52,636,(e,t,n)=>{let[r,i,a,o,s,c]=Wh(n*796,t);e.vertex([r,i,a],[o,s,c],t,n)}),e)}function Kh(e,t,n,r){let i=new Lp,a=0,o=0,s=0,c=0;for(let e=0;e<=2*r;e++){let t=n+e*.5,l=Fh(t),u=l-wh(t),d=Math.max(t>=1440&&t<=2304?86:45,Math.ceil(u/.86)),f=i.vertices.length/3;for(let n=0;n<=d;n++){let a=n/d,{pos:o,light:s,moss:c,turf:l}=Ih(t,1-a);i.vertex(o,[s,c,l],a,e/(2*r))}if(e){let e=0,t=0;for(;e<o||t<d;)e<o&&(t===d||s-(e+.5)*c>=l-(t+.5)*u/d)?(i.index.push(a+e,a+e+1,f+t),e++):(i.index.push(a+e,f+t+1,f+t),t++)}a=f,o=d,s=l,c=u/d}i.add(e,t,!1,!1)}function qh(e,t,n){let r=Hh(t),i=Bh(n);e.add(zh(n,t.sky),Gh(r)),Uh(e,r,i);let a=Ed(70813),o=new No({map:t.cliff,color:8685450,roughness:.594}),s=[];for(let e=0;e<4;e++){let t=new mo(1,2),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=.8+.19*Math.sin(8.7*r+3*i+3*e+a)*Math.sin(5.1*a-3.7*i+e);n.setXYZ(t,r*o+.46*i,Math.min(.67+.11*e,i*o+.53*r),a*o)}t.computeVertexNormals(),s.push(t)}for(let t=432;t<Sd-1;t+=72){let n=Math.min(Sd-t,72);Kh(e,r,t,n);let c=Rp(9,n*2,(e,n,r,i,a)=>{let o=t+a*.5,s=32+14*Z(.07*o,26)+4.54*Math.sin(o*.231)+12*Z(.019*o,58)+6*Z(.267*o,8),[c,,l]=W(o,-tf(o)-Fh(o)+12-(1-n)*(s+12));e.vertex([c,hf+.157,l],[1,1,1],r,n)});e.add(new gi(c,i));let l=new Lp;for(let r=0;r<4;r++){let i=new Oi(s[r],o,37);for(let e=0;e<37;e++){let o=t+.5*Math.floor(a()*2*n),s=a()**3*(11+23*(1+Z(o*.029,74))),[c,,u]=W(o,-tf(o)-Fh(o)+7-s),d=.81+a()*.44,f=.28+a()**3*(3.42+2.13*Z(o*.033,9))+(e===0&&r===2?3.3:0),p=new nn().makeRotationFromEuler(new pn(.31*a(),d,.29*a()));p.scale(new V(f*1.31,f*.79,f*1.66)).setPosition(c,hf-f*(.14+.31*a()),u),i.setMatrixAt(e,p),i.setColorAt(e,K(0xd9d5d2).multiplyScalar(.66+a()*.69));let m=(e,t)=>[c+f*Math.cos(e)*t,hf+.115,u+f*Math.sin(e)*t];for(let e=0;e<9;e++){let t=e*G/9,n=t+G/9;l.quad(m(t,2.084),m(n,2.084),m(n,.29),m(t,.29),[1,1,1])}}e.add(i)}l.add(e,i,!1,!1)}}function Jh(e){let[[t,n],[r,i],[a,o]]=Ad,s=e=>Ud(e).map(([e])=>`abs(y-`+e.toFixed(2)+`)`).reduce((e,t)=>`min(`+e+`,`+t+`)`),c=new No({map:e.road,normalMap:e.roadN,normalScale:new B(.508,.508),roughness:.799,vertexColors:!0}),l=e=>({value:Array.from({length:3},()=>new e)}),u=l(Zt),d=l(Zt),f=l(B),p=l(B),m=l(V),h=l(V),g=l(V),_={value:new Float32Array(3)},v={value:-1},y={value:new V},b={value:new V};function x(e,t){for(let[n,r]of e.rivals.entries()){let{rear:e,front:i,slider:a,pipe:o,can:s}=t[n];u.value[n].set(r.x,r.s,r.wheelLift,Math.sin(r.lean)),_.value[n]=r.vx/Math.max(1,r.v)+If(r),d.value[n].set(e.x,e.y,i.x,i.y),f.value[n].set(-e.z,-i.z),p.value[n].set(r.load-r.frontLoad,r.frontLoad),m.value[n].copy(a),h.value[n].copy(o),g.value[n].copy(s),t[n].leftCan&&(v.value=n,y.value.copy(t[n].leftPipe),b.value.copy(t[n].leftCan))}}return c.onBeforeCompile=c=>{c.uniforms.shadowDisk={value:sm},Object.assign(c.uniforms,om,{broad:{value:e.broad},patches:{value:e.damage},riders:u,treads:d,bases:f,loads:p,angles:_,knees:m,pipes:h,cans:g,twin:v,leftPipe:y,leftCan:b}),c.vertexShader=`uniform mat4 lights[3]; uniform vec2 tiles[3]; varying vec3 rays[3]; attribute vec3 crossing; varying vec3 service;
`+c.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        service=crossing;
        vec4 world=modelMatrix*vec4(transformed,1.);
        for(int i=0;i<3;i++)rays[i]=(lights[i]*world).xyz*vec3(.25,.25,.5)+vec3(tiles[i],.5);
      `),c.fragmentShader=`uniform highp sampler2DShadow motorDepth;
      uniform vec2 shadowDisk;
      varying vec3 rays[3]; uniform vec2 tiles[3];
      varying vec3 service;
      uniform sampler2D broad, patches;
      uniform vec4 riders[3],treads[3];
      uniform vec2 bases[3],loads[3];
      uniform vec3 knees[3],pipes[3],cans[3];
      uniform float angles[3];
      uniform int twin;
      uniform vec3 leftPipe,leftCan;
      // Fraction of the diffuse sky obscured by the exhaust. Evaluate
      // the solid angle along the pipe in the local plane of the road.
      float occludePipe(vec2 p,vec3 a,vec3 b){
        vec2 axis=b.xz-a.xz;
        float t=clamp(dot(p-a.xz,axis)/dot(axis,axis),0.,1.);
        vec3 q=mix(a,b,t);
        float h=max(q.y,.058);
        vec2 d=p-q.xz;
        float r=mix(.042,.065,t);
        return r*r/(h*h+dot(d,d));
      }
      float hash21(vec2 v) {
        vec3 q=fract(v.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noiseRoad(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
                   mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);
      }
      `+c.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,cm(!1)).replace(`#include <map_fragment>`,`
      // Metre coordinates. An old, sun-bleached course of chippings
      // shows between the darker wheel tracks and newer repairs.
      vec2 p=vMapUv*3.4;
      float x=p.x,y=p.y;
      float paintOffset=(.122*sin(.39*y-1.46)+.071*cos(.195*y))*(1.-smoothstep(58.,346.,y));
      float lane=abs(x+paintOffset+.018*sin(y*.47)+.023*sin(y*.118)+.016*noiseRoad(p*.97)-.01);
      float edgeDistance=vColor.g-abs(x);
      float bend=.151*sin(.121*y)+.082*cos(.054*y)+.319*(noiseRoad(vec2(y*.057,sign(x)+8.))-.5);
      float traffic=noiseRoad(vec2(x*.83,y*.051));
      float gauge=noiseRoad(vec2(y*.035,sign(x)+5.));
      float rut=abs(abs(lane-.496*vColor.g-bend)-.653-.194*gauge);
      float track=(1.-smoothstep(.037,.398+.071*sin(.166*y)+.194*traffic,rut))*(.357+.956*traffic);
      float age=noiseRoad(p*vec2(.201,.0146)+.364);
      float wash=noiseRoad(p*vec2(.63,.137));
      float laid=noiseRoad(p*vec2(1.24,.51));
      float wave=noiseRoad(p*vec2(3.78,2.07));
      float chip=noiseRoad(p*14.);
      float coarse=noiseRoad(p*vec2(78.,61.));
      vec2 warp=vec2(.285*wash+.118*wave,.264*laid+.085*chip);
      vec3 bed=texture2D(broad,(p+.379*warp)/19.7,-.53).rgb;
      float grit=texture2D(patches,(p+warp*.46)/3.93,-.5).r;
      float rough=texture2D(patches,p*vec2(.426,.105)+warp*.041,-.38).r;
      float variation=.19*(wave-.5)+.061*(chip-.5)+.28*(grit-.066)+.009*(coarse-.5);
      float crack=.176*(laid-.5)+variation+.099*(rough-.066);
      // Full-width resurfacing, lane repairs and service trenches. Vary
      // each cut and let the oldest edges crumble beyond the saw marks.
      float lipWear=(laid-.5)*.671+.285*(wave-.5)+.251*(wash-.5)+.6*crack;
      // Short pothole repairs cluster on old pavement. Keep the cuts
      // within their own stretch of road, including worn and angled lips.
      float slice=y+.189*x+lipWear;
      float row=floor((slice+11.)/22.);
      float lengthSeed=hash21(vec2(row,31.59)),widthSeed=hash21(vec2(row,2.7));
      float seal=hash21(vec2(row,74.4));
      float halfY=.373+4.172*lengthSeed*lengthSeed;
      float across=5.54*hash21(vec2(row,11.03))-2.77;
      vec2 rect=vec2(x-across,mod(slice+11.,22.)-11.+(8.-halfY)*(widthSeed*2.-1.));
      rect.x+=.081*rect.y*(seal-.32);
      rect.y-=rect.x*(.41*seal-.012);
      vec2 size=vec2(.417+widthSeed*widthSeed*1.927,halfY);
      vec2 lip=abs(rect)-size+.317;
      float patchEdge=length(max(lip,0.))+min(max(lip.x,lip.y),0.)-.317
        +crack*(.62+1.93*seal)+(.085+seal*.274)*(wash-.5);
      patchEdge+=11.*step(.52,hash21(vec2(row,7.4)));
      // The raised repair across the crown follows the arch.
      float pitch=abs(y-${(vd-.76).toFixed(2)}+variation+.117*x)-3.79;
      patchEdge=min(patchEdge,pitch);
      float cutout=1.-smoothstep(-.068,.085,patchEdge);
      float joint=1.-smoothstep(.003,.043,abs(patchEdge));
      // Saw cuts reach the verge. A second, shorter patch surrounds
      // the casting. Both settle with the backfill under the wheels.
      float distanceToCut=abs(service.y)+service.z;
      float casing=max(abs(service.x)-.408,distanceToCut-.364);
      float crossingEdge=min(distanceToCut-.451-.142*wash,casing-.293)+.74*crack;
      float crossing=1.-smoothstep(-.039,.069,crossingEdge);
      float sealant=1.-smoothstep(.009,.071,abs(crossingEdge));
      float reach=y+5.33*sin(y*.048)+7.41*cos(y*.031)+.143*x;
      float run=floor((reach+13.)/81.);
      float side=hash21(vec2(run,15.3));
      float route=hash21(vec2(run,64.1));
      float dist=mod(reach+13.,81.)+.55*lipWear;
      float id=hash21(vec2(run+83.,41.1));
      float trenchX=(side>.51?-x:x)-1.08-route*1.39+.243*(wash-.53)+.121*(laid-.5);
      float trenchY=abs(dist-33.-9.*(side-.5))-4.-23.*route;
      float cut=max(abs(trenchX)-.254-.633*id+variation,trenchY);
      float site=smoothstep(.21,.57,route);
      float trench=(1.-smoothstep(-.126,.141,cut))*site;
      float join=(1.-smoothstep(.001,.033,abs(cut)))*site;
      float fresh=max(trench*(.39+.548*id),cutout*(1.-seal));
      fresh=max(fresh,.807*(1.-smoothstep(-.086,.126,pitch)));
      fresh=max(fresh,.81*crossing);

      // New chippings end at the edge of each roller pass. The join
      // wanders around the centre marks and splits in the older surface.
      float seamX=x+.207+.078*sin(y*.157)+.153*(wash-.46)+.47*crack;
      float stepY=y-.29*x+.469*sin(x*2.34+wash)+1.19*lipWear;
      float edgeCut=min(abs(stepY-${t})-${n},abs(stepY-${r})-${i});
      float taper=smoothstep(-.039,.072,seamX);
      float sealEdge=min(edgeCut+1.74*taper,abs(y+.14*x+lipWear-${a})-${o});
      float repair=1.-smoothstep(-.217,.348,sealEdge);
      fresh=max(fresh,repair*(.514+.429*taper));

      // A separate band of broken stone comes through on the old coast
      // lane, with a second narrower and much darker patch over the top.
      float lateral=y+.218*x+variation;
      float old=max(abs(x+1.473)-1.058,abs(lateral-1045.63)-16.05)+crack*1.325+.18*(wash-.48);
      float over=max(abs(x+1.741+.034*sin(y*1.876)+.132*(wash-.5))-.397,abs(lateral-1058.743)-2.362)+crack*.915;
      float worn=1.-smoothstep(-.033,.044,old);
      fresh=mix(fresh,.911,1.-smoothstep(-.023,.026,over));
      float saw=max(max(joint,join),1.-smoothstep(.005,.051,min(abs(over),abs(old))));
      saw=max(saw,1.-smoothstep(.004,.046,abs(sealEdge)));
      saw=max(saw,repair*(1.-smoothstep(.003,.034,abs(seamX))));
      saw*=.43+1.07*smoothstep(.25,.721,wave+.5*(chip-.5));
      float rural=smoothstep(435.,597.,y);
      float edgeBand=edgeDistance+.32*crack+.19*(laid-.5)-vColor.b*(.52+.51*wash);
      float curb=vColor.b*(1.-smoothstep(-.024,.127,edgeBand));
      fresh=max(fresh,.9*curb);
      // Different batches of chip seal run down either side of the
      // crown. At the outside edge rain rinses the tar off pale stone.
      float seam=smoothstep(-.095,.072,seamX);
      float course=noiseRoad(vec2(seam*3.8+.763,(y+3.37*x)/59.));
      float drain=1.-smoothstep(.119,.66+.53*wash,edgeDistance+.086*(laid-.5));
      float shoulderWear=rural*drain*(1.-.73*fresh);
      float loose=smoothstep(.097,.917,.41*age+.782*wash+grit-.196*track-.39*fresh+.132*rural+.22*shoulderWear);
      float breakUp=.026+.268*wash*wash+.056*sin(1.164*y)+.096*age;
      float lipWidth=edgeDistance+.069*(chip-.5)+variation+.32*(grit-.052)-breakUp;
      float rubble=1.-smoothstep(-.136,.178,lipWidth);
      float binder=noiseRoad(vec2(y*.032+seam*.71,3.873+x*.057))-.5;
      // Raised stones shed their binder first. Where that film
      // breaks up, a pale, matte bed borders darker islands of tar.
      // Stretch along the paths travelled by the tyres.
      float loss=noiseRoad(p*vec2(2.73,.448)+warp*1.39);
      float weather=.37*wash+.246*laid+.27*loss+.097*wave
        +.085*(chip-.4)+.57*(grit-.063)+.318*(rough-.065);
      float stripped=smoothstep(.546,.672,weather+.102*age-.113*track);
      float tar=1.-smoothstep(.274,.396,weather+.054*age-.036*track);
      float dried=(stripped-.301)*(.33+.48*rural+.27*age)*(1.-.63*fresh);
      float surface=mix(.072,.116,age)+.003*rural+.039*binder;
      surface-=.004*smoothstep(550.,624.,y)*(1.-smoothstep(690.,756.,y));
      surface*=1.+.211*(wash-.5)+.162*(laid-.5)+(.21+.275*rural)*(course-.5)
        -(.184+.231*age+.172*(wave-.5))*track-.128*saw;
      surface=mix(surface,.041+.076*id+.017*(wash-.5)-.012*track,trench*.798);
      surface=mix(surface,.046+.082*seal+.028*(laid-.5)-.016*track,cutout*clamp(.787-.099*seal+.341*(wash-.5),.48,.94));
      surface=mix(surface,.041+.028*wash+.013*(1.-taper)+.016*laid-.017*track,repair*(.91-.419*cutout));
      surface=mix(surface,.068+.015*(chip-.44),1.-smoothstep(-.061,.061,pitch));
      surface=mix(surface,.119+.043*(laid-.5)+.013*(wave-.5),worn);
      surface=mix(surface,.043+.037*wash,1.-smoothstep(-.014,.021,over));
      surface=mix(surface,.032+.044*laid+.013*wave-.014*track,crossing);
      surface*=1.+.238*dried-.261*(tar-.104)*(.48+.48*rural);
      // Match the angular size of aggregate and broken flint at speed.
      // Scans at two scales carry both the dark cracks and pale chips.
      vec2 grainUv=(p+vec2(.418*sin(y*.118)+.739*sin(y*.051),0.)+.16*warp)/4.61;
      vec2 rockUv=mat2(.577,.817,-.817,.577)*p/2.911;
      vec3 a=texture2D(map,grainUv,-.71).rgb;
      vec3 flecks=texture2D(map,rockUv,-.68).rgb;
      float wear=flecks.g,small=a.g;
      // The longitudinal crack in the aggregate scan continues through old
      // sections only. On sealed ground keep the finer turned aggregate.
      float fracture=(1.-smoothstep(.043,.085,small))*smoothstep(.54,.867,wash-.27*fresh);
      float fill=(1.-smoothstep(.032,.086,small))*(1.-fracture);
      float sand=mix(wear,mix(small,wear,fill),.255+.538*loose);
      surface=mix(surface,.042+.031*laid+.014*grit,curb);
      float polished=track*(.763+.613*wash-.431*fresh);
      // Loss of binder exposes broad, uneven patches of stone. The
      // trafficked strips and younger surface hold the fines longer.
      float openStone=smoothstep(.272,.771,.63*wash+.34*laid+.28*wave+.21*chip-.24*track-.19*fresh-.238);
      float finish=mix(.817,.406,polished)*(.605+.134*rural+.281*openStone+.238*binder+.218*dried-.124*tar);
      float mica=max(.0,sand-.162)*finish;
      vec3 flint=mix(flecks,a,.255+.538*loose);
      float scatter=finish*smoothstep(.177,.298,max(flint.g,bed.g*.827));
      float gritLight=(sand-.111)*9.26+(bed.g-.128)*3.421+3.367*(grit-.068)+.461*(coarse-.5);
      // The roller and traffic bed the aggregate down. Exposed faces
      // remain brightest on loose verges and in torn patches.
      float grain=clamp(1.+gritLight*finish*(.379+.063*rural+.158*loose+.165*worn-.104*fresh),.24,2.88);
      vec3 stone=mix(vec3(.938,.998,1.059),vec3(1.064,1.,.895),
        .478*worn+.259*course+.126*age+.142*loose+.415*shoulderWear);
      surface+=shoulderWear*(.025+.051*wash+.019*laid);
      stone+=vec3(.028,.006,-.033)*dried;
      // Fresh binder partially covers individual chips. Old tar opens
      // at seams and exposes pale flint on the high spots.
      stone+=clamp(flint-flint.g,-.048,.074)*3.167+vec3(-.017,.009,.063)*fresh;
      stone*=mix(vec3(1.04,1.013,.98),vec3(1.011,1.,.993),smoothstep(944.,1093.,y));
      vec3 base=stone*surface*grain+vec3(.217,.208,.194)*mica;
      base+=vec3(.067,.061,.049)*scatter*(.265+.224*rural+.344*openStone)*(1.-.63*fresh);
      // Fine chippings exposed between the worn tracks. Filter away
      // the pale faces once each chip covers less than a photosite.
      vec2 aggregate=p*121.;
      vec2 du=dFdx(aggregate),dv=dFdy(aggregate);
      float scale=sqrt(abs(du.x*dv.y-du.y*dv.x));
      float salt=noiseRoad(aggregate);
      float gritFace=(salt-.5)*.037+.087*(smoothstep(.76,.865,salt)-.079);
      base+=vec3(1.114,1.,.837)*gritFace*(1.-smoothstep(.56,2.06,scale))*(1.-.596*fresh)*(.94-.388*track);
      // Larger limestone fragments shed by old edges collect outside
      // the polished wheel tracks and along the seams of a repair.
      float debris=noiseRoad(.406*aggregate+.316*wave);
      float margin=1.-smoothstep(.089,.843,edgeDistance+.28*(wash-.5));
      float fractureEdge=1.-smoothstep(.017,.287,min(abs(cut)+1.-site,abs(patchEdge)));
      float rubbleMask=clamp(.032+.106*smoothstep(485.,604.,y)+.386*openStone+.128*loose+.617*margin+.317*fractureEdge-.145*track-.117*fresh,.087,1.);
      float shards=smoothstep(.678,.892,debris+.134*(chip-.5));
      float pits=smoothstep(.68,.914,1.-debris);
      float flakeSize=1.-smoothstep(1.48,4.36,scale);
      base+=vec3(.181,.167,.139)*(shards-.073)*rubbleMask*flakeSize;
      base*=1.-.655*pits*rubbleMask*flakeSize;
      base*=1.-.479*fracture-.61*saw-.269*sealant;
      // Aggregate bleeds through older wheel paths and at the torn
      // margins of repairs long after the saw cut has darkened.
      float fray=1.-smoothstep(.023,.674,min(min(abs(sealEdge),abs(cut)+1.-site),abs(patchEdge)));
      base*=1.+(.135+.087*fray)*(wave-.48)*(1.+loose*1.47);
      base*=1.+.22*fray*(laid-.487)+.169*fray*(wash-.48);
      base+=vec3(.079,.072,.063)*fray*shards*flakeSize;
      // Filter the narrow bead of tar on the joint over its pixel width.
      float split=seamX+.196*(loss-.52)+.367*(laid-.5)+.073*(chip-.5);
      float beadWidth=.011+.029*wash;
      float aa=max(.003,.5*fwidth(split));
      float bead=(1.-smoothstep(beadWidth-aa,beadWidth+aa,abs(split)))
        *min(1.,beadWidth/aa)*smoothstep(.41,.71,age+.21*wash-.46*fresh);
      base=mix(base,vec3(.027,.024,.023)*(.67+laid),bead*.83);
      // Broad rubber picked up under braking, then a narrow dark drive
      // line from the apex. Keep the strips broken by repaired asphalt.
      float bendPath=-.91+2.25*smoothstep(754.,871.,y)-1.99*smoothstep(877.,1022.,y);
      float lineX=x-bendPath+.036*sin(.099*y);
      float treadMark=texture2D(patches,vec2(lineX*2.7,y*.045)).g;
      float rubber=(1.-smoothstep(.045,.74,abs(lineX+.053*(wash-.5))))*
        smoothstep(679.,787.,y)*(1.-smoothstep(958.,1042.,y))*(.53+.57*traffic-.38*fresh);
      base*=1.-rubber*(.326+.87*(.09-treadMark));
      float chipBed=clamp(.154+grit*3.93+.492*chip+gritLight+.475*wave,.047,3.13);
      float soil=smoothstep(-.11,.094,-edgeDistance+variation+.068*(chip-.38));
      vec3 shoulder=mix(vec3(.164,.141,.115),vec3(.146,.106,.063),soil);
      base=mix(base,shoulder*chipBed,rubble*(.96-.765*curb));
      base*=1.-.48*vColor.b*(1.-smoothstep(.018,.062,abs(edgeBand)));
      base*=1.-.46*(1.-smoothstep(.009,.052,abs(lipWidth+.036)))*wash;
      base=max(base,vec3(.008));
      float dx=clamp(.615*fwidth(lane),.001,.065);
      float erosion=(grit-.07)*.35+.131*(rough-.067)+.068*(small-.10)+.016*(chip-.5);
      float border=.012*(1.-rural)+.007*(1.-smoothstep(762.,961.,y));
      float line=1.-smoothstep(.054-dx,.063+dx,lane+border+erosion+.012*(wave+chip-1.));
      // Widely spaced centre marks return after the bend.
      float openRoad=step(989.99,y);
      float period=mix(6.,9.,openRoad);
      float d=abs(mod(y-.33+3.08*smoothstep(180.,428.,y)+2.26*smoothstep(802.,854.,y)+openRoad,period)-.5*period);
      float end=mix(1.75,1.514,openRoad);
      float dash=1.-smoothstep(end-.04,end+.04+fwidth(d),d+wear*.19+.036*wave);
      float edge=abs(edgeDistance-.228-.039*sin(.12*y));
      float stripe=1.-smoothstep(.067-dx,.074+dx,edge+erosion);
      float edgeDash=1.-smoothstep(.614,.66,abs(mod(y+.81,2.25)-1.125)+.115*wave);
      float shoulderPaint=mix(.914,edgeDash,smoothstep(838.,865.,y)*(1.-smoothstep(924.,964.,y))*step(0.,x));
      float access=x<0.?${s(-1)}:${s(1)};
      float scuff=smoothstep(.134,.791,wash+.306*chip+.237*variation);
      shoulderPaint*=mix(1.,edgeDash,1.-smoothstep(4.43,4.59,access))*(.66+.39*scuff);
      float paint=max(line*dash,stripe*shoulderPaint*smoothstep(479.,527.,y));
      float finishStep=step(abs(y-${_d.toFixed(1)}),.48);
      paint=max(paint,finishStep*mod(floor(x*4.)+floor((y-${_d.toFixed(1)})*4.),2.));
      float eroded=smoothstep(.125,.229,wear*.57+grit*.61+a.g*.44+chip*.055+coarse*.048);
      float flake=smoothstep(.037,.071,rough+.034*small);
      // Paint wears through to the exposed stones, starting at the lip
      // of each stripe. Successive passes also lift sections at joints.
      float coastPaint=smoothstep(797.,998.,y);
      float rim=smoothstep(.013,.061,min(lane,edge)+erosion);
      float peeling=.343*wave+.223*chip+.228*laid+.226*wash+.116*rim+.144*saw+.073*openStone;
      float scoured=smoothstep(.564,.746,peeling-.169*coastPaint);
      float agePaint=mix(.73,.995,coastPaint)*(1.-(.31-.182*coastPaint)*fresh)*(1.-.706*scoured);
      float ink=paint*mix(eroded,1.,.847*coastPaint)*mix(flake,1.,.764*coastPaint)*agePaint*(1.-.86*crossing);
      base=mix(base,vec3(.687,.671,.626)*(.534+small*1.197+wear*.977),ink);
      // The set-back of the pavement follows the actual cottage runs.
      // Two faded yellow lines end at each gap in the kerb.
      float setback=edgeDistance-.387-.015*sin(.229*y)+.018*(laid-.5)+.51*erosion;
      float noParking=1.-smoothstep(.036-dx,.045+dx,abs(abs(setback)-.079));
      float yellow=noParking*smoothstep(.448,.488,vColor.b)*(.31+.63*agePaint)*(.59+.41*flake);
      base=mix(base,vec3(.64,.381,.044)*(.61+small*2.31),yellow);
      // Raised chequers catch the light on iron covers. Filter the
      // pattern into its mean reflectance beyond the near foreground.
      float pixel=max(.002,.43*fwidth(y));
      float metal=1.-smoothstep(-pixel,pixel,casing);
      if(metal>0.){
        vec2 diamond=fract(mat2(1.,1.,-1.,1.)*service.xy*13.);
        float rib=smoothstep(.26,.41,max(abs(diamond.x-.5),abs(diamond.y-.5)));
        float edgeRing=smoothstep(.016,.032,abs(casing+.036));
        float iron=.031+.055*mix(rib,.51,smoothstep(.007,.049,pixel))+.024*chip;
        base=mix(base,vec3(1.08,.988,.907)*iron*(.1+.9*edgeRing),metal);
      }
      diffuseColor.rgb*=base;
      `).replace(`#include <color_fragment>`,`diffuseColor.rgb*=vColor.r;`).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.711+.201*course-.26*polished+.108*gritLight+.203*(wash-.452)-.156*shards*rubbleMask-.099*paint+.124*wave-.153*fresh-.21*saw-.53*mica+.121*dried-.116*tar-.35*bead-.158*rubber,.32,1.);
      roughnessFactor=mix(roughnessFactor,.365+.13*chip,metal);
      `).replace(`#include <normal_fragment_maps>`,`
      vec2 nRoad=texture2D(normalMap,grainUv,-.61).xy*2.-1.;
      vec2 nFine=texture2D(normalMap,rockUv,-.52).xy*2.-1.;
      nFine=mat2(.819,-.574,.574,.819)*nFine;
      normal=normalize(tbn*vec3(normalScale*finish*(nRoad*(.89+.76*loose)+.921*nFine)*(1.-.86*metal),1.));
      `).replace(`#include <opaque_fragment>`,`
      #include <opaque_fragment>
      // The contact patch and the bike's sun shadow travel with it.
      // Carry their attenuation in alpha for the shutter integration.
      // All three projections share the sun direction and texel scale.
      vec2 pixelRadius=.5*max(fwidth(rays[0].xy),max(fwidth(rays[1].xy),fwidth(rays[2].xy)));
      float shadow=1.,occlusion=1.;
      for(int i=0;i<3;i++){
        vec4 rider=riders[i];
        vec2 dBike=p-rider.xy;
        if(abs(dBike.y)>=6.2)continue;
        dBike.x-=angles[i]*dBike.y;
        if(abs(dBike.x)>=6.2)continue;
        // ANGLE on Direct3D needs literal indices for interpolated inputs.
        vec3 rayToBike=i==0?rays[0]:i==1?rays[1]:rays[2];
        vec3 slider=knees[i],pipe=pipes[i],silencer=cans[i];
        vec4 tread=treads[i];
        vec2 axles=bases[i],axleLoad=loads[i];
        vec2 wheel=dBike.y<0.?tread.xy:tread.zw;
        vec2 axle=dBike-vec2(wheel.x,dBike.y<0.?axles.x:axles.y);
        // The loaded footprint lengthens as weight moves between axles.
        float load=clamp(dBike.y<0.?axleLoad.x:axleLoad.y,0.,1.65);
        vec2 tyre=axle*vec2(dBike.y<0.?12.13:14.75,6.82)/mix(vec2(.86,.6),vec2(1.07,1.21),sqrt(load));
        float touch=dot(tyre,tyre);
        vec2 footprint=(dBike-vec2(.39*rider.w,.046))*vec2(3.41,1.397);
        // The contact is sharp at the flattened tread and opens into a
        // soft penumbra towards the leading and trailing edges.
        float gap=1.-smoothstep(.003,.117,wheel.y);
        float underside=dot(footprint,footprint);
        float contact=(1.-.996*exp(-touch*min(1.731,touch*.947))*gap)
          *(1.-.435*exp(-touch*.286)*(1.-smoothstep(.003,.283,wheel.y)))
          *(1.-.618*exp(-underside*(.755+.197*underside))*(1.-smoothstep(.02,.69,rider.z)));
        vec2 knee=dBike-vec2(slider.x,-slider.z);
        float height=max(0.,slider.y);
        float radius=.082+.38*height;
        float touchPad=exp(-dot(knee,knee)/(radius*radius));
        float nearKnee=exp(-dot(knee,knee)*42.);
        contact*=(1.-.974*touchPad*(1.-smoothstep(.004,.096,height)))
          *(1.-.441*nearKnee*(1.-smoothstep(.012,.253,height)));
        vec2 mass=(dBike-vec2(.711*rider.w,.017))*vec2(2.64,1.368);
        float belly=exp(-dot(mass,mass))*(1.-smoothstep(.01,.61,rider.z));
        float exhaust=occludePipe(dBike*vec2(1.,-1.),pipe,silencer);
        if(i==twin)exhaust+=occludePipe(dBike*vec2(1.,-1.),leftPipe,leftCan);
        contact*=(1.-(.187+.428*rider.w*rider.w)*belly)*(1.-.905*min(exhaust,1.));
        // Stationary shade moves across the lens with the tarmac. Only
        // carry the moving silhouette through the exposure, including
        // where a tyre and the shadow of the wall overlap.
        float movingLight=1.;
        if(all(lessThan(abs(rayToBike.xy-tiles[i]),vec2(.246)))){
          vec3 q=vec3(rayToBike.xy,min(.999,rayToBike.z-.001));
          // Grow the penumbra during flight, but retain a crisp edge at
          // the contact patch. Each bike occupies one quadrant of the atlas.
          float penumbra=max(.00055,rayToBike.z*shadowDisk.x+shadowDisk.y);
          penumbra=mix(penumbra,.00055,gap*exp(-touch*.12));
          // Integrate the projected pixel too, especially where a
          // grazing view compresses the shadow into just a few rows.
          vec2 disc=vec2(.5)*penumbra;
          vec2 radiusUV=min(vec2(.004),sqrt(disc*disc+pixelRadius*pixelRadius));
          float angle=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
          movingLight=0.;
          for(int j=0;j<16;j++){
            vec2 tap=vogelDiskSample(j,16,angle)*radiusUV;
            movingLight+=texture(motorDepth,q+vec3(tap,0.))/16.;
          }
        }
        occlusion*=contact;
        shadow=min(shadow,movingLight);
      }
      if(occlusion<1.||shadow<1.){
        float contact=occlusion,movingLight=shadow;
        // The tyre occludes diffuse skylight. Preserve direct sunlight
        // wherever it reaches the road beside the contact patch.
        // A wire or pole can be the closest caster in the sun cascade.
        // It cannot admit light through the silhouette behind it.
        float visibility=directLight.color.r/sunLight.color.r;
        vec3 sun=reflectedLight.directDiffuse+reflectedLight.directSpecular;
        // Only carry the broad ratio of sky to sun with the bike. The
        // grit, paint and glints have to move with the road. Allow for
        // the average reflection of the sky off the dark aggregate.
        float fill=1.4*reflectedLight.indirectDiffuse.g/max(.001,material.diffuseColor.g);
        float beam=sunLight.color.g*max(0.,dot(nonPerturbedNormal,directLight.direction))*RECIPROCAL_PI;
        // In building or tree shade there is no direct sun for the bike
        // to block. Only tyre and body contact should follow it there.
        float shade=mix(fill/max(.0001,fill+beam*roadSun),1.,movingLight);
        vec3 direct=sun*min(1.,roadSun*movingLight/max(.0001,visibility))*smoothstep(.015,.78,contact);
        gl_FragColor.rgb+=direct-sun;
        float fraction=clamp(direct.g/max(.0001,gl_FragColor.g),0.,1.);
        gl_FragColor.rgb=mix(direct,gl_FragColor.rgb,contact);
        contact=mix(contact,1.,fraction);
        gl_FragColor.a=2.-contact*shade;
      }
      `)},{mat:c,track:x}}function Yh(e,t){let n=Math.abs(t)-tf(e),r=.14*Math.sin(e*.24+t*.8)+.058*Math.sin(e*.54-t*1.4);if(n<.12)return-.044;let i=U(488,448,e),a=i*U(12,4,n),o=Wd(e,Math.sign(t),n);if(o)return(t<0?Ah(e,n):Oh(e,n))*(1-o)+o*(n*(t<0?-.142:.157)-.055);if(t<0){let t=U(455,476,e)*U(bd,bd-6,e)*(1-.786*df(e)),r=(1-a)*Ah(e,n)-.094*a+t*U(.4,.93,n)*(1-U(1.2,5,n))*1.19;return r+U(622,630,e)*U(655,637,e)*U(3.75,1.24,n)*(-.041-.029*n-r)}if(e>=1024)return Oh(e,n);let s=3.2*Math.sin(.052*t+.023*e)+2.3*Math.cos(.047*e+.21*t),c=U(772,791,e)*U(987,951,e)*U(.52,1.28,n)*U(3.8,1.6,n),l=-.083+(1-a)*(1-.39*i*U(4,13,n))*(c*(.67-.323*U(851,868,e)*U(913,894,e))+(r+.82+1.45*U(475,574,e))*U(.15,5.5,n)+U(4,22,n)*(s+.184*n)+U(10,115,n)*9*Math.cos(.017*e+.031*t));if(e>973)return l+(Oh(e,n)-l)*U(973,1024,e);let u=U(570,612,e)*U(708,662,e);return u?l+u*(U(.18,3.68,n)*(2.64+.16*Math.sin(.31*e)+r+.094*Math.cos(n*2))-U(3,26,n)*1.87+U(6,27,n)*.61*Math.sin(.077*e+.53*n)-.068-l):l}function Xh(e,t,n,r){let i=new Lp;i.gravel=[];let a=(t,n)=>{let r=e*(tf(t)+n),a=W(t,r,Yh(t,r)),o=(.834+.149*Math.sin(t*21+r*19)*Math.cos(t*13-r*7))*(1+.084*Math.sin(.093*t+r*.23)+.082*Math.sin(.184*t-r*.134+.69*Math.cos(t*.081))),s=e<0?Mh(t,n,o):[o*1.151,o*1.114,o*.912];if(e>0&&t>1200&&n>3){let e=Dh(t,n),r=U(1200,1260,t)*U(3,11,n),i=r*U(.071,-.766,e),a=r*U(.163,.756,e);s[0]*=1-.359*i+.341*a,s[1]*=1-.514*i+.113*a,s[2]*=1-.291*i+.093*a}let c=Wd(t,e,n),l=U(470,684,t)*U(.49,.017,n)*(.59+.183*Math.sin(.94*t+e)+.169*Math.cos(2.28*t)),u=e<0?U(622,630,t)*U(655,637,t)*U(1.9,.54,n+.161*Math.cos(t)):0;i.gravel.push(Math.max(c,l,u)),i.vertex(a,s,(a[0]*.87-a[2]*.49+.29*a[1])/13.32,(-a[2]*.87-a[0]*.49-.182*a[1])/13.32)},o=[-.237,.04,.23,.51,.77,1,1.45,1.91,2.2,2.69,3.2,4,4.7,5.5,6.5,7.5,9,10,11,12,13,14,15],s=0,c=0,l=e<0?(e,t,n)=>i.index.push(e,n,t):(e,t,n)=>i.index.push(e,t,n);for(let u=0;u<=n*2;u++){let n=t+u*.5,d=e>0?114:Math.max(wh(n),42*U(512,436,n)),f=i.vertices.length/3;for(let e of o)e<d-.117&&a(n,e);for(let e=16;e<d-.117;e+=e<47?1.1:e<180?1.78:2.56)a(n,e);a(n,d),u%32==0&&(r[u/32][e<0?0:1]=i.vertices.slice((f+1)*3));let p=i.vertices.length/3-f;if(u){let e=Math.min(c,p)-1;for(let t=0;t<e;t++)l(s+t,s+t+1,f+t),l(f+t,s+t+1,f+t+1);for(let t=e;t<c-1;t++)l(s+t,s+t+1,f+e);for(let t=e;t<p-1;t++)l(f+t,s+e,f+t+1)}s=f,c=p}return i}function Zh(e,t){let n={value:0};qh(e,t,n);let{mat:r,track:i}=Jh(t),a=new Fo({map:t.field,vertexColors:!0,side:2});a.onBeforeCompile=e=>{mm(e),e.uniforms.grass={value:t.grass},e.uniforms.detail={value:t.lawn},e.uniforms.scree={value:t.cliff},e.uniforms.boulder={value:t.lichen},e.vertexShader=`attribute float gravel; varying float apron;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 apron=gravel;`),e.fragmentShader=`varying float apron; uniform sampler2D scree,boulder;
`+Vh+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 detailN;
      vec3 turf=turfAt(vMapUv,map,scree,detailN);
      // On the steepest facets the soil gives way to fractured slate.
      vec3 planeN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
      vec3 slopeN=normalize(mix(vNormal,planeN*sign(dot(vNormal,planeN)),.417)*mat3(viewMatrix));
      vec3 p=(cameraPosition-vViewPosition*mat3(viewMatrix))*.173;
      vec3 blend=pow(abs(slopeN),vec3(4.));
      blend/=max(.0001,blend.x+blend.y+blend.z);
      // Project up the bank as well as down onto its crown. The planes of
      // exposed slate continue into the gullies, where the grass gives way.
      p.y+=.174*p.x+.29*p.z;
      vec2 seam=texture2D(boulder,vec2(.62*p.x-.72*p.z,p.y*1.94)).rg;
      p.xz+=.387*seam;
      vec3 rock=texture2D(scree,p.yz).rgb*blend.x+texture2D(scree,p.xz).rgb*blend.y+texture2D(scree,p.yx).rgb*blend.z;
      float split=texture2D(scree,vec2(.961*p.y+.111*p.x-.18*p.z,p.x-.83*p.z)).g;
      float face=1.-smoothstep(.712,.938,abs(slopeN.y)+.566*detailN.y+.617*(split-.157));
      float steep=smoothstep(.46,.977,face);
      rock=mix(rock*vec3(1.29,1.207,1.19),rock.ggg*vec3(1.113,1.172,1.246),steep);
      rock*=(.493+.654*smoothstep(.064,.277,split))*(.681+.537*smoothstep(.05,.235,seam.g));
      vec3 soil=mix(turf,rock,face*(.87+.125*steep));
      float apronEdge=smoothstep(.27,.83,apron+detailN.x*1.74);
      soil=mix(soil,vec3(.157,.129,.101)*(.31+split*2.94+seam.g*2.411),apronEdge);
      diffuseColor.rgb*=soil;
    `).replace(`#include <opaque_fragment>`,`
      // Diffuse transmission through the tips of grass above shaded slopes.
      outgoingLight+=diffuseColor.rgb*vec3(.167,.163,.113)*(1.-face);
      #include <opaque_fragment>
    `).replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>
      vec3 u=mat3(viewMatrix)*vec3(1.,0.,0.);
      vec3 w=mat3(viewMatrix)*vec3(0.,0.,1.);
      normal=normalize(mix(normal,planeN,.67*face)+u*detailN.x+w*detailN.y);
    `)};let o=e.userData.ridges=[];for(let t=-72;t<Sd-1;t+=72){let n=Math.min(Sd-t,72),i=[],s=Rp(22,n*2,(e,r,a,o)=>{let s=t+a*n,c=tf(s),l=o-11,u=Math.sign(l),d=Math.abs(l)>10,f=.08+U(956,1120,s)*(.065*Math.cos(.83*s+u)+.112*Math.sin(.328*s+u*2.4))+.026*Math.cos(s*3.27+u)+.041*Math.sin(s*7.247*u+.14*s),p=d?u*(c+f+.297+.117*Math.cos(s*3.84+u)):l*.1*(c+f),m=Md(s);m?i.push(p-m[1],s-m[0]+m[2]*p,0):i.push(0,0,20);let h=.68+.32*U(0,.516,c+.11-Math.abs(p)),g=0;if(s<470&&Math.abs(l)>=3)for(let[e,t]of qd(u)){let n=Math.max(e-s,s-t);g=Math.max(g,U(3.2,0,n)*(.49+.51*U(-3.4,0,n)))}e.vertex(W(s,p,d?-.129:Nd(s,p)),[h,c,g],p/3.4,s/3.4)});s.setAttribute(`crossing`,new Er(i,3));let c=new gi(s,r);c.receiveShadow=!0,e.add(c);let l=Array.from({length:1+Math.floor(n/16)},()=>[]);for(let r of[-1,1]){let i=Xh(r,t,n,l);i.add(e,a,!1,!0).geometry.setAttribute(`gravel`,new Er(i.gravel,1))}for(let[e,[t,n]]of l.entries()){let r=[];for(let e=t.length-3;e>=0;e-=3)r.push(t[e],t[e+1],t[e+2]);let i=s.attributes.position;for(let t=1;t<22;t++){let n=e*32*23+t;r.push(i.getX(n),i.getY(n),i.getZ(n))}o.push(new Float32Array([...r,...n]))}}return(e,t)=>{n.value=e.time,i(e,t)}}function Qh(e){let t=new No({map:e.lichen,normalMap:e.lichenN,normalScale:new B(1.19,1.19),roughness:.83,vertexColors:!0,side:2});return t.onBeforeCompile=t=>{t.uniforms.slate={value:e.cliff},t.fragmentShader=`uniform sampler2D slate;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 lichen=texture2D(map,vMapUv,-.36).rgb;
      vec3 land=texture2D(slate,vMapUv*.447).rgb;
      float grain=texture2D(map,vMapUv*1.92,-.34).g;
      float y=dot(lichen,vec3(.31,.63,.06));
      float growth=smoothstep(.093,.269,lichen.g+.22*(land.g-.13));
      float crust=smoothstep(.168,.256,land.g+grain*.42-lichen.r*.43);
      vec3 rock=mix(vec3(y),lichen,.23)*vec3(.88,.986,1.114)*1.32;
      rock+=vec3(.024,.026,.031)+land*.268+max(.0,grain-.064)*.46;
      rock=mix(rock,vec3(.61,.667,.69)*(.58+1.85*y),growth*.83);
      rock=mix(rock,vec3(.422,.302,.068)*(.47+2.*y),crust*.417);
      diffuseColor.rgb*=rock;`).replace(`#include <aomap_fragment>`,`
        #include <aomap_fragment>
        // Warm diffuse fill from sunlit tarmac on the lower faces.
        vec3 n=normal*mat3(viewMatrix);
        float road=1.-smoothstep(-.65,.83,n.y);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.168,.151,.124)*road;
      `)},t}function $h(e,t,n,r,i,a){let o=Ed(918+r*147+n*43),s=(e,t)=>e+(t-e)*o(),c=e=>of(e,n),l=e=>ff(e,a),u=i-r,d=Rp(5,Math.ceil(u*2),(e,t,i,a)=>{let o=r+i*u,s=n>0?a:5-a,d=[.078,.088,.094,.224,.477,.493][s],f=[-.26,.45,.96,.98,.97,-.4][s];e.vertex(W(o,n*(c(o)+d),f*l(o)),[.245,.258,.256],o/2,f*.6)}),f=new gi(d,t.moss);f.castShadow=f.receiveShadow=!0,e.add(f);let p=[],m=d.getAttribute(`position`);for(let e=n>0?2:3;e<m.count;e+=6)p.push(m.getX(e),m.getY(e),m.getZ(e));e.userData.ridges.push(new Float32Array(p));let h=new Lp,g=Array.from({length:Math.ceil(u)},()=>[]),_=Math.round((a+.096)/.208),v=(e,t)=>{let n=t/_;return(l(e)+.116)*n-.116+Math.sin(n*Math.PI)*(.046*Math.sin(e*2.8+t*1.2)+.043*Math.sin(e*.35+t*5.1)+.042*Math.cos(.48*e+1.9*t))};for(let e=0;e<=_;e++){let t=e===_,a=n===1&&r>975&&r<1649,d=r;for(;d<i-.002;){let f=t&&a&&Math.sin(.35*d)+Math.sin(.104*d)>.68,p=s(.172,.743)*(f?.62:t?.769:.949+.294*Math.cos(.377*d+e*2.65)),m=d+p+.153>i?i:d+p,_=(d+m)*.5;h.index=g[Math.floor(_-r)];let y=.532*(m-d),b=v(_,e),x=t?b+s(.087,.213)*(f?1.35:.92):v(_,e+1),S=(x-b)*.559,C=(x+b)*.5,w=s(.048,.152),T=s(.216,.791),E=s(-.307,.307),D=s(-.224,.224),O=s(.61,1.48)*(n>0?_>1e3?1.916:1.5:1.186),k=s(.92,1.13),A=s(.83,1.07),j=.5+.32*Math.sin(_*.087+n)+.18*Math.cos(_*.033),M=U(.77,.12,C)*U(-.35,.68,Math.sin(_*.61+n)+.53*Math.sin(_*.241)),N=O*(.79+.44*j)*(1-.463*M),P=k*(1.092-.178*j-.19*M),F=1+.061*M,I=A*(.883+.222*j-.327*M),ee=n>0&&_>843&&_<941&&b<.387,te=_<478&&Math.min(_-r,i-_)<.891&&u<46,ne=ee?Math.floor(_/2.74)%2?.216:3.19:te?3.17:1,re=o(),ie=o(),ae=s(.43,1.09),oe=(l(m)-l(d))/(m-d),L=h.vertices.length/3;function se(e,r,i,a){let o=_+y*(e+r*D),s=C+S*(r+e*E)+(o-_)*oe*(t?.69:.24),l=n*(c(o)+i+s*(.036+.026*Math.cos(.34*_))),u=1+(ne-1)*U(.18,-.04,i)*U(.28,.79,a),d=N*u*a*(.43+.57*U(-.14,.367,s));h.vertex(W(o,l,s),[P*d,F*d,I*d],re+ae*(y*e+.37*i),ie+ae*(S*r+.69*i))}se(s(-.36,.36),s(-.32,.32),-w,1);let ce=[];for(let e=0;e<11;e++){let t=-n*(e+.075+s(-.19,.19))*G/11,r=e=>Math.sign(e)*Math.abs(e)**T*s(.891,1.108);ce.push([r(Math.cos(t)),r(Math.sin(t))])}for(let e=0;e<4;e++){let n=L+1+e*11;for(let r=0;r<11;r++){let[i,a]=ce[r];e||se(i*s(.56,.84),a*s(.58,.84),-w*s(.704,1.116),s(.86,1.08)),e===1&&se(i,a,s(-.048,.023),t&&a>0?.99:s(.504,.788)),e===2&&se(i*1.047,a*1.019,s(.078,.18),t&&a>0?1:.34),e===3&&se(i*s(.68,1.05),a*s(.61,1.04),s(.408,.57),t?.86:.42);let o=n+r,c=n+(r+1)%11;e?h.index.push(o-11,o,c,o-11,c,c-11):h.index.push(L,o,c)}}let le=L+1+33;for(let e=1;e<10;e++)h.index.push(le,le+e+1,le+e);d=m}}h.index=[].concat(...g),h.add(e,t.lichen)}function eg(e){let t=new No({vertexColors:!0,map:e.broad,normalMap:e.roadN,normalScale:new B(.53,.49),roughness:.842,side:2});return t.onBeforeCompile=t=>{t.uniforms.lichen={value:e.lichen},t.uniforms.split={value:e.damage},t.fragmentShader=`uniform sampler2D split,lichen;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 st=vMapUv;
      float pits=texture2D(split,st*.886,-.47).r;
      vec3 grit=texture2D(lichen,st*.824,-.39).rgb;
      vec3 salt=texture2D(lichen,st*2.92,-.26).rgb;
      float damp=texture2D(split,st*.368).g;
      float growth=smoothstep(.069,.265,grit.g+damp*.44);
      vec3 a=texture2D(map,st*.61).rgb;
      vec3 c=a*.45+.324*grit+.155*salt+.39*pits;
      c=mix(c,c.g*vec3(1.09,1.,.843),.67);
      c*=mix(vec3(.73,.722,.677),vec3(1.146,1.137,1.227),growth);
      diffuseColor.rgb*=c*(.583+.638*smoothstep(.016,.109,pits)+.323*damp);
    `)},t}function tg(e,t,n,r,i,a=!1){let o=Ed(6215+n*437+t),s=()=>o()-.5,c=e.paving,l=K(5195584),u=K(1316114),d=e=>{let i=U(n-.687,n+1.184,e)*U(r+.63,r-1.28,e);return a?.008:.014+i*(.086+.009*Math.sin(2.57*e)+.015*Math.cos(.87*e)+.011*Math.sin(.39*e+t))},f=(e,n,r=0)=>W(e,t*(tf(e)+n),d(e)+r),p=n-.69,m=r+.64,h=K(0xb3afa9).multiplyScalar(1.31+.59*o()),g=K(0xc3c0b7).multiplyScalar(1.994),_=K(7761768),v=n+2+o()*4,y=e=>.112+.032*Math.sin(e*.76)+.013*Math.cos(e*3.44)+.027*Math.cos(.287*e+t),b=e=>a?.618:Math.max(.534,i-tf(e)+.646),x=(e,t)=>{let n=y(e)+(a?.006:.153);return n+(b(e)-n)*t},S=(e,t,n)=>f(e,x(e,t),.026*t+n);for(let n=p;n<m-.001;){let r=Math.min(m,n+.786+.337*o());m-r<.31&&(r=m);let i=s()*.017,C=.013+.016*o(),w=h.clone().multiplyScalar((a?2.85:1.22)*(.974+.427*s()+.165*Math.cos(.588*n))),T=g.clone().multiplyScalar(.93+.69*s()+.238*Math.cos(.733*n)),E=e=>W(e,t*(tf(e)+y(e)),.001),D=e=>W(e,t*(tf(e)-.136+.049*Math.sin(e*1.2)+.057*Math.cos(.71*e+t)),.0019);c.quad(D(n),D(r),E(r),E(n),w.clone().multiplyScalar(a?.964:.647),r-n,.217,n,0,T.clone().multiplyScalar(a?1.887:.689+.252*Math.sin(.678*n+t)));let O=a?0:.014,k=e=>W(e,t*(tf(e)+y(e)+O),-.197);if(c.quad(k(n),k(r),f(r,y(r)+O,-.006),f(n,y(n)+O,-.006),l,r-n,.267,n,.49,u),!a){let e;for(let t=0;t<=6;t++){let a=t/6,u=n+.005+(r-n-.01)*a,p=t===0||t===6,m=.021*o()**6+.009*p,h=y(u)+m*.39+s()*.006,g=i-.003*p,_=[[0,-d(u)-.128],[0,g-C-m],[.009+m,g-.004],[C+m,g],[.139,g-.001],[.151,g-.012],[.151,-.045]].map(([e,t])=>f(u,h+e,t));if(e)for(let t=1;t<_.length;t++){let i=t===2||t===5?T.clone().multiplyScalar(1.216):T;c.quad(e[t-1],_[t-1],_[t],e[t],i,(r-n)/6,t===1?.177:.064,u,1+t*.05,t===1?l:i)}e=_}}let A=a||b(n)<1.25?1:2;for(let e=0;e<A;e++){let t=e/A,i=(e+1)/A,a=.0045*s(),o=w.clone().multiplyScalar(.896+.226*s());c.quad(S(n,t,-.021),S(r,t,-.021),S(r,i,-.021),S(n,i,-.021),l,r-n,.736,n,t);let u;for(let[e,l]of[[n,-.014],[n+.018,0],[r-.016,.001],[r,-.014]]){let r=S(e,t,a+l),d=S(e,i,l+a+.006*s());u&&c.quad(u.lo,r,d,u.hi,o,e-u.z,x(n,i)-x(n,t),u.z,x(n,t),w),u={lo:r,hi:d,z:e}}for(let e of[p,m])(e===n||e===r)&&c.quad(S(e,t,-.296),S(e,i,-.296),S(e,i,-.005),S(e,t,-.005),w,.7,.246,n,t,l)}if(!a&&n>v){let r=(e,r,i)=>{let a=t*(tf(n+e)+r);return W(n+e,a,i+Nd(n+e,a))},i=(t,n,i,a,o,s)=>e.trim.quad(r(t,i,o),r(n,i,o),r(n,a,o),r(t,a,o),s);i(.091,.672,-.259,.071,.0046,_),i(.111,.652,-.238,.053,.0058,u);for(let e=0;e<11;e++)i(.132+e*.048,.151+e*.048,-.24,.053,.0075,_);i(.106,.665,-.103,-.084,.0079,_),v+=13+o()*9}n=r}}function ng(e,t,n,r,i){let a=K(9146e3),o=K(5791324),s=(e,t)=>i?.091:Yh(e,t),c=(e,t=0)=>{let r=n*(tf(e)+.354);return W(e,r,s(e,r)+t)};for(let n=0;n<r;n++){let r=t+2.33*n,i=r+2.31;for(let t of[-1,1]){let n=t<0?r:i;e.box(c(n),.51,.057,.112,yf(n),o),e.line(c(n),c(n,1.064),.02,a,.02,10);for(let r=0;r<5;r++){let i=e=>c(n-t*.089*(1-Math.cos(e*Math.PI*.1)),1.064+.089*Math.sin(e*Math.PI*.1));e.line(i(r),i(r+1),.02,a,.02,9)}}e.line(c(r+.089,1.153),c(i-.089,1.153),.02,a,.02,10),e.line(c(r,.185),c(i,.185),.019,a);for(let t=1;t<17;t++){let n=r+(i-r)*t/17;e.line(c(n,.185),c(n,1.14),.0084,a,.0084,5)}}return e=>{let n=t+2.33*Cd(Math.floor((e-t)/2.33),0,r-1)+.089,i=2.132,a=Cd((e-n)/i,.022,.978),o=c(n,1.153),s=c(n+i,1.153);return o.map((e,t)=>wd(e,s[t],a))}}function rg(e,t){return e.onBeforeCompile=e=>{e.uniforms.riderPosition=t,e.vertexShader=`uniform float riderPosition;
      attribute vec4 joint;
      attribute vec2 sight;
      mat2 swivel(){
        float gap=riderPosition-joint.z;
        // Each person tracks a point on the road with a small reaction delay.
        float azimuth=atan(sight.y,-gap);
        float angle=clamp(azimuth-sight.x,-1.03,1.29)*joint.w;
        return mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      }
      `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      objectNormal.xz=swivel()*objectNormal.xz;
    `).replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      transformed.xz=swivel()*(transformed.xz-joint.xy)+joint.xy;
    `)},e}function ig(e,t,n,r,{s:i,side:a,n:o,area:s,rails:c}){let l=Ed(2349+i*83),u=e=>e[Math.floor(l()*e.length)],d=(e,t)=>wd(e,t,l()),f=new Lp,p=[],m=[],h=Ed(218454+i*1933),g=s===`paving`,_=c&&ng(t.trim,c.start,a,c.count,g),v=K(1381397),y=K(0xf5f3ea),b=K(0x9a9a95),x=Ed(72261+37*i),S=2+Math.floor(x()*3),C=-10,w=!1;for(let e=0;e<o;e++){if(e===S&&e<o-1){S+=3+Math.floor(x()*3),w=!1;continue}let t=f.vertices.length/3,n=Math.sin(e*2.11+i),r=s!==`bank`&&!g&&!w&&x()<.479;w=r;let T=s===`bank`?2.16:s===`fence`?1.065:c?.679:.837,E=r?e&&e!==S-1?-.312:.294:0,D=i+T*e+E+(c?.045:.121)*n+d(-.043,.046),O=s===`bank`?d(2.83,3.55):s===`fence`?r?d(4.61,5.12):d(3.17,3.69):(c?d(.834,g?1.056:1.176):d(1.131,1.549))+(r?.927+x()*.491:0),k=d(1.566,1.947)/1.8,A=d(.238,1.64),j=d(.886,1.187),M=l()<.368,N=d(-.054,.151)+(!r&&c?.094*h():0),P=d(-.139,.136),F=K(u([1912389,0xc6c9bb,0xb1362b,4343114,2375800,4737873,1448739,4221034,7759468,9643559,3423300]));c&&n>.694&&F.set(e%2?0xa5292d:0xb3b3ab),s===`bank`&&F.set(e?9607837:1647150),F.multiplyScalar(.61+.213*Math.abs(n));let I=K(u([0xede8d3,3816257,0xc6342a,3290688,9411498])),ee=e===0&&[18.698,86,285,477,548,642,995,1105,1214,1568,1851].includes(i),te=l()<.48||ee;ee&&(F.set(0xff5b0f).multiplyScalar(1.19),I.set(0xe4ebe1),A=.443);let ne=K(u([0xc58366,0xa57351,0xdea77d,0xe5b89a,0xba8266,0xce936a,0xe0ac8a])).multiplyScalar(.634),re=K(u([2365458,1842205,8872773,3416090,0xb28252,5654594,0xa69a8b])),ie=K(u([1514275,4809081,2176584,4867390,5790044,2106418])),ae=u([v,y,ie]),oe=s===`bank`?e?v:y:l()<.369?u([v,y,F,I]):null,L=l()<.297,se=l()<.461&&D-C>2.14&&!ee;se&&(C=D);let ce=se&&h()<.27,le=se&&!ce,ue=h()<.5?1:-1,de=h(),fe=!se&&!ee&&de<(i>1800?.255:.113),pe=!se&&de>.892,me=!se&&de>.521&&!pe,he=c&&!r&&!se&&!ee&&de>.164&&de<.77;he?(A=1.487+.163*n,N=.247+.067*n):!r&&!c&&s!==`bank`&&(N+=.094+.066*n);let ge=yf(D)+a*A,_e=Math.cos(ge),ve=Math.sin(ge),ye=a*(tf(D)+(he?.354+.57*k:O)),[be,xe,Se]=W(D,ye,g?.085:Yh(D,ye)-(s===`bank`?.102:.023)),Ce=h()*.16-.08,we=.08+h()*.08,Te=(e,t)=>e.clone().multiplyScalar(t),Ee=(e,t,n=0)=>(e+=Ce*U(.22,.934,t),[be+(_e*e-ve*n)*k,xe+t*k,Se+(ve*e+_e*n)*k]),De=(e,t,n,r,i=n,a=7)=>f.line(Ee(...e),Ee(...t),n*k,r,i*k,a),Oe=(e,t,n,r,i)=>f.box(Ee(...e),t*k,n*k,r*k,ge,i),ke=(e,t,n=12,r=!1)=>{let i;for(let[a,o,s,c,l=1,u=0]of e){let e=f.vertices.length/3;for(let d=0;d<n;d++){let p=d*G/n,m=Math.sin(p),h=Math.cos(p),g=r?.056*Math.sin(6*p+6*a+D)+.046*Math.cos(4*p-14*a)+.028*Math.sin(3*p+a*27+P*7):0,_=r&&a<1.54?1-.338*m*m*U(.24,.93,a):1,v=Te(t,Math.max(.125,l+g*2.93)*_);if(f.vertex(Ee(u+m*s*(1+g),a,o+h*c*(1+g)),v,d/n,a),i!==void 0){let t=(d+1)%n;f.index.push(i+d,i+t,e+t,i+d,e+t,e+d)}}i=e}},Ae=(e,t,n,r,i,a,o,s=9)=>ke([[-1,.03],[-.73,.713],[0,1],[.73,.713],[1,.03]].map(([o,s])=>[t+i*o,n,s*r,s*a,.901+.19*o,e]),o,s),je=M?.181:.211;for(let e of[-1,1]){let t=d(-.066,.045)+e*ue*we,n=e*d(.098,.211),r=e*d(.063,.14),i=e*.091;Oe([n,.002,t+.045],.113,.019,.238,Te(ae,.4)),Ae(n,.048,t+.052,.055,.045,.13,ae),ke([[.066,t,.068,.079,.43,n],[.113,t,.075,.088,.69,n],[.131,t,.068,.081,.53,n],[.204,t*.8,.067,.078,.82,n],[.34,t*.48,.071,.081,.96,r],[.46,.061,.073,.077,.79,r],[.489,.069,.084,.09,.87,r],[.524,.069,.078,.088,.93,r],[.759,0,.098,.108,.79,i],[.909,0,.103,.13,.64,i],[1,0,.088,.114,.4,i]],ie,9,!0)}let R=je*j;if(ke([[.839,0,R*.71,.128,.41],[.874,0,R*.95,.144,.67],[.938,N*.12,R*.98,.15,.91],[.961,N*.19,R*.944,.134,.778],[1.024,N*.43,R*.93,.152,.94],[1.067,N*.53,R*.967,.148,.76,P*.296],[1.111,N*.566,R*.909,.146,.66,P*.41],[1.149,N*.62,R*(M?.767:.911),.151,.92,P*.5],[1.181,N*.72,R*(M?.746:.859),.144,.682,P*.597],[1.305,N*.85,R*.946,.152,.94,P],[1.381,N,R,.143,1.02,P],[1.475,N,R,.106,.776,P],[1.514,N,R*.763,.096,.726,P],[1.542,N,.077,.084,.324,P]],F,16,!0),ee&&(ke([[.962,N*.19,R*.967,.143],[1.018,N*.41,R*.958,.159]],I,16,!0),ke([[1.12,N*.58,R*.952,.158,1,P*.43],[1.172,N*.697,R*(M?.792:.899),.154,1,P*.574]],I,16,!0),Oe([P-.095,1.318,N+.139],.064,.095,.041,v),De([P-.11,1.411,N+.139],[P-.11,1.511,N+.116],.007,v)),te){for(let e of[-1,1])De([P+e*.064,1.51,N+.076],[P+e*.004,1.344,N+.156],.011,Te(F,.62)),De([P+e*.004,1.344,N+.149],[e*.004,.891,.143],.005,Te(F,.58));Oe([P,1.333,N+.157],.01,.024,.009,b),Oe([P-.091,1.357,N+.137],.057,.022,.014,I)}else if(l()<.57)for(let e=0;e<4;e++)Oe([P,1.312-e*.026,N+.154],.146-.017*e,.013,.007,I);let Me=!se&&l()<.42&&!(fe||pe),Ne=d(1.375,r?1.856:1.705),Pe=Ed(Math.round(D*23612)),z=!M&&Pe()<.521;if(te&&Pe()<.564&&!ee){Ae(P,1.489,N-.073,.158,.099,.129,Te(F,.8),14);for(let e of[-1,1])De([P+e*.113,1.503,N+.022],[P+e*.038,1.487,N+.092],.039,F,.026),De([P+e*.043,1.503,N+.094],[P+e*.024,1.324+e*.023,N+.153],.004,I)}else ke([[1.506,N+.006,.116,.097,.78,P],[1.537,N+.014,.095,.09,.49,P],[1.546,N+.015,.093,.09,.72,P],[1.55,N+.019,.069,.072,.58,P]],F,17);let Fe=f.vertices.length/3,Ie=Pe()*.105-.012,Le=!Me&&!me&&!se&&Pe()<.63,Re=Pe()<(te?.47:.318)||ee;for(let e of[-1,1]){let t=[P+e*R*.86,1.418,N],n=[P+e*(R+d(.012,.082)),se?1.238:1.129,N+(se?.195:Me?.076:d(.006,.062))],r=le?[P+e*.074,Ne-.019,N+.363]:ce?[P+e*.072,1.649,N+.249]:Me?[P-e*.111,1.168+e*.044,N+.184]:[P+e*(R+.012),.821,N+.102];if(he){let[t,i,o]=_(D-a*(P+e*(R+.048)+Ce)*k);r=[((t-be)*_e+(o-Se)*ve)/k-Ce,(i-xe+.019)/k,((o-Se)*_e-(t-be)*ve)/k-.009],n[0]=r[0]+.061*e,n[1]=r[1]-.043,n[2]=r[2]-.239}else e===ue&&(fe||pe)?(n[0]=P+e*(fe?.342:.268),n[1]=fe?1.663:1.488,n[2]=N+.238,r=[P+e*(fe?.255+.24*Pe():.087),fe?1.913:1.724,N+(fe?.334+Ie:.217)]):!Me&&me&&(e===ue||de>.756)?(n[2]=N-.086,r=[P+e*.152,.897,N+.112]):se?n[1]+=.827*((ce?1.641:Ne)-1.563):Me||(Le&&e===-ue?(n[0]+=e*.102,n[2]=N-.112,r=[P+e*(R-.021),1.013,N+.071]):(n[2]-=Ie,r[0]-=.048*e,r[2]+=Ie+.044,r[1]+=.071+Pe()*.084));let i=t.map((e,t)=>wd(e,n[t],.61)),o=n.map((e,t)=>wd(e,r[t],.846));Ae(...t,.085,.081,.081,F,10),De(t,i,.087,F,.076,10);let s=(e,t,n)=>e.map((e,r)=>wd(e,t[r],n));if(Re&&(De(s(t,i,.46),s(t,i,.677),.085,I,.083,11),De(s(t,i,.732),s(t,i,.786),.0835,I,.083,11)),De(s(t,i,.86),i,.083,Te(F,.69),.079,12),De(i,s(i,n,.16),.079,Te(F,.63),te?.073:.052,12),te&&(De(s(n,o,.39),s(n,o,.81),.069,F,.061,11),De(s(n,o,.81),o,.06,Te(F,.67),.046,11),De(s(i,n,.74),n,.073,Te(F,.77),.076,11)),De(i,n,te?.076:.053,te?F:ne,te?.07:.052,10),Ae(...n,.057,.062,.057,te?F:ne),De(n,o,te?.063:.052,te?F:ne,te?.049:.034,10),De(o,r,.033,ne,.037),he){let[e,t,n]=r;Ae(e,t,n,.046,.024,.043,ne);for(let r=-1.5;r<2;r++){let i=e+r*.0195;De([i,t+.006,n+.021],[i,t-.003,n+.048],.012,ne,.011),De([i,t-.003,n+.048],[i,t-.053+.006*Math.abs(r),n+.035],.011,Te(ne,.81),.009)}}else Ae(...r,.038,.06,.029,ne);if(fe&&e===ue)for(let e=0;e<4;e++){let[t,n,i]=r;De([t+(e-1.5)*.015,n+.022,i],[t+(e-1.5)*.026,n+.14-.01*Math.abs(e-1.5),i+.024],.011,ne,.008)}if(le)for(let t=0;t<4;t++)De([r[0],Ne+.017-t*.016,r[2]+.021],[r[0]-e*.034,Ne+.015-t*.016,r[2]+.027],.008,ne)}le&&(Oe([P,Ne-.044,N+.373],.164,.088,.015,v),Oe([P+.046,Ne+.004,N+.382],.035,.033,.009,Te(v,2)),De([P+.052,Ne+.019,N+.385],[P+.052,Ne+.019,N+.39],.009,v)),ce&&(Oe([P,1.606,N+.184],.148,.11,.077,v),De([P,1.661,N+.227],[P,1.661,N+.435],.052,Te(v,1.4),.062,16),De([P,1.661,N+.393],[P,1.661,N+.403],.063,Te(I,1.19),.063,16),De([P,1.661,N+.43],[P,1.661,N+.437],.046,K(2701653),.046,16));let ze=f.vertices.length/3,Be=N+.049;if(De([P,1.485,N],[P,1.638,Be],.071,Te(ne,.72),.065,11),ee)for(let e of[-1,1])Ae(P+e*.104,1.654,Be,.027,.062,.046,v),De([P+e*.11,1.684,Be],[P+e*.066,1.802,Be],.014,v);let Ve=z?ne.clone().lerp(re,.889):Te(ne,M?.862:.636),He=M?.064:.075,Ue=M?.043:.049;ke([[1.552,Be+.053,.016,.022,.36,P],[1.569,Be+.048,Ue,.062,.73,P],[1.597,Be+.015,He,.095,.604,P],[1.616,Be+.009,He,.101,.855,P]],Ve,18),ke([[1.604,Be+.011,He*.993,.097,.443,P],[1.631,Be+.006,.079,.103,.736,P],[1.651,Be,.088,.108,.937,P],[1.668,Be-.004,.085,.094,.179,P],[1.687,Be-.003,.088,.113,oe?.421:1.01,P],[1.717,Be-.006,.09,.106,oe?.264:.768,P],[1.755,Be-.016,.079,.095,1,P],[1.793,Be-.02,.016,.027,.88,P]],ne,20),De([P,1.683,Be+.099],[P,1.639,Be+.126],.0085,ne,.013),Ae(P,1.639,Be+.117,.018,.009,.014,ne),De([P-.023,1.614,Be+.112],[P+.023,1.614,Be+.112],.0051,K(5778725));for(let e of[-1,1])Ae(P+e*.087,1.645,Be-.005,.014,.032,.018,Te(ne,.93)),Ae(P+e*.034,1.668,Be+.094,.021,.011,.009,Te(ne,.211)),Ae(P+e*.034,1.668,Be+.101,.014,.004,.003,Te(y,.219)),Ae(P+e*.032,1.668,Be+.105,.006,.006,.002,v),De([P+e*.013,1.684,Be+.11],[P+e*.058,1.681,Be+.083],.0075,Te(re,.55),.005),z&&(De([P,1.626,Be+.109],[P+e*.028,1.614,Be+.104],.005,re,.006),De([P+e*.073,1.645,Be+.018],[P+e*.066,1.607,Be+.031],.014,Ve,.021)),L&&(Ae(P+e*.04,1.671,Be+.099,.036,.022,.016,v,12),De([P+e*.033,1.683,Be+.115],[P+e*.064,1.684,Be+.103],.0029,b),De([P+e*.07,1.677,Be+.097],[P+e*.096,1.672,Be+.004],.005,v));if(L&&De([P-.016,1.67,Be+.111],[P+.016,1.67,Be+.111],.005,v),!oe&&M){Ae(P,1.626,Be-.084,.104,.179,.073,re,12);for(let e of[-1,1])Ae(P+e*.086,1.63,Be-.031,.036,.129,.076,re)}let We=oe?1:d(.76,1.28);ke([[1.677,Be-.066,.089,.062,.63,P],[1.72,Be-.016,.096,.117,.83,P],[1.73+.041*We,Be-.023,.096,.113,1,P],[1.757+.044*We,Be-.012,.057,.071,.98,P],[1.768+.046*We,Be-.018,.004,.003,.876,P]],oe||re,14,!oe),oe&&(Ae(P,1.716,Be+.126,.092,.009,.071,oe,14),Oe([P,1.738,Be+.097],.041,.017,.005,y));let Ge=d(.752,1.019),Ke=D+(se?d(-2.11,3.4):d(-1.078,6.242)),qe=Ee(P,1.451,N),Je=(Pe()-.48)*(se?.125:.34),Ye=ce?.041:le?.53*(1.669-Ne):Pe()*.254-.033,Xe=ce?0:(Pe()-.5)*(r?.502:.266),Ze=new V(...Ee(P,1.545,Be-.021)),Qe=new pn(_e*Ye-ve*Xe,0,ve*Ye+_e*Xe),$e=new V;for(let e=t;e<f.vertices.length/3;e++){e>=ze&&($e.fromArray(f.vertices,e*3).sub(Ze).applyEuler(Qe).add(Ze),$e.toArray(f.vertices,e*3));let t=(f.vertices[3*e+1]-xe)/k,n=he?0:ce?1:le?.836:.29,r=e>=Fe&&e<ze?n:n*U(.63,1.42,t)+(1-n)*U(1.512,1.622,t);p.push(qe[0],qe[2],Ke,a*r*Ge),m.push(A+Je,Math.abs(ye))}}let T=f.add(e,n);T.geometry.setAttribute(`joint`,new Er(p,4)),T.geometry.setAttribute(`sight`,new Er(m,2)),T.customDepthMaterial=r}function ag(e,t){let n={value:0},r=rg(new No({vertexColors:!0,roughness:.723,side:2}),n),i=rg(new Io({depthPacking:Ie}),n);for(let n of ef)ig(e,t(n.s),r,i,n);return e=>n.value=e.player.s}var og=K(0xf1f0df),sg=K(0xc12e1e),cg=K(1715011),lg=K(0x9a9993),ug=K(5787459);function dg(e,t,n,r,i,a){let o=(e,t)=>Np(W(e,t*(tf(e)+(t<0?.566:.54))+.042*Math.sin(2.2*e+.83)*6.7,6.7)),s=o(i,-1),c=o(a,1),l=Math.round(s.distanceTo(c)/.53),u=e=>{let t=s.clone().lerp(c,e);return t.y-=3.54*e*(1-e),t},d=new Lp;for(let e=0;e<l;e++){t.line(u(e/l).toArray(),u((e+1)/l).toArray(),.013,ug,.013,4);let n=[sg,og,cg,og][e%4],r=d.vertices.length/3;for(let t=0;t<=5;t++){let i=t/5;for(let t of[-1,1]){let r=u((e+.5+t*.383*(1-.993*i))/l);r.y-=.492*i,d.vertex(r.toArray(),n,t*2,i)}let a=r+2*t;t&&d.index.push(a-2,a-1,a,a-1,a+1,a)}}let f=d.add(e,n);f.customDepthMaterial=r,f.geometry.computeBoundingBox(),f.geometry.boundingBox.expandByScalar(.38),f.geometry.computeBoundingSphere(),f.geometry.boundingSphere.radius+=.38}function fg(e,t,n,r){let i=tf(t)+n,[a,o,s]=W(t,i,Yh(t,i)),c=yf(t),l=Math.cos(c),u=Math.sin(c),d=(e,t,n)=>[a+l*e+u*n,o+t,s+u*e-l*n],f=r.clone().multiplyScalar(.47),p=[[-1.73,-2.7],[1.73,-2.7],[1.73,2.7],[-1.73,2.7]];for(let n=0;n<4;n++){let[a,o]=p[n],[s,c]=p[(n+1)%4],l=W(t+o,i+a,Yh(t+o,i+a)-.31);e.line(l,d(a,2.59,o),.041,lg),e.line(d(a,2.27,o),d(a*.73,2.64,o*.82),.026,lg),e.line(d(a,2.51,o),d(s,2.51,c),.047,lg),e.quad(d(a,2.24,o),d(s,2.24,c),d(s,2.64,c),d(a,2.64,o),r,1,1,0,0,f),e.quad(d(a,2.24,o),d(s,2.24,c),d(s,2.29,c),d(a,2.29,o),og);let u=(e,t)=>d(.004*e,3.83,t*.36);e.quad(d(a,2.64,o),d(s,2.64,c),u(s,c),u(a,o),r),e.line(d(a,2.64,o),u(a,o),.027,f)}e.quad(d(1.71,-.4,-2.68),d(1.71,-.4,2.68),d(1.71,2.5,2.68),d(1.71,2.5,-2.68),f)}function pg(e,t){let n=tf(_d)+.83,[r,i,a]=W(_d),o=yf(_d),s=(e,t,n)=>[r+Math.cos(o)*e-Math.sin(o)*n,i+t,a+Math.sin(o)*e+Math.cos(o)*n],c=(e,n,r=.039)=>t.line(e,n,r,lg,r,8);for(let e of[-.269,.269]){for(let t of[5.16,6.44])c(s(-n,t,e),s(n,t,e),.063);for(let t=0;t<14;t++){let r=n*(t/7-1),i=r+n/7;c(s(r,t%2?6.44:5.16,e),s(i,t%2?5.16:6.44,e))}}for(let e of[-1,1]){let r=n*e;for(let e of[-.269,.269])for(let t of[-1,1])c(s(r+t*.26,1.62,e),s(r+t*.26,6.46,e),.057);for(let t=0;t<9;t++){let n=1.62+.535*t;c(s(r-.26*e,n,-.269),s(r-.26*e,n+.535,.269)),c(s(r-.26*e,n,.269),s(r-.26*e,n+.535,-.269))}for(let e of[1.62,2.31,4.92,5.14,6.44])t.box(s(r,e,0),.67,.097,.67,o,lg)}let l=Pp(2048,320,(e,t,n)=>{e.fillStyle=`#141720`,e.fillRect(0,0,t,n);for(let n of[0,t-384])for(let t=0;t<5;t++)for(let r=0;r<6;r++)e.fillStyle=(r+t)%2?`#20222a`:`#f8f5e9`,e.fillRect(n+r*64,t*64,64,64);e.fillStyle=`#edf339`;for(let r of[396,t-416])e.fillRect(r,0,20,n);e.textAlign=`center`,e.fillStyle=`#fffef2`,e.font=`italic 1000 289px Arial`,e.fillText(`FINISH`,t/2,263)}),u=new Lp,d=n+.31;u.quad(s(-d,5.09,.35),s(d,5.09,.35),s(d,6.51,.35),s(-d,6.51,.35),og),u.add(e,new No({map:l,side:2,roughness:.83}))}function mg(e,t,n,r,i){let a=Ed(t*113),o=K(2631463);for(let s=0;s<r;s++){let r=t+2.05*s,{pads:c,trim:l}=e(r),u=(s%4<2?sg:og).clone().multiplyScalar(.82+.29*a()),d=.971+a()*.078,f=i+.057*a(),p=(e,t,i)=>{let a=r+e,o=n*(tf(a)+f+i);return W(a,o,t+Math.min(.06,Yh(a,o)))},m=[[-.21,.03],[.043,0],[.52,-.035],[.91,0],[.991,.046],[1,.139],[.984,.391],[.917,.452],[-.21,.45]],h,g;for(let e of[0,.021,.076,.28,.39,.421,.485,.93,1.54,1.61,1.647,1.731,1.974,2.027,2.047]){let t=Math.max(0,1-Math.min(Math.abs(e-.407),Math.abs(e-1.632))/.087),n=Math.max(0,1-Math.min(e,2.047-e)/.084),r=.041*t+.082*n,i=m.map(([t,n],i)=>p(e,d*t-r*Math.max(0,t),n+r*(1-4*n)+.016*Math.sin(i*23+e*16)));if(h)for(let t=1;t<i.length;t++){let n=g>=.39&&e<=.421||g>=1.61&&e<=1.647?o:u,r=t<=2?n.clone().multiplyScalar(t===1?.21:.64):n;c.quad(h[t-1],i[t-1],i[t],h[t],n,e-g,.39,g,t*.39,r)}(e===0||e===2.047)&&l.quad(i[0],i[3],i[7],i[8],u),h=i,g=e}}}function hg(e,t,n,r){for(let[i,a,o,s]of[[19,-1,2,2.14],[95,1,1,2.12],[276,-1,2,2.01],[374,1,2,2.87],[482,1,1,4.6],[638,1,3,4.4],[832,1,2,2.16],[998,-1,2,2.66],[1212,-1,2,2.67],[1282,1,2,4.37],[1692,-1,2,2.69],[1827,-1,5,2.83],[1852,1,3,2.31],[1882,-1,3,2.55]]){let c=new Lp;for(let t=0;t<o;t++){let n=i+t*4.3,r=a*(tf(n)+s),o=Np(W(n,r,Yh(n,r))),l=4.85+.31*Math.cos(n);e(n).trim.line(o.clone().setY(o.y-.35).toArray(),o.clone().setY(o.y+l+.144).toArray(),.043,lg,.027);let u=[sg,cg,og][t%3],d=(e,t)=>[o.x+1.39*e,o.y+l-1.014*t-.21*e*e,o.z+.876*e];for(let e=0;e<12;e++)for(let t=0;t<8;t++){let n=e/12,r=t/8,i=e<3&&(e+t)%2;c.quad(d(n,r),d(n+1/12,r),d(n+1/12,r+.125),d(n,r+.125),i?u===og?cg:og:u,1/12,.125,n,r)}}let l=c.add(t,n);l.customDepthMaterial=r,l.geometry.computeBoundingBox(),l.geometry.boundingBox.expandByScalar(.61),l.geometry.computeBoundingSphere(),l.geometry.boundingSphere.radius+=.61}}function gg(e,t){let n={value:0};function r(e){return e.onBeforeCompile=e=>{e.uniforms.seconds=n,e.vertexShader=`uniform float seconds;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        float d=uv.y;
        float gust=sin(.8*position.x-.67*position.z-5.2*seconds);
        float ripple=sin(5.*position.x+2.4*position.z+8.*d-19.*seconds);
        // The pennant vertices use signed side indices (+/-2).
        // A rectangular flag uses true UVs, with zero at the hoist.
        if(abs(uv.x)<1.5){
          float fold=sin(9.*uv.x-13.*seconds+.34*position.z+1.4*d);
          float wave=uv.x*(.38*gust+.136*fold+.066*ripple);
          transformed.xz+=vec2(-.52,.85)*wave-vec2(.139,.088)*uv.x*fold*fold;
          transformed.y+=uv.x*(.127*gust+.065*fold);
        }else{
          float angle=.37+.29*gust+.22*d*ripple;
          transformed.xz+=vec2(.404,.281)*sin(angle)*d;
          transformed.y+=.492*(1.-cos(angle))*d;
        }
      `)},e}let i=r(new Fo({vertexColors:!0,side:2,flatShading:!0})),a=r(new Io({depthPacking:Ie,side:2}));hg(t,e,i,a);for(let[e,n,r,i]of Jd)mg(t,e,n,r,i);for(let[n,r]of $d)dg(e,t(n).trim,i,a,n,r);for(let[e,n,r]of[[644,6,cg],[1282,6.64,og],[1848,4.89,cg],[1854,4.89,og],[1881,5.73,sg],[1887,5.73,og]])fg(t(e).trim,e,n,r);return pg(e,t(_d).trim),e=>n.value=e}var _g=K(0xc9bca5),vg=K(2435624),yg=K(0xf5eace),bg=K(5658706),xg=K(0xb99b5d),Sg=[[`THE HARBOUR INN`,`#75352c`],[`KELLY & SONS`,`#264e48`],[`POST OFFICE`,`#ad2920`],[`ISLAND BAKERY`,`#294154`]];function Cg(){return new No({map:Pp(2048,1024,e=>{e.textAlign=`center`,e.textBaseline=`middle`;for(let[t,[n,r]]of Sg.entries()){let i=t*256;e.fillStyle=r,e.fillRect(0,i,1536,256),e.strokeStyle=`#d6b974`,e.lineWidth=4,e.strokeRect(20,i+19,1220,218),e.fillStyle=`#fff3cf`,e.font=`bold 130px Georgia, serif`,e.fillText(n,630,i+133,1160),e.beginPath(),e.arc(1408,i+128,99,0,G),e.stroke(),t===2?(e.font=`bold 84px Arial`,e.fillText(`PO`,1408,i+130)):(e.font=`italic bold 146px Georgia, serif`,e.fillText(t===0?`H`:n[0],1405,i+136));let a=Ed(t+8);for(let t=0;t<4700;t++)e.fillStyle=t%2?`#fff1d919`:`#0b0c102a`,e.fillRect(a()*1528,i+a()*256,1+a()*4,a()*6)}e.fillStyle=`#efe8d0`,e.fillRect(1536,560,512,108),e.fillStyle=`#1a2026`,e.font=`bold 76px Georgia, serif`,e.fillText(`TELEPHONE`,1792,620,459),e.translate(1792,256),e.fillStyle=`#1a2026`,e.beginPath(),e.arc(0,0,240,0,G),e.fill(),e.strokeStyle=`#ffde93`,e.lineWidth=9,e.beginPath(),e.arc(0,0,224,0,G),e.stroke(),e.fillStyle=`#ffde93`;for(let t=0;t<60;t++){let n=t%5==0;e.fillRect(n?-8:-3,-207,n?16:6,n?49:18),e.rotate(G/60)}e.rotate(-1.01),e.fillRect(-11,-129,22,166),e.rotate(2.16),e.fillRect(-8,-181,16,231)}),roughness:.57,alphaTest:.48,side:2})}function wg(e,t,n,r,i,a,o){let s=i<0?r>30&&r<40?0:r>202&&r<218?2:-1:r>112&&r<125?1:r>383&&r<399?3:-1;if(s<0)return;let{trim:c,sign:l}=e,u=K(Sg[s][1]),d=a*.44,f=Math.min(2.67,o-.68);n(0,f,-.162,d*2,.492,.301,u),n(0,f+.481,-.188,d*2+.14,.064,.407,bg),n(0,f-.018,-.158,d*2+.075,.057,.372,u);let p=.75-s*.25,m=(e,n)=>t(-i*d*e,f+n,-.314);l.quad(m(-1,.036),m(1,.036),m(1,.48),m(-1,.48),yg,.609,.242,.003,p+.004);let h=-d+.29,g=f+.376,_=(e,n)=>t(h,n,-e);c.line(_(.11,g),_(1.386,g),.036,vg),c.line(_(.145,Math.min(o-.08,g+.632)),_(.938,g),.026,vg);for(let e of[.547,1.134])c.line(_(e,g),_(e,g-.244),.012,vg);n(h,g-1.054,-.84,.104,.86,.84,vg);let v=(e,n)=>t(h-.053,g-.624+n*.392,-.84+i*e*.392);if(l.quad(v(-1,-1),v(1,-1),v(1,1),v(-1,1),yg,.119,.24,.628,p+.005),s===2||f<2.5)return;let y=-d+1.05,b=d-.31;for(let e of[y,b])c.line(t(e,f-.68),t(e,f-.415,-1.242),.022,vg),c.line(t(e,f),t(e,f-.415,-1.242),.023,vg);let x=Math.floor((b-y)/.244)|1;for(let e=0;e<x;e++){let n=y+(b-y)*e/x,r=y+(b-y)*(e+1)/x,i=e%2?yg:u,a=(e,n=0)=>t(e,f-.414-n,-1.252);c.quad(t(n,f,-.264),t(r,f,-.264),a(r),a(n),i),c.quad(a(n),a(r),a(r,.113),a(n,.113),i)}}function Tg(e){let{ashlar:t,roof:n,trim:r,sign:i}=e,a=96.3,o=yf(a),[s,c,l]=W(a,10.69),u=(e,t,n)=>[s+Math.cos(o)*e-Math.sin(o)*n,c+t,l+Math.sin(o)*e+Math.cos(o)*n],d=K(0xf2ebdc).multiplyScalar(1.27),f=(e,t,n,r,i,a,s,c)=>e.box(u(t,n,r),i,a,s,o,c);f(t,0,-2,0,6.42,20.7,6.42,d);for(let[e,t]of[[5.6,3.39],[12.95,3.36],[17.31,3.46],[18.69,3.35]])f(r,0,e,0,t*2,.216,t*2,_g);for(let e of[-1,1])for(let n of[-1,1]){for(let[i,a,o]of[[-1.6,1.51,7.24],[5.6,1.23,7.43],[12.96,.932,6.78]])f(t,e*3,i,n*3,a,o,a,d),f(r,e*3,i+o-.093,n*3,a+.115,.154,a+.115,_g);r.line(u(e*3,19.8,n*3),u(e*3,21.23,n*3),.514,_g,.074,8)}let p=(e,t,n,i,a)=>{let o=(r,o,s)=>e(t+r*i,n+o*a,s);r.quad(o(-.5,0,.013),o(.5,0,.013),o(.5,.76,.013),o(-.5,.76,.013),vg),r.quad(o(-.5,.76,.013),o(.5,.76,.013),o(.003,1,.013),o(-.003,1,.013),vg);for(let e of[-.5,.5])r.line(o(e,0,.025),o(e,.76,.025),.082,_g),r.line(o(e,.76,.025),o(0,1,.025),.084,_g);for(let e=0;e<9;e++)r.line(o(-.44,.072*e+.04,.04),o(.44,.072*e+.04,.04),.038,bg)};for(let e=0;e<4;e++){let t=Math.cos(e*G/4),n=Math.sin(e*G/4),a=(e,r,i)=>u(e*t+n*(3.21+i),r,(3.21+i)*t-n*e);for(let e of[-1,0,1])p(a,e*1.27,13.74,.87,2.91);for(let e=-2;e<=2;e++){let t=a(e*1.14,18.88,-.23);r.box(t,.557,.644,.57,o,_g)}if(e>0&&e<3)continue;r.line(a(0,10.18,0),a(0,10.18,.122),1.582,xg,1.53,32);let s=(e,t)=>a(e*1.496,10.18+t*1.496,.13);i.quad(s(-1,-1),s(1,-1),s(1,1),s(-1,1),yg,.248,.496,.751,.502);for(let e of[-1,1])p(a,e*.63,2.24,.91,2.862)}f(t,0,-2,-10.6,8.6,9.2,15.4,d);for(let e of[-1,1]){n.quad(u(e*4.54,7.05,-2.9),u(e*4.54,7.05,-18.64),u(0,11,-18.64),u(0,11,-2.9),yg,6,2.3);for(let n=0;n<4;n++){let r=-5-n*3.66;f(t,e*4.33,-1,r+.95,.8,8.49,.61,d),p((t,n,i)=>u(e*(4.3+i),n,r-t-.74),0,2.6,1.65,3.93)}}t.quad(u(-4.3,7,-18.3),u(4.3,7,-18.3),u(.01,11,-18.3),u(-.01,11,-18.3),d,4,2)}function Eg({trim:e,window:t,sign:n}){let r=206.21,i=yf(r),[a,o,s]=W(r,-tf(r)-.946,.092),c=(e,t,n)=>[a+e*Math.cos(i)-n*Math.sin(i),o+t,s+e*Math.sin(i)+n*Math.cos(i)],l=K(0xb61913),u=K(7017744),d=(t,n,r,a,o,s,l)=>e.box(c(t,n,r),a,o,s,i,l);d(0,-.154,0,1.038,.319,1.038,vg),d(0,.15,0,.923,2.16,.923,vg);for(let e of[-1,1])for(let t of[-1,1])d(e*.443,.15,t*.443,.123,2.135,.123,l);for(let r=0;r<4;r++){let a=Math.cos(r*G/4),o=Math.sin(r*G/4),s=(e,t,n)=>c(e*a-n*o,t,e*o+n*a),u=(t,n,a,o,c,l,u)=>e.box(s(t,n,a),o,c,l,i+r*G/4,u),d=(e,t,n,r,i,a=0)=>e.quad(s(-.392,t,r),s(.392,t,r),s(.392,t+n,r),s(-.392,t+n,r),i,.244,.102,.753,a);d(t,.347,1.685,.471,K(5337995)),u(0,.16,.469,.823,.207,.053,l);for(let e of[-1,1])u(e*.206,.334,.486,.024,1.705,.035,l);for(let e=0;e<=8;e++)u(0,.34+e*.207,.486,.823,.031,.036,l);u(0,2.006,.467,.847,.26,.076,l),d(n,2.045,.168,.507,yg,.349),r===3&&u(.321,.96,.534,.037,.204,.066,xg)}d(0,2.26,0,1.066,.069,1.066,u);for(let e=0;e<8;e++){let t=1.04*Math.sqrt(1-(e/8)**2);d(0,2.329+e*.023,0,t,.025,t,l)}}function Dg(e){for(let[t,n]of[[-4.84,1],[27.93,-1],[74.97,1],[122,-1],[160.4,1],[201,-1],[242,1],[281,-1],[319,-1],[362,1],[413,-1],[449.3,1]]){let r=e(t).trim,i=(e,r=0)=>W(t,n*(tf(t)+.363-r),e),a=yf(t);r.line(i(-.26),i(6.69),.085,vg,.049,10),r.line(i(-.13),i(.826),.139,vg,.113,10);for(let e of[.83,1.3,5.8,6.56])r.line(i(e),i(e+.069),.107,bg,.077,10);r.line(i(6.61),i(6.86,1.21),.041,vg,.034,9),r.line(i(6.08),i(6.786,.88),.024,vg),r.box(i(6.794,1.491),.685,.125,.289,a,vg),r.box(i(6.745,1.5),.571,.053,.222,a,yg),r.line(i(6.922,1.178),i(6.922,1.78),.063,bg,.026,8)}}var Og=Ed(7729),kg=e=>e[Math.floor(Og()*e.length)],Ag=(e,t)=>wd(e,t,Og()),jg=K(0xf5f4e8),Mg=K(1513753),Ng=K(8750984),Pg=K(0xd5d3c9),Fg=K(5394249),Ig=K(0xcac7bb);function Lg(e,t,n,r,i,a,o,s){let c=K(s||6190380),l=s?32:46;for(let s=0;s<l;s++){let l=s*2.39996,u=Math.cos(l),d=Math.sin(l),f=a*Math.sqrt(o()),p=r+a*(.86-.93*f/a+o()*.46),m=a*(.18+o()*.42),h=(e,r,a)=>t(n+u*(f+m*r)-d*m*e,p+a*m,i+d*(f+m*r)+u*m*e),g=o()*.88-.86,_=c.clone().multiplyScalar((.65+1.3*o())*(.84+(p-r)*3)),v=h(0,-.71,-.59),y=h(0,1,g);e.quad(v,h(-.49,.12,.02),y,h(.49,.086,-.095),_,1,1,0,0,_.clone().multiplyScalar(.37))}}function Rg(e,t,n,r,i,a,o){let s=K(o()<.38?3625795:8734763),c=Math.max(4,Math.floor(a*7)),l=[0xa9182c,0xb13445,0xffead9,7095943][Math.floor(o()*4)];n(r,i,-.078,a*.93,.117,.17,s,s.clone().multiplyScalar(.51)),n(r,i+.104,-.078,a*.96,.032,.186,s),n(r,i+.128,-.078,a*.906,.012,.155,K(3220506));for(let n=0;n<c;n++){let s=r+((n+.5)/c-.5)*a*.87,u=i+.116+o()*.05;Lg(e,t,s,u,-.081,.084+o()*.054,o);for(let n=0;n<4;n++)Lg(e,t,s+(o()-.46)*.122,u+.043+o()*.103,-.11-.084*o(),.022+.028*o(),o,l)}}function zg(e,t,n,r,i,a,o,s,c){let l=K(3949120),u=K(0xd8d6cb),d=c()<.49?o:u,f=i+a+.024,p=(e,n,i)=>t(r+e,f+n,i),m=(t,n,r,i=d)=>e.trim.line(p(...t),p(...n),r,i,r,4),h=c();if(h>.38){for(let e of[-1,1])n(r+e*.571,i-.02,-.032,.12,a+.06,.147,d,d.clone().multiplyScalar(.58)),n(r+e*.574,f-.089,-.064,.163,.109,.169,d),n(r+e*.57,i-.041,-.06,.165,.287,.149,l);n(r,f,-.039,1.347,.136,.173,d),n(r,f+.12,-.058,1.429,.04,.271,u)}if(s&&h<.815){let t=.614+c()*.248,i=.195+.104*c();for(let e of[-1,1]){let i=e*.626;n(r+i,f-.517,-.103,.084,.672,.131,d),n(r+i,f+.068,-t*.507,.079,.109,t,d),m([i,-.445,-.09],[i,.098,-t*.84],.048),m([i,-.272,-.08],[i,.107,-t*.526],.024)}let a=(e,n)=>p(.814*e,.215+i*(1-n),-n*t);e.roof.quad(a(-1,0),a(1,0),a(1,1),a(-1,1),K(0xa3a6b3),.762,.453);for(let t of[-1,1])e.trim.line(a(t,.01),a(t,1),.045,l,.046,4);n(r,f+.124,-t,1.681,.092,.071,d),e.trim.line(a(-1,1),a(1,1),.047,Fg)}if(c()<.684){let a=r+(c()>.5?-1:1)*.784,o=(e,n=-.141)=>t(a,i+e,n);n(a,i+1.578,-.019,.106,.225,.082,l),e.trim.line(o(1.711,-.042),o(1.833),.024,l),e.trim.line(o(1.816),o(1.851),.137,l,.044,6),e.trim.line(o(1.621),o(1.816),.067,K(0xb9b295),.097,6),e.trim.line(o(1.602),o(1.633),.034,Mg,.086,6);for(let n=0;n<6;n++){let r=Math.sin(G*n/6),o=Math.cos(G*n/6);e.trim.line(t(a+r*.072,i+1.623,-.141+o*.072),t(a+.1*r,i+1.817,-.141+o*.1),.006,l)}}}function Bg(e){let t=document.createElement(`canvas`),n=t.width=t.height=512,r=t.getContext(`2d`);r.drawImage(e,0,0,n,n);let i=r.getImageData(0,0,n,n).data;return(e,t)=>{let r=Math.floor(n*e)&511,a=511-(Math.floor(n*t)&511);return i[4*(a*n+r)]/255}}function Vg(e,t,n,r,i,a,o,s,c){let l=Math.ceil((i-r)/.021),u=Math.ceil((o-a)/.021),d=l+1;for(let f=0;f<=u;f++)for(let p=0;p<=l;p++){let m=wd(r,i,p/l),h=wd(a,o,f/u),g=m/s+.019*Math.sin(h*3.23+m*.97)+.008*Math.sin(m*4.9-h*4.63),_=h/s+.011*Math.cos(3.29*m+.86*h)+.009*Math.sin(2.27*h-m*2.159),v=g+.0062*Math.sin(21*_+Math.sin(31*g)),y=_+.0062*Math.sin(21*g+Math.sin(31*_)),b=.023*Math.cos(m*4.32+h*.71)+.013*Math.sin(h*9+m*7.2),x=n(v+.006,y+.006),S=(.019+b+.084*(x-.65))*Math.min(1,p/3,(l-p)/3,f/3,(u-f)/3),C=e.vertices.length/3;e.vertex(t(m,h,-S),c.clone().multiplyScalar(.811+.298*x),g,_),p&&f&&e.index.push(C-d-1,C-d,C,C-d-1,C,C-1)}}function Hg(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=Ed(Math.floor(s*6563)),h=!d&&m()<.315,g=-c/2,_=c/2,v=Math.max(3,Math.floor(c/2.36)),y=d?1.725:Ag(.735,1.557),b=Math.floor(Og()*v),x=kg([1,2,2,3,3,4]),S=d?3:x,C=kg([1,1,1,2,2]),w=d?[{t:-4,w:1.06,isDoor:!0},{t:4.024-s,w:y}]:Array.from({length:v},(e,t)=>({t:g+(t+.5)*c/v,w:t===b?1.03:y,isDoor:t===b})),T=d?.539:Ag(.545,.858),E=d?.208:Ag(.069,.377),D=u===1&&Math.sin(1.637*s)>.057,O=o.clone().multiplyScalar(.701+.4*m()),k=D?Math.max(2,S):S,A=e=>Math.max(f(e-.6),f(e+.6))+.102,j=i.clone().multiplyScalar(.71),M=d||r===e.milk,N=d?3.321:M?3.041:2.36,P=(e,n,a,o)=>{if(n-e<.001||o-a<.001)return;if(d&&n>-.1&&o>.01)return Vg(r,t,p,e,n,a,o,N,i);let s=(a,o,s,c)=>r.quad(t(e,a),t(n,a),t(n,o),t(e,o),i.clone().multiplyScalar(c),(n-e)/N,(o-a)/N,e/N,a/N,i.clone().multiplyScalar(s));a<-.01&&o>.28?(s(a,-.012,.29,.516),s(-.012,.258,.61,.99),s(.258,o,.99,1.07)):s(a,o,a<0?.44:.893,1.073)},F=g;for(let{t:i,w:c,isDoor:f}of w){let p=i-c*.5,g=i+c*.5;P(F,p,-1.18,l),F=g;let _=-1.18;for(let v=0;v<u;v++){let y=f&&v===0,b=A(i),x=y?b:v===0?T+(d?0:Math.min(.44,Math.max(-.47,b-.12))):v*2.71+T,S=y?2.17:d?1.404:D?1.063+.117*Math.sin(s):v===0?1.427+.217*Math.cos(s*.39):1.192+.157*Math.cos(s*.61),w=x+S;P(p,g,_,x),_=w;for(let e of[p,g])r.quad(t(e,x),t(e,w),t(e,w,E),t(e,x,E),j,S/2,E/2);for(let e of[x,w])r.quad(t(p,e),t(g,e),t(g,e,E),t(p,e,E),j,c/2,E/2);if(y){let r=(e,t,r,...i)=>n(e,x+t,r,...i),s=a.clone().multiplyScalar(.68),f=K(0xba9953);n(i,x,E+.048,c,S,.102,a,s);for(let e of[-1,1])n(i+e*(c*.5-.029),x,E-.045,.062,S,.089,a);for(let e of[-1,1])for(let t of[.257,1.083]){let n=i+e*.204;r(n,t,E-.014,.312,.664,.026,s);for(let e of[-1,1])r(n+.164*e,t-.015,E-.027,.026,.703,.036,a),r(n,t+.333+.333*e,E-.027,.36,.025,.035,a)}r(i,1.812,E-.018,c-.116,.282,.032,Mg);for(let e of[-1,0,1])r(i+e*.232,1.812,E-.046,.021,.282,.032,a);r(i,.967,E-.045,.332,.063,.043,f),r(i,.975,E-.07,.27,.026,.008,Mg),r(i+.33,1.079,E-.069,.049,.193,.061,f),r(i+.301,1.156,E-.117,.124,.024,.021,f),r(i+.297,1.124,E-.124,.095,.033,.023,f);let p=Pg.clone().multiplyScalar(.484);n(i,x-.42,-.064,1.234,.371,.468,p,Fg),n(i,x-.048,-.066,1.293,.061,.493,K(8552054),Fg),n(i,x+.003,-.022,1.086,.024,.352,Fg),d||zg(e,t,n,i,x,S,a,(u===2||w<l-.619)&&o!==jg,m);continue}let M=K(kg([0xcec7b2,0xedeee8,0xf4ebde,0xe6e6e0])),N=d?.315:Ag(.05,.481);n(i,x,E+.22,c+.01,S,.018,K(1513756));let F=Ag(.39,.87)*(.292+1.93*m());for(let n of[-1,1]){let r=null;for(let a=0;a<=18;a++){let o=i+n*c*(.498-N*a/18),s=E+.123+.022*Math.cos(a*2.15),l=M.clone().multiplyScalar((.196+.082*Math.sin(a*2.15))*(d?1.88:F*(.827+.316*Math.sin(3.87*i)))),u=t(o,x+.033+.008*Math.sin(a*2),s),f=t(o-n*.052*a/18,w,s+.02);r&&e.trim.quad(r.bot,u,f,r.up,l,1,1,0,0,r.hue),r={bot:u,up:f,hue:l}}}for(let e of[p,g])n(e,x,E-.032,.109,S+.03,.093,o);for(let e of[x,w])n(i,e-.033,E-.046,c+.062,.067,.09,o);let I=K(kg([7439761,7374482,9609620,3954281,8356227,3423042])),ee=Math.sin(s*7.42+i*14.6+1.62*v)>.71&&!d?.212:0;for(let r=0;r<2;r++){let a=x+S*.5*r+(r?0:ee),s=E+.026-.042*r;e.window.quad(t(p,a,s),t(g,a,s),t(g,a+S*.5,s),t(p,a+S*.5,s),I);let l=d?K(0xcacecc).multiplyScalar(1.09):o;for(let e=1;e<k;e++)n(p+e*c/k,a,s-.021,d?.011:.022,S*.5,d?.009:.031,l);if(d)for(let e of[1,2])n(i,a+e*S/6,s-.021,c,.009,.017,l);else(C>1||D)&&n(i,a+.25*S,s-.023,c,.02,.027,l);n(i,a-.025,s-.059,c,.057,.075,o,O);for(let e of[p+.065,g-.065])n(e,a,s-.033,.034,S*.5,.047,o)}n(i,x-.107,.008,c+.245,.109,d?.449:.363,o,o.clone().multiplyScalar(.73)),n(i,x-.036,-.015,c+.259,.051,d?.469:.383,o,O),h&&v===0&&m()>.299&&Rg(e.trim,t,n,i,x+.012,c,m),!d&&Og()<.59&&n(i,w+.015,.007,c+.296,.153,.075,Ig,Ig.clone().multiplyScalar(.723))}P(p,g,_,l)}P(F,_,-1.18,l)}function Ug(e){return new jo({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{surroundings:Sm,distortion:{value:e.lime}},vertexShader:`
      attribute vec3 color;
      varying vec3 tint,incident,face;
      varying vec2 st;
      void main(){
        tint=color;
        st=uv;
        face=mat3(modelMatrix)*normal;
        vec4 p=modelMatrix*vec4(position,1.);
        incident=p.xyz-cameraPosition;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`uniform samplerCube surroundings;
      uniform sampler2D distortion;
      varying vec3 tint,incident,face;
      varying vec2 st;
      void main(){
        vec3 incoming=normalize(incident);
        vec3 grain=texture2D(distortion,st*.53).rgb;
        float dirt=texture2D(distortion,st*vec2(2.76,.57)).r;
        vec3 n=normalize(face+vec3(0.,sin(tint.b*65.)*.028+.015*sin(st.y*4.),.013*cos(st.x*4.))+.124*(grain-.537));
        vec3 ray=reflect(incoming,n);
        float fresnel=pow(max(0.,1.-abs(dot(n,incoming))),4.);
        // Project onto the opposite frontage using its distance across
        // the lane. This keeps the trees moving behind the sash.
        vec3 dir=normalize(ray+incident*(abs(dot(n,ray))/7.41));
        vec3 view=textureLod(surroundings,dir,1.047+dirt*.68).rgb;
        float patina=smoothstep(.041,.385,tint.r+.161*dirt);
        vec3 pane=tint*(.063+.231*dirt)+view*vec3(.983,1.012,1.067)*(.39+.814*patina);
        float haze=smoothstep(.32,.77,grain.r*.317+dirt*.59+.121*grain.g);
        pane+=vec3(.068,.062,.053)*haze;
        gl_FragColor=vec4(pane,.127+.597*fresnel+.149*dirt+.074*patina);
      }`})}function Wg(e,t,n,r,i,a,o,s,c,l){let u=Math.sign(t),d=(r,i,a,o,s,c,l)=>e.trim.line(n(t+u*s,r,i),n(t+u*s,a,o),c,l,c,9),f=K(4277578);for(let e of[0,o])d(i-.08,e,i+a,o*.5,.075,.054,Pg),d(i-.189,e,i+a-.109,o*.5,.02,.026,Fg);if(l()<.48){let a=o*.5,d=i+.207,f=.72+l()*.23,p=.84+.24*l();r(t+.023*u,d,a,.053,p,f,Mg),r(t+.044*u,d+.053,a,.033,p*.57,f-.12,K(3291966));for(let e of[-1,1])r(t+.077*u,d,a+e*f*.5,.154,p+.045,.066,s);for(let e of[0,.55,1])r(t+.073*u,d+p*e,a,.134,.061,f+.081,s);r(t+.077*u,d,a,.143,p,.032,s),r(t+.096*u,d-.078,a,.226,.077,f+.245,c),r(t+.058*u,d+p+.07,a,.136,.129,f+.206,Ig);for(let r of[-1,1]){let i=(e,i)=>n(t+.073*u,d+p*i,a+r*e);e.window.quad(i(.027,.035),i(f*.5-.041,.035),i(f*.5-.041,.97),i(.027,.97),K(6451587))}}else for(let e=-2;e<=2;e++)r(t+u*.019,i+.32+.056*e,o*.5,.042,.034,.407,Fg,Mg);let p=Ed(Math.round((t+a+i)*1795));if(p()<.42){let a=o*(.564+.186*p()),l=i-2.12,d=1.304,f=.68+.263*p(),m=(e,r,i)=>n(t+u*e,l+i,a+r);r(t+u*.013,l,a,.033,d,f,K(1974302)),r(t+u*.036,l+.049,a,.018,1.215,f-.06,K(3354666)),e.window.quad(m(.071,-f*.49,.013),m(.071,f*.49,.013),m(.071,f*.49,d),m(.071,-f*.49,d),K(7965841));for(let e of[-.5,0,.5])r(t+u*.084,l,a+f*e,.068,d,e?.061:.024,s);for(let e of[0,.27,.51,.76,1])r(t+u*.09,l+e*d,a,.069,e===.51||e%1==0?.067:.033,f+.05,s);r(t+u*.061,l+d+.066,a,.127,.114,f+.267,Ig),r(t+u*.107,l-.096,a,.221,.096,f+.283,c)}if(p()<.51){let r=(e,r,i)=>n(t+u*(.054-i),r,e),a=.86+p()*1.33,s=Math.min(i+.55,1.89+p()*4.3),c=K(5456172);function l(t,n,i,a,u){let d=r(t,n,-.033);for(let f=0;f<a&&(i=i*.89+(p()-.526)*.63,t=Math.max(.159,Math.min(o*.48,t+i*.163)),n+=.121+.076*p(),!(n>s+.084));f++){let i=r(t,n,-.052);e.trim.line(d,i,u,c),p()>.18&&Lg(e.trim,r,t,n,-.096,.1+.2*p(),p),u>.014&&f>4&&p()<.228&&l(t,n,(p()-.5)*2.65,3+8*p(),.009),d=i}}for(let e=0;e<5;e++)l(a,-.25,(p()-.6)*1.84,(.55+p()*.62)*s/.151,.021)}let m=.326+l()*1.58,h=i-.3+a*.318;if(l()<.56){d(-.297,m,h,m,.097,.062,f),d(h,m,h+.14,m+.138,.097,.058,f);for(let e=.36;e<h;e+=1.41)r(t+.079*u,e,m,.189,.06,.152,Mg);for(let e of[1.63,i-.46])d(e,m,e+.074,m+.487,.079,.031,f)}if(l()<.73&&(r(t+.059*u,1.026,m+.412,.126,.514,.34,K(8750466)),r(t+.124*u,1.058,m+.418,.02,.45,.297,Pg),d(1.535,m+.412,i-.48,m+.441,.031,.018,Fg),d(i-.48,m+.441,i-.382,0,.03,.014,Mg)),l()<.65){let r=o*.56,s=K(5592400);d(i+a-.64,r,i+a+1.26,r,.173,.018,s),d(i+a+1.26,r-.91,i+a+1.26,r+.746,.173,.016,s);for(let o=0;o<6;o++){let c=r-.79+o*.27,l=.42-.029*o;e.trim.line(n(t-l,i+a+1.26,c),n(t+l,i+a+1.26,c),.012,s)}}}function Gg(e,t,n,r,i,a,o,s){let c=.45,l=(o*.5+.21)/(a+.15),u=i-.15+.66/l,d=Math.min(1.22,a*.48),f=d+.361,p=e=>c+e*l,m=(e,n,i=c)=>t(r+e,u+n,i);n(r,u-.063,c,1.184,d+.063,.062,Fg),n(r,u+.023,.41400000000000003,.986,d-.111,.012,Mg),e.window.quad(m(-.48,.066,.406),m(.48,.066,.406),m(.48,d-.088,.406),m(-.48,d-.088,.406),K(6454659));for(let t of[-1,1]){let i=.58*t;e.roof.quad(m(i,-.07),m(i,d-.033,p(d)),m(i,d,p(d)),m(i,d),Pg,.86,.65),e.roof.quad(m(i*1.14,d-.044,.29000000000000004),m(i*1.14,d-.044,p(d)),m(0,f,p(f)),m(0,f,.29000000000000004),Pg,.84,.49),e.trim.line(m(i*1.14,d-.044,.29000000000000004),m(0,f,.29000000000000004),.051,s,.051,5),e.trim.line(m(i,-.04,.433),m(i,d,p(d)),.049,Fg),n(r+t*.523,u,.388,.121,d,.131,s)}e.trim.quad(m(-.58,d-.067),m(.58,d-.067),m(.008,f),m(-.008,f),Ig),n(r,u,.389,.037,d,.047,s);for(let e of[0,.48,.92])n(r,u+d*e,.384,1.081,.064,.084,s);n(r,u-.028,.421,1.253,.051,.283,Ig)}function Kg(e,t,n,r,i,a){let o=Ed(8713+Math.floor(t*1e4)),s=!!a,c=Math.sign(n),l=-r/2,u=r/2,d=c<0&&t>30&&t<58,f=c<0&&t>205&&t<227,p=d?5.62:Ag(5.6,8),m=d?2.181:Ag(1.749,3.15)+(s?.673:f?-.465:0),h=s?2.192:d?2.862:i*2.591+Ag(.115,.642)+(f?.271:0),g=yf(t)+(s||d?0:.035*Math.sin(1.519*t)),_=Math.cos(g),v=Math.sin(g),[y,b,x]=W(t,n),S=(e,t,n=0)=>[y+c*_*n+v*e,b+t,x+c*v*n-_*e],C=(t,n,r,i,a,o,s,c=s)=>e.trim.box(S(t,n,r),o,a,i,g,s,c),w=!d&&Og()<.29&&t>15,T=w?e.stone:s||!d&&Og()<.294?e.milk:e.lime,E=f?e.lime:T,D=E.vertices.length,O=w?K(0xffffff).multiplyScalar(1.45):K(kg([0xfff8e9,0xffffff,0xf8eed9,0xfffafa,0xefecec,0xe6e9e5,0xe1dad0])),k=K(t<15?1594454:kg([2835776,7744550,3688262,1848897,2368810,0xe1e1d9,2643542])),A=s?k:Og()<.53||f?jg:k;f&&(O.set(t<216?0xe9dfc5:0xd4cfbb),k.set(7086874)),s&&O.set(0xe7edf0).multiplyScalar(1.063),d&&O.set(0xe6ebed).multiplyScalar(.803),w||f||s||d||((t>63&&t<82||t>212&&t<260)&&O.set(c===1?0xebcca0:0xc0d4ce),(t>118&&t<155||t>347&&t<365)&&O.set(c===1?0xd7b7ac:0xe6ce99),(t>270&&t<300||t>395)&&O.set(0xb1bcc3));let j=O.clone().multiplyScalar(.61);for(let t of[0,p])t&&E.quad(S(l,-1,t),S(u,-1,t),S(u,h,t),S(l,h,t),O,r/2,(h+1)/2,0,0,j),C(0,h-.178,t,r,.175,.143,s?Fg:Pg),C(0,h-.09,t,r,.115,.23,Fg),t||e.trim.line(S(l,h-.136,-.178),S(u,h-.136,-.178),.072,Mg,.072,9);for(let n of[l,u]){if(!s&&(!d||t<39)&&n===l&&Wg(e,n,S,C,h,m,p,A,O,o),!s&&!d&&Math.sin(t*6.32)>.042){let e=Ed(Math.floor(t*36363)),r=w?K(0xa69e91):O.clone().multiplyScalar(.803+e()*.256),i=Math.sign(n),a=Math.round((h+.53)/.336),o=(h+.531)/a;for(let t=0;t<a;t++){let a=h-.561-o*t,s=t%2?.263:.405,c=t%2?.496:.284,l=r.clone().multiplyScalar(.79+e()*.236);C(n-i*(s*.5-.027),a,-.021,s,o-.017,.052,l),C(n+.012*i,a,c*.5-.036,.063,o-.018,c,l)}}let r=E.vertices.length/3;E.quad(S(n,-1),S(n,-1,p),S(n,h,p),S(n,h),O,p/2,(h+1)/2,0,0,j);let i=p*.5;E.vertex(S(n,h+m,i),O,i*.5,(h+m+1)*.5),E.index.push(r+3,r+2,r+4);for(let t of[0,p]){let r=n+Math.sign(n)*.17;e.trim.line(S(r,h-.09,t),S(r,h+m,i),.076,Fg)}if(d?n===l||t>50:Og()<.75){let r=n-Math.sign(n)*.345,i=O.clone().multiplyScalar(.583+.272*Math.cos(t*.472));E.box(S(r,h+m-.93,p*.5),.94,2.16,.59,g,i,O),C(r,h+m-.42,p*.5,.64,.479,1.014,Fg,Mg),C(r,h+m+1.19,p*.5,.74,.14,1.08,Fg),C(r,h+m+1.31,p*.5,.68,.06,1.02,Pg);for(let i of d||Math.cos(t+n)<.19?[-.207,.207]:[-.27,0,.27]){let t=Ag(1.614,1.93)+(d?.247:0),n=K(kg([0xb27d54,0xd8bc92,8473142,9270626]));e.trim.line(S(r,h+m+1.34,p*.5+i),S(r,h+m+t,p*.5+i),.105,n,.085,9),e.trim.line(S(r,h+m+t-.074,p*.5+i),S(r,h+m+t,p*.5+i),.112,n,.103,12),e.trim.line(S(r,h+m+t-.164,p*.5+i),S(r,h+m+t-.138,p*.5+i),.097,Fg,.099,12)}}}for(let t of[-.21,p+.21]){let n=K(0xa1a5ad).multiplyScalar(Ag(.6,1));if(s&&t<0){let r=Ed(381),i=Math.ceil((p*.5-t)/.164);for(let a=0;a<i;a++){let o=a/i,s=(a+1.19)/i,c=l-.18;for(;c<u+.18;){let i=Math.min(u+.18,c+.232+r()*.16),l=.019+r()*.013,d=n.clone().multiplyScalar(.923+.703*r()),f=(e,n,r=0)=>S(e,h-.15+(m+.15)*n+r,wd(t,p*.5,n)),g=f(c,o,l),_=f(i,o,l);e.roof.quad(g,_,f(i,s),f(c,s),d,(i-c)*.64,.177,c*.64,a*.16),e.trim.quad(f(c,o),f(i,o),_,g,Fg,1,1,0,0,Mg),c=i}}for(let n of[u-.34,u+.05]){let r=(e,r)=>S(n,h-.16+(m+.15)*e+r,wd(t,p*.5,e));e.roof.quad(r(0,0),r(1,0),r(1,.176),r(0,.176),Pg,2.44,.122)}for(let n=0;n<11;n++){let r=(e,n,r)=>S(u+n,h+.014+(m+.15)*e+r,wd(t,p*.5,e)),i=n/11,a=(n+1)/11;e.roof.quad(r(i,-.35,.023),r(i,.066,.023),r(a,.066,0),r(a,-.35,0),Pg,.35,.337,n*.483,.5)}}else e.roof.quad(S(l-.18,h-.15,t),S(u+.18,h-.15,t),S(u+.18,h+m,p*.5),S(l-.18,h+m,p*.5),n,r/2.6,1.8)}e.trim.line(S(l-.21,h+m,p*.5),S(u+.21,h+m,p*.5),.115,Fg);let M=[];for(let e=0;e<=8;e++)M.push(...S(wd(l,u,e/8),h+m,p*.5));if(e.roof.ridges.push(new Float32Array(M)),!s&&m>1.97&&Math.cos(t*1.427)>(i===1?-.21:.59))for(let t of r>8.3?[-r*.238,r*.238]:[0])Gg(e,S,C,t,h,m,p,A);if(s)for(let n=l;n<u;n+=.15+o()*.69){let r=W(t+n,c*tf(t+n))[1]-b+.036;Lg(e.trim,S,n,r,-.066,.028+o()*.053,o)}let N=e=>W(t+e,c*tf(t+e))[1]-b,P=s?.013:.095;if(!s)for(let n=l;n<u;n+=.932){let r=Math.min(n+.932,u),i=.206+.058*Math.sin(t+n*.73);e.paving.quad(S(n,N(n),-.013),S(r,N(r),-.013),S(r,N(r)+i,-.013),S(n,N(n)+i,-.013),Pg,.714,.193,n,0,Fg)}for(let t of[l+.117,u-.112]){let n=N(t),r=s?Fg:Mg;e.trim.line(S(t,n+.16,-.064),S(t,h-.225,-.064),.052,r,.054,9),e.trim.line(S(t,h-.225,-.064),S(t,h-.157,-.178),.052,r),e.trim.line(S(t,n+.16,-.064),S(t,n+.08,-.16),.051,r);for(let r=n+.34;r<h-.3;r+=1.54)e.trim.line(S(t,r,-.063),S(t,r+.059,-.063),.061,Fg,.062,9),C(t,r,-.043,.165,.037,.069,Fg)}Hg(e,S,C,E,O,k,A,t,r,h,i,s,e=>P+N(e),a),wg(e,S,C,t,c,r,h),E.heights??=[];for(let e=D;e<E.vertices.length;e+=3){let t=v*(E.vertices[e]-y)-_*(E.vertices[e+2]-x);E.heights.push(E.vertices[e+1]-b-N(t)-P)}}function qg(e,t,n,r=0,i=1.785+.114*Math.sin(t*.42)+(t>600&&t<652?.505:0)){let a=.42*t,o=Yh(t,n),s=W(t,n,o-.026),c=W(t,n+r*i,o+i),l=K(0xe16919).multiplyScalar(.637+.14*Math.cos(t)),u=[.181,.566,.951],d=(e,t)=>t+.006*Math.cos(e*G+a)+.002*Math.sin(e*G*3+t),f=(e,n,r=0)=>{let i=e*G+.168*Math.sin(t),o=.5+.038*Math.sin(n*10+t),l=Math.abs(e-o),f=Math.min(...u.map(t=>Math.abs(d(e,n)-t))),p=40*n+3*Math.sin(4*i+n*13)+4.64*Math.cos(3*i-a),m=(.5+.5*Math.cos(p))**2,h=.241-.026*Math.exp(-126*f)-.015*Math.exp(-625*f*f)+.011*Math.sin(4*i+n*2.11)+.006*Math.cos(i*3-n*10)-.018*m*(.56+.44*Math.cos(i+a+11*n))+.01*Math.exp(-2401*l*l)+r;return n>.979&&(h*=1-.47*((n-.979)/.021)**2),[wd(s[0],c[0],n)+h*Math.sin(i),wd(s[1],c[1],n)+.004*Math.cos(p),wd(s[2],c[2],n)+h*Math.cos(i)]},p=e.pads;for(let e=0;e<=110;e++){let t=e/110;for(let n=0;n<=44;n++){let r=n/44,i=Math.min(...u.map(e=>Math.abs(d(r,t)-e))),a=l.clone().multiplyScalar((.986+.041*Math.sin(r*57+t*22))*(1-.36*Math.exp(-34*i))*(.72+.28*Math.min(1,t*5))),o=p.vertices.length/3;p.vertex(f(r,t),a,r+.19,t),n&&e&&p.index.push(o-46,o-45,o,o-46,o,o-1)}}let m=K(3354148);for(let t of u){let n=(e,n)=>f(e,2*t-d(e,t)+n,.012);for(let t=0;t<60;t++){let r=t/60,i=(t+1)/60;e.trim.quad(n(r,-.009),n(i,-.009),n(i,.009),n(r,.009),m)}}for(let n of[.013,.492]){let r=e=>f(n+.019*Math.sin(10*e+t),e,.002);for(let t=0;t<58;t++)e.trim.line(r(t/58),r((t+1)/58),.0056,K(0xa83906),.0056,5)}}function Jg(e,t,n,r){let i=yf(t),a=.042*Math.sin(2.2*t+.83),o=W(t,n,-.31),s=W(t,n+a*8.56,8.56);e.bark.line(o,s,.129,K(0xe0e7ed).multiplyScalar(2.57),.092,13),e.trim.box(W(t,n+a*8.17,8.17),.99,.081,.118,i,Fg);for(let r of[2.28,3.61,4.14,7.81,8.17]){let o=W(t,n+a*r,r);e.trim.line(o,W(t,n+a*r,r+.037),.134-.004*r,Ng,.134-.004*r,14),e.trim.box(W(t,n-.094+a*r,r-.151),.06,.221,.096,i,Fg)}qg(e,t,n,a);for(let i of t>612?[-.315]:[-.315,.39]){let o=n+a*8.17+i;e.trim.line(W(t,o,8.18),W(t,o,8.35),.042,Ng);for(let n of[8.236,8.288,8.349])e.trim.line(W(t,o,n),W(t,o,n+.03),.072,Mg,.055,11);if(r){let n=Np(W(r[0],r[1]+i,8.35)),a=Np(W(t,o,8.35)),s=n.toArray();for(let r=1;r<=24;r++){let o=r/24,c=n.clone().lerp(a,o).toArray();c[1]-=4*o*(1-o)*((t>612?.744:.94)+i*.165);let l=t>612?.0148:.0104;e.trim.line(s,c,l,Mg,l,6),s=c}}}return[t,n+a*8.17]}function Yg(e,t,n,r,i,a,o){let s=Pp(384,300,(e,t,r)=>{e.fillStyle=`#14181a`,e.fillRect(0,0,t,r),e.fillStyle=`#20242a`,e.fillRect(8,8,t-16,r-16),e.fillStyle=`#141819`,i===`>`?(e.fillStyle=`#f4e64d`,e.fillRect(0,0,t,r),e.beginPath(),e.moveTo(50,0),e.lineTo(190,0),e.lineTo(340,150),e.lineTo(190,300),e.lineTo(50,300),e.lineTo(190,150),e.fillStyle=`#141819`,e.fill()):(e.fillStyle=`#dddcd2`,e.font=`900 218px Arial`,e.textAlign=`center`,e.fillText(i,t/2,226,t*.858));let a=Ed(n);for(let n=0;n<2200;n++)e.fillStyle=a()<.53?`#fff3`:`#39291340`,e.fillRect(a()*t,a()*r,1+a()*2,1+a()*1.6);for(let n of[24,r-24])e.fillStyle=`#333`,e.beginPath(),e.arc(t*.5,n,4,0,G),e.fill(),e.fillStyle=`#aaa`,e.beginPath(),e.arc(t*.5,n-1,2.6,0,G),e.fill()}),c=new gi(new qi(a,o,.026),new Fo({map:s})),l=yf(n)+r*.23,u=r*(tf(n)+.83),d=n===708?.748:1.43,[f,p,m]=W(n,u,d),h=(e,t)=>[f+e*Math.sin(l),p+t,m-e*Math.cos(l)];c.rotation.y=-l,c.position.set(f,p,m);let g=Yh(n,u)-.44;t.box(h(.106,g-d),.089,d-g+o*.469,.084,l,Fg),t.box(h(.021,-o*.501),a+.012,o+.008,.017,l,Ng);for(let e of[-1,1])t.box(h(.049,o*.42*e-.032),a*.77,.064,.046,l,Ng);c.receiveShadow=c.castShadow=!0,e.add(c)}function Xg(e,t,n){let r=e.onBeforeCompile;e.customProgramCacheKey=()=>n+`-render`,e.onBeforeCompile=n=>{r.call(e,n),n.uniforms.salt={value:t.damage},n.uniforms.film={value:t.moss},n.vertexShader=`attribute float wallHeight; varying vec3 wallCoord;
`+n.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      wallCoord=vec3(position.x,wallHeight,position.z);
    `),n.fragmentShader=`uniform sampler2D salt,film; varying vec3 wallCoord;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 uvWall=vec2(wallCoord.x-wallCoord.z,wallCoord.y);
      float wet=texture2D(film,uvWall*vec2(.35,.529)).r;
      float chalk=texture2D(salt,uvWall*vec2(.444,.31),-.47).r;
      float fleck=texture2D(film,uvWall*vec2(1.41,1.243),-.37).r;
      float vertical=texture2D(salt,uvWall*vec2(.817,.12)).r;
      float drip=1.-smoothstep(.022,.071,vertical);
      float dirt=smoothstep(.021,.154,wet+.58*chalk);
      float seep=smoothstep(.103,.212,vertical+.61*wet+.15*fleck);
      float capillary=1.-smoothstep(.062,.658,wallCoord.y+1.18*wet+.674*fleck-.37*seep-.22*drip-.06*dirt);
      float paintChip=smoothstep(.021,.119,.185-chalk-.61*fleck+.025*drip);
      float flood=1.-smoothstep(.027,.083,wallCoord.y+.19*chalk);
      diffuseColor.rgb*=vec3(.931+.195*wet)-vec3(.372,.425,.504)*(drip+.49*seep)*paintChip;
      diffuseColor.rgb*=1.-vec3(.703,.758,.864)*capillary*(.264+.674*paintChip+.18*(1.-dirt))-.098*flood;
    `)}}function Zg(e,t,n,r,i=!1){let{trim:a,ashlar:o,roof:s}=e,c=n+Math.sign(n)*tf(t),[l,u,d]=W(t,c,Yh(t,c)),f=yf(t)+r,p=Math.cos(f),m=Math.sin(f),h=(e,t,n)=>[l+e*p-n*m,u+t,d+n*p+e*m],g=(e,t,n,r,i,o,s,c)=>a.box(h(e,t,n),r,i,o,f,s,c),_=i?4.46:3.24,v=i?8.67:6.93,y=i?3.33:5.28,b=y+(i?1.67:2.45),x=K(t%3==0?0xf5eeda:t%3==1?0xccc6b8:0xe4e5df),S=K(i?t%2?6505012:5133904:4080715),C=i?o:a,w=i?Pg:x;C.box(h(0,-.42,0),2*_,y+.42,2*v,f,w,w.clone().multiplyScalar(.65)),o.box(h(0,-4.82,0),2*_+.091,5.04,2*v+.091,f,Pg,Fg);for(let e of[-1,1]){let n=e*v;if(C.quad(h(-_,y,n),h(_,y,n),h(.01,b,n),h(-.01,b,n),i?Pg:x,2*_,b-y),s.quad(h(0,b,-v-.19),h(e*(_+.21),y-.109,-v-.19),h(e*(_+.21),y-.109,v+.19),h(0,b,v+.19),S.clone().multiplyScalar(5.37),1.77,v*.81),g(e*_,y-.17,0,.27,.135,2*v+.38,Fg),a.line(h(e*(_+.18),y-.097,n),h(e*(_+.18),y-.097,-n),.078,Fg),a.line(h(e*(_+.08),-1,n*.963),h(e*(_+.08),y-.118,n*.963),.063,Fg),i){g(-.76,-.47,n*1.003,4.18,3.54,.12,Mg);for(let t=-3;t<=3;t++)g(e*_,.17,t*2.36,.19,3.17,.208,Fg);let r=K(t%2?9123878:4874836);for(let e of[-1,1]){let t=-.76+e*1.09;g(t,-.49,n*1.016,2.12,3.45,.089,r,r.clone().multiplyScalar(.37));for(let e of[.24,2.7])g(t,e,n*1.024,2.11,.128,.087,Fg);a.line(h(t+e,.31,n*1.024),h(t-e,2.76,n*1.024),.061,Fg,.061,4)}for(let t=-16;t<=16;t++)a.line(h(0,b,t*.55),h(e*(_+.23),y-.09,t*.55),.034,S,.034,4)}else{let r=K(t%3==1?8532267:2310199);g(0,b-.83,n*.887,1.09,2.03,.94,Pg),g(0,b+1.17,n*.887,1.26,.208,1.12,Fg),g(0,y+.29,n,.69,.89,.124,Fg);for(let e of[-.29,.29])a.line(h(e,b+1.37,n*.887),h(e,b+1.922,n*.887),.166,K(8473653),.121,9);for(let e of[-1.63,1.63])for(let t of[.73,3.29])g(e,t,n,1.02,1.39,.12,Mg),g(e,t,n*1.012,.045,1.39,.043,jg),g(e,t+.69,n*1.012,1.03,.061,.05,jg),g(e,t-.096,n,1.17,.097,.37,Pg);for(let t of[-4.86,-2.41,0,2.41,4.86])for(let n of[.73,3.29]){let i=!t&&n<1;if(g(e*_,i?-.56:n,t,.165,i?2.79:1.39,1.068,i?r:Fg),i&&(g(e*(_+.096),2.23,t,.164,.14,1.46,jg),g(e*(_+.24),-.28,t,.65,.57,1.48,Pg),g(e*(_+.11),1.02,t,.067,.14,.308,Ng)),!i){g(e*_,n-.059,t,.347,.112,1.291,jg);for(let r of[-1,0,1])g(e*(_+.103),n,t+r*.527,.062,1.39,r?.102:.038,Pg);g(e*(_+.103),n+.676,t,.065,.063,1.094,jg)}}}}}function Qg(e){let t=1618,n=-139,[r,i,a]=W(t,n,Yh(t,n)),o=K(0xa82d1b),s=K(3753301),c=(e,t=0,n=0)=>[r+Math.cos(n)*t,i+e,a+Math.sin(n)*t],l=(t,n,r,i,a)=>e.line(c(t),c(r),n,a,i,32);l(-2.7,4.88,1.6,4.5,Fg),l(1.6,4.55,2,4.37,Pg),l(2,4.27,12.5,3.4,jg),l(12.5,3.4,17,3.05,o),l(17,3.05,21.4,2.7,jg),l(21.4,2.7,22.4,3.61,Pg),l(22.4,3.61,22.75,3.61,Mg),l(22.75,2.28,23.9,2.19,o),l(23.9,2.18,26.52,2.18,s),l(26.52,2.53,27.8,1.32,o),l(27.8,1.33,28.16,.01,o),l(28,.094,29.7,.06,Mg);for(let t=0;t<16;t++){let n=G*t/16;e.line(c(22.72,3.54,n),c(23.9,3.54,n),.048,Mg),e.line(c(23.9,3.54,n),c(23.9,3.54,n+G/16),.064,Mg),e.line(c(23.86,2.18,n),c(26.61,2.18,n),.078,Pg)}for(let t of[4,8.2,13.9,18.4])for(let n of[0,Math.PI/2])e.box(c(t,4.42-.082*t,n),.46,1.49,.93,n,Mg),e.box(c(t,4.42-.082*t,n),.73,.157,1.17,n,Pg)}function $g(e,t){let n=Ed(t+3464),r=K(8420463),i=Ud(t),a=0,o,s=0,c,l=2.624,u=0;for(let d=t>0?525:673;d<2310;d+=l+1.414*n()+(t<0?1.29*U(984,1037,d)*U(1211,1146,d):0)){let f=i[a]?.[0]??1/0,p=f-2.07,m=f+2.07;c&&d<m+2.19?d=m:d>p-1.42&&d<m&&(d=p);let h=d===p||d===m,{bark:g,trim:_}=e(d),v=h||s--<=0;v&&(s=14+Math.floor(12*n()),d>998&&(s-=5,l=1.81+1.41*n(),u=.3+.76*n()));let y=t<0?1.187+2.27*U(711,675,d):2.25,b=u*(.49+.878*Math.sin(d*.034)+.416*Math.cos(d*.127)),x=y+.084*Math.sin(d*.23)+.088*(n()-.5)+b,S=h?2.428:wd(t<0?x:Math.max(x,of(d,t)-tf(d)+.88),2.428,U(14,3,Math.abs(d-f))),C=t*(tf(d)+S),w=Yh(d,C),T=yf(d),E=Math.sin(T),D=Math.cos(T),O=.871+.139*n()+.051*Math.cos(d*.26)+(v?.17:0)+.455*U(618,635,d)*U(655,646,d),k=v?.078:.035+.017*n(),A=(n()-.52)*(v?.017:.176),j=(n()-.5)*.11,M=(e,t=0)=>W(d+j*e,C+t+A*e,w+e),N=K(0xd2e9f2).multiplyScalar(2.34+1.167*n()),P=N.clone().multiplyScalar(.326),F=g.vertices.length;g.box(M(-.224),2*k,O+.224,1.893*k,T+.426*(n()-.5),N,P);let I=.18*(n()-.5),ee=W(d,C,w)[1];for(let e=F;e<g.vertices.length;e+=3)g.vertices[e+1]<ee||(g.vertices[e+1]+=I*(g.vertices[e]-g.vertices[F]),g.vertices[e]+=(A*D+j*E)*(O+.224),g.vertices[e+2]+=(A*E-j*D)*(O+.224));if(v&&t<0&&!h&&d>979){let e=(e,t,n,r,i)=>{let a=M(O+e);a[0]-=E*i,a[2]+=D*i,_.box(a,t,n,.021,T,r)};e(-.395,.156,.377,jg,.092),e(-.312,.16,.206,Mg,.106),e(-.26,.117,.101,K(0xc42515),.118)}if(v)for(let e of h?[d===p?-1:1]:[-1,1]){let n=d+e*1.368,r=t*(tf(n)+S);g.line(M(.834),W(n,r,Yh(n,r)-.047),.057,N,.068,6)}if(d===p&&(c=M),d===m){o=null,a++;let e=c(.201),n=M(.201),i=K(t<0?6579551:0x994928),s=(t,r)=>e.map((e,i)=>wd(e,n[i],t)+(i===1?r:0));for(let e of[0,.162,.393,.642,.908])_.line(s(.027,e),s(.974,e),e===.908?.031:.019,i);for(let e of[.027,.514,.974])_.line(s(e,-.021),s(e,.936),.033,i);_.line(s(.027,.019),s(.974,.902),.021,i);for(let e of[.083,.805])_.line(s(0,e),s(.046,e),.04,r);c=null}o=[.211,.443,.681,.889].map((e,i)=>{let a=M(e*(v?O-.17:O),t*k);if(o){let e=o[i],t=e.map((e,t)=>(e+a[t])*.5);t[1]-=.026+.063*n();let s=(i===3?.00548:.00372)*(d>610&&d<664?1.61:1);_.line(e,t,s,r,s,3),_.line(t,a,s,r,s,3)}return a})}}function e_(e,t,n){let r={};for(let e of[`stone`,`moss`,`bark`,`lime`,`slate`])r[e]=new No({vertexColors:!0,side:2,map:t[e],normalMap:t[e+`N`]??null,roughness:.91});r.roof=r.slate,r.pads=new No({vertexColors:!0,normalMap:t.leatherN,normalScale:new B(1.67,1.67),side:2,roughness:.405}),r.paving=eg(t),r.window=Ug(t),r.lichen=Qh(t),r.lime.normalScale.set(2.8,2.8),r.lime.onBeforeCompile=e=>{e.uniforms.mortar={value:t.relief},e.fragmentShader=`uniform sampler2D mortar;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 uv=vMapUv+.135*texture2D(mortar,vMapUv*.243).rg;
      vec2 grainUV=mat2(.932,.362,-.362,.932)*uv*1.41;
      diffuseColor*=mix(texture2D(map,uv),texture2D(map,grainUV),.38);
      float relief=texture2D(mortar,uv*.698+.31).r;
      float fine=texture2D(mortar,grainUV*2.12).r;
      diffuseColor.rgb*=.661+.648*relief+.246*fine;`).replace(`#include <normal_fragment_maps>`,`
      vec3 plaster=texture2D(normalMap,uv).xyz*2.-1.;
      normal=normalize(tbn*vec3(plaster.xy*normalScale,plaster.z));
    `)},r.milk=r.lime.clone(),r.milk.normalScale.set(1.84,1.84),r.milk.onBeforeCompile=e=>{e.uniforms.raised={value:t.relief},e.uniforms.detail={value:t.stoneN},e.uniforms.wear={value:t.moss},e.fragmentShader=`uniform sampler2D raised,detail,wear;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 uv=vMapUv+.067*texture2D(wear,vMapUv*.514).rg+.011*texture2D(wear,vMapUv*1.74).rg;
      uv+=.0062*sin(21.*vMapUv.yx+sin(31.*vMapUv));
      float bump=texture2D(raised,uv).r*.64+.36*texture2D(raised,uv*.81+vec2(.27,.61)).r;
      float a=texture2D(wear,vMapUv*.57).g;
      float chip=texture2D(wear,vMapUv*1.67).r;
      float flake=smoothstep(.018,.251,.467-bump-a*.574+chip*.801);
      diffuseColor.rgb*=mix(1.17+bump*.457+chip*.526,.08+chip*.82,flake);
    `).replace(`#include <normal_fragment_maps>`,`
      vec3 rockN=texture2D(detail,uv).xyz*2.-1.;
      vec3 stoneN=texture2D(detail,uv*2.48).xyz*2.-1.;
      vec3 paintN=texture2D(normalMap,vNormalMapUv*1.66).xyz*2.-1.;
      normal=normalize(tbn*vec3(rockN.xy*1.13+stoneN.xy*.613+paintN.xy*1.81,1.));
    `)};for(let e of[`stone`,`lime`,`milk`])Xg(r[e],t,e);r.trim=new No({vertexColors:!0,side:2,roughness:.589}),r.sign=Cg(),r.ashlar=new No({vertexColors:!0,side:2,map:t.stone,normalMap:t.stoneN,roughness:.87});let i=new Map;function a(t){let n=Math.floor(t/64);if(!i.has(n)){let t={};for(let e of[`pads`,`paving`,`window`,`stone`,`moss`,`milk`,`roof`,`lime`,`trim`,`bark`,`sign`,`ashlar`])t[e]=new Lp;t.roof.ridges=e.userData.ridges,i.set(n,t)}return i.get(n)}for(let i of[-1,1]){let o=qd(i);i<0&&(Kg(a(3),3.613,-3.531,15.208,1,Bg(t.relief.image)),n.push([-4,11.217,-3.531])),i<0&&tg(a(3),-1,-4,11.339,3.531,!0);for(let[e,t,r]of o){let o=e===31;tg(a(e),i,e,t,r+(o?0:.448));for(let s=e;s<t-6;){let c=Math.min(o?8.694:Ag(7.24,13.68),t-s),l=i*(r+(o?0:1.01*Og()**1.54)),u=o||e===54?1:kg([1,2,2,1,2]);Kg(a(s),s+c/2,l,c,u),n.push([s,s+c,l]),s+=c+(o?.16:Ag(.311,2.79))}}for(let[t,n,a]of nf(i))for(let o=t;o<n;o+=48)$h(e,r,i,o,Math.min(n,o+48),a);$g(a,i)}for(let[e,t,r]of[[-33.4,-6.32,10.5],[-21.66,-6.98,11.28]])Kg(a(e),e,t,r,2),n.push([e-r/2,e+r/2,t]);Tg(a(96)),Eg(a(206)),Dg(a),Qg(a(1618).trim);for(let[e,t,n,r]of[[1134,26,.69,!0],[1199,11.4,-.21],[1221,13,.15,!0],[1339,-14,.37],[1421,12.41,.028],[1443,12.32,.58,!0],[1478,56,.38,!0],[1581,-22,.19,!0],[1597,-21,.186],[1630,-93,.12],[1619,-104,1.69,!0],[1642,-108,.15,!0],[1720,11.47,-.174],[1739,12.6,-.281,!0],[1899,16.1,.3],[1919,18.4,.56,!0],[2058,-97,-.28],[2044,-93,1.31,!0],[2362,-208,.91],[2351,-193,-.66,!0],[2446,-150,-.23]])Zg(a(e),e,t,n,r);let o=a(4).milk,[s,c,l]=W(3.702,tf(4)+.497,-.297),u=o.vertices.length;o.box([s,c,l],.741,1.11,1.06,yf(4),jg.clone().multiplyScalar(1.68),jg),o.box([s,c+1.097,l],.813,.112,1.148,yf(4),Pg,Fg);for(let e=u;e<o.vertices.length;e+=3)o.heights.push(o.vertices[e+1]-c-.24);let d=K(9603190),f=K(0xb2a18a),p=a(294),m=(e,t,n=3.34)=>W(e,tf(e)+n,Yh(e,tf(e)+n)+t);for(let e of[291.69,294.95]){p.bark.box(m(e,-.18),.172,1.573,.165,yf(e),f);let t=3.34;for(let n=1;n<=5;n++){let r=3.34+n*2.173;p.bark.box(m(e,-.17,r),.109,1.425,.104,yf(e)+.126*Math.sin(e+n),d);for(let n=0;n<4;n++){let i=.24+n*.279;p.trim.line(m(e,i,t),m(e,i,r),.006,Fg,.006,4)}t=r}for(let t of[.218,1.118])p.trim.line(m(e,t),m(e+(e<294?.471:-.471),t),.032,Fg)}for(let e=0;e<5;e++)p.trim.box(m(293.32,.187+.226*e),.042,.079,3.014,yf(293),d);for(let e of[291.912,294.728])p.trim.box(m(e,.127,3.287),.067,1.142,.117,yf(e),d),p.trim.line(m(e,1.127,3.296),m(293.32,.195,3.296),.053,d,.053,4);let h;for(let e of Xd)h=Jg(a(e),e,tf(e)+Zd(e),h);h=null;for(let e of Qd)h=Jg(a(e),e,of(e,1)+.62,h);for(let[e,t]of $d){let n=tf(t)+.54+.042*Math.sin(2.2*t+.83)*8.17;Jg(a(e),e,-tf(e)-.566,[t,n])}let g=ag(e,a),_=gg(e,a);for(let e of[-6.5,12.48,97,263,320,391,472]){let t=e-.204,n=-of(e,-1)-.183,r=e===472?1.632:1.274+.063*Math.sin(e);a(t).bark.line(W(t,n,-.28),W(t,n,r+.013),.111,K(0xb6a28b),.11,12),qg(a(t),t,n,0,r)}for(let t of Yd)for(let n of t<810?[-1,1]:[-1])Yg(e,a(t).trim,t,n,t<810?String(808-t):`>`,t<810?1.44:.904,t<810?1:.798);for(let e of[-1,1]){let t=(tf(_d)+.83)*e;qg(a(_d),_d,t),a(_d).trim.box(W(_d,t,-.14),.14,5.4,.14,yf(_d),Fg);for(let e=0;e<5;e++)for(let n=0;n<15;n++)a(_d).trim.box(W(_d,t+.18*(e-2),2.43+.18*n),.181,.181,.085,yf(_d),(n+e)%2?Mg:jg)}for(let t of i.values())for(let[n,i]of Object.entries(t)){let t=i.add(e,r[n],n!==`window`);t&&n===`window`&&t.layers.set(4),t&&i.heights&&t.geometry.setAttribute(`wallHeight`,new Er(i.heights,1))}return e=>{g(e),_(e.time)}}var t_=new V(0,1,0),n_=(e,t,n)=>new V(Math.cos(e)*t,n,Math.sin(e)*t);function r_(e,t,n,r,i,a){let o,s=a;t.forEach((c,l)=>{let u=t[Math.min(t.length-1,l+1)].clone().sub(t[Math.max(0,l-1)]).normalize();l?s+=t[l-1].distanceTo(c):o=Math.abs(u.y)<.92?t_.clone():new V(0,0,1),o.addScaledVector(u,-o.dot(u)).normalize();let d=new V().crossVectors(u,o),f=e.vertices.length/3,p=G*n[0]*.84;for(let t=0;t<=r;t++){let u=t*G/r,m=Math.sin(u*5+a+l*.21)*.079+Math.cos(3*u+a)*.093,h=n[l]*(1+m),g=c.clone().addScaledVector(o,h*Math.cos(u)).addScaledVector(d,h*Math.sin(u));if(e.vertex(g.toArray(),i,t/r*p+a,s*.538),l&&t){let n=f+t,i=n-r-1;e.index.push(i-1,i,n,i-1,n,n-1)}}})}function i_(e,t,n,r,i=!1,a=0){let o=Ed(7939+Math.abs(n[2]*7617)|0),s=(e,t)=>wd(e,t,o()),c=()=>o()*2-1,l=K(0xf6f4ef).multiplyScalar(s(.82,1.583)),u=r*(i?s(.0194,.0226):s(.0156,.0261)),d=i?1.91:s(1.07,1.532),f=[Np(n)],p=[1.79*u],m=7+(o()*4|0),h=i?s(.19,.266):s(.198,.369),g=o()*G;for(let e=0;e<=m;e++){let t=(.763-h)*e/m+h,i=f.at(-1),o=e?s(.012,.054):s(.019,.086),l=i.clone().add(n_(g+c()*1.85,r*o,0));l.x+=.154*a*r*(e?1/m:.39),l.z+=.132*a*r*(e?1/m:.39),l.y=n[1]+r*t*(1-.147*a),f.push(l),p.push(u*(1-e/m*.81)*s(.866,1.078))}let _=f[0].clone().lerp(f[1],.427).add(n_(g+2,.532*u,0));f.splice(1,0,_),p.splice(1,0,u*1.129),r_(e,f,p,13,l,g);let v=s(.68,1.07),y=K(0xebe2b4).lerp(K(0x9fc3b2),s(0,.93)),b=y.clone().lerp(K(0xffeda0),.39);t.normals??=[];function x(e,i,a,l,u=1){let d=s(.067,.181),f=(.211+.958*Math.min(1.18,(e.y-n[1])/r))*s(.56,1.38)*v,p=y.clone().lerp(b,Math.max(0,(e.y-n[1])/r-.53)).multiplyScalar(f),m=o()*4|0,h=n_(i,1,a).normalize(),g=n_(i+Math.PI*.5,1,0),_=new V().crossVectors(g,h),x=l*s(.89,1.23)*u,S=x*s(.483,.689),C=e.clone().addScaledVector(h,x),w=s(-.69,.69);for(let n=0;n<2;n++){let r=w+1.53*n,i=g.clone().multiplyScalar(Math.cos(r)).addScaledVector(_,Math.sin(r)),a=t=>e.clone().addScaledVector(i,S*t*.72).addScaledVector(h,-.112*x).toArray(),o=e=>C.clone().addScaledVector(i,S*e).addScaledVector(t_,-d*x+e*x*.161).addScaledVector(h,e*x*c()*.079).toArray(),s=(m+2*n)%4;t.quad(a(-1),a(1),o(1),o(-1),p,.498,.498,.001+s%2*.5,.501-(s>>1)*.5,p.clone().multiplyScalar(.487));let l=h.clone().multiplyScalar(.623).addScaledVector(t_,1.098);for(let e of[-1,1,1,-1]){let n=l.clone().addScaledVector(i,.645*e).normalize();t.normals.push(n.x,n.y,n.z)}}}function S(t,n,a,u,d,f){let p=[t],m=f===0?6:f===1?4:3,h=c()*(f===0?.96:.799),g=[d*1.23];for(let e=1;e<=m;e++){let t=e/m,r=n+(t-.36)*h+c()*.343,i=u*(.96+(f===0?.68*Math.cos(t*5.9):0))+a*c()*.358,o=n_(r,a/m*s(.76,1.27),i/m);p.push(p[e-1].clone().add(o)),g.push(d*(1-t*.885)*s(.824,1.086))}r_(e,p,g,f===0?9:f===1?6:4,l,o()*4);let _=p.at(-1);if(f===2){let e=Math.min(r*.137,s(1.07,1.504));for(let t=-1;t<=1;t++)x(t===0?_:p[t<0?1:2],n+h+t*s(.569,1.64),s(-.18,.916),e,t?.834:1.04);return}let v=(f===0?4:3)+(i?2:0);for(let e=0;e<v;e++){let t=(e+1)/v,i=Math.ceil(t*m),a=p[i].clone().lerp(p[i-1],s(.007,.431)),o=n+t*h+(e<v-1?(e%2?1:-1)*s(.55,1.55):c()*.43),l=g[i-1]*s(.38,.65),d=f===0?.136:.075;S(a,o,r*d*s(.67,1.38),r*d*s(-.45,1.182)+u*.236,Math.max(.009,l),f+1)}}for(let e=0;e<=m;e++){let t=e/m,n=e*2.39996+g+c()*.515,i=p[e+2],o=r*s(.161,.289)*d*(1.139-.612*t)*(1+a*.557*Math.cos(n-.8)),l=r*(s(.11,.253)-.03*t)*(1-.534*a);S(f[e+2],n,o,l,i*s(.528,.717),0)}if(i)for(let e=0;e<3;e++)S(f[e+2],g+1.67+e*2.17,r*s(.33,.593),r*s(.018,.119),u*s(.39,.527),0)}function a_(e,t){let n=document.createElement(`canvas`),r=n.width=e.image.width,i=n.height=e.image.height,a=n.getContext(`2d`,{willReadFrequently:!0});a.drawImage(t.image,0,0);let o=a.getImageData(0,0,r,i).data;a.drawImage(e.image,0,0);let s=a.getImageData(0,0,r,i);for(let e=0;e<o.length;e+=4)s.data[e+3]=o[e];return a.putImageData(s,0,0),n}function o_(e){return Pp(2048,2048,t=>{for(let n=0;n<4;n++)t.save(),t.translate(n%2*1024,Math.floor(n/2)*1024),t.beginPath(),t.rect(3,3,1018,1018),t.clip(),e(t,n),t.restore()})}var s_=[[4,2,67,187],[77,7,80,177],[168,14,61,155],[242,19,68,154],[322,2,67,195]],c_=[[190,2,139,222],[319,119,118,177],[97,178,131,180],[344,8,69,157]],l_=[[4,5,66,454],[70,119,23,306],[169,107,25,240],[306,81,88,341],[421,12,38,453]];function u_(e,t,n,r,i,a,o,s){let[c,l,u,d]=n,f=t.width/470;e.save(),e.translate(r,i),e.rotate(o),e.drawImage(t,c*f,l*f,u*f,d*f,-s/2,-a,s,a),e.restore()}function d_(e,t,n=!1){let r=Ed(t?607:796),i=()=>r()*2-1,a=t?c_:s_;return o_((o,s)=>{let c=!!t,l=c&&s>0;function u(e,t,n){o.save(),o.translate(e,t),o.rotate(r()*G),o.fillStyle=r()<.34?`#fda902`:`#ffd414`,o.beginPath(),o.ellipse(0,-n,n*.85,n*1.28,i(),0,G),o.fill(),o.fillStyle=`#ffec77`,o.beginPath(),o.ellipse(n*.77,0,n*.67,n*.45,-.56,0,G),o.fill(),o.fillStyle=`#d6770a`,o.beginPath(),o.ellipse(0,n*.36,n*.61,n*.45,.7,0,G),o.fill(),o.restore()}function d(t,f,p,m,h){let g=m*Math.sin(p),_=-m*Math.cos(p),v=t+g,y=f+_;if(o.beginPath(),o.moveTo(t,f),o.quadraticCurveTo(t+.46*g+i()*m*.085,f+.56*_,v,y),o.strokeStyle=h>1?`#534432`:`#5d613b`,o.lineWidth=1.6+h*h*.57,o.stroke(),h>0)for(let e=-1;e<=1;e++){if(h<3&&r()<.035)continue;let n=e===0?1:.58+.42*r(),a=p*.85+e*(.4+.64*r())+i()*.39;d(t+g*n,f+_*n,a,m*(.48+.245*r()),h-1)}else for(let d=0;d<9;d++){let m=(d+.4)*.116,h=t+g*m,v=f+_*m,y=a[Math.floor(r()*a.length)],b=c?24+r()*38:n?29+r()*40:34+r()*59,x=p+(d%2?1:-1)*(.4+r()*1.75);h<b*.74||h>1024-b*.74||v<b*.74||v>1024-b*.74||(u_(o,e,y,h,v,b,x,b*(c?.12+r()*.41:.19+r()*.39)),l&&r()<.107*s&&v<810&&m>.28&&(u(h,v,b*(.157+r()*.197)),r()<.6&&u(h+i()*14,v+i()*12,b*.17)))}}let f=n?2+s%2:c?6+s%2:3+Math.floor(s*.61);for(let e=0;e<f;e++){let t=512+i()*(c?137:66),a=c?i()*.71:(e-(f-1)*.5)*.469+i()*.25;n?d(t,963-r()*41,a,298+r()*52+17*s,2):d(t,969-r()*113,a,(c?218:233)+r()*(76-66*Math.abs(a)),3),!n&&e===Math.floor(.52*f)&&(o.save(),o.globalCompositeOperation=`source-atop`,o.fillStyle=`#13160d6e`,o.fillRect(0,0,1024,1024),o.restore())}})}function f_(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(r*.33),e.scale(i,i);let o=37+a()*38,s=6+Math.floor(5*a());for(let t=0;t<s;t++){let n=(t+a()*.92)*2/s-1,r=o*n,i=27*n*n+13*a();e.lineWidth=1.5+a()*1.8,e.strokeStyle=`#a4ac68`,e.beginPath(),e.moveTo(0,61),e.quadraticCurveTo(r*.77,i+19,r,i),e.stroke();for(let t=0;t<13;t++){let t=a()-.5,n=a()-.5;e.fillStyle=n>.21?`#9fba70`:a()>.6?`#eeecc4`:`#fffdf6`,e.beginPath(),e.ellipse(r+22*t,i+17*n+9*t*t,1.8+a()*3.6,1.6+a()*3,a()*3,0,G),e.fill()}}e.restore()}function p_(e){let t=Ed(293),n=Ed(137);return o_((r,i)=>{let a=()=>2*t()-1;if(!i){let e=Ed(5381);for(let t=0;t<48;t++){let t=212+e()*594,n=.568*(t-512)+e()*376-148,i=55+e()**1.37*518,a=t+n;r.lineWidth=1.87+e()*2.9,r.strokeStyle=e()>.63?`#d7c38b`:`#8f8c5b`,r.beginPath(),r.moveTo(t,1017),r.quadraticCurveTo(t+n*.221,497,a,i),r.stroke(),r.fillStyle=e()<.7?`#bfab77`:`#acb76f`,r.beginPath(),r.ellipse(a,i,2.13+e()*3.6,11+e()*32,Math.atan2(n*.78,611-i),0,G),r.fill()}}for(let o=0;o<460;o++){let o=512+a()*429,s=.34*(o-512)/512+a()*.24,c=(275+t()**1.76*639)*(1-84e-5*Math.abs(o-512));if(u_(r,e,l_[Math.floor(t()*l_.length)],o,1017,c,s,c*(.011+t()*.047)),i&&t()<(i===1?.089:.029*i)&&c>402){let e=o+c*Math.sin(s),a=1017-c*Math.cos(s),l=t()*8.4+6.3;if(i===1){n()<.513&&f_(r,e,a-54,s,l*.079,n);continue}r.fillStyle=t()<.36?`#ffe560`:`#ffcb00`;for(let t=0;t<6;t++){let n=G*t/6;r.beginPath(),r.ellipse(e+Math.sin(n)*l,a+Math.cos(n)*l,l*.61,l*.97,-n,0,G),r.fill()}r.fillStyle=`#ea9d15`,r.beginPath(),r.arc(e,a,l*.57,0,G),r.fill()}}})}function m_(e,t=!1,n=!1){e.anisotropy=12;let r=new Fo({map:e,side:2,alphaTest:.36,alphaToCoverage:!0,vertexColors:!0});return r.onBeforeCompile=e=>{e.uniforms.canopy={value:+!!n},e.uniforms.grassBlade={value:+!!t},e.fragmentShader=`uniform float grassBlade,canopy;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
      float faceDirection=gl_FrontFacing?1.:-1.;
      vec2 st=fract(vMapUv*2.)-vec2(.5,.41);
      // Approximate the outward and upward normals of the cluster. The
      // thin leaf blades transmit light through their backs as well.
      vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
      vec3 blade=vNormal*sign(dot(up,vNormal));
      vec3 across=cross(up,blade);
      vec3 normal=normalize(mix(up*.79+blade*.524, vNormal, canopy)+st.x*across*.923+st.y*up*.44);
      vec3 nonPerturbedNormal=normal;
    `).replace(`#include <map_fragment>`,`
      vec4 sampleLeaf=texture2D(map,vMapUv,-.18+canopy*.24);
      float mask=max(.28,sampleLeaf.a);
      vec3 tint=mix(vec3(1.027,1.137,1.525),vec3(.89,.978,1.046),grassBlade);
      diffuseColor.rgb*=sampleLeaf.rgb*tint*min(2.,1./mask);
      float span=length(fwidth(vMapUv))*2048.;
      float correction=1.+(canopy*.99+grassBlade*.454+.34)*smoothstep(4.,41.,span);
      diffuseColor.a*=min(1.,sampleLeaf.a*correction);
    `).replace(`#include <alphatest_fragment>`,`
      // Preserve the area of fine stems across mip levels. The shadow
      // pass uses a fixed mask, the helmet image has four coverage samples.
      float feather=clamp(fwidth(diffuseColor.a)*.61,.127,.399);
      diffuseColor.a=smoothstep(alphaTest-feather,alphaTest+feather,diffuseColor.a);
      if(diffuseColor.a<=.0)discard;
    `).replace(`#include <opaque_fragment>`,`
      float back=saturate(dot(normalize(vViewPosition),-directLight.direction));
      vec3 bounce=diffuseColor.rgb*vec3(.342,.415,.294)*(.48+sampleLeaf.g);
      outgoingLight+=bounce*openSky+diffuseColor.rgb*directLight.color*vec3(.54,.583,.342)*pow(back,3.);
      float pale=grassBlade*smoothstep(.394,.788,min(sampleLeaf.g,sampleLeaf.b));
      outgoingLight+=pale*(vec3(.338,.298,.289)+diffuseColor.rgb*.415);
      float flower=smoothstep(.281,.586,sampleLeaf.r-sampleLeaf.b)*smoothstep(.018,.274,sampleLeaf.g);
      outgoingLight+=flower*vec3(.468,.251,.014)*(.344+directLight.color.r*.106);
      vec3 veins=vec3(.992,.951,.704)*smoothstep(.045,.166,sampleLeaf.g);
      outgoingLight+=canopy*diffuseColor.rgb*(veins*openSky*.69+.102*directLight.color);
      #include <opaque_fragment>
    `)},r}function h_(e){let t=a_(e.leaf,e.leafAlpha),n=d_(t,!1,!0),r=d_(t,!1),i=d_(a_(e.sprig,e.sprigAlpha),!0),a=p_(a_(e.blades,e.bladesAlpha));return{oak:m_(n,!1,!0),hedge:m_(r),gorse:m_(i),tufts:m_(a,!0)}}var g_=Ed(14419),__=()=>2*g_()-1;function v_(e,t){if(e>982){let n=U(1375,1440,e)*U(1590,1525,e),r=U(1626,1657,e)*U(1741,1716,e);return Math.max(.034,Eh(e,t)*(1-.726*n)+.251*r)}return .5+.254*Math.sin(.079*e+.492*t)+.188*Math.cos(.195*e-.277*t)+.089*Math.sin(.451*e-1.125*t)+.073*Math.sin(1.275*e+1.03*t)}var y_=e=>e<1316||e>1740||v_(e,3.9)>.82&&e<1645,b_=(e,t)=>.56*Math.cos(.066*e+.28*t)+.33*Math.cos(.183*e-.47*t)+.18*Math.sin(e*.44)>-.19,x_=e=>U(1017,1054,e)*U(1183,1126,e),S_=(e,t)=>(1-Wd(e,t,1))*(1-.814*U(692,703,e)*U(711,709,e))*(t===-1&&e>627.12&&e<694?.132:e<980?1-(t<0?.553*rf(e):0):t===-1?(.341+.357*v_(e,.5)+.126*Math.sin(e*.312)+.069*Math.cos(e*.535))*(1-.377*U(1003,1034,e)*U(1165,1114,e)):.534+.417*v_(e,2)+.101*Math.sin(.137*e));function C_(e,t,n,r,i,a,o,s,c,l=g_){let[u,d,f]=t,p=n*.5*Math.cos(i),m=n*.5*Math.sin(i),h=Math.sin(i)*a,g=-Math.cos(i)*a,_=.84+l()*.3,v=.23*(2*l()-1)*r,y=c%2*.5,b=.5-.5*Math.floor(c/2);e.quad([u-p*_,d,f-m*_],[u+p*_,d,f+m*_],[u+p+h,d+r+v,f+m+g],[u-p+h,d+r-v,f-m+g],o,.498,.498,y+.001,b+.001,o.clone().multiplyScalar(s))}function w_(e,t,n,r,i,a){let o=Ed(1321+32*e+t),s=()=>o()*2-1,c=K(0x9faf78),l=K(0xffde87),u=K(9938841);function d(e,t,n,r,i,a,c){let l=o()*G;for(let u=0;u<c;u++)C_(e,[t[0]+n*.124*s(),t[1]+r*.07*s(),t[2]+n*.129*s()],n*(.642+.52*o()),r*(.72+.44*o()),l+u*2.19,s()*n*.36,i,.215,a,o)}for(let[a,f,p]of nf(t)){let m=Math.max(a,e),h=Math.min(f,e+45);if(h<=m)continue;let g=(e,n,r)=>W(e,t*(of(e,t)+n),ff(e,p)+r),_=e=>e>1170?.088+1.376*v_(e,1.1):1-.724*rf(e)*U(-.26,.63,Math.sin(.637*e));if(t>0&&m>780){let t=Ed(1782+e);for(let e=m;e<h;e+=.071+.202*t()){let n=(.214+.296*t()+.084*Math.sin(2.56*e))*(1-.176*rf(e))*_(e);C_(i,g(e,.076+.085*t(),.009),.27+.219*t(),n,e+t(),.13*t(),c,.35,+(t()<.34),t)}}if(t>0)for(let e=Math.max(m,878.2);e<Math.min(h,905);e+=.085+o()*.22){let t=U(878,879.15,e)*U(905,901,e)*(1-.427*U(881,883,e))*(1-.713*U(-.49,.46,Math.cos(.812*e))),a=(.545+.239*Math.sin(1.34*e)+.137*Math.cos(3.79*e)+.35*o())*t;d(i,g(e,.114,-.057),.427,.81*a,K(0xe9e4ba),+(o()<.416),3),a>.36&&(d(r,g(e,.077,-.118),.49+o()*.285,a*.825,K(0xb8c886),o()*4|0,4),d(n,g(e,.388,-.16),.938,1.156*a,K(0xf2db90),o()<.34?2:0,4))}for(let e=m;e<h;e+=.147+o()*.311){let a=.41*Math.sin(1.273*e)+.291*Math.cos(2.17*e)+.58*Math.sin(.36*e),f=t===-1&&e>478,p=t===1&&(e<41||e>214&&e<245||e>442&&e<526);if((f||e>770||p)&&a+o()>(f?.17:.461)){let t=((f?.25:.127)+.147*o()+.097*a-.157*rf(e))*_(e),s=c.clone().multiplyScalar(.699+o()*.95);if(d(i,g(e,.149,-.018),.45,t+.173*_(e),s,o()<.33?0:o()<.8?3:1,3),(e>470||p)&&o()<.53+.319*a){let i=!p&&(f||o()<.672),s=i?l.clone():u.clone();d(p?r:n,g(e,.173,-.174),.58+o()*.607,(t+.418*a+.249)*(e>980?.72*_(e):1-.79*rf(e)),s.multiplyScalar(.56+.693*o()),i?(2+(o()>.51))*(e<980||v_(e,1)>.731):0,5)}}if(a+o()>(p?.31:.897)){let t=0,n=o()**2*(p?9:5)+1,i=(1-.66*rf(e)-.78*x_(e))*_(e),a=u.clone().multiplyScalar(.647+.434*o());for(let c=0;c<n;c++)d(r,g(e+s()*.162,-.069*i,-t*i-.085),(.338+.45*o())*i,(.24+.274*o())*i,a,c%4,3),t+=.066+.047*o()}o()<.67&&d(i,W(e,t*(of(e,t)-.129),-.049),.29+o()*.32,.131+o()*.288,c,Math.floor(o()*4),2)}}if(e<445){let n=t>0?[[-51,54],[84,113],[138,144],[166,183],[211,248],[282,304],[350,385],[426,456]]:[[11,31],[57.4,64],[96,128],[156,164],[189,205],[227,233],[259,282],[313,346],[383,420]];for(let[s,l]of n){let n=Math.max(s+.085,e),f=Math.min(e+45,l-.098);for(let e=n;e<f;e+=.071+o()*.133){let n=.227+.104*Math.sin(e*2.4)+o()**3*.857,s=t>0&&(e>291.8&&e<294.8||e>78&&e<81),l=.84+.36*Math.cos(e*.86)+.123*Math.sin(e*1.38),f=(.127+.169*o())*l,p=c.clone().multiplyScalar(.675+o()*.956),m=+(o()<.098+.112*Math.cos(e*.586));s||d(i,a(e,Math.max(.202,n),-.029),.342,f,p,m,3);for(let t=0;t<2;t++){let t=2.51+o()**1.63*11;if(!(s&&t<7)&&(d(i,a(e,t,-.083),.91,f+.209+.483*o(),p,m,3),t>3.61&&o()<.218+.121*Math.sin(.689*e+.636*t))){let n=1.7+o()*1.9;d(r,a(e,t,-.281),n,n*(.52+.47*o()),u.clone().multiplyScalar(.55+o()*.55),o()*4|0,6)}}}}}if(e<445)for(let[n,r]of qd(t))for(let a=Math.max(n,e);a<Math.min(r,e+45);a+=.32+2.71*o()){let e=.064+.115*o();d(i,W(a,t*(tf(a)+.091),-.017),.168+.184*o(),e,c,o()<.67?0:1,3)}if(!(e<390)){for(let r=Math.max(441,e);r<e+45;r+=.076+o()*.135){let e=(t<0&&r>661?.328+.144*Math.sin(r*.516):.266)+o()**1.407*(t<0?1.45:3.17),s=Math.sin(r*.66+e*.42)*.24+Math.cos(r*2.37-e*.71)*.17+.19*Math.sin(r*.31+e*3),u=o()<(r>977?.033:.135)+s*.51+.14*Math.cos(r*.166),f=Math.max(.15,.362+o()*.324+s*.28)*Math.min(1,e+.37)*S_(r,t),p=(u?l:c).clone().multiplyScalar((.569+o()*.71)*(t<0&&r>646?.93+.373*s:1));d(i,a(r,e,-.078),.63+o()*.358,f,p,u?(2+(o()>.53))*(r<606||r>683):0,3),o()<.235+.25*s&&d(n,a(r,e,-.094),.79,f+.177*S_(r,t),p,u&&(r<606||r>683)?3:0,4)}for(let n=Math.max(574,e);n<Math.min(e+45,t<0?bd-.13:670);n+=.069+.082*o())if(t<0){if(n>xd[0]&&n<xd[1])continue;let e=(.371+.242*o()+.114*Math.cos(n*2.79))*(1-.59*df(n));d(i,W(n,-of(n,t)-.155,ff(n,1.435)-.028),.516,e,K(0xe6d1bd),o()<.159?3:0,2)}else{let e=.276+2.6*o()**1.45,t=.251+.335*o();if(d(i,a(n,e,-.111),.59,t,K(0xe8e3c4),+(o()<.57),3),n>616&&n<628.77||n>631.8&&n<632.9){let e=1.42+o()*.572,t=1.479+o()*.81,s=.59+.166*Math.sin(1.31*n)+.17*Math.cos(2.8*n);d(r,a(n,t,-.268),e,s*(1.509+1.235*o()),u,o()*4|0,6);let c=v_(n,2.4)+.24*Math.sin(3.68*n);d(i,a(n,.518+o()*.657,-.086),.74,.612+.572*c+.347*o(),K(0xf4ffeb),+(c>.579),3)}}if(t<0){if(e>932&&e<1990)for(let t=0;t<822;t++){let t=e+45*o(),r=1.72+o()**1.49*Math.min(77,wh(t)-2.65),c=Eh(t,r),u=U(.37,.967,c+.217*s());if(u<.097||o()>.31+u*.747)continue;let f=c>.652&&Eh(t+8.67,r+.27)>.689&&Eh(t+64,r+.43)>.351,p=o()>.314+.413*u,m=(.52+.892*o())*(.475+.746*u)*(p?.667:.838)*(1-.556*U(983,1036,t)*U(1154,1102,t)*U(11,4,r)),h=p?.961+.272*o():1.67+.79*o(),g=(p?K(0xdbc798):f?l:K(9933667)).clone().multiplyScalar(.556+.647*o());d(p?i:n,a(t,r,-.291),h,m,g,f?p?1:3:0,3)}for(let r=Math.max(bd-10.3,e);r<Math.min(bd-.27,e+45);r+=.31+o()*.17){let e=W(r,-of(r,t)-.239,ff(r,1.435)-.141),i=.394+.147*Math.sin(2.81*r)+.268*o();d(n,e,.674+.193*o(),i,K(0xffe194),o()<.221?1:3,4)}}else{for(let t=Math.max(630,e);t<Math.min(650.5,e+45);t+=.2+o()*.276){let e=1.496+o()**.81*1.64;d(i,a(t,e,-.087),.726,.327+.498*o(),c,+(o()<.151),3)}if(e>1210&&e<2e3){let t=Ed(e+3379);for(let r=0;r<996;r++){let r=e+45*t(),o=3.4+t()**1.37*52,s=U(.162,-.73,Dh(r,o)+.221*(t()-.5));if(s<.08)continue;let c=t()>.4+.26*s,u=!c&&s>.69&&Eh(r,o)>.631,d=u?l:K(c?0xc6c5a1:9012830),f=(.821+.923*t())*(.447+.792*s)*(c?.519:1),p=c?.692+.917*t():1.32+1.66*t(),m=t()*G,h=a(r,o,-.313),g=d.clone().multiplyScalar(.456+.677*t());for(let e=0;e<3;e++)C_(c?i:n,h,p,f,m+e*2.19,.39+.23*t(),g,.274,u?2+(t()<.431):0,t)}}for(let t=0;t<154;t++){let t=e+o()*45,r=1.457+o()**1.34*11,i=v_(t,r),c=i+.159*s()>(t<977?.763:.633)&&!(t>610&&t<686)&&y_(t),f=(.736+o()*1.274)*Math.min(1,r*.37)*(t<965?1-.757*rf(t):.304+.78*i+.284*x_(t));t>975&&i<.36||t<441&&r<(t<426?5.58:4.33)||r<4.36&&(t>627&&t<650||t>554&&t<574||t>682&&t<748)||d(n,a(t,r,-.218),1.542+o()*.83,f,(c?l:u).clone().multiplyScalar((.486+.688*o())*(1+.638*x_(t))),c&&b_(t,r)?3:0,4)}}}}function T_(e,t){let n=new Fo({vertexColors:!0,map:t.bark,side:2}),{oak:r,hedge:i,gorse:a,tufts:o}=h_(t),s=new Fo({map:t.moss,vertexColors:!0,side:2});for(let t=432;t<Sd-1;t+=72)Nh(e,t,Math.min(Sd-t,72),s,a);for(let t=-60;t<2320;t+=45){let s=new Lp,c=new Lp,l=new Lp,u=new Lp,d=new Lp;for(let e of[-1,1]){let n=(t,n,r=0)=>{let i=e*(tf(t)+n);return W(t,i,Yh(t,i)+r)};w_(t,e,u,l,d,n);for(let r=0;r<5;r++){let i=t+r*9+g_()*7,a=i<482;if(a||i>771&&i<965&&e>0&&(i<857||i>912)||e>0&&(i>1005||i<570||i>704)&&g_()<.133){let t=e>0&&(i>429||i>170&&i<180||i>214&&i<245||i>356&&i<379||i>12&&i<42)||e<0&&i>313&&i<339?2.48+g_()*5.87:a?12+g_()*13:9+g_()*11,r=(6.55+g_()*8)*(e<0&&i<51?.34:1);(i<997||i>1234)&&i_(s,c,n(i,t,-.51),r,!1,i>1234?.62+.27*Math.cos(.041*i):0)}}let r=e===1?[[3.623,3.91,8.156],[45.25,3.8,10.114],[141.75,3.4,8.74],[179.52,2.69,10.41],[475,3.1,11.53],[571.37,3.51,8.48],[849,4.93,7.1],[853.42,5.54,7.63],[866.45,5.39,7.45],[883.52,6.39,7.67],[896,4.29,9.59],[915,3.6,12.69],[1245,15.42,6.55],[1324,5.41,8.124],[1329,4.68,6.72],[1372,5.32,10.4],[1382,6.38,7.25],[1583,2.36,6.35],[1647,2.66,11.41],[1651,4.1,8.62],[1656,5.739,9.11],[1810,2.45,11.29]]:[[59.61,2.62,9.171],[159.1,2.72,10.83],[230.43,3.2,9.27],[822,7.53,5.12],[902.37,1.93,10.017],[912,2.48,13.76],[927,6.54,12.79]];for(let[e,i,a]of r)e>=t&&e<t+45&&i_(s,c,n(e,i,-.68),a,e===902.37||e===912||e===3.623||e===59.61||e===1647,e>1220?.69+.316*Math.cos(.034*e):0);let i=e>0?[[-22.4,4.8,14.2],[-12.3,3.4,11.6],[103,3.8,14.9],[222,4,15.7],[234,3.4,16.7],[363,4.6,15.1],[445,3.1,16.8],[459,3.9,14],[491,4.2,17],[503,3.8,15.4],[514,2.8,14.1],[781,2.3,13.1],[797,2.2,15.8],[813,2.6,14.4],[829,3.2,15.7],[939,2.6,13.6],[957,3.1,12.8],[1116,5.3,11.8],[1210,3.6,12.9],[1257,4.2,12.4],[1489,2.9,12.7],[1503,2.5,14.8],[1515,3.1,13.9],[1636,2.7,12.5],[1661,3.3,14.4],[1752,4.1,11.7],[1780,3.1,14.8],[1794,2.4,14.1],[1890,3,13.4]]:[[-8.3,5.6,10.6],[113,3.5,15.2],[322,3.7,16.4],[338,4,13.8],[397,3.3,16.4],[469,3.1,15.7],[486,3.6,16.8],[499,2.8,14.4],[786,2.3,12.8],[801,2.8,15.2],[820,3.1,14.1],[952,2.8,14],[963,2.4,15.6],[1244,2.6,11.6],[1264,2.4,13.2],[1276,2.3,11.7],[1321,3.4,12.6],[1351,3.6,10.7],[1509,2.3,13.2],[1521,3.1,14.9],[1530,2.6,12.3],[1607,4.4,12.9],[1654,3.8,11.3],[1771,3.2,11.7],[1807,3.1,14.1]];for(let[e,r,a]of i)e>=t&&e<t+45&&i_(s,c,n(e,r,-.4),a,!0,e>1e3?.47:0);let a=e>0?[[517,8,9.1],[721,11,6.7],[966,6,8.2],[1174,12,5.8],[1396,9,7.3],[1492,32,6.8],[1786,6,7.6]]:[[507,9,7.4],[1016,5.9,4.1],[1293,12,5.7],[1589,24,7.3],[1622,81,7.1],[1752,18,7.4]];for(let[e,r,i]of a)if(e>=t&&e<t+45){let t=Ed(e);for(let a of[-4.4,0,3.4]){let o=r+t()*2.7;i_(s,c,n(e+a,o,-.48),a?i*(.48+.37*t()):i,!1,e>940?.91:.41)}}for(let r=t;r<t+45;r+=.39+g_()*.52){let t=r<464,i=t?e===1&&(r<42||r>85&&r<111||r>214&&r<244||r>350&&r<380||r>428)||e<0&&(r>97&&r<125||r>313&&r<345||r>385&&r<416):!1,a=e===-1&&r>=469&&r<652||e===1&&r>785&&r<992,o=r<532||e>0&&r>681&&r<850,s=e<0&&r>650;if(!i&&(t||s&&g_()>.163))continue;let c=a||i||o?(i?2.22:1.54)+g_()*1.23:s?1.93+g_()*3.7:1.79+g_()**1.34*5.7,d=[658,708,758,810,843,868,921,946].some(e=>r>e-10&&r<e+3),f=n(r,c+(e>0&&(r>84&&r<101||r>366&&r<388||r>472&&r<487||r>559&&r<566||r>633&&r<650||r>1844&&r<1864)||e<0&&r>1861&&r<1879?3.13:d?2.4:0),-.27),p=i||o,m=p?1.92+__()*.74+g_():.56+g_()*1.2;s&&(m*=.55*S_(r,e)),r>980&&e===1&&(m*=(.522+.943*v_(r,c)+.132*Math.sin(.206*r+.435*c))*(1-.51*x_(r)*U(4,1.7,c))),e>0&&(m*=r<16?.739+.105*Math.sin(.67*r):1-.742*rf(r)),e<0&&r>630.12&&r<688&&(m*=.291),a&&e<0&&(m=(1.05+.41*g_())*(r<630.12?1-.693*df(r)-.371*U(609,627,r):.25)),m*=1-Wd(r,e,c);let h=Math.min(2.65,m*1.31),g=.56+.61*g_(),_=K(p?0xb7c4ad:0xe2d7ae).multiplyScalar(g),v=!t&&g_()<(a&&e<0?.89:.39+.24*Math.sin(.08*r)),y=p&&!v?l:u;for(let t=0;t<9;t++){let n=[f[0]+__()*h*.144,f[1],f[2]+__()*h*.19],a=y===l?Math.floor(4*g_()):v?(1+Math.floor(3*g_()))*(r<985||y_(r)&&v_(r,c)>(s?.72:.555)):0,o=y===u&&(!b_(r,c)||e>0&&r>610&&r<683);C_(y,n,h*(.51+.47*g_()),m*(.78+.46*g_()),t*2.39+r,__()*(i?.34:.46)*m,_,.23,o?0:a)}}for(let r=t;r<t+45;r+=.143+g_()*.22){let t=r>441,i=e===1&&r<41||e===-1&&(r>99&&r<126||r>265&&r<306);if(!t&&!i)continue;let a=i?.23+.15*g_():.15+g_()**1.71*2.39-.133*U(946,1100,r)*U(.4,.97,Math.cos(r*.693+e)+.37*Math.sin(.219*r)),o=r>549&&g_()<.41+.16*Math.cos(r*.15),s=(.14+g_()*.27+g_()**3*.29)*(i?.72:1)*S_(r,e),c=K(e<0&&r>646?0xbab798:0xd7d8bb).multiplyScalar(.63+.83*g_());for(let e=0;e<3;e++){let t=r+e*1.911,i=.15+g_()*.234,l=__()*.117,u=i*Math.cos(t),f=i*Math.sin(t),p=e=>n(r+e*f,Math.max(.12-.15*U(946,1100,r),a+e*u),-.046),m=e=>{let n=p(e);return[n[0]+l*Math.sin(t),n[1]+s*(1-e*l),n[2]+l*Math.cos(t)]},h=o?(1+(g_()*3|0))*(r<949||v_(r,a)>.44):0;d.quad(p(-1),p(1),m(1),m(-1),c,.496,.496,h%2*.5+.002,.502-(h>>1)*.5,c.clone().multiplyScalar(.41))}}if(t>410)for(let r=0;r<(e===1?185:32);r++){let r=t+g_()*45,i=e===1?5+g_()**2*35:3+g_()*11;if(e<0&&(r<638||i>wh(r)))continue;let a=n(r,i,-.39),o=K(0xced391).multiplyScalar(.59+.61*g_()),s=g_()<.521+.269*Math.sin(.08*r+.16*i),c=S_(r,e)*(r>983?.441+1.273*v_(r,i):1)*(1-Wd(r,e,i));for(let t=0;t<3;t++){let n=s?(1+(g_()*3|0))*((r<983||y_(r)&&v_(r,i)>.608)&&b_(r,i)):0;C_(u,a,1.52+g_()*2.23,(e<0?.58:1.14-.453*rf(r)-.476*x_(r))*(.71+g_()*1.63)*c,r+t*2.11,__()*1.2,o,.36,r>610&&r<683?0:n)}}}s.add(e,n),c.add(e,r),l.add(e,i),u.add(e,a),d.add(e,o)}}async function E_(e,t){let n=[],r=0,i=0;t.updateWorldMatrix(!0,!0),t.traverse(e=>{if(!e.isMesh||e.material.transparent)return;let t=e.geometry,a=t.attributes.position.count;n.push({o:e,g:t,n:a,offset:r}),r+=a,i+=t.index?.count??a});let a=new Br,o=new Cr(new Float32Array(r*3),3),s=new Cr(new Float32Array(r*3),3),c=new Uint32Array(i),l=new nn().copy(t.matrixWorld).invert(),u=new nn,d=new Ft,f=new V,p=0;for(let{o:e,g:t,n:r,offset:i}of n){u.multiplyMatrices(l,e.matrixWorld),d.getNormalMatrix(u);for(let e=0;e<r;e++)f.fromBufferAttribute(t.attributes.position,e).applyMatrix4(u),o.setXYZ(i+e,f.x,f.y,f.z),f.fromBufferAttribute(t.attributes.normal,e).applyNormalMatrix(d),s.setXYZ(i+e,f.x,f.y,f.z);if(t.index)for(let e of t.index.array)c[p++]=i+e;else for(let e=0;e<r;e++)c[p++]=i+e}a.setAttribute(`position`,o),a.setIndex(new Cr(c,1)),a.computeBoundingSphere();let{center:m,radius:h}=a.boundingSphere,g=new $t(1536,1536,{depthTexture:new Wi(1536,1536)}),_=new gi(a,new Qr({side:2,colorWrite:!1})),v=new ks(-h,h,h,-h,0,4*h),y=1024,b=Math.ceil(r/y),x=new $t(y,b,{depthBuffer:!1}),S=new V,C=new Br;C.setAttribute(`position`,o),C.setAttribute(`normal`,s);let w=new Bi(C,new jo({uniforms:{toLight:{value:S},shadow:{value:g.depthTexture},span:{value:h}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`uniform sampler2D shadow;
      uniform vec3 toLight;
      uniform float span;
      varying vec2 light;
      void main(){
        float weight=max(0.,dot(normal,toLight));
        vec3 q=(projectionMatrix*viewMatrix*vec4(position+normal*(span*.00144),1.)).xyz*.5+.5;
        float gap=q.z-textureLod(shadow,q.xy,0.).r;
        float visible=1.-smoothstep(.00016,.00043,gap);
        light=vec2(visible,1.)*weight*(13./255.);
        vec2 cell=vec2(gl_VertexID % ${y},gl_VertexID / ${y})+.5;
        gl_PointSize=1.;
        gl_Position=vec4(cell/vec2(${y}.,${b}.)*2.-1.,0.,1.);
      }`,fragmentShader:`varying vec2 light; void main(){gl_FragColor=vec4(light,0.,1.);}`}));w.frustumCulled=!1,e.setRenderTarget(x),e.clear(),e.autoClear=!1;for(let t=0;t<64;t++){let n=(t+.5)*2/64-1,r=Math.sqrt(1-n*n);S.set(r*Math.cos(t*2.399963),n,r*Math.sin(t*2.399963)),v.position.copy(m).addScaledVector(S,h*2),v.lookAt(m),e.setRenderTarget(g),e.clear(),e.render(_,v),e.setRenderTarget(x),e.render(w,v)}e.autoClear=!0,e.setRenderTarget(null);let T=new Uint8Array(y*b*4);await e.readRenderTargetPixelsAsync(x,0,0,y,b,T);for(let{g:e,n:t,offset:r}of n){let n=new Uint8Array(t);for(let e=0;e<t;e++){let t=4*(r+e);n[e]=Math.round(255*T[t]/Math.max(1,T[t+1]))}let i=e.userData.spinProfile;if(i)for(let e=0;e<i;e++){let r=0;for(let a=e;a<t;a+=i)r+=n[a];let a=Math.round(r*i/t);for(let r=e;r<t;r+=i)n[r]=a}e.setAttribute(`skyAccess`,new Cr(n,1,!0))}for(let e of[w.material,_.material,a,C,x,g])e.dispose()}function D_(e){let t=Ed(141),n=Pp(1024,1536,(n,r,i)=>{let a=(e,t,r=!1)=>{let i=new Path2D(e);n.fillStyle=t,n.fill(i),n.lineWidth=r?8:17,n.strokeStyle=`#070709`,n.stroke(i),n.lineWidth=r?4:11,n.strokeStyle=`#42454c`,n.stroke(i),n.lineWidth=r?2:7,n.strokeStyle=`#19191c`,n.stroke(i),n.setLineDash([9,7]),n.lineWidth=r?1.4:2.1,n.strokeStyle=`#aaa5a0`,n.stroke(i),n.setLineDash([])},o=e?`#074ee8`:`#212025`;if(n.fillStyle=`#16171a`,n.fillRect(0,0,r,i),a(`M68 0H952L865 551L86 568Z`,o),e&&(a(`M317 0L298 261L349 424L30 545V0Z`,`#1d1f24`),a(`M659 0L703 316L674 388L964 498V0Z`,`#15161b`)),a(`M161 434L870 419L995 829L68 851Z`,`#101115`),a(`M280 498L772 460L796 581L277 608Z`,`#212328`),a(`M98 700L830 631L946 783L109 857Z`,`#222329`),a(`M110 741L760 668L816 766L147 801Z`,`#16171a`,!0),a(`M183 875L303 889L376 1179L321 1377L134 1285Z`,`#2a2b2e`),a(`M727 890L825 813L865 1327L711 1250L670 1141Z`,`#232427`),a(`M319 863L464 801Q514 863 691 789L674 1225L499 1349L316 1229Z`,`#222327`),e){for(let e=0;e<15;e++)for(let t=0;t<21;t++){let r=308+(t+e%2*.5)*19,i=817+e*16;n.fillStyle=`#c9c7c3`,n.beginPath(),n.arc(r,i+2,5,0,G),n.fill(),n.fillStyle=`#060608`,n.beginPath(),n.arc(r,i,5,0,G),n.fill()}a(`M409 654Q474 664 557 709Q557 832 717 938Q471 957 401 849Z`,`#dad8d5`)}else a(`M457 835L532 774Q567 821 629 747L629 812Q591 933 538 1124L445 1112Q513 999 457 835Z`,`#f4f5f2`);a(e?`M271 877Q551 954 742 886L740 966Q530 1079 267 957Z`:`M170 993Q545 1109 839 959L832 1047Q524 1217 162 1061Z`,o),a(`M152 1120Q525 1297 815 1076L853 1393H147Z`,`#121318`),a(`M307 474L601 480L577 553L335 563Z`,`#1b1b22`,!0),n.fillStyle=`#cdc3ab`,n.font=`italic 1000 44px Arial`,n.fillText(`APEX`,365,535),n.strokeStyle=`#acaca9`,n.lineWidth=3,n.beginPath(),n.ellipse(765,930,44,65,.13,0,G),n.stroke(),n.fillStyle=`#ddd9d0`,n.fill(new Path2D(`M731 953L766 880L788 932L768 922L752 950Z`));for(let e=0;e<144;e++)for(let t=0;t<95;t++)n.fillStyle=`#0806068b`,n.beginPath(),n.arc((t+e%2*.5)*11,e*11,1.64,0,G),n.fill();for(let e=0;e<3e4;e++)n.fillStyle=t()<.61?`#ffe4be1e`:`#07090a53`,n.fillRect(t()*r,t()*i,t()*5,t()*4)});return n.flipY=!1,n}var O_;function k_(e,t){let n=t?D_(!0):O_??=D_(!1),r=e.suede.normalMap.clone();r.repeat.set(t?.559:1.437,t?.491:1.624),r.needsUpdate=!0;let i=new B().setScalar(t?1.38:.89),a={normalMap:r,normalScale:i,clearcoatNormalMap:r,clearcoatNormalScale:i,clearcoat:t?.153:.362,clearcoatRoughness:t?.221:.201},o=r.clone();return o.repeat.set(t?.21:.172,t?.089:.239),o.needsUpdate=!0,{skin:q(t?0xe6e2de:0xf3efe8,t?.392:.347,.059,{map:n,...a}),trim:q(t?1579037:1578779,t?.556:.39,.04,a),stitch:q(t?8415577:0xb79e68,.483,.093),shell:q(t?2434088:2039069,t?.333:.382,.027,{specularIntensity:.635,clearcoat:.157,clearcoatRoughness:.244,normalMap:o,normalScale:new B(1.47,1.43),clearcoatNormalMap:o,clearcoatNormalScale:new B(1.07,1.07)}),band:q(t?1064902:4671303,.317,.093,a)}}function A_(e,t,n,r,i,a=!1){let o=hm(e,i),s=[[.173,-.071,.341,.069,.071],[.132,-.055,.284,.066,.064],[.097,-.046,.228,.065,.059],[.074,-.033,.191,.061,.055],[.066,-.026,.177,.075,.069],[.059,-.018,.161,.073,.064],[.05,-.014,.145,.069,.061],[.042,-.007,.136,.064,.054],[.032,-.003,.126,.067,.057],[.027,0,.114,.067,.054],[.021,.004,.096,.058,.048],[.017,.008,.079,.058,.046],[.012,.009,.065,.057,.046],[.007,.009,.054,.059,.045],[.005,.009,.039,.061,.045],[0,.01,.02,.06,.041],[0,.009,.003,.059,.039],[0,.009,-.012,.057,.035],[0,.005,-.028,.048,.031],[0,-.005,-.036,.038,.023],[0,-.006,-.04,.024,.012]],c=a?s.map(([e,t,n,i,a])=>[r*e*.72,t,n,i*.92,a*.913]):[[0,0,.175,.061,.054],[0,0,.168,.07,.065],[0,0,.158,.07,.064],[0,0,.145,.069,.062],[0,0,.139,.067,.061],[0,0,.131,.064,.057],[0,0,.124,.063,.056],[0,0,.118,.067,.061],[0,0,.11,.066,.059],[0,0,.101,.061,.057],[0,0,.094,.057,.051],[0,0,.086,.057,.05],[0,.002,.076,.055,.047],...s.slice(13).map(([e,t,n,i,a])=>[r*e*.4,t,n,i,a])],l=Pm(o,n.skin,c,.857,`z`,72,6),{position:u,normal:d,uv:f}=l.geometry.attributes,p=new V,m=new V;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=(t-.5)*G,i=(.00118*Math.sin(146*n+1.66*Math.cos(4*r)+Math.sin(31*n-7*r))+88e-5*Math.sin(211*n+2*Math.sin(r*3)+r*2)*.68)*(1-U(.62,.85,n))*(.66+.38*Math.cos(r*3.5+31*n)),a=.0016*(Math.exp(-(((n-.41)/.009)**2))+Math.exp(-(((n-.65)/.011)**2)));p.fromBufferAttribute(u,e).addScaledVector(m.fromBufferAttribute(d,e),i+a),u.setXYZ(e,p.x,p.y,p.z)}l.geometry.computeVertexNormals();let h=(e,t,n=0)=>{let i=(e-.5)*2,o=Math.sqrt(1.07-i*i),s=.006+((a?.05:.047)*t-.011)*o-.012*r*i-.007*i*i,c=i*.053;if(a){let a=.5-.5*Math.cos(8*Math.PI*e-.07),l=U(0,.28,t)*U(1,.57,t),u=.016+.042*o-.035*(t-.322)**2+.002*a*l-.0039*r*i;return[c+r*.0017,u+n,s-.0024*t-.0013*a+3e-4]}return[c+r*.003,.018+.044*o-.034*(t-.47)**2-.00251*Math.cos(e*24.8)*o+n,s]};Am(o,Rp(64,14,(e,t,n)=>e.vertex(h(1-t,n),[1,1,1],t,n)),n.trim);for(let e of[0,1])Y(o,t.rubber,Array.from({length:36},(t,n)=>h(n/35,e)),.00136);if(a){let e=(e,t)=>h(1-e,1+t*.079,.0014-.006*t*t);Am(o,Rp(64,7,(t,n,r)=>t.vertex(e(n,r),[1,1,1],n,r*.18)),n.trim);for(let e=1;e<29;e++)Y(o,n.stitch,[h(e/30,.93,55e-5),h((e+.57)/30,.93,55e-5)],355e-6,5);let i=(e,t,n=0)=>{let r=e*2-1,i=Math.sqrt(1-.927*r**4),a=(2*t-1)*i,o=.0066*(1-r**6)*(1-a*a);return h(.5+.435*r,.412+.361*a+.016*Math.cos(11.1*r),n+.00237+o)};Am(o,Rp(76,24,(e,t,n)=>e.vertex(i(1-t,n),[1,1,1],t,n)),n.shell);for(let e of[0,1])Y(o,t.rubber,Array.from({length:57},(t,n)=>i(n/56,e,-74e-5)),.00189),Y(o,n.shell,Array.from({length:57},(t,n)=>i(n/56,e,57e-5)),96e-5);for(let e of[.229,.5,.771]){let a=(t,n)=>i(e+.013*t,.366+n*.375+.061*(r*t)**2,25e-5);Am(o,Rp(6,12,(e,t,n)=>e.vertex(a(1-t*2,n),[1,1,1],t,n)),t.black);for(let e of[-1,1])Y(o,n.shell,Array.from({length:12},(t,n)=>a(e,n/11)),69e-5,6)}for(let e of[0,1])Y(o,t.rubber,Array.from({length:13},(t,n)=>i(e,n/12)),.00111)}else for(let e of[0,1,2,3]){let r=.127+e*.248,i=(e,t,n)=>h(r+.103*t*Math.cos(e),.463+.385*t*Math.sin(e),n);Am(o,Rp(32,12,(e,t,n)=>{let r=1-n*.999,a=7e-4+.0052*Math.sqrt(1-r*r);e.vertex(i(-G*t,r,a),[1,1,1],.5+.31*r*Math.cos(G*t),.5-.47*r*Math.sin(G*t))}),n.shell),Y(o,t.rubber,Array.from({length:24},(e,t)=>i(t*G/24,1.016,87e-5)),.00134,8,!0),Y(o,n.trim,Array.from({length:24},(e,t)=>i(t*G/24,1.071,.00123)),77e-5,6,!0)}for(let e=0;e<4;e++){let i=r*(.036-e*.024);if(a&&r>0&&e>=2)continue;let s=hm(o,[i,.004,-.006+r*i*.212]);s.rotation.y=-r*.17;let c=e===0?.89:1,l=Pm(s,n.trim,[[0,.006,.017,.012,.025],[0,.016,-.006,.015,.026],[0,.016,-.023,.014,.022],[0,.01,-.035,.014,.016],[0,.001,-.039,.011,.013]],.85);l.scale.y=c,Y(s,n.trim,[[0,.013,-.032],[0,-.009,-.037],[0,-.027,-.029],[0,-.037,-.014],[0,-.036,.006]],.0121),Mm(s,n.shell,[0,.035,-.012],[.012,.009,.017]),Y(s,t.steel,[[.008,.037,.001],[.009,.038,-.01],[.009,.034,-.024]],.0014);for(let e=0;e<3;e++)Y(s,t.rubber,[[-.011,.028-e*.003,-.024-e*.003],[0,.037-e*.003,-.024-e*.003],[.01,.029-e*.003,-.024-e*.003]],.00141);s.updateMatrix();for(let e of[...s.children])e.applyMatrix4(s.matrix),o.add(e);o.remove(s)}let g=Pm(o,n.trim,[[-r*.018,.004,.094,.024,.021],[-r*.028,.004,.074,.028,.028],[-r*.038,-.002,.056,.026,.03],[-r*.044,-.01,.034,.023,.026],[-r*.049,-.023,.013,.016,.021],[-r*.05,-.032,-.005,.014,.014],[-r*.046,-.033,-.022,.012,.011],[-r*.044,-.028,-.036,.003,.004]],.974,`z`,48,8),_=(e,t,n,i,a)=>{let{position:s,normal:c}=g.geometry.attributes,l=[];for(let n=e;n<=t;n++){let e=24-r*a,t=49*n+e;l.push(p.fromBufferAttribute(s,t).addScaledVector(m.fromBufferAttribute(c,t),24e-5).toArray())}Y(o,i,l,n)};_(4,51,.00196,t.rubber,7),_(6,48,85e-5,n.trim,9),_(6,43,.00143,n.trim,14);for(let e=6;e<34;e+=2)_(e,e+1,52e-5,n.stitch,11);Y(o,n.trim,[[-r*.043,.034,.09],[-r*.046,.031,.071],[-r*.053,.028,.055],[-r*.054,.024,.037]],.00145);for(let e=0;e<4;e++){let n=e*.0051;Y(o,t.rubber,[[-r*.046,.027-n*.51,.048-n],[-r*.058,.022-n*.6,.045-n],[-r*.062,.013-n*.84,.041-n]],.00146)}for(let[e,r,i]of[[a?75:84,.0022,n.band],[60,.00174,n.trim],[42,.0021,n.trim],[24,.0024,t.rubber]]){let t=[];for(let n=13;n<=59;n++){let r=(e+Math.round(1.2*Math.cos(n*.19)))*73+n;p.fromBufferAttribute(u,r).addScaledVector(m.fromBufferAttribute(d,r),-29e-5),t.push(p.toArray())}Y(o,i,t,r)}if(a)for(let e of[39,54]){let i=r<0?51:46,a=(t,n,r=0)=>{let a=16+t*(i-16),o=e+2.6*Math.cos(a*.141)+(n-.5)*6.7,s=Math.floor(a)+Math.floor(o)*73,c=e=>{let t=new V().fromBufferAttribute(e,s),n=new V().fromBufferAttribute(e,s+73),r=new V;return t.lerp(r.fromBufferAttribute(e,s+1),a%1),n.lerp(r.fromBufferAttribute(e,s+74),a%1),t.lerp(n,o%1)},l=.0018+.0013*Math.sin(n*Math.PI)+.0031*U(.74,1,t)+r;return c(u).addScaledVector(c(d).normalize(),l).toArray()};Am(o,Rp(48,12,(e,t,n)=>e.vertex(a(t,n),[1,1,1],t,n)),n.trim);for(let e of[0,1]){Y(o,t.black,Array.from({length:47},(t,n)=>a(n/46,e)),.00151);for(let t=3;t<37;t++){let r=e?.806:.194;Y(o,n.stitch,[a(t/39,r,26e-5),a((t+.71)/39,r,27e-5)],556e-6,6)}}Y(o,n.trim,Array.from({length:12},(e,t)=>a(1,t/11)),.00177)}if(!a){let e=(e,t,n)=>[r*n*Math.cos(e),n*Math.sin(e)*.924,t];Am(o,Rp(36,9,(t,n,r)=>{let i=-.88+n*2.526,a=.053+.022*r+.007*Math.sin(i+.137);t.vertex(e(i,a,.062+.002*Math.sin(r*3.142)),[1,1,1],n,.23*r)}),t.white);for(let t of[.053,.075])Y(o,n.trim,Array.from({length:35},(n,r)=>{let i=-.88+r*2.526/34;return e(i,t+.007*Math.sin(i+.137),.0623)}),.0019);for(let t=0;t<7;t++){let r=-.664+.333*t,i=.064+.007*Math.sin(r+.137);J(o,n.trim,e(r,i,.063),e(r,i,.0661),.004,.0038,10)}Mm(o,n.shell,[r*.061,.01,.137],[.015,.041,.042]);let i=Array.from({length:38},(t,n)=>{let r=n*G/38;return e(.14+.485*Math.sin(r),.136+.031*Math.cos(r),.0755)});Y(o,t.white,i,.0016,6,!0),Y(o,t.white,[e(.49,.149,.079),e(.2,.118,.079),e(-.18,.13,.079),e(.16,.133,.08)],.0018);for(let t of[.078,.085,.094,.161])Y(o,n.trim,Array.from({length:37},(n,r)=>e((r/36-.25)*Math.PI,t,(t>.15?.068:.056)+.0016*Math.sin(r*.35))),.0024);for(let e=0;e<5;e++){let n=h(.09+.2*e,.32,.002);Mm(o,t.ti,n,[.0107,.0042,.01]),Mm(o,t.black,[n[0],n[1]+.0032,n[2]],[.005,.0021,.0061])}Y(o,t.white,[e(.07,.03,.061),e(.31,.04,.062),e(.83,.036,.062),e(1.52,.032,.06),e(2.35,.04,.058)],.003)}return zm(o),o}function j_(e,t,n,r,i){let a=.047,o=.04,s=[-.012,-.036].map((t,a)=>{let o=hm(e,[t,.022,-.002+.16*t-8e-4*a]),s=hm(o,[0,0,-.047]);Pm(o,i.trim,[[0,0,.011,.014,.017],[0,0,-.011,.013,.016],[0,0,-.033,.012,.013],[0,0,-.047,.012,.012],[0,0,-.054,.009,.009]],.84),Mm(o,i.shell,[0,.012,-.025],[.011,.006,.015]);for(let e of[-.036,-.04,-.044])Y(o,r.rubber,[[-.01,.007,e],[0,.014,e-.002],[.01,.007,e]],.0015);Y(s,i.trim,[[0,0,.004],[0,0,-.016],[0,0,-.032],[0,-.002,-.044],[0,-.011,-.052],[0,-.022,-.053],[0,-.032,-.047],[0,-.035,-.037]],.0116,14),Mm(s,i.trim,[0,-.035,-.037],[.0116,.0115,.0116]),Mm(s,i.shell,[0,.01,-.013],[.01,.004,.013]);for(let e of[-.027,-.031])Y(s,r.rubber,[[-.01,.006,e],[0,.012,e-.001],[.01,.006,e]],.0013);return Y(s,i.trim,[[.011,0,-.012],[.011,0,-.038],[.0107,-.008,-.051],[.01,-.021,-.053],[.009,-.031,-.047]],.00165),zm(o),zm(s),{base:o,tip:s,contact:n.getPoint(a?.507:.607)}}),c=new V,l=new Mt;return()=>{l.copy(e.quaternion).invert();for(let{base:n,tip:r,contact:i}of s){c.copy(i).applyQuaternion(t.quaternion).add(t.position).sub(e.position).applyQuaternion(l).sub(n.position);let s=Math.acos(jt.clamp((c.lengthSq()-a*a-o*o)/(2*a*o),-1,1)),{x:u,y:d,z:f}=c,p=Math.atan2(d,Math.hypot(u,f))+Math.atan2(o*Math.sin(s),a+o*Math.cos(s));n.rotation.set(p,Math.atan2(-u,-f),0,`YXZ`),r.rotation.x=Math.asin(.0176/o)-s}}}function M_(t){let n=Pp(256,256,e=>{for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=(n+t)%4<2,i=n*8,a=t*8;e.fillStyle=r?`#17191c`:`#242629`,e.fillRect(i,a,8,8),e.fillStyle=r?`#27272a`:`#36373b`;for(let t=1;t<8;t+=2)r?e.fillRect(i+t,a,1,8):e.fillRect(i,a+t,8,1)}});return n.wrapS=n.wrapT=e,n.repeat.set(4,4),q(6380373,.217,.374,{map:n,normalMap:t,normalScale:new B(2.621,2.34),clearcoat:.196,clearcoatRoughness:.092,clearcoatNormalMap:t,clearcoatNormalScale:new B(1.42,1.44),side:2})}function N_(e,t,n,r,i,a){let o=new uo(n,{depth:r,steps:1,curveSegments:18,bevelThickness:i,bevelSize:i,bevelSegments:4}),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,s.getX(e)*.007,s.getY(e)*.007);return o.scale(.001,.001,.001),Am(e,o,t,a)}function P_(e,t,n){let r=new Ea;return r.moveTo(-e,-t*.61),r.lineTo(-e,t*.23),r.bezierCurveTo(-e,t*.66,-e*.71,t*.95,-e*.48,t),r.quadraticCurveTo(0,t+n,e*.48,t),r.bezierCurveTo(e*.71,t*.95,e,t*.66,e,t*.23),r.lineTo(e,-t*.61),r.quadraticCurveTo(e,-t,e*.82,-t),r.lineTo(-e*.82,-t),r.quadraticCurveTo(-e,-t,-e,-t*.61),r}function F_(e,t,n){let r=hm(e,[0,.873,-.592]);r.rotation.x=-1.061;let i=q(658446,.268,.291,{specularIntensity:.754});N_(r,t.rubber,P_(79,41,9),31,6,[0,0,-.023]),N_(r,t.gun,P_(79,42,7),5,3,[0,0,.01]);let a=P_(77,41,9),o=P_(66,32,3);for(let e of o.curves)for(let t of[`v0`,`v1`,`v2`,`v3`])e[t]&&(e[t].y-=5);a.holes.push(o),N_(r,i,a,7,1.6,[0,0,.0165]);for(let e of[-1,1]){Y(r,t.black,[[e*.044,.045,.025],[e*.068,.035,.025],[e*.081,.019,.024],[e*.081,-.013,.022]],.0026);for(let[n,i]of[[.074,.004],[.073,-.021],[.047,.032]]){let a=e*n;J(r,t.steel,[a,i,.024],[a,i,.026],.0027),J(r,t.black,[a,i,.026],[a,i,.0263],.0014,.0014,6)}Y(r,t.black,[[e*.01,.047,.003],[e*.078,.028,0],[e*.099,.027,-.029],[e*.136,.038,-.076]],.00643)}let s=[8580695,0xd1ff27,0xffc60d,0xffac13,0xff2912,0xff0d03].map((e,n)=>{let i=.0084*(n-2.5),a=.0361-i*i*2;J(r,t.gun,[i,a,.024],[i,a,.026],.0039);let o=q(3419687,.235,.16,{emissive:e});return Mm(r,o,[i,a,.0261],[.0016,.0016,.00145]),o}),c=Pp(720,300,()=>{},{willReadFrequently:!0}),l=c.image.getContext(`2d`),u=q(3752514,.177,.012,{map:c,emissive:0xd6e3db,emissiveMap:c,emissiveIntensity:.205,specularIntensity:.846,ior:1.49,clearcoat:.724,clearcoatRoughness:.175}),d=new vo(P_(65,30,3),32),f=d.attributes.uv,p=new V;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e);p.set(t*.00267,n*.00642+.464,1).normalize(),d.attributes.normal.setXYZ(e,p.x,p.y,p.z),f.setXY(e,t/130+.5,n/63+.478)}d.scale(.001,.001,.001),Am(r,d,u,[0,-.005,.0192]);for(let e=0;e<7;e++)for(let n of[-1,1]){let i=n*(.032+.0053*e);J(r,t.steel,[i,.035-27e-5*e*e,.0246],[i,.035-27e-5*e*e,.0253],.00142)}zm(r);let m=``;return e=>{let t=e.rpm/14e3,r=Math.round(e.v*3.6),i=Math.floor(t*38);s.forEach((e,n)=>e.emissiveIntensity=t>.708+n*.049?6.1:.003);let a=[r,i,e.gear,e.position].join(` `);if(a===m)return;m=a;let o=l.createLinearGradient(0,0,0,300);o.addColorStop(0,`#596867`),o.addColorStop(.56,`#869390`),o.addColorStop(1,`#909e90`),l.fillStyle=o,l.fillRect(0,0,720,300),l.fillStyle=`#3b4844`,l.font=`bold 18px monospace`;for(let e=0;e<38;e++){let t=96+e*14,n=50+31*(1-e/38)**4;e%6==0&&l.fillText(2+e/3,t-4,n-4),l.globalAlpha=e>=i?.17:.89,l.fillRect(t,n,10,99-n),l.globalAlpha=1}l.fillRect(84,105,554,3),l.font=`bold 55px Arial`,l.fillText(`P`+e.position,398,176),l.font=`bold 26px Arial`,l.fillText(`km/h`,396,234),l.font=`italic bold 166px Arial`,l.fillText(String(r).padStart(3,` `),108,235),l.fillRect(504,113,109,129),l.font=`bold 127px Arial`,l.fillStyle=`#96a798`,l.fillText(e.gear,522,225),l.fillStyle=`#283131`,l.font=`bold 21px monospace`,l.fillText(`GEAR`,529,265),c.needsUpdate=!0,n.initTexture(c)}}function I_(e,t,n,r,i,a,o,s,c=0){let l=new Ea,u=(a-1.13)/Math.sqrt(3);for(let e=0;e<=6;e++){let t=c+G*e/6;l[e?`lineTo`:`moveTo`](Math.sin(t)*u,Math.cos(t)*u)}let d=new Ta;d.absarc(0,0,o*.5+.59,0,G,!1),l.holes.push(d),N_(e,t,l,s-1.24,.62,[n,r+62e-5,i]).rotation.x=-Math.PI/2}function L_(){let t=Ed(282),n=new Uint8Array(1048576);for(let e=0,r=0;e<512;e++){let e=t()-.5;for(let i=0;i<512;i++,r+=4){let i=t()<.063?4.81:.292;n[r]=Math.min(254,Math.max(0,127+i*(t()-.5)*47)),n[r+1]=Math.min(254,Math.max(0,127+i*(t()-.5)*66+e*4.5)),n[r+2]=251,n[r+3]=255}}let r=new yi(n,512,512);return r.wrapS=r.wrapT=e,r.magFilter=o,r.minFilter=c,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function R_(e,t,n){let r=new Ea;r.moveTo(-109,37),r.quadraticCurveTo(0,34,109,37),r.bezierCurveTo(158,36,155,-32,111,-34),r.lineTo(66,-31),r.bezierCurveTo(32,-31,31,-56,0,-56),r.bezierCurveTo(-31,-56,-32,-31,-66,-31),r.lineTo(-111,-34),r.bezierCurveTo(-155,-32,-158,36,-109,37);let i=(e,t,n)=>{let i=new Ta;i.absarc(e,t,n,0,G,!1),r.holes.push(i)};i(0,-19,23);for(let e of[-1,1]){let t=new Ta;t.absellipse(76*e,-1,25,17.8,0,G,!1,e*.24),r.holes.push(t),i(39*e,24,3.5)}N_(e,n,r,18,1.65,[0,.904,-.429]).rotation.x=-Math.PI/2;for(let n of[-1,1]){let r=.039*n;J(e,t.steel,[r,.917,-.453],[r,.925,-.453],.0046,.00395),J(e,t.black,[r,.925,-.453],[r,.9254,-.453],.0021,.0021,6),Nm(e,t.chrome,[r,.9248,-.453],.0036,53e-5,`y`),Y(e,t.steel,[[n*.041,.906,-.46],[n*.075,.884,-.47],[n*.102,.882,-.43]],.009)}J(e,t.chrome,[0,.88,-.458],[0,.93,-.46],.0034),Nm(e,t.gold,[0,.925,-.46],.0035,85e-5,`y`),Y(e,t.rubber,[[0,.924,-.46],[.013,.897,-.465],[.066,.838,-.477],[.083,.83,-.503]],.0026)}function z_(e,t,n,r,i){let a=q(0xffffff,.367,.016,{clearcoat:.348,clearcoatRoughness:.181}),o=a.onBeforeCompile;a.customProgramCacheKey=()=>`fluid`,a.onBeforeCompile=e=>{o(e),e.uniforms.level=t,e.vertexShader=`varying vec3 jar;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
jar=position;`),e.fragmentShader=`uniform vec2 level; varying vec3 jar;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        vec3 eye=normalize(vViewPosition);
        float edge=max(0.,dot(normalize(vNormal),eye));
        float height=jar.y-.0015-dot(jar.xz,level);
        float full=1.-smoothstep(-.0013,.0004,height);
        float meniscus=4.*full*(1.-full);
        float fade=1.-smoothstep(.005,.019,abs(jar.y));
        vec3 plastic=vec3(.207,.192,.143);
        vec3 amber=vec3(.346,.289,.177)*exp(-vec3(.35,.54,.867)*edge);
        vec3 tint=mix(plastic*.76,amber,full);
        diffuseColor.rgb=tint*(.628+.361*fade+.147*meniscus);
      `).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        // The lid shelters the top of the vessel from the sky.
        float scatter=.04+.144*full+.084*fade+.12*meniscus;
        totalEmissiveRadiance+=tint*scatter*(1.-.358*edge);
      `)},J(e,a,[0,-.037,0],[0,-.003,0],.01991,.02004,64,!0);for(let[t,n,r]of[[-.034,.01993,52e-5],[-.009,.02,61e-5]])Nm(e,i,[0,t,0],n,r,`y`);let s=hm(e,[0,-.028,.01962]);s.rotation.y=n*-.117;for(let e=0;e<4;e++)jm(s,i,[.001,.0037*e,0],[e%3?.004:.009,67e-5,.0014],23e-5);zm(s),Y(e,r,[-.71,-.62,-.55,-.48].map(e=>[Math.sin(e)*.0224,.0106,Math.cos(e)*.0224]),94e-5,6)}function B_(e,t,n){let r=M_(t.suede.normalMap),i=L_(),a=i.clone();a.repeat.set(.683,.648),a.needsUpdate=!0;let o=q(5723476,.188,.813,{normalMap:a,normalScale:new B(1.472,2.081),anisotropy:.648,anisotropyRotation:1.18,clearcoat:.107,clearcoatRoughness:.176}),s=i.clone();s.repeat.set(1.8,1.73),s.needsUpdate=!0,t.blue.clearcoatNormalMap=s,t.blue.clearcoatNormalScale.set(.102,.121);let c=q(9668983,.428,.009,{clearcoat:.222,clearcoatRoughness:.166,emissive:1972749}),l=[],u=q(657673,.106,.441,{normalMap:i,normalScale:new B(.482,.443)}),d=q(1052430,.178,.348,{normalMap:i,normalScale:new B(.282,.232)}),f=F_(e,t,n),p=hm(e,[0,.916,-.423]),m=new V(0,Math.cos(.398),Math.sin(.398)),h=hm(p,[0,-.929,.423]),g=[],_=k_(t,!0);th(e,t,r);let v=Pm(e,t.blue,[[0,.807,.25,.106,.091],[0,.864,.121,.152,.166],[0,.884,-.081,.199,.165],[0,.888,-.177,.225,.158],[0,.884,-.227,.237,.149],[0,.876,-.269,.229,.147],[0,.865,-.308,.224,.127],[0,.846,-.336,.197,.097],[0,.814,-.359,.144,.063],[0,.791,-.382,.081,.031],[0,.781,-.395,.013,.008]],.778,`z`,132,9),y=v.geometry.attributes.position;for(let e=0;e<y.count;e++){let t=y.getX(e),n=y.getY(e),r=y.getZ(e),i=Math.exp(-((r+.241)**2)/.008)*Math.min(1,Math.max(0,(n-.92)*11)),a=.0126*Math.exp(-((t/.041)**2)),o=.008*Math.exp(-((Math.abs(t)-.151)**2)/.00374),s=U(.035,.187,Math.abs(t))*U(.806,.951,n)*U(-.147,-.288,r);y.setY(e,n+i*(a+o)-.018*U(.881,1.06,n)+.009*s),y.setZ(e,r-.011*s*U(-.379,-.324,r))}v.geometry.computeVertexNormals(),Pm(e,t.blue,[[0,.78,-.217,.167,.071],[0,.778,-.323,.193,.075],[0,.758,-.408,.177,.052],[0,.744,-.451,.094,.027]],.724);for(let n of[-1,1])Y(e,t.black,[[n*.139,.812,-.309],[n*.169,.833,-.349],[n*.139,.819,-.417],[n*.11,.864,-.481]],.021),Y(e,t.alloy,[[n*.081,.813,-.367],[n*.122,.852,-.353],[n*.147,.822,-.388]],.009);let b=hm(h,[0,.929,-.423]);b.rotation.x=.398;let x=hm(b,[0,-.922,.429]);R_(x,t,o),jm(x,t.gun,[0,.861,-.439],[.268,.048,.071],.022);let S=(e,t,n,r,i,a,o=32,s=r)=>J(x,a,[e,n,t],[e,n+i,t],r,s,o),C=(e,t,n,r,i,a,o=48,s=r)=>J(x,a,[e,n,t],[e,n+i,t],r,s,o,!0),w=q(526089,.66,.12,{side:1}),T=(e,t,n,r,i,a)=>{let o=new _o(i,r,72,2);Am(x,o,a,[e,n,t]).rotation.x=-Math.PI/2},E=q(0xeee7dc,.103,.921,{normalMap:i,normalScale:new B(.151,.215)});S(0,-.41,.884,.036,.018,t.gun),C(0,-.41,.898,.024,.026,t.alloy),T(0,-.41,.924,.024,.018,t.steel),T(0,-.41,.925,.0218,.0148,t.alloy),C(0,-.41,.9226,.035,.0018,t.steel,72,.0344),T(0,-.41,.9244,.0344,.022,o),Nm(x,E,[0,.9245,-.41],.0327,33e-5,`y`),Nm(x,t.gun,[0,.9243,-.41],.0285,28e-5,`y`),Nm(x,t.chrome,[0,.925,-.41],.0219,.0011,`y`),I_(x,E,0,.925,-.41,34,18,15.7,.134),C(0,-.41,.896,.0085,.045,w,48,.0091),C(0,-.41,.941,.009,8e-4,t.alloy,48,.0104),Nm(x,t.chrome,[0,.9408,-.41],.011,.0011,`y`);for(let e=0;e<6;e++)Nm(x,t.steel,[0,.9351-.0011*e,-.41],.009,41e-5,`y`);let D=q(0xaf7c31,.134,.937),O=q(0xd9a451,.148,.927,{normalMap:i,normalScale:new B(.364,.308),anisotropy:.446,anisotropyRotation:1.57,clearcoat:.413,clearcoatRoughness:.088}),k=q(2518460,.091,.721,{clearcoat:.723,clearcoatRoughness:.119}),A=q(0xfff0d7,.134,.899,{normalMap:i,normalScale:new B(.082,.154)});for(let e of[-1,1]){let n=e*.111,r=-.429;for(let[e,i,a,s]of[[.756,.032,.139,t.black],[.893,.026,.032,o],[.924,.025,.004,t.gun],[.928,.023,.007,D],[.938,.015,.004,D]])S(n,r,e,i,a,s,64);Am(x,new ho([[.021,.9275],[.0237,.928],[.0244,.9285],[.0245,.9294],[.0243,.9314],[.0232,.9319],[.0233,.9334],[.025,.9337],[.0255,.9344],[.0255,.9367],[.024,.9382],[.02355,.9383],[.02362,.9396],[.02308,.94024],[.0218,.94062],[.0211,.94078],[.01976,.94122],[.0184,.94104],[.0179,.94081],[.01768,.9399],[.01661,.93989],[.0162,.94047],[.0153,.94125],[.0148,.9416],[.0143,.9418],[.013,.94184],[.0124,.9414]].map(e=>new B(...e)),96),O,[n,0,r]),Nm(x,D,[n,.932,r],.02356,64e-5,`y`),Nm(x,t.gold,[n,.9368,r],.0251,42e-5,`y`),Nm(x,D,[n,.9405,r],.0212,3e-4,`y`),Nm(x,t.steel,[n,.9399,r],.01696,34e-5,`y`),I_(x,O,n,.942,r,24,14.75,14.1,.242*e+.14),I_(x,A,n,.956,r,19,11.24,4.08,.182*e-.17),C(n,r,.942,.0076,.018,t.steel),C(n,r,.959,.0079,.004,A,48,.0068),C(n,r,.962,.0068,.0046,k,48,.006),T(n,r,.9666,.006,.0038,k),C(n,r,.943,.0037,.024,w,24);for(let[e,i,a,o]of[[.924,.027,.001,t.gun],[.927,.025,7e-4,t.alloy],[.937,.0239,46e-5,t.gold],[.939,.0235,44e-5,O],[.941,.015,67e-5,D],[.9595,.009,7e-4,t.alloy],[.9666,.0052,42e-5,k]])Nm(x,o,[n,e,r],i,a,`y`);for(let i=0;i<8;i++){let a=G*i/8+.052*e,o=n+.0201*Math.sin(a),s=r+.0201*Math.cos(a);S(o,s,.94071,.00155,46e-5,t.gun,20),S(o,s,.94117,.00127,66e-5,A,12,.00107),Nm(x,t.chrome,[o,.94183,s],926e-6,21e-5,`y`),S(o,s,.94183,68e-5,7e-5,t.black,6)}for(let n of[.159,.184,.197,.238]){let r=n*e;J(h,t.gun,[r,.901,-.421],[r+.009*e,.901,-.421],.024,.023,24),J(h,t.alloy,[r,.901,-.421],[r+.00194*e,.901,-.421],.0243,.0244,24)}let i=(n,r,i=t.black)=>Y(h,i,n.map(([t,n,r])=>[e*t,n,r]),r,12);i([[.072,.873,-.467],[.124,.85,-.426],[.177,.87,-.389],[.191,.909,-.386],[.196,.927,-.407]],.0063),i([[.105,.819,-.523],[.157,.807,-.44],[.21,.862,-.37],[.212,.901,-.396]],.0052),i([[.13,.861,-.458],[.134,.854,-.404],[.176,.896,-.388],[.176,.914,-.401]],.0074,t.gun);for(let n=0;n<5;n++)Nm(h,n%2?A:t.black,[e*(.168+n*.0025),.894+n*.0017,-.388-n*.0012],.0076,89e-5);for(let n of[0,.024]){let r=e*(.181+n);J(h,t.gun,[r,.919,-.43],[r,.942,-.43],.0091),I_(h,t.steel,r,.942,-.43,12,6,4.5,.42*e),J(h,t.black,[r,.942,-.43],[r,.945,-.43],.003)}J(h,t.ti,[e*.177,.921,-.411],[e*.194,.934,-.407],.006),J(h,t.steel,[e*.105,.887,-.439],[e*.35,.914,-.401],.016,.014),J(h,t.black,[e*.24,.908,-.421],[e*.349,.914,-.396],.018);let a=hm(h,[e*.354,.914,-.397]);a.rotation.y=-e*.225;let s=(t,n,r,i,o=n)=>J(a,i,[e*t,0,0],[e*(t+r),0,0],n,o,36);s(0,.018,.0043,t.rubber,.0186),s(.0043,.0186,.001,t.rubber,.016),s(.005,.015,.0026,t.steel),s(.0076,.016,.0063,t.gun,.0154),s(.0139,.0154,.004,u,.012),s(.0179,.012,6e-4,t.alloy,.009),s(.0185,.009,5e-4,t.black);for(let n of[.003,.0085,.0105,.0125])Nm(a,t.black,[e*n,0,0],n>.004?.0156:.0187,47e-5);zm(a);let f=hm(h,[e*.218,.909,-.412]);f.rotation.set(e===-1?.377:.282,-e*.202,-e*.192),jm(f,u,[0,0,0],[.046,.064,.054],.009),jm(f,d,[0,.032,-.002],[.035,.014,.032],.005),e===1&&(jm(f,q(0xd41106,.223,.068,{clearcoat:.98,clearcoatRoughness:.101}),[.003,.009,.031],[.023,.024,.012],.004).rotation.x=-.23);for(let n of[.178,.196,.245])J(h,t.steel,[e*n,.9,-.418],[e*(n+.007),.9,-.412],.023);Y(h,t.rubber,[[e*.244,.899,-.421],[e*.212,.909,-.506],[e*.128,.826,-.533],[e*.077,.837,-.514],[e*.072,.875,-.43]],.006);let p=e*(e===1?.149:.139),m=e===1?-.478:-.482,v=e===-1,y=hm(h,[p,v?.951:.955,m]);y.rotation.z=e*.133,y.rotation.x=v?.019:-.142,y.scale.setScalar(v?.962:1.04);let b=(e,t,n,r,i=44,a=t)=>J(y,r,[0,e,0],[0,e+n,0],t,a,i);b(-.051,.014,.011,t.gun,40,.019),b(-.043,.019,.007,c,44,.02);let j={value:new B};l.push({level:j,cap:y}),z_(y,j,e,d,c),b(-.004,.0202,.005,t.rubber),b(0,.022,.011,d,52,.022),b(.011,.0218,.0016,u,52,.019),Nm(y,u,[0,.011,0],.02076,.0012,`y`),Nm(y,t.gun,[0,.0124,0],.0177,92e-5,`y`),b(.0125,.0187,6e-4,u);for(let[e,n,r,i]of[[-.036,.0198,86e-5,c],[-.024,.0197,49e-5,c],[-.003,.02,.001,t.ti],[.003,.022,68e-5,t.gun],[.013,.017,43e-5,t.steel],[.013,.009,46e-5,t.gun]])Nm(y,i,[0,e,0],n,r,`y`);for(let e=0;e<42;e++){let n=.0219*Math.sin(e*G/42),r=.0219*Math.cos(e*G/42);J(y,t.gun,[n,.001,r],[n,.01,r],57e-5,57e-5,6)}for(let e of[-1,1])J(y,t.steel,[.012*e,.013,.004*e],[.012*e,.0136,.004*e],.00165),J(y,t.rubber,[.012*e,.0136,.004*e],[.012*e,.0137,.004*e],9e-4,9e-4,6);if(zm(y),Y(h,t.black,[[p,.903,m],[e*.184,.899,-.47],[e*.192,.925,-.446],[e*.188,.93,-.409]],.0071),Y(h,v?t.black:t.steel,[[e*.11,.887,-.464],[e*.117,.916,-.502],[e*.127,.921,-.499],[p,.919,m]],.0041),J(h,t.gun,[e*.118,.921,m],[e*.146,.921,m],.0066),J(h,t.chrome,[e*.126,.921,m],[e*.13,.921,m],.007),Y(h,t.rubber,[[e*.219,.93,-.421],[e*.206,.943,-.445],[e*.18,.929,-.469],[e*.176,.917,-.466]],.0041),v){jm(f,D,[0,.038,-.002],[.026,.004,.024],.002),jm(f,t.gun,[0,.04,-.002],[.026,.006,.024],.002),jm(f,t.black,[0,.043,-.002],[.019,.002,.021],.001),jm(f,O,[0,.044,-.002],[.015,.006,.017],.002).rotation.set(.112,.15,-.327),jm(f,E,[0,.047,-.001],[.012,.003,.014],9e-4).rotation.set(.112,.15,-.327);for(let e of[-1,1])J(f,t.gold,[e*.0106,.042,-.0102],[e*.0106,.0435,-.0102],.00155),J(f,t.gun,[e*.0106,.0435,-.0102],[e*.0106,.0437,-.0102],87e-5,87e-5,6);J(f,t.steel,[0,-.004,.024],[0,-.004,.039],.013),J(f,E,[0,-.004,.039],[0,-.004,.041],.0096),Nm(f,t.gun,[0,-.004,.041],.0103,98e-5,`z`)}else J(h,t.black,[e*.196,.929,-.409],[e*.196,.945,-.409],.013,.01),J(h,t.steel,[e*.196,.944,-.409],[e*.196,.948,-.409],.008,.006,6),jm(f,t.gun,[0,.038,-.001],[.03,.01,.03],.003),jm(f,t.gun,[0,.043,-.001],[.022,.002,.02],.001),Y(f,t.steel,[[-.007,.044,.001],[-.006,.044,-.005],[.002,.044,-.003],[.006,.044,-.005]],68e-5),Y(f,t.steel,[[-.006,.044,.003],[.003,.044,.005],[.005,.044,.002]],58e-5);zm(f);for(let e of[-1,1])J(f,t.steel,[e*.013,.019,.027],[e*.013,.019,.03],.0029,.0029,6);let M=hm(h,[e*.202,.911,-.452]);jm(h,t.gun,[e*.198,.91,-.442],[.029,.024,.044],.006),J(h,t.steel,[e*.202,.898,-.452],[e*.202,.925,-.452],.007),J(h,t.black,[e*.202,.925,-.452],[e*.202,.926,-.452],.003,.003,6);let N=[e*.148,-.019,v?-.012:-.032],P=Y(M,t.alloy,[[0,0,0],[e*.034,0,v?-.03:-.024],[e*.103,-.012,v?-.022:-.016],N],.006);Mm(M,t.chrome,N,[.01,.01,.01]);let F=A_(h,t,_,e,[e*.303,.909,-.411],!0),I=!v&&j_(F,M,P.geometry.parameters.path,t,_);g.push({hand:F,lever:M,squeeze:I})}jm(e,t.black,[0,.748,-.54],[.388,.14,.122],.026),jm(e,t.rubber,[0,.751,-.682],[.343,.147,.082],.02);for(let n of[-1,1])Y(e,t.rubber,[[n*.218,.852,-.592],[n*.198,.802,-.58],[n*.153,.786,-.536],[n*.124,.843,-.51],[n*.119,.865,-.414]],.01),Y(e,t.steel,[[n*.167,.823,-.508],[n*.146,.781,-.5],[n*.089,.789,-.527],[n*.085,.863,-.574]],.006),Y(e,t.gun,[[n*.225,.807,-.432],[n*.222,.881,-.542],[n*.185,.88,-.585],[n*.096,.848,-.558]],.009);return zm(x),zm(h),zm(e),e=>{f(e);let t=e.lean*.239+.013*e.rollRate;for(let{level:n,cap:r}of l)n.value.set(t-r.rotation.z,(e.dive+e.rock)*10.68+r.rotation.x);p.quaternion.setFromAxisAngle(m,-e.bar);for(let{hand:t,lever:n,squeeze:r}of g){let i=.51*e.shoulders+.49*e.hips;t.rotation.y=.398*i,t.rotation.z=-e.lean*.106+.54*e.surge,r?(t.rotation.x=-e.gas*.268+e.brake*.12-.191*i,n.rotation.y=-e.brake*.19,r()):t.rotation.x=-.205+.068*e.brake+.077*i}}}var V_=e=>new aa(e.map(Np),!1,`catmullrom`,.477);function H_(e,t,n,r,i,a){let o=r.map(V_),s=13*(r.length-1),c=[];for(let e=0;e<=88;e++)c.push(new aa(o.map(t=>t.getPoint(e/88)),!1,`catmullrom`,.44));let l=Rp(88,s,(e,t,r,o)=>{let{x:s,y:l,z:u}=c[n>0?o:88-o].getPoint(r),d=i?i(l,u):[t,r];e.vertex([(a?a(l,u):s)*n,l,u],[1,1,1],...d)}),u=l.attributes.normal,d=0;for(let e=0;e<u.count;e++)d+=u.getX(e)*n;if(d<0){let e=l.index.array;for(let t=0;t<e.length;t+=3)[e[t],e[t+2]]=[e[t+2],e[t]];l.computeVertexNormals()}Am(e,l,t)}function U_(e){return q(9740450,.168,.213,{map:Pp(2048,1280,(t,n,r)=>{t.fillStyle=`#97000d`,t.fillRect(0,0,n,r);let i=(e,n)=>{t.fillStyle=n,t.fill(new Path2D(e))};if(i(`M0 0H2048V104L187 1040H0Z`,`#860516`),i(`M0 1014L1773 91L1899 51L0 1085Z`,`#b00213`),i(`M0 890L1100 190L1402 62L0 992Z`,`#17171c`),i(`M0 879L1210 149L1331 113L0 914Z`,`#8f0a14`),i(`M176 1178L1327 848L1221 973L0 1265Z`,`#7c0611`),i(`M621 829L725 526Q740 481 792 478L1217 435Q1231 434 1217 495L1157 809Q1152 847 1128 851L637 863Q612 863 621 829Z`,`#760918`),e.number!==27){let{paint:a,accent:o,dark:s}=e.kit;t.fillStyle=a,t.fillRect(0,0,n,r),i(`M0 0H2048L0 873Z`,s),i(`M0 858L2048 0V88L0 932Z`,o),i(`M0 948L2048 119V153L0 990Z`,s),i(`M534 890L681 422L1347 391L1181 855Z`,s),t.fillStyle=s,t.fillRect(1540,887,417,189),t.fillStyle=o,t.font=`italic 900 111px Arial`,t.fillText(e.number===8?`FORGE`:`TIDE`,1561,1023,374)}t.translate(905,817),t.transform(.909,-.04,-.182,1,0,0),t.fillStyle=e.number===27?`#c7c9d2`:e.kit.accent,t.font=`900 463px Arial`,t.textAlign=`center`,t.fillText(e.number,0,0),t.resetTransform(),t.save(),t.translate(950,1010),t.rotate(-.225),t.fillStyle=`#f5f2df`,t.fillRect(-92,-32,184,64),t.font=`italic 1000 47px Arial`,t.fillStyle=`#080b0c`,t.fillText(e.number===8?`V / 4`:e.number===64?`R / 3`:`R / 4`,0,18),t.restore()}),side:2,clearcoat:.964,clearcoatRoughness:.061})}function W_(e,t,n){Pm(e,t.suede,[[0,.8,.498,.117,.025],[0,.779,.408,.158,.047],[0,.752,.227,.151,.051],[0,.775,.083,.111,.04],[0,.79,.052,.082,.019]],.63);let r=hm(e,[0,.773,.329]);r.rotation.x=-.044;let i=hm(r,[0,-.773,-.329]);Pm(i,n,[[0,.896,.773,.026,.027],[0,.878,.746,.091,.05],[0,.82,.645,.106,.084],[0,.766,.499,.112,.071],[0,.717,.218,.126,.061]],.62);let a=Pm(i,q(0xb6b9b7,.244,.127,{map:Pp(2048,640,(e,n,r)=>{e.fillStyle=t.kit.paint,e.fillRect(0,0,n,r),e.fillStyle=t.number===27?`#880419`:t.kit.dark,e.fill(new Path2D(`M0 0 H2048 V235 L1024 72 L0 235Z`)),e.fillStyle=`#fbefe7`,e.fill(new Path2D(`M0 26L1024 75L2048 26V48L1024 80L0 48Z`)),t.number!==27&&(e.fillStyle=t.kit.dark,e.fill(new Path2D(t.number===8?`M88 126H596L720 520H155Z M1960 126H1452L1328 520H1893Z`:`M0 323L1024 109L2048 323V540L1024 349L0 540Z`)),e.fillStyle=t.kit.accent),e.font=`italic 1000 351px Arial`,e.textAlign=`center`,e.fillText(t.number,1571,468,305),e.fillText(t.number,418,468,305),e.fillStyle=t.number===27?`#5f0012`:t.kit.dark,e.fill(new Path2D(`M0 635 L1024 536L2048 635Z`))}),clearcoat:.641,clearcoatRoughness:.152}),[[0,.908,.861,1e-5,1e-5],[0,.906,.859,.066,.031],[0,.893,.848,.104,.055],[0,.874,.828,.137,.079],[0,.867,.782,.164,.082],[0,.853,.729,.175,.087],[0,.843,.663,.171,.084],[0,.831,.562,.157,.074],[0,.823,.471,.143,.061],[0,.804,.407,.134,.058],[0,.753,.22,.096,.024]],.443,`z`,96,7),{position:o,uv:s}=a.geometry.attributes;for(let e=0;e<s.count;e++){let n=o.getX(e),r=o.getY(e),i=o.getZ(e),a=Math.max(0,Math.min(1,(.877-r)*9));n*=1-.161*a;let c=Math.abs(n);if(r-=c*c*1.083,t.number!==27){let e=U(.57,.86,i);n*=1+e*(t.number===8?-.15:.083),r+=e*(t.number===8?.038:-.012),i+=e*(t.number===8?.042:-.021)}o.setXYZ(e,n,r,i),s.setXY(e,.496+n*(2.132+1.86*(.816-i)),.5+(r-.899+.213*c+.234*(.817-i))*5.18)}a.geometry.computeVertexNormals();let c=q(1052691,.488,.124,{normalMap:t.suede.normalMap,normalScale:new B(.47,.42)});for(let e of[-1,1])Y(i,t.gun,[[.071,.85,.829],[.116,.809,.779],[.14,.779,.704],[.141,.758,.61],[.126,.758,.511]].map(([t,n,r])=>[e*t,n,r]),.0035),Y(i,t.black,[[e*.113,.777,.59],[e*.104,.728,.454],[e*.121,.715,.232]],.018),Y(i,t.gun,[[e*.077,.806,.683],[e*.129,.787,.573],[e*.136,.757,.447],[e*.132,.745,.276]],.009);Pm(i,c,[[0,.839,.852,.063,.009],[0,.829,.847,.074,.032],[0,.827,.819,.092,.049],[0,.806,.769,.092,.053],[0,.796,.715,.102,.053],[0,.779,.649,.118,.043],[0,.76,.543,.12,.036]],.548,`z`,64,7);let l=hm(i,[0,t.number===8?.843:.813,t.number===8?.877:t.number===64?.827:.843]);l.rotation.x=.254,jm(l,t.suede,[0,0,0],[.126,.069,.019],.008),jm(l,c,[0,0,.009],[.114,.061,.009],.004);for(let e=0;e<3;e++)jm(l,t.rubber,[0,.014-.012*e,.013],[.061,.004,.004],.002).rotation.x=-.47;for(let e of[-1,1])for(let n of[-1,1])J(l,t.steel,[e*.049,.019*n,.012],[e*.049,.019*n,.015],.0041),J(l,t.black,[e*.049,.019*n,.015],[e*.049,.019*n,.0155],.00187,.00187,6);zm(l)}function G_(e,t,n,r){let i=q(t.number===27?7930386:t.kit.paint,.127,.267,{side:2,clearcoat:1,clearcoatRoughness:.067}),a=q(1513241,.165,.597,{side:2}),o=(e,t)=>{let n=(e-.5)*Math.PI,r=Math.cos(n),i=Math.sin(n),a=Math.sin(Math.PI*t),o=(1-r)**1.78;return[(.187-.023*t+.008*a+.028*o)*i,1.013-.184*r+t*(.044+.328*r)+.042*a*r-.006*o,-.52-.413*r+t*(.036+.281*r)-.045*a*r-.007*o]},s=(e,t)=>o(.5+.5*(1-e),t),c=[0,.17,.33,.5,.67,.835,1],l=c.map(e=>s(e,.213-.001*e)),u=[[.234,.987,-.507],[.24,.988,-.556],[.229,.958,-.676],[.19,.907,-.798],[.129,.835,-.896],[.076,.797,-.936],[1e-4,.782,-.955]],d=[[.225,.962,-.498],[.234,.961,-.559],[.218,.917,-.684],[.185,.847,-.807],[.127,.774,-.913],[.058,.729,-.941],[1e-4,.708,-.947]],f=[[.255,.751,-.402],[.247,.764,-.554],[.227,.777,-.659],[.212,.774,-.743],[.182,.764,-.813],[.132,.729,-.893],[.047,.709,-.917]],p=[[.242,.698,-.407],[.236,.706,-.557],[.202,.703,-.68],[.179,.702,-.763],[.154,.694,-.824],[.092,.681,-.873],[.018,.673,-.89]],m=c.map((e,t)=>{let n=f[t];return[n[0]-.031,n[1]+.012,n[2]+.009]});for(let o of[-1,1]){let c=e=>e.map(([e,t,n])=>[o*e,t,n]),h=d.map(([e,t,n])=>[e*.914,t+.002,n+.02]);H_(e,i,o,[h,d,d.map(([e,t,n])=>[e+.0012,t+.003,n-.001]),u,l.map(([e,t,n])=>[e+.006,t-.003,n-.004]),l]),H_(e,a,o,[l,l.map(([e,t,n])=>[e*.948,t-.011,n+.011])]);let g=h.map(([e,t,n],r)=>[e*.657,t+.002-.01*r,n+.056]);H_(e,r,o,[h,g]);let _=[[.206,.742,-.404],[.153,.709,-.459],[.133,.704,-.555],[.128,.707,-.791],[.141,.723,-.827],[.107,.739,-.89],f[6]];H_(e,r,o,[m,_]),H_(e,a,o,[_,g]),Y(e,n,c([[.143,.798,-.43],[.153,.844,-.503],[.168,.876,-.617],[.144,.821,-.746]]),.033),Y(e,a,c([[.109,.883,-.453],[.18,.891,-.495],[.182,.835,-.604],[.186,.819,-.717]]),.008),Y(e,i,c(m.slice(0,5)),.004),Y(e,a,c([[.073,.913,-.491],[.144,.955,-.553],[.18,.977,-.536],[.19,.999,-.531]]),.013),Y(e,a,c([[.187,.998,-.53],[.187,.991,-.539],[.195,.979,-.571],[.174,.94,-.687]]),.015),H_(e,i,o,[m,f,p,p.map(([e,t,n])=>[e-.041,t+.005,n+.03])]);let v=[[.187,.784,-.786],[.17,.786,-.837],[.131,.762,-.892],[.092,.729,-.921],[.06,.717,-.93],[.034,.708,-.936],[1e-4,.696,-.936]];H_(e,i,o,[[...f.slice(3),[.039,.695,-.904],[.018,.695,-.907],[1e-4,.694,-.91]],v,d.slice(3)]),Y(e,n,c(h),.0039),Y(e,a,c([[.213,.966,-.5],[.21,.962,-.517],[.193,.939,-.547],[.188,.895,-.662],[.134,.844,-.815]]),.011),Y(e,a,c([[.215,.971,-.507],[.177,.959,-.526],[.146,.912,-.61],[.111,.884,-.699]]),.016),Y(e,a,c([[.184,.946,-.51],[.143,.922,-.486],[.09,.906,-.453]]),.01);let y=Array.from({length:41},(e,t)=>s(t/40,.239)),b=Array.from({length:41},(e,t)=>s(t/40,.324-.039*t/40));H_(e,i,o,[l.map(([e,t,n])=>[e+8e-4,t-.008,n-.003]),y,b]),Y(e,n,c(b),.0041,10);for(let n of[.022,.114,.24,.387]){let[r,i,c]=s(n,.255);J(e,a,[o*(r-.016),i,c+.003],[o*(r+.009),i,c-.006],.0073,.006,24),J(e,t.chrome,[o*(r+.008),i,c-.005],[o*(r+.011),i,c-.008],.005,.005,20),J(e,t.gun,[o*(r+.011),i,c-.008],[o*(r+.012),i,c-.009],.0027,.0027,6)}Nm(e,t.alloy,[o*.086,.912,-.451],.028,.003,`y`),J(e,t.steel,[o*.087,.821,-.452],[o*.087,.934,-.452],.029),J(e,t.gold,[o*.087,.934,-.452],[o*.087,.947,-.452],.021,.019,6),J(e,t.alloy,[o*.087,.947,-.452],[o*.087,.952,-.452],.011),J(e,t.black,[o*.087,.952,-.452],[o*.087,.956,-.452],.006),Y(e,a,c([[.062,.867,-.514],[.124,.966,-.518],[.145,.902,-.454],[.161,.889,-.407]]),.006),Y(e,t.black,c([[.177,.881,-.5],[.137,.919,-.624],[.196,.853,-.611],[.205,.885,-.432]]),.007)}let h=hm(e);h.name=`rivalScreen`;let g=(e=!1)=>new jo({transparent:!0,blending:0,side:2,forceSinglePass:!0,uniforms:{...Km,surroundings:Sm,tankProbe:wm,overTank:Tm,shutterPath:bm,toSun:{value:gm},roadDepth:{value:null},bead:{value:e}},vertexShader:`varying vec3 eye,face;
      varying vec2 st;
      void main(){
        face=mat3(modelMatrix)*normal;
        st=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=p.xyz*mat3(viewMatrix);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:qm+`varying vec3 eye,face;
      varying vec2 st;
      uniform highp samplerCube surroundings,tankProbe;
      ${Dm}
      ${Om}
      uniform highp sampler2D roadDepth;
      uniform vec3 toSun,overTank;
      uniform bool bead;
      layout(location=1) out highp vec4 deflection;
      void main(){
        ivec2 px=ivec2(gl_FragCoord.xy);
        if(gl_FragCoord.z>texelFetch(roadDepth,px,0).r+.000003)discard;
        vec3 v=normalize(eye);
        vec3 n=faceforward(normalize(face),v,normalize(face));
        float f=.081+.752*pow(1.-max(0.,dot(n,-v)),4.);
        vec3 reflected=reflect(v,n);
        vec3 env=exterior(reflected,1.4);
        vec3 rel=cameraPosition-overTank+eye;
        vec3 c=nearby(tankProbe,rel,reflected,env,1.6,.308);
        vec3 inner=refract(v,n,1./1.58);
        vec3 from=mat3(viewMatrix)*eye;
        float thickness=bead?.019:.0037;
        vec3 next=from+mat3(viewMatrix)*inner*thickness/abs(dot(inner,n));
        vec2 bend=next.xy/-next.z-from.xy/-from.z;
        // Across the curved bubble the normal at the far interface
        // turns in the direction of the ray travelling in the acrylic.
        if(!bead){
          vec3 tangent=inner-n*dot(inner,n);
          vec3 outer=normalize(n+tangent*thickness*(2.3+1.45*st.y));
          vec3 through=mat3(viewMatrix)*refract(inner,outer,1.58);
          if(through.z<-.15){
            vec2 delta=through.xy/-through.z-from.xy/-from.z;
            bend+=delta*min(.69,.008/max(.001,length(delta)));
          }
        }
        deflection=vec4(bend,1.,1.);
        float cone=1.+66.*dot(fwidth(reflected),fwidth(reflected));
        float sun=sunshine(cameraPosition+eye)*pow(max(0.,dot(reflected,toSun)),768./cone)/cone;
        float a=f+.216;
        float lip=smoothstep(.961,1.,st.y);
        vec3 hue=mix(c,env,.186)*f+vec3(.005,.008,.013)+vec3(3.9,3.64,3.2)*sun;
        if(bead){
          vec3 through=exterior(normalize(inner*2.-v),2.32);
          hue=.137*through+.284*c+.113*env+vec3(.023,.029,.037)+sun*11.8;
          a=.887;
        }else{
          hue+=lip*(vec3(.129,.144,.158)+.339*c);
          a+=lip*.132;
        }
        gl_FragColor=vec4(hue,a);
      }`});Am(h,Rp(108,52,(e,t,n)=>e.vertex(o(t,n),[1,1,1],t,n)),g()),Y(h,g(!0),Array.from({length:90},(e,t)=>o(t/89,1)),.00254,18);for(let n of[0,1]){let r=2*n-1,i=Array.from({length:12},(e,t)=>o(n,t/11));Y(e,t.black,i,.0048);let a=i.slice(0,7).map(([e,t,n])=>[e-r*.006,t-.002,n-.003]);Y(e,t.gun,a,.0098);let s=[a[4],[r*.182,.989,-.526],[r*.145,.963,-.531],[r*.117,.928,-.505]];Y(e,t.gun,s,.012);for(let i of[.091,.482]){let[a,s,c]=o(n,i);J(e,t.steel,[a,s,c],[a+r*.008,s,c],.0063,.0054,18),J(e,t.alloy,[a+r*.008,s,c],[a+r*.009,s,c],.0037,.0037,12),J(e,t.gun,[a+r*.009,s,c],[a+r*.0094,s,c],.0021,.0021,6)}}for(let n of[-1,1]){let r=q(657932,.197,.355),i=[n*.148,.912,-.575];jm(e,r,i,[.084,.085,.127],.012).rotation.x=.169;for(let r=0;r<4;r++){let i=.876+r*.016,a=-.531-.013*r;J(e,t.steel,[n*.181,i,a],[n*.198,i,a],.011,.009,14),J(e,t.alloy,[n*.198,i,a],[n*.201,i,a],.006,.006,6),J(e,t.black,[n*.201,i,a],[n*.203,i,a],.003,.003,6)}for(let r=0;r<3;r++){let i=-.633-r*.012;Y(e,r===0?t.steel:t.gun,[[n*.131,.873,i-.035],[n*.187,.93-r*.017,i],[n*.195,.906-r*.017,-.589],[n*.169,.912-r*.006,-.495]],.004)}for(let t of[.81,.836,.865])Y(e,r,[[n*.162,t,-.58],[n*.183,t,-.635],[n*.15,t-.011,-.793]],.0065);J(e,t.gold,[n*.143,.951,-.523],[n*.147,.966,-.522],.015,.013,8),J(e,t.alloy,[n*.147,.966,-.522],[n*.148,.968,-.522],.01,.009,6)}jm(e,t.black,[0,.924,-.586],[.198,.119,.067],.019).rotation.x=-.69,J(e,t.gun,[-.127,.91,-.476],[.127,.91,-.476],.03)}function K_(e,t,n){let r=U_(t),i=q(592139,.55,.1,{side:2}),a=q(t.number===27?7931416:t.kit.dark,.201,.281,{side:2,clearcoat:1,clearcoatRoughness:.08}),o=[[.22,.456,.071],[.22,.425,.004],[.22,.393,-.081],[.22,.357,-.196],[.22,.338,-.26],[.21,.352,-.327]],s=[[.22,.465,.066],[.22,.459,-.002],[.23,.422,-.129],[.23,.374,-.229],[.22,.35,-.294],[.19,.395,-.348]],c=[[.22,.476,.045],[.24,.484,-.109],[.25,.482,-.211],[.25,.49,-.297],[.24,.499,-.364],[.19,.506,-.408]],l=[[.21,.506,-.011],[.24,.544,-.152],[.27,.561,-.257],[.26,.592,-.361],[.25,.61,-.449],[.19,.61,-.515]],u=[[.22,.555,-.074],[.23,.607,-.192],[.24,.649,-.302],[.24,.678,-.435],[.23,.694,-.547],[.19,.697,-.659]],d=u.map(([e,t,n])=>[e-.008,t+.009,n-.003]),f=(e,t)=>.263-.332*(t+.227)**2-.628*(e-.509)**2+.0098*Math.tanh((e-.604+.331*(t+.304))/.021)-.018*Math.tanh((.405-e+.246*(t+.164))/.018)-.021*U(.294,.431,-t)*U(.672,.414,e);for(let e of[o,s,c,l,u,d])for(let t of e)t[0]=f(t[1],t[2]);let p=d.map(([e,t,n])=>[e-.068,t-.027,n+.014]),m=s.map(([e,t,n])=>[e-.054,t-.012,n+.01]);for(let h of[-1,1]){let g=e=>e.map(([e,t,n])=>[e*h,t,n]);H_(e,r,h,[o,s,c,l,u,d],(e,t)=>[(.16-t)/.884,(e-.268)/.512],f),H_(e,a,h,[d,p]),H_(e,n,h,[o.map(([e,t,n])=>[e-.03,t-.01,n]),o]),H_(e,n,h,[o.map(([e,t,n])=>[e-.046,t-.09,n-.034]),m,p]),H_(e,n,h,[d,p.map(([e,t,n])=>[e+.004,t+.027,n+.042]),[[.15,.65,.05],[.159,.697,-.115],[.16,.761,-.243],[.171,.798,-.372],[.119,.857,-.53],[.08,.835,-.64]]]),Y(e,n,g([o[0],s[0],c[0],l[0],u[0]]),.004),Y(e,t.red,g([o[5],s[5],c[5],l[5],u[5]]),.004);let _=[o[5],s[5],c[5],l[5],u[5]];H_(e,i,h,[_,_.map(([e,t,n])=>[e-.06,t,n+.04])]);let v=[[.118,.146,.322],[.128,.133,.153],[.122,.131,-.03],[.128,.14,-.244],[.124,.156,-.336],[.129,.195,-.357]],y=[[.139,.181,.308],[.154,.175,.15],[.156,.172,-.059],[.155,.174,-.254],[.165,.225,-.362],[.143,.349,-.398]],b=[[.143,.188,.301],[.155,.187,.146],[.16,.195,-.07],[.157,.181,-.242],[.168,.231,-.351],[.137,.34,-.378]],x=v.map(([e,t,n])=>[e-.021,t-.003,n]),S=v.map(([,e,t])=>[0,e-.006,t]);H_(e,a,h,[x,v,y,b]),H_(e,n,h,[S,x]),H_(e,i,h,[x,b.map(([e,t,n])=>[e-.027,t+.021,n]),b]);let C=[S[0],x[0],v[0],y[0],b[0]];H_(e,n,h,[C,C.map(([e,t,n])=>[e*.895,t+.029,n+.004]),[[0,.287,.308],[.074,.292,.308],[.105,.297,.304],[.113,.318,.297],[.124,.341,.284]]]),H_(e,i,h,[b,b.map(([e,t,n])=>[e-.06,t+.044,n]),m]);let w=[[[.169,.203,-.182],[.173,.208,-.233],[.171,.227,-.302],[.15,.253,-.368]],[[.179,.212,-.191],[.187,.224,-.247],[.184,.235,-.311],[.156,.26,-.371]],[[.192,.308,-.231],[.207,.306,-.279],[.204,.31,-.348],[.173,.32,-.365]],[[.212,.361,-.169],[.227,.355,-.24],[.221,.349,-.326],[.196,.363,-.344]],[[.215,.377,-.159],[.224,.36,-.237],[.222,.351,-.319],[.211,.372,-.336]]];H_(e,a,h,w),H_(e,i,h,[w[0],w[0].map(([e,t,n])=>[e-.039,t+.022,n+.009])]),H_(e,i,h,[w.map(e=>e[0]),w.map(([[e,t,n]])=>[e-.042,t,n+.013])]),Y(e,t.red,g(w[4]),.0031),Y(e,t.black,g([[.163,.187,-.109],[.158,.209,-.221],[.158,.226,-.269],[.139,.259,-.355]]),.012),Y(e,t.ti,g([[.117,.218,-.143],[.15,.246,-.15],[.17,.29,-.186],[.167,.317,-.214]]),.009),Y(e,t.steel,g([[.112,.336,-.103],[.156,.298,-.161],[.169,.293,-.21],[.144,.302,-.236]]),.012);for(let[n,r,i]of[[f(.459,.018),.459,.018],[f(.657,-.428),.657,-.428],[.148,.157,-.087],[.163,.194,-.29],[.147,.161,.072]])J(e,t.gun,[h*(n-.004),r,i],[h*(n+.003),r,i],.007),J(e,t.chrome,[h*(n+.003),r,i],[h*(n+.004),r,i],.005,.005,8),J(e,t.gun,[h*(n+.004),r,i],[h*(n+.005),r,i],.002,.002,6)}let h=Pm(e,q(t.number===27?5242889:t.kit.dark,.141,.271,{specularIntensity:.281,clearcoat:.504,clearcoatRoughness:.051}),[[0,.788,.157,.05,.048],[0,.812,.104,.135,.093],[0,.839,.021,.175,.139],[0,.821,-.084,.189,.142],[0,.811,-.203,.187,.145],[0,.817,-.262,.171,.138],[0,.812,-.348,.142,.121],[0,.82,-.413,.111,.068],[0,.796,-.425,.083,.032]],.897,`z`,128,11),g=h.geometry.attributes.position;for(let e=0;e<g.count;e++){let t=g.getX(e),n=g.getY(e),r=g.getZ(e),i=Math.exp(-(((r+.063)/.122)**2+((n-.79)/.092)**2)),a=Math.exp(-(((r+.174)/.137)**2+((Math.abs(t)-.104)/.043)**2)),o=Math.exp(-(((r+.146)/.147)**2+((n-.863)/.083)**2)),s=Math.exp(-(((r+.076)/.165)**2+((Math.abs(t)-.114)/.088)**2));g.setX(e,t*(1-.138*i)*(1-.121*o));let c=.063*s*U(.018,.069,Math.abs(t))*U(.784,.912,n);g.setY(e,n+.149*Math.max(0,n-.839)*a-c)}h.geometry.computeVertexNormals(),Nm(e,t.gun,[0,.956,-.204],.049,.007,`y`),J(e,t.steel,[0,.951,-.204],[0,.959,-.204],.046),W_(e,t,n);let _=hm(e,[0,-.062,0]);G_(_,t,n,i),zm(_)}var q_,J_,Y_;function X_(){let t=Ed(7924),n=Pp(2048,1024,(e,n,r)=>{let i=e.createLinearGradient(0,0,0,r);for(let[e,t]of[[0,`#18181b`],[.16,`#19191a`],[.232,`#26262a`],[.282,`#313134`],[.326,`#39393b`],[.378,`#3f3f40`],[.412,`#414143`],[.448,`#464544`],[.516,`#484746`],[.566,`#41413f`],[.603,`#424143`],[.657,`#414042`],[.719,`#323233`],[.776,`#212124`],[.854,`#151518`],[1,`#101011`]])i.addColorStop(e,t);e.fillStyle=i,e.fillRect(0,0,n,r);for(let i=0;i<9481;i++){let i=t()*n,a=t()*r,o=48+t()*123;e.strokeStyle=t()<.357?`#cec7bd07`:`#08070610`,e.lineWidth=1.34+t()**3*9;let s=(t()-.5)*(8+Math.abs(a-r*.5)*.072);e.beginPath();for(let t=i;t+o>0;t-=n)e.moveTo(t,a),e.quadraticCurveTo(t+.45*o,a-.63*s,t+o,a+s);e.stroke()}});n.wrapS=e;let r=Pp(1024,512,(e,n,r)=>{let i=e.createLinearGradient(0,0,0,r);for(let[e,t]of[[0,`#eeeeee`],[.177,`#dfdfdf`],[.299,`#b2b2b2`],[.366,`#9d9d9d`],[.436,`#9f9f9f`],[.491,`#a4a4a4`],[.53,`#a5a5a5`],[.603,`#9c9c9c`],[.699,`#b5b5b5`],[.747,`#d5d5d5`],[.81,`#dcdcdc`],[1,`#f1f1f1`]])i.addColorStop(e,t);e.fillStyle=i,e.fillRect(0,0,n,r);for(let i=0;i<1647;i++){let a=r*(.5+(i%2?1:-1)*(.098+.14*t())),o=t()*n,s=21+t()*107,c=.48+t()*2.3;e.fillStyle=t()>.34?`#e8decb36`:`#483e361f`;for(let t=o;t+s>0;t-=n)e.fillRect(t,a,s,c)}});return r.wrapS=e,r.colorSpace=``,{map:n,wear:r}}function Z_(e){let{map:t,wear:n}=q_??=X_(),r=q(0x98999c,.883,.007,{map:t,roughnessMap:n,specularIntensity:.682,shadowSide:1}),i=r.onBeforeCompile;return r.onBeforeCompile=t=>{i(t),t.uniforms.roadPlane=e,t.vertexShader=`uniform vec4 roadPlane;
`+t.vertexShader.replace(`visibility=skyAccess;`,`
      float height=dot(roadPlane,modelMatrix*vec4(transformed,1.));
      visibility=skyAccess*mix(.027,1.,smoothstep(.0,.148,height));
    `)},r}var Q_=new Sa([[.213,-.77],[.233,-.89],[.243,-1],[.268,-.932],[.29,-.742],[.307,-.48],[.3156,-.224],[.318,0],[.3156,.224],[.307,.48],[.29,.742],[.268,.932],[.243,1],[.233,.89],[.213,.77]].map(([e,t])=>new B(e,t))).getPoints(48),$_=new Sa([[.213,-.77],[.231,-.911],[.25,-.991],[.272,-.94],[.299,-.779],[.321,-.518],[.3327,-.235],[.336,0],[.3327,.235],[.321,.518],[.299,.779],[.272,.94],[.25,.991],[.231,.911],[.213,.77]].map(([e,t])=>new B(e,t))).getPoints(48);function e1(e,t,n,r){let i=t*Math.tan(e),a=0;for(let{x:o,y:s}of n)o+s*i>a&&(a=o+s*i,r.x=s*t/Math.cos(e));return a}function t1(e,t,n,r,i,a,o){let s=q(2040359,.267,.641,{transparent:!0,side:2,depthWrite:!1});s.forceSinglePass=!0,s.customProgramCacheKey=()=>`spokes-`+a,s.onBeforeCompile=e=>{e.uniforms.sweep=t,e.vertexShader=`varying vec2 pair;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      pair=uv;`),e.fragmentShader=`
      varying vec2 pair;
      uniform float sweep;
      float coverage(float a,float w){
        return floor(a)*w+min(fract(a),w);
      }
      `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float center=pair.x*${a.toFixed(1)};
        float arc=max(.002,sweep*${(a/G).toFixed(4)});
        float w=mix(.686,.167,pow(clamp(pair.y,0.,1.),.62));
        diffuseColor.a=clamp((coverage(center+.5*(w+arc),w)-coverage(center+.5*(w-arc),w))/arc,0.,1.);
        #include <opaque_fragment>
      `)};let c=Am(e,Rp(96,4,(e,t,a)=>{let s=t*G+o*a,c=r+(i-r)*a;e.vertex([a*n,c*Math.sin(s),c*Math.cos(s)],[1,1,1],t,a)}),s);return c.renderOrder=-1,c}function n1(e){let t=Ed(457);return Pp(1024,1024,n=>{n.translate(512,512);let r=(e,t,r,i)=>{n.beginPath(),n.arc(e,t,r,0,G),n.fillStyle=i,n.fill()},i=(e,t,r)=>{n.beginPath(),n.arc(0,0,e,0,G),n.lineWidth=t,n.strokeStyle=r,n.stroke()};i(449,126,`#797873`);for(let e=389;e<512;e++){let n=124+t()*88;i(e,1.64,`rgb(${n+7},${n+4},${n})`)}for(let e=0;e<4;e++)for(let t=0;t<22;t++){let i=t*G/22+e*.051,a=411+24*e,o=Math.cos(i)*a,s=Math.sin(i)*a;r(o,s,12.3,`#342e29`),n.globalCompositeOperation=`destination-out`,r(o,s,10.1,`#fff`),n.globalCompositeOperation=`source-over`}i(508,5,`#baa993`),i(392,9,`#4c453c`);let a=e?6:7;for(let t=0;t<a;t++){n.save(),n.rotate(G*t/a);let i=new Path2D(e?`M143 -53 L286 -71 Q331 -73 352 -101 L394 -124 L394 96 Q362 46 324 42 L141 75Z`:`M128 -56 Q207 -36 278 -49 Q329 -61 353 -76 L387 -79 L388 27 L344 15 Q298 -3 243 -1 L122 42 Z`);n.lineWidth=6,n.strokeStyle=`#878378`,n.stroke(i),n.fillStyle=e?`#a69273`:`#39322a`,n.fill(i),n.lineWidth=5,n.strokeStyle=`#958163`,n.stroke(new Path2D(`M177 -28 L270 -32 L318 -47`)),r(378,-23,33,`#211f1e`),r(378,-23,29,`#b3aea2`),r(378,-23,24,`#7f7566`),r(378,-23,19,`#dfdbd3`),r(378,-23,14,`#31291c`),r(378,-23,10,`#161719`),n.restore()}if(i(150,72,`#403f3c`),i(180,6,`#8d857c`),e){i(224,83,`#79644e`),i(262,9,`#cba578`);for(let e=0;e<6;e++)n.rotate(G/6),r(229,0,34,`#292421`),r(229,0,23,`#cabb9c`),r(229,0,13,`#473833`)}for(let e=0;e<6;e++)n.rotate(G/6),r(161,0,21,`#252328`),r(161,0,15,`#aa9267`),r(161,0,8,`#171616`)})}function r1(e,t){let n=q(0xc9c7c2,.28,.848,{anisotropy:.386,specularIntensity:1,map:t?Y_??=n1(!0):J_??=n1(!1),side:2});n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0,n.customProgramCacheKey=()=>`disc`;let r=n.onBeforeCompile;return n.onBeforeCompile=t=>{r(t),t.vertexShader=t.vertexShader.replace(`visibility=skyAccess;`,`visibility=.693;`),t.uniforms.sweep=e,t.fragmentShader=`uniform float sweep;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
        vec4 sum=vec4(0.);
        vec2 rel=vMapUv-.5;
        float delta=sweep/21.;
        float theta=-10.*delta;
        mat2 spin=mat2(cos(delta),sin(delta),-sin(delta),cos(delta));
        vec2 loc=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*rel;
        vec2 dx=dFdx(rel),dy=dFdy(rel);
        for (int i=0;i<21;i++){
          vec4 pigment=textureGrad(map,.5+loc,dx,dy);
          sum+=vec4(pigment.rgb*pigment.a,pigment.a);
          loc=spin*loc;
        }
        diffuseColor.rgb*=sum.rgb/max(.01,sum.a);
        diffuseColor.a*=sum.a/21.;
        float radial=length(rel)*2.;
        float band=smoothstep(.74,.79,radial);
        diffuseColor.rgb*=mix(vec3(.785,.781,.775),vec3(.889,.883,.872),band);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor+=.146*(1.-band)+band*.022*cos(radial*267.);
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        // Concentric grooves scatter the light across the wear track.
        // Keep the brush direction radial as the rotor turns.
        vec3 across=normalize(tbn[0]*rel.x+tbn[1]*rel.y);
        float ridge=sin(radial*104.)*.027+.041*cos(radial*29.)+.018*sin(radial*74.);
        normal=normalize(normal+band*ridge*across);
        vec3 along=normalize(cross(normal,across));
        tbn=mat3(cross(along,normal),along,normal);
      `)},n}var i1=.37;function a1(e,t,n,r){let i=hm(t,[r*.103,.318,-.706]),a=hm(e,[r*.103,.318,-.706]);i.rotation.x=a.rotation.x=i1;let o=(e,t,n,r,i=n)=>J(a,e,[0,t,0],[0,t+r,0],n,i,32),s=q(0xfab32e,.147,.669);J(i,q(0xe3ae55,.096,.813),[0,.015,0],[0,.306,0],.023,.023,48),o(s,.155,.0252,.093),o(n.gold,.224,.028,.39,.025);for(let[e,t,r,i]of[[.21,.029,.018,n.black],[.227,.03,.009,s],[.237,.031,.002,n.gold],[.244,.029,.03,n.gold],[.277,.029,.003,n.ti],[.401,.032,.047,n.gun],[.496,.038,.03,n.black],[.605,.036,.025,n.steel]])o(i,e,t,r);o(n.gun,.614,.025,.014),o(n.steel,.628,.027,.013),o(n.alloy,.641,.025,.002,.023),o(s,.643,.021,.004),o(n.chrome,.647,.016,.003,.014),o(s,.65,.011,.005),o(n.gun,.655,.007,.002);for(let[e,t,r]of[[.213,.029,n.gun],[.204,.0243,n.ti],[.228,.0287,n.chrome],[.241,.029,n.steel],[.633,.027,n.chrome],[.647,.018,n.steel]])Nm(a,r,[0,e,0],t,.001,`y`);let c=(e,t,n,i,a,o,s=.004,c=6)=>J(e,o,[r*(t-s),n,i],[r*t,n,i],a,a,c);J(i,n.alloy,[0,-.01,0],[0,.063,0],.034,.029,32),J(i,n.ti,[0,.063,0],[0,.072,0],.026,.026,32),c(i,.039,0,0,.035,n.alloy,.075,32),c(i,.043,0,0,.026,n.steel,.006,32),c(i,.047,0,0,.021,n.ti,.005,12),c(i,.049,0,0,.015,n.gun,.003,24),Nm(i,n.chrome,[r*.049,0,0],.014,.0015);for(let e of[.034,.053])J(i,n.steel,[r*.013,e,-.036],[r*.013,e,.006],.0075),J(i,n.chrome,[r*.013,e,-.039],[r*.013,e,-.033],.006,.006,6);let l=hm(t,[r*.081,.341,-.566]);l.rotation.x=-.163;for(let e of[-1,1]){let t=e*.052;jm(l,n.ti,[r*.01,t,-.007],[.035,.019,.047],.005),c(l,.032,t,-.013,.01,n.alloy,.011,12),c(l,.035,t,-.013,.006,n.gun),J(l,n.chrome,[r*.018,t,.013],[r*.018,t,.032],.006,.008,6);let i=e*.021;c(l,.033,i,.001,.023,n.ti,.067,28),c(l,.036,i,.001,.018,n.gun,.004,26),c(l,.038,i,.001,.014,n.ti,.003,22),c(l,.04,i,.001,.007,n.alloy,.003,6);for(let t of[-1,1])c(l,.038,i+.013*e,t*.015,.0035,n.chrome,.006,8)}jm(l,n.alloy,[0,0,.018],[.054,.104,.02],.009),jm(l,n.ti,[r*.028,0,.018],[.018,.093,.018],.004),J(l,n.gold,[r*.014,.046,.022],[r*.014,.057,.029],.007,.006,6);let u=q(9538434,.134,.926),d=new Ea;d.moveTo(-.014,-.019),d.lineTo(.014,.057),d.bezierCurveTo(.05,.051,.084,.063,.119,.083),d.lineTo(.126,.069),d.lineTo(.121,-.025),d.lineTo(.111,-.036),d.bezierCurveTo(.072,-.026,.039,-.013,-.014,-.019);let f=new Ta;f.moveTo(.034,.021),f.quadraticCurveTo(.034,.011,.046,.009),f.lineTo(.09,-.011),f.quadraticCurveTo(.108,-.018,.109,-.005),f.lineTo(.108,.049),f.quadraticCurveTo(.108,.065,.095,.06),f.lineTo(.043,.043),f.quadraticCurveTo(.032,.039,.034,.021),d.holes.push(f);let p=new uo(d,{depth:.016,bevelThickness:.0039,bevelSize:.0031,bevelSegments:5});p.translate(0,0,-.008).rotateY(-Math.PI/2),Am(t,p,u,[r*.116,.318,-.706]),jm(l,q(0xb7a585,.287,.792),[r*.047,.001,.002],[.023,.115,.046],.009),jm(l,n.ti,[r*.059,.001,.003],[.004,.069,.029],.002);for(let e=0;e<6;e++){let t=.0091*e-.0228;J(l,n.red,[r*.062,t,-.004],[r*.062,t,.009],.0029,.0027,8),e!==4&&c(l,.065,t,-.002,.0028,n.alloy,.002,12)}for(let e of[-1,1])c(l,.061,e*.042,.004,.0076,n.steel,.007,20),c(l,.064,e*.042,.004,.0054,n.alloy,.005,6),c(l,.0644,e*.042,.004,.0027,n.gun,8e-4,6);for(let e of[-1,1]){let i=[r*.129,.338+.022*e,-.682],a=[r*.129,.341+e*.054,-.58],o=[r*.129,.335+e*.033,-.647];J(t,n.ti,i,o,.0047,.003,9),J(t,n.ti,o,a,.003,.0043,9),J(t,n.steel,a,[r*.135,a[1],a[2]],.009,.008,16),J(t,n.alloy,[r*.135,a[1],a[2]],[r*.138,a[1],a[2]],.0067,.0067,6),J(t,n.ti,[r*.106,.335+e*.05,-.641],[r*.125,.335+e*.05,-.641],.007,.008,6),Nm(t,n.alloy,[r*.116,.341+e*.052,-.58],.01,.0018),jm(l,n.steel,[e*.018,0,-.021],[.007,.087,.036],.002),J(l,n.alloy,[-.035,e*.02,-.019],[.036,e*.02,-.019],.004),c(l,.036,e*.021,-.019,.005,n.gold,.006),J(l,n.steel,[r*.012,.046,e*.014],[r*.013,.07,e*.014],.0054,.0054,6),J(l,n.black,[r*.013,.064,e*.014],[r*.013,.073,e*.014],.0049)}zm(a),zm(i),zm(l)}function o1(e,t,n,r,i,a){let o=hm(e,[0,.318,r]),s=i?.105:.063,c=r1(a,i),l=new ho((i?$_:Q_).map(e=>new B(e.x,e.y*s)),320);l.userData.spinProfile=49,Am(o,l,n).rotation.z=-Math.PI*.5;let u=q(1645599,.31,.418,{side:2}),d=i?.0762:.04445,f=[[.224,-d-.006],[.215,-d],[.214,-d+.019],[.201,-d*.49],[.2,d*.49],[.214,d-.019],[.215,d],[.224,d+.006]];Am(o,new ho(f.map(e=>new B(...e)),144),u).rotation.z=Math.PI*.5;let p=q(t.number===27?0xc7a226:t.kit.paint,.389,.477);for(let e of[-1,1]){let n=(d+.005)*e;Nm(o,t.black,[n,0,0],.218,.0082),Nm(o,p,[n+e*.0082,0,0],.215,i?.00157:.00173);let r=e*(s+.014),l=i?.107:.158;if(!i||e>0){let n=Am(o,new _o(l*.19,l,144,6),c,[r,0,0]);n.rotation.y=e*Math.PI/2,J(o,t.ti,[r,0,0],[r-e*.005,0,0],l,l,112,!0),J(o,t.steel,[r,0,0],[r-e*.005,0,0],l*.77,l*.77,112,!0),Nm(o,t.alloy,[r,0,0],l-.0015,.0014),Nm(o,t.steel,[r,0,0],l*.77,.0017)}t1(o,a,e*s*.68,.043,.217,t.number===8?5:t.number===64?7:6,t.number===8?.31:.196),Nm(o,t.gun,[e*d,0,0],.211,.0044),J(o,t.gun,[r-e*.015,0,0],[r,0,0],.048,.052,24),Nm(o,t.steel,[r,0,0],.047,.004),i&&(J(o,t.ti,[r-e*.028,0,0],[r-e*.002,0,0],.047,.058,64),Nm(o,t.alloy,[r,0,0],.056,.0021)),Nm(o,t.alloy,[r+e*.007,0,0],.031,.006)}return J(o,t.gun,[-s-.026,0,0],[s+.026,0,0],.055),i||zm(o),o}function s1(e,t){let n=hm(e),r={value:new Zt},i=new V,a=Z_(r),o={value:0},s={value:0},c=o1(e,t,a,.706,!0,s),l=o1(e,t,a,-.706,!1,o),u=hm(e),d=hm(n),f=t.black,p=q(1907486,.282,.638,{normalMap:t.hide.normalMap,normalScale:new B(.158,.132)}),m=q(1118484,.332,.129,{normalMap:t.hide.normalMap,normalScale:new B(.19,.185)}),h=q(1447447,.33,.3,{normalMap:t.suede.normalMap,side:2});for(let e of[-1,1]){let r=t=>e*t;J(u,t.steel,[r(.137),.313,.71],[r(.123),.483,.084],.037,.058,7),jm(u,t.steel,[r(.148),.326,.67],[.037,.065,.169],.009).rotation.x=.195,J(u,t.ti,[r(.158),.318,.713],[r(.167),.318,.713],.034,.031,24),Nm(u,t.alloy,[r(.168),.318,.713],.028,.0026);for(let e of[-1,1])J(u,t.chrome,[r(.15),.319+e*.02,.737],[r(.15),.319+e*.02,.765],.004,.004,6),J(u,t.ti,[r(.166),.328+e*.021,.634],[r(.17),.328+e*.021,.634],.005,.005,6);J(u,t.black,[r(.126),.31,.65],[r(.112),.328,.102],.021,.038,6),J(u,t.alloy,[r(.124),.317,.706],[r(.175),.317,.706],.027,.022,6),J(u,f,[r(.174),.317,.706],[r(.177),.317,.706],.013),J(n,t.steel,[r(.123),.415,.095],[r(.18),.78,-.34],.053,.081,7),J(n,t.steel,[r(.118),.59,.108],[r(.09),.89,.54],.023),J(n,t.ti,[r(.13),.465,.079],[r(.195),.376,.31],.02),a1(n,d,t,e);let i=hm(n,[e*.309,.814,-.388]);i.rotation.set(0,-e*.281,-e*.398,`ZYX`);let a=(t,n,r,a,o=a,s=24)=>J(i,t,[e*n,0,0],[e*r,0,0],a,o,s);a(t.alloy,-.227,.071,.012),a(t.black,-.063,.062,.016),a(t.gun,-.085,-.056,.024),a(t.gold,.055,.063,.018),a(t.steel,.063,.086,.019,.016),a(t.gold,.086,.09,.013,.011,16),a(t.black,.09,.091,.006,.005,6);for(let e=0;e<6;e++)a(f,.063+.003*e,.065+.003*e,.019);jm(i,t.gun,[-e*.08,.004,0],[.036,.054,.063],.009),jm(i,e>0?t.red:t.ti,[-e*.081,.03,-.002],[.021,.012,.03],.004);let o=[-e*.118,.016,-.044];J(i,t.steel,[-e*.135,0,-.003],o,.021,.019),J(i,t.ti,o,[-e*.069,.015,-.047],.019,.015),J(i,t.gold,[-e*.12,.032,-.044],[-e*.12,.039,-.044],.009,.008,6),J(i,t.steel,[-e*.101,.01,0],[-e*.101,.058,-.025],.006);let s=(t,n,r,a)=>J(i,t,[-e*.101,n,-.025],[-e*.101,n+r,-.025],a);s(t.gun,.054,.009,.019),s(t.ti,.063,.024,.018),s(t.gold,.064,.003,.0184),s(t.black,.087,.008,.021),s(t.steel,.095,.003,.017),Y(i,t.gun,[[-e*.104,.063,-.025],[-e*.129,.053,-.053],[-e*.125,.033,-.055]],.004),Y(n,f,[[r(.074),.812,-.438],[r(.14),.85,-.57],[r(.201),.862,-.526],[r(.214),.854,-.44]],.005),Y(n,t.black,[[r(.215),.87,-.414],[r(.119),.806,-.491],[r(.134),.842,-.603],[r(.062),.925,-.574]],.0063),zm(i)}for(let e of[1,-1])J(u,t.steel,[-.14,.317+.03*e,.715],[-.14,.392+.056*e,.423],.019,.025,8),J(u,t.steel,[-.14,.392+.056*e,.423],[-.123,.468+.014*e,.086],.026,.039,8),Y(u,t.rubber,[[-.137,.35+e*.047,.713],[-.153,.371+e*.052,.531],[-.16,.452+e*.064,.349]],.0077);Nm(c,p,[-.132,0,0],.11,.012),t1(c,s,.003,.043,.112,6,.106).position.x=-.131;for(let e of[.197,.436])J(u,t.ti,[-.133,e,.704],[-.132,e+.024,.09],.012);Nm(c,f,[-.137,0,0],.097,.008),Nm(c,t.gun,[-.139,0,0],.12,.008),Nm(c,t.gold,[-.146,0,0],.119,.003);for(let e=0;e<21;e++){let n=G*e/21,r=Math.sin(n)*.118,i=Math.cos(n)*.118;J(c,t.alloy,[-.143,r,i],[-.151,r,i],.006,.006,6);for(let n of[-1,1]){let r=.317+n*.119+e*.0011,i=.7-e*.029;J(u,t.steel,[-.122,r,i],[-.15,r,i],.009)}}zm(c),jm(u,t.steel,[.119,.376,.594],[.056,.104,.122],.023).rotation.x=-.21,Y(u,f,[[.147,.38,.589],[.148,.426,.52],[.143,.432,.392],[.155,.511,.148]],.005),J(n,f,[-.195,.444,-.032],[.195,.444,-.032],.188),J(n,t.gun,[-.215,.426,.012],[.215,.426,.012],.108);for(let e of[-1,1])for(let r=0;r<10;r++){let i=G*r/10,a=.426+.096*Math.sin(i),o=.012+.096*Math.cos(i);J(n,t.alloy,[e*.215,a,o],[e*.22,a,o],.005,.005,6)}K_(n,t,h);let g=q(1053466,.173,.37,{side:2,clearcoat:.823,clearcoatRoughness:.08}),_=(e,t)=>{let n=2*e-1,r=(t-.5)*2.348+.149+.126*n*n*(.5-t),i=.353-.018*n*n-.019*n**8;return[n*(.083+.013*Math.sin(Math.PI*t)),.318+i*Math.cos(r),-.706-i*Math.sin(r)]};Am(d,Rp(40,58,(e,t,n)=>e.vertex(_(t,n),[1,1,1],t,n)),g);for(let e of[-1,1]){Y(d,h,Array.from({length:59},(t,n)=>_((e+1)/2,n/58)),.0021,8),Am(d,Rp(18,10,(t,n,r)=>{let i=_((e+1)/2,.19+n*.274),a=.469+.034*n+.086*(2*n-1)**2,o=-.65-.144*(n-.5);t.vertex([i[0]*(1-r)+e*.127*r,i[1]*(1-r)+a*r,i[2]*(1-r)+o*r],[1,1,1],n,r)}),g);for(let[n,r]of[[.509,-.632],[.53,-.684]])J(d,t.steel,[e*.066,n,r],[e*.126,n,r],.011,.009,24),J(d,t.alloy,[e*.125,n,r],[e*.129,n,r],.006,.005,12),J(d,t.gun,[e*.128,n,r],[e*.13,n,r],.0025,.0025,6)}for(let e of[-1,1]){J(n,t.steel,[e*.119,.398,.225],[e*.143,.704,.161],.028,.048,8),J(n,t.gun,[e*.084,.423,.163],[e*.089,.701,.248],.045,.058,8),Y(n,t.rubber,[[e*.106,.47,.267],[e*.132,.56,.311],[e*.128,.698,.266],[e*.15,.673,.087]],.012),J(n,t.alloy,[e*.101,.426,.221],[e*.16,.426,.221],.017,.016,6);for(let n=0;n<7;n++){let r=.132+n*.081;J(u,t.ti,[e*.142,.489-n*.024,r],[e*.165,.489-n*.024,r],.009,.009,6)}J(u,f,[e*.126,.296,.747],[e*.15,.296,.747],.013),J(u,t.gold,[e*.151,.296,.747],[e*.159,.296,.747],.008,.008,6),Y(d,f,[[e*.095,.391,-.549],[e*.122,.483,-.535],[e*.142,.555,-.561],[e*.122,.715,-.538],[e*.109,.901,-.488]],.0055),Y(d,t.steel,[[e*.093,.388,-.545],[e*.118,.422,-.532],[e*.12,.476,-.523],[e*.14,.582,-.559],[e*.129,.711,-.543]],.0033),J(d,t.gold,[e*.095,.391,-.549],[e*.106,.41,-.544],.0061,.0063,6),J(d,t.gun,[e*.091,.543,-.611],[e*.119,.543,-.611],.031,.029,9),J(d,t.alloy,[e*.115,.543,-.611],[e*.124,.543,-.611],.007,.0065,8),Y(n,t.chrome,[[e*.106,.867,-.45],[e*.126,.949,-.51],[e*.187,.91,-.54]],.005),Nm(n,t.gun,[e*.136,.434,.087],.09,.012);let r=hm(n,[e*.193,.4,.288]),i=(t,n,i,a)=>J(r,a,[e*.013,t,n],[e*.027,t,n],i,i,8);J(r,t.ti,[0,0,0],[e*.094,0,0],.017,.014,14);for(let n=0;n<11;n++)Nm(r,t.alloy,[e*(.047+.004*n),0,0],.014,.0012);J(r,t.steel,[e*.091,0,0],[e*.097,0,0],.014,.013,14),J(r,t.alloy,[e*.097,0,0],[e*.098,0,0],.009),J(r,t.black,[e*.098,0,0],[e*.0985,0,0],.0058,.0058,6);for(let e of[[0,.173,-.044],[0,.094,-.102]])J(r,t.ti,[0,0,0],e,.017,.022,8),i(e[1],e[2],.011,t.alloy),i(e[1],e[2],.005,t.gun);J(r,t.steel,[0,.173,-.044],[0,.018,.11],.014,.022,6),J(r,t.steel,[0,.023,.101],[0,.003,-.022],.017,.016,8),J(r,t.alloy,[e*.02,-.011,0],[e*.02,-.028,-.156],.011,.006,8),J(r,t.gun,[e*.016,-.028,-.156],[e*.052,-.028,-.156],.01,.009,12),J(r,t.gold,[e*.008,0,0],[e*.035,0,0],.009,.01,6);for(let e=0;e<3;e++)i(.042-e*.019,.086-e*.004,.006,t.gold);let a=([t,n])=>[e*(.012+.046*t),t,n],o=[[.037,-.046],[.082,.019],[.096,.124],[.081,.168]],s=[[-.007,-.045],[.005,.022],[.034,.109],[.061,.165]],c=e=>new aa(e.map(e=>new V(...a(e)))),l=c(s),g=c(o);Am(r,Rp(42,9,(e,t,n)=>{e.vertex(l.getPoint(t).lerp(g.getPoint(t),n).toArray(),[1,1,1],t,n)}),h),Y(r,t.ti,s.map(a),.003),Y(r,t.steel,o.map(a),.004),zm(r);let _=(t,r,i)=>{let a=new ho(r.map(([e,t])=>new B(e,t)),84),o=Am(n,a,i,[0,...t]);o.rotation.z=-e*Math.PI/2},v=(t,r,i,a,o,s,c=s,l=24)=>J(n,t,[e*a,r,i],[e*(a+o),r,i],s,c,l),y=(e,n,r)=>{v(p,e,n,r-.011,.013,.011,.01,16),v(t.steel,e,n,r+.002,.001,.0087),v(t.ti,e,n,r+.003,.004,.0067,.0061,6),v(f,e,n,r+.007,5e-4,.0031,.003,6)};_([.398,.046],[[.121,.173],[.124,.19],[.119,.204],[.117,.207],[.103,.21],[.098,.216],[.095,.226],[.09,.23],[.078,.233],[.07,.234],[.041,.237],[.029,.241],[.009,.242],[.001,.242]],p),Nm(n,t.steel,[e*.226,.398,.046],.094,.0019),Nm(n,t.gun,[e*.23,.398,.046],.088,.0025);for(let t=0;t<11;t++){let r=G*(t+.14)/11,i=Math.sin(r),a=Math.cos(r),o=(t,n)=>[e*n,.398+t*i,.046+t*a];J(n,p,o(.12,.188),o(.105,.219),.014,.012,9),J(n,p,o(.099,.219),o(.057,.231),.0067,.0036,7),y(.398+.11*i,.046+.11*a,.218)}_([.398,.046],[[.066,.229],[.064,.234],[.058,.239],[.053,.2395],[.043,.24],[.039,.244],[.025,.245],[.005,.245]],m);for(let t=-2;t<=2;t++)jm(n,p,[e*.244,.4+t*.009,.044],[.005,.004,.054-.003*t*t],.002).rotation.x=.392;let b=hm(n,[e*.202,.486,.089]);b.rotation.z=-e*.89,J(b,p,[0,-.026,0],[0,.02,0],.021,.018),J(b,t.steel,[0,.02,0],[0,.024,0],.018),J(b,t.gold,[0,.024,0],[0,.031,0],.014,.013,12),jm(b,t.gun,[0,.031,0],[.017,.005,.005],.002),zm(b);let x=[[.221,.45,.139],[.251,.444,.142],[.26,.407,.135],[.267,.349,.091],[.236,.308,.007],[.222,.307,-.034],[.198,.328,-.08]];Y(n,t.rubber,x.map(([t,n,r])=>[t*e,n,r]),.0078,14);for(let r of[0,6]){let[i,a,o]=x[r],s=new V(e*i,a,o),c=x[r?5:1],l=t=>s.clone().lerp(new V(e*c[0],c[1],c[2]),t).toArray();v(p,a,o,i-.041,.04,.016,.013),v(t.steel,a,o,i-.004,.011,.014),v(t.gold,a,o,i+.007,.007,.009,.008,6),J(n,t.ti,l(.17),l(.67),.01,.0093,8);for(let e of[.24,.35,.48,.57])J(n,t.steel,l(e),l(e+.037),.0099,.01)}Y(n,t.black,[[e*.17,.464,.224],[e*.215,.43,.174],[e*.117,.27,.125],[e*.112,.242,-.109],[e*.118,.355,-.203]],.011),Y(n,t.steel,[[e*.16,.651,.137],[e*.159,.522,.059],[e*.217,.492,.103],[e*.216,.47,.103]],.007)}let v=hm(n,[0,.46,.211]);v.rotation.x=-.37;let y=.46+.271*Math.cos(.37),b=.211-.271*Math.sin(.37);J(v,t.gold,[0,0,0],[0,.271,0],.044);for(let e=0;e<9;e++)Nm(v,t.gold,[0,.022+e*.024,0],.054,.008,`y`);zm(v);let x=q(9007705,.216,.861),S=q(4799297,.228,.76),C=Pp(512,256,(e,t,n)=>{let r=Ed(6321),i=e.createLinearGradient(0,n,0,0);for(let[e,t]of[[0,`#534552`],[.019,`#786455`],[.077,`#9c7655`],[.148,`#a49381`],[.289,`#bbafa2`],[.514,`#cdc7bd`],[.628,`#ae9b87`],[.655,`#928278`],[.72,`#b6ad9d`],[.853,`#bdb4a3`],[1,`#a89e93`]])i.addColorStop(e,t);e.fillStyle=i,e.fillRect(0,0,t,n);for(let i=0;i<4700;i++)e.fillStyle=r()<.48?`#faf4dc2b`:`#32262428`,e.fillRect(t*r(),n*r(),7+63*r(),.68);for(let i=0;i<31;i++)e.fillStyle=`#401c121f`,e.beginPath(),e.ellipse(r()*t,r()*n,r()*4,r()*2,r()*6,0,G),e.fill()}),w=q(t.number===8?5392962:t.number===64?4540750:0xf2efeb,.265,.842,{map:C,anisotropy:.32,specularIntensity:.86});Y(n,x,[[.064,.221,-.294],[.105,.203,-.119],[.127,.219,-.028],[.143,.209,.058],[.17,.228,.181]],.032,24);for(let e of[-1,1])Y(n,S,[[.12,.234+e*.031,-.272],[.137,.224+e*.026,-.123],[.142,.205,.016]],.0189);let T=hm(n,[.212,.298,.33]);T.rotation.set(-.427,.274,0,`YXZ`),T.scale.set(.954,.954,1.032),t.number===8?(T.scale.set(.81,.78,.89),T.position.set(.21,.283,.314),T.rotation.x=-.37,Y(n,S,[[-.112,.225,-.141],[-.133,.192,.01],[-.17,.223,.184]],.031,24),J(n,h,[-.186,.322,.281],[-.181,.401,.284],.01)):t.number===64&&(T.position.set(.23,.32,.383),T.scale.set(.89,.82,1.46),T.rotation.x=-.46);let E=(e,t,n,r,i=r,a=!1)=>J(T,e,[0,0,t],[0,0,t+n],r,i,64,a);E(S,-.171,.022,.036,.042),E(x,-.168,.043,.039,.052);for(let[e,t,n,r]of[[-.128,.171,.052,.063],[.043,.056,.063,.071],[.099,.03,.071,.071],[.129,.01,.071,.069]]){let i=E(w,e,t,n,r,!0).geometry.attributes.uv;for(let n=0;n<i.count;n++)i.setY(n,(e+.128+t*i.getY(n))/.267)}E(q(0xcac8c2,.261,.79),.139,.013,.069,.063,!0);for(let[e,n]of[[-.164,.041],[-.149,.048],[-.124,.053],[.031,.063],[.049,.065],[.099,.072],[.129,.072]])E(e<-.12?x:t.steel,e,.0034,n,n,!0),Nm(T,e<-.12?S:t.ti,[0,0,e],n,.00165,`z`);E(q(65793,1,0),.072,.002,.066),E(q(8947338,.475,.482,{map:Pp(32,192,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);for(let[e,t]of[[0,`#d2c7bc`],[.12,`#77685d`],[.42,`#372f30`],[1,`#110f0f`]])r.addColorStop(e,t);e.fillStyle=r,e.fillRect(0,0,t,n)}),side:1}),.07,.081,.05,.054,!0),E(q(0xc6c3ba,.268,.747,{side:2}),.146,.007,.053,.061,!0),Nm(T,t.ti,[0,0,.152],.06,.0039,`z`);for(let e=0;e<9;e++){let n=e*G/9,r=Math.cos(n),i=Math.sin(n);for(let[e,n]of[[-.113,.053],[.04,.063],[.109,.071]])J(T,t.gold,[r*n,i*n,e],[r*(n+.0025),i*(n+.0025),e],.0028,.0024,6)}if(t.number!==27){let e=q(t.kit.paint,.32,.29);for(let t of[.059,.073])E(e,t,.007,.067,.068,!0)}E(q(6578009,.197,.841),-.042,.026,.059,.061,!0);for(let e of[-.042,-.016])Nm(T,t.alloy,[0,0,e],.059+(e+.042)*.082,.0013,`z`);J(n,h,[.183,.338,.287],[.182,.404,.285],.009,.011,8),J(n,t.alloy,[.164,.4,.288],[.2,.4,.288],.011,.011,12),jm(n,f,[0,.697,.245],[.24,.108,.151],.022),Am(u,Rp(16,18,(e,t,n)=>{let r=n*1.067+.433-.104*Math.cos((t-.5)*4),i=(t-.5)*.231,a=.369-i*i*3.987;e.vertex([i,.318+a*Math.cos(r),.706-a*Math.sin(r)],[1,1,1],t,n)}),h);let D=q(3420983,.233,.717,{normalMap:t.hide.normalMap,normalScale:new B(.071,.056)});for(let e of[-1,1]){let n=(t,n,r)=>[e*t,n,r],r=(e,t,r,i,a,o,s=o,c=32)=>J(u,e,n(t,i,a),n(r,i,a),o,s,c);Pm(u,D,[n(.134,.317,.761).concat(.023,.006),n(.139,.319,.748).concat(.025,.03),n(.141,.322,.696).concat(.024,.044),n(.139,.341,.647).concat(.022,.04),n(.14,.37,.591).concat(.021,.037),n(.14,.389,.572).concat(.02,.031)],.6,`z`,48,5),jm(u,t.steel,n(.164,.319,.7),[.006,.053,.084],.003),jm(u,t.alloy,n(.168,.32,.71),[.006,.041,.062],.003);for(let e=0;e<8;e++)jm(u,t.gun,n(.1711,.344,.725-e*.006),[6e-4,.002,.001],2e-4);r(t.alloy,.022,.168,.318,.706,.022),r(t.gun,.166,.176,.318,.706,.023),r(t.ti,.176,.179,.318,.706,.02),r(t.gold,.179,.191,.318,.706,.018,.017,6),r(t.steel,.191,.194,.318,.706,.0114),r(t.black,.194,.195,.318,.706,.008),Nm(u,t.chrome,n(.194,.318,.706),.0108,.001),J(u,t.ti,n(.155,.329,.723),n(.155,.329,.782),.0051),J(u,t.gold,n(.155,.329,.758),n(.155,.329,.769),.0082,.0087,6),r(t.alloy,.142,.177,.317,.609,.011),r(t.gun,.173,.179,.317,.609,.016),r(t.gun,.178,.191,.317,.609,.011,.015),r(t.gold,.19,.194,.317,.609,.006,.006,6)}jm(u,p,[0,.433,.288],[.269,.138,.114],.024).rotation.x=.217;for(let e of[-1,1]){Pm(u,D,[[e*.139,.36,.618,.019,.016],[e*.14,.391,.556,.026,.047],[e*.14,.426,.465,.028,.062],[e*.138,.471,.333,.031,.078],[e*.128,.475,.281,.035,.107],[e*.128,.45,.155,.037,.095],[e*.126,.429,.099,.035,.059]],.49,`z`,36,6);let n=t=>[e*.113,.318+.306*Math.cos(t),.706-.306*Math.sin(t)];Am(u,Rp(38,8,(t,n,r)=>{let i=n*1.069+.448,a=.306-r*(.014+n*.156);t.vertex([e*(.113+.014*r),.318+a*Math.cos(i),.706-a*Math.sin(i)],[1,1,1],n,r)}),h),Y(u,t.gun,Array.from({length:32},(e,t)=>n(t*1.069/31+.448)),.0043),Y(u,t.steel,[[e*.164,.419,.522],[e*.163,.477,.43],[e*.163,.516,.31],[e*.15,.521,.203]],.004);for(let r of[.74,1,1.24]){let[,i,a]=n(r);J(u,t.ti,[e*.112,i-.057,a],[e*.131,i-.057,a],.007,.007,6)}}if(zm(T),t.number===8){let e=T.clone();e.traverse(e=>{e.isMesh&&(e.geometry=e.geometry.clone())}),e.scale.x*=-1,e.position.x*=-1,e.rotation.y*=-1,n.add(e)}zm(u),zm(d),zm(n);let O=new V(0,0,1),k={rear:new V,front:new V,slider:new V,pipe:new V,can:new V};return t.number===8&&(k.leftPipe=new V,k.leftCan=new V),{frame:n,contacts:k,update(t){o.value=t.frontSpeed*ym/.318,s.value=t.rearSpeed*ym/.336,c.rotation.x=t.rearRoll/.336,l.rotation.x=t.frontRoll/.318;let a=t.lean+Math.atan(pf(t.s,t.x)-.008*t.x),f=e1(a,.105,$_,k.rear),p=e1(a,.063,Q_,k.front),m=.706*Math.sin(t.pitch-Math.atan(Bd(t.s,t.x)))+.5*(t.rearStep-t.frontStep),h=t.air-.5*(t.frontStep+t.rearStep);i.set(-Math.sin(a),Math.cos(a),-m/.706).applyQuaternion(e.quaternion),r.value.set(i.x,i.y,i.z,h-i.dot(e.position));let g=t.heave-Sf,_=.706*Math.sin(t.dive);c.position.y=f+Math.max(g-_,m-h),l.position.y=p+Math.max(g+_,-m-h),k.rear.y=h-m+c.position.y-f,k.front.y=h+m+l.position.y-p,n.position.y=(f+p)*.5-.318+t.heave,n.rotation.x=t.dive;let x=Math.cos(t.dive),S=Math.sin(t.dive),C=(l.position.y-n.position.y-.318*x-.706*S)/Math.cos(i1+t.dive);d.position.set(0,C*Math.cos(i1),C*Math.sin(i1)),l.position.z=k.front.z=.318*S-.706*x+C*Math.sin(i1+t.dive);let w=n.position.y+.45*x-.095*S,E=.45*S+.095*x,D=Math.asin((w-c.position.y)/Math.hypot(.132,.611))-Math.atan2(.132,.611);u.rotation.x=D,u.position.set(0,w-.45*Math.cos(D)+.095*Math.sin(D),E-.45*Math.sin(D)-.095*Math.cos(D));let A=D-t.dive,j=Math.cos(A),M=Math.sin(A),N=.45+.01*j-.116*M,P=.095+.01*M+.116*j;v.position.set(0,N,P),v.rotation.x=Math.atan2(b-P,y-N),v.scale.y=Math.hypot(y-N,b-P)/.271,c.position.z=k.rear.z=E+.611*Math.cos(D)-.132*Math.sin(D);let F=[k.pipe.set(.149,.213,.091),k.can.copy(T.position)];k.leftCan&&(k.leftCan.copy(T.position),k.leftCan.x*=-1,F.push(k.leftPipe.set(-.149,.213,.091),k.leftCan));for(let e of F)e.applyQuaternion(n.quaternion).add(n.position).applyAxisAngle(O,-a),e.y+=t.air}}}function c1(e,t,n,r,i){e.save(),e.translate(t,n),e.scale(r,i);for(let[t,n]of[[1,`#2b1014`],[.96,`#dbcaba`],[.88,`#171617`]])e.fillStyle=n,e.beginPath(),e.ellipse(0,0,t,t,0,0,G),e.fill();e.fillStyle=`#f4f0ec`,e.fill(new Path2D(`M-.68 .38 L.07 -.63 L.31 -.35 L.08 -.37 L-.14 .07 L.21 -.08 L.32 -.31 L.73 .38 L.42 .38 L.27 .12 L-.18 .24 L-.28 .38Z`)),e.restore()}function l1(e,{number:t,kit:n}){let r=Ed(2488),i=Pp(1024,1536,(i,a,o)=>{let s=t===27,c=t===8,l=s?`#a10b1a`:c?n.paint:n.dark,u=s?`#b90318`:c?`#ed4d07`:n.paint,d=s?`#d4d0c5`:n.accent,f=t===64?`#0a1727`:`#0d0e10`,p=(e,t,n=1)=>{let r=new Path2D(e);i.fillStyle=t,i.fill(r),i.lineWidth=13*n,i.strokeStyle=`#0d000732`,i.stroke(r),i.lineWidth=7*n,i.strokeStyle=`#0e0305a2`,i.stroke(r),i.lineWidth=3.65*n,i.strokeStyle=s?`#612229b4`:`#17212b95`,i.stroke(r),i.lineWidth=1.44*n,i.strokeStyle=s?`#f2ab96ab`:`#e6e2d9a6`,i.setLineDash([7,6]),i.stroke(r),i.setLineDash([])},m=(e,t,n,r,a,o)=>{for(let s=0;s<a;s++){let a=t+r*s;i.beginPath(),i.moveTo(e,a),i.bezierCurveTo(e+n*.25,a+o-26,e+n*.77,a-20,e+n,a+o);for(let[e,t]of[[r*.77,`#08050a84`],[r*.55,`#ac363736`],[2.3,`#ffdddc73`]])i.strokeStyle=t,i.lineWidth=e,i.stroke()}};if(i.fillStyle=l,i.fillRect(0,0,a,o),e===`arm`)p(`M-7 0H256Q301 249 232 511L298 899L201 1539H-7Z`,f),p(`M726 -10H1034V1547H728L683 960L769 712L734 466Z`,f),p(`M367 -10 Q252 278 310 476L429 694Q479 790 407 912L271 1536H185L277 853L235 346L292 -10Z`,u),p(`M204 26Q530 69 847 21L746 340Q568 196 292 376Z`,d),p(`M342 357Q451 247 591 259L728 309L677 442Q522 455 386 433Z`,l),m(244,226,158,10,15,15),s?c1(i,490,365,102,41):(p(c?`M220 361L760 273L746 385L264 462Z`:`M270 231L745 310L688 432L322 364Z`,c?f:n.paint,.73),i.textAlign=`center`,i.font=`italic 900 81px Arial`,i.fillStyle=c?d:f,i.fillText(t,510,381)),p(`M503 435Q524 497 503 576L479 697L440 822L444 1243L550 1234L594 889L579 734L601 577Q626 495 633 448Z`,d,.75),p(`M291 410L404 663L318 800L274 695Z`,`#321b20`,.55),p(`M563 931L628 803L714 922L656 1251L577 1228Z`,u,.72),p(`M606 719Q661 661 707 699L749 856L710 944Q637 1014 571 943L610 854Z`,s?`#610814`:l,.79),m(227,477,178,13,13,7),m(657,391,104,9,8,13),p(`M23 1204L617 1236L1010 1158V1540H23Z`,f);else if(e===`leg`)p(`M-8 -8H284L358 709L307 1302H-8Z`,f),p(`M742 -6H1032V1544H704L626 763L729 380Z`,f),p(`M238 56L622 1Q629 246 696 538L573 639L395 588Z`,u),p(`M245 84L414 109L420 477L377 544L315 398Z`,s?`#84101a`:l),p(`M410 286L434 268L456 482L430 512Z`,d,.68),p(`M626 2L861 69L778 540L666 498Z`,l),p(`M672 164L839 150L728 419L682 348Z`,d,.58),p(`M-6 -5H1034V262L857 283Q607 199 487 256L314 357L229 417L-6 342Z`,`#30191d`),p(`M334 324Q521 182 696 220L777 277Q593 218 442 313Z`,s?`#770710`:l,.75),m(279,68,397,11,15,-18),p(`M284 539Q540 457 748 561L729 707Q517 583 295 724Z`,s?`#88101b`:l),m(319,549,399,10,15,-1),p(`M341 699Q493 584 679 717L642 907Q529 944 423 867Z`,s?`#910516`:l),p(`M270 886L383 807Q552 955 709 798L795 849L740 1053H308Z`,u),p(`M-7 1012L293 929Q505 1028 711 943L1030 1009V1540H-7Z`,f),p(`M374 969L694 951L730 1152Q565 1210 474 1128L368 1073Z`,s?`#990714`:l),p(`M312 957Q413 957 512 963L488 1148L260 1132Z`,`#1b161a`,.59),p(`M-8 1135H1032V1545H-8Z`,`#101114`),p(`M205 1145Q476 1188 845 1143L821 1193Q540 1304 395 1247L225 1219Z`,`#bbb7b1`,.62),p(`M458 1177L651 1169L620 1214L407 1219Z`,`#171619`,.5),m(172,1259,347,17,8,12),p(`M556 1233L753 1198L736 1367L608 1433L500 1393L520 1318Z`,`#24252a`,.62),p(`M490 1307L595 1256L693 1252L635 1310L517 1342Z`,`#c0bbb2`,.59),p(`M535 1307L600 1271L641 1269L607 1294Z`,`#211e20`,.47);else{for(let e=0;e<2;e++)i.save(),e&&(i.translate(a,0),i.scale(-1,1)),p(`M-6 -8H398L296 536L339 1001L171 1422H-6Z`,f),p(`M102 2L316 64L307 568L261 837L183 436Z`,`#30282a`),p(`M184 299Q329 569 358 990L300 1178L233 820Z`,l),p(`M289 491L309 440L351 828L354 1049L318 910Z`,d,.57),p(`M129 1437L219 856L365 904L502 1112L517 1545H108Z`,d),p(`M145 1258L184 946Q256 826 322 915L305 1064Q219 1055 198 1279Z`,u),m(212,907,98,9,15,-14),p(`M40 560L230 524L264 883L175 919Z`,`#151518`),m(219,658,64,14,12,-29),i.restore();p(`M302 201Q489 145 706 198L706 414Q512 324 319 416Z`,s?`#760816`:l),m(346,241,325,16,8,7),p(`M350 406Q510 323 676 405L635 971Q506 1038 383 970Z`,s?`#ac091c`:l,.72),p(`M328 497Q313 801 399 958L393 994Q261 869 328 497Z`,f,.61),p(`M696 497Q711 801 625 958L631 994Q763 869 696 497Z`,f,.61),p(`M358 1393Q374 1083 510 941Q652 1081 688 1393Z`,l),p(`M282 838Q471 990 733 854L807 1356L687 1489Q516 1294 337 1498L214 1377Z`,d,.79),p(`M405 889Q515 924 618 886C572 974 561 1096 582 1449Q515 1417 437 1451C451 1125 448 994 405 889Z`,s?`#a6111c`:l,.58),p(`M229 712Q333 812 389 943L279 1168L209 1127Z`,s?`#870212`:l,.76),p(`M795 712Q691 812 635 943L745 1168L815 1127Z`,s?`#870212`:l,.76),m(271,855,94,12,17,36),m(660,891,94,12,17,-36),m(355,391,312,10,13,3),s?c1(i,512,733,84,71):(c?(p(`M315 784L692 572L717 681L303 901Z`,f),p(`M308 912L713 695L724 769L313 982Z`,d,.58),p(`M313 1067L705 852L701 945L322 1151Z`,n.paint,.61)):(p(`M299 1064L512 898L729 1064L680 802L512 634L348 803Z`,n.paint),p(`M355 1060L512 962L673 1060L663 1013L512 916L365 1013Z`,d,.65),p(`M232 845L326 746L418 935L279 1074Z`,n.paint),p(`M792 845L698 746L606 935L745 1074Z`,n.paint)),i.save(),i.translate(512,735),i.scale(.85,-1),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`italic 1000 199px Arial`,i.strokeStyle=f,i.lineWidth=18,i.lineJoin=`round`,i.strokeText(t,-4,0,226),i.fillStyle=d,i.fillText(t,-4,0,226),i.restore()),i.save(),i.translate(514,552),i.scale(1,-1),i.font=`900 italic 43px Arial`,i.fillStyle=`#f8f2e6`,i.textAlign=`center`,i.fillText(s?`APEX`:c?`FORGE`:`TIDE`,0,0),i.restore()}for(let e=0;e<128;e++)for(let t=0;t<86;t++)t>32&&t<55||(i.fillStyle=`#0f000457`,i.beginPath(),i.arc(t*12+e%2*6,e*12,2.2,0,G),i.fill());for(let e=0;e<64e3;e++)i.fillStyle=r()<.5?`#12080318`:`#f4e8c71a`,i.fillRect(r()*a,r()*o,1+r()*5,1+r()*2)});return i.flipY=!1,i}function u1(e,t,n){let r=t.image.width,i=t.image.height,a=t.image.getContext(`2d`).getImageData(0,0,r,i).data,s=new Float32Array(r*i),l=document.createElement(`canvas`);l.width=r,l.height=i;let u=l.getContext(`2d`),d=n===`back`?2:1,f=n===`leg`?3:2;for(let t=0;t<d;t++)for(let n=0;n<f;n++)u.drawImage(e.image,Math.round(r*t/d),Math.round(i*n/f),Math.round(r*(t+1)/d)-Math.round(r*t/d),Math.round(i*(n+1)/f)-Math.round(i*n/f));let p=u.getImageData(0,0,r,i),m=p.data;for(let e=0;e<s.length;e++){let t=e*4;s[e]=.9*a[t]+.407*a[t+1]+.247*a[t+2]}for(let e=4;e<i-4;e++)for(let t=4;t<r-4;t++){let i=t+e*r,o=i*4,c=s[i-1]-s[i+1]+.57*(s[i-4]-s[i+4]),l=s[i-r]-s[i+r]+.57*(s[i-4*r]-s[i+4*r]),u=.0161-.0047*U(63,184,a[o+1]),d=(m[o]-127.5)*u+c*.0032,f=(m[o+1]-127.5)*u+l*.0032,p=(m[o+2]-251)*.681,h=127/Math.sqrt(1+d*d+f*f);m[o]=128+h*d,m[o+1]=128+h*f,m[o+2]=128+h;let g=U(29,202,a[o])*(1-.38*U(61,211,a[o+1])),_=n===`back`?U(144,241,Math.abs(t-r*.5))*(1-U(901,1120,e)):n===`leg`?U(423,525,e)*(1-U(719,829,e)):0;m[o+3]=194-99*g+31*_-p*g+Math.min(48,.133*(Math.abs(c)+Math.abs(l)))}let h=new yi(new Uint8Array(p.data.buffer),r,i);return h.generateMipmaps=!0,h.magFilter=o,h.minFilter=c,h.needsUpdate=!0,h.anisotropy=12,h}function d1(e,t){let n=l1(t,e),r=u1(e.hide.normalMap,n,t),i=t===`leg`?1.035:1.147,a=q(e.number===27?0xaaa5a0:0xc7c7c4,t===`leg`?.896:t===`back`?.94:.822,0,{map:n,normalMap:r,normalScale:new B(i,i),specularIntensity:t===`leg`?.59:t===`back`?.64:.681}),o=a.onBeforeCompile;return a.onBeforeCompile=e=>{o(e),e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roughness*texture2D(normalMap,vNormalMapUv).a;`)},a}function f1(e,t){let n=e.attributes.normal,r=e.attributes.position.array,i=n.array,a=(t+1)*3;i.fill(0);for(let e=0;e<r.length-a;e+=a)for(let t=e;t<e+a-3;t+=3){let e=t+3,n=t+a,o=n+3,s=r[o]-r[e],c=r[o+1]-r[e+1],l=r[o+2]-r[e+2],u=r[t]-r[e],d=r[t+1]-r[e+1],f=r[t+2]-r[e+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;i[t]+=p,i[t+1]+=m,i[t+2]+=h,i[e]+=p,i[e+1]+=m,i[e+2]+=h,i[o]+=p,i[o+1]+=m,i[o+2]+=h;let g=r[n]-r[o],_=r[n+1]-r[o+1],v=r[n+2]-r[o+2],y=r[t]-r[o],b=r[t+1]-r[o+1],x=r[t+2]-r[o+2],S=_*x-v*b,C=v*y-g*x,w=g*b-_*y;i[t]+=S,i[t+1]+=C,i[t+2]+=w,i[o]+=S,i[o+1]+=C,i[o+2]+=w,i[n]+=S,i[n+1]+=C,i[n+2]+=w}let o=1/0,s=-1/0,c=1/0,l=-1/0,u=1/0,d=-1/0;for(let e=0;e<i.length;e+=3){o=Math.min(o,r[e]),s=Math.max(s,r[e]),c=Math.min(c,r[e+1]),l=Math.max(l,r[e+1]),u=Math.min(u,r[e+2]),d=Math.max(d,r[e+2]);let t=i[e],n=i[e+1],a=i[e+2],f=1/(Math.sqrt(t*t+n*n+a*a)||1);i[e]=t*f,i[e+1]=n*f,i[e+2]=a*f}e.boundingBox??=new ir,e.boundingSphere??=new Ar,e.boundingBox.min.set(o,c,u),e.boundingBox.max.set(s,l,d),e.boundingBox.getBoundingSphere(e.boundingSphere),n.needsUpdate=!0;let f=new V,p=new V;for(let e=0;e<n.count;e+=t+1)f.fromBufferAttribute(n,e).add(p.fromBufferAttribute(n,e+t)).normalize(),n.setXYZ(e,f.x,f.y,f.z),n.setXYZ(e+t,f.x,f.y,f.z)}var p1={arm:[[-.255,.083,.113],[-.18,.087,.121],[-.08,.089,.12],[0,.092,.114],[.13,.087,.1],[.35,.074,.086],[.48,.071,.078],[.66,.069,.073],[.8,.066,.064],[.94,.068,.066],[1,.068,.069],[1.12,.064,.063],[1.24,.066,.061],[1.46,.062,.057],[1.67,.053,.048],[1.88,.043,.042],[2,.039,.035]],leg:[[-.19,.052,.059],[-.1,.092,.082],[0,.109,.101],[.13,.112,.114],[.35,.107,.115],[.53,.094,.106],[.77,.081,.086],[.94,.08,.092],[1,.084,.092],[1.14,.073,.079],[1.27,.073,.075],[1.36,.078,.08],[1.47,.076,.079],[1.487,.085,.088],[1.527,.086,.088],[1.597,.08,.084],[1.61,.076,.08],[1.72,.071,.076],[1.88,.062,.067],[2.07,.047,.048]]};function m1(e,t){let n=e.findIndex(e=>e[0]>=t);if(n<1)return e[n===0?0:e.length-1].slice(1);let[r,i,a]=e[n-1],[o,s,c]=e[n],l=(t-r)/(o-r);return[wd(i,s,l),wd(a,c,l)]}var h1=(e,t)=>Math.exp(-((e/t)**2));function g1(e,t,n){let r=e+.037*Math.cos(t*2+.56)+.032*Math.sin(t*4.75+6*e),i=.0078*(Math.sin(46*r+.68*Math.cos(24*e+t))+.336*Math.cos(87*r-2.8*t)+.179*Math.cos(137*r+5*t))*(.91*h1(e-.816,.18)+.709*h1(e-1.21,.198)+(n?.101:.273)*h1(e-.284,.17)),a=.0038*(n?h1(e-.68,.088)*U(.25,.8,Math.cos(t)):h1(e-.52,.18)*h1(t+1.2,.45))*Math.sin(188*e+3*Math.cos(t))+(n?.0028*h1(e-1.73,.102)*Math.sin(e*242+.89*Math.sin(t)):0),o=.0014*Math.exp(-((Math.sin(t*2.9+Math.sin(e*4.5))/.17)**2)),s=n?1:.312+.639*U(.26,-.633,Math.sin(t)),c=n?0:(.0068*h1(e-.812-.063*Math.cos(4*t),.031)-.0031*h1(e-1.202+.031*Math.sin(5*t),.056))*U(.613,-.21,Math.sin(t)),l=n?0:.00274*Math.cos(49*r+1.05*Math.sin(15*e-2*t))*h1(e-.544,.169)+.00236*Math.sin(57*r-5*t)*h1(e-1.438,.211);return i*s+l-c+a+o+44e-5*Math.sin(18*t+3*e)*Math.sin(31*e-11*t)}function _1(e,t,n,r){let i=r===`leg`,a=p1[r],o=[],s=Rp(64,172,(e,t,n,r,s)=>{let c=wd(a[0][0],a.at(-1)[0],n),l=(t-.5)*G,u=Math.cos(l),d=Math.sin(l),[f,p]=m1(a,c),m=g1(c,l,i);r||o.push({t:c,points:new Float64Array(260)});let h=i?0:m*h1(c-1,.385)*U(.492,-.54,d);o[s].points.set([(f+m)*u,(p+m)*d,h*u,h*d],4*r),e.vertex([0,c,0],[1,1,1],t,n)}),c=s.attributes.position,l=c.array;c.setUsage(Ue),s.attributes.normal.setUsage(Ue),Am(e,s,t);let u=new V,d=new V,f=new V,p=new V,m=new V,h=new V,g=new V,_=new V,v=new V,y=new V,b=new V,x=new V;return(e,t,r,a)=>{i||(y.set(n*.102,1.125,-.059).applyMatrix4(a),b.setFromMatrixColumn(a,1),x.setFromMatrixColumn(a,2).multiplyScalar(n)),u.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).negate(),d.set(r[0]-t[0],r[1]-t[1],r[2]-t[2]);let S=i?0:u.angleTo(d),C=.082,w=C*Math.tan(.5*S),T=1.02*U(1.45,2.13,S)-.655,E=u.length(),D=d.length();g.copy(u).normalize(),_.copy(d).addScaledVector(g,-g.dot(d)).normalize();let O=0;for(let{t:e,points:r}of o){let a=e-1,o=a*(a<0?E:D);if(i){f.copy(u).lerp(d,U(.744,1.256,e)).normalize();let n=h1(a,.134)*.049;h.set(...t).addScaledVector(u,Math.min(a,0)-n).addScaledVector(d,Math.max(a,0)+n)}else if(Math.abs(o)<w){let e=S*(.5+.5*o/w),n=Math.sin(e),r=Math.cos(e);f.copy(g).multiplyScalar(r).addScaledVector(_,n),h.set(...t).addScaledVector(g,C*n-w).addScaledVector(_,C*(1-r)),v.copy(g).multiplyScalar(n).addScaledVector(_,-r)}else f.copy(a<0?u:d),h.set(...t).addScaledVector(f,a),f.normalize();if(m.set(0,f.z*n,-f.y*n).normalize(),p.crossVectors(m,f),i&&e<.25){let t=U(.25,-.19,e);h.x-=n*.047*t,h.y-=.018*t}if(!i&&e<.31){let t=U(.31,-.207,e);h.lerp(y,t),p.lerp(b,t).normalize(),m.lerp(x,t),m.addScaledVector(p,-m.dot(p)).normalize()}let s=i||Math.abs(o)>=w?0:.032*(1-(o/w)**2)**3,c=s*p.dot(v),k=s*m.dot(v),A=p.x,j=p.y,M=p.z,N=m.x,P=m.y,F=m.z,I=h.x,ee=h.y,te=h.z;for(let e=0;e<r.length;e+=4){let t=r[e]+T*r[e+2],n=r[e+1]+T*r[e+3],i=Math.max(0,t*c+n*k)*14;l[O++]=I+t*A+n*N+v.x*i,l[O++]=ee+t*j+n*P+v.y*i,l[O++]=te+t*M+n*F+v.z*i}}c.needsUpdate=!0,f1(s,64)}}function v1(e){let{position:t,uv:n,normal:r}=e.attributes,i=new V,a=new V;for(let e=0;e<n.count;e++){let o=n.getY(e),s=(n.getX(e)-.5)*G,c=o+.014*Math.cos(4*s+o*12)+.03*Math.sin(2*s-o*6),l=(.0047*Math.cos(c*103)+.0021*Math.sin(131*c+s*4))*h1(o-.325,.098),u=o+.032*Math.cos(s*3.9+7.5*o)+.041*Math.sin(s*2.1-8*o),d=h1(Math.abs(s)-1.21,.39)*h1(o-.587,.096),f=.0034*Math.sin(176*o-4.6*Math.cos(2*s))*d,p=.0029*h1(o-.517,.139)*Math.sin(74*u+3*s)*h1(s,1.96),m=l+f+p,h=.00287*Math.sin(284*o+3*Math.cos(s))*h1(o-.288,.065)*h1(s,.941);i.fromBufferAttribute(t,e).addScaledVector(a.fromBufferAttribute(r,e),m+h);let g=h1(s,.541)*h1(o-.672,.134),_=h1(Math.abs(s)-.889,.436)*h1(o-.678,.137);i.x*=1-.091*h1(o-.302,.145),i.z+=.019*h1(o-.218,.181)*Math.sin(s)**2,i.y+=.094*g+.041*_,i.z+=.049*g+.021*_-.026*h1(o-.421,.178)*h1(s,1.08),t.setXYZ(e,i.x,i.y,i.z)}f1(e,88)}function y1(e,t){let n=hm(e,[0,1.319,-.271]),r=Pp(1536,768,(e,n,r)=>{let i=e.createLinearGradient(0,0,0,r);i.addColorStop(0,`#bed205`),i.addColorStop(.29,`#d1db03`),i.addColorStop(.76,`#e6e908`),e.fillStyle=i,e.fillRect(0,0,n,r);for(let t of[0,n]){e.fillStyle=`#14151b`,e.fill(new Path2D(`M${t-79} 0 Q${t-87} 311 ${t-82} 768 H${t+82}Q${t+87} 311 ${t+79} 0Z`));for(let n of[-1,1])e.save(),e.translate(t,0),e.scale(n,1),e.fillStyle=`#2b3032`,e.fill(new Path2D(`M91 112L103 231L101 415Q183 487 358 447L392 476Q172 524 91 440Z`)),e.fillStyle=`#f7efd6`,e.fill(new Path2D(`M104 423Q203 489 365 462L351 475Q180 503 104 438Z`)),e.fillStyle=`#121519`,e.fill(new Path2D(`M118 479Q198 526 398 488L414 536Q276 533 174 572Z`)),e.restore();e.fillStyle=`#e5e0cb`,e.fillRect(t-37,568,74,22),e.fillStyle=`#22252a`;for(let n=0;n<13;n++)e.fillRect(t-32+n*5,571,1+n%3,14)}if(t.number!==27){let{helmet:i,dark:a,paint:o,accent:s}=t.kit;e.fillStyle=i,e.fillRect(0,0,n,r);for(let r of[0,n])for(let n of[-1,1]){e.save(),e.translate(r,0),e.scale(n,1);let i=(t,n)=>{e.fillStyle=n,e.fill(new Path2D(t))};t.number===8?(i(`M-2 765V42L246 67L524 412L221 213L82 270L105 720Z`,a),i(`M-1 132L114 201L81 691L-1 749Z`,o),i(`M156 270L513 466L379 513L481 569L141 452L289 412Z`,o),i(`M128 485L405 602L372 635L123 538Z`,a),i(`M-1 289L78 318L68 368L-1 337Z`,s)):(i(`M-2 17L413 51L523 282L199 165L330 473L-2 279Z`,a),i(`M-2 186L209 332L130 181L522 317L333 301L372 473L-2 246Z`,s),i(`M-2 578L371 345L557 310L364 435L-2 761Z`,a),i(`M-2 533L188 455L-2 593Z`,s)),e.restore()}}let a=Ed(827);for(let t=0;t<1500;t++)e.fillStyle=t%2?`#1d130886`:`#ffffff42`,e.fillRect(a()*n,a()*r,a()**6*5,a()**4*3);for(let t=0;t<43;t++){let t=a()*n,i=a()*r;e.fillStyle=`#0e141596`,e.beginPath(),e.ellipse(t,i,2+a(),a()*2.1,a()*4,0,G),e.fill()}}),i=q(t.number===27?0xadbd46:0xcacccc,.212,.029,{map:r,specularIntensity:.36,clearcoat:.66,clearcoatRoughness:.104}),a=[[-.108,.113,.153,-.025],[-.089,.13,.168,-.015],[-.06,.14,.171,-.009],[-.015,.149,.17,-.004],[.035,.15,.166,.002],[.078,.14,.154,.004],[.114,.123,.133,.006],[.145,.091,.103,.008],[.166,.05,.055,.009],[.173,.001,.002,.01]],o=[0,1,2,3].map(e=>new Sa(a.map((t,n)=>new B(n,t[e])))),s=(e,t,n=0)=>{let[r,i,a,s]=o.map(e=>e.getPoint(t).y),c=Math.cos(e);return r-=(.028+.043*c)*U(.33,0,t),[(i+n)*Math.sin(e),r,s-(a+n)*c]};Am(n,Rp(108,60,(e,t,n)=>e.vertex(s((.5-t)*G,n),[1,1,1],t,n)),i);let c=(e,t,n,r=52)=>Array.from({length:r+1},(i,a)=>n(e+(t-e)*a/r)),l=(e,t)=>c(-Math.PI,Math.PI,n=>s(n,e,t),92);Y(n,t.black,l(.013,-.002).slice(1),.0056,10,!0),Y(n,t.gun,l(.045,.001).slice(1),.0027,8,!0),Am(n,Rp(88,8,(e,t,n)=>{let r=(.5-t)*G,i=s(r,0,-.001),a=1-n*.71;e.vertex([i[0]*a,i[1]+n*.024,(i[2]+.047)*a-.047],[1,1,1],t,n)}),q(1184530,.59,.01,{side:2}));let u=q(1512729,.931,0,{normalMap:t.suede.normalMap,normalScale:new B(.38,.39)});Mm(n,u,[0,-.098,-.013],[.104,.048,.113]),Mm(n,u,[0,-.125,.024],[.083,.033,.081]),Pm(n,u,[[0,-.145,.019,.056,.053],[0,-.118,.016,.082,.085],[0,-.09,.016,.108,.113],[0,-.057,.007,.107,.13]],.926,`y`,48,4);let d=(e,t)=>{let n=(e-.5)*3.66,[r,i,a]=s(Math.PI+n,.022,-.0014),o=.46+.54*Math.cos(n*.914),c=1+.063*Math.sin(t*Math.PI)-.214*t*t;return[r*c,i-t*(.004+.033*o),a*c+.009*o*t]},f=q(1644313,.815,.015,{side:2,normalMap:t.hide.normalMap,normalScale:new B(1.139,1.121),specularIntensity:.657});Am(n,Rp(68,16,(e,t,n)=>e.vertex(d(t,n),[1,1,1],t,n*.197)),f);for(let[e,r,i]of[[.084,.0033,t.black],[.72,.0028,t.suede],[.952,.0052,t.suede]])Y(n,i,c(0,1,t=>d(t,e)),r);let p=(e,t,n=0,r=0)=>{let i=(.5-e)*2.98,a=Math.abs(i)/1.49,o=.21+.094*a**3,c=.513-.077*a**3,l=(1-a*a)*Math.sin(Math.PI*t),u=s(i,o+(c-o)*t,.005+.009*l+n-.007*r);return u[2]-=(.017-.011*t)*Math.cos(i)*(1-r),u};Am(n,Rp(78,22,(e,t,n)=>e.vertex(p(t,n),[1,1,1],t,n)),t.visor);for(let e of[0,1])Am(n,Rp(78,1,(t,n,r)=>t.vertex(p(e?n:1-n,e,0,r),[1,1,1],n,r)),t.black),Y(n,t.black,c(0,1,t=>p(t,e)),.0031),Y(n,t.steel,c(0,1,t=>p(t,e,.002)),.0011);for(let e of[-1,1]){let r=(t,n,r)=>s(t*e,n,r),i=r(1.47,.379,.006),a=(t,r,a,o)=>J(n,a,i,[i[0]+e*r,i[1],i[2]],t,t,o);a(.018,.004,t.gun,32),a(.011,.006,t.steel,24),a(.007,.007,t.ti,16),a(.003,.008,t.gun,6);let o=t=>p(.5-.35*e,.347,t);J(n,t.black,o(-.001),o(.003),.005,.004,16),J(n,t.steel,o(.003),o(.004),.003,.003,16),Y(n,t.black,[r(.87,.236,.007),r(1.18,.272,.01),r(1.49,.311,.005),r(1.56,.393,.003),r(1.31,.457,.005)],.0028),Y(n,t.yellow,[r(.86,.526,.002),r(1.39,.536,.001),r(1.89,.607,.002),r(2.5,.664,.003)],.0029);let l=(e,t,n)=>r(Math.PI-.259-e*.385,.386-.043*e+t*(.087-.028*e),n);Am(n,Rp(21,4,(t,n,r)=>t.vertex(l(e<0?1-n:n,r,.001),[1,1,1],n,r)),t.black);for(let e of[0,1])Y(n,t.gun,c(0,1,t=>l(t,e,.002),12),.0022);for(let e=1;e<=4;e++)J(n,t.steel,l(e/5,0,.002),l(e/5,1,.002),94e-5,.0014,6);let u=[r(.716,.52,.001),r(.864,.56,.001),r(1.14,.61,.001),r(1.584,.651,.002)];Y(n,t.gun,u,.0021),Y(n,t.yellow,[r(.69,.529,.004),r(.868,.577,.004),r(1.14,.624,.003),r(1.62,.652,.002)],.0038),Y(n,t.gun,[r(1.32,.222,.001),r(1.15,.202,.002),r(.94,.157,.002),r(.84,.078,.001)],.0019),Y(n,t.yellow,[r(.268,.509,.001),r(.43,.615,.002),r(.63,.729,.001)],.004),Y(n,t.black,[r(.304,.535,.001),r(.431,.623,.002),r(.497,.66,.002)],.0018);for(let[e,i]of[[1.26,.141],[1.55,.254],[2.24,.087]]){let a=r(e,i,.001);Mm(n,t.black,a,[.006,.007,.006])}for(let e=0;e<3;e++)Y(n,t.gun,[r(.17,.106+e*.03,.001),r(.28,.107+e*.03,.002),r(.329,.117+e*.03,.001)],.0019)}return Am(n,Rp(48,9,(e,t,n)=>{let r=(t-.5)*2.14,i=1-(2*t-1)**2,a=s(Math.PI-r,.493+.049*i+.038*n,.001+n*.024*i);e.vertex(a,[1,1,1],t,n)}),q(1447705,.22,.024,{clearcoat:1,side:2})),Y(n,t.black,c(-.7,.7,e=>s(Math.PI+e,.517,.005)),.0052),jm(n,t.gun,[0,.166,.018],[.054,.018,.063],.007).rotation.x=.31,jm(n,t.black,[0,.17,.05],[.035,.007,.026],.003).rotation.x=.38,zm(n),n}function b1(){let e=new V,t=new V,n=new V,r=new V,i=new V,a=0;function o(r,o,s,c,l){i.fromArray(r),e.fromArray(s).sub(i);let u=e.length();e.divideScalar(u);let d=(u*u+c*c-l*l)/(2*u);a=Math.sqrt(Math.max(0,c*c-d*d)),t.copy(i).addScaledVector(e,d),n.fromArray(o).sub(t),n.addScaledVector(e,-e.dot(n)).normalize(),i.copy(t).addScaledVector(n,a).toArray(o)}function s(o,s,c){if(i.dot(s)-c>0)return;r.copy(s).addScaledVector(e,-e.dot(s));let l=r.length(),u=Math.min(1,(c-t.dot(s))/(l*a));r.divideScalar(l),n.addScaledVector(r,-r.dot(n)).normalize(),t.addScaledVector(r,u*a).addScaledVector(n,a*Math.sqrt(Math.max(0,1-u*u))).toArray(o)}let c=new V;function l(e,n){c.copy(t).sub(n);let r=c.dot(t)+.5*(.154**2-c.lengthSq()-a*a);s(e,c,r)}return{bend:o,contact:s,clearKnee:l}}function x1(e,t){let n=b1(),r=new V,i=d1(t,`back`),a=d1(t,`arm`),o=d1(t,`leg`),s=hm(e,[0,.85,.259]),c=hm(s,[0,-.85,-.259]);v1(Pm(c,i,[[0,.772,.309,.146,.111],[0,.824,.298,.171,.171],[0,.892,.265,.175,.166],[0,.962,.178,.156,.201],[0,1.058,.068,.19,.248],[0,1.131,-.022,.214,.206],[0,1.178,-.085,.188,.147],[0,1.218,-.147,.118,.088],[0,1.227,-.165,.067,.037]],.84,`y`,88,20).geometry);let l=hm(c,[0,1.108,-.176]),u=new V(0,1,0);Pm(l,t.suede,[[0,.04,0,.094,.091],[0,.118,0,.083,.081],[0,.171,0,.081,.079],[0,.205,0,.077,.076],[0,.222,0,.052,.046]],.92,`y`,52,6),Pm(l,t.suede,[[0,.011,0,.104,.081],[0,.053,.009,.119,.092],[0,.091,.01,.112,.091],[0,.131,.014,.102,.08],[0,.137,.014,.086,.069]],.964,`y`,64,7);for(let[e,n,r]of[[.091,.008,t.hide],[.101,.004,t.yellow],[.106,.002,t.white],[.131,.006,t.suede]])Y(l,r,Array.from({length:60},(t,n)=>{let r=G*n/60;return[(e<.13?.112:.102)*Math.sin(r),e+.005*Math.cos(r),.011+(e<.13?.09:.082)*Math.cos(r)]}),n,8,!0);zm(l);let d=y1(c,t);d.scale.set(.897,.926,.917);let f={side:2,normalMap:t.suede.normalMap,normalScale:new B(.204,.143)},p=q(2365467,.51,.09,{...f,normalScale:new B(.93,.71)}),m=q(1447705,.438,.051,f),h=q(0x998c78,.436,.24,{...f,normalScale:new B(.33,.59)}),g=q(4794662,.53,.11),_=[],v=k_(t,!1);for(let n of[-1,1]){let r=hm(c,[n*.187,1.148,-.044]),i=_1(e,a,n,`arm`),s=_1(e,o,n,`leg`),l=hm(e),u=hm(l);u.rotation.order=`ZYX`;let d=(e,t,r)=>{let i=e*G,a=Math.cos(i),o=Math.sin(i),s=e=>Math.sign(e)*Math.abs(e)**.81;return[n*t*(t>0?.765:.86),.055*r*s(a),.039*r*(1-.18*a)*s(o)-.008*a*r]},f=(e,t)=>{let n=Rp(72,e.length-1,(t,n,r,i,a)=>{let[o,s]=e[a],c=d(n,o,s);t.vertex(c,[1,1,1],.5+c[1]*6,.5+c[2]*6)});Am(u,n,t)};f([[-.079,.986],[-.053,1.147],[-.036,1.178],[-.028,1.177],[-.019,1.162],[-.012,1.096],[-.01,.89]],p),f([[-.021,.97],[-.008,1.03],[.002,1],[.014,.966],[.021,.852],[.024,.74],[.025,.69],[.0255,.618],[.027,.554],[.0277,.424],[.028,.002]],m),f([[.0242,.782],[.0252,.721],[.0257,.623],[.0262,.601]],h),Y(u,g,Array.from({length:58},(e,t)=>d(t/58,-.012,1.106)),.0019,6,!0);for(let e of[.192,.276,.358])Y(u,t.gun,[-.005,.003,.013,.018].map((t,n)=>d(e+n*.012,t,1.05-.043*n)),.0019);zm(u);let y=[n*.219,.524,.392],b=[n*.309,.814,-.388],x=hm(e,y);Pm(x,q(1973535,.397,.093,{normalMap:t.hide.normalMap,normalScale:new B(.73,.56)}),[[0,.009,.077,.001,.001],[0,.009,.076,.027,.036],[0,.012,.063,.049,.067],[0,.005,.012,.055,.081],[0,.001,-.048,.057,.072],[0,-.021,-.091,.058,.056],[0,-.048,-.132,.06,.04],[0,-.065,-.174,.056,.031],[-n*.011,-.072,-.203,.044,.026],[-n*.015,-.076,-.22,.013,.012],[-n*.015,-.076,-.221,.001,.001]],.713,`z`,64,6),Pm(x,t.rubber,[[0,-.041,.074,.001,.001],[0,-.043,.069,.037,.006],[0,-.051,.035,.054,.014],[0,-.063,-.041,.06,.01],[0,-.081,-.132,.062,.013],[-n*.005,-.09,-.19,.059,.013],[-n*.017,-.086,-.22,.034,.009]],.623);for(let e=0;e<9;e++){let n=-.163+.022*e;jm(x,t.black,[0,-.069+.183*n,n],[.106,.005,.006],.002)}Pm(x,t.gun,[[n*.041,.037,.052,.011,.018],[n*.052,.025,.026,.009,.049],[n*.056,.022,-.016,.009,.056],[n*.055,.023,-.052,.007,.046],[n*.045,.018,-.106,.004,.015]],.82),Y(x,t.white,[[n*.048,.063,.017],[n*.06,.065,-.026],[n*.058,.047,-.069],[n*.049,.029,-.097]],.0034),Y(x,t.gun,[[n*.054,.009,.029],[n*.04,.022,.063],[0,.017,.072],[-n*.044,.018,.055]],.01),Pm(x,t.gun,[[0,-.013,.081,.001,.001],[0,-.014,.079,.032,.024],[0,-.017,.072,.043,.031],[0,-.018,.057,.052,.038],[0,-.022,.035,.055,.031]],.755,`z`,48,6);for(let e of[-.036,-.029])Y(x,t.black,[[-.047,e+.004,.058],[-.03,e,.073],[0,e,.08],[.029,e,.074],[.046,e+.002,.058]],.0024);Y(x,t.ti,[[-.044,.006,.061],[-.027,.013,.076],[0,.014,.08],[.031,.013,.073],[.045,.004,.059]],.0021);let S=e=>[n*.065,.018+.026*Math.sin(e),-.018+.022*Math.cos(e)];Y(x,t.ti,Array.from({length:36},(e,t)=>S(G*t/36)),.0023,8,!0),J(x,t.black,[n*.056,.019,-.019],[n*.066,.019,-.019],.017),J(x,t.steel,[n*.066,.019,-.019],[n*.067,.019,-.019],.009,.009,8),J(x,t.gun,[n*.067,.019,-.019],[n*.069,.019,-.019],.007,.007,6);for(let e=0;e<5;e++){let n=.054-.0101*e,r=-.063-.014*e;Y(x,t.black,[[-.044,n-.021,r],[0,n,r-.008],[.045,n-.022,r]],.0055)}Y(x,t.gun,[[n*.049,-.037,-.105],[n*.057,-.063,-.163],[n*.036,-.071,-.207],[0,-.077,-.217]],.0103),Y(x,t.alloy,[[n*.052,-.052,-.119],[n*.061,-.071,-.161],[n*.037,-.08,-.211],[0,-.08,-.221]],.0067),Y(x,t.white,[[n*.046,-.019,.053],[n*.056,-.031,-.016],[n*.059,-.046,-.073],[n*.055,-.047,-.089]],.0038);let C=e=>[n*.059,-.036+.016*Math.sin(e),-.114+.028*Math.cos(e)];Y(x,t.white,Array.from({length:28},(e,t)=>C(t*G/28)),.002,6,!0),Y(x,t.white,[C(-2.3),C(1.65),[n*.061,-.037,-.112],C(.059)],.0028);let w=A_(e,t,v,n,b),T=hm(e,[n*.221,.854,-.455]);J(T,t.alloy,[0,-.008,0],[0,.008,0],.009),Y(T,t.steel,[[0,0,0],[n*.046,.001,-.018],[n*.081,-.006,-.013],[n*.139,-.054,.004],[n*.173,-.113,.027]],.0067,14),Y(T,t.gun,[[n*.092,-.012,-.009],[n*.138,-.053,.004],[n*.171,-.112,.026]],.0071,14),Mm(T,t.gun,[n*.173,-.113,.027],[.01,.01,.011]),J(T,t.gold,[0,.008,0],[0,.012,0],.007,.006,6);for(let e=0;e<3;e++)J(T,t.chrome,[n*(.013+e*.006),0,-.002],[n*(.014+e*.006),.007,-.002],.004);zm(T);for(let e of[x,l])zm(e);_.push({i:n,legSkin:s,armSkin:i,knee:l,pad:u,ankle:y,foot:x,hand:b,off:r,gauntlet:w,lever:T})}let y=new V,b=new V,x=new nn,S=new V(0,0,1),C=new Mt;return i=>{let a=i.s+.71*i.v,o=Dd(a)*i.v*i.v/9.81-pf(a),f=U(.051,.51,Math.abs(i.lean)-Math.abs(Math.atan(o))),p=i.hips,m=i.shoulders,h=i.brace,g=i.fold,v=.068*Math.tanh(i.flex/.068),w=i.nod,T=Math.max(0,v),E=(1-h)*(1-i.posture)*(1-p*p),D=h*v,O=(t.number===8?-.13:t.number===64?-.205:-.17)+.387*i.posture+.112*h-.16*g-.51*i.dive+.17*p*p-.87*v-.41*w-2.06*D+E*(.038-.083*i.tuck+.913*i.dive)-.82*i.surge;s.position.x=p*.197+(m-p)*.068,s.position.z=.325-.036*i.posture+.008*h-.062*g-.024*p*p-.005*E-.18*T-.45*i.surge,s.position.y=.839+.032*i.posture+Hf(i),s.rotation.set(O+.051*Math.abs(i.check),-m*.164-i.gaze*.15-.096*i.check,-m*.461,`ZXY`);let k=Math.atan(Bd(a))-i.pitch,A=E*i.tuck,j=i.gaze,M=E*(i.lean-p),N=w*E;d.position.set(-.052*p+.096*j-.101*M+.032*i.check,1.298-.001*A+.024*f+.016*m*m-.012*h+.37*v-.52*w+.91*D+E*(.027-.561*i.dive-.047*k),-.227-.096*m*m-.034*Math.abs(j)+.012*f-E*.076+.054*A+.38*N+.15*(v-w)),d.rotation.set(-.54+.028*A+.346*p*p+.095*O+.498*k+.236*i.dive+E*.083+.059*g-.025*h-.87*w-.706*N,-.712*j-.023*i.rollRate-.324*i.check,-.39*i.lean+.061*i.rollRate-.054*i.check,`YXZ`),C.setFromAxisAngle(S,-i.lean).multiply(e.quaternion).multiply(s.quaternion).invert(),d.quaternion.premultiply(C),y.set(0,-.17,-.162).applyQuaternion(d.quaternion).add(d.position).add(c.position).applyQuaternion(s.quaternion).add(s.position);let P=y.y-(.967+.216*(y.z+.307)),F=.5*(Math.hypot(P,.018)-P)*U(.18,.08,Math.abs(y.x));d.quaternion.premultiply(s.quaternion),s.rotation.x+=F*1.32,d.position.y+=F*.257,d.quaternion.premultiply(C.copy(s.quaternion).invert()),y.set(0,-.066,.043).applyQuaternion(d.quaternion).add(d.position).sub(l.position),l.scale.y=y.length()/.207,l.quaternion.setFromUnitVectors(u,y.normalize()),s.updateMatrix(),c.updateMatrix(),x.multiplyMatrices(s.matrix,c.matrix);let I=i.lean+Math.atan(pf(i.s,i.x)-.008*i.x),ee=-Math.sin(I),te=Math.cos(I),ne=te*Math.cos(i.dive),re=-te*Math.sin(i.dive);for(let{i:t,legSkin:a,armSkin:o,knee:c,pad:l,ankle:u,foot:d,hand:m,off:C,gauntlet:w,lever:k}of _){let _=Math.max(0,p*t),A=Math.max(0,-p*t),j=_*(1-.771*f),M=.144*U(.15,.87,j)+.143*h-.095*g;u[1]=.4+.124*Math.cos(M)+.104*Math.sin(M),u[2]=.288+.104*Math.cos(M)-.124*Math.sin(M),d.rotation.x=-.176-M,d.position.set(...u);let N=1-U(.01,.517,j),P=[t*(.107-.012*N)+s.position.x,.025+s.position.y-.006*N,s.position.z+.014*N],F=[t*(.232+.484*j-.018*h),.592+.038*N-.049*j+.038*h-.38*v,-.064+.078*j+.127*N];n.bend(P,F,u,.407,.424),l.position.set(t*(.071+.003*j-.005*N),-.056+.021*j+.044*N,-.019-.001*N);let ie=ee*(F[0]+l.position.x)+ne*(F[1]+l.position.y)+re*(F[2]+l.position.z)+te*e.position.y+i.air-.02142,ae=U(.055,0,ie)*U(.29,.44,_),oe=.485+.52*j-.212*N,L=oe+ae*(Math.atan2(ne,-t*ee)-oe),se=(.055+.413*N)*(1-ae)+ae*Math.asin(re);if(l.rotation.set(-.284-.56*N,t*se,-t*L,`ZYX`),ie<.002&&_>.23){r.set(ee,ne,re);let t=.0232-te*e.position.y-i.air-l.position.dot(r);n.contact(F,r,t)}if(c.position.set(...F),t===(i.lean<0?-1:1)&&(b.set(t*.02142,0,0).applyQuaternion(l.quaternion).add(l.position).add(c.position).applyQuaternion(e.quaternion).add(e.position).applyAxisAngle(S,-I),b.y+=i.air),!e.parent.visible)continue;a(P,F,u);let ce=y.copy(C.position).applyMatrix4(x).toArray();ce[0]+=t*.104*A,ce[1]+=(.007-.021*f)*A-(.019+.414*T)*E,ce[2]-=.072*A-.031*E;let le=[t*(.339+.035*h+.07*g+.72*v+1.76*D+.22*A+E*.116)+p*.239,.782-.08*_*(1-.87*f)+.23*O+.067*h-.046*g-.61*v+(.127+.229*f)*A-E*.064,-.018-.034*_+.006*h-.061*g-.046*A];n.bend(ce,le,m,.324,.37),n.clearKnee(le,c.position),o(ce,le,m,x),w.rotation.set(Math.atan2(m[1]-le[1],le[2]-m[2]),Math.atan2(le[0]-m[0],le[2]-m[2]),-t*.224,`YXZ`),t>0&&(k.rotation.y=-.159*i.brake)}return b}}var S1={27:{paint:`#a70615`,accent:`#fbefe7`,dark:`#760918`,helmet:`#c6d604`},8:{paint:`#ff6105`,accent:`#fff4d7`,dark:`#17181e`,helmet:`#f6f4ed`},64:{paint:`#03cec0`,accent:`#effcff`,dark:`#102344`,helmet:`#00e1d3`}};async function C1(e,t,n,r,i){let a=B_(t,Bm(n),r);a(i.player),await E_(r,t),Jp(t);let o=hm(e),s=[],c=[];o.name=`opponents`;for(let[e,t]of i.rivals.entries()){let i=Bm(n);i.number=t.number,i.kit=S1[t.number],i.number!==27&&(i.red.color.set(i.kit.paint),i.yellow.color.set(i.kit.helmet));let a=hm(o),l=s1(a,i),u=x1(l.frame,i);l.update(t),u(t),Lm(a,Xp[e]),await E_(r,a),Jp(a),s.push({root:a,machine:l,animate:u}),c.push(l.contacts)}let l={};return e=>{e.side||a(e.player);for(let[t,n]of e.rivals.entries()){let{root:r,machine:i,animate:a}=s[t];if(r.visible=n.s<e.player.s+570&&n.s>e.player.s-(e.side?42:6),!r.visible)continue;let o=Object.assign(l,n);o.air=o.wheelLift,o.heave+=o.ripple,o.dive+=o.rock,o.lean-=.059*o.hips+.098*o.shoulders,r.position.set(...W(o.s,o.x,o.air)),r.rotation.set(o.pitch,-yf(o.s)-Math.atan2(o.vx,o.v)-If(n),-o.lean,`YXZ`),i.update(o),i.contacts.slider.copy(a(o))}return c}}function w1(e){let t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g=-1,_=0,v=-1,y=0,b,x=0;function S(e,t=0){let n=s.createGain();return n.gain.value=t,n.connect(e),n}function C(e,t,n,r=.71){let i=s.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i.connect(e),i}function w(e,t,n=.032){e.setTargetAtTime(t,s.currentTime,n)}function T(e,t,n){let r=S(e),i=s.createBufferSource();if(!b){b=s.createBuffer(2,9*s.sampleRate,s.sampleRate);for(let e=0;e<2;e++){let t=b.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=2*Math.random()-1}}i.buffer=b,i.loop=!0;let a=C(r,`lowpass`,n);return i.connect(C(a,`highpass`,t)),i.start(0,x),x=(x+2.618)%b.duration,{node:r,range:a}}function E(n,r){let i=s.createStereoPanner();i.pan.value=n*(r?.83:.61),i.connect(l);let a=S(i),o=s.createDelay(.1),c=C(a,`lowpass`,r?3350:2030);o.connect(C(c,`highpass`,113)),t.connect(o);let u=r?e.filter(e=>Math.sign(e[2])===n):[...nf(n)],d;return e=>{let t=e.s-e.v*.017,i=0,c=0,l;for(let a of u){let[o,s,u]=a;if(t<o-6||t>s+6)continue;let d=U(o-6,o+1,t)*U(s+6,s-1,t),f=Math.max(.72,(r?Math.abs(u):of(t,n))-n*(e.x+.46*Math.sin(e.lean))),p=d*(r?1.36:.681*U(.53,1.4,u))/(1+.69*f);i>=p||(i=p,l=a,c=2*f/Math.sqrt(343**2-e.v*e.v))}l&&(d?w(o.delayTime,c,.081):o.delayTime.setValueAtTime(c,s.currentTime)),d=l,w(a.gain,i,.029)}}function D(e,n,r,i=1){let a=Ed(n),o=s.createStereoPanner();o.connect(l);let c=S(o);c.connect(S(t,n===881?1:.58));let u=C(c,`lowpass`,2700,.54),d=C(u,`peaking`,228*i,.83),f=C(u,`bandpass`,840,1.04),p=S(d),m=[S(d,.87),S(f,.54),p],h=[];for(let[t,n]of m.entries()){let r=s.createBufferSource(),o=s.createBuffer(1,s.sampleRate*2,s.sampleRate),c=o.getChannelData(0),l=s.sampleRate/100,u=0;for(let n=0;n<200;n++){u=.81*u+.029*(a()-.5);for(let r of e){if(t===2&&a()<.74)continue;let e=Math.round(l*(n+r/720+u+.015*(a()-.5))),o=.43+.58*a(),d=27e-5+18e-5*a(),f=0;for(let n=0;n<l*.81;n++){let r=n/s.sampleRate,l=(e+n+c.length)%c.length,u=r/d;f=.6*f+.4*(a()*2-1);let p=o*((1-u)*Math.exp(-u)+Math.sin(2*Math.PI*(t?1080:487)*i*r)*Math.exp(-r*790)*.19+f*.67*Math.exp(-r*623));c[l]+=p}}}r.buffer=o,r.loop=!0,r.connect(n),r.start(),h.push(r)}let g=s.createDelay(.02);g.delayTime.value=r,h[0].connect(g),g.connect(C(S(d,-.37),`lowpass`,1650));let _=T(u,140,2100),v=S(C(c,`bandpass`,412*i,1.64));h[1].connect(v);let y=s.createOscillator(),b=S(c);y.connect(b),y.start();let x=0,E=-1;return(e,t,n,r)=>{x>e.gear&&(E=s.currentTime),x=e.gear;let a=U(.125,.021,s.currentTime-E),l=e.rpm/120*r*(1+.033*a),m=Math.max(e.power,a*.84),g=.47+.51*m-.17*U(.001,.05,e.cut)*(1-a);w(c.gain,t*g,e.cut>0?.009:.038),w(o.pan,n),w(p.gain,(1-m)*(.31+1.25*e.brake+.65*e.cut/.067),.023),w(u.frequency,1190+m*1560+l*4+a*1150,.023),w(f.frequency,(706+375*m+l*2.37)*i),w(v.gain,.15+.42*m,.078),w(d.gain,4.8+1.4*m-1.45*e.brake),w(_.node.gain,.205+.19*m+.26*e.brake);for(let e of h)w(e.playbackRate,l*.01,.011);w(y.frequency,e.rearSpeed*14.2*r),w(b.gain,(.008+.019*(1-m))*U(7,27,e.v))}}function O(){s=new AudioContext,c=s.createDynamicsCompressor(),c.threshold.value=-14,c.knee.value=15,c.ratio.value=4,c.attack.value=.002,c.release.value=.134,c.connect(S(s.destination,.78)),l=S(c),t=s.createGain(),n=[E(-1,!0),E(1,!0),E(-1,!1),E(1,!1)],r=T(l,33,166),a=s.createStereoPanner(),a.connect(l),i=T(a,76,597),o=T(l,194,2350),p=D([0,270,450,540],881,.0034),m={27:D([0,180,360,540],115,.0027),8:D([0,90,290,380],373,.0022,1.21),64:D([0,240,480],642,.0041,.82)},u=T(l,58,1060),d=T(l,565,4200),f=T(l,24,168),h=T(l,115,950)}function k(){s||O(),s.state!==`running`&&s.resume()}return{signal(e,t){k(),!e&&t&&(this.update(t),w(l.gain,.163,.14));let n=s.createOscillator(),r=S(c),i=s.currentTime,a=i+(e?.34:.14),o=e?.27:.16;n.frequency.value=e?1320:660,n.connect(r),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(o,i+.006),r.gain.setValueAtTime(o,i+(e?.21:.06)),r.gain.exponentialRampToValueAtTime(1e-4,a),n.start(i),n.stop(a)},start(){k(),w(l.gain,.51,.054)},stop(e=.038){s&&w(l.gain,0,e)},update(e){if(!s)return;let t=e.player;(e.time<v||!e.time)&&(g=-1,_=t.gear,y=0),v=e.time;for(let e of n)e(t);let c=t.v/72,l=0,b=0,x=0;for(let n of e.rivals){let e=n.x-t.x,r=n.s-t.s,i=Math.hypot(e,r),a=Cd(e/(.5+i),-.86,.86),o=((t.v-n.v)*r+(t.vx-n.vx)*e)/Math.max(.58,i),s=U(5,.93,i),c=(.61+.32*s)/(1+i*.22);m[n.number](n,c,a,Cd(1+o/343,.8,1.2)),l=Math.max(l,U(15,2,r)*U(1.63,.5,Math.abs(e))*U(0,1,r));let u=s*(.36+Math.min(.54,.058*Math.abs(o)));b+=u,x+=a*u}let S=t.load*U(.065,0,t.air),C=.119*Math.sin(t.s*.289+.926*Math.cos(e.time*4.2))+.121*Math.sin(t.s*.087)+.071*Math.cos(t.s*.79),T=.24*t.posture+.23*Math.abs(e.look)+.28*Math.abs(t.hips)+.14*t.brace;w(r.node.gain,(1.85+2.66*T+.95*l+2.58*C+45*e.buffet)*c**2,.026),p(t,.806,0,1),w(a.pan,b?x/b:0),w(i.node.gain,Math.min(1,b)*c**2),w(u.node.gain,(.76-.252*l+1.47*T+C)*c**2),w(u.range.frequency,198+856*c+1090*T+268*C);let E=0;for(let[e,n]of Ad)E+=U(n+1,n-1,Math.abs(e-t.s));w(d.node.gain,(.083+.046*E+.124*t.scrub+.34*t.verge)*c*Math.sqrt(S),.018),w(d.range.frequency,2840+1120*E+1660*t.scrub-1440*t.verge),e.bump>y&&(o.node.gain.setValueAtTime(2.6*e.bump,s.currentTime),o.node.gain.exponentialRampToValueAtTime(.001,s.currentTime+.19)),y=e.bump,t.landed>.04&&e.time-g>.5&&(g=e.time,f.node.gain.setValueAtTime(3.7*t.landed,s.currentTime),f.node.gain.exponentialRampToValueAtTime(.001,s.currentTime+.29)),_&&_!==t.gear&&(h.node.gain.setValueAtTime(t.gear>_?.85:1.17,s.currentTime),h.node.gain.exponentialRampToValueAtTime(.001,s.currentTime+.095)),_=t.gear}}}var T1={ArrowUp:`gas`,KeyW:`gas`,ArrowDown:`brake`,KeyS:`brake`,ArrowLeft:-1,KeyA:-1,KeyQ:-.3,ArrowRight:1,KeyD:1,KeyE:.3};function E1(e,t,n){n.gas=t?.gas??0,n.brake=t?.brake??0;let r=0,i=0,a=0;for(let[t,o]of e)o===`gas`?n.gas=1:o===`brake`?n.brake=1:typeof t==`number`?a+=o:o<0?r=Math.min(r,o):i=Math.max(i,o);n.steer=Cd((r&&i?0:r+i)+a||t?.steer||0,-1,1)}function D1(e){let t=Cd((Math.abs(e)-.09)/.91);return t===0?0:Math.sign(e)*t*(.57+.43*t*t)}function O1(e){if(!e?.connected||e.mapping!==`standard`)return;let{buttons:t,axes:n}=e,r=e=>Cd(((t[e]?.value??0)-.035)/.965),i=e=>!!t[e]?.pressed;return{gas:r(7),brake:r(6),steer:Number(i(15))-Number(i(14))||D1(n[0]??0),start:i(0),pause:i(9),reset:i(3),practice:i(2),hud:i(8)}}function k1(e,t,n){return Cd(2*(e-t)/(n-t)-1,-1,1)}function A1(e){let t=new Map(e.riders.map(e=>[e,{s:e.s,at:new Float32Array(_d+1).fill(NaN)}])),n=e.time;return()=>{let{time:r,player:i}=e,a=i.position===1,o,s=!1,c=!1;for(let l of e.riders){let e=t.get(l),u=e.s;for(let t=Math.max(0,Math.floor(u)+1);t<=l.s&&t<=1870;t++)e.at[t]=n+(r-n)*(t-u)/(l.s-u);if(e.s=l.s,l===i)continue;a?(!o||l.position<o.position)&&(o=l):l.position<i.position&&(!o||l.position>o.position)&&(o=l);let d=l.x-i.x;Math.abs(l.s-i.s)<2.05&&Math.abs(d)>.3&&(d<0?s=!0:c=!0)}n=r;let l=a?i:o,u=a?o:i,{at:d}=t.get(l),f=Math.floor(u.s),p=(l.s-u.s)/Math.max(1,l.v);if(l.s>u.s&&Number.isFinite(d[f])){let e=l.s>=f+1?d[f+1]:r,t=(u.s-f)/Math.min(1,l.s-f);p=r-d[f]-(e-d[f])*t}return{number:o.number,leading:a,gap:Math.max(0,p),left:s,right:c}}}function j1(e){let t=Math.max(0,Math.round(e*1e3));return Math.floor(t/6e4)+`:`+String(Math.floor(t/1e3)%60).padStart(2,`0`)+`.`+String(t%1e3).padStart(3,`0`)}function M1(e){let t=t=>e.querySelector(t),n=t(`.position`),r=t(`.place`),i=t(`.total`),a=t(`.target`),o=t(`.interval`),s=t(`.seconds`),c=t(`.fraction`),l=t(`.left`),u=t(`.right`),d,f;function p(e,t){e.textContent!==t&&(e.textContent=t)}return e=>{d!==e&&(d=e,f=A1(e),n.hidden=!!e.practice||!!e.side,p(i,`/ `+e.riders.length));let t=e.side?{left:!1,right:!1}:f();if(e.time<0||document.body.hasAttribute(`data-clean`))return;!e.practice&&!e.side&&(p(r,String(e.player.position)),p(a,`#`+t.number+(t.leading?X(`hud.behind`):X(`hud.ahead`))),a.dataset.number!==String(t.number)&&(a.dataset.number=t.number),p(o,t.gap.toFixed(3)));let m=j1(e.time);p(s,m.slice(0,-4)),p(c,m.slice(-4)),l.classList.toggle(`near`,t.left),u.classList.toggle(`near`,t.right)}}var N1=`https://openparty.io/skill.md`,P1=`blind-crest`,F1=`Blind Crest`,I1=1e5;async function L1(e){let t=new URL(N1).origin,[{createGame:n},{PreviewMotion:r}]=await Promise.all([import(t+`/sdk/game.js`),import(t+`/sdk/prediction.js`)]);if(!r)throw Error(`preview_motion_unavailable`);return Object.assign(n({...e,server:t}),{PreviewMotion:r})}var R1=e=>Math.max(0,Math.min(1,e/_d)),z1=e=>Math.min(9999,Math.round(R1(e)*1e4)),B1=e=>Math.max(0,Math.min(99,Math.floor(R1(e)*100))),V1=e=>I1-Math.round(Math.max(0,e)/100),H1=e=>e?.finished!=null&&e.progress===100&&e.score>1e4,U1=e=>Math.max(0,(I1-e.score)*100),W1=e=>X(`time.seconds`,{value:(Math.max(0,e)/1e3).toFixed(1)}),G1=e=>document.querySelector(e),K1={gas:0,brake:0,steer:0},q1=new Map,J1=document.querySelectorAll(`#touch button`),Y1,X1=-1,Z1=!1,Q=Df(),Q1=`loading`,$1=!0,e0=0,t0=0,n0=!1,r0=Af(),i0=Af(),a0=[`head`,`buffet`,`reach`,`lift`,`following`,`look`,`bump`,`time`,`sight`,`horizon`,`tilt`,`sway`];function o0(){for(let[e,t]of Q.riders.entries())Object.assign(r0.riders[e],t);for(let e of a0)r0[e]=Q[e]}function s0(){let e=t0/bf;for(let t of a0)i0[t]=r0[t]+e*(Q[t]-r0[t]);for(let[t,n]of Q.riders.entries()){let r=r0.riders[t],i=i0.riders[t];for(let t in n)i[t]=r[t]+e*(n[t]-r[t]);i.gear=n.gear,i.position=n.position}return i0}var c0=[],l0=w1(c0),u0=G1(`progress`),d0=G1(`#countdown`),f0=G1(`#count`),p0=G1(`#coach`),m0=G1(`#coach span`),h0=M1(G1(`#hud`)),g0=G1(`#hud-toggle`),_0=G1(`#online-hud`),v0=G1(`#online`),y0=G1(`#online-open`),b0=_0.querySelectorAll(`.online-row`),x0=_0.querySelector(`.online-room`),S0=_0.querySelector(`.online-rank`),C0=_0.querySelector(`.online-note`),w0=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname),T0={Victory:`result.victory`,"Second place":`result.second`,"Third place":`result.third`,"Fourth place":`result.fourth`,"Off course":`result.offCourse`,Contact:`result.contact`,"Bend clear":`result.bendClear`},E0=e=>e?T0[e]?X(T0[e]):e:``,$={match:null,view:null,phase:`offline`,key:``,attempt:null,resultMode:null};function D0(e){document.body.toggleAttribute(`data-clean`,!e),g0.setAttribute(`aria-pressed`,String(e))}function O0(){let e=document.body.hasAttribute(`data-clean`);D0(e);try{localStorage.setItem(`blind-crest:hud`,e?`on`:`off`)}catch{}}try{D0(localStorage.getItem(`blind-crest:hud`)!==`off`)}catch{}g0.onclick=()=>{O0(),g0.blur()};function k0(){let e=Q.player.s,t=X(e<710?`coach.brake`:e<915?`coach.turn`:`coach.exit`);m0.textContent!==t&&(m0.textContent=t)}function A0(){return Z1?X(Q.practice?`pause.pad.retry`:`pause.pad.restart`):matchMedia(`(any-pointer:coarse)`).matches?X(`pause.touch`):X(Q.practice?`pause.keys.retry`:`pause.keys.restart`)}function j0(){G1(`#practice kbd`).textContent=Z1?`X`:`B`,G1(`#alternate kbd`).textContent=Q.practice?Z1?`Y`:`R`:Z1?`X`:`B`,G1(`#hud-toggle kbd`).textContent=Z1?`View`:`H`,Q1===`paused`&&(G1(`#result p`).textContent=A0())}function M0(e){let t=G1(`#standings`);if(t.hidden=!e,e){t.replaceChildren();for(let{number:n,time:r}of e){let e=document.createElement(`li`);e.dataset.number=n;let i=document.createElement(`strong`);i.textContent=n?X(`standings.number`,{number:n}):X(`standings.you`);let a=document.createElement(`span`);a.textContent=X(`time.seconds`,{value:r.toFixed(3)}),e.append(i,a),t.append(e)}}}var N0=(e,t)=>{e.textContent!==t&&(e.textContent=t)};function P0(){return!!$.view?.room}function F0(e){N0(v0,e),v0.disabled=!$.match}function I0(){G1(`#launch`).disabled=!1,G1(`#practice`).disabled=!1}function L0(e,t){return t===e.me?X(`online.you`):e.room?.players.find(e=>e.id===t)?.name||X(`online.opponent`)}function R0(e){return e?H1(e)?W1(U1(e)):e.finished==null?(e.progress??0)+`%`:X(`online.retiredProgress`,{pct:e.progress??0}):`—`}function z0(e){let t=e?.room,n=e?.state,r=$.attempt,i=!!(t&&t.phase===`playing`&&n&&r&&!r.settled);if(_0.hidden===i&&(_0.hidden=!i),!i)return;let a=n.players.find(t=>t.id===e.me),o=n.players.find(t=>t.id!==e.me);N0(x0,X(`online.room`,{code:t.code}));let s=r.remote,c=Q.player,l=s?(r.displayS??c.s)-s.s:0;N0(S0,s?l>=0?`1 / 2`:`2 / 2`:``);let u=s&&r.track.received?`P2P · `+(l>=0?`+`:``)+l.toFixed(1)+` m`:X(`online.directWait`);e.status===`online`?t.paused?u=X(`online.waitingOpponent`):o?.finished!=null&&(u=X(`online.finished`)):u=X(`online.reconnecting`),N0(C0,u);let[d,f]=b0,p=Q.side<0;N0(d.querySelector(`.online-name`),(p?`#27 `:`#8 `)+X(`online.you`)),N0(f.querySelector(`.online-name`),(p?`#8 `:`#27 `)+L0(e,o?.id));let m=(e,t,n)=>{let r=n?.finished!=null,i=r?n.progress:t?B1(t.s):0;e.querySelector(`.online-track i`).style.width=i+`%`;let a=t?.brake>.2?`● `:t?.gas>.3?`▲ `:``;N0(e.querySelector(`.online-value`),r?R0(n):t?a+Math.round(t.v*3.6)+` km/h`:`—`)};m(d,c,a),m(f,s,o)}function B0(){let e=$.view,t=$.attempt;if(!e?.room||!t?.settled)return;$.resultMode=`waiting`,_0.hidden=!0,G1(`#event-name`).textContent=X(`result.onlineEvent`),G1(`h1`).textContent=t.crashed?X(`online.retired`):X(`online.finished`);let n=t.finished?W1(t.timeMs)+(t.confirmed?X(`online.waitingOpponentSuffix`):X(`online.confirmingFinish`)):X(`online.retiredAt`,{pct:t.result?.progress??t.progress})+(t.confirmed?X(`online.waitingOpponentSuffix`):X(`online.confirmingResult`));G1(`#result p`).textContent=n;let r=G1(`#standings`);r.hidden=!0,r.replaceChildren(),G1(`#record`).textContent=X(`online.room`,{code:e.room.code}),G1(`#telemetry`).textContent=``;let i=G1(`#next`),a=G1(`#alternate`);i.hidden=!0,i.disabled=!0,a.hidden=!1,a.disabled=!1,G1(`#alternate kbd`).hidden=!0,G1(`#alternate span`).textContent=X(`online.leaveRoom`)}function V0(e){let{room:t,state:n,me:r}=e;if(!t)return;$.resultMode=`ended`,_0.hidden=!0;let i=Array.isArray(n?.players)?n.players.map(e=>({...e})):[];for(let e of t.players)i.some(t=>t.id===e.id)||i.push({id:e.id,score:0,progress:0,rank:99});i.sort((e,t)=>(e.rank??99)-(t.rank??99)||t.score-e.score);let a=i.find(e=>e.id===r),o=i.find(e=>e.id!==r),s=t.winner;G1(`#event-name`).textContent=X(`result.onlineEvent`),G1(`h1`).textContent=X(s===r?`online.victory`:s===``||s==null?`online.draw`:`online.defeat`);let c;if(H1(a)&&H1(o)){let t=U1(a)-U1(o),n=W1(U1(a));c=t===0?`${n} · ${X(`online.deadHeat`)}`:`${n} · ${X(t<0?`online.ahead`:`online.behind`,{gap:W1(Math.abs(t)),name:L0(e,o.id)})}`}else c=H1(a)?X(`online.opponentRetired`,{time:W1(U1(a)),name:L0(e,o?.id),pct:o?.progress??0}):H1(o)?X(`online.iRetired`,{pct:a?.progress??0,name:L0(e,o.id),time:W1(U1(o))}):X(`online.bothRetired`,{mine:a?.progress??0,rival:o?.progress??0});G1(`#result p`).textContent=c;let l=G1(`#standings`);l.hidden=!1,l.replaceChildren();for(let t of i){let n=document.createElement(`li`);n.dataset.number=t.id===r?`0`:`8`;let i=document.createElement(`strong`);i.textContent=L0(e,t.id);let a=document.createElement(`span`);a.textContent=R0(t),n.append(i,a),l.append(n)}G1(`#record`).textContent=X(`online.room`,{code:t.code}),G1(`#telemetry`).textContent=``;let u=G1(`#next`),d=G1(`#alternate`),f=t.players.find(e=>e.id===r),p=t.players.filter(e=>e.id!==r);u.hidden=!1,u.disabled=!1,e.host?(u.textContent=X(`result.again`),u.disabled=!p.length||!p.every(e=>e.ready)):u.textContent=f?.ready?X(`online.cancelReady`):X(`online.readyRematch`),d.hidden=!1,d.disabled=!1,G1(`#alternate kbd`).hidden=!0,G1(`#alternate span`).textContent=X(`online.leaveRoom`)}function H0(){let e=$.attempt;if(!e||e.settled)return;let t=!Q.practice&&!!Q.standings&&!!Q.player.finish;if(e.settled=!0,e.finished=t,e.crashed=!t,t){let t=Math.max(1,e.startElapsed+Q.player.finish*1e3);e.timeMs=t,e.result={score:Math.max(e.score,V1(t)),progress:100}}else e.result={score:Math.max(e.score,z1(Q.player.s)),progress:Math.max(e.progress,B1(Q.player.s))}}function U0(){let e=$.attempt,t=$.view;if(!e?.result||!t?.room||t.room.phase!==`playing`||e.confirmed||!t.canAct)return;let n=performance.now();e.sentAt&&n-e.sentAt<1500||$.match?.report(e.result.score,e.result.progress,!0)&&(e.sentAt=n)}function W0(){let e=$.attempt,t=$.view;if(!e||e.settled||t?.room?.phase!==`playing`||t.room.paused||t.status!==`online`)return;let n=performance.now();Q1===`play`&&t.canAct&&av(n),e.settled||up($.match?.client,Q.player,Q1===`play`?K1.steer:0,Q.time)}var G0=Df().rivals.map(e=>({...e,s:-1e3}));function K0(e,t=!1){if(!Q.side)return e;let n=$.attempt?.remote,r=Q.side<0?0:1,i=G0.map((i,a)=>fp(i,a===r&&!t?e.player:a===1-r?n:null));return{...e,side:Q.side,remote:n,rivals:i}}function q0(e){let{room:t,state:n,me:r}=e,i=performance.now(),a=n.players.find(e=>e.id===r),o=t.players[0].id===r?-1:1,s={key:`${t.code}/${t.round}/${n.seed}/${r}`,settled:!1,confirmed:a?.finished!=null,finished:!1,crashed:!1,score:Math.max(0,a?.score??0),progress:Math.max(0,a?.progress??0),result:null,track:pp($.match.PreviewMotion,o),remote:null,sentAt:0,startElapsed:Math.max(0,n.elapsed??0),timeMs:0};$.attempt=s,$.key=s.key,$.resultMode=null,q1.clear();for(let e of J1)e.classList.remove(`active`);if(t0=0,n0=!1,Q=Df(o),s.confirmed){s.settled=!0,s.finished=H1(a),s.crashed=!s.finished,s.timeMs=s.finished?U1(a):0,Q0(`end`,i);return}let c=-(n.elapsed??-3e3);c>0?(Q0(`countdown`,i),e0=i+c,ev(Math.max(1,Math.min(3,Math.ceil(c/1e3))))):(Q=Af(o),Q0(`play`,i),e0=i,l0.start())}function J0(e){let t=$.phase;$.view=e,(e.room?.phase!==`playing`||e.room.paused)&&(clearInterval($.timer),$.timer=null);let{room:n,state:r}=e;if(!n){if(t!==`offline`){$.phase=`offline`,$.attempt=null,$.key=``,$.resultMode=null,_0.hidden=!0,q1.clear();for(let e of J1)e.classList.remove(`active`);t0=0,n0=!1,Q=Df(),Q0(`ready`)}I0(),F0(X(`online.play`))}else if(n.phase===`waiting`){let e=t!==`waiting`||Q1!==`ready`;if($.phase=`waiting`,$.attempt=null,$.key=``,$.resultMode=null,_0.hidden=!0,e){q1.clear();for(let e of J1)e.classList.remove(`active`);t0=0,n0=!1,Q=Df(),Q0(`ready`)}G1(`#launch`).disabled=!0,G1(`#practice`).disabled=!0,F0(X(`online.room`,{code:n.code}))}else if(n.phase===`playing`&&r&&Array.isArray(r.players)){I0(),$.phase=`playing`;let t=`${n.code}/${n.round}/${r.seed}/${e.me}`;$.key===t&&$.attempt||q0(e),n.paused||($.timer??=setInterval(W0,40));let i=$.attempt,a=r.players.find(t=>t.id===e.me);a&&(a.finished!=null&&!i.confirmed&&(i.confirmed=!0,i.settled||(i.settled=!0,i.finished=H1(a),i.crashed=!i.finished,i.timeMs=i.finished?U1(a):0)),i.score=Math.max(i.score,a.score||0),i.progress=Math.max(i.progress,a.progress||0)),i.settled&&Q1!==`end`?Q0(`end`):i.settled&&B0(),z0(e),U0()}else n.phase===`ended`&&($.phase=`ended`,$.resultMode=`ended`,$.attempt&&($.attempt.settled=!0,$.attempt.confirmed=!0),Q1===`end`?V0(e):Q0(`end`))}function Y0(e){G1(`#event-name`).textContent=Q.practice?X(`result.bendPractice`):X(`result.brand`),G1(`h1`).textContent=E0(Q.result)||X(`paused`),G1(`#result p`).textContent=e?A0():bh(Q),M0(Q.standings),G1(`#record`).textContent=n0?yh(Q.practice?`bend`:`race`,Q.practiceTime??Q.player.finish):``,G1(`#telemetry`).textContent=e||n0&&!Q.practice?``:xh(Q),G1(`#next`).hidden=!1,G1(`#next`).disabled=!1,G1(`#next`).textContent=e?X(`result.resume`):Q.practice?X(`result.retryBend`):X(`result.again`),G1(`#alternate`).hidden=!1,G1(`#alternate kbd`).hidden=!1,G1(`#alternate span`).textContent=Q.practice?X(`result.raceMenu`):X(`practice`)}function X0(){gh();let e=G1(`#lang`);if(e&&e.value!==ph()&&(e.value=ph()),$.match?.client.setLocale(ph()),v0.hasAttribute(`data-unavailable`)&&(v0.title=X(`online.unavailable`)),j0(),p0.hidden||k0(),Q1===`paused`||Q1===`end`){let e=$.view?.room;Q1===`end`&&e?.phase===`ended`?V0($.view):Q1===`end`&&e?.phase===`playing`&&$.attempt?.settled?B0():(Y0(Q1===`paused`),j0())}$.view?.room?.phase===`waiting`?F0(X(`online.room`,{code:$.view.room.code})):$.view?.room||F0(X(`online.play`)),$.phase===`playing`&&z0($.view)}function Z0(){let e=G1(`#lang`);for(let{code:t,label:n}of ch){let r=document.createElement(`option`);r.value=t,r.lang=t,r.textContent=n,e.append(r)}e.value=ph(),document.documentElement.lang=ph(),gh(),e.onchange=()=>mh(e.value),hh(()=>X0()),$.match||(v0.textContent=X(`online.play`))}function Q0(e,t=performance.now()){if(e===`end`&&$.view?.room?.phase===`playing`&&Q.result&&$.attempt&&!$.attempt.settled&&H0(),(e===`countdown`||e===`play`&&Q1!==`countdown`)&&o0(),Q1=e,n0=Q1===`end`&&(!!Q.standings||!!Q.practiceTime),n0&&t0>=.005555555555555556&&(o0(),t0=0),document.body.className=e,document.body.classList.toggle(`finished`,n0),G1(`#intro`).hidden=Q1!==`ready`,p0.hidden=!Q.practice||Q1!==`play`&&Q1!==`countdown`,p0.hidden||k0(),d0.hidden=!0,G1(`#result`).hidden=Q1!==`paused`&&Q1!==`end`,Q1!==`play`&&Q1!==`countdown`){q1.clear();for(let e of J1)e.classList.remove(`active`);l0.stop(n0?.32:.038)}if(Q1===`paused`||Q1===`end`){let e=Q1===`paused`;Q.side||Y0(e),j0();let t=$.view?.room;!e&&t?.phase===`ended`?V0($.view):!e&&t?.phase===`playing`&&$.attempt?.settled&&B0()}$1=!0,e0=t}function $0(){Q1===`loading`||P0()||(Q=Df(),t0=0,Q0(`ready`))}function ev(e){d0.dataset.count=e,f0.textContent=e||X(`count.go`),d0.hidden=!1,l0.signal(e===0,Q)}function tv(e=!1){if(!P0()){if((Q1===`end`||e)&&$0(),Q1===`ready`){e&&(Q=Mf()),Q0(`countdown`);let t=e?2:3;ev(t),e0=performance.now()+t*1e3}else Q1===`paused`&&(l0.start(),Q0(`play`))}}function nv(){P0()||tv(Q1===`end`&&Q.practice)}function rv(){if(!P0()&&(Q1===`ready`||Q1===`paused`||Q1===`end`||Q1===`play`&&Q.practice)){let e=Array.from(q1).find(([,e])=>e===`gas`);tv(!0),e&&q1.set(...e)}}function iv(e){Q.time<0&&e0-e<1e3&&(t0=kf(Q,1+(e-e0)/1e3,o0),$1=!0,l0.update(K0(Q,!0)));let t=Math.max(0,Math.ceil((e0-e)/1e3));t>=Number(d0.dataset.count)||(t===0&&(Q0(`play`,e0),l0.start()),ev(t))}function av(e){if(Q1===`countdown`&&iv(e),!(Q1!==`play`||e<=e0)){for(t0+=+Math.min((e-e0)/1e3,.25),e0=e,E1(q1,Y1,K1);t0>=.005555555555555556&&!Q.result;)t0<.011111111111111112&&o0(),ep(Q,K1),t0-=bf;Q.result&&Q0(`end`,e)}}function ov(e){let t=Math.min(1.6,(e-e0)/1e3),n=Math.max(0,t-.4)/1.2,r=(Q.practiceTime??Q.player.finish)+t-1.2*n**3*(1-.5*n);for(;Q.time+bf<=r;)Q.time+.011111111111111112>r&&o0(),ap(Q);t0=Math.max(0,r-Q.time),n0=t<1.6,l0.update(K0(Q,!0)),$1=!0}function sv(e,t,n){(t!=null||q1.has(e))&&(t===`gas`&&(Q1===`ready`||Q1===`paused`)?(tv(),Q1===`play`&&(e0=n)):av(n),t!=null&&(Q1===`countdown`||Q1===`play`)?q1.set(e,t===`left`?-1:t===`right`?1:t):q1.delete(e))}function cv(){P0()||(Q1===`countdown`?$0():Q1===`play`&&Q0(`paused`))}function lv(e){Z1!==e&&(Z1=e,document.body.toggleAttribute(`data-pad`,e),j0())}function uv(){if(X1<0||document.hidden||!document.hasFocus())return;let e=Y1;if(Y1=O1(navigator.getGamepads()[X1]),!Y1){X1=-1,Z1&&cv(),lv(!1);return}let t=Y1.start&&!e?.start||Y1.gas>.15&&!(e?.gas>.15),n=Y1.practice&&!e?.practice,r=Y1.pause&&!e?.pause,i=Y1.reset&&!e?.reset,a=Y1.hud&&!e?.hud;(t||r||n||i||a||Y1.steer||Y1.brake)&&lv(!0),a&&O0(),i?$0():n?rv():r&&(Q1===`play`||Q1===`countdown`)?cv():(r||t)&&nv()}addEventListener(`gamepadconnected`,e=>{e.gamepad.mapping===`standard`&&(X1=e.gamepad.index,Y1=void 0,lv(!0))}),addEventListener(`keydown`,e=>{if(e.target instanceof HTMLElement&&e.target.closest(`input,textarea,select,[contenteditable]`))return;let t=e.code===`Enter`||e.code===`Space`;if(!(t&&e.target instanceof HTMLButtonElement)&&((e.code in T1||t)&&e.preventDefault(),!e.repeat)){if(e.code!==`KeyH`||e.ctrlKey||e.metaKey||e.altKey||(lv(!1),O0()),(t||e.code in T1||e.code===`KeyR`||e.code===`KeyB`)&&lv(!1),e.code===`KeyB`&&rv(),e.code===`KeyR`){let t=Array.from(q1).find(([,e])=>e===`gas`);$0(),t&&sv(t[0],`gas`,e.timeStamp)}(e.code===`Escape`||e.code===`KeyP`)&&(Q1===`paused`?tv():cv()),t&&nv(),e.code in T1&&sv(e.code,T1[e.code],e.timeStamp)}}),addEventListener(`keyup`,e=>sv(e.code,null,e.timeStamp)),addEventListener(`blur`,()=>{P0()||cv()}),addEventListener(`resize`,()=>$1=!0),G1(`#launch`).onclick=nv,G1(`#next`).onclick=()=>{$.resultMode&&$.view?.room?.phase===`ended`?$.view.host?$.match?.rematch():$.match?.client.ready():$.resultMode||nv()},G1(`#practice`).onclick=rv,G1(`#alternate`).onclick=()=>{$.resultMode&&$.view?.room?$.match?.leave():Q.practice?$0():rv()},v0.onclick=()=>$.match?.open(),y0.onclick=()=>{$.match?.open(),y0.blur()},G1(`#pause`).onclick=cv;for(let e of J1){let t=e.dataset.control,n=t===`left`||t===`right`;e.onpointerdown=n=>{lv(!1),e.setPointerCapture(n.pointerId),e.classList.add(`active`),sv(n.pointerId,t,n.timeStamp)},n&&(e.onpointermove=e=>{if(!q1.has(e.pointerId))return;let t=J1[0].getBoundingClientRect(),n=J1[1].getBoundingClientRect(),r=k1(e.clientX,t.x+t.width/2,n.x+n.width/2);sv(e.pointerId,r,e.timeStamp),J1[0].classList.toggle(`active`,r<-.05),J1[1].classList.toggle(`active`,r>.05)}),e.onlostpointercapture=t=>{if(sv(t.pointerId,null,t.timeStamp),e.classList.remove(`active`),n)for(let e=0;e<2;e++)J1[e].classList.remove(`active`)}}async function dv(){try{let e=await L1({game:P1,title:F1,mode:`race`,kind:`pvp`,maxPlayers:2,rules:{seconds:60},quality:!1,inviteURL:location.pathname,listed:!w0,locale:ph(),render:J0});$.match=e,e.client.on(`preview`,({id:e,data:t})=>{let n=$.view,r=$.attempt;r&&!r.settled&&n.room?.phase===`playing`&&!n.room.paused&&e!==n.me&&n.room.players.some(t=>t.id===e)&&r.track.push(t,performance.now())}),v0.disabled=!1,v0.title=``,v0.removeAttribute(`data-unavailable`),window.__blindCrestOnline=e,e.client.on(`registration`,e=>{e.ok||console.warn(`[OpenParty] Not listed in the public catalog: `+e.message)})}catch(e){v0.disabled=!0,v0.setAttribute(`data-unavailable`,``),v0.title=X(`online.unavailable`),console.warn(`[OpenParty] Online multiplayer unavailable; single-player remains available.`,e)}}os.onProgress=(e,t,n)=>u0.value=67*t/n;async function fv(){let e=await ih(),{scene:t,renderer:n,render:r,bike:i,camera:a}=ah(G1(`#game`),e),o=async e=>{u0.value=e,await new Promise(requestAnimationFrame)};await o(71);let s=new Nn;t.add(s);let c=Zh(s,e),l=e_(s,e,c0);await o(82),T_(s,e),s.name=`terrain`;let u=await C1(t,i,e,n,Q);await o(90),Fp(t),Zm(n,t,s,e.sky),await n.compileAsync(t,a),t.traverse(e=>{if(!e.isMesh||e.material.transparent||!e.layers.isEnabled(3))return;let t=n.properties.get(e.material).currentProgram;t&&(e.renderOrder=t.id)});function d(e){let t=u(e);c(e,t),l(e),r(e)}let f=Af(),p=f.rivals.map(e=>e.s-f.player.s);f.time=-1;for(let e of[1230,570,196,17,0]){f.player.s=e;for(let[t,n]of f.rivals.entries())n.s=e+p[t];d(f),await o(u0.value+1.8)}Q0(`ready`),dv();let m=e0,h=e=>{let t=Math.max(0,(e-m)/1e3);m=e,uv();let n=$.view?.room,r=!!(n?.phase===`playing`&&$.attempt),i=r&&($.view.status!==`online`||n.paused||n.phase!==`playing`);r&&(e=performance.now()),r&&i&&Q1===`countdown`&&(e0+=t*1e3),n0&&ov(e),(Q1===`play`||Q1===`countdown`)&&(r&&Q1===`play`&&(i||!$.view.canAct)?e0=e:av(e)),Q1===`play`&&(Q.practice&&k0(),l0.update(K0(Q,!0)),$1=!0);let a=$1&&(Q1===`play`||Q1===`countdown`||n0)?s0():Q;if(r){let t=$.attempt;$1&&!i&&(t.displayS=a.player.s,t.remote=t.track.read(e,a.time,a.player)),$.attempt?.result&&!$.attempt.confirmed&&U0()}$.phase===`playing`&&z0($.view),$1&&((Q1===`play`||Q1===`countdown`)&&h0(Q),d(K0(a)),$1=!1,G1(`#load`).hidden=!0),requestAnimationFrame(h)};requestAnimationFrame(h)}Z0(),fv().catch(e=>{G1(`#load small`).textContent=X(`load.failed`,{message:e.message}),console.error(e)});