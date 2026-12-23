(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=`attached`,r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,ee=1029,te=1030,ne=1031,re=1033,ie=33776,j=33777,ae=33778,oe=33779,se=35840,ce=35841,le=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37488,he=37489,ge=37490,_e=37491,ve=37808,ye=37809,be=37810,xe=37811,Se=37812,Ce=37813,we=37814,Te=37815,Ee=37816,et=37817,tt=37818,nt=37819,rt=37820,it=37821,at=36492,ot=36494,st=36495,ct=36283,lt=36284,ut=36285,M=36286,dt=2300,ft=2301,pt=2302,N=2303,mt=2400,ht=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=35048,Tt=2e3;function Et(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function en(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nn(){let e=tn(`canvas`);return e.style.display=`block`,e}var rn={};function an(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function on(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in rn||(rn[t]=!0,P(...e))}function cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function gn(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log2(e))}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Cn={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:gn,euclideanModulo:_n,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:vn,damp:function(e,t,n,r){return vn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(_n(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pn},radToDeg:function(e){return e*mn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:yn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:P(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Sn,denormalize:xn},I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(En.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(En.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tn.copy(this).projectOnVector(e),this.sub(Tn)}reflect(e){return this.sub(Tn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tn=new L,En=new wn,er=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(tr.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(tr.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tr=new er,nr=new er().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rr=new er().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ir=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=or(e.r),e.g=or(e.g),e.b=or(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:nr,fromXYZ:rr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:nr,fromXYZ:rr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function ar(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function or(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var sr,cr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=tn(`canvas`)),sr.width=e.width,sr.height=e.height;let t=sr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ar(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ar(t[e]/255)*255):t[e]=ar(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},lr=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(dr(r[t].image)):e.push(dr(r[t]))}else e=dr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function dr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?cr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var fr=0,pr=new L,mr=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=hn(),this.name=``,this.source=new ur(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new er,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pr).x}get height(){return this.source.getSize(pr).y}get depth(){return this.source.getSize(pr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mr.DEFAULT_IMAGE=null,mr.DEFAULT_MAPPING=300,mr.DEFAULT_ANISOTROPY=1;var hr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this.w=gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this.w=gn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hr(0,0,e,t),this.scissorTest=!1,this.viewport=new hr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class extends gr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends mr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yr=class extends mr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},br=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),i=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cr,e,wr)}lookAt(e,t,n){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Tr.crossVectors(n,ei),Tr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Tr.crossVectors(n,ei)),Tr.normalize(),Er.crossVectors(ei,Tr),r[0]=Tr.x,r[4]=Er.x,r[8]=ei.x,r[1]=Tr.y,r[5]=Er.y,r[9]=ei.y,r[2]=Tr.z,r[6]=Er.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],re=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*re,i[8]=a*C+o*D+s*ee+c*ie,i[12]=a*w+o*O+s*te+c*j,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*re,i[9]=l*C+u*D+d*ee+f*ie,i[13]=l*w+u*O+d*te+f*j,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*re,i[10]=p*C+m*D+h*ee+g*ie,i[14]=p*w+m*O+h*te+g*j,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*re,i[11]=_*C+v*D+y*ee+b*ie,i[15]=_*w+v*O+y*te+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(r[0],r[1],r[2]).length(),o=xr.set(r[4],r[5],r[6]).length(),s=xr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Sr.copy(this);let c=1/a,l=1/o,u=1/s;return Sr.elements[0]*=c,Sr.elements[1]*=c,Sr.elements[2]*=c,Sr.elements[4]*=l,Sr.elements[5]*=l,Sr.elements[6]*=l,Sr.elements[8]*=u,Sr.elements[9]*=u,Sr.elements[10]*=u,t.setFromRotationMatrix(Sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new L,Sr=new br,Cr=new L(0,0,0),wr=new L(1,1,1),Tr=new L,Er=new L,ei=new L,ti=new br,ni=new wn,ri=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ti.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ti,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ni.setFromEuler(this),this.setFromQuaternion(ni,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER=`XYZ`;var ii=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ai=0,oi=new L,si=new wn,ci=new br,li=new L,ui=new L,di=new L,fi=new wn,pi=new L(1,0,0),mi=new L(0,1,0),hi=new L(0,0,1),gi={type:`added`},_i={type:`removed`},vi={type:`childadded`,child:null},yi={type:`childremoved`,child:null},bi=!0,xi=!0,Si=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new ri,r=new wn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new br},normalMatrix:{value:new er}}),this.matrix=new br,this.matrixWorld=new br,this.matrixAutoUpdate=bi,this.matrixWorldAutoUpdate=xi,this.matrixWorldNeedsUpdate=!1,this.layers=new ii,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(pi,e)}rotateY(e){return this.rotateOnAxis(mi,e)}rotateZ(e){return this.rotateOnAxis(hi,e)}translateOnAxis(e,t){return oi.copy(e).applyQuaternion(this.quaternion),this.position.add(oi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pi,e)}translateY(e){return this.translateOnAxis(mi,e)}translateZ(e){return this.translateOnAxis(hi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?li.copy(e):li.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ui,li,this.up):ci.lookAt(li,ui,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),si.setFromRotationMatrix(ci),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(F(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,e,di),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,fi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){sn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){sn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xi=e}};Si.DEFAULT_UP=new L(0,1,0);var Ci=class extends Si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},wi={type:`move`},Ti=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ei={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ea={h:0,s:0,l:0},ta={h:0,s:0,l:0};function na(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var R=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ir.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ir.workingColorSpace){return this.r=e,this.g=t,this.b=n,ir.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ir.workingColorSpace){if(e=_n(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=na(i,r,e+1/3),this.g=na(i,r,e),this.b=na(i,r,e-1/3)}return ir.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Ei[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return ir.workingToColorSpace(ra.copy(this),e),Math.round(gn(ra.r*255,0,255))*65536+Math.round(gn(ra.g*255,0,255))*256+Math.round(gn(ra.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ir.workingColorSpace){ir.workingToColorSpace(ra.copy(this),t);let n=ra.r,r=ra.g,i=ra.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ir.workingColorSpace){return ir.workingToColorSpace(ra.copy(this),t),e.r=ra.r,e.g=ra.g,e.b=ra.b,e}getStyle(e=vt){ir.workingToColorSpace(ra.copy(this),e);let t=ra.r,n=ra.g,r=ra.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ea),this.setHSL(ea.h+e,ea.s+t,ea.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ea),e.getHSL(ta),ea.s===0&&(ea.h=ta.h),ta.s===0&&(ta.h=ea.h);let n=vn(ea.h,ta.h,t),r=vn(ea.s,ta.s,t),i=vn(ea.l,ta.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ra=new R;R.NAMES=Ei;var ia=class extends Si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=new L,oa=new L,sa=new L,ca=new L,la=new L,ua=new L,da=new L,fa=new L,pa=new L,ma=new L,ha=new hr,ga=new hr,_a=new hr,va=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),aa.subVectors(e,t),r.cross(aa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){aa.subVectors(r,t),oa.subVectors(n,t),sa.subVectors(e,t);let a=aa.dot(aa),o=aa.dot(oa),s=aa.dot(sa),c=oa.dot(oa),l=oa.dot(sa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ca)!==null&&ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ca)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ca.x),s.addScaledVector(a,ca.y),s.addScaledVector(o,ca.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ha.setScalar(0),ga.setScalar(0),_a.setScalar(0),ha.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ha,i.x),a.addScaledVector(ga,i.y),a.addScaledVector(_a,i.z),a}static isFrontFacing(e,t,n,r){return aa.subVectors(n,t),oa.subVectors(e,t),aa.cross(oa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return aa.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),aa.cross(oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;la.subVectors(r,n),ua.subVectors(i,n),fa.subVectors(e,n);let s=la.dot(fa),c=ua.dot(fa);if(s<=0&&c<=0)return t.copy(n);pa.subVectors(e,r);let l=la.dot(pa),u=ua.dot(pa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(la,a);ma.subVectors(e,i);let f=la.dot(ma),p=ua.dot(ma);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ua,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return da.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(da,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(la,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ya=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xa):xa.fromBufferAttribute(r,t),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(no),ro.subVectors(this.max,no),Ca.subVectors(e.a,no),wa.subVectors(e.b,no),Ta.subVectors(e.c,no),!so(oo,Ca,wa,Ta,ro)))return!1;Ea.subVectors(wa,Ca),eo.subVectors(Ta,wa),to.subVectors(Ca,Ta);let t=[0,-Ea.z,Ea.y,0,-eo.z,eo.y,0,-to.z,to.y,Ea.z,0,-Ea.x,eo.z,0,-eo.x,to.z,0,-to.x,-Ea.y,Ea.x,0,-eo.y,eo.x,0,-to.y,to.x,0];return so(t,Ca,wa,Ta,ro)?(io.crossVectors(Ea,eo),t=[io.x,io.y,io.z],so(t,Ca,wa,Ta,ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ba=[new L,new L,new L,new L,new L,new L,new L,new L],xa=new L,Sa=new ya,Ca=new L,wa=new L,Ta=new L,Ea=new L,eo=new L,to=new L,no=new L,ro=new L,io=new L,ao=new L,oo=[1,0,0,0,1,0,0,0,1];function so(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ao.fromArray(e,a);let o=i.x*Math.abs(ao.x)+i.y*Math.abs(ao.y)+i.z*Math.abs(ao.z),s=t.dot(ao),c=n.dot(ao),l=r.dot(ao);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var co=new L,lo=new I,uo=0,fo=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix4(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyNormalMatrix(e),this.setXYZ(t,co.x,co.y,co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.transformDirection(e),this.setXYZ(t,co.x,co.y,co.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.round(e*t)}},po=class extends fo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mo=class extends fo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},z=class extends fo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ho=new ya,go=new L,_o=new L,vo=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ho.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(go,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(_o)),this.expandByPoint(go.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yo=0,bo=new br,xo=new Si,So=new L,Co=new ya,wo=new ya,To=new L,Eo=new L,es=new L,ts=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Et(e)?mo:po)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new er().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bo.makeRotationFromQuaternion(e),this.applyMatrix4(bo),this}rotateX(e){return bo.makeRotationX(e),this.applyMatrix4(bo),this}rotateY(e){return bo.makeRotationY(e),this.applyMatrix4(bo),this}rotateZ(e){return bo.makeRotationZ(e),this.applyMatrix4(bo),this}translate(e,t,n){return bo.makeTranslation(e,t,n),this.applyMatrix4(bo),this}scale(e,t,n){return bo.makeScale(e,t,n),this.applyMatrix4(bo),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Co.min),es.addVectors(this.boundingBox.max,Co.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(es)):(this.boundingBox.expandByPoint(Co.min),this.boundingBox.expandByPoint(Co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(Co.min,wo.min),es.addVectors(Co.max,wo.max),Co.expandByPoint(Eo),Co.expandByPoint(es)):(Co.expandByPoint(wo.min),Co.expandByPoint(wo.max))}Co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)To.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(To));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)To.fromBufferAttribute(a,t),o&&(So.fromBufferAttribute(e,t),To.add(So)),r=Math.max(r,n.distanceToSquared(To))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)To.fromBufferAttribute(e,t),To.normalize(),e.setXYZ(t,To.x,To.y,To.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fo(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ns=new L,rs=new L,is=new er,as=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new R().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=new L,ls=new L,us=new L,ds=new L,fs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ls.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(ls);let i=e.distanceTo(t)*.5,a=-this.direction.dot(us),o=ds.dot(this.direction),s=-ds.dot(us),c=ds.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ls).addScaledVector(us,d),f}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),r=cs.dot(cs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let re=S/w,ie=C/w,j=1/w,ae=T-re*D,oe=E-ie*D,se=O-re*A,ce=k-ie*A,le=ee-re*ne,ue=te-ie*ne,de=le*ce-ue*se,fe=ae*ue-oe*le,pe=se*oe-ce*ae;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=j*(de*D+fe*A+pe*ne);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ms=new br,hs=new fs,gs=new vo,_s=new L,vs=new L,ys=new L,bs=new L,xs=new L,Ss=new L,Cs=new L,ws=new I,Ts=new I,Es=new I,ec=new hr,tc=new hr,nc=new L,rc=new L,ic=class extends Si{constructor(e=new ts,t=new ps){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){tc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ec.fromBufferAttribute(a[e],t),o?tc.addScaledVector(ec,r):tc.addScaledVector(ec.sub(n),r))}n.add(tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(i),hs.copy(e.ray).recast(e.near),gs.containsPoint(hs.origin)===!1&&(hs.intersectSphere(gs,_s)===null||hs.origin.distanceToSquared(_s)>(e.far-e.near)**2)||(ms.copy(i).invert(),hs.copy(e.ray).applyMatrix4(ms),(n.boundingBox===null||hs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ac(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rc.copy(s),rc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rc);return c<n.near||c>n.far?null:{distance:c,point:rc.clone(),object:e}}function oc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vs),e.getVertexAttribute(`position`,c,ys),e.getVertexAttribute(`position`,l,bs);let u=ac(e,t,n,r,vs,ys,bs,nc);if(u){let t=new L;va.getBarycoord(nc,vs,ys,bs,t),i&&(e.getVertexAttribute(`uv`,s,ws),e.getVertexAttribute(`uv`,c,Ts),e.getVertexAttribute(`uv`,l,Es),u.uv=new I().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ws),e.getVertexAttribute(`uv1`,c,Ts),e.getVertexAttribute(`uv1`,l,Es),u.uv1=new I().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z)),o&&(e.getVertexAttribute(`normal`,s,xs),e.getVertexAttribute(`normal`,c,Ss),e.getVertexAttribute(`normal`,l,Cs),u.normal=new L().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};va.getNormal(vs,ys,bs,n.normal),u.face=n,u.barycoord=t}return u}var sc=new hr,cc=new hr,lc=new hr,uc=new hr,dc=new hr,fc=new L,pc=new vo,mc=new br,hc=new fs,gc=class extends ic{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=n,this.bindMatrix=new br,this.bindMatrixInverse=new br,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ya),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(r),e.ray.intersectsSphere(pc)!==!1&&(mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc),this.boundingBox===null||hc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,hc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(dc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,dc),n.x=dc.x,n.y=dc.y,n.z=dc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new hr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():P(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cc.fromBufferAttribute(r.attributes.skinIndex,e),lc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(sc.copy(t),t.set(0,0,0,0)):(sc.set(t.x,t.y,t.z,1),t.set(0,0,0)),sc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=lc.getComponent(e);if(r!==0){let i=cc.getComponent(e);uc.copy(sc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(uc,r)}}return t.isVector4&&(t.w=sc.w),t.applyMatrix4(this.bindMatrixInverse)}},_c=class extends Si{constructor(){super(),this.isBone=!0,this.type=`Bone`}},vc=class extends mr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yc=new br,bc=new br,xc=class e{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){P(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new br)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new br;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:bc;yc.multiplyMatrices(i,t[r]),yc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vc(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(P(`Skeleton: No bone found with UUID:`,r),i=new _c),this.bones.push(i),this.boneInverses.push(new br().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Sc=class extends fo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cc=new br,wc=new br,Tc=[],Ec=new ya,el=new br,tl=new ic,nl=new vo,rl=class extends ic{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,el)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ya),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cc),Ec.copy(e.boundingBox).applyMatrix4(Cc),this.boundingBox.union(Ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cc),nl.copy(e.boundingSphere).applyMatrix4(Cc),this.boundingSphere.union(nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(n),e.ray.intersectsSphere(nl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cc),wc.multiplyMatrices(n,Cc),tl.matrixWorld=wc,tl.raycast(e,Tc);for(let e=0,n=Tc.length;e<n;e++){let n=Tc[e];n.instanceId=i,n.object=this,t.push(n)}Tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vc(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},il=new vo,al=new I(.5,.5),ol=new L,sl=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),il.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),il.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(il)}intersectsSprite(e){return il.center.set(0,0,0),il.radius=.7071067811865476+al.distanceTo(e.center),il.applyMatrix4(e.matrixWorld),this.intersectsSphere(il)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ol.x=r.normal.x>0?e.max.x:e.min.x,ol.y=r.normal.y>0?e.max.y:e.min.y,ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cl=new br,ll=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sl),n[e].setFromProjectionMatrix(cl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ul=class extends mr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends mr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends dl{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends mr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ml=class e extends ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new z(c,3)),this.setAttribute(`normal`,new z(l,3)),this.setAttribute(`uv`,new z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hl=class e extends ts{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new z(o,3)),this.setAttribute(`normal`,new z(s,3)),this.setAttribute(`uv`,new z(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gl=class e extends ts{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new z(a,3)),this.setAttribute(`normal`,new z(o,3)),this.setAttribute(`uv`,new z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_l=class e extends ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new z(u,3)),this.setAttribute(`normal`,new z(d,3)),this.setAttribute(`uv`,new z(f,2));function _(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vl=class e extends _l{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class e extends ts{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new z(i,3)),this.setAttribute(`normal`,new z(i.slice(),3)),this.setAttribute(`uv`,new z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){P(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new br;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xl=class extends bl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sl=class extends xl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Cl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wl=new L,Tl=new L,El=new Cl,eu=new Cl,tu=new Cl,nu=class extends bl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Tl.subVectors(r[0],r[1]).add(r[0]),c=Tl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),El.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),eu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),tu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(El.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),eu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),tu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(El.calc(s),eu.calc(s),tu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function iu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function au(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ou=class extends bl{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(au(e,r.x,i.x,a.x,o.x),au(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},su=class extends bl{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(au(e,r.x,i.x,a.x,o.x),au(e,r.y,i.y,a.y,o.y),au(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cu=class extends bl{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends bl{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends bl{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(iu(e,r.x,i.x,a.x),iu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends bl{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(iu(e,r.x,i.x,a.x),iu(e,r.y,i.y,a.y),iu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends bl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ru(o,s.x,c.x,l.x,u.x),ru(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:nu,CubicBezierCurve:ou,CubicBezierCurve3:su,EllipseCurve:xl,LineCurve:cu,LineCurve3:lu,QuadraticBezierCurve:uu,QuadraticBezierCurve3:du,SplineCurve:fu}),mu=class extends bl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hu=class extends mu{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cu(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new uu(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ou(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gu=class extends hu{constructor(e){super(e),this.uuid=hn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hu().fromJSON(n))}return this}};function _u(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Tu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bu(a,o,n,s,c,l,0),o}function vu(e,t,n,r,i){let a;if(i===Sd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yd(i/r|0,e[i],e[i+1],a);return a&&dd(a,a.next)&&(bd(a),a=a.next),a}function yu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(dd(n,n.next)||ud(n.prev,n,n.next)===0)){if(bd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&rd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Su(e,r,i,a):xu(e))t.push(c.i,e.i,l.i),bd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Cu(yu(e),t),bu(e,t,n,r,i,a,2)):o===2&&wu(e,t,n,r,i,a):bu(yu(e),t,n,r,i,a,1);break}}}function xu(e){let t=e.prev,n=e,r=e.next;if(ud(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&cd(i,s,a,c,o,l,m.x,m.y)&&ud(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Su(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ud(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ad(p,m,t,n,r),v=ad(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cd(s,u,c,d,l,f,y.x,y.y)&&ud(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cd(s,u,c,d,l,f,b.x,b.y)&&ud(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cd(s,u,c,d,l,f,y.x,y.y)&&ud(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cd(s,u,c,d,l,f,b.x,b.y)&&ud(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!dd(r,i)&&fd(r,n,n.next,i)&&gd(r,i)&&gd(i,r)&&(t.push(r.i,n.i,i.i),bd(n),bd(n.next),n=e=i),n=n.next}while(n!==e);return yu(n)}function wu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ld(o,e)){let s=vd(o,e);o=yu(o,o.next),s=yu(s,s.next),bu(o,t,n,r,i,a,0),bu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(od(o))}i.sort(Eu);for(let e=0;e<i.length;e++)n=ed(i[e],n);return n}function Eu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ed(e,t){let n=td(e,t);if(!n)return t;let r=vd(n,e);return yu(r,r.next),yu(n,n.next)}function td(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(dd(e,n))return n;do{if(dd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function nd(e,t){return ud(e.prev,e,t.prev)<0&&ud(t.next,e,e.next)<0}function rd(e,t,n,r){let i=e;do i.z===0&&(i.z=ad(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,id(i)}function id(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ad(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function od(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sd(e,t,n,r,i,a,o,s)}function ld(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hd(e,t)&&(gd(e,t)&&gd(t,e)&&_d(e,t)&&(ud(e.prev,e,t.prev)||ud(e,t.prev,t))||dd(e,t)&&ud(e.prev,e,e.next)>0&&ud(t.prev,t,t.next)>0)}function ud(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dd(e,t){return e.x===t.x&&e.y===t.y}function fd(e,t,n,r){let i=md(ud(e,t,n)),a=md(ud(e,t,r)),o=md(ud(n,r,e)),s=md(ud(n,r,t));return!!(i!==a&&o!==s||i===0&&pd(e,n,t)||a===0&&pd(e,r,t)||o===0&&pd(n,e,r)||s===0&&pd(n,t,r))}function pd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function md(e){return e>0?1:e<0?-1:0}function hd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gd(e,t){return ud(e.prev,e,e.next)<0?ud(e,t,e.next)>=0&&ud(e,e.prev,t)>=0:ud(e,t,e.prev)<0||ud(e,e.next,t)<0}function _d(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vd(e,t){let n=xd(e.i,e.x,e.y),r=xd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yd(e,t,n,r){let i=xd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Cd=class{static triangulate(e,t,n=2){return _u(e,t,n)}},wd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Td(e),Ed(n,e);let a=e.length;t.forEach(Td);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ed(n,t[e]);let o=Cd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Td(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ed(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ef=class e extends ts{constructor(e=new gu([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new z(r,3)),this.setAttribute(`uv`,new z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?tf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new L,b=new L,x=new L}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;wd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];wd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||F(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new I(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],ne,re=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=A(t[e],t[r],t[i]);te.push(ne),re=re.concat(ne)}let ie;if(p===0)ie=wd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ie=wd.triangulateShape(e,t)}let j=ie.length,ae=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],re[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],re[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<j;e++){let n=ie[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<j;e++){let n=ie[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<j;e++){let t=ie[e];ce(t[2],t[1],t[0])}for(let e=0;e<j;e++){let t=ie[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return nf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pu[i.type]().fromJSON(i)),new e(r,t.options)}},tf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}};function nf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var rf=class e extends yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},af=class e extends ts{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=gn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new z(a,3)),this.setAttribute(`uv`,new z(o,2)),this.setAttribute(`normal`,new z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},of=class e extends yl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sf=class e extends ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new z(p,3)),this.setAttribute(`normal`,new z(m,3)),this.setAttribute(`uv`,new z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cf=class e extends ts{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new z(s,3)),this.setAttribute(`normal`,new z(c,3)),this.setAttribute(`uv`,new z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lf=class e extends ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new z(p,3)),this.setAttribute(`normal`,new z(m,3)),this.setAttribute(`uv`,new z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},uf=class e extends ts{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new z(c,3)),this.setAttribute(`normal`,new z(l,3)),this.setAttribute(`uv`,new z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},df=class e extends ts{constructor(e=new du(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new z(u,3)),this.setAttribute(`normal`,new z(d,3)),this.setAttribute(`uv`,new z(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ff(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mf(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pf(e){let t={};for(let n=0;n<e.length;n++){let r=ff(e[n]);for(let e in r)t[e]=r[e]}return t}function mf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ir.workingColorSpace}var _f={clone:ff,merge:pf},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bf=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ff(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new R().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new hr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new br().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xf=class extends bf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sf=class extends ss{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new R(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cf=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wf=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ef(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ep=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tp=class extends ep{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},np=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ip=class extends ep{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sp(n,t,g,y,r);i[p]=ap(x,o,_,b,m)}return i}};function ap(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function op(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ap(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=op(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tf(t,this.TimeBufferType),this.values=Tf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tf(e.times,Array),values:Tf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ef(e.settings)&&(n.settings={inTangents:Tf(e.settings.inTangents,Array),outTangents:Tf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ip(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case N:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return N}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ef(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ef(this.settings)&&(up(this.settings.inTangents,e),up(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&en(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ef(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function up(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cp.prototype.ValueTypeName=``,cp.prototype.TimeBufferType=Float32Array,cp.prototype.ValueBufferType=Float32Array,cp.prototype.DefaultInterpolation=ft;var dp=class extends cp{constructor(e,t,n){super(e,t,n)}};dp.prototype.ValueTypeName=`bool`,dp.prototype.ValueBufferType=Array,dp.prototype.DefaultInterpolation=dt,dp.prototype.InterpolantFactoryMethodLinear=void 0,dp.prototype.InterpolantFactoryMethodSmooth=void 0;var fp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}};fp.prototype.ValueTypeName=`color`;var pp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}};pp.prototype.ValueTypeName=`number`;var mp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wn.slerpFlat(i,0,a,c-o,a,c,s);return i}},hp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}};hp.prototype.ValueTypeName=`quaternion`,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends cp{constructor(e,t,n){super(e,t,n)}};gp.prototype.ValueTypeName=`string`,gp.prototype.ValueBufferType=Array,gp.prototype.DefaultInterpolation=dt,gp.prototype.InterpolantFactoryMethodLinear=void 0,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`vector`;var vp=class extends Si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new R(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yp=class extends vp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bp=new br,xp=new L,Sp=new L,Cp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new br,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new hr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wp=new L,Tp=new wn,Ep=new L,em=class extends Si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new br,this.projectionMatrix=new br,this.projectionMatrixInverse=new br,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wp,Tp,Ep),Ep.x===1&&Ep.y===1&&Ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wp,Tp,Ep.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wp,Tp,Ep),Ep.x===1&&Ep.y===1&&Ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wp,Tp,Ep.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tm=new L,nm=new I,rm=new I,im=class extends em{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tm.x,tm.y).multiplyScalar(-e/tm.z),tm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tm.x,tm.y).multiplyScalar(-e/tm.z)}getViewSize(e,t){return this.getViewBounds(e,nm,rm),t.subVectors(rm,nm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},am=class extends em{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},om=class extends Cp{constructor(){super(new am(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sm=class extends vp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.shadow=new om}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cm=-90,lm=1,um=class extends Si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new im(cm,lm,e,t);r.layers=this.layers,this.add(r);let i=new im(cm,lm,e,t);i.layers=this.layers,this.add(i);let a=new im(cm,lm,e,t);a.layers=this.layers,this.add(a);let o=new im(cm,lm,e,t);o.layers=this.layers,this.add(o);let s=new im(cm,lm,e,t);s.layers=this.layers,this.add(s);let c=new im(cm,lm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dm=class extends im{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fm=RegExp(`[\\[\\]\\.:\\/]`,`g`),pm=`[^\\[\\]\\.:\\/]`,mm=`((?:WC+[\\/:])*)`.replace(`WC`,pm),hm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,pm),gm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,pm),_m=RegExp(`^`+mm+`([^\\[\\]:\\/]+)?`+hm+gm+`$`),vm=[`material`,`materials`,`bones`,`map`],ym=[`__proto__`,`constructor`,`prototype`],bm=class{constructor(e,t,n){let r=n||xm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(fm,``)}static parseTrackName(e){let t=_m.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ym.includes(r)||ym.includes(n.objectIndex)||ym.includes(i)||ym.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xm.Composite=bm,xm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xm.prototype.GetterByBindingType=[xm.prototype._getValue_direct,xm.prototype._getValue_array,xm.prototype._getValue_arrayElement,xm.prototype._getValue_toArray],xm.prototype.SetterByBindingTypeAndVersioning=[[xm.prototype._setValue_direct,xm.prototype._setValue_direct_setNeedsUpdate,xm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_array,xm.prototype._setValue_array_setNeedsUpdate,xm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_arrayElement,xm.prototype._setValue_arrayElement_setNeedsUpdate,xm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xm.prototype._setValue_fromArray,xm.prototype._setValue_fromArray_setNeedsUpdate,xm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sm=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=gn(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(gn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Cm=class extends un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wm(e,t,n,r){let i=Tm(r);switch(n){case T:return e*t;case A:case ee:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case re:return e*t*4/i.components*i.byteLength;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case ue:return Math.max(e,16)*Math.max(t,8)/4;case se:case le:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case ge:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case at:case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case M:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Tm(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Em(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var th={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},nh=class extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ul(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ml(5,5,5),i=new bf({name:`CubemapFromEquirect`,uniforms:ff(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ic(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new um(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new um(1,10,null),this._boxMesh=new ic(new ml(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ih(e,t,n){return new nh(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:yt,depthBuffer:n})}function ah(e,t,n){return new bf({name:e,uniforms:t,vertexShader:th.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function oh(e){return ah(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function sh(e){return ah(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ch=256,lh=256,uh=512,dh=class{constructor(e){this._cubeMapGenerator=new rh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(yn(6/i),16),ch),o=Math.min(2*a,lh),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ih(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fh());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yn(n),lh),uh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fh(){return ah(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var B={common:{diffuse:{value:new R(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new er},alphaMap:{value:null},alphaMapTransform:{value:new er},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new er}},envmap:{envMap:{value:null},envMapRotation:{value:new er},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new er}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new er}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new er},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new er},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new er},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new er}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new er}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new er}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new R(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new er},alphaTest:{value:0},uvTransform:{value:new er}},sprite:{diffuse:{value:new R(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new er},alphaMap:{value:null},alphaMapTransform:{value:new er},alphaTest:{value:0}}},ph={basic:{uniforms:pf([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:th.meshbasic_vert,fragmentShader:th.meshbasic_frag},lambert:{uniforms:pf([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new R(0)},envMapIntensity:{value:1}}]),vertexShader:th.meshlambert_vert,fragmentShader:th.meshlambert_frag},phong:{uniforms:pf([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:th.meshphong_vert,fragmentShader:th.meshphong_frag},standard:{uniforms:pf([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:th.meshphysical_vert,fragmentShader:th.meshphysical_frag},toon:{uniforms:pf([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new R(0)}}]),vertexShader:th.meshtoon_vert,fragmentShader:th.meshtoon_frag},matcap:{uniforms:pf([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:th.meshmatcap_vert,fragmentShader:th.meshmatcap_frag},points:{uniforms:pf([B.points,B.fog]),vertexShader:th.points_vert,fragmentShader:th.points_frag},dashed:{uniforms:pf([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:th.linedashed_vert,fragmentShader:th.linedashed_frag},depth:{uniforms:pf([B.common,B.displacementmap]),vertexShader:th.depth_vert,fragmentShader:th.depth_frag},normal:{uniforms:pf([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:th.meshnormal_vert,fragmentShader:th.meshnormal_frag},sprite:{uniforms:pf([B.sprite,B.fog]),vertexShader:th.sprite_vert,fragmentShader:th.sprite_frag},background:{uniforms:{uvTransform:{value:new er},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:th.background_vert,fragmentShader:th.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new er}},vertexShader:th.backgroundCube_vert,fragmentShader:th.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:th.cube_vert,fragmentShader:th.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:th.equirect_vert,fragmentShader:th.equirect_frag},distance:{uniforms:pf([B.common,B.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:th.distance_vert,fragmentShader:th.distance_frag},shadow:{uniforms:pf([B.lights,B.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:th.shadow_vert,fragmentShader:th.shadow_frag}};ph.physical={uniforms:pf([ph.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new er},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new er},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new er},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new er},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new er},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new er},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new er},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new er},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new er},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new er},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new er},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new er},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new er}}]),vertexShader:th.meshphysical_vert,fragmentShader:th.meshphysical_frag};var mh={r:0,b:0,g:0},hh=new br,gh=new er;gh.set(-1,0,0,0,1,0,0,0,1);function _h(e,t,n,r,i,a){let o=new R(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new dh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(mh,gf(e)),n.buffers.color.setClear(mh.r,mh.g,mh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ic(new ml(1,1,1),new bf({name:`BackgroundCubeMaterial`,uniforms:ff(ph.backgroundCube.uniforms),vertexShader:ph.backgroundCube.vertexShader,fragmentShader:ph.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gh),l.material.toneMapped=ir.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ic(new sf(2,2),new bf({name:`BackgroundMaterial`,uniforms:ff(ph.background.uniforms),vertexShader:ph.background.vertexShader,fragmentShader:ph.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ir.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function vh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function yh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new er,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sh=256,Ch=3,wh=20,Th=256,Eh=16,eg=3,tg=new L,ng=new R,rg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ng));let h=new um(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sh,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ih(e,!1,!1),n=Math.log2(e)-Ch;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ih(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ig(),this._integrationMaterial=ag());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Eh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-eg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Th*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=og());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ig(){return ah(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Th}u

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
	`)}function ag(){return ah(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eh}},`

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
	`)}function og(){return ah(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wh}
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
	`)}function sg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new nh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new rg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mo:po)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ug(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function fg(e,t,n){let r=new WeakMap,i=new hr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new I(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function pg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var mg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hg(e,t,n,r,i,a){let o=new _r(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ts;u.setAttribute(`position`,new z([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new z([0,2,0,0,2,0],2));let d=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ic(u,d),p=new am(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new _r(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new _r(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dl(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ir.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=mg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var gg=new mr,_g=new dl(1,1),vg=new fl(1),yg=new vr,bg=new yr,xg=new ul,Sg=[],Cg=[],wg=new Float32Array(16),Tg=new Float32Array(9),Eg=new Float32Array(4);function e_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sg[i];if(a===void 0&&(a=new Float32Array(i),Sg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r_(e,t){let n=Cg[t];n===void 0&&(n=new Int32Array(t),Cg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t_(n,t))return;e.uniform2fv(this.addr,t),n_(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t_(n,t))return;e.uniform3fv(this.addr,t),n_(n,t)}}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t_(n,t))return;e.uniform4fv(this.addr,t),n_(n,t)}}function c_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n_(n,t)}else{if(t_(n,r))return;Eg.set(r),e.uniformMatrix2fv(this.addr,!1,Eg),n_(n,r)}}function l_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n_(n,t)}else{if(t_(n,r))return;Tg.set(r),e.uniformMatrix3fv(this.addr,!1,Tg),n_(n,r)}}function u_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n_(n,t)}else{if(t_(n,r))return;wg.set(r),e.uniformMatrix4fv(this.addr,!1,wg),n_(n,r)}}function d_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t_(n,t))return;e.uniform2iv(this.addr,t),n_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t_(n,t))return;e.uniform3iv(this.addr,t),n_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t_(n,t))return;e.uniform4iv(this.addr,t),n_(n,t)}}function h_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t_(n,t))return;e.uniform2uiv(this.addr,t),n_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t_(n,t))return;e.uniform3uiv(this.addr,t),n_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t_(n,t))return;e.uniform4uiv(this.addr,t),n_(n,t)}}function y_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function b_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?y_(_g):gg,n.setTexture2D(t||a,i)}function x_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bg,i)}function S_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?y_(vg):xg,n.setTextureCube(t||a,i)}function C_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yg,i)}function w_(e){switch(e){case 5126:return i_;case 35664:return a_;case 35665:return o_;case 35666:return s_;case 35674:return c_;case 35675:return l_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return h_;case 36294:return g_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return C_}}function T_(e,t){e.uniform1fv(this.addr,t)}function E_(e,t){let n=e_(t,this.size,2);e.uniform2fv(this.addr,n)}function e1(e,t){let n=e_(t,this.size,3);e.uniform3fv(this.addr,n)}function t1(e,t){let n=e_(t,this.size,4);e.uniform4fv(this.addr,n)}function n1(e,t){let n=e_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function r1(e,t){let n=e_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function i1(e,t){let n=e_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function a1(e,t){e.uniform1iv(this.addr,t)}function o1(e,t){e.uniform2iv(this.addr,t)}function s1(e,t){e.uniform3iv(this.addr,t)}function c1(e,t){e.uniform4iv(this.addr,t)}function l1(e,t){e.uniform1uiv(this.addr,t)}function u1(e,t){e.uniform2uiv(this.addr,t)}function d1(e,t){e.uniform3uiv(this.addr,t)}function f1(e,t){e.uniform4uiv(this.addr,t)}function p1(e,t,n){let r=this.cache,i=t.length,a=r_(n,i),o;t_(r,a)||(e.uniform1iv(this.addr,a),n_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?y_(_g):gg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function m1(e,t,n){let r=this.cache,i=t.length,a=r_(n,i);t_(r,a)||(e.uniform1iv(this.addr,a),n_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bg,a[e])}function h1(e,t,n){let r=this.cache,i=t.length,a=r_(n,i),o;t_(r,a)||(e.uniform1iv(this.addr,a),n_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?y_(vg):xg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function g1(e,t,n){let r=this.cache,i=t.length,a=r_(n,i);t_(r,a)||(e.uniform1iv(this.addr,a),n_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yg,a[e])}function _1(e){switch(e){case 5126:return T_;case 35664:return E_;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return r1;case 35676:return i1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return s1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return u1;case 36295:return d1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return g1}}var v1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},y1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_1(t.type)}},b1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x1=/(\w+)(\])?(\[|\.)?/g;function S1(e,t){e.seq.push(t),e.map[t.id]=t}function C1(e,t,n){let r=e.name,i=r.length;for(x1.lastIndex=0;;){let a=x1.exec(r),o=x1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S1(n,l===void 0?new v1(s,e,t):new y1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b1(s),S1(n,e)),n=e}}}var w1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E1=37297,e0=0;function t0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var n0=new er;function r0(e){ir._getMatrix(n0,ir.workingColorSpace,e);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(ir.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function i0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+t0(e.getShaderSource(t),r)}return i}var a0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},o0=new L;function s0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function c0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function l0(e){return e!==``}function u0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function p0(e){return e.replace(f0,m0)}function m0(e,t){let n=th[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p0(n)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(e){return e.replace(h0,_0)}function _0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var y0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b0={302:`ENVMAP_MODE_REFRACTION`},x0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l0).join(`
`),p=s0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l0).join(`
`)).length>0&&(g+=`
`)):(h=[v0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l0).join(`
`),g=[v0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:th.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=a0[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,th.colorspace_pars_fragment,function(e,t){let n=r0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ir.getLuminanceCoefficients(o0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${o0.x.toFixed(4)}, ${o0.y.toFixed(4)}, ${o0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l0).join(`
`)),o=p0(o),o=u0(o,n),o=d0(o,n),s=p0(s),s=u0(s,n),s=d0(s,n),o=g0(o),s=g0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T1(i,i.VERTEX_SHADER,v),x=T1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=i0(i,b,`vertex`),n=i0(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w1(i,m),w=c0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C0=0,w0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T0(e),t.set(e,n)),n}},T0=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function E0(e,t,n,r,i,a){let o=new ii,s=new w0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ph[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,ie=!!i.map,j=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,M=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,N=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(N=e.toneMapping);let mt=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ir.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:j,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?mt.length-1:null,envMapSize:oe?mt[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:M,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:M&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||M),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&ir.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&ir.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ph[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ev(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||tv),r.length>1&&r.sort(t||nv),i.length>1&&i.sort(t||nv)}}}function iv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new rv,e.set(t,[i])):n>=r.length?(i=new rv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new R};break;case`SpotLight`:n={position:new L,direction:new L,color:new R,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new R,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new R,groundColor:new R};break;case`RectAreaLight`:n={color:new R,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function ov(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var sv=0;function cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lv(e){let t=new av,n=ov(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new br,o=new br;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uv(e){let t=new lv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uv(e),t.set(n,[a])):r>=i.length?(a=new uv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`,mv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],hv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],gv=new br,_v=new L,vv=new L;function yv(e,t,n){let r=new sl,i=new I,a=new I,s=new hr,c=new Cf,u=new wf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new bf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ts;g.setAttribute(`position`,new fo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ic(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){P(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new _r(i.x,i.y,{format:te,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new dl(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new nh(i.x),p.map.depthTexture=new fl(i.x,_)):(p.map=new _r(i.x,i.y),p.map.depthTexture=new dl(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_v.setFromMatrixPosition(d.matrixWorld),e.position.copy(_v),vv.copy(e.position),vv.add(mv[t]),e.up.copy(hv[t]),e.lookAt(vv),e.updateMatrixWorld(),n.makeTranslation(-_v.x,-_v.y,-_v.z),gv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(gv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new _r(i.x,i.y,{format:te,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bv(e,t){let n=new function(){let t=!1,n=new hr,r=null,i=new hr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new R(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ae=new hr().fromArray(ie),oe=new hr().fromArray(j);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+k-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new R(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xv(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new I,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tn(`canvas`)}function D(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:ir.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function re(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function j(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),j(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),j(e),de(e)}function le(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ue(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function de(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&se(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let fe=0;function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function he(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?we(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let ge={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},_e={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&sn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=pe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=be(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=ir.getPrimaries(ir.workingColorSpace),i=r.colorSpace===``?null:ir.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=D(r.image,!1,p.maxTextureSize);l=at(r,l);let u=m.convert(r.format,r.colorSpace),d=m.convert(r.type),f=te(r.internalFormat,u,d,r.normalized,r.colorSpace,r.isVideoTexture);ye(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,v=c.__version===void 0||o===!0,y=s.dataReady,x=re(r,l);if(r.isDepthTexture)f=ne(r.format===k,r.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,null));else if(r.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);r.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height),y&&Se(r,l,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,l.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023){if(u!==null){if(_){if(y){if(r.layerUpdates.size>0){let i=wm(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,u,d,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,l.width,l.height,l.depth),y){if(r.layerUpdates.size>0){let t=wm(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,d,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,l.width,l.height,l.depth,0,u,d,l.data)}else if(r.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,l.width,l.height,l.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)):n.texImage3D(e.TEXTURE_3D,0,f,l.width,l.height,l.depth,0,u,d,l.data);else if(r.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<x;i++)n.texImage2D(e.TEXTURE_2D,i,f,t,r,0,u,d,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),b.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(v||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=ot(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);r.generateMipmaps=!1}else if(_){if(v){let t=ot(l);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,l)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,l);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function we(t,r,i){if(r.image.length!==6)return;let a=be(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=ir.getPrimaries(ir.workingColorSpace),c=r.colorSpace===``?null:ir.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=at(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=te(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=re(r,h),C;if(ye(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=ne(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=ot(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Te(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=te(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),it(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,rt(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);it(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?he(r.depthTexture,0):me(r.depthTexture,0);let c=o.__webglTexture,l=rt(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)it(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)it(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function tt(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)et(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?et(r.__webglFramebuffer[0],t,0):et(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),Ee(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Ee(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function rt(e){return Math.min(p.maxSamples,e.samples)}function it(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ir.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=fe;return e>=p.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),fe+=1,e},this.resetTextureUnits=function(){fe=0},this.getTextureUnits=function(){return fe},this.setTextureUnits=function(e){fe=e},this.setTexture2D=me,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?Ce(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?Ce(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=he,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Te(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&tt(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,oe),ie(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&it(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=te(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=rt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),ye(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)Te(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else Te(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ye(c,a),Te(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),ye(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)Te(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else Te(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&tt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=ee(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(it(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=it,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function Sv(e,t){return{convert:function(n,r=``){let i,a=ir.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Tv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bf({vertexShader:Cv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ic(new sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ev=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new Tv,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new I,E=null,A=null,ee=new im;ee.viewport=new hr;let te=new im;te.viewport=new hr;let ne=[ee,te],re=new dm,ie=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Ti,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Ti,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Ti,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,j=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new _r(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new dl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new _r(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),re.near=te.near=ee.near=t,re.far=te.far=ee.far=n,(ie!==re.near||j!==re.far)&&(r.updateRenderState({depthNear:re.near,depthFar:re.far}),ie=re.near,j=re.far),re.layers.mask=e.layers.mask|6,ee.layers.mask=re.layers.mask&-5,te.layers.mask=re.layers.mask&-3;let i=e.parent,a=re.cameras;ce(re,i);for(let e=0;e<a.length;e++)ce(a[e],i);re.projectionMatrix.copy(ee.projectionMatrix),re.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),le(e,re,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return re},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(re)},this.getCameraTexture=function(e){return v[e]};let ue=null,de=new Em;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==re.cameras.length&&(re.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ne[n];o===void 0&&(o=new im,o.layers.enable(n),o.viewport=new hr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(re.matrix.copy(o.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale)),i===!0&&re.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pl,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},ey=new br,ty=new er;ty.set(-1,0,0,0,1,0,0,0,1);function ny(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ty),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ry(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ay=null;function oy(){return ay===null&&(ay=new vc(iy,16,16,te,y),ay.name=`DFG_LUT`,ay.minFilter=l,ay.magFilter=l,ay.wrapS=i,ay.wrapT=i,ay.generateMipmaps=!1,ay.needsUpdate=!0),ay}var sy=class{constructor(e={}){let{canvas:t=nn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([re,ne,ee]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],te=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=vt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new hr,ge=new hr,_e=null,ve=new R(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new hr(0,0,be,xe),Ee=new hr(0,0,be,xe),et=!1,tt=new sl,nt=new ll,rt=!1,it=!1,at=new br,ot=new L,st=new hr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let M=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,N,mt,ht,gt,_t,yt,bt,xt,St,Ct,wt,Et,en,tn,rn,on,sn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),M===null){let t=`webgl2`;if((M=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),F(`WebGLRenderer: `+e.message),e}function pn(){ft=new cg(M),ft.init(),un=new Sv(M,ft),pt=new bh(M,ft,e,un),N=new bv(M,ft),pt.reversedDepthBuffer&&p&&N.buffers.depth.setReversed(!0),se=M.createFramebuffer(),ce=M.createFramebuffer(),le=M.createFramebuffer(),mt=new dg(M),ht=new ev,gt=new xv(M,ft,N,ht,pt,un,mt),_t=new sg(j),yt=new eh(M),dn=new vh(M,yt),bt=new lg(M,yt,mt,dn),xt=new pg(M,bt,yt,dn,mt),on=new fg(M,pt,gt),en=new xh(ht),St=new E0(j,_t,ft,pt,dn,en),Ct=new ny(j,ht),wt=new iv,Et=new dv(ft),rn=new _h(j,_t,N,xt,g,s),tn=new yv(j,xt,pt),fn=new ry(M,mt,pt,N),sn=new yh(M,ft,mt),ln=new ug(M,ft,mt),mt.programs=St.programs,j.capabilities=pt,j.extensions=ft,j.properties=ht,j.renderLists=wt,j.shadowMap=tn,j.state=N,j.info=mt}v!==1009&&(ie=new hg(v,t.width,t.height,o,r,i));let mn=new Ev(j,M);this.xr=mn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){mn.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){N.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=C.has(t)}if(e){let e=fe.texture.type,t=w.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,M.clearBufferuiv(M.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferiv(M.COLOR,0,E))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),ie!==null&&ie.dispose(),rn.dispose(),wt.dispose(),Et.dispose(),gt.dispose(),ht.dispose(),_t.dispose(),xt.dispose(),bt.dispose(),dn.dispose(),fn.dispose(),St.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,xn),mn.removeEventListener(`sessionend`,Sn),Cn.stop()};function hn(e){e.preventDefault(),an(`WebGLRenderer: Context Lost.`),ae=!0}function gn(){an(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;pn(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function _n(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=ht.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),ht.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=sr(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=bt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dn.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=yt.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ut()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?yt.get(c).bytesPerElement:1,o=ht.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),k=Et.get(n),k.init(t),te.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),oe!==null&&oe.updateLights(k.state.lightsArray),it=this.localClippingEnabled,(rt=en.init(this.clippingPlanes,it))===!0&&en.setGlobalState(this.clippingPlanes,t),oe!==null&&tn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),k=te.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ht.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new Em;Cn.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){bn=e,mn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},mn.addEventListener(`sessionstart`,xn),mn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(j,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,fe),k=Et.get(e,te.length),k.init(t),k.state.textureUnits=gt.getTextureUnits(),te.push(k),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,Tt,t.reversedDepth),it=this.localClippingEnabled,rt=en.init(this.clippingPlanes,it),O=wt.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&I(e,t,-1/0,j.sortObjects)}I(e,t,0,j.sortObjects),O.finish(),oe!==null&&oe.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Ce,we),(lt=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&rn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&en.beginShadows();let i=k.state.shadowsArray;if(tn.render(i,e,t),rt===!0&&en.endShadows(),(r&&ie.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(O,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),lt&&rn.render(e),wn(O,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),dn.resetDefaultState(),pe=-1,me=null,te.pop(),te.length>0?(k=te[te.length-1],gt.setTextureUnits(k.state.textureUnits),rt===!0&&en.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,oe!==null&&oe.renderEnd()};function I(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=xt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,st.z,s,t)}}else a.visible&&O.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)I(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),rt===!0&&en.setGlobalState(j.clippingPlanes,n),r&&N.viewport(he.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new _r(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ir.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ve),(ye=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),lt&&rn.render(n);let u=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),rt===!0&&en.setGlobalState(j.clippingPlanes,r),En(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),j.toneMapping=u}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ct);let r=ht.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=St.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,j),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e,t,n,r,i){let a=ht.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=ht.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?j.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ir.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ht.get(r),y=k.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;en.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?rr(r,t,i,s,h):nr(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(N.useProgram(S.program)&&(T=w=C=!0),r.id!==pe&&(pe=r.id,w=!0),C||me!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(M,`projectionMatrix`,e.projectionMatrix),E.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(M,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&E.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(M,`sunShadowMap`,y.state.sunShadowMap,gt),y.state.directionalShadowMap.length>0&&E.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,gt),y.state.spotShadowMap.length>0&&E.setValue(M,`spotShadowMap`,y.state.spotShadowMap,gt),y.state.pointShadowMap.length>0&&E.setValue(M,`pointShadowMap`,y.state.pointShadowMap,gt)),i.isSkinnedMesh){E.setOptional(M,i,`bindMatrix`),E.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(M,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(E.setOptional(M,i,`batchingTexture`),E.setValue(M,`batchingTexture`,i._matricesTexture,gt),E.setOptional(M,i,`batchingIdTexture`),E.setValue(M,`batchingIdTexture`,i._indirectTexture,gt),E.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(M,`batchingColorTexture`,i._colorsTexture,gt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&on.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=oy()),w){if(E.setValue(M,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&cr(O,T),a&&r.fog===!0&&Ct.refreshFogUniforms(O,a),Ct.refreshMaterialUniforms(O,r,Se,xe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}w1.upload(M,ar(v),O,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w1.upload(M,ar(v),O,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(M,`center`,i.center),E.setValue(M,`modelViewMatrix`,i.modelViewMatrix),E.setValue(M,`normalMatrix`,i.normalMatrix),E.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,S),fn.bind(n,S)}}return S}function cr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=ht.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ht.get(e.texture).__webglTexture=t,ht.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ht.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=ht.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,N.viewport(he),N.scissor(ge),N.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,ht.get(e.texture).__webglTexture,ht.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ht.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ht.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?ht.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(he),N.scissor(ge),N.setScissorTest(_e),i){let r=ht.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ht.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ht.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function lr(e){let t=ht.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=lr(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=lr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await cn(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ht.get(e),r=ht.get(t),h=ht.get(n.__renderTarget),g=ht.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ht.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ht.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ht.has(e)){let n=ht.get(e),r=ht.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ce),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){ht.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,N.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ir._getDrawingBufferColorSpace(e),t.unpackColorSpace=ir._getUnpackColorSpace()}},cy={type:`change`},ly={type:`start`},uy={type:`end`},dy=new fs,fy=new as,py=Math.cos(70*Cn.DEG2RAD),my=new L,hy=2*Math.PI,gy={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_y=1e-6,vy=class extends Cm{constructor(n,r=null){super(n,r),this.state=gy.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new wn,this._lastTargetPosition=new L,this._quat=new wn().setFromUnitVectors(n.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sm,this._sphericalDelta=new Sm,this._scale=1,this._panOffset=new L,this._rotateStart=new I,this._rotateEnd=new I,this._rotateDelta=new I,this._panStart=new I,this._panEnd=new I,this._panDelta=new I,this._dollyStart=new I,this._dollyEnd=new I,this._dollyDelta=new I,this._dollyDirection=new L,this._mouse=new I,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=by.bind(this),this._onPointerDown=yy.bind(this),this._onPointerUp=xy.bind(this),this._onContextMenu=t2.bind(this),this._onMouseWheel=wy.bind(this),this._onKeyDown=Ty.bind(this),this._onTouchStart=Ey.bind(this),this._onTouchMove=e2.bind(this),this._onMouseDown=Sy.bind(this),this._onMouseMove=Cy.bind(this),this._interceptControlDown=n2.bind(this),this._interceptControlUp=r2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=gy.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(cy),this.update(),this.state=gy.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;my.copy(t).sub(this.target),my.applyQuaternion(this._quat),this._spherical.setFromVector3(my),this.autoRotate&&this.state===gy.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=hy:n>Math.PI&&(n-=hy),r<-Math.PI?r+=hy:r>Math.PI&&(r-=hy),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(my.setFromSpherical(this._spherical),my.applyQuaternion(this._quatInverse),t.copy(this.target).add(my),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=my.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new L(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new L(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=my.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(dy.origin.copy(this.object.position),dy.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dy.direction))<py?this.object.lookAt(this.target):(fy.setFromNormalAndCoplanarPoint(this.object.up,this.target),dy.intersectPlane(fy,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>_y||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_y||this._lastTargetPosition.distanceToSquared(this.target)>_y?(this.dispatchEvent(cy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?hy/60/60*this.autoRotateSpeed:hy/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){my.setFromMatrixColumn(t,0),my.multiplyScalar(-e),this._panOffset.add(my)}_panUp(e,t){this.screenSpacePanning===!0?my.setFromMatrixColumn(t,1):(my.setFromMatrixColumn(t,0),my.crossVectors(this.object.up,my)),my.multiplyScalar(e),this._panOffset.add(my)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;my.copy(r).sub(this.target);let i=my.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hy*this._rotateDelta.x/t.clientHeight),this._rotateUp(hy*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hy*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hy*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hy*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hy*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hy*this._rotateDelta.x/t.clientHeight),this._rotateUp(hy*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new I,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yy(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function by(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function xy(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(uy),this.state=gy.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Sy(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=gy.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=gy.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=gy.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=gy.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=gy.PAN}break;default:this.state=gy.NONE}this.state!==gy.NONE&&this.dispatchEvent(ly)}function Cy(e){switch(this.state){case gy.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case gy.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case gy.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function wy(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===gy.NONE&&(e.preventDefault(),this.dispatchEvent(ly),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(uy))}function Ty(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ey(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=gy.NONE;break}this._handleTouchStartRotate(e),this.state=gy.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=gy.NONE;break}this._handleTouchStartPan(e),this.state=gy.TOUCH_PAN;break;default:this.state=gy.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=gy.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=gy.TOUCH_DOLLY_ROTATE;break;default:this.state=gy.NONE}break;default:this.state=gy.NONE}this.state!==gy.NONE&&this.dispatchEvent(ly)}function e2(e){switch(this._trackPointer(e),this.state){case gy.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case gy.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case gy.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case gy.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=gy.NONE}}function t2(e){this.enabled!==!1&&e.preventDefault()}function n2(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function r2(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var i2={midnight:`#2f3e78`,red:`#d6323a`,orange:`#f07a24`,yellow:`#f2c22e`,green:`#3f9a4d`,teal:`#1fa39b`,sky:`#4aa3e8`,purple:`#7a48c0`,pink:`#ee6fa8`,shadow:`#33303d`,snow:`#eef1f7`},a2={red:`fire`,orange:`fire`,yellow:`lightning`,green:`leaf`,teal:`water`,sky:`water`,midnight:`water`,purple:`lightning`,pink:`leaf`,shadow:`lightning`,snow:`ice`},o2={sword:{label:`Sword`},sai:{label:`Sai`},nunchucks:{label:`Nunchucks`},staff:{label:`Bo staff`},stars:{label:`Ninja stars`,hidden:!0}},s2=Object.keys(o2).filter(e=>!(`hidden`in o2[e])),c2={suit:`midnight`,scarf:`red`,weapon:`sword`,seated:!1},l2={suit:`red`,scarf:`sky`,weapon:`staff`,seated:!1};function u2(e,t=c2){let n=typeof e==`object`&&e?e:{},r=(e,t,n)=>typeof e==`string`&&Object.hasOwn(t,e)?e:n;return{suit:r(n.suit,i2,t.suit),scarf:r(n.scarf,i2,t.scarf),weapon:n.weapon===`scythe`?`sai`:r(n.weapon,Object.fromEntries(s2.map(e=>[e,1])),t.weapon),seated:n.seated===!0||n.seated===`true`}}var d2=[`ninja-style`,`ninja-style-2`];function f2(){let e=e=>{try{return JSON.parse(localStorage.getItem(d2[e])??`{}`)}catch{return{}}};return[u2(e(0)),u2(e(1),l2)]}function p2(e,t){try{localStorage.setItem(d2[e],JSON.stringify(t))}catch{}}var m2=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},h2=class extends m2{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function g2(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var _2={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:g2,toHexString:g2},v2={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},y2=[_2,v2,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=v2.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return v2.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=v2.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return v2.toHexString(i)}}];function b2(e){return y2.find(t=>t.match(e))}var x2=class extends m2{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=b2(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=g2(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},S2=class extends m2{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},C2=class extends m2{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},w2=class extends m2{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},T2=class extends m2{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},E2=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function e4(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var t4=!1,n4=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!t4&&o&&(e4(E2),t4=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new w2(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new C2(this,e,t,n,r,i);case`boolean`:return new h2(this,e,t);case`string`:return new T2(this,e,t);case`function`:return new S2(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new x2(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof S2||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof S2)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},r4={uTime:{value:0},uWind:{value:1},uHaze:{value:new R},uHazeSun:{value:new R},uHazeDensity:{value:.0024},uMistY:{value:0},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new R},uNear:{value:0},uLens:{value:new I(1,1)}},i4=`
{ float away = 1./gl_FragCoord.w, edge = uNear - 5.*smoothstep(1.7, 3., abs(gl_FragCoord.x/uLens.x*2. - 1.)*uLens.y*away); if (away < edge && smoothstep(edge - 1.3, edge, away) <= fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))) discard; }`;function a4(e){return e.onBeforeCompile=e=>{e.uniforms.uNear=r4.uNear,e.uniforms.uLens=r4.uLens,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNear; uniform vec2 uLens;`).replace(`#include <color_fragment>`,`${i4}
#include <color_fragment>`)},e.customProgramCacheKey=()=>`fading`,e}var o4=`
float hash21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
float vfbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+17.; a*=.5; } return s/.9375; }
`,s4=`
uniform vec3 uHaze, uHazeSun, uSunDir, uSunColor;
uniform float uHazeDensity, uMistY, uTime;
varying vec3 vWPos;
vec3 applyHaze(vec3 c, float amount){
  vec3 d = vWPos - cameraPosition; float dist = length(d); vec3 dir = d/dist;
  float low = exp(-max(vWPos.y - uMistY, 0.) * .006);
  float f = 1. - exp(-dist * amount * uHazeDensity * mix(.55, 1.25, low));
  float s = pow(max(dot(dir, uSunDir), 0.), 4.);
  return mix(c, mix(uHaze, uHazeSun, s), f);
}`,c4=function(){let e=new Uint8Array(128),t=(e,t)=>Math.min(1,Math.max(0,(t-e)/.035+.5));for(let n=0;n<128;n++){let r=n/127*2-1;e[n]=Math.round(255*(.5*t(.02,r)+.32*t(.38,r)+.18*t(.82,r)))}let n=new vc(e,128,1,A);return n.minFilter=n.magFilter=l,n.needsUpdate=!0,n}();function l4(e={}){let t=new Sf({color:e.color??`#ffffff`,vertexColors:e.vertexColors??!1,gradientMap:c4,side:e.side??0,alphaTest:e.alphaTest??0,emissive:e.emissive??`#000000`});e.map&&(t.map=e.map),t.onBeforeCompile=t=>{Object.assign(t.uniforms,r4),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vWPos; uniform float uTime, uWind;
        ${e.vertexHead??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${e.vertexBody??``}
        ${e.sway?`
        vec3 anchor = vec3(modelMatrix[3]);
        #ifdef USE_INSTANCING
          anchor += instanceMatrix[3].xyz;
        #endif
        float gust = sin(uTime*1.3 + anchor.x*.13 + anchor.z*.17) + .5*sin(uTime*2.9 + anchor.x*.6 + position.y*.8 + position.x*1.3);
        transformed.xz += vec2(.8,.45) * gust * uWind * ${e.sway.toFixed(4)} * max(position.y, 0.);`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wp4 = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp4 = instanceMatrix * wp4;
        #endif
        vWPos = (modelMatrix * wp4).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        ${s4} ${o4} ${e.fade?`uniform float uNear; uniform vec2 uLens;`:``} ${e.fragmentHead??``}`).replace(`#include <color_fragment>`,`${e.fade?i4:``}
        #include <color_fragment>
        ${e.fragmentColor??``}`).replace(`#include <opaque_fragment>`,`
        ${e.rim?`
        float rimEdge = 1. - max(dot(normalize(normal), normalize(vViewPosition)), 0.);
        outgoingLight += uSunColor * ${e.rim.toFixed(3)} * smoothstep(.58,.68,rimEdge) * smoothstep(.25,.45,dot(normal,(viewMatrix*vec4(uSunDir,0.)).xyz));`:``}
        outgoingLight = applyHaze(outgoingLight, ${(e.haze??1).toFixed(3)});
        #include <opaque_fragment>`),e.softNormals&&(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`))};let n=[e.key,e.sway,e.rim,e.softNormals,e.haze,e.fade].join(`|`);return t.customProgramCacheKey=()=>n,t}function u4(e=.018,t=`#2a1d33`,n=!1){let r=new ps({color:t,side:1});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + normalize(normal) * ${e.toFixed(4)};`),n&&(t.uniforms.uNear=r4.uNear,t.uniforms.uLens=r4.uLens,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNear; uniform vec2 uLens;`).replace(`#include <color_fragment>`,`${i4}
#include <color_fragment>`))},r.customProgramCacheKey=()=>`outline${e}${n}`,r}var d4={label:`Autumn`,emoji:`🍁`,leaves:[`#e2452b`,`#f0732c`,`#f59a30`,`#d5322f`,`#f6b843`],leafShade:`#b8506a`,bamboo:`#8fb457`,bambooLeaf:`#7fae4c`,bark:`#6b4a43`,grass:[`#c9b24a`,`#a9b04a`,`#dcae4b`,`#8fa548`],ground:`#a9a24a`,groundDark:`#7d8a45`,path:`#d9b98a`,pathStone:`#c9c0b4`,rock:`#9b93a0`,moss:`#8d9a4c`,mountain:`#6f7fa6`,mountainCap:`#f6efe6`,waterDeep:`#2f8ca3`,waterLight:`#8fdcd6`,wood:`#b5533c`,roof:`#3f5a78`,wall:`#f1e3c8`,skyTop:`#3f8fd2`,skyMid:`#9fd3ea`,haze:`#f3dcc0`,hazeSun:`#ffe2a6`,cloud:`#fffaf0`,cloudShade:`#d9d3e6`,sun:`#fff0d0`,sunIntensity:2.6,shadowTint:`#a9b2ff`,bounce:`#e0a890`,ambient:2.05,lantern:`#ffc766`,hazeDensity:.0024,stars:0},f4={autumn:d4,spring:{...d4,label:`Blossom`,emoji:`🌸`,leaves:[`#f7a8c4`,`#fbc4d6`,`#f48fb1`,`#fddbe6`,`#f3a0cf`],leafShade:`#b8629b`,grass:[`#8ecb5a`,`#6fbb55`,`#a8d864`,`#5fae5a`],ground:`#86bd55`,groundDark:`#569a50`,moss:`#6fae4e`,haze:`#f6e3ee`,hazeSun:`#fff0d8`,mountain:`#7a90b8`,roof:`#4b6a6e`},winter:{...d4,label:`Snow`,emoji:`❄️`,leaves:[`#f4f8ff`,`#e2edfb`,`#ffffff`,`#d3e4f7`,`#eaf3ff`],leafShade:`#8ba6d6`,bamboo:`#8db387`,bambooLeaf:`#a9ccb0`,bark:`#5d4d5c`,shadowTint:`#c3cdff`,grass:[`#e8f0fa`,`#d3e2f2`,`#c4d8ec`,`#f5f9ff`],ground:`#e6eef8`,groundDark:`#c3d5ea`,path:`#c7c3cf`,pathStone:`#a9afc0`,rock:`#8590a8`,moss:`#eef4fc`,mountain:`#7f97c4`,mountainCap:`#ffffff`,waterDeep:`#3b7fb0`,waterLight:`#c5ecf7`,skyTop:`#5b9bd8`,skyMid:`#b9dcf0`,haze:`#e6eef8`,hazeSun:`#fff0dc`,sunIntensity:1.9,ambient:1.7},spooky:{...d4,label:`Spooky night`,emoji:`👻`,leaves:[`#7a4fc4`,`#5a43b0`,`#9a57c9`,`#4a55b8`,`#b564c4`],leafShade:`#2f2a6b`,bamboo:`#4f9a86`,bambooLeaf:`#4aa58a`,bark:`#4a3b5c`,grass:[`#3f8a7d`,`#357a7a`,`#53a08a`,`#466f8c`],ground:`#3d7672`,groundDark:`#2f5a69`,path:`#8d86ac`,pathStone:`#a39dc4`,rock:`#6d6a94`,moss:`#4a8a80`,mountain:`#4a4f94`,mountainCap:`#b9b8ee`,waterDeep:`#2a4f9a`,waterLight:`#7ce0e0`,wood:`#8a4470`,roof:`#34407a`,wall:`#b9a9cf`,skyTop:`#141a4a`,skyMid:`#3a3f8f`,haze:`#6a62b0`,hazeSun:`#a99be0`,cloud:`#6f6fbe`,cloudShade:`#3d3f88`,sun:`#dde2ff`,sunIntensity:2.3,shadowTint:`#a4a6f4`,bounce:`#9a8ac8`,ambient:2.3,lantern:`#ffb347`,hazeDensity:.0038,stars:1}},p4=e=>typeof e==`string`&&e in f4,V={warning:1.25,blockGrace:.25,timing:.55,glint:.85,shove:.3,apart:3.2,recoil:.4,knock:.4,mercy:.7,hearts:5,health:{spider:4,zombie:6,skeleton:5,ghost:5,mummy:6},plain:.7,speed:{spider:2.5,zombie:1.1,skeleton:1.6,ghost:1.8,mummy:1.2},breather:1.5,cooldown:4,ranged:.5,stunned:1.1,strafe:2.6,veer:4.4,advance:2.2,thick:.32,reach:2.1,step:.3,spinReach:2.4,spinPower:1.5,recharge:8};function m4(e){let t=new n4({title:`Tinker`}),n=t.addFolder(`Fun`);n.add(e,`headSize`,.5,3,.05).name(`Big head`),n.add(e,`ninjaSize`,.3,4,.05).name(`Ninja size`),n.add(e,`runSpeed`,1,20,.2).name(`Run speed`),n.add(r4.uWind,`value`,0,5,.1).name(`Wind`),n.add(e,`leafAmount`,0,1,.05).name(`Flying leaves`),n.add(e,`look`,Object.keys(f4)).name(`World`).onChange(()=>e.rebuild()),n.add(e,`seed`,1,999,1).name(`World number`).onFinishChange(()=>e.rebuild());let r=t.addFolder(`Fight`);r.add(V,`warning`,.4,4,.05).name(`Warning time`),r.add(V,`blockGrace`,.05,1.5,.05).name(`Block help`),r.add(V,`timing`,.1,1.5,.05).name(`Timed block help`),r.add(V,`glint`,.3,1.5,.05).name(`Glint before a blow`),r.add(V,`apart`,0,10,.2).name(`Time between monsters`),r.add(V,`stunned`,.2,4,.1).name(`Dizzy time`),r.add(V,`recoil`,.2,1.5,.05).name(`Recoil when hit`),r.add(V,`cooldown`,0,12,.25).name(`Rest after an attack`),r.add(V,`breather`,0,5,.1).name(`Time between attacks`),r.add(V,`strafe`,.5,8,.1).name(`Lean speed`),r.add(V,`veer`,1,10,.1).name(`Lean speed while running`),r.add(V,`advance`,0,6,.1).name(`Forward speed (0 is off)`),r.add(V,`thick`,.05,2,.05).name(`Swing size`),r.add(V,`step`,0,2,.05).name(`Swing step`),r.add(V,`spinReach`,1,8,.1).name(`Spin reach`),r.add(V,`recharge`,.5,30,.5).name(`Spin recharge`),r.add(V,`ranged`,0,1,.05).name(`Attacks from far away`),r.add(V,`plain`,.2,1,.05).name(`Plain monsters: health`),r.add(V,`hearts`,1,10,1).name(`Hearts`);for(let n of[`spider`,`mummy`,`zombie`,`skeleton`,`ghost`]){let r=t.addFolder(n[0].toUpperCase()+n.slice(1)).close();r.add(V.health,n,1,40,1).name(`Health`),r.add(V.speed,n,.3,6,.1).name(`Speed`),r.add({go:()=>e.fight(n)},`go`).name(`Fight now`)}let i=t.addFolder(`Light`);i.add(r4.uHazeDensity,`value`,0,.02,2e-4).name(`Fog`).listen(),i.add(e,`sunTurn`,-180,180,1).name(`Sun direction`),i.add(e,`sunHeight`,8,85,1).name(`Sun height`);let a=t.addFolder(`Time and places`);return a.add(e,`paused`).name(`Pause (P)`).listen(),a.add(e,`stepOnce`).name(`One frame (.)`),a.add(e,`timeScale`,.05,3,.05).name(`Time speed`),a.add(e,`freeCam`).name(`Free camera (F)`).listen().onChange(()=>e.syncFreeCam()),a.add({go:()=>e.goto(e.world.land.clearingS-14)},`go`).name(`Go to clearing (2)`),a.add({go:()=>e.goto(e.world.land.bridge.from-14)},`go`).name(`Go to bridge (3)`),a.add({go:()=>e.goto(270)},`go`).name(`Go to temple (4)`),a.add({go:()=>e.journey.restart()},`go`).name(`Start over (R)`),t.hide(),t}function h4(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var H=(e,t,n)=>t+(n-t)*e(),g4=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),U=(e,t,n)=>e+(t-e)*n,W=(e,t,n)=>{let r=g4((n-e)/(t-e));return r*r*(3-2*r)},_4=(e,t)=>1-Math.exp(-e*t);function v4(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function y4(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o);return U(U(v4(r,i,n),v4(r+1,i,n),s),U(v4(r,i+1,n),v4(r+1,i+1,n),s),c)}function b4(e,t,n=0,r=4){let i=0,a=.5,o=0;for(let s=0;s<r;s++)i+=a*y4(e,t,n+s*17),o+=a,e*=2.03,t*=2.03,a*=.5;return i/o}function x4(e,t,n=0,r=4){let i=0,a=.5,o=0;for(let s=0;s<r;s++){let r=1-Math.abs(y4(e,t,n+s*31)*2-1);i+=a*r*r,o+=a,e*=2.1,t*=2.1,a*=.5}return i/o}function S4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ts;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?v:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var w4=new Float64Array(1),T4=new Int32Array(w4.buffer);function E4(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)w4[0]=u[e+t],n^=T4[0]^T4[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,e3(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>e3(e,y,b));return x.setIndex(v>65535?new mo(_.buffer,1):new po(_,1)),x}function e3(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function G(e,t,n=1){let r=new R(t),i=e.getAttribute(`position`);e.computeBoundingBox();let{min:a,max:o}=e.boundingBox,s=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let t=o.y>a.y?(i.getY(e)-a.y)/(o.y-a.y):1,c=n+(1-n)*t;s[e*3]=r.r*c,s[e*3+1]=r.g*c,s[e*3+2]=r.b*c}return e.setAttribute(`color`,new fo(s,3)),e}function t3(e){let t=e.map(e=>e.index?e.toNonIndexed():e);for(let e of t)for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`,`color`].includes(t)||e.deleteAttribute(t);return S4(t,!1)}function K(e,t,n,r=0,i=0,a=0,o=0){return new ml(e,t,n).rotateY(o).translate(r,i,a)}function n3(e,t,n,r=0,i=0,a=0,o=10){return new _l(t,e,n,o).translate(r,i,a)}function q(e,t,n,r,i=7){let a=t.clone().sub(e),o=new _l(r,n,a.length(),i,1);return o.applyQuaternion(new wn().setFromUnitVectors(new L(0,1,0),a.clone().normalize())),o.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2)}function r3(e,t,n,r=.35,i=.5){let a=[],o=[],s=[];for(let s=0;s<=8;s++){let c=s/8;for(let s=0;s<=48;s++){let l=s/48*4,u=Math.floor(l)%4,d=l%1*2-1,[f,p]=u===0?[d,1]:u===1?[1,-d]:u===2?[-d,-1]:[-1,d],m=Math.min(Math.abs(f),Math.abs(p))**5,h=e/2*f*(1-c*(1-r)),g=t/2*p*(1-c);a.push(h*(1+m*.06*(1-c)),n*c**1.5+m*i*(1-c)**2,g*(1+m*.06*(1-c))),o.push(s/48,c)}}for(let e=0;e<8;e++)for(let t=0;t<48;t++){let n=e*49+t,r=n+1,i=n+49,a=i+1;s.push(n,r,i,r,a,i)}let c=new ts;c.setAttribute(`position`,new z(a,3)),c.setAttribute(`uv`,new z(o,2)),c.setIndex(s);let l=c.toNonIndexed();return l.computeVertexNormals(),l}function i3(e){let t=new rf(1,3);t.deleteAttribute(`uv`),t.deleteAttribute(`normal`);let n=E4(t,1e-4),r=n.getAttribute(`position`),i=h4(e),a=Array.from({length:9},()=>({n:new L(H(i,-1,1),H(i,-.5,1),H(i,-1,1)).normalize(),d:H(i,.55,.85)})),o=new L;for(let t=0;t<r.count;t++){o.fromBufferAttribute(r,t);for(let{n:e,d:t}of a){let n=o.dot(e)-t;n>0&&o.addScaledVector(e,-n*.92)}o.multiplyScalar(1+(y4(o.x*3+9,o.y*3+o.z*2,e)-.5)*.14),r.setXYZ(t,o.x,o.y,o.z)}return n.computeVertexNormals(),n}function a3(e,t,n,r={}){let i=new Ci,a=r.chunk??60,o=new Map;for(let e of n){let t=Math.floor(e.z/a);(o.get(t)??o.set(t,[]).get(t)).push(e)}let s=new br,c=new wn,l=new ri,u=new L,d=new L;for(let n of o.values()){let a=new rl(e,t,n.length);n.forEach((e,t)=>{l.set(e.tilt??0,e.ry??0,e.tiltZ??0,`YXZ`),s.compose(u.set(e.x,e.y,e.z),c.setFromEuler(l),d.set(e.s,e.sy??e.s,e.s)),a.setMatrixAt(t,s),e.color&&a.setColorAt(t,e.color)}),a.castShadow=r.cast??!1,a.receiveShadow=r.receive??!1,a.computeBoundingSphere(),r.far&&(a.userData.far=r.far),i.add(a)}return i}var o3=(e,t,n=.08)=>new R(t[Math.floor(e()*t.length)]).multiplyScalar(1+(e()-.5)*2*n),s3=`#dfe8f2`,c3=`#9a5a34`,l3=`#3a2d3f`,u3=`#f0b63c`,d3=(e,t,n)=>new L(e,t,n);function f3(e,t=[]){let n=new Ci,r=new ic(t.length?t3([e,...t]):e,l4({vertexColors:!0,side:2,rim:.2,key:`char2`}));return r.castShadow=!0,n.add(r,new ic(e,u4(.009))),n}var p3=(e,t,n,r=.012)=>e.map(e=>G(new _l(t+.003,t+.003,r,12,1).rotateX(Math.PI/2).translate(0,0,e),n));function m3(e,t,n,r,i){return[1,-1].map(a=>{let o=r*8;return G(new df(new nu(Array.from({length:o+1},(r,i)=>{let s=a*i*Math.PI/8+Math.PI/2;return d3(Math.cos(s)*n,Math.sin(s)*n,e+(t-e)*i/o)})),o,.0065,4),i)})}function h3(e=.17){let t=new gu;for(let n=0;n<8;n++){let r=n/8*Math.PI*2,i=n%2?e*.36:e;t[n?`lineTo`:`moveTo`](Math.cos(r)*i,Math.sin(r)*i)}let n=new hu;return n.absarc(0,0,e*.14,0,6.3),t.holes.push(n),G(new ef(t,{depth:.022,bevelEnabled:!1}).rotateX(Math.PI/2),s3)}function g3(e,t){return new ef(new gu(e.map(([e,t])=>new I(e,t))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2).rotateY(-Math.PI/2)}function _3(){let e=e=>G(new df(new nu([d3(0,0,.13),d3(e*.09,0,.125),d3(e*.135,0,.19),d3(e*.115,0,.29),d3(e*.145,0,.36)]),18,.02,8),s3);return f3(t3([G(q(d3(0,0,-.13),d3(0,0,.11),.034,.03,10),`#c23a34`),G(new lf(.045,12,10).translate(0,0,-.15),u3),G(new lf(.045,12,10).scale(1.2,.8,.7).translate(0,0,.13),u3),G(q(d3(0,0,.12),d3(0,0,.66),.026,.018,8),s3),G(new vl(.018,.12,8).rotateX(Math.PI/2).translate(0,0,.72),s3),e(1),e(-1)]),[...m3(-.115,.095,.0345,5,`#f3c9a0`),...p3([.165],.031,`#8e9bb0`,.018),...[-1,1].map(e=>G(new lf(.024,8,6).translate(e*.147,0,.365),u3))])}function v3(e){let t=new Ci,n=new Si,r=new Si,i,a;switch(e){case`sword`:{let e=[],i=[];for(let t=0;t<=10;t++){let n=t/10,r=n*n*.1;e.push([.15+n*.92,.035+r]),i.push([.15+n*.86,-.035+r])}t.add(f3(t3([G(g3([...i,...e.slice().reverse()],.022),s3),G(q(d3(0,0,-.16),d3(0,0,.13),.031,.031,10),l3),G(n3(.036,.033,.03,0,0,0,10).rotateX(Math.PI/2).translate(0,0,-.165),u3),G(new _l(.085,.085,.026,12).rotateX(Math.PI/2).translate(0,0,.14),u3)]),[...[-1,1].map(e=>G(g3([...i.map(([e,t])=>[e,t+.002]),...i.map(([e,t],n)=>[e,t+.02+n%2*.007]).reverse()],.002).translate(e*.0115,0,0),`#ffffff`)),...[-1,1].map(t=>G(g3([...e.slice(1,8).map(([e,t])=>[e,t-.02]),...e.slice(1,8).map(([e,t])=>[e,t-.012]).reverse()],.002).translate(t*.0115,0,0),`#8e9bb0`)),G(new ml(.032,.078,.034).translate(0,0,.17),`#d8952a`),G(new uf(.066,.006,5,16).translate(0,0,.126),`#a86f1f`),...m3(-.145,.115,.0335,7,`#efe6d2`)])),n.position.set(0,0,.35),r.position.set(0,.13,1.05);break}case`stars`:t.add(f3(h3(.17).translate(0,0,.12))),n.position.set(0,0,0),r.position.set(0,0,.3);break;case`nunchucks`:{t.add(f3(t3([G(q(d3(0,0,-.14),d3(0,0,.3),.042,.034,8),`#c23a34`),G(n3(.04,.04,.03).rotateX(Math.PI/2).translate(0,0,.3),u3),G(n3(.046,.046,.022).rotateX(Math.PI/2).translate(0,0,-.135),u3)]),[...p3([-.09,-.06,-.03,0,.03],.041,l3,.012),...p3([.13,.235],.0385,`#ffd98a`,.009)])),(i=new Ci).position.set(0,0,.31);let e=Array.from({length:4},(e,t)=>G(new uf(.021,.007,5,8).rotateY(t%2?Math.PI/2:0).translate(0,0,.02+t*.034).rotateX(0),s3));i.add(f3(t3([...e,G(q(d3(0,0,.15),d3(0,0,.59),.034,.042,8),`#c23a34`),G(n3(.04,.04,.03).rotateX(Math.PI/2).translate(0,0,.15),u3),G(n3(.046,.046,.022).rotateX(Math.PI/2).translate(0,0,.585),u3)]),[...p3([.48,.505,.53],.041,l3,.012),...p3([.22,.33],.0375,`#ffd98a`,.009)])),i.add(n,r),t.add(i),n.position.set(0,0,.2),r.position.set(0,0,.6);break}case`staff`:{let e=e=>G(new _l(.041,.041,.13,8).rotateX(Math.PI/2).translate(0,0,e),u3);t.add(f3(t3([G(q(d3(0,0,-.85),d3(0,0,.85),.032,.032,8),c3),e(-.8),e(.8),e(.25),e(-.25)]),[...p3([-.66,-.58,-.42,-.36,.38,.47,.55,.67],.0325,`#7a4326`,.012),...p3([-.72,.72,.17,-.17,.33,-.33],.041,`#b87a1e`,.01),...m3(-.15,.15,.0345,6,`#c23a34`),...[-.8,.8].flatMap(e=>[0,1,2,3].map(t=>G(new lf(.009,6,5).translate(Math.cos(t*1.571+.4)*.041,Math.sin(t*1.571+.4)*.041,e),`#fff0c0`)))])),n.position.set(0,0,.35),r.position.set(0,0,.87);break}case`sai`:{t.add(_3()),n.position.set(0,0,.25),r.position.set(0,0,.78);let e=new Ci,i=new Si,o=new Si;i.position.copy(n.position),o.position.copy(r.position),e.add(_3(),i,o),a={root:e,base:i,tip:o}}}return e!==`nunchucks`&&t.add(n,r),{root:t,base:n,tip:r,...i?{swing:i}:{},...a?{off:a}:{}}}var y3=420,b3=new L(0,1,0),x3=new R(`#ffffff`),S3=new L,C3=new L,w3=new L,T3=new L,E3=new wn,e6=new ri,t6=new br,n6=[new R(`#ff6a4a`),new R(`#ff6a4a`),new R(`#ffd0a8`)],r6=class{group=new Ci;bits=[];mesh;r=h4(5);rings=[];flying=[];puffs=[];puffMesh=new rl(new lf(1,16,12),l4({emissive:`#5a6a9a`,rim:.3,key:`puff`}),60);trails=[[new c6,new c6],[new c6,new c6]];foeTrails=[0,1,2,3,4,5].map(()=>new c6(.8));elements=[new y6(11),new y6(12)];stood=[new L,new L];starGeo=h3(.24);starMat=l4({vertexColors:!0,side:2,rim:.4,key:`star`});constructor(){this.mesh=new rl(new of(1,0),new ps({transparent:!0,opacity:.95}),y3),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.setColorAt(0,new R),this.puffMesh.frustumCulled=!1,this.puffMesh.count=0,this.group.add(this.puffMesh,this.mesh,...this.trails.flat().map(e=>e.mesh),...this.foeTrails.map(e=>e.mesh),...this.elements.map(e=>e.group))}burst(e,t,n,r,i=0,a=.09){for(let o=0;o<n&&this.bits.length<y3;o++){let n=this.r()*6.28,s=H(this.r,-.1,1),c=r*H(this.r,.35,1),l=H(this.r,.35,i?1.4:.75);this.mesh.setColorAt(this.bits.length,t[o%t.length]),this.bits.push({p:e.clone(),v:new L(Math.cos(n)*c,s*c*.8,Math.sin(n)*c),life:l,max:l,size:a*H(this.r,.5,1.4),swirl:i})}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}poof(e,t=1){for(let n=0;n<26&&this.puffs.length<60;n++){let r=n*2.4,i=1-2*(n+.5)/26,a=Math.sqrt(1-i*i),o=new L(Math.cos(r)*a,i*.9+.15,Math.sin(r)*a).multiplyScalar(H(this.r,2.2,3.8)*t);this.puffs.push({p:e.clone().addScaledVector(o,.05),v:o,t:0,max:H(this.r,.6,1.05),size:H(this.r,.2,.42)*t})}}ring(e,t,n,r=.5){let i=new ic(new cf(.8,1,56).rotateX(-Math.PI/2),new ps({color:t,transparent:!0,side:2,depthWrite:!1}));i.position.copy(e),this.group.add(i),this.rings.push({m:i,t:0,dur:r,size:n})}throwStar(e,t,n,r){let i=new ic(this.starGeo,this.starMat);i.position.copy(e),this.group.add(i),this.flying.push({m:i,from:e.clone(),to:t.clone(),t:0,dur:Math.max(.08,e.distanceTo(t)/26)*(1+n.length()*.35),arc:n,done:r})}dome(e,t,n){let r=new ps({color:t,transparent:!0,side:2,depthWrite:!1});r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vN; varying vec3 vV;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vN = normalMatrix*normal; vV = -mvPosition.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vN; varying vec3 vV;`).replace(`#include <opaque_fragment>`,`float e = 1.-abs(dot(normalize(vN),normalize(vV))); diffuseColor.a *= .10*step(.3,e) + .3*step(.62,e) + .5*step(.84,e);
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`dome`;let i=new ic(new lf(1,40,24),r);i.position.copy(e),this.group.add(i),this.rings.push({m:i,t:0,dur:.6,size:n})}follow(e,t,n,r){let[i,a]=this.trails[n],o=this.stood[n],s=e.weapon.off,c=e.weaponName===`stars`,l=e.root.position.clone().sub(o),u=l.length()>1.5;o.copy(e.root.position);for(let e of[i,a])u?e.clear():e.carry(l);let d=s&&e.blade===s?a:i;e.slashing&&!c?d.add(e.blade.base,e.blade.tip,t):e.spinning&&(c||i.add(e.weapon.base,e.weapon.tip,t),s&&a.add(s.base,s.tip,t)),this.elements[n].follow(e,t,r)}foeSlash(e,t,n=0){this.foeTrails[n%4].mark(e,t,n6)}update(e){let t=new br,n=new wn,r=new L,i=new R;for(let t=this.bits.length-1;t>=0;t--){let n=this.bits[t];if(n.life-=e,n.life<=0){let e=this.bits.length-1;this.mesh.getColorAt(e,i),this.mesh.setColorAt(t,i),this.bits[t]=this.bits[e],this.bits.pop(),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}}this.bits.forEach((i,a)=>{if(i.swirl){let t=i.v.x,n=i.swirl*e;i.v.x+=-i.v.z*n,i.v.z+=t*n,i.v.y+=1.2*e}else i.v.y-=7*e;i.v.multiplyScalar(1-1.6*e),i.p.addScaledVector(i.v,e);let o=i.size*Math.min(1,i.life/i.max*1.8),s=1+i.v.length()*.45;t.compose(i.p,n.setFromUnitVectors(b3,r.copy(i.v).normalize()),r.set(o*.55,o*s,o*.55)),this.mesh.setMatrixAt(a,t)}),this.mesh.count=this.bits.length,this.mesh.instanceMatrix.needsUpdate=!0,this.rings=this.rings.filter(t=>{t.t+=e;let n=t.t/t.dur;return n>=1?(t.m.removeFromParent(),t.m.geometry.dispose(),t.m.material.dispose(),!1):(t.m.scale.setScalar(.3+t.size*(1-(1-n)**3)),t.m.material.opacity=(1-n)*.9,!0)}),this.flying=this.flying.filter(t=>{t.t+=e;let n=Math.min(1,t.t/t.dur);return t.m.position.lerpVectors(t.from,t.to,n).addScaledVector(t.arc,4*n*(1-n)),t.m.rotation.set(.25,t.t*34,0),n<1||(t.m.removeFromParent(),t.done(),!1)}),this.puffs=this.puffs.filter(t=>(t.t+=e)<t.max),this.puffs.forEach((i,a)=>{i.v.multiplyScalar(1-4*e),i.v.y+=.8*e,i.p.addScaledVector(i.v,e);let o=i.t/i.max,s=i.size*W(0,.18,o)*(1-W(.45,1,o));this.puffMesh.setMatrixAt(a,t.compose(i.p,n.identity(),r.setScalar(Math.max(s,1e-4))))}),this.puffMesh.count=this.puffs.length,this.puffMesh.instanceMatrix.needsUpdate=!0;for(let t of this.trails.flat())t.update(e);for(let t of this.foeTrails)t.update(e);for(let t of this.elements)t.update(e)}},i6=.22,a6=26,o6=5,s6=(e,t,n,r,i)=>t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e))),c6=class{opacity;mesh;marks=[];spare=[];pos=new fo(new Float32Array(7020),3);col=new fo(new Float32Array(9360),4);edge=new R(`#ffffff`);fill=new R(`#ffffff`);row=[new Float32Array(16),new Float32Array(16)];constructor(e=.9){this.opacity=e;let t=new ts;t.setAttribute(`position`,this.pos),t.setAttribute(`color`,this.col),t.setDrawRange(0,0),this.mesh=new ic(t,new ps({vertexColors:!0,transparent:!0,side:2,depthWrite:!1})),this.mesh.frustumCulled=!1}clear(){this.spare.push(...this.marks.splice(0))}carry(e){for(let t of this.marks)t.base.add(e),t.tip.add(e)}add(e,t,n){this.mark(e.getWorldPosition(S3),t.getWorldPosition(C3),n)}mark(e,t,n){this.fill.copy(n[0]).lerp(x3,.25),this.edge.copy(n[2]??n[1]??x3);let[r,i]=this.marks;if(r&&i&&r.tip.distanceTo(i.tip)<.03){r.base.copy(e),r.tip.copy(t),r.age=0;return}let a=this.spare.pop()??{base:new L,tip:new L,age:0};a.base.copy(e),a.tip.copy(t),a.age=0,this.marks.unshift(a),this.marks.length>a6&&this.spare.push(this.marks.pop())}slice(e,t,n){let r=this.marks,i=r[Math.max(0,t-1)],a=r[t],o=r[t+1],s=r[Math.min(r.length-1,t+2)],c=(a.age+(o.age-a.age)*n)/i6,l=Math.max(0,1-c),u=.92*l**.7;for(let t=0;t<3;t++){let r=`xyz`[t],c=s6(i.tip[r],a.tip[r],o.tip[r],s.tip[r],n),l=s6(i.base[r],a.base[r],o.base[r],s.base[r],n);e[t]=c,e[t+3]=c+(l-c)*u*.3,e[t+6]=c+(l-c)*u}e[9]=Math.min(1,l*1.6),w3.subVectors(o.tip,i.tip).multiplyScalar(1-n).addScaledVector(T3.subVectors(s.tip,a.tip),n),w3.cross(T3.set(e[6]-e[0],e[7]-e[1],e[8]-e[2])).normalize().multiplyScalar(.03*l);for(let t=0;t<3;t++){let n=w3.getComponent(t);e[t+10]=e[t]+n,e[t+13]=e[t]-n}}update(e){for(let t of this.marks)t.age+=e;for(;this.marks.length&&this.marks[this.marks.length-1].age>=i6;)this.spare.push(this.marks.pop());let t=0,[n,r]=this.row,i=(e,n,r,i)=>{this.pos.setXYZ(t,e[n],e[n+1],e[n+2]),this.col.setXYZW(t++,r.r,r.g,r.b,i*e[9]*this.opacity)};this.marks.length>1&&this.slice(n,0,0);for(let e=0;e+1<this.marks.length;e++)for(let t=1;t<=o6;t++){this.slice(r,e,t/o6);for(let[e,t,a,o]of[[0,this.edge,1,1],[3,this.fill,.85,.35],[10,this.edge,1,1]])i(n,e,t,a),i(n,e+3,t,o),i(r,e+3,t,o),i(n,e,t,a),i(r,e+3,t,o),i(r,e,t,a);[n,r]=[r,n]}this.pos.needsUpdate=this.col.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,t),this.mesh.visible=t>0}},l6=2.3,u6={fire:{tones:[`#fff3a8`,`#ff9a2a`,`#e8371c`],ink:`#a3160f`,shape:()=>new of(.5),rate:40,ribbon:{lift:0,wave:0,wide:0,alpha:0,bands:0}},water:{tones:[`#ffffff`,`#7fdcff`,`#2f9be8`],ink:`#1c5fb8`,shape:()=>new lf(.5,8,6),rate:130,ribbon:{lift:.24,wave:.12,wide:.6,alpha:.85,bands:1}},leaf:{tones:[`#d8f27a`,`#6fc44a`,`#2f8f3f`],ink:`#1f5a2c`,shape:()=>new ts().setAttribute(`position`,new z([0,-1,0,.5,-.1,.18,0,1,0,0,-1,0,0,1,0,-.5,-.1,.18],3)),rate:190,ribbon:{lift:.06,wave:.16,wide:.07,alpha:.7,bands:3}},lightning:{tones:[`#ffffff`,`#fff27a`,`#ffd21f`],ink:`#8a4dff`,shape:()=>new of(.5),rate:70,ribbon:{lift:.02,wave:0,wide:.1,alpha:.6,bands:1}},ice:{tones:[`#ffffff`,`#c4f0ff`,`#8fd0f5`],ink:`#4a8fd0`,shape:()=>new _l(.12,.3,1.2,5).translate(0,-.1,0),rate:120,ribbon:{lift:.05,wave:.03,wide:.3,alpha:.4,bands:1}}},d6=220,f6=6e3,p6=3,m6=.42,h6=.52,g6=class{mesh;pos=new fo(new Float32Array(f6*3),3);at=new fo(new Float32Array(f6*3),3);n=0;constructor(e){let t=new ts;t.setAttribute(`position`,this.pos),t.setAttribute(`at`,this.at),t.setDrawRange(0,0),this.mesh=new ic(t,new bf({transparent:!0,side:2,depthWrite:!1,uniforms:{time:{value:0},hot:{value:e[0]},warm:{value:e[1]},red:{value:e[2]}},vertexShader:`attribute vec3 at; varying vec3 vAt; void main() { vAt = at; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
        uniform float time; uniform vec3 hot, warm, red; varying vec3 vAt;
        float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
        // How deep inside a tongue of flame this spot is: 0 at its edge, 1 in its heart.
        float tongues(float along, float up, float heat, float seed) {
          float best = -1., home = floor(along);
          for (float i = -1.; i <= 1.; i++) {
            float id = home + i + seed, r = hash(id), q = hash(id + 9.7);
            float y = up / max(.02, heat * mix(.42, 1., r) * (.84 + .16 * sin(time * (11. + 8. * q) + r * 40.)));
            if (y >= 1.) continue;
            // The tip trails behind the spin and sways, the foot stays put.
            float x = along - (home + i + .5 + (q - .5) * .5) + .55 * y * y + .2 * y * sin(y * 4.5 - time * 13. + q * 30.);
            float wide = .74 * pow(1. - y, .85) * (.72 + .28 * smoothstep(0., .3, y));
            best = max(best, min(1. - abs(x) / wide, (1. - y) * 1.5));
          }
          return best;
        }
        void main() {
          float k = vAt.z, up = vAt.y, heat = smoothstep(0., .2, k) * (1. - .75 * smoothstep(.45, 1., k));
          float gone = smoothstep(.45, 1., k), rise = up - gone * .45;
          float f = max(tongues(vAt.x * 3.6, rise, heat, 0.), tongues(vAt.x * 6.1 + 3.3, rise, heat * .6, 57.) - .05);
          // Burning out: eaten away from below, until only the tips are left.
          f = min(f, mix(1., rise * 5., gone)) - gone * .55;
          float soft = fwidth(f) * .8 + .001;
          // The foot has no edge: it fades into the glow of the blade.
          float a = smoothstep(0., soft, f) * smoothstep(0., .16, up); if (a < .01) discard;
          vec3 c = mix(red, warm, smoothstep(.16 - soft, .16 + soft, f)); c = mix(c, hot, smoothstep(.62 - soft, .62 + soft, f + .1 * (1. - gone) - .55 * up));
          gl_FragColor = vec4(c, a * .96);
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}tall=.82;begin(e,t){this.n=0,this.tall=t>1?.6:.82,this.mesh.material.uniforms.time.value=e}add(e,t,n,r){if(this.n+6>f6)return;let i=(e,t,n)=>{let r=Math.min(1,e.t/h6),i=e.a+e.t*.9,a=Math.min(2.25,e.r+.45*(1-(1-r)**2)+n*.22);this.pos.setXYZ(this.n,Math.sin(i)*a,Math.max(.03,e.y-.22)+n*this.tall,Math.cos(i)*a),this.at.setXYZ(this.n++,t,n,r)};i(e,n,0),i(t,r,0),i(t,r,1),i(e,n,0),i(t,r,1),i(e,n,1)}end(){this.pos.needsUpdate=this.at.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,this.n),this.mesh.visible=this.n>0}},_6={a:0,r:0,y:0,t:0},v6={..._6},y6=class{group=new Ci;specks=[];bolts=[];marks=[];meshes=new Map;strip;pos=new fo(new Float32Array(f6*3),3);col=new fo(new Float32Array(f6*4),4);kind=`fire`;tones=[new R,new R,new R];blaze=new g6(this.tones);r;owed=0;sparkIn=0;clock=0;constructor(e){this.r=h4(e);for(let[e,t]of Object.entries(u6)){let n=t.shape(),r=e===`leaf`,i=new rl(n,new ps({side:r?2:0}),d6),a=new rl(r?n:n.clone().scale(1.35,1.15,1.35),new ps({color:t.ink,side:1}),d6);i.setColorAt(0,x3),a.instanceMatrix=i.instanceMatrix,i.frustumCulled=a.frustumCulled=!1,i.count=a.count=0,a.visible=!r&&e!==`fire`,this.meshes.set(e,{body:i,ink:a}),this.group.add(i,a)}let t=new ts;t.setAttribute(`position`,this.pos),t.setAttribute(`color`,this.col),t.setDrawRange(0,0),this.strip=new ic(t,new ps({vertexColors:!0,transparent:!0,side:2,depthWrite:!1})),this.strip.frustumCulled=!1,this.group.add(this.strip,this.blaze.mesh)}follow(e,t,n){if(this.group.position.copy(e.root.position),!e.spinning){this.owed=0;return}this.kind!==e.element&&(this.specks.length=this.bolts.length=this.marks.length=0,this.kind=e.element);let r=u6[this.kind];this.tones.forEach((e,n)=>e.set(r.tones[n]).lerp(t[0],this.kind===`leaf`&&n===2?.8:n*.12));let i=e.weapon.off?[e.weapon,e.weapon.off]:[e.weapon];this.owed+=r.rate*n,this.sparkIn-=n;let a=Math.floor(this.owed);this.owed-=a,i.forEach((t,n)=>{let r=t.tip.getWorldPosition(S3).sub(e.root.position),o=Math.atan2(r.x,r.z),s=Math.min(1.5,Math.hypot(r.x,r.z)),c=this.marks.find(e=>e.hand===n),l=c?c.u+Math.atan2(Math.sin(o-c.a),Math.cos(o-c.a)):o+n*40;this.marks.unshift({a:o,r:s,y:r.y,t:0,hand:n,u:l});for(let e=n;e<a;e+=i.length)this.shed(o,s,r.y);if(this.kind===`lightning`&&this.sparkIn<=0)for(let e=0;e<3;e++)this.zap(o-e*H(this.r,.7,1.7),s*(e?1.05:.7),r.y)}),this.sparkIn<=0&&(this.sparkIn=.035)}shed(e,t,n){if(this.specks.length>=d6)return;let r=this.r,i={t:0,a:e-H(r,0,.35),from:t*H(r,.6,1),y:n+H(r,-.1,.1),seed:r()*6.28},a=(e,t,n,r,a,o)=>{this.specks.push({...i,max:e,turn:t,to:Math.min(n,l6-o*.8),rise:r,fall:a,size:o})};switch(this.kind){case`fire`:a(H(r,.45,.85),1.1,H(r,1.5,2.3),H(r,.9,2),0,H(r,.05,.1));break;case`water`:a(H(r,.35,.6),1.7,H(r,1.6,2.3),H(r,.6,2.2),7,H(r,.07,.17));break;case`leaf`:a(H(r,.55,1),3.4,H(r,1,2.3),H(r,-.5,1),.3,H(r,.1,.18));break;case`lightning`:a(H(r,.15,.35),.8,H(r,1.4,2.3),H(r,-1.5,1.5),0,H(r,.05,.11));break;case`ice`:a(H(r,.4,.7),.35,H(r,1.5,2.3),H(r,-.5,.5),0,H(r,.16,.36))}}zap(e,t,n){let r=H(this.r,.09,.17),i=H(this.r,-1.1,-.3),a=H(this.r,.1,1.3),o=new L(Math.sin(e)*t,n,Math.cos(e)*t);for(let s=1;s<=6;s++){let c=s/6,l=(s%2?1:-1)*H(this.r,.05,.2)*(s<6),u=e+i*c+l,d=t+(2.2199999999999998-t)*c,f=new L(Math.sin(u)*d,n+(a-n)*c+l*.7,Math.cos(u)*d);this.bolts.push({t:0,max:r,p:o,q:f,wide:.1*(1.15-c*.7)}),o=f}}update(e){this.clock+=e;for(let t of this.specks)t.t+=e;for(let t of this.bolts)t.t+=e;for(let t of this.marks)t.t+=e;this.specks=this.specks.filter(e=>e.t<e.max),this.bolts=this.bolts.filter(e=>e.t<e.max),this.marks=this.marks.filter(e=>e.t<(this.kind===`fire`?h6:m6));for(let[e,{body:t,ink:n}]of this.meshes){let r=0;if(e===this.kind){for(let e of this.specks)this.place(e,r++,t);for(let e of this.bolts)if(r<d6){C3.copy(e.q).sub(e.p);let n=C3.length(),i=e.wide*(1-(e.t/e.max)**2);E3.setFromUnitVectors(b3,C3.divideScalar(n)),S3.copy(e.p).add(e.q).multiplyScalar(.5),t.setMatrixAt(r,t6.compose(S3,E3,C3.set(i*2,n*1.25,i*2))),t.setColorAt(r++,this.tones[e.t<e.max*.35?0:1])}}t.count=n.count=r,r&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}this.sheet(),this.flames()}place(e,t,n){let r=e.t/e.max,i=1-(1-r)**2,a=e.a+e.turn*e.t,o=e.from+(e.to-e.from)*i;S3.set(Math.sin(a)*o,Math.max(.06,e.y+e.rise*e.t-e.fall*e.t*e.t/2),Math.cos(a)*o);let s=e.size*W(0,.12,r+.04)*(1-W(.55,1,r))+1e-4,c=Math.sin(a),l=Math.cos(a);switch(C3.set(s,s,s),this.kind){case`fire`:S3.x+=Math.sin(e.t*9+e.seed)*.06,E3.identity(),C3.set(s*.7,s*1.3,s*.7);break;case`water`:E3.setFromUnitVectors(b3,T3.set(c*1.5+l,e.rise-e.fall*e.t,l*1.5-c).normalize()),C3.set(s*.8,s*1.5,s*.8);break;case`leaf`:E3.setFromEuler(e6.set(e.seed+e.t*9,a+e.seed*2,e.seed*3+e.t*7));break;case`lightning`:E3.setFromEuler(e6.set(e.seed,a,e.seed));break;case`ice`:E3.setFromUnitVectors(b3,T3.set(c+l*.25,.3+Math.sin(e.seed)*.35,l-c*.25).normalize())}n.setMatrixAt(t,t6.compose(S3,E3,C3));let u=this.kind===`leaf`?Math.floor(e.seed*5)%3:r<.22?0:r<.55?1:2;n.setColorAt(t,this.kind===`ice`?this.tones[Math.floor(e.seed*5)%3]:this.tones[u])}sheet(){if(this.kind===`fire`){this.strip.visible=!1;return}let{lift:e,wave:t,wide:n,alpha:r,bands:i}=u6[this.kind].ribbon,a=0,o=(e,t,n)=>{this.pos.setXYZ(a,e.x,e.y,e.z),this.col.setXYZW(a++,t.r,t.g,t.b,n)},s=(r,i,a,o)=>{let s=r.t/m6,c=r.r+(2.25-r.r)*(1-(1-s)**1.6)*(1-a*.22),l=n*Math.sin(Math.PI*Math.min(1,.12+s*.88)),u=r.a+r.t*1.2-a*.5,d=Math.min(l6,c-i*l);return o.set(Math.sin(u)*d,r.y+(1-i)*e*(.3+s)+Math.sin(r.a*5+a*2)*t*s+a*.22-.1*s,Math.cos(u)*d)};for(let e of[0,1]){let t=null;for(let n of this.marks)if(n.hand===e){if(t){let e=Math.atan2(Math.sin(n.a-t.a),Math.cos(n.a-t.a)),c=(t,r,i)=>{t.a=i.a+e*r,t.r=i.r+(n.r-i.r)*r,t.y=i.y+(n.y-i.y)*r,t.t=i.t+(n.t-i.t)*r};for(let e=0;e<p6&&a+i*12<=f6;e++){c(_6,e/p6,t),c(v6,(e+1)/p6,t);let n=e=>r*(1-W(.55,1,e/m6)),a=n(_6.t),l=n(v6.t);for(let e=0;e<i;e++)for(let[t,n,r]of[[0,.28,this.tones[0]],[.28,1,this.tones[this.kind===`water`?2:1]]])s(_6,t,e,S3),s(_6,n,e,C3),s(v6,t,e,w3),s(v6,n,e,T3),o(S3,r,a),o(C3,r,a),o(T3,r,l),o(S3,r,a),o(T3,r,l),o(w3,r,l)}}t=n}}this.pos.needsUpdate=this.col.needsUpdate=!0,this.strip.geometry.setDrawRange(0,a),this.strip.visible=a>0}flames(){if(this.blaze.begin(this.clock,this.marks.some(e=>e.hand)?2:1),this.kind===`fire`)for(let e of[0,1]){let t=null;for(let n of this.marks)if(n.hand===e){if(t&&Math.abs(n.u-t.u)<2)for(let e=0;e<p6;e++){let r=(e,r)=>{let i=t;return e.a=i.a+(n.u-i.u)*r,e.r=i.r+(n.r-i.r)*r,e.y=i.y+(n.y-i.y)*r,e.t=i.t+(n.t-i.t)*r,i.u+(n.u-i.u)*r},i=r(_6,e/p6),a=r(v6,(e+1)/p6);this.blaze.add(_6,v6,i,a)}t=n}}this.blaze.end()}};function b6(e){if(e.length<2)return null;let t=e.map(e=>e.x),n=e.map(e=>e.y),r=Math.min(...t),i=Math.max(...t),a=Math.min(...n),o=Math.max(...n),s=Math.max(i-r,o-a);if(!(s>0)||!Number.isFinite(s))return null;let c=(r+i)/2,l=(a+o)/2;return{points:e.map(e=>({x:(e.x-c)/s*2,y:(e.y-l)/s*2}))}}function x6(e,t){let n=e.points,r=n.map((e,t)=>t?Math.hypot(e.x-n[t-1].x,e.y-n[t-1].y):0),i=Math.min(1,Math.max(0,t))*r.reduce((e,t)=>e+t,0);for(let e=1;e<n.length;e++){if(i<=r[e]&&r[e]>0){let t=i/r[e],a=n[e-1],o=n[e];return{x:a.x+(o.x-a.x)*t,y:a.y+(o.y-a.y)*t}}i-=r[e]}return n[n.length-1]}function S6(e){let t=e.points[0],n=e.points[e.points.length-1],r=Math.hypot(n.x-t.x,n.y-t.y)||1;return{x:(n.x-t.x)/r,y:(n.y-t.y)/r}}var C6=(e,t,n,r)=>({points:[{x:e,y:t},{x:n,y:r}]}),w6=(e,t,n)=>new L(e,t,n),T6=[`suit`,`fold`,`trim`,`under`,`plate`,`scarf`,`scarfDeep`,`scarfLight`,`skin`,`crease`,`wrap`,`wrapDeep`,`ink`,`white`,`steel`,`steelDeep`,`gold`,`leather`,`leatherDeep`,`straw`,`strawDeep`,`paper`],E6={skin:`#f0b48a`,crease:`#c4835f`,wrap:`#e8dcc6`,wrapDeep:`#b3a182`,ink:`#221c2b`,white:`#ffffff`,steel:`#e1e9f2`,steelDeep:`#76839a`,gold:`#f0b63c`,leather:`#8a5a3a`,leatherDeep:`#573524`,straw:`#dcbc78`,strawDeep:`#a47c42`,paper:`#f4ead2`};function eb(e){let t=e=>new R(e),n=(e,n,r)=>e.clone().lerp(t(n),r),r=t(i2[e.suit]),i=t(i2[e.scarf]),a=e=>e.r*.3+e.g*.59+e.b*.11,o=a(r),s=o<.1,c=o>.42,l=a(i),u=Object.fromEntries(T6.map(e=>[e,t(E6[e]??`#ffffff`)]));return Object.assign(u,{suit:r,fold:s?r.clone().multiplyScalar(.5):r.clone().multiplyScalar(c?.6:.52),trim:c?n(r.clone().multiplyScalar(.34),`#2b2f55`,.25):n(r,`#fff2dc`,s?.42:.55),under:s?n(r,`#c9cbe6`,.16):c?n(r.clone().multiplyScalar(.42),`#3a3f66`,.3):n(r,`#1a1424`,.62),plate:t(s&&e.suit===`shadow`?`#6b6880`:`#3a3548`),scarf:i,scarfDeep:i.clone().multiplyScalar(.55),scarfLight:l>.6?n(i.clone().multiplyScalar(.55),`#5a6a9a`,.35):n(i,`#fff4dc`,.6)})}var tb=class{body=new ts;ink=new ts;dye;shade;constructor(e){let t=e.map(e=>{let t=e.g.index?e.g.toNonIndexed():e.g;return{...e,g:t,n:t.getAttribute(`position`).count}}),n=(e,t)=>{let n=t.reduce((e,t)=>e+t.n,0),r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Uint16Array(n*4),o=new Float32Array(n*4),s=0;for(let e of t){r.set(e.g.getAttribute(`position`).array,s*3),i.set(e.g.getAttribute(`normal`).array,s*3);for(let t=0;t<e.n;t++)a[(s+t)*4]=e.bone,o[(s+t)*4]=1;s+=e.n}return e.setAttribute(`position`,new fo(r,3)).setAttribute(`normal`,new fo(i,3)).setAttribute(`skinIndex`,new fo(a,4)).setAttribute(`skinWeight`,new fo(o,4)),n},r=n(this.body,t);n(this.ink,t.filter(e=>e.ink)),this.dye=new Uint8Array(r),this.shade=new Float32Array(r);let i=0,a=new L;for(let e of t){let t=e.g.getAttribute(`position`);for(let n=0;n<e.n;n++,i++)this.dye[i]=T6.indexOf(e.dye),this.shade[i]=e.shade?e.shade(a.fromBufferAttribute(t,n)):1}}dyed(e,t){let n=t??new ts,r=eb(e),i=T6.map(e=>r[e]);if(!t){for(let e of Object.keys(this.body.attributes))n.setAttribute(e,this.body.getAttribute(e));n.setAttribute(`color`,new fo(new Float32Array(this.dye.length*3),3))}let a=n.getAttribute(`color`);return this.dye.forEach((e,t)=>{let n=i[e],r=this.shade[t];a.setXYZ(t,n.r*r,n.g*r,n.b*r)}),a.needsUpdate=!0,n}},nb=(e,t,n)=>r=>U(n,1,g4((r.y-e)/(t-e))),rb=(e,t,n,r,i=1,a=1,o=1,s=14)=>new lf(e,s,Math.round(s*.7)).scale(i,a,o).translate(t,n,r);function ib(e,t,n,r,i=!1){let a=e.length,o=[],s=[],c=[[-.5,-.25],[-.44,.8],[0,1.1],[.44,.8],[.5,-.25]],l=c.length,u=w6(0,0,0),d=w6(0,0,0);for(let s=0;s<a;s++){let l=e[i?(s+a-1)%a:Math.max(0,s-1)],f=e[i?(s+1)%a:Math.min(a-1,s+1)],p=typeof n==`number`?n:n(s/(a-1));u.subVectors(f,l).normalize(),d.crossVectors(t[s],u).normalize();for(let[n,i]of c){let a=e[s];o.push(a.x+d.x*n*p+t[s].x*i*r,a.y+d.y*n*p+t[s].y*i*r,a.z+d.z*n*p+t[s].z*i*r)}}for(let e=0;e<(i?a:a-1);e++)for(let t=0;t<l-1;t++){let n=e*l+t,r=(e+1)%a*l+t;s.push(n,r,n+1,n+1,r,r+1)}if(!i)for(let[e,t]of[[0,!1],[(a-1)*l,!0]])for(let n=1;n<l-1;n++)s.push(...t?[e,e+n+1,e+n]:[e,e+n,e+n+1]);let f=new ts;return f.setAttribute(`position`,new z(o,3)),f.setIndex(s),f.computeVertexNormals(),f}var ab=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e)),ob=[[.47,0],[.465,.1],[.42,.165],[.3,.2],[.14,.185],[.03,.176]],sb=.82;function cb(e){for(let t=1;t<ob.length;t++){let[n,r]=ob[t],[i,a]=ob[t-1];if(e>=n)return U(r,a,g4((e-n)/(i-n)))}return e<-.02?U(.196,.236,g4((-.02-e)/.11)):.19}var lb=(e,t,n=0)=>w6(Math.sin(e)*(cb(t)+n),t,Math.cos(e)*(cb(t)*sb+n)),ub=e=>w6(Math.sin(e),0,Math.cos(e)/sb).normalize();function db(e,t,n,r=0,i=14){return ib(ab(i,t=>lb(...e(t),r)),ab(i,t=>ub(e(t)[0])),t,n)}function fb(e,t,n,r,i,a=0,o=28){let s=Array.from({length:o},(e,t)=>t/o*Math.PI*2);return ib(s.map(r=>w6(Math.sin(r)*e,n+Math.sin(r+.6)*a,Math.cos(r)*t)),s.map(n=>w6(Math.sin(n)/e,0,Math.cos(n)/t).normalize()),r,i,!0)}function pb(e,t,n,r,i,a,o,s=8){return ib(ab(s,a=>{let o=U(r,i,a);return w6(Math.sin(o)*e,n,Math.cos(o)*t)}),ab(s,n=>{let a=U(r,i,n);return w6(Math.sin(a)/e,0,Math.cos(a)/t).normalize()}),a,o)}var mb=(e,t,n,r,i,a=3)=>ib(ab(a,r=>w6(Math.sin(t)*U(e[0],e[1],r),U(n[0],n[1],r),Math.cos(t)*U(e[0],e[1],r))),ab(a,()=>w6(Math.sin(t),0,Math.cos(t))),r,i),hb=w6(.285,.268,.2765),gb=.25,_b=(e,t,n=0)=>w6(Math.sin(e)*Math.cos(t)*(hb.x+n),gb+Math.sin(t)*(hb.y+n),Math.cos(e)*Math.cos(t)*(hb.z+n)),vb=(e,t)=>w6(Math.sin(e)*Math.cos(t)/hb.x,Math.sin(t)/hb.y,Math.cos(e)*Math.cos(t)/hb.z).normalize(),yb=[`chest`,`head`,`eyes`,`armR`,`elbR`,`armL`,`elbL`,`legR`,`kneeR`,`legL`,`kneeL`];function bb(){let e=[],t=(t,n,r,i,a=!0)=>{e.push({g:r,dye:n,shade:i,ink:a,bone:yb.indexOf(t)})},n=(e,n,r,i)=>t(e,n,r,i,!1),r=Math.PI,i=new af([...ob].reverse().map(([e,t])=>new I(t,e)).flatMap((e,t,n)=>t<n.length-1?[e,e.clone().lerp(n[t+1],.5)]:[e]),32).scale(1,1,sb),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=a.getZ(e),i=1+.03*Math.sin(Math.atan2(t,r)*9)*W(.26,.08,n);a.setX(e,t*i),a.setZ(e,r*i)}i.computeVertexNormals(),t(`chest`,`suit`,i,e=>1-.22*W(.2,.06,e.y)*(.6+.4*Math.sin(Math.atan2(e.x,e.z)*9)));let o=e=>t=>[e*U(1.05,-.42,t**.85),U(.415,.085,t)],s=e=>{let t=g4((.415-e)/.33);return Math.max(0,U(1.05,-.42,t**.85))},c=[],l=[];for(let e=0;e<=6;e++)for(let t=0;t<=4;t++){let n=U(.425,.2,e/6),r=lb(U(-1,1,t/4)*s(n),n,.004);if(c.push(r.x,r.y,r.z),e<6&&t<4){let n=e*5+t;l.push(n,n+5,n+1,n+1,n+5,n+6)}}let u=new ts;u.setAttribute(`position`,new z(c,3)),u.setIndex(l),u.computeVertexNormals(),n(`chest`,`under`,u),t(`chest`,`trim`,db(o(-1),.052,.009,.003),void 0,!1),t(`chest`,`trim`,db(o(1),.056,.014,.006)),n(`chest`,`fold`,db(e=>{let[t,n]=o(1)(e);return[t+.02,n-.034]},.012,.008,.004));for(let e of[r,r-.62,r+.62,1.55,-1.55])n(`chest`,`fold`,db(t=>[e,U(.4,.09,t)],e===r?.016:.011,.005,.001,6));for(let e of[.33,.215])n(`chest`,`fold`,db(t=>[U(1.55,2*r-1.55,t),e],.011,.005,.001,14));let d=(e,t,n,r,i)=>{let a=new af([new I(t-.02,r-.004),new I(t,r),new I(U(e,t,.5),U(n,r,.55)),new I(e,n)],48).scale(1,1,.86),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++){let t=1+i*W(n,r,o.getY(e))*Math.sin(Math.atan2(o.getX(e),o.getZ(e))*12);o.setX(e,o.getX(e)*t),o.setZ(e,o.getZ(e)*t)}return a.computeVertexNormals(),a},f=e=>.86+.14*Math.sin(Math.atan2(e.x,e.z)*12);t(`chest`,`under`,d(.18,.226,0,-.158,.02),f),t(`chest`,`suit`,d(.182,.238,.04,-.124,.025),f),n(`chest`,`fold`,new gl(.222,24).rotateX(r/2).scale(1,1,.86).translate(0,-.118,0)),n(`chest`,`suit`,rb(.17,0,-.075,0,1.12,.6,.95,18)),n(`chest`,`trim`,d(.2325,.2435,-.096,-.127,.025));for(let[e,n,r]of[[.024,.189,.004],[.056,.193,-.005],[.088,.19,.005]])t(`chest`,`scarf`,fb(n,n*.86,e,.04,.012,r),t=>.8+.2*W(e-.02,e+.012,t.y));t(`chest`,`scarfLight`,fb(.207,.18,.056,.015,.009,-.004),void 0,!1),t(`chest`,`scarfLight`,rb(.022,.03,.056,.187,1.3,1,.8,8));for(let e of[-1,1]){t(`chest`,`scarf`,new uf(.04,.021,7,14).scale(1.35,.85,1.1).rotateZ(e*.35).rotateY(-e*.35).translate(e*.068,.072,-.188),e=>.72+.28*W(.03,.09,e.y));let r=t=>w6(e*U(.02,.085,t),U(.05,-.105,t),-U(.196,.236,W(0,1,t))),i=()=>w6(e*.2,.15,-1).normalize();t(`chest`,`scarf`,ib(ab(5,r),ab(5,i),e=>U(.034,.062,e),.009),nb(-.1,.05,.8)),n(`chest`,`scarfLight`,ib(ab(1,e=>r(U(.8,.9,e)).addScaledVector(i(),.004)),ab(1,i),.06,.008))}t(`chest`,`scarfDeep`,rb(.032,0,.062,-.2,.85,1.05,.7,10));let p=e=>e.rotateZ(.5).rotateY(.42).translate(-.135,.012,-.212);t(`chest`,`paper`,p(new _l(.036,.036,.15,12).rotateZ(r/2)));for(let e of[-1,1])t(`chest`,`scarfDeep`,p(new _l(.043,.043,.024,12).rotateZ(r/2).translate(e*.08,0,0))),t(`chest`,`gold`,p(new _l(.018,.022,.025,8).rotateZ(-e*r/2).translate(e*.1,0,0)),void 0,!1);n(`chest`,`scarf`,p(new _l(.0385,.0385,.022,12,1,!0).rotateZ(r/2)));let m=(e,t,n=-.02,r=.03)=>{let i=lb(e,n,r);return t.rotateX(-.2).rotateY(e).translate(i.x,n,i.z)};t(`chest`,`leather`,m(1,new hl(.036,.03,4,10).rotateZ(r/2).scale(1,1.05,.72)),nb(-.06,.02,.75)),t(`chest`,`leatherDeep`,m(1,new lf(.047,12,6,0,r*2,0,r*.5).scale(1.2,.72,.72).translate(0,.004,.003)),void 0,!1),n(`chest`,`gold`,m(1,rb(.01,0,.004,.036,1,1,1,8)));for(let e of[-.85,-1.15])t(`chest`,`steel`,m(e,q(w6(0,.01,0),w6(0,-.055,0),.02,.004,4).scale(1,1,.5)),void 0,!1),t(`chest`,`leatherDeep`,m(e,q(w6(0,.01,0),w6(0,.05,0),.011,.011,6)),void 0,!1),t(`chest`,`steelDeep`,m(e,new uf(.015,.005,5,10).translate(0,.064,0)),void 0,!1);let h=(e,t,n,i)=>{let a=new uf(e,t,12,40).rotateX(r/2),o=a.getAttribute(`position`);for(let t=0;t<o.count;t++){let r=Math.atan2(o.getX(t),o.getZ(t)),a=Math.sin(r)*e,s=Math.cos(r)*e,c=o.getX(t)-a,l=o.getY(t),u=o.getZ(t)-s,d=Math.atan2(l,Math.hypot(o.getX(t),o.getZ(t))-e),f=1+n*Math.sin(d*3+r*i);o.setXYZ(t,a+c*f,l*f,s+u*f)}return a.computeVertexNormals(),a},g=(e,t,n)=>r=>{let i=Math.atan2(r.x,r.z),a=Math.atan2(r.y-n,Math.hypot(r.x,r.z)-e);return .83+.17*Math.sin(a*3+i*t)};t(`chest`,`scarf`,h(.13,.065,.09,2).translate(0,.472,.005),g(.13,2,.472)),t(`chest`,`scarf`,h(.142,.042,.1,3).rotateX(.2).rotateZ(.08).translate(0,.425,.012),g(.142,3,.425)),t(`chest`,`scarfDeep`,rb(.042,0,.452,-.185,1.25,1,.75,10)),t(`chest`,`scarf`,fb(.03,.036,0,.034,.008,0,10).rotateZ(r/2).translate(0,.452,-.192),void 0,!1),t(`head`,`suit`,new lf(1,32,22).scale(hb.x,hb.y,hb.z).translate(0,gb,0),e=>U(.8,1,W(0,.2,e.y)));let _=(e,t,n,r,i=.005)=>{let a=Math.sqrt(1-e*e),o=(r,i)=>{let o=U(t,n,r);return w6(e*(hb.x+i),gb+Math.sin(o)*a*(hb.y+i),Math.cos(o)*a*(hb.z+i))};return ib(ab(20,e=>o(e,.001)),ab(20,e=>{let t=o(e,0);return t.y-=gb,t.divide(hb).divide(hb).normalize()}),r,i)};n(`head`,`fold`,_(0,.45,r+.75,.02));for(let e of[-1,1])n(`head`,`fold`,_(e*.56,.42,r+.7,.013));n(`head`,`skin`,new lf(.29,24,6,r/2-.98,1.96,1.24,.6).scale(1,.94,.97).translate(0,gb,0));let v=new lf(1,26,10,r/2-1.12,2.24,1.805,.78),y=v.getAttribute(`position`);for(let e=0;e<y.count;e++){let t=w6(y.getX(e),y.getY(e),y.getZ(e)),n=Math.atan2(t.x,t.z),r=Math.asin(g4(t.y,-1,1)),i=Math.exp(-(n*n)/.02-(r+.27)**2/.012);t.multiply(hb).multiplyScalar(1.045+.055*i+.008*Math.sin(r*34+Math.abs(n)*3.2)),y.setXYZ(e,t.x,t.y+gb,t.z)}v.computeVertexNormals(),t(`head`,`under`,v,e=>.9+.1*Math.sin(e.y*120)),n(`head`,`trim`,((e,t,n,r,i,a)=>ib(ab(12,r=>_b(U(e,t,r),n(r),a)),ab(12,r=>vb(U(e,t,r),n(r))),r,i))(-1.1,1.1,e=>-.235+.02*Math.sin(e*r),.016,.007,.012));for(let e of[-1,1])t(`head`,`suit`,ib(ab(8,t=>_b(e*U(.99,1.02,t),U(.36,-.36,t),.006)),ab(8,t=>vb(e,U(.36,-.36,t))),.04,.02),void 0,!1);t(`head`,`scarf`,fb(.279,.27,.35,.07,.013,0,36),void 0,!1);for(let e of[.32,.38])n(`head`,`scarfDeep`,fb(.2855,.2765,e,.011,.008,0,36));t(`head`,`scarf`,rb(.036,0,.35,-.292,1,1.15,.8,10));for(let e of[-1,1])t(`head`,`scarf`,new uf(.026,.0155,6,12).scale(1.45,.95,1).rotateZ(-e*.45).rotateY(e*.4).translate(e*.052,.366,-.285),e=>.75+.25*W(.34,.39,e.y)),t(`head`,`scarf`,ib(ab(5,t=>w6(e*U(.012,.095+(e>0?.02:0),t),U(.345,.2+(e>0?.03:0),t),-U(.298,.312,Math.sin(t*2.2)))),ab(5,()=>w6(e*.35,0,-1).normalize()),e=>U(.022,.05,e),.008),nb(.2,.34,.82));let b=(e,t,n,r,i)=>pb(.279+i,.27+i,e,-t,t,n,r,14);t(`head`,`steelDeep`,b(.352,.5,.082,.013,.008)),t(`head`,`steel`,b(.352,.45,.064,.012,.014),void 0,!1),n(`head`,`steelDeep`,(e=>ib(e.map(([e,t])=>w6(Math.sin(e)*.3055,t,Math.cos(e)*.2965)),e.map(([e])=>w6(Math.sin(e),0,Math.cos(e))),.0085,.004))([[-.2,.333],[-.115,.357],[-.07,.345],[0,.374],[.07,.345],[.115,.357],[.2,.333]]));for(let e of[-.37,.37])n(`head`,`gold`,rb(.0095,Math.sin(e)*.304,.352,Math.cos(e)*.295,1,1,1,8));for(let e of[-1,1])n(`eyes`,`ink`,rb(.047,e*.098,-.002,0,.82,1.18,.5)),n(`eyes`,`white`,rb(.0165,e*.098+.013,.022,.02,1,1,.6,8)),n(`eyes`,`white`,rb(.008,e*.098-.013,-.022,.021,1,1,.6,6)),n(`head`,`ink`,ib(ab(5,t=>{let n=e*U(.13,.55,t);return w6(Math.sin(n)*.294,U(.3,.312,W(0,1,t))+.006*Math.sin(t*r),Math.cos(n)*.285)}),ab(5,t=>vb(e*U(.13,.55,t),.15)),e=>U(.024,.011,e**1.5),.007));for(let e of[-1,1]){let i=e<0?`armR`:`armL`,a=e<0?`elbR`:`elbL`,o=e<0?`legR`:`legL`,s=e<0?`kneeR`:`kneeL`,c=e*r/2;t(i,`suit`,rb(.082,0,0,0)),t(i,`suit`,q(w6(0,-.172,0),w6(0,.01,0),.08,.077,16),e=>.9+.1*Math.sin(e.y*60+e.x*20)),t(i,`under`,q(w6(0,-.2,0),w6(0,-.15,0),.066,.066,12),void 0,!1),t(i,`trim`,fb(.079,.079,-.165,.022,.008,0,16),void 0,!1);for(let[e,r,a]of[[.028,.083,.95],[-.022,.09,1.1]]){t(i,`plate`,pb(r,r,e,c-a,c+a,.056,.012)),n(i,`scarf`,pb(r+.012,r+.012,e-.018,c-a*.96,c+a*.96,.012,.005));for(let t of[-.6,0,.6])n(i,`scarfLight`,mb([r+.012,r+.012],c+t*a,[e-.012,e+.018],.01,.004,1))}t(a,`under`,rb(.066,0,0,0)),t(a,`under`,q(w6(0,-.08,0),w6(0,0,0),.064,.066)),t(a,`wrap`,q(w6(0,-.19,0),w6(0,-.066,0),.053,.061,14));for(let e=0;e<4;e++)n(a,`wrapDeep`,fb(.0605-e*.0021,.0605-e*.0021,-.083-e*.028,.006,.003,.009,14));for(let n of[-.72,0,.72])t(a,`plate`,mb([.0585,.0525],c+n+r*.12*-e,[-.072,-.186],.034,.014));for(let e of[-.094,-.164])n(a,`scarf`,fb(.0705-(e<-.1?.005:0),.0705-(e<-.1?.005:0),e,.015,.006,0,14));t(a,`skin`,rb(.064,0,-.225,0,1,1,1,16)),n(a,`under`,new lf(.0675,16,6,0,r*2,0,1.35).translate(0,-.225,0)),n(a,`trim`,fb(.067,.067,-.212,.01,.004,0,16));for(let e of[-.55,0,.55])n(a,`crease`,ib(ab(4,t=>{let n=U(.25,1.35,t);return w6(Math.sin(e)*Math.cos(n)*.0635,-.225-Math.sin(n)*.0635,Math.cos(e)*Math.cos(n)*.0635)}),ab(4,t=>{let n=U(.25,1.35,t);return w6(Math.sin(e)*Math.cos(n),-Math.sin(n),Math.cos(e)*Math.cos(n))}),.007,.003));t(a,`skin`,rb(.026,-e*.05,-.228,.036,.85,1.2,.9,10),void 0,!1);let l=e=>.88+.12*Math.sin(e.y*45+Math.atan2(e.x,e.z)*2);t(o,`suit`,rb(.092,0,0,0)),t(o,`suit`,q(w6(0,-.25,0),w6(0,0,0),.09,.094,16),l),n(o,`fold`,mb([.093,.089],c,[-.02,-.24],.014,.005)),t(s,`suit`,rb(.09,0,-.008,0,1,1.05,1,16),l),t(s,`suit`,q(w6(0,-.105,0),w6(0,-.02,0),.07,.088,14),l),t(s,`trim`,fb(.07,.07,-.1,.02,.009,.004,16),void 0,!1),t(s,`wrap`,q(w6(0,-.228,0),w6(0,-.1,0),.056,.065,14));for(let e=0;e<4;e++)n(s,`wrapDeep`,fb(.0635-e*.002,.0635-e*.002,-.122-e*.026,.006,.003,.01,14));for(let e of[-.7,0,.7])t(s,`plate`,mb([.064,.056],e,[-.112,-.218],.037,.014));for(let e of[-.134,-.196])n(s,`scarf`,fb(e<-.15?.0705:.0745,e<-.15?.0705:.0745,e,.015,.006,0,14));t(s,`under`,rb(.077,0,-.246,.02,.84,.62,1.15,16)),t(s,`under`,rb(.04,-e*.026,-.258,.108,.82,.78,1.15,10)),t(s,`under`,rb(.042,e*.021,-.26,.1,1.05,.72,1.05,10)),t(s,`straw`,new _l(.066,.07,.02,18).scale(1.02,1,1.72).translate(0,-.286,.034),e=>Math.sin(e.z*190)>0?1:.86);for(let t of[-1,1])n(s,`strawDeep`,ib(ab(5,n=>w6(U(-e*.003,t*.066,n),-.246+.032*Math.sin(Math.min(1,n*1.15)*2.4)-.022*n,U(.128,0,n))),ab(5,e=>w6(t*e,1-e*.5,.35*(1-e)).normalize()),.016,.008));n(s,`strawDeep`,fb(.066,.074,-.232,.014,.008,0,14))}return new tb(e)}function xb(e,t){if(e===`stars`)return null;let n=[],r=(e,t,r=!0,i)=>n.push({g:t,dye:e,shade:i,ink:r,bone:0}),{PI:i}=Math,a=(e,t)=>{let n=e=>e/36*i*2,r=t=>.262+e*.155*Math.sin(t);return(e,i)=>ib(Array.from({length:36},(e,i)=>lb(n(i),r(n(i)),t+(r(n(i))<.12?.012:0))),Array.from({length:36},(e,t)=>ub(n(t))),e,i,!0)},o=(e,t)=>{r(`leather`,a(e,t)(.046,.011)),r(`leatherDeep`,a(e,t+.007)(.02,.007),!1);let n=-e*.32,o=lb(n,.262+e*.155*Math.sin(n),t+.018);r(`gold`,new uf(.026,.007,6,4).rotateZ(i/4+e*.45).rotateY(n).translate(o.x,o.y,o.z),!1)};return o(-1,.016),t.length>1&&o(1,.026),t.forEach(t=>{let n=(e,n,i=!0)=>r(e,n.applyMatrix4(t),i),a=(e,t,n,r,a=.009)=>fb(t,n,0,r,a,0,16).rotateX(i/2).translate(0,0,e),o=e=>{let n=w6(0,0,e).applyMatrix4(t);r(`leatherDeep`,q(n.clone().setZ(n.z+.03),n.clone().setZ(-.12).setX(n.x*.8),.026,.03,8))};if(e===`sword`){let e=e=>((e-.15)/.92)**2*.1;n(`plate`,new df(new nu(ab(6,t=>w6(0,e(U(.16,1.1,t)),U(.16,1.1,t)))),18,.045,10).scale(.66,1,1)),n(`gold`,a(.18,.033,.05,.036)),n(`gold`,rb(.048,0,e(1.1),1.095,.66,1,.7,12));for(let t of[.3,.335,.37])n(`scarf`,a(t,.032,.049,.026).translate(0,e(t),0),t===.335);for(let t of[.6,.86])n(`scarfLight`,a(t,.031,.047,.016,.006).translate(0,e(t),0),!1)}else if(e===`sai`)n(`leather`,new _l(.036,.026,.36,10).rotateX(-i/2).translate(0,0,.6)),n(`leatherDeep`,a(.44,.036,.036,.03,.008),!1),n(`gold`,rb(.028,0,0,.785,1,1,.8,10),!1),o(.46);else if(e===`staff`)for(let e of[.12,.5])n(`leather`,a(e,.037,.037,.05,.012)),n(`leatherDeep`,a(e,.047,.047,.012,.005),!1),o(e);else for(let e of[.2,.36])n(`leather`,a(e,.066,.052,.034,.01)),o(e)}),new tb(n)}var Sb=l4({vertexColors:!0,rim:.28,side:2,key:`char2`}),Cb=u4(.013),wb={suit:`midnight`,scarf:`red`,weapon:`sword`},Tb=null,Eb=class{mesh;gear=new Ci;constructor(e,t){Tb??=bb();let n=new xc(yb.map(e=>t[e]),yb.map(()=>new br));this.mesh=new gc(Tb.dyed(wb),Sb),this.mesh.castShadow=!0;for(let t of[this.mesh,new gc(Tb.ink,Cb)])t.bind(n,new br),t.frustumCulled=!1,e.add(t);t.chest.add(this.gear)}dress(e,t){Tb.dyed(e,this.mesh.geometry);for(let e of this.gear.children)e.geometry.dispose();this.gear.clear();let n=xb(e.weapon,t.map(e=>(e.updateMatrix(),e.matrix)));if(!n)return;let r=new ic(n.dyed(e),Sb);r.castShadow=!0,this.gear.add(r,new ic(n.ink,Cb))}};function e8(){let e={value:new R},t={value:new R},n=l4({rim:.3,side:2,key:`ribbon`,vertexHead:`attribute vec2 aAlong; varying vec2 vAlong;`,vertexBody:`vAlong = aAlong;`,fragmentHead:`varying vec2 vAlong; uniform vec3 uStripe, uHem;`,fragmentColor:`float edge = min(vAlong.x, 1.-vAlong.x), v = vAlong.y;
      diffuseColor.rgb = mix(diffuseColor.rgb, uHem, 1.-smoothstep(.09,.12,edge));
      diffuseColor.rgb = mix(diffuseColor.rgb, uStripe, step(.80,v)*step(v,.85) + step(.89,v)*step(v,.94));`}),r=n.onBeforeCompile;return n.onBeforeCompile=(i,a)=>{r.call(n,i,a),Object.assign(i.uniforms,{uStripe:e,uHem:t})},{material:n,dress(r){let i=eb(r);n.color.copy(i.scarf),e.value.copy(i.scarfLight),t.value.copy(i.scarfDeep)}}}var J=(e,t,n)=>new L(e,t,n),t8={y:0,lean:0,twist:0,headX:0,headY:0,rX:.1,rZ:-.22,rE:-.35,lX:.1,lZ:.22,lE:-.35,rL:0,rK:.06,lL:0,lK:.06,wX:0,wY:0},n8={hits:[.12],free:.16,lock:.38,end:.52,keys:[[.05,{rX:-.9,rE:-.5,lX:-.8,lZ:.3,lE:-1.2,lean:.12,rL:.3,lL:-.4,lK:.4,y:-.05}],[.22,{rX:-.9,rE:-.5,lX:-.5,lZ:.4,lE:-1.2,lean:.2,rL:.5,lL:-.65,lK:.6,y:-.09}]]},r8={hits:[.17],free:.17,lock:.6,end:.6,keys:[[.1,{rX:-1.4,rZ:.7,rE:-1.9,twist:.8,lean:.05,lX:-.8,lE:-1}],[.2,{rX:-1.5,rZ:-.5,rE:-.05,twist:-.5,lean:.25,lX:.7,rL:.4,lL:-.6,lK:.4}],[.3,{rX:-1.4,rZ:-.7,rE:-.1,twist:-.55,lean:.2,lX:.7,rL:.4,lL:-.6,lK:.4}]]},i8={from:.2,to:.88},a8={y:-.13,rL:.3,rK:.5,lL:-.55,lK:.75},o8={hits:[.4,.68],free:i8.to,lock:1.05,end:1.05,keys:[[.16,{...a8,y:-.24,rL:-.35,rK:.95,lL:-.75,lK:1.15,lean:.35,rX:-.7,rZ:-.5,rE:-.6,lX:-.9,lZ:-.2,lE:-1.4}],[.3,{...a8,lean:.08,rX:-.2,rZ:-1.3,rE:-.1,lX:-.5,lZ:.9,lE:-.9}],[i8.to,{...a8,lean:.1,rX:-.2,rZ:-1.3,rE:-.1,lX:-.5,lZ:.9,lE:-.9}]]},s8=e=>({hits:[],free:e,lock:e,end:e+.12,keys:[[.06,{lean:-.62,twist:.12,headX:-.4,headY:.1,y:-.09,rL:.5,lL:-.6,rK:.35,lK:.35}],[Math.max(.1,e*.6),{lean:-.42,twist:.08,headX:-.1,y:-.13,rL:.55,lL:-.6,rK:.5,lK:.55}]]}),c8={hits:[],free:.3,lock:.3,end:.56,keys:[[.07,{lean:1,twist:.25,headX:-.7}],[.2,{lean:.8,twist:-.3,headX:-.6}],[.36,{lean:.15,twist:.2,headX:-.2}]]},l8=1,u8={leap:.2,land:.95,again:4.6},d8=.1,f8=.14,p8=.62,m8=1.9,h8=new I,g8=new wn;function _8(e){let t=g4((e-i8.from)/(i8.to-i8.from));return U(-.7*W(0,i8.from,e),Math.PI*4,U(t,W(0,1,t),.6))}var v8=class{root=new Ci;mood=`idle`;blocking=!1;party=0;tada=!1;act=0;actT=-1;raised=!1;travel=new I;walk=new I;footfalls=[];element=`fire`;rollWay=`back`;rollT=9;guard=0;jolt=null;lifted=0;headScale=1;weapon;weaponName=`sword`;outfit;scarf=e8();body=new Ci;hips=new Ci;chest=new Ci;head=new Ci;armR=new Ci;elbR=new Ci;handR=new Ci;handL=new Ci;backL=new Ci;armL=new Ci;elbL=new Ci;legR=new Ci;kneeR=new Ci;legL=new Ci;kneeL=new Ci;back=new Ci;eyes=new Ci;pose={...t8};move=null;moveT=0;moveFrom={...t8};onHit=null;stroke=null;leftHanded=!1;path={points:[]};backhand=!1;get blade(){return this.leftHanded&&this.weapon.off?this.weapon.off:this.weapon}stride=0;steps=new I;gait=0;whip=0;grip=0;joints=[this.chest,this.armR,this.elbR,this.handR,this.armL,this.elbL,this.handL];was=this.joints.map(()=>new wn);meltT=9;clock=0;armed=0;ribbons=[];constructor(e){this.root.add(this.body),this.body.add(this.hips),this.hips.position.y=.58,this.hips.add(this.chest),this.head.position.y=.5,this.chest.add(this.head),this.eyes.position.set(0,.238,.262),this.head.add(this.eyes);let t=[[this.armR,this.elbR,this.handR,-1],[this.armL,this.elbL,this.handL,1]];for(let[e,n,r,i]of t)e.position.set(i*.175,.385,0),this.chest.add(e),n.position.y=-.2,e.add(n),r.position.y=-.225,n.add(r);let n=[[this.legR,this.kneeR,-1],[this.legL,this.kneeL,1]];for(let[e,t,r]of n)e.position.set(r*.095,-.03,0),this.hips.add(e),t.position.y=-.25,e.add(t);this.chest.add(this.back,this.backL),this.ribbons=[new y8(this.scarf.material,.72,.13,-.05),new y8(this.scarf.material,.55,.11,.06)];for(let e of this.ribbons)this.root.add(e.mesh);let{chest:r,head:i,eyes:a,armR:o,elbR:s,armL:c,elbL:l,legR:u,kneeR:d,legL:f,kneeL:p}=this;this.outfit=new Eb(this.root,{chest:r,head:i,eyes:a,armR:o,elbR:s,armL:c,elbL:l,legR:u,kneeR:d,legL:f,kneeL:p}),this.dress(e)}dress(e){this.scarf.dress(e),this.weapon?.root.removeFromParent(),this.weapon?.off?.root.removeFromParent(),this.weaponName=e.weapon,this.element=a2[e.scarf],this.weapon=v3(e.weapon),this.sling(this.back,-1),this.sling(this.backL,1),this.outfit.dress(e,this.weapon.off?[this.back,this.backL]:[this.back]),this.mount()}sling(e,t){let n=this.weaponName===`sai`,r=J(-t*.66,-.75,.05).normalize(),i=J(0,0,-1);i.addScaledVector(r,-i.dot(r)).normalize();let a=n?i:new L().crossVectors(r,i),o=new L().crossVectors(a,r);e.quaternion.setFromRotationMatrix(new br().makeBasis(o,a,r)),e.position.set(t*(n?.21:.13),n?.5:.47,n&&t>0?-.3:-.26)}mount(){let e=this.armed>0,t=e?this.handR:this.back;if(this.weapon.root.parent===t)return;t.add(this.weapon.root);let n=this.weapon.off?.root;n&&(e?this.handL:this.backL).add(n),this.weapon.root.position.set(0,0,e?0:{sword:0,sai:0,stars:.25,nunchucks:.12,staff:.36}[this.weaponName]),this.weapon.root.rotation.z=e&&this.weaponName===`nunchucks`?-Math.PI/2:0}get busy(){return this.acting||this.actT>=0&&this.actT<u8.land}get acting(){return this.move!==null&&this.moveT<this.move.lock||this.rollT<.74||this.sliding}get guarding(){return this.blocking&&!this.busy&&!this.jumping}get spinning(){return this.move===o8&&this.moveT>i8.from&&this.moveT<i8.to}attack(e,t,n=!1){if(this.busy)return!1;let r=!t&&this.weaponName!==`stars`;return this.begin(r||t?n8:r8,e),r&&(t=this.backhand?C6(-1,.4,1,-.3):C6(1,.4,-1,-.3),this.backhand=!this.backhand),this.stroke=t??null,this.path={points:t?t.points:[]},this.leftHanded=n&&!!this.weapon.off,this.leads=t&&t.points[0].x<-.1?-1:1,!0}special(e){return this.busy||this.jumping?!1:(this.begin(o8,e),!0)}both=0;leads=1;get rolling(){return this.rollT<p8}roll(e){return this.move&&this.moveT>=this.move.free&&this.cut(),this.busy||this.jumping?!1:(this.cut(),this.rollWay=e,this.rollT=0,this.armed=2.5,!0)}leapT=9;leapLong=0;slideT=9;slideLong=0;nimble(){return this.jumping||this.sliding||this.rolling||this.move&&this.moveT<this.move.free?!1:(this.cut(),!0)}jump(e=.75){return this.sliding&&this.slideT<.55&&(this.slideT=this.slideLong),this.nimble()?(this.leapT=0,this.leapLong=e,this.dusty=1,!0):!1}slide(e=.7){return this.nimble()?(this.slideT=0,this.slideLong=e,this.armed=2.5,this.dusty=0,!0):!1}get jumping(){return this.leapT<this.leapLong}get sliding(){return this.slideT<this.slideLong}get clearance(){return this.jumping?this.air(this.leapT)+.2*W(.05,.15,this.leapT)*(1-W(this.leapLong-.15,this.leapLong-.03,this.leapT)):0}air(e){let t=this.leapLong;return e<=0||e>=t?0:1.2*(1-Math.abs(2*e/t-1)**(2+Math.max(0,t-.75)*2.4))}dusty=0;stumble(){this.rolling||this.move===o8||(this.sliding&&(this.slideT=this.slideLong),this.cut(),this.begin(this.jolt=c8))}flinch(e=.18){!this.rolling&&this.move!==o8&&(this.cut(),this.begin(this.jolt=s8(Math.max(.18,e))))}get reeling(){return this.move&&this.move===this.jolt?Math.max(0,this.move.lock-this.moveT):0}celebrate(e){if(this.tada=!1,this.mood!==`cheer`){this.actT=-1;return}if(this.actT<0){if(this.acting||this.move)return;this.act=this.party++%3,this.actT=0;return}let t=this.actT;this.actT+=e,this.tada=t<u8.land&&this.actT>=u8.land,this.actT>u8.again&&!this.move&&(this.actT=-1)}cheerPose(){let e=this.actT,t={y:-.03+Math.sin(this.clock*2.6)*.01,lean:-.1,twist:0,headX:-.12,headY:0,rL:.02,rK:.1,lL:-.06,lK:.1};if(e<u8.leap)return{y:-.22,lean:.55,headX:-.3,rX:.8,lX:.8,rZ:-.5,lZ:.5,rL:-.95,rK:1.7,lL:-.95,lK:1.7};if(this.act===0){if(e<u8.land-.12)return{y:0,lean:.6,headX:.25,rL:-1.8,rK:2.1,lL:-1.7,lK:2.1,rX:-.7,rZ:-.5,rE:-1.1,lX:-.7,lZ:.5,lE:-1.1};if(e<1.65)return{y:-.27,lean:.55,headX:-.5,headY:0,rL:.25,rK:1.75,lL:-1.35,lK:1.5}}else if(this.act===1){if(e<u8.land-.1)return{y:-.12,lean:.1,rL:.3,rK:.5,lL:-.5,lK:.7};if(e<1.75)return{y:-.2,lean:.22,twist:.25,headX:-.12,headY:0,rL:.75,rK:.3,lL:-1.05,lK:1.1}}else{if(e<u8.land-.12)return{y:0,lean:.05,headX:-.15,rL:-.5,rK:1.5,lL:-1.3,lK:1.9};if(e<1.35)return{y:-.2,lean:.2,headX:-.3,rL:-.5,rK:.95,lL:-.5,lK:.95};if(e<2.05)return{y:-.02,lean:.8,headX:.25,rL:0,rK:.05,lL:0,lK:.05}}return t}cheerArms(){let e=this.actT,t=(t,n)=>W(t,t+.14,e)*(1-W(n,n+.16,e)),n=!!this.weapon.off,r=J(0,0,1),i=e=>{let t=Math.sin(this.clock*5.2)*.07;this.aim(!1,J(-.62,1+t,.1),r,e),n?this.aim(!0,J(.62,1+t,.1),r,e):this.hold(!0,J(.27,.07,.1),J(.3,-.2,1),J(0,1,0),e)};if(this.act===0){let n=t(u8.land-.1,1.65);this.hold(!0,J(.24,-.2,.3),J(1,.05,.3),J(0,1,0),n),this.aim(!1,J(-1,.55,-.45),r,n),i(W(1.7,1.95,e))}else if(this.act===1){let n=t(.05,u8.land-.12),a=t(u8.land-.08,1.75);this.aim(!1,J(-1,.05,.1),r,n),this.aim(!0,J(1,.15,-.1),J(0,0,-1),n),this.aim(!1,J(-.55,.12,1),J(0,1,0),a),this.aim(!0,J(.75,.5,-.8),J(0,1,0),a),i(W(1.8,2.05,e))}else{i(t(.12,u8.land));let a=t(u8.land-.05,1.3),o=t(1.35,2.05);this.aim(!1,J(-1,-.25,.25),r,a),this.aim(!0,J(1,-.25,.25),r,a),this.aim(!1,J(-.75,-.7,-.25),r,o),this.hold(!0,J(.03,.27,.3),J(.35,1,.1),J(0,0,1),n?0:o),n&&this.aim(!0,J(.75,-.7,-.25),r,o),i(W(2.1,2.35,e))}let a=W(u8.land,u8.land+.15,e)*(this.act===0&&e<1.7?0:1)*(this.act===1&&e<1.8?.2:1);this.legR.rotation.z-=.22*a,this.legL.rotation.z+=.22*a}begin(e,t){this.move=e,this.moveT=0,this.onHit=t??null,this.stroke=null,this.leftHanded=!1,this.moveFrom={...this.pose},this.armed=2.5}cut(){this.move&&(this.move=null,this.onHit=null,this.meltT=0,this.joints.forEach((e,t)=>this.was[t].copy(e.quaternion)))}get slashing(){return(this.move===n8||this.move===r8)&&this.moveT>.04&&this.moveT<.3}basePose(e){let t={...t8},n=this.clock;if(this.mood===`run`){let n=Math.sin(this.stride),r=Math.cos(this.stride),i=g4(e/6,.4,1.2);Object.assign(t,{y:Math.abs(r)*.075*i-.03,lean:.3*i,twist:n*.16,headX:-.2*i,rL:n*.95*i,lL:-n*.95*i,rK:.35+Math.max(0,r)*1.25,lK:.35+Math.max(0,-r)*1.25,rX:1.15+n*.12,lX:1.15-n*.12,rZ:-.38,lZ:.38,rE:-.12,lE:-.12})}else{let e=Math.sin(n*2.2);t.y=e*.008,t.rX+=e*.03,t.lX+=e*.03,t.headX=e*.02,t.headY=Math.sin(n*.6)*.18,this.mood===`ready`&&Object.assign(t,{y:-.075+e*.012,lean:.14,twist:-.3,headY:.3,rX:-.75,rZ:-.3,rE:-.9,lX:-.9,lZ:.25,lE:-1.2,rL:.4,rK:.42,lL:-.55,lK:.62,wX:.35,wY:-.35}),this.mood===`show`&&Object.assign(t,{rX:-.55,rZ:-.55,rE:-1.15,lX:.35,lZ:.55,lE:-1.3,rL:.05,lL:-.05,wX:.3,wY:-.75}),this.actT>=0&&Object.assign(t,this.cheerPose())}if(this.raised&&this.mood===`ready`&&Object.assign(t,{lX:-.5,lE:-1.1,lean:.2,twist:-.1,headX:-.05,headY:.1}),this.guarding&&Object.assign(t,{rX:-1.2,rZ:0,rE:-.9,lX:-1.2,lZ:0,lE:-.9,y:-.14,rL:-.55,lL:-.55,rK:1.05,lK:1.05,lean:.05,twist:this.weaponName===`sword`?-.85:0,headX:.1,headY:this.weaponName===`sword`?.25:0}),this.rollT<p8*.85&&Object.assign(t,{y:-.2,lean:.95,twist:0,headX:.45,headY:0,rX:-1.3,rZ:.2,rE:-1.7,lX:-1.3,lZ:-.2,lE:-1.7,rL:-1.75,rK:2.35,lL:-1.75,lK:2.35}),this.jumping){let e=this.leapT,n=this.leapLong,r=n-e;if(n>=l8&&e>.12&&r>.24)Object.assign(t,{y:0,lean:.75,twist:0,headX:.3,headY:0,rL:-1.9,rK:2.2,lL:-1.75,lK:2.2,rX:-.9,rZ:-.35,rE:-1.3,lX:-.9,lZ:.35,lE:-1.3});else if(r<.13)Object.assign(t,{y:-.02,lean:.25,twist:0,headX:-.15,rL:-.45,rK:.35,lL:.15,lK:.4,rX:.5,rZ:-1.1,rE:-.3,lX:.5,lZ:1.1,lE:-.3});else{let e=Math.sin(this.clock*9)*.06;Object.assign(t,{y:.02,lean:.38,twist:-.22,headX:-.32,headY:.1,rL:1.15+e,rK:.75,lL:-1.55,lK:1.75+e,rX:1,rZ:-1.15+e,rE:-.25,lX:.75,lZ:1.35-e,lE:-.3})}}else this.leapT<this.leapLong+.1&&Object.assign(t,{y:t.y-.16,lean:t.lean+.2,rK:t.rK+.35,lK:t.lK+.35});return this.sliding&&Object.assign(t,{y:-.42,lean:-1.32,twist:0,headX:.32,headY:-.15,rL:-1.52,rK:.06,lL:-1.95,lK:1.15,rX:.2,rZ:-.6,rE:-.2,lX:.3,lZ:.7,lE:-.2}),t}update(e,t){this.clock+=e,this.stride+=e*(2.6+t*1.55),this.celebrate(e),this.armed=this.mood===`ready`||this.mood===`show`||this.mood===`cheer`||this.move?2.5:Math.max(0,this.armed-e),this.mount(),this.blocking&&this.move&&this.moveT>=this.move.free+.06&&this.cut();let n=this.basePose(t);if(this.move){let t=this.moveT;this.moveT+=e;for(let e of this.move.hits)t<e&&this.moveT>=e&&this.onHit?.();let r=this.moveFrom,i=0,a=n,o=this.move.end;for(let[e,t]of this.move.keys){let n={...t8,...t};if(this.moveT>=e)r=n,i=e;else{a=n,o=e;break}}let s=W(i,o,this.moveT),c=+(this.mood===`run`);for(let e of Object.keys(t8)){let t=U(r[e],a[e],s);c&&(e===`rL`||e===`lL`||e===`rK`||e===`lK`)&&(t=n[e]),this.pose[e]=t}this.moveT>=this.move.end&&(this.move=null,this.onHit=null)}else{let t=_4(this.sliding?34:this.mood===`run`||this.actT>=0?22:13,e);for(let e of Object.keys(t8))this.pose[e]=U(this.pose[e],n[e],t)}let r=this.pose;this.hips.position.y=.58+r.y,this.rollT+=e,this.leapT+=e,this.slideT+=e;let i=this.move===o8?_8(this.moveT):0,a=W(.02,p8,this.rollT)*Math.PI*2,o=this.rollT<p8,s=o&&this.rollWay===`back`?-a:0,c=o?this.rollWay===`right`?a:this.rollWay===`left`?-a:0:0,l=W(0,d8,this.slideT)*(1-W(this.slideLong,this.slideLong+f8,this.slideT)),u=this.jumping&&this.leapLong>=l8?W(.14,this.leapLong-.2,this.leapT)*Math.PI*2:0,d=this.actT>=0&&this.actT<u8.land?W(u8.leap-.02,u8.land-.04,this.actT)*Math.PI*2:0,f=this.act===0?d:0,p=this.act===1?d*2:this.act===2?d:0;this.body.rotation.set(s+u-f,i+l*.35+p,c-l*.2);let m=J(0,u||f?.72:l>0?.16:.42,0);if(this.body.position.copy(m).sub(m.clone().applyEuler(this.body.rotation)),o&&(this.body.position.y+=Math.sin(this.rollT/p8*Math.PI)*.16),this.body.position.y+=this.air(this.leapT),d&&this.act!==1){let e=g4((this.actT-u8.leap)/(u8.land-u8.leap));this.body.position.y+=4*e*(1-e)*(this.act===0?1.1:.95)}this.move===c8&&(this.body.position.y+=Math.sin(g4(this.moveT/.34)*Math.PI)*.2);let h=e=>W(0,p8,e),g=this.rollT-e<p8?h(this.rollT)-h(this.rollT-e):0;this.travel.set(this.rollWay===`right`?g*m8:this.rollWay===`left`?-g*m8:0,this.rollWay===`back`?g*m8:0),this.guard+=(+!!this.guarding-this.guard)*_4(16,e),this.chest.rotation.set(r.lean,r.twist,0,`YXZ`),this.head.rotation.set(r.headX,r.headY-r.twist*.7,0,`YXZ`),this.head.scale.setScalar(this.headScale),this.armR.rotation.set(r.rX,0,r.rZ,`ZXY`),this.elbR.rotation.x=r.rE,this.armL.rotation.set(r.lX,0,r.lZ,`ZXY`),this.elbL.rotation.x=r.lE,this.legR.rotation.set(r.rL,0,0),this.kneeR.rotation.x=r.rK,this.legL.rotation.set(r.lL,0,0),this.kneeL.rotation.x=r.lK,this.footwork(e),this.kickUp(),this.handR.rotation.set(r.wX,r.wY,0),this.handL.rotation.set(r.wX,-r.wY,0);let _=this.move===n8&&this.moveT<.4||this.move===o8||this.move!==null&&this.move===this.jolt;if(this.grip+=(+!!_-this.grip)*_4(_?30:6,e),this.armed>0&&(this.weapon.root.position.z=this.weaponName===`staff`?(.38+.25*this.grip)*(1-this.guard):0),this.bothHands(e,o),this.weapon.root.scale.setScalar(1),this.weapon.off?.root.scale.setScalar(1),this.lifted+=((this.raised&&this.mood===`ready`&&!this.busy&&!this.guarding?1:0)-this.lifted)*_4(18,e),this.lifted>.02&&!o&&this.hold(!1,J(-.42,.62,.06),J(-.2,1,-.32),J(0,.3,-1),this.lifted),this.guard>.02&&this.guardWeapon(this.guard),u&&this.armed>0){let e=W(.06,.16,this.leapT)*(1-W(this.leapLong-.26,this.leapLong-.1,this.leapT));this.aim(!1,J(-1,-.2,-.35),J(0,0,1),e),this.aim(!0,J(1,-.2,-.35),J(0,0,1),e)}if(this.move===n8&&this.stroke){let t=_4(22,e);this.path.points=this.path.points.length===this.stroke.points.length?this.path.points.map((e,n)=>{let r=this.stroke.points[n];return{x:U(e.x,r.x,t),y:U(e.y,r.y,t)}}):this.stroke.points,this.followStroke(this.path,this.moveT)}this.move===o8&&this.holdOut(this.moveT),this.move&&this.move===this.jolt&&this.splay(this.moveT,this.move),l>.02&&this.trail(l),this.actT>=0&&!this.move&&!o&&this.cheerArms(),this.meltT+=e,this.meltT<.12&&this.joints.forEach((e,t)=>{g8.copy(e.quaternion),e.quaternion.slerpQuaternions(this.was[t],g8,W(0,.12,this.meltT))}),this.weapon.swing&&this.whirl(this.weapon.swing,e);let v=this.clock%3.7;this.eyes.scale.y=v<.12?.12:1,this.root.updateWorldMatrix(!0,!0);for(let t of this.ribbons)t.update(e,this.chest)}splay(e,t){if(t===c8){let n=W(0,.06,e)*(1-W(.4,t.end,e)),r=e*17;this.aim(!1,J(-1,.35+Math.cos(r)*.75,Math.sin(r)*.75),J(0,1,0),n),this.aim(!0,J(1,.35-Math.cos(r)*.75,Math.sin(r)*.75),J(0,1,0),n);return}let n=W(0,.06,e)*(1-W(t.lock*.62,t.end,e));this.aim(!1,J(-1,.12,-.42),J(0,1,0),n),this.aim(!0,J(1,.5,-.3),J(0,1,0),n)}trail(e){this.hold(!0,J(.43,-.08,-.4),J(.5,0,-1),J(0,1,0),e),this.hold(!1,J(-.42,.06,-.2),J(-.45,.12,-1),J(0,1,0),e)}kickUp(){if(this.tada)for(let e of[-.2,.2])this.footfalls.push(this.root.localToWorld(J(e,.03,.05)));if(this.jumping&&this.leapT<.1?this.dusty===1:!this.jumping&&this.dusty===2&&this.leapT<this.leapLong+.2){this.dusty=this.jumping?2:0;for(let e of[-.14,.14])this.footfalls.push(this.root.localToWorld(J(e,.03,.05)))}else this.sliding&&this.slideT>.06+this.dusty*.07&&(this.dusty=Math.floor((this.slideT-.06)/.07)+1,this.footfalls.push(this.root.localToWorld(J(this.dusty%2?-.12:.16,.03,this.dusty%2?.45:0))))}guardWeapon(e){let{root:t,off:n}=this.weapon,r=J(0,1,0),i=t=>1+(t-1)*e;switch(this.weaponName){case`sword`:{let n=J(1,.14,.2).normalize(),a=J(-.38,.41,.18);this.hold(!1,a,n,r,e),this.hold(!0,a.clone().addScaledVector(n,.155),n,r,e),t.position.z=.1*e,t.scale.setScalar(i(1.1));break}case`sai`:{let r=2.5*(1-e);this.hold(!1,J(-.21,.34,.36),J(.86,.46,.2+r),J(0,.3,1),e),this.hold(!0,J(.21,.34,.31),J(-.86,.46,.16+r),J(0,.3,1),e),t.scale.setScalar(i(1.2)),n?.root.scale.setScalar(i(1.2));break}case`nunchucks`:this.hold(!1,J(-.32,.5,.3),J(1,0,0),r,e),this.hold(!0,J(.32,.5,.3),J(1,0,0),r,e),t.position.z=-.13*e;break;default:this.hold(!1,J(-.3,.5,.31),J(1,.06,0),r,e),this.hold(!0,J(.3,.536,.31),J(1,.06,0),r,e),this.weaponName===`staff`&&(t.position.z=.3*e)}}hold(e,t,n,r,i){let[a,o,s]=e?[this.armL,this.elbL,this.handL]:[this.armR,this.elbR,this.handR],c=.2,l=.225,u=(e,t)=>new br().makeBasis(e,t,new L().crossVectors(e,t)),d=this.chest.quaternion,f=t.clone().applyQuaternion(d.clone().invert()).sub(a.position),p=g4(f.length(),.1,.42200000000000004),m=Math.acos(g4((p*p-c*c-l*l)/(2*c*l),-1,1)),h=f.normalize(),g=J(e?.7:-.7,-1,-.2);g.addScaledVector(h,-g.dot(h)).normalize();let _=J(0,-.2-l*Math.cos(m),l*Math.sin(m)).normalize(),v=J(0,_.z,-_.y).negate(),y=new wn().setFromRotationMatrix(u(h,g).multiply(u(_,v).transpose()));a.quaternion.slerp(y,i),o.rotation.x=U(o.rotation.x,-m,i);let b=n.clone().normalize(),x=r.clone().addScaledVector(b,-r.dot(b)).normalize(),S=new wn().setFromRotationMatrix(new br().makeBasis(new L().crossVectors(x,b),x,b));s.quaternion.slerp(d.clone().multiply(a.quaternion).multiply(o.quaternion).invert().multiply(S),i)}footwork(e){let t=this.mood===`ready`&&!this.rolling&&this.move!==o8,n=this.steps;n.lerp(t?this.walk:h8,_4(t?9:16,e));let r=n.length(),i=W(.1,.7,r);this.footfalls.length=0;let a=Math.min(.52,.14+r*.15),o=this.gait;if(this.gait+=e*Math.max(7,r*Math.PI/(2*Math.sin(a)*.53)),i<=0)return;let s=a/r,c=[[this.legR,this.kneeR,.16,.1,0],[this.legL,this.kneeL,-.3,-.1,Math.PI]];for(let[e,t,r,a,l]of c){let c=Math.sin(this.gait+l)*s,u=Math.max(0,Math.cos(this.gait+l));e.rotation.x=U(e.rotation.x,r+n.y*c-u*.55,i),e.rotation.z=-(a+n.x*c)*i,t.rotation.x=U(t.rotation.x,.34+u*1.15,i),i>.5&&Math.cos(o+l)>0&&Math.cos(this.gait+l)<=0&&this.footfalls.push(t.localToWorld(J(0,-.27,.03)))}this.hips.position.y+=(Math.abs(Math.cos(this.gait))*.055-.035)*i,this.body.rotation.z+=g4(n.x*.075,-.17,.17),this.body.rotation.x-=g4(n.y*.06,-.12,.12)}aim(e,t,n,r){let i=t.clone().normalize().negate(),a=n.clone().addScaledVector(i,-n.dot(i)).normalize();a.lengthSq()<.5&&a.set(1,0,0).addScaledVector(i,-i.x).normalize(),a.negate();let o=this.chest.quaternion.clone().invert().multiply(g8.setFromRotationMatrix(new br().makeBasis(new L().crossVectors(i,a),i,a))),[s,c,l]=e?[this.armL,this.elbL,this.handL]:[this.armR,this.elbR,this.handR];s.quaternion.slerp(o,r),c.rotation.x*=1-r,l.rotation.x=U(l.rotation.x,Math.PI/2,r),l.rotation.y*=1-r}followStroke(e,t){let n=W(.02,.22,t),r=W(0,.05,t)*(1-W(.3,.52,t)),i=e.points[0],a=e.points[e.points.length-1],o=a.x-i.x,s=a.y-i.y,c=Math.abs(o)>.15*Math.abs(s)?Math.sign(o*s):this.leftHanded?-1:1,l=Math.max(0,1-Math.abs(o)/(Math.abs(s)||1e-6))*c,u=.13+.2*Math.abs(l),d=t=>{let n=x6(e,t);return{x:n.x+n.y*l,y:n.y}},f=e=>W(0,1,this.leftHanded?e:-e),p=e=>{let t=d(e),n=f(t.x);return J(-t.x*(1.5+1.3*n),t.y*(.95+.45*n)+u*(1-Math.min(1,t.x*t.x)),.72).normalize()},m=d(n);this.chest.rotation.y=U(this.chest.rotation.y,-m.x*(.6+.5*f(m.x)),r),this.chest.rotation.x=U(this.chest.rotation.x,.2-m.y*.12,r),this.head.rotation.y=U(this.head.rotation.y,m.x*(.45+.3*f(m.x)),r),this.weaponName===`staff`?this.strikeStaff(p(n),r):this.aim(this.leftHanded,p(n),p(Math.min(1,n+.05)).sub(p(Math.max(0,n-.05))),r)}bothHands(e,t){let n=this.move===n8&&this.stroke!==null,r=this.weaponName===`staff`&&!t&&(n||this.mood===`ready`&&(!this.move||this.move===n8)&&!this.jumping&&!this.sliding);if(this.both+=(+!!r-this.both)*_4(r?26:20,e),this.both<.02||this.weaponName!==`staff`)return;let i=this.both*(1-this.lifted),a=Math.sin(this.clock*2.2)*.012,o=J(-.62,.72,.3).normalize(),s=J(-.2,.46+a,.3);this.gripStaff(1,s,o,.17,i)}gripStaff(e,t,n,r,i){let a=.34,o=t.clone().addScaledVector(n,-.34),s=J(0,1,0).addScaledVector(n,-n.y),c=s.clone().negate(),l=this.weapon.root;this.hold(e<0,t,n,s,i),this.hold(e>0,o,n,c,i),l.position.z=U(l.position.z,e>0?r-a/2:r+a/2,i)}strikeStaff(e,t){let n=this.leads,r=g4(-e.x*n,-1,1),i=Math.max(0,r),a=Math.max(0,-r),o=J(-n*(-.04+.3*i-.16*a),.42+e.y*.16,.36-.1*i+.05*a);this.gripStaff(n,o,e,.17+.24*t,t)}holdOut(e){let t=W(.08,.26,e)*(1-W(i8.to,1.05,e));this.chest.rotation.y=U(this.chest.rotation.y,.25,t),this.head.rotation.y=U(this.head.rotation.y,.25,t),this.aim(!1,J(-1,-.06,.12),J(0,0,1),t),this.weapon.off&&this.aim(!0,J(1,.1,-.12),J(0,0,-1),t)}whirl(e,t){let n=this.move!==null&&this.move===this.jolt,r=this.move===n8||this.move===o8||n,i=this.move===o8;if(this.armed<=0){e.rotation.x=2.95,this.whip=0;return}this.whip+=(+!!r-this.whip)*_4(r?45:12,t);let a=i||n?.45:U(-1.5,.25,W(.08,.32,this.moveT));e.rotation.x=U(2.35+Math.sin(this.clock*4)*.2,a,this.whip),this.weapon.root.rotation.z=U(-Math.PI/2,i?this.moveT*26:0,this.whip),e.rotation.x=U(e.rotation.x,0,this.guard),this.lifted>.05&&(this.weapon.root.rotation.z+=this.lifted*Math.sin(this.clock*9)*.5)}settle(){this.root.updateWorldMatrix(!0,!0);for(let e of this.ribbons)e.reset(this.chest)}},y8=class{len;width;side;mesh;n=12;pts=Array.from({length:this.n},()=>new L);dirs=Array.from({length:this.n},()=>new L(0,-1,0));pos=new fo(new Float32Array(this.n*6),3);speed=new L;back=new L(0,0,-1);wave=0;constructor(e,t,n,r){this.len=t,this.width=n,this.side=r;let i=new ts,a=[];i.setAttribute(`position`,this.pos);for(let e=0;e<this.n-1;e++){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`aAlong`,new z(Array.from({length:this.n},(e,t)=>[0,t/(this.n-1),1,t/(this.n-1)]).flat(),2)),i.setIndex(a),i.computeVertexNormals(),this.wave=r*30,this.mesh=new ic(i,e),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.matrixWorldAutoUpdate=!1}anchor(e,t){return e.localToWorld(t.set(this.side,.46,-.18))}reset(e){this.anchor(e,this.pts[0]),this.speed.set(0,0,0),this.update(10,e)}update(e,t){if(e<=0)return;let n=this.anchor(t,new L),r=new L,i=this.pts[0];n.distanceTo(i)>2&&(i.copy(n),this.speed.set(0,0,0)),this.speed.lerp(r.copy(n).sub(i).divideScalar(e),_4(6,e)),i.copy(n),this.back.lerp(r.set(0,0,-1).transformDirection(t.matrixWorld),_4(7,e));let a=new L(this.back.z,0,-this.back.x),o=this.speed.length(),s=W(.6,5,o),c=r4.uWind.value;this.wave+=Math.min(e,.1)*U(2.2,7,s);let l=t.matrixWorld.clone().invert(),u=this.len/(this.n-1);for(let n=1;n<this.n;n++){let i=n/(this.n-1),d=Math.sin(this.wave-n*.55)*(.2+.3*s)*c*i,f=Math.sin(this.wave*.7-n*.4+1)*(.17+.15*s)*c*i;r.set(0,-1+.35*s,0).addScaledVector(this.back,.42+.3*s).addScaledVector(this.speed,-1.05*s/Math.max(o,1)),r.y+=d*(.4+s),r.addScaledVector(this.back,d*(1-s)).addScaledVector(a,f-this.side*2.2);let p=this.dirs[n].lerp(r.normalize(),_4(U(13,5,i),e));p.lengthSq()<1e-4&&p.copy(r),p.normalize();let m=this.pts[n].copy(this.pts[n-1]).addScaledVector(p,u);m.applyMatrix4(l);let h=.25*(1-W(.3,.46,m.y))*(1-W(.25,.5,-m.y)),g=Math.hypot(m.x,m.z)||1e-5,_=Math.hypot(m.x,m.y-.75,m.z)||1e-5;g<h&&(m.x*=h/g,m.z*=h/g),_<.32&&m.set(m.x*.32/_,.75+(m.y-.75)*.32/_,m.z*.32/_),m.applyMatrix4(t.matrixWorld)}let d=this.back.clone();d.y+=.8;for(let e=0;e<this.n;e++){let t=this.pts[e],n=this.width*(.45+.55*e/(this.n-1))*.5;r.crossVectors(this.dirs[Math.max(1,e)],d).normalize().multiplyScalar(n),this.pos.setXYZ(e*2,t.x-r.x,t.y-r.y,t.z-r.z),this.pos.setXYZ(e*2+1,t.x+r.x,t.y+r.y,t.z+r.z)}this.pos.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}},b8=class{index;ninja;power=[];hearts=V.hearts;charge=1;here=!0;sinceBlock=9;raised=9;homing=!1;felt=new Set;was=null;blow=new L;swung=0;rest=0;safe=0;refill=0;at={x:0,z:0};drift=0;push=0;step={x:0,z:0};backhand=!1;facing=0;facedFoe=null;queued=null;constructor(e,t){this.index=e,this.ninja=new v8(t),this.ninja.party=this.index,this.dress(t)}dress(e){this.ninja.dress(e);let t=new R(i2[e.scarf]);this.power=[t.clone(),t.clone().lerp(new R(`#fff0a0`),.45),t.clone().lerp(new R(`#ffffff`),.8)]}get body(){let e=this.ninja.root.position,t=this.ninja.rolling?.62:1.2;return{a:e.clone().setY(e.y+.2),b:e.clone().setY(e.y+t),r:.24}}get blade(){let{base:e,tip:t}=this.ninja.blade,n=e.getWorldPosition(new L),r=t.getWorldPosition(new L),i=this.ninja.root.position,a=Math.hypot(r.x-i.x,r.z-i.z),o=1.35/Math.max(a,.5);return o>1&&(r.x=i.x+(r.x-i.x)*o,r.z=i.z+(r.z-i.z)*o),{a:n,b:r,r:V.thick}}ready(){this.hearts=V.hearts,this.rest=.2,this.swung=0,this.safe=0,this.refill=0,this.queued=null,this.homing=!1,this.step.x=this.step.z=0}},x8=class{balls;pos=new L;rot=new wn;vel=new L;spin=new L;asleep=!1;radius;invMass;invInertia;world;prevPos=new L;prevRot=new wn;still=0;age=0;gy=0;gx=0;gz=0;impact=0;constructor(e,t){this.balls=e,this.invMass=1/t;let n=new L(1/0,1/0,1/0),r=n.clone().negate(),i=0;for(let t of e)n.min(t.p.clone().subScalar(t.r)),r.max(t.p.clone().addScalar(t.r)),i=Math.max(i,t.p.length()+t.r);this.radius=i;let a=r.sub(n),o=12/t;this.invInertia=new L(o/(a.y**2+a.z**2),o/(a.x**2+a.z**2),o/(a.x**2+a.y**2)),this.world=e.map(()=>new L)}refresh(){this.balls.forEach((e,t)=>this.world[t].copy(e.p).applyQuaternion(this.rot).add(this.pos))}},S8=-13,C8=1/240,w8=.65,T8=.32,E8=28,ex=new L,tx=new L,nx=new L,rx=new L,ix=new L,ax=new L,ox=new wn,sx=new wn;function cx(e,t,n){return sx.copy(e.rot).conjugate(),n.copy(t).applyQuaternion(sx).multiply(e.invInertia).applyQuaternion(e.rot)}function lx(e,t,n){ox.set(t.x*n*.5,t.y*n*.5,t.z*n*.5,0).multiply(e.rot),e.rot.set(e.rot.x+ox.x,e.rot.y+ox.y,e.rot.z+ox.z,e.rot.w+ox.w).normalize()}function ux(e,t,n){return e.asleep?0:(nx.crossVectors(t,n),e.invMass+nx.dot(cx(e,nx,rx)))}function dx(e,t,n,r){e.asleep||(e.pos.addScaledVector(n,r*e.invMass),nx.crossVectors(t,n),lx(e,cx(e,nx,rx),r))}function fx(e,t,n){return n.copy(t).applyQuaternion(sx.copy(e.rot).conjugate()).applyQuaternion(e.prevRot).add(e.prevPos)}var px=class{bodies;ground;maxAge;joints=[];touching=new Set;linked=new Set;left=0;constructor(e,t,n=9){this.bodies=e,this.ground=t,this.maxAge=n;for(let t of e)t.refresh();this.pairs((t,n)=>{this.overlap(e[t],e[n])&&this.touching.add(t*1024+n)})}join(e){this.joints.push(e);let t=this.bodies.indexOf(e.a),n=this.bodies.indexOf(e.b);this.linked.add(Math.min(t,n)*1024+Math.max(t,n))}get settled(){return this.bodies.every(e=>e.asleep)}pairs(e){let t=this.bodies.length;for(let n=0;n<t;n++)for(let r=n+1;r<t;r++){let t=this.bodies[n],i=this.bodies[r],a=t.radius+i.radius;!(t.asleep&&i.asleep)&&t.pos.distanceToSquared(i.pos)<a*a&&e(n,r)}}overlap(e,t){return e.balls.some((n,r)=>t.balls.some((i,a)=>e.world[r].distanceTo(t.world[a])<(n.r+i.r)*1.05))}kick(e,t,n){for(let r of this.bodies)if(!(!r.asleep||Math.hypot(r.pos.x-e.x,r.pos.z-e.z)>t+r.radius*.5||Math.abs(r.pos.y-e.y)>1)&&(r.asleep=!1,r.still=r.age=0,ix.copy(r.pos).sub(e).setY(0).normalize(),r.vel.copy(n).multiplyScalar(.6).addScaledVector(ix,1.6),r.vel.y=2,r.spin.set(ix.z*9,3,-ix.x*9),this.joints.length))for(let e of this.bodies)e.asleep&&(e.asleep=!1,e.still=e.age=0)}update(e){if(!this.settled){for(let e of this.bodies)if(!e.asleep){let t=.15,{x:n,z:r}=e.pos;e.gy=this.ground.height(n,r),e.gx=(this.ground.height(n+t,r)-e.gy)/t,e.gz=(this.ground.height(n,r+t)-e.gy)/t}for(this.left=Math.min(this.left+e,.05);this.left>=C8;this.left-=C8)this.step(C8);for(let t of this.bodies)t.asleep||(t.age+=e,t.still=t.vel.lengthSq()<.02&&t.spin.lengthSq()<1?t.still+e:0,!this.joints.length&&(t.still>.35||t.age>this.maxAge)&&(t.asleep=!0,t.vel.set(0,0,0),t.spin.set(0,0,0)));if(this.joints.length&&this.bodies.every(e=>e.still>.35||e.age>this.maxAge))for(let e of this.bodies)e.asleep=!0,e.vel.set(0,0,0),e.spin.set(0,0,0)}}step(e){for(let t of this.bodies)t.asleep||(t.prevPos.copy(t.pos),t.prevRot.copy(t.rot),t.impact=0,t.vel.y+=S8*e,t.pos.addScaledVector(t.vel,e),lx(t,t.spin,e),t.refresh());for(let t of this.joints)this.pin(t),t.bend&&this.flex(t,e);this.pairs((e,t)=>{let n=this.bodies[e],r=this.bodies[t],i=e*1024+t;this.linked.has(i)||(this.touching.has(i)?this.overlap(n,r)||this.touching.delete(i):n.balls.forEach((e,t)=>r.balls.forEach((i,a)=>{let o=n.world[t],s=r.world[a];ix.copy(o).sub(s);let c=ix.length(),l=e.r+i.r-c;if(l<=0||c<1e-5)return;ix.multiplyScalar(1/c),ex.copy(o).addScaledVector(ix,-e.r).sub(n.pos),tx.copy(s).addScaledVector(ix,i.r).sub(r.pos);let u=ux(n,ex,ix)+ux(r,tx,ix);if(u<=0)return;let d=Math.min(l,.01)/u;dx(n,ex,ix,d),dx(r,tx,ix,-d),n.refresh(),r.refresh()})))});for(let e of this.bodies)e.asleep||e.balls.forEach((t,n)=>{let r=e.world[n],i=e.gy+e.gx*(r.x-e.pos.x)+e.gz*(r.z-e.pos.z);ix.set(-e.gx,1,-e.gz).normalize();let a=t.r-(r.y-i)*ix.y;if(a<=0)return;ex.copy(r).addScaledVector(ix,-t.r).sub(e.pos),e.impact=Math.max(e.impact,-e.vel.dot(ix));let o=a/ux(e,ex,ix);dx(e,ex,ix,o),ax.copy(ex).add(e.pos).sub(fx(e,ex,rx)),ax.addScaledVector(ix,-ax.dot(ix));let s=ax.length();s>1e-7&&(ax.multiplyScalar(-1/s),dx(e,ex,ax,Math.min(s/ux(e,ex,ax),o*w8))),e.refresh()});for(let t of this.bodies){if(t.asleep)continue;t.vel.copy(t.pos).sub(t.prevPos).multiplyScalar(1/e),ox.copy(t.rot).multiply(sx.copy(t.prevRot).conjugate()),t.spin.set(ox.x,ox.y,ox.z).multiplyScalar((ox.w<0?-2:2)/e),t.impact>1.2&&(t.vel.y+=t.impact*T8);let n=t.impact>0,r=n&&t.vel.lengthSq()<.5;t.vel.multiplyScalar(1-(r?14:n?1.2:.1)*e),t.spin.multiplyScalar(1-(r?26:n?4:.4)*e),t.spin.clampLength(0,E8),t.vel.clampLength(0,14)}}flex(e,t){let{a:n,b:r}=e,{to:i,pull:a}=e.bend;if(a<=0||n.asleep||r.asleep)return;ox.copy(n.rot).multiply(i).multiply(sx.copy(r.rot).conjugate());let o=ox.w<0?-2:2;ix.set(ox.x,ox.y,ox.z).multiplyScalar(o*(60*t)**2*a),ax.copy(n.spin).sub(r.spin).multiplyScalar(110*t*t*a),ix.add(ax);let s=ix.length();if(s<1e-9)return;ix.multiplyScalar(1/s);let c=s/(ix.dot(cx(n,ix,nx))+ix.dot(cx(r,ix,rx)));lx(r,cx(r,ix,rx),c),lx(n,cx(n,ix,nx),-c),n.refresh(),r.refresh()}pin(e){ex.copy(e.onA).applyQuaternion(e.a.rot),tx.copy(e.onB).applyQuaternion(e.b.rot),ix.copy(tx).add(e.b.pos).sub(ex).sub(e.a.pos);let t=ix.length();if(t<1e-6)return;ix.multiplyScalar(1/t);let n=ux(e.a,ex,ix)+ux(e.b,tx,ix);n<=0||(dx(e.a,ex,ix,t/n),dx(e.b,tx,ix,-t/n),e.a.refresh(),e.b.refresh())}},mx=`#17121c`,hx=.75,Y=(e,t,n)=>new L(e,t,n),X=(e,t,n,r,i=1,a=1,o=1)=>{let s=e<.045?8:e<.09?12:18;return new lf(e,s,Math.round(s*.75)).scale(i,a,o).translate(t,n,r)},gx=(e,t,n)=>n<=e||n>=t?0:Math.sin((n-e)/(t-e)*Math.PI),_x=class{rest;now;speed={};constructor(e){this.rest=e,this.now={...e},this.reset()}reset(){Object.assign(this.now,this.rest);for(let e of Object.keys(this.rest))this.speed[e]=0}chase(e,t,n,r){let i=Math.max(1,Math.ceil(r*240)),a=r/i,o=this.now;for(let r of Object.keys(this.rest)){let s=o[r],c=this.speed[r];for(let o=0;o<i;o++)c+=(t*t*(e[r]-s)-2*n*t*c)*a,s+=c*a;o[r]=s,this.speed[r]=c}return this.now}kick(e,t){this.speed[e]+=t}},vx=new Map;function yx(e,t){let n=vx.get(e);return n||vx.set(e,n=t()),n}function bx(e){for(let t of e)for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`,`skinIndex`,`skinWeight`].includes(e)||t.deleteAttribute(e);return S4(e,!1)}function xx(e){let t=[],n=e.deep??1,r=Math.max(2,Math.round(e.len*5)),i=(e,r,i,a,o,s,c,l,u=1)=>t.push(G(new _l(e,r,i,c,1,!0,o,s).scale(1,1,n).translate(0,a,0),l,u));for(let t=0;t<e.rows;t++){let n=e.r+e.flare*t,a=e.y-e.h*(t+.5),o=n+e.flare+.014;i(n,o,e.h*1.12,a,e.from,e.len,r,e.color,.7),i(o+.002,o+.004,.016,a-e.h*.5,e.from,e.len,r,e.lace);let s=Math.max(2,Math.round(e.len*n/(e.gap??.075)));for(let t=0;t<s;t++)i(n+.007,o+.004,e.h*.8,a,e.from+e.len*(t+.5)/s-.007/n,.014/n,1,e.lace)}return t}var Sx=(e,t,n,r,i=5)=>G(q(e,t,n,.002,i),r,.85),Cx=l4({vertexColors:!0,rim:.25,side:2,key:`char2`}),wx=u4(.014),Tx=new L,Ex=new L,e5=new L,t5=new wn,n5=new ri,r5=class{debris;look;attack;aim=new L;sidle=0;root=new Ci;state=`hidden`;t=0;tumble=null;entrance=1.9;joined=!0;pop=0;tip=new Si;base=new Si;rig=new Ci;size;rng;parts=[];nodes={};homes=[];makers=[];meshes=[];clock0;walk0;clock;walk;flinch=0;fade=0;toss=null;jelly=new _x({s:0});constructor(e,t={}){this.debris=e,this.look=t,this.size=t.size??1,this.rng=h4((t.seed??1)*7919+13),this.clock=this.clock0=this.rng()*20,this.walk=this.walk0=this.rng()*6,this.root.visible=!1,this.root.scale.setScalar(this.size),this.root.add(this.rig)}part(e,t,n,r,i,a,o=1){let s=this.joint(e,t,n,o),c=Y(0,0,0);for(let e of i)c.add(e.p);c.divideScalar(i.length);let l=t,u=null;for(;l&&!u;)u=this.parts.find(e=>e.node===l)??null,l=l.parent;return this.makers.push(r),this.parts.push({name:e,node:s,balls:i.map(e=>({p:e.p.clone().sub(c),r:e.r})),mass:a,center:c,parent:u,size:1}),s}joint(e,t,n,r=1){let i=new _c;return i.position.copy(n),i.scale.setScalar(r),t.add(i),this.nodes[e]=i,this.homes.push({node:i,pos:n.clone(),rot:i.quaternion.clone(),size:r}),i}assemble(e=``,t=[Cx,wx]){let n=yx(`${this.kind}/${e}`,()=>bx(this.makers.map((e,t)=>{let n=bx(e()),r=n.getAttribute(`position`).count,i=new Uint16Array(r*4),a=new Float32Array(r*4);for(let e=0;e<r;e++)i[e*4]=t,a[e*4]=1;return n.setAttribute(`skinIndex`,new fo(i,4)).setAttribute(`skinWeight`,new fo(a,4))})));this.makers=[];let r=new xc(this.parts.map(e=>e.node),this.parts.map(()=>new br));return t.map((e,t)=>{let i=new gc(n,e);return i.bind(r,new br),i.frustumCulled=!1,i.castShadow=t===0,this.root.add(i),this.meshes.push(i),i})}get active(){return this.state!==`hidden`&&this.state!==`fallen`}enter(e){let t=this.state;this.state=e,this.t=0,this.attack??=this.attacks[0],this.toss&&(e===`windup`||e===`rise`||e===`hidden`||e===`approach`?this.catch():(e===`stagger`||e===`laugh`)&&(this.toss.t=Math.max(this.toss.t,this.toss.out),this.toss.back=Math.min(this.toss.back,.85))),this.began(e,t)}began(e,t){}hurt(){this.flinch=1,this.jelly.kick(`s`,-4)}rising(){return-2.1*this.size*(1-W(.2,1.5,this.t))}reset(){this.tumble=null,this.fade=0,this.flinch=0,this.toss=null,this.sidle=0,this.clock=this.clock0,this.walk=this.walk0,this.jelly.reset(),this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.rig.scale.setScalar(1);for(let e of this.homes)this.settle(e);for(let e of this.meshes)e.visible=!0;this.root.visible=!1,this.enter(`hidden`)}settle(e){let t=this.parents.get(e.node);t&&e.node.parent!==t&&t.add(e.node),e.node.position.copy(e.pos),e.node.quaternion.copy(e.rot),e.node.scale.setScalar(e.size)}parents=new Map;place(e,t,n){let r=e.parent;r.updateWorldMatrix(!0,!1),e.position.copy(r.worldToLocal(e5.copy(t))),n&&e.quaternion.copy(r.getWorldQuaternion(t5)).invert().multiply(n)}hurl(e,t,n,r={},i){this.toss={node:e,from:e.getWorldPosition(new L),out:t,back:n,t:0,o:r,done:i}}catch(){let e=this.toss;if(!e)return;this.toss=null;let t=this.homes.find(t=>t.node===e.node);t&&this.settle(t),e.done?.()}fly(e){let t=this.toss;if(!t)return;if(t.t+=e,t.t>=t.out+t.back){this.catch();return}let{arc:n=.6,curve:r=0,spin:i=[0,0,0],hops:a}=t.o,o=Tx.copy(this.aim);o.y+=hx;let s=Ex.copy(this.aim).sub(t.from).setY(0).normalize();s.set(s.z,0,-s.x);let c=new L,l=new wn,u=Math.min(1,t.t/t.out),d=Math.max(0,(t.t-t.out)/t.back);if(d<=0)c.copy(t.from).lerp(o,u).addScaledVector(s,r*Math.sin(u*Math.PI)).setY(U(t.from.y,o.y,u)+n*Math.sin(u*Math.PI));else{let e=this.homes.find(e=>e.node===t.node),i=t.node.parent.localToWorld(e?e.pos.clone():new L);if(t.o.walk){t.o.walk(d,o,i,c,l),d>.9&&l.slerp(t.node.parent.getWorldQuaternion(t5),W(.9,1,d)),this.place(t.node,c,l);return}if(c.copy(o).lerp(i,W(0,1,d)).addScaledVector(s,-r*Math.sin(d*Math.PI)),a){let e=this.aim.y+.12*this.size,t=Math.max(0,(d-.68)/.32),n=Math.max(0,1-d/.12);c.y=t>0?U(e,i.y,t)+Math.sin(t*Math.PI)*.5:Math.max(e,o.y*n*n+e*(1-n*n))+(n>0?0:Math.abs(Math.sin((d-.12)/.56*Math.PI*3))*.42)}else c.y+=n*Math.sin(d*Math.PI)}t.node.parent.updateWorldMatrix(!0,!1);let f=e=>e*Math.PI*2*t.t;l.setFromEuler(n5.set(f(i[0]),f(i[1]),f(i[2]),`YXZ`)).premultiply(this.root.getWorldQuaternion(t5)),d>.7&&l.slerp(t.node.parent.getWorldQuaternion(t5),W(.7,1,d)),this.place(t.node,c,l)}girth=.32;get bulk(){let e=this.root.position;return{a:e.clone().setY(e.y+.1),b:e.clone().setY(e.y+this.chestY*1.35),r:this.girth*this.size}}harm(){if(this.state!==`strike`)return[];if(this.attack.thrown){let e=this.toss;if(!e||e.t>e.out+.03)return[];let t=e.node.getWorldPosition(new L);return[{blow:0,a:t,b:t,r:.24}]}let e=this.attack.live.findIndex(([e,t])=>this.t>=e&&this.t<=t);return e<0?[]:[{blow:e,...this.hurts()}]}hurts(){let e=this.base.getWorldPosition(new L),t=this.tip.getWorldPosition(new L);return{a:e.addScaledVector(e5.subVectors(t,e),-.6),b:t,r:.14}}collapse(e,t,n){let r=h4(n),i=this.toss&&this.parts.some(e=>e.node===this.toss.node)?this.toss.node:null;i||!this.joined?this.toss=null:this.catch(),this.rig.scale.setScalar(1),this.root.updateWorldMatrix(!0,!0);for(let e of this.parts)this.parents.set(e.node,e.node.parent);for(let t of this.parts){this.debris.attach(t.node);let n=t.size=t.node.scale.x,i=t.body=new x8(t.balls.map(e=>({p:e.p.clone().multiplyScalar(n),r:e.r*n})),t.mass*n**3);i.rot.copy(t.node.quaternion),i.pos.copy(t.center).multiplyScalar(n).applyQuaternion(i.rot).add(t.node.position);let a=i.pos.y-this.root.position.y,o=this.joined?.35:1;i.vel.copy(e).multiplyScalar(H(r,1-.5*o,1+.15*o)*(.45+a*.6)).add(Y(H(r,-1,1)*o,H(r,.3,2.2)*(this.joined?.9:1),H(r,-1,1)*o)),i.spin.set(H(r,-7,7),H(r,-7,7),H(r,-7,7)).multiplyScalar(o),t.name===`skull`&&(i.vel.y+=this.pop)}if(this.tumble=new px(this.parts.map(e=>e.body),t,this.joined?5:9),this.joined){for(let e of this.parts)if(e.parent&&e.node!==i){let t=e.parent.body,n=e.body,r=e.node.position;this.tumble.join({a:t,b:n,onA:r.clone().sub(t.pos).applyQuaternion(t.rot.clone().conjugate()),onB:r.clone().sub(n.pos).applyQuaternion(n.rot.clone().conjugate())})}}this.enter(`fallen`)}clear(){this.state===`fallen`&&this.fade===0&&(this.fade=.001)}update(e,t,n){if(this.t+=e,this.clock+=e,this.walk+=e*(1+Math.hypot(t,this.sidle)*4.2)/Math.sqrt(this.size),this.state===`hidden`)return;if(this.root.visible=!0,this.flinch=Math.max(0,this.flinch-e*4),this.state===`fallen`){this.fallen(e);return}let r=Math.max(-.45,Math.min(.45,this.jelly.chase({s:0},22,.28,e).s));this.rig.scale.set(1-r*.5,1+r,1-r*.5),this.animate(e,t,Math.max(.01,n)),this.fly(e)}fallen(e){if(this.tumble?.update(e),!(this.fade>=1)){this.fade>0&&(this.fade=Math.min(1,this.fade+e/.9));for(let e of this.parts){let t=e.body,n=Math.max(.001,1-W(0,1,this.fade))*e.size;e.node.quaternion.copy(t.rot),e.node.position.copy(e.center).multiplyScalar(-n).applyQuaternion(t.rot).add(t.pos),e.node.scale.setScalar(n)}if(this.fade>=1)for(let e of this.meshes)e.visible=!1}}},i5=`#0c0e18`,a5=`#dfe8f4`,o5=`#30364a`,s5=`#171a2a`,c5=`#b9cbe2`,l5=`#a9a07c`,u5=`#7d7760`,d5=[[`#2f4166`,`#8cc3e6`,`#c6d2ea`],[`#3b3560`,`#a9a4ea`,`#cfcbe8`],[`#24505a`,`#8fdcd2`,`#c4e0e2`]],f5={x:0,y:.06,z:0,size:1,lean:0,roll:0,twist:0,headX:0,headY:0,headZ:0,rX:0,rY:0,rZ:-.2,rE:-.3,wX:0,lX:0,lY:0,lZ:.2,lE:-.3,draw:1,glow:1},p5=[[`#e3e8f3`,`#8791b3`],[`#e9e3f0`,`#9187ad`],[`#dfebea`,`#74a09f`]],m5=`#d3deec`,h5=7,g5=Y(0,-.31,0),_5=class extends r5{kind=`ghost`;tough=!!this.look.tough;attacks=this.tough?[{name:`iai`,near:0,far:3.8,windup:1.05,strike:.6,hits:[.16],live:[[.02,.2]],recover:1.4,dash:2.4,stop:1.35},{name:`vanish`,near:0,far:6,windup:1.4,strike:.5,hits:[.14],live:[[0,.16]],recover:1.3,dash:0,blink:!0},{name:`souls`,near:2.8,far:6,windup:1.1,strike:.85,hits:[.42,.68],live:[],recover:1.3,thrown:!0,dash:0}]:[{name:`swipe`,near:0,far:3.6,windup:1.2,strike:.6,hits:[.18],live:[[.02,.24]],recover:1.8,dash:2.2,stop:1.05},{name:`reach`,near:2.6,far:6,windup:1.3,strike:.8,hits:[.45],live:[[.32,.5]],recover:2,dash:0}];chestY=1.25*this.size;entrance=1.6;pose=new _x(f5);sway=new _x({x:0,z:0,r:0,l:0});robe;hat=new Ci;hatHome;blade=null;flames=[];flameFrom=[Y(0,0,0),Y(0,0,0)];lit=[1,1];see;floor=0;spinDown=0;long=0;grab=Y(0,0,0);constructor(e,t){super(e,t);let n=this.tough,r=Math.floor(this.rng()*d5.length),[i]=d5[r],[a,o]=n?[d5[r][2],d5[r][1]]:p5[r],s=e=>[{p:Y(0,0,0),r:e}],c=(e,t,n,r,i,a)=>Array.from({length:e},(o,s)=>{let c=s/e*Math.PI*2;return G(new vl(t*.5,r*(1+s*7%4*.22),3).rotateX(Math.PI).scale(1,1,.4).rotateY(c).translate(Math.sin(c)*t,n,Math.cos(c)*t*i),a,.75)}),l=this.part(`core`,this.rig,Y(0,1,0),()=>n?[G(new uf(.18,.04,8,20).rotateX(Math.PI/2).scale(1,1,.8).translate(0,.05,0),o),...[-.42,.62,1.7,2.75,3.8,4.8].flatMap((e,t)=>xx({r:.2,flare:.032,y:.05,h:.08,rows:t===1?2:4,from:e,len:.86,deep:.85,color:i,lace:o})),G(q(Y(.17,.06,.2),Y(.27,-.02,-.22),.028,.026,7),i5),G(q(Y(.27,-.02,-.22),Y(.33,-.12,-.62),.026,.02,7),i5),G(X(.036,.17,.06,.2),o)]:[G(new _l(.168,.172,.15,20,1,!0).scale(1,1,.8).translate(0,.08,0),o,.85),...[.02,.145].map(e=>G(new uf(.17,.014,6,22).rotateX(Math.PI/2).scale(1,1,.8).translate(0,e,0),o)),...[-1,1].flatMap(e=>[G(X(.07,e*.08,.1,-.17,1.2,.75,.6).rotateZ(e*.12),o),G(q(Y(e*.03,.06,-.17),Y(e*.09,-.36,-.26),.026,.045,5),o,.7)]),G(X(.04,0,.09,-.2),o)],s(.2),1),u=this.part(`chest`,l,Y(0,.08,0),()=>n?[G(new af([[.15,0],[.17,.15],[.21,.36],[.15,.47],[.06,.5],[0,.5]].map(([e,t])=>new I(e,t)),18).scale(1,1,.75),a,.75),...xx({r:.195,flare:.006,y:.34,h:.088,rows:4,from:0,len:Math.PI*2,deep:.82,color:i,lace:o}),...xx({r:.205,flare:.002,y:.45,h:.1,rows:1,from:-.75,len:1.5,deep:.84,color:i,lace:o}),...[-1,1].map(e=>G(q(Y(e*.13,.42,.14),Y(e*.14,.5,-.08),.026,.026,6),o)),G(new uf(.1,.035,6,14).rotateX(Math.PI/2-.35).translate(0,.49,.01),a)]:[G(new af([[.15,0],[.158,.15],[.186,.34],[.14,.45],[.075,.49],[0,.49]].map(([e,t])=>new I(e,t)),18).scale(1,1,.75),a,.75),G(q(Y(0,.44,0),Y(0,.6,.02),.06,.05,9),m5,.6),G(X(.075,0,.43,.075,1,1.1,.6),m5,.6),...[-1,1].map(e=>G(q(Y(e*.02,.44,.09),Y(e*.05,.415,.118),.01,.008,5),o5)),...[[1,.152],[-1,.142]].flatMap(([e,t])=>[G(q(Y(e*.09,.49,.03),Y(e*.055,.38,t-.02),.03,.03,6),a),G(q(Y(e*.055,.38,t-.02),Y(-e*.085,.1,t-.02),.03,.026,6),a)]),G(q(Y(-.09,.49,.03),Y(0,.5,-.09),.03,.03,6),a),G(q(Y(.09,.49,.03),Y(0,.5,-.09),.03,.03,6),a),...[-1,1].flatMap(e=>[[.15,.38,.09,.12,.12,.1],[.17,.32,.03,.15,.1,.03]].map(([t,n,r,i,a,s])=>G(q(Y(e*t,n,r),Y(e*i,a,s),.006,.014,5),o,.8)))],s(.2),1),d=this.part(`head`,u,Y(0,.55,.02),()=>n?[G(X(.17,0,.17,-.02,.98,1.12,1),i5),G(new lf(.18,26,18,Math.PI*.12,Math.PI*.76,.75,1.75).scale(.96,1.18,.98).translate(0,.165,0),a5,.82),G(X(.062,0,0,0,1.2,1,.5).rotateY(-.5).rotateX(-.5).translate(-.095,.335,.105),i5),...[[-.05,.31,-.03,.245],[-.03,.245,-.052,.13],[-.052,.13,-.035,.06]].map(([e,t,n,r])=>G(q(Y(e,t,.166),Y(n,r,.172),.008,.007,4),o5)),...[-1,1].flatMap(e=>[G(X(.06,0,0,0,1.2,.72,.42).rotateZ(e*.55).rotateY(e*.4).translate(e*.078,.205,.158),mx),G(q(Y(e*.018,.212,.19),Y(e*.13,.292,.125),.02,.012,5),a5)]),Sx(Y(0,.2,.172),Y(0,.118,.212),.026,a5,4),G(X(.08,0,.055,.143,1.15,.6,.5),mx),...[-1,1].map(e=>G(X(.03,e*.085,.032,.125,1,1,.6),mx)),...[-1.5,-.5,.5,1.5].flatMap(e=>{let t=Math.abs(e)>1,n=t?.168:.18;return[Sx(Y(e*.036,.1-(t?.008:0),n),Y(e*.036,t?.03:.062,n+.006),.019,a5,4),Sx(Y(e*.032,.008,n-.012),Y(e*.032,.036,n-.002),.015,a5,4)]})]:[G(X(.17,0,.19,-.01,.96,1.08,1),m5,.9),G(X(.115,0,.06,.045,.95,1.1,.9),m5,.72),...[-1,1].flatMap(e=>[G(X(.058,0,0,0,1,1.3,.5).rotateZ(e*.42).rotateY(e*.35).translate(e*.07,.195,.142),mx),G(q(Y(e*.07,.13,.15),Y(e*.078,.05,.133),.013,.003,5),o5),G(q(Y(e*.02,.29,.152),Y(e*.125,.25,.112),.02,.012,6),m5),G(X(.036,e*.095,.065,.085,.55,1.5,.8),`#a9b9d0`)]),G(X(.046,0,.03,.128,.95,1.55,.5),mx),...[-1,0,1].map(e=>Sx(Y(e*.024,.094-Math.abs(e)*.01,.14),Y(e*.022,.055,.153),.011,a5,4)),G(new lf(.192,24,12,0,Math.PI*2,0,1.3).scale(1,1.08,1.02).rotateX(-.5).translate(0,.19,-.012),s5),G(new lf(.19,20,12,Math.PI*.96,Math.PI*1.08,.5,2.1).scale(1,1.08,1).translate(0,.18,-.01),s5)],s(.15),1);this.part(`mane`,d,Y(0,.3,-.03),()=>n?[[-.165,.075,.55],[-.175,0,.66],[-.13,-.09,.72],[-.045,-.14,.82],[.05,-.14,.76],[.13,-.09,.8],[.175,0,.62],[.162,.08,.5]].map(([e,t,n],r)=>G(q(Y(e*.8,0,t*.8),Y(e*(1.15+r%3*.12),-n,t*1.15),.05,.005,5),s5)):[...[[-.17,.03,.62],[-.165,-.05,.86],[-.11,-.12,.98],[-.04,-.15,1.08],[.04,-.15,1.02],[.11,-.12,1.1],[.165,-.05,.9],[.17,.03,.7]].map(([e,t,n],r)=>G(q(Y(e*.9,-.06,t*.9),Y(e*(1.12+r%3*.1),-n,t*1.1),.062,.006,5),s5)),...[[-.165,-.02,.075,-.192,-.2,.11],[-.192,-.2,.11,-.185,-.7,.19],[.165,-.02,.075,.192,-.2,.11],[.192,-.2,.11,.19,-.78,.18]].map(([e,t,n,r,i,a],o)=>G(q(Y(e,t,n),Y(r,i,a),o%2?.042:.036,o%2?.004:.042,5),s5))],s(.1),.2),this.hatHome=d;for(let[e,t]of[[`R`,-1],[`L`,1]]){let r=this.part(`arm${e}`,u,Y(t*.23,.41,0),()=>[G(X(.085,0,0,0),a),G(q(Y(0,0,0),Y(0,-.29,0),.075,.085,10),a,.85),...n?[...xx({r:.115,flare:.016,y:.09,h:.082,rows:5,from:t*Math.PI/2-1.2,len:2.4,color:i,lace:o,gap:.07}),G(X(.112,0,.07,0,1,.45,1),i)]:[]],s(.08),.5),l=this.part(`fore${e}`,r,Y(0,-.29,0),()=>[G(q(Y(0,.03,0),Y(0,-.24,0),.075,.115,12),a,.8),G(q(Y(0,-.2,0),Y(0,-.31,0),.034,.03,7),c5),...n?[G(X(.045,0,-.33,0,1,1,.65),c5),...[-1.5,-.5,.5,1.5].map(e=>Sx(Y(e*.02,-.35,0),Y(e*.034,-.5,.05),.015,c5))]:[]],s(.06),.4);n||this.part(`hand${e}`,l,g5,()=>[G(X(.052,0,-.03,0,1,1.05,.55),c5),...[-1.5,-.5,.5,1.5].flatMap(e=>[G(q(Y(e*.024,-.06,0),Y(e*.044,-.17,.012),.016,.013,6),c5),G(X(.017,e*.044,-.17,.012),c5),Sx(Y(e*.044,-.17,.012),Y(e*.05,-.32,.06),.014,c5)]),G(q(Y(-t*.035,-.02,.01),Y(-t*.08,-.08,.04),.015,.013,6),c5),Sx(Y(-t*.08,-.08,.04),Y(-t*.085,-.18,.08),.013,c5)],s(.05),.2),this.part(`rag${e}`,l,Y(0,-.17,0),()=>[G(new _l(.1,.135,.24,12,1,!0).scale(.5,1,1).translate(0,-.12,0),a,.75),...c(8,.115,-.3,.17,1,a).map(e=>e.scale(.55,1,1))],s(.05),.1)}if(!n)for(let e=0;e<h5;e++)this.part(`link${e}`,l,Y(0,0,0),()=>[G(new _l(.036,.036,1.06,9,1,!0).translate(0,-.5,0),c5)],s(.04),.1,.001);let f=n&&this.part(`sword`,this.nodes.foreR,Y(0,-.34,.01),()=>[G(q(Y(0,0,-.18),Y(0,0,.1),.023,.023,7),i5),...[-.13,-.07,-.01,.05].map(e=>G(new uf(.024,.008,4,8).translate(0,0,e),o)),G(new _l(.07,.07,.02,6).rotateX(Math.PI/2).translate(0,0,.11),o)],s(.03),.3),p=new ps({colorWrite:!1,transparent:!0}),m=l4({vertexColors:!0,rim:.4,side:2,emissive:`#0c1636`,key:`spirit`});m.transparent=!0;let h=u4(.013,`#1c2748`);h.transparent=!0;let[g,_,v]=this.assemble(`${n?`tough`:`plain`} ${r}`,[p,m,h]);g.renderOrder=1,_.renderOrder=2,v.renderOrder=3,g.castShadow=!1,_.castShadow=!0;let y=l4({vertexColors:!0,rim:.3,side:2,emissive:`#2a4478`,key:`spirit-robe`,vertexHead:`varying float vDown; varying vec2 vRag;`,vertexBody:`vDown = -position.y; vRag = vec2(atan(position.x, position.z) * 3., position.y);
        float low = smoothstep(.05, 1., vDown);
        transformed.xz *= 1. + low * (.16 * sin(vRag.x * 2. + uTime * 4.) + .07 * sin(uTime * 2.7));
        transformed.x += low * .10 * sin(uTime * 2.3 + vDown * 5.); transformed.z -= low * low * .38; transformed.y += low * .05 * sin(vRag.x + uTime * 5.);`,fragmentHead:`varying float vDown; varying vec2 vRag;`,fragmentColor:`float tear = vnoise(vec2(vRag.x * 1.6, vRag.y * 1.2 + uTime * .9));
        diffuseColor.a *= 1. - smoothstep(.38, .92, vDown + (tear - .5) * .55);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .82, 1.), smoothstep(.3, .85, vDown) * .7);`});y.transparent=!0,y.depthWrite=!1,this.robe=new ic(yx(`ghost/robe ${n?`tough`:`plain`} ${r}`,()=>bx([[.17,.2,.33,.95],[.12,.14,.2,1.02]].map(([e,t,n,r])=>G(new af(new fu([[e,0],[t,-.2],[(t+n)/2,-.55],[n,-r]].map(([e,t])=>new I(e,t))).getPoints(14),36).scale(1,1,.85),a)))),y),this.robe.position.y=.06,this.robe.renderOrder=2,l.add(this.robe);let b=l4({vertexColors:!0,rim:.3,side:2,emissive:`#141c34`,key:`spirit`}),x=u4(.013,`#1c2748`);b.transparent=x.transparent=!0;let S=n?yx(`ghost/hat`,()=>bx([G(new vl(.43,.24,28,1,!0).translate(0,.12,0),l5,.7),...[.4,.3,.2,.1].map(e=>G(new uf(e,.008,4,28).rotateX(Math.PI/2).translate(0,.243-e*.558,0),u5)),...Array.from({length:20},(e,t)=>{let n=t*.314+t%3*.07,r=.05+t*5%7*.016;return Sx(Y(Math.sin(n)*.41,.014,Math.cos(n)*.41),Y(Math.sin(n)*(.42+r),-.02-r*.45,Math.cos(n)*(.42+r)),.022,l5,3)}),...[1,1.5,4.2].map(e=>G(q(Y(Math.sin(e)*.12,.188,Math.cos(e)*.12),Y(Math.sin(e)*.4,.034,Math.cos(e)*.4),.007,.02,4),i5))])):yx(`ghost/headcloth`,()=>bx([G(new _l(.184,.19,.034,26,1,!0).scale(1,1,.94).translate(0,.022,0),`#f4f5fa`),G(new vl(.135,.15,3).rotateY(Math.PI).scale(1,1,.1).rotateX(-.42).translate(0,.095,.15),`#ffffff`,.9)]));for(let[e,t]of[[b,2],[x,3]]){let n=new ic(S,e);n.renderOrder=t,n.castShadow=e===b,this.hat.add(n)}let C=new ps({color:`#d2f0ff`,transparent:!0}),w=(n?[0,1]:[]).map(()=>new ps({vertexColors:!0,transparent:!0,depthWrite:!1}));f?(this.blade=new ic(yx(`ghost/blade`,()=>bx([...[[0,.35,0,.006],[.35,.7,.006,.03],[.7,.98,.03,.072]].map(([e,t,n,r])=>G(q(Y(0,n,e),Y(0,r,t+.01),.04,.038,4).scale(.3,1,1),`#ffffff`)),Sx(Y(0,.072,.98),Y(0,.12,1.18),.036,`#ffffff`,4).scale(.3,1,1)])),C),this.blade.position.z=.11,this.blade.renderOrder=3,f.add(this.blade),this.blade.add(this.base,this.tip),this.base.position.set(0,0,.2),this.tip.position.set(0,.12,1.18)):this.claw(`R`);for(let e of w.keys()){let t=new ic(yx(`ghost/flame`,()=>{let e=new af(new fu([[.001,-.1],[.075,-.07],[.095,0],[.06,.11],[.022,.21],[.001,.3]].map(([e,t])=>new I(e,t))).getPoints(16),14),t=e.getAttribute(`position`),n=new Float32Array(t.count*3),r=new R(`#ffffff`),i=new R(`#4da6ff`),a=new R;for(let e=0;e<t.count;e++)a.copy(r).lerp(i,W(-.06,.16,t.getY(e))).toArray(n,e*3);return bx([e.setAttribute(`color`,new fo(n,3))])}),w[e]);t.renderOrder=4,this.root.add(t),this.flames.push(t)}this.see=(e,t)=>{let n=e>.02;m.opacity=e*.9,h.opacity=b.opacity=x.opacity=e,y.opacity=e*.85,C.opacity=Math.min(1,e*1.1);for(let e of this.meshes)e.visible=n;this.robe.visible=n,this.blade&&(this.blade.visible=n),this.hat.visible=n||this.state===`fallen`,_.castShadow=e>.5,w.forEach((e,n)=>{e.opacity=t*this.lit[n]})},this.wear(H(this.rng,-.12,.12)*(n?1:.5))}wear(e=this.hat.rotation.z){this.hatHome.add(this.hat),this.hat.position.set(0,.27,-.01),this.hat.rotation.set(-.1,0,e),this.hat.scale.setScalar(1)}claw(e){this.nodes[`hand${e}`].add(this.base,this.tip),this.base.position.set(0,.02,0),this.tip.position.set(0,-.26,.04)}hurts(){return this.tough?super.hurts():{...super.hurts(),r:.2}}stretch(e,t){let n=this.nodes,r=n.handL,i=this.t;if(this.state===`strike`&&this.attack.name===`reach`){let e=Math.min(1,i/this.attack.hits[0]);this.grab.copy(this.aim).setY(this.aim.y+.75),this.long=e*(.55+.45*e)}else this.long=Math.max(0,this.long-e/(this.state===`recover`?1.2:.35));if(r.position.copy(g5),r.rotation.set(t,0,0),this.long<=0){for(let e=0;e<h5;e++)n[`link${e}`].scale.setScalar(.001);return}this.root.updateWorldMatrix(!0,!0);let a=n.foreL.localToWorld(Y(0,-.24,0)),o=this.grab.clone().sub(a),s=o.length(),c=Y(o.z,0,-o.x).normalize(),l=Y(0,1,0),u=Y(0,-1,0),d=n.core.getWorldScale(Y(0,0,0)).y,f=e=>a.clone().addScaledVector(o,e).addScaledVector(l,Math.sin(e*Math.PI)*s*.09).addScaledVector(c,Math.sin(e*8-this.clock*9)*Math.sin(e*Math.PI)*.045*s),p=f(0),m=new wn;for(let e=0;e<h5;e++){let t=f(this.long*(e+1)/h5),r=t.clone().sub(p),i=Math.max(.001,r.length()),a=n[`link${e}`];this.place(a,p,m.setFromUnitVectors(u,r.divideScalar(i))),a.scale.set(1,i/d,1),p=t}let h=W(0,.12,this.long),g=r.getWorldPosition(Y(0,0,0)),_=r.getWorldQuaternion(new wn);this.place(r,g.lerp(p,h),_.slerp(m,h))}harm(){return this.state!==`strike`||this.attack.name!==`souls`?super.harm():this.flames.flatMap((e,t)=>{if(this.t>this.attack.hits[t]+.02)return[];let n=e.getWorldPosition(new L);return[{blow:t,a:n,b:n,r:.22}]})}rising(){return .5*this.size*(1-W(0,1.4,this.t))}collapse(e,t,n){this.debris.attach(this.hat),this.floor=t.height(this.hat.position.x,this.hat.position.z)+.03,this.spinDown=n%2?1:-1,this.enter(`fallen`)}fallen(e){let t=Math.min(1,this.t/.2),n=this.hat,r=n.position.y>this.floor;this.rig.scale.set(1+t*.5,1-t*.3,1+t*.5),this.see(1-t,1-t),r&&(n.position.y=Math.max(this.floor,n.position.y-e*Math.min(1.5,this.t*2.6)),n.position.x+=Math.cos(this.t*4.5)*e*.7*this.spinDown,n.rotation.y+=e*2.5*this.spinDown,n.rotation.z=Math.sin(this.t*4.5)*.4*this.spinDown*Math.min(1,(n.position.y-this.floor)*3),n.rotation.x*=1-_4(3,e)),n.children.forEach(e=>{e.material.opacity=1}),this.fade>0&&(this.fade=Math.min(1,this.fade+e/.9),n.scale.setScalar(Math.max(.001,this.size*(1-this.fade)))),this.fade>=1&&(n.visible=!1)}reset(){super.reset(),this.long=0,this.pose.reset(),this.sway.reset(),this.lit=[1,1],this.wear(),this.flames.forEach((e,t)=>e.position.set(t?.7:-.7,1,-.3))}began(e){this.tough||this.claw(e!==`hidden`&&this.attack.name===`reach`?`L`:`R`),e===`strike`&&this.attack.name===`souls`&&this.flames.forEach((e,t)=>e.getWorldPosition(this.flameFrom[t]))}animate(e,t,n){let[r,i]={windup:[11,.75],strike:[36,.8],recover:[9,.7],stagger:[12,.4],laugh:[11,.6],rise:[8,.8],approach:[8,.7],hidden:[8,1],fallen:[8,1]}[this.state],a=this.pose.chase(this.goal(t,n),r,i,e),o=this.nodes,s=this.t,c=Math.min(1,s/n),l=this.clock,u=this.attack.name,d=Math.sin(this.flinch*Math.PI),f=1-d*.45*(.5+.5*Math.sin(l*70)),p=.95,m=0;this.state===`rise`&&(f=W(.25,1.35,s)*(.8+.2*Math.sin(s*19)),p=W(0,.4,s),m=1-W(.3,1.3,s)),this.state===`windup`&&u===`vanish`&&(f=c<.5?1-W(.2,.47,c):W(.53,.75,c),p=c<.5?1-W(.35,.49,c):W(.5,.56,c),m=c<.5?W(.2,.5,c):1-W(.52,.76,c)),this.rig.scale.x*=a.size*(1-m*.6),this.rig.scale.z*=a.size*(1-m*.6),this.rig.scale.y*=a.size*(1+m*.45),this.rig.position.set(a.x,a.y+Math.sin(l*2.1)*.05,a.z),o.core.rotation.set(a.lean*.5-d*.25,a.twist*.4,a.roll*.6,`YXZ`),o.chest.rotation.set(a.lean*.5-d*.25,a.twist*.6,a.roll*.4,`YXZ`),o.head.rotation.set(a.headX-a.lean*.6-d*.4,a.headY-a.twist*.8,a.headZ-a.roll*.6,`YXZ`),o.armR.rotation.set(a.rX,a.rY,a.rZ,`ZXY`),o.foreR.rotation.x=a.rE,(o.sword??o.handR).rotation.x=a.wX,o.armL.rotation.set(a.lX,a.lY,a.lZ,`ZXY`),o.foreL.rotation.x=a.lE;let h=this.sway.chase({x:-a.headX-a.lean*.4,z:-a.headZ-a.roll*.4,r:-(a.rX+a.rE+a.lean),l:-(a.lX+a.lE+a.lean)},9,.35,e);if(o.mane.rotation.set(Math.max(-.1,Math.min(.8,h.x+.05+t*.12))+Math.sin(l*2.6)*.04,0,Math.max(-.45,Math.min(.45,h.z))),!this.tough){let e=o.mane.rotation;e.x=Math.max(0,e.x),e.z=Math.max(-.14,Math.min(.14,e.z))}o.ragR.rotation.x=h.r,o.ragL.rotation.x=h.l,this.blade?this.blade.scale.z=Math.max(.001,a.draw):this.stretch(e,a.wX);let g=l*(1.5+a.glow*.5),_=this.attack.hits,v=this.state===`windup`&&u===`souls`?W(.1,.5,c):0;this.flames.forEach((t,n)=>{let r=this.state===`strike`&&u===`souls`,i=r?s/(_[n]??_[0]):0,o=n?1:-1,c=U(.9,1,a.glow)*a.glow;if(r&&i<1){let e=this.aim.clone().setY(this.aim.y+.75),r=this.flameFrom[n],a=Y(e.z-r.z,0,r.x-e.x).normalize();this.place(t,r.clone().lerp(e,i*i*.4+i*.6).addScaledVector(a,o*Math.sin(i*Math.PI)*.6).setY(U(r.y,e.y,i)+Math.sin(i*Math.PI)*.25)),t.rotation.x=-1.4,this.lit[n]=1}else if(r&&s<(_[n]??0)+.22){let e=(s-_[n])/.22;this.place(t,this.aim.clone().setY(this.aim.y+.75+e*.3)),c*=1+e*1.4,this.lit[n]=1-e,t.rotation.x=0}else{r?this.lit[n]=0:this.lit[n]=Math.min(1,this.lit[n]+e/.9);let i=g*(1+v*2.2)+n*Math.PI,a=U(.72,.42,v),o=Y(Math.cos(i)*a,U(1.05+Math.sin(l*2.3+n*2)*.25,2.3,v),Math.sin(i)*U(.35,.42,v)-U(.35,-.1,v));this.lit[n]<.05?t.position.copy(o):t.position.lerp(o,_4(9,e)),t.rotation.x=0}t.scale.set(c,c*(1.05+Math.sin(l*13+n*2)*.16),c)}),this.see(f,p)}goal(e,t){let n={...f5},r=this.t,i=this.clock,a=Math.min(1,r/t),o=this.attack.name;switch(Object.assign(n,{x:Math.sin(i*1.3)*.08,lean:.12+e*.09,roll:-this.sidle*.2+Math.sin(i*1.6)*.05,headX:.02,headY:Math.sin(i*.7)*.15,headZ:.12+Math.sin(i*.9)*.1,rX:.35+Math.sin(i*1.4)*.08,rZ:-.5,rE:-.25,wX:.9,lX:-1.25+Math.sin(i*1.7)*.12,lZ:.1,lE:-.3}),this.tough||Object.assign(n,{rX:-.95+Math.sin(i*1.4)*.1,rZ:.02,rE:-.65,lX:-1.05+Math.sin(i*1.7)*.1,lZ:-.02,lE:-.6,wX:1.15+Math.sin(i*2.2)*.1,headX:.1,headZ:.24+Math.sin(i*.9)*.1}),this.state){case`rise`:{let e=1-W(.9,1.5,r);Object.assign(n,{lean:.1,headX:.55*e,headZ:.3*e,rX:.05,rZ:-.15,lX:U(n.lX,0,e),rE:-.1,lE:U(n.lE,-.1,e)});break}case`windup`:o===`iai`?Object.assign(n,{x:0,y:-.16,lean:.5,roll:0,twist:.75,headX:.3,headY:.1,headZ:0,rX:-.55,rY:1.25,rZ:.1,rE:-1.35,wX:.3,lX:.15,lY:-.4,lZ:.25,lE:-1.1,draw:a>.8?.16:.001,glow:.7}):o===`swipe`?Object.assign(n,{x:0,y:.26,size:1.1,lean:-.3-a*.12,roll:.08,twist:-.65,headX:.12,headY:0,headZ:.42,rX:-2.55,rZ:-.55,rE:-.5,wX:-.35+Math.sin(i*19)*.12,lX:-1.35,lZ:.1,lE:-.2}):o===`reach`?Object.assign(n,a<.42?{x:0,y:.1,lean:.05,roll:0,headX:0,headY:0,headZ:.1,lX:-1.55,lZ:0,lE:-.02,rX:-.1,rZ:-.12,rE:-.1,wX:-.1}:{x:Math.sin(r*40)*.012*a,y:.16,lean:-.2,roll:0,twist:.75,headX:-.05,headY:0,headZ:.75,lX:-.55,lZ:.35,lE:-2,rX:-.1,rZ:-.25,rE:-.1,wX:-.3}):o===`vanish`?Object.assign(n,a<.5?{x:0,lean:-.05,roll:0,headX:.15,headY:0,headZ:0,lX:-1.5,lY:-1.25,lZ:-.1,lE:-1.35,rX:.2,rZ:-.5}:{x:0,y:.32,size:1.16,lean:-.22,roll:0,headX:.35,headY:0,headZ:.35,rX:-2.75,rZ:.25,rE:-.45,wX:1.35,lX:-2.7,lZ:.3,lE:-.65,glow:1.3}):Object.assign(n,{x:0,y:.26,lean:-.2,roll:0,headX:.05,headY:0,headZ:0,lX:-2.85,lZ:-.05,lE:-.1,rX:.1,rZ:-.95,rE:-.1,wX:.8,glow:1+W(.1,.9,a)*1.1});break;case`strike`:o===`iai`?Object.assign(n,r<.07?{x:0,y:-.1,z:.1,lean:.55,twist:.1,rX:-1.5,rY:0,rZ:.15,rE:-.1,wX:1.57,lX:.5,lZ:.4,draw:1}:{x:0,y:-.1,z:.5,lean:.5,roll:0,twist:-.95,headX:-.3,headY:0,headZ:0,rX:-.2,rZ:-1.5,rE:0,wX:1.57,lX:.6,lZ:.4,lE:-.3,draw:1.12,glow:1.4}):o===`swipe`?Object.assign(n,{x:0,y:0,z:.4,size:1.06,lean:.6,roll:-.1,twist:.85,headX:-.35,headY:0,headZ:0,rX:-1,rZ:.6,rE:-.05,wX:.1,lX:.5,lZ:.4,lE:-.3}):o===`reach`?Object.assign(n,{x:0,y:.05,z:.15,lean:.4,roll:0,twist:-.6,headX:-.3,headY:0,headZ:.2,lX:-1.65,lZ:-.05,lE:0,rX:.35,rZ:-.35,rE:-.3,wX:-.2}):o===`vanish`?Object.assign(n,{x:0,y:-.02,z:.25,size:1.12,lean:.75,roll:0,headX:-.35,headY:0,headZ:0,rX:-.7,rZ:.25,rE:-.05,wX:1.15,lX:-.7,lZ:-.3,lE:-.2,draw:1.1,glow:1.3}):Object.assign(n,{x:0,y:.1,lean:.4,twist:-.35,headX:-.25,headY:0,headZ:0,lX:-1.45,lZ:0,lE:0,rX:.5,rZ:-.8,wX:.8,glow:1.9});break;case`recover`:o===`iai`&&r<.75?Object.assign(n,{x:0,y:-.14,z:.5,lean:.5,roll:0,twist:-.95,headX:.35,headY:0,headZ:0,rX:-.2,rZ:-1.45,rE:0,wX:1.57,lX:.6,lZ:.4,lE:-.3}):o===`swipe`&&r<1.1?Object.assign(n,{x:0,y:-.12,z:.25,lean:.75,roll:-.08,twist:.5,headX:.5,headY:0,headZ:.15,rX:-.45,rZ:.3,rE:-.1,wX:.5,lX:-.35,lZ:.15,lE:-.1}):o===`reach`&&r<1.3?Object.assign(n,{x:0,y:0,z:.05,lean:.35,twist:-.4,headX:.15,headY:-.15,headZ:.3,lX:-1.3,lZ:0,lE:-.1,rX:-.3,rZ:-.1,rE:-.2,wX:.4}):o===`vanish`&&r<.7?Object.assign(n,{x:0,y:-.08,z:.2,lean:.8,headX:.3,headZ:0,rX:-.55,rZ:.2,rE:-.05,wX:1.2,lX:-.5,lZ:-.2}):o===`souls`&&r<.6&&Object.assign(n,{lean:.3,lX:-.9,headX:.25});break;case`stagger`:{let e=Math.max(0,1-r/1.2);Object.assign(n,{x:Math.sin(r*10)*.12*e,y:0,z:-.15*e,size:.95,lean:-.5*e,roll:Math.sin(r*6)*.35*e,twist:Math.sin(r*5)*.6*e,headX:-.35*e,headZ:Math.sin(r*8)*.4*e,rX:-.6,rZ:-1.4,wX:.4,lX:-.6,lZ:1.4,glow:.5});break}case`laugh`:Object.assign(n,{y:.28+Math.abs(Math.sin(r*7))*.05,lean:-.3+Math.sin(r*14)*.05,headX:-.35,headZ:Math.sin(r*7)*.2,rX:-.4,rZ:-1.1,lX:-.4,lZ:1.1,lE:-.5,glow:1.5})}return n}},v5=`#6a5340`,y5=`#43342b`,b5=`#d8caa0`,x5=`#efe6cd`,S5=`#2a2430`,C5=`#b08d4f`,w5=`#80633a`,T5=`#8d7a62`,E5=`#6b5b49`,e7=[[`#d9c79d`,`#c4ae82`,`#e6d8b4`,`#3f4a6b`],[`#cfc0a4`,`#b3a387`,`#ded2ba`,`#7a4a2c`],[`#d3c48f`,`#b8a673`,`#e2d6ab`,`#4c5a3c`]],t7={hop:0,spin:0,lean:0,roll:0,twist:0,headX:0,headY:0,headZ:0,jaw:0,rX:0,rY:0,rZ:-.1,rE:-.15,lX:0,lY:0,lZ:.1,lE:-.15,rL:0,rK:.05,rS:0,lL:0,lK:.05,lS:0},n7=.36,r7=.35,i7=.36,a7=0,o7=1,s7=2,c7=3,l7=4,u7=9,d7=15,f7=[[[.032,.08,.07,0],[0,1.5,.075,0],[-.03,.75,.04,-.02],[-.03,-.75,.04,.02]],[[.036,.1,.045,0],[.01,.06,.07,0],[-.016,.06,.05,0],[-.042,.04,.075,0]],[[.03,.9,.04,-.018],[.03,-.9,.04,.018],[-.006,.05,.075,0],[-.034,1.45,.045,.004]],[[.01,1.5,.08,-.024],[.03,.1,.045,.006],[0,.1,.04,.006],[-.034,-.5,.055,.012]],[[.034,.1,.065,0],[.004,1.1,.06,-.012],[-.024,-.6,.06,.012]]],p7=Y(0,-1,0),m7=l4({vertexColors:!0,rim:.25,side:2,key:`char2`}),h7=u4(.012),g7=class{meshes;points=Array.from({length:u7},()=>Array.from({length:16},()=>new L));long=Array(u7).fill(0);wide=Array(u7).fill(.05);dirs=Array.from({length:u7},()=>Array.from({length:d7},()=>Y(0,-1,0)));fresh=Array(u7).fill(!0);pos;nor;constructor(e){let t=new ts,n=new Float32Array(1728),r=[],i=new R;for(let t=0;t<u7;t++)for(let a=0;a<=d7;a++){i.set(e[(t+(a>>1))%3]).multiplyScalar(a%2?.86:1).multiplyScalar(a>13?.75:1);let o=(t*16+a)*4;for(let e=0;e<4;e++)i.toArray(n,(o+e)*3);if(a<d7)for(let e=0;e<4;e++){let t=o+e,n=o+(e+1)%4;r.push(t,t+4,n,n,t+4,n+4)}}this.pos=new fo(new Float32Array(1728),3).setUsage(wt),this.nor=new fo(new Float32Array(1728),3).setUsage(wt),t.setAttribute(`position`,this.pos),t.setAttribute(`normal`,this.nor),t.setAttribute(`color`,new fo(n,3)),t.setIndex(r),this.meshes=[m7,h7].map((e,n)=>{let r=new ic(t,e);return r.frustumCulled=!1,r.castShadow=n===0,r})}reset(){this.fresh.fill(!0),this.long.fill(0)}hang(e,t,n,r,i,a){let o=this.points[e],s=this.dirs[e],c=this.long[e]/d7,l=this.fresh[e]?1:_4(r,a),u=new L;this.fresh[e]=!1,o[0].copy(t);for(let e=0;e<d7;e++){n(e/14,u);let t=s[e].lerp(u.normalize(),l);t.lengthSq()<1e-6&&t.copy(u),t.normalize();let r=o[e+1].copy(o[e]).addScaledVector(t,c);if(r.y<i&&c>0){let n=g4((i-o[e].y)/c,-1,1),a=Math.hypot(t.x,t.z),s=Math.sqrt(1-n*n);a>.001?r.set(o[e].x+t.x/a*s*c,i,o[e].z+t.z/a*s*c):r.y=i}}}draw(e,t,n){let r=e.matrixWorld.clone().invert(),i=new er().setFromMatrix4(r),a=new L,o=new L,s=new L,c=new L,l=new L;for(let e=0;e<u7;e++)for(let u=0;u<=d7;u++){let d=this.points[e],f=(e*16+u)*4,p=this.long[e]>.02;a.subVectors(d[Math.min(d7,u+1)],d[Math.max(0,u-1)]),a.lengthSq()<1e-9&&a.copy(p7),a.normalize(),o.crossVectors(a,t),o.lengthSq()<.02&&o.set(t.z,0,-t.x),o.normalize().applyAxisAngle(a,Math.sin(u*.55+e*2)*.55),s.crossVectors(o,a).normalize();let m=this.wide[e]*n*(u===d7?.45:1-u/d7*.2)*(u%3==2?.9:1),h=.007*n;for(let e=0;e<4;e++){let t=e===0||e===3?1:-1,n=e<2?1:-1;p?c.copy(d[u]).addScaledVector(o,t*m).addScaledVector(s,n*h).applyMatrix4(r):c.set(0,-60,0),l.copy(s).multiplyScalar(n).addScaledVector(o,t*.5).applyMatrix3(i).normalize(),this.pos.setXYZ(f+e,c.x,c.y,c.z),this.nor.setXYZ(f+e,l.x,l.y,l.z)}}this.pos.needsUpdate=this.nor.needsUpdate=!0}},_7=class extends r5{kind=`mummy`;reach=this.look.tough?2.5:1.8;attacks=this.look.tough?[{name:`hammer`,near:0,far:2.4,windup:1.15,strike:.65,hits:[.2],live:[[.05,.25]],recover:1.8,dash:.9},{name:`whip`,near:1.9,far:4.4,windup:1.3,strike:.7,hits:[.27],live:[[.15,.32]],recover:2.1,dash:1.7,stop:2.55},{name:`grave`,near:2.6,far:6,windup:1.35,strike:.85,hits:[.32],live:[],recover:2.1,thrown:!0,dash:0}]:[{name:`hammer`,near:0,far:2.4,windup:1.25,strike:.65,hits:[.2],live:[[.05,.25]],recover:2.1,dash:.9},{name:`whip`,near:1.7,far:4,windup:1.4,strike:.7,hits:[.27],live:[[.15,.32]],recover:2.4,dash:2,stop:1.85}];chestY=1.15*this.size;pose=new _x(t7);sway=new _x({x:0,z:0});strips;crook;floor=null;burst=0;hole=new L;constructor(e,t){super(e,t);let n=!!t?.tough,r=e=>n?e():[],i=Math.floor(this.rng()*e7.length),[a,o,s,c]=e7[i],l=[a,o,s];this.crook=H(this.rng,.12,.3)*(this.rng()<.5?-1:1);let u=(e,t)=>[0,.5,1].map(n=>({p:Y(0,-e*n,0),r:t})),d=(e,t,n,r,a,o=[],s=1)=>{let c=t.clone().sub(e),u=c.length(),d=new wn().setFromUnitVectors(p7,c.clone().normalize());return Array.from({length:a},(e,t)=>t).filter(e=>!o.includes(e)).map(t=>{let o=U(n,r,(t+.5)/a),c=1+t*7%3*.035,f=u/a*1.45;return G(new _l(o*c*.97,o*c*1.05,f,11,1,!0).scale(1,1,s).rotateZ((t%2-.5)*.34).rotateX((t*3%4-1.5)*.09),l[(t*5+i)%3],.68).translate(0,-u*((t+.5)/a),0).applyQuaternion(d).translate(e.x,e.y,e.z)})},f=(e,t,n,r,i,a,o=.25,s=Math.atan2(e,n))=>{let c=new ml(i*2,r,.012,2,5,1).translate(0,-r/2,0),l=c.getAttribute(`position`);for(let t=0;t<l.count;t++){let n=-l.getY(t)/r,a=l.getX(t);l.setXYZ(t,a*(1-n*.3)+Math.sin(n*5+e*40)*i*.3*n,l.getY(t)+(n>.99?a>.001?.05:a<-.001?.015:-.02:0),l.getZ(t)+Math.sin(n*6+e*25)*.018*n+o*r*.4*n)}return c.computeVertexNormals(),G(c.rotateY(s).translate(e,t,n),a,.62)},p=(e,t,n,r,i=1)=>[0,1,2].map(a=>G(new ml(.055*i,.062*i,.008).rotateZ(.35).translate((a%2?.022:-.012)*i,-.03*i-a*.052*i,0).rotateY(r).translate(e,t,n),x5,.85)),m=(e,t,n,r,i,a=0)=>Array.from({length:i},(o,s)=>{let c=s/i*Math.PI*2;return G(new hl(r,7.5/i*e,3,7).rotateZ(Math.PI/2-.75).rotateY(c).translate(Math.sin(c)*e,t+Math.cos(c)*a,Math.cos(c)*e*n),s%2?C5:w5,.8)}),h=this.part(`pelvis`,this.rig,Y(0,.76,0),()=>[G(X(.15,0,0,0,1,.8,.78),y5),...d(Y(0,.1,0),Y(0,-.11,0),.15,.175,4,[],.8),...r(()=>[G(new uf(.162,.036,7,18).rotateX(Math.PI/2).scale(1,1,.82).translate(0,.07,0),c),G(X(.05,.075,.065,.13,1.1,.9,.7),c),f(.07,.05,.165,.42,.045,c,.2,.2),f(.115,.05,.14,.28,.04,c,.3,.7)])],[{p:Y(-.06,0,0),r:.14},{p:Y(.06,0,0),r:.14}],2);this.part(`apron`,h,Y(0,0,.1),()=>(n?[[-.12,.42,.045],[-.05,.56,.05],[.03,.36,.045],[.13,.34,.04]]:[[-.07,.22,.04],[.06,.3,.035]]).map(([e,t,n],r)=>f(e,-.02,.045-Math.abs(e)*.25,t,n,l[r%3],.25,e*3)),[{p:Y(0,-.15,.05),r:.05}],.15),this.part(`train`,h,Y(0,0,-.1),()=>(n?[[-.14,.5,.045],[-.06,.62,.05],[.04,.54,.05],[.13,.6,.045]]:[[.06,.28,.035]]).map(([e,t,n],r)=>f(e,-.02,-.045+Math.abs(e)*.25,t,n,l[(r+1)%3],.25,Math.PI-e*3)),[{p:Y(0,-.15,-.05),r:.05}],.15);let g=this.part(`chest`,h,Y(0,.09,0),()=>[G(new af([[0,-.02],[.105,0],[.11,.12],[.165,.28],[.17,.4],[.09,.5],[0,.5]].map(([e,t])=>new I(e,t)),16).scale(1,1,.8),v5,.6),...[0,1,2].map(e=>G(new uf(.146-e*.012,.013,5,14,2.4).rotateX(Math.PI/2).rotateY(-.5).scale(1,1,.86).rotateZ(.1).translate(0,.3-e*.052,.012),v5)),...d(Y(0,.16,0),Y(0,-.03,0),.125,.125,4,[],.84),...d(Y(0,.47,-.01),Y(0,.3,0),.165,.192,3,[],.82),G(new uf(.163,.026,5,20).rotateX(Math.PI/2).scale(1,1.6,.84).rotateZ(.62).translate(0,.25,0),s),G(X(.13,0,.4,-.08,1.15,.8,.8),o,.7),G(q(Y(0,.46,.02),Y(0,.62,.075),.055,.05,8),y5),...r(()=>[...m(.205,.45,.88,.043,20,-.05),...p(-.11,.375,.185,-.3,1.25),...p(.1,.375,.19,.3,1.25),...p(-.215,.41,.02,-1.5,1.1),...p(.215,.41,.02,1.5,1.1),...p(0,.46,-.225,Math.PI,1.2)]),...n?[]:d(Y(0,.32,.005),Y(0,.18,0),.178,.135,3,[1],.84)],[{p:Y(0,.1,0),r:.14},{p:Y(0,.34,0),r:.18}],3);n&&this.part(`markers`,g,Y(0,.32,-.13),()=>[[-.13,-.42,1.02,-.02],[.02,.06,1.2,-.06],[.14,.5,.84,0]].flatMap(([e,t,n,r],i)=>{let a=n=>n.translate(0,-.18,0).rotateX(-.2).rotateZ(-t).translate(e,0,r),o=.052,s=(e,t,n,r=0)=>a(G(new ml(n,.014,.034).rotateZ(t).translate(r,e,0),S5));return[a(G(new ml(o*2,n,.024).translate(0,n/2,0),i===1?T5:E5,.7)),...i===2?[a(Sx(Y(-.03,n,0),Y(-.035,n+.1,0),.02,E5,4)),a(Sx(Y(.025,n,0),Y(.03,n+.05,0),.022,E5,4))]:[a(G(new ml(o*1.3,.035,.024).translate(0,n+.015,0),T5)),a(G(new ml(o*2,.045,.024).translate(0,n+.05,0),T5)),a(G(new vl(o*1.42,.075,4).rotateY(Math.PI/4).scale(1,1,.3).translate(0,n+.108,0),T5))],...[.26,.42,.58,.74,.9].filter(e=>e*n<n-.05).flatMap((e,t)=>f7[(i*2+t*3)%f7.length].map(([t,r,i,a])=>s(n*e+t,r,i,a)))]}),[{p:Y(-.12,.35,-.06),r:.07},{p:Y(.03,.6,-.16),r:.05}],.5);let _=this.part(`head`,g,Y(0,.6,.09),()=>{let e=.182,t=(t,n,r,i,a,o=1.06,s=0,c=Math.PI*2)=>G(new _l(Math.sqrt(Math.max(.002,e*e-(t+n/2)**2))*o,Math.sqrt(Math.max(.002,e*e-(t-n/2)**2))*o*1.03,n,c>6?20:12,1,!0,s,c).translate(0,t,0).rotateZ(r).rotateX(i).scale(1,1.12,1.06).translate(0,.19,0),a,.7);return[G(X(e,0,.19,0,1,1.12,1.06),y5),G(X(.115,0,.055,.055,.95,.75,.9),v5,.75),G(X(.06,0,0,0,1.15,.92,.6).rotateZ(.35).translate(.073,.183,.148),mx),G(X(.05,0,0,0,1.2,.55,.6).rotateZ(-.3).translate(-.073,.172,.152),mx),G(X(.082,0,.018,.1,1,.5,.75),`#1f1618`),...Array.from({length:7},(e,t)=>{let n=(t-3)*.024,r=.166-Math.abs(t-3)*.009;return G(q(Y(n,.07,r-.004),Y(n,.034-(t%3==1?.012:0),r-.004),.0125,.009,5),b5)}),G(new lf(e*1.04,16,5,0,Math.PI*2,0,.62).scale(1,1.12,1.06).translate(0,.19,0),a),t(.135,.07,.14,-.1,o),t(.092,.07,-.2,0,s,1.08),t(.055,.058,.1,.14,a,1.1),t(.018,.062,0,.05,o,1.09,Math.PI*2-2.6,2.55),t(-.085,.05,.12,.02,s,1.09),t(-.055,.05,-.3,0,a,1.07,.75,4.7),t(0,.07,.1,-.1,s,1.06,1.25,3.8),t(-.12,.06,-.1,-.1,o,1.1,1.1,4.1),f(-.17,.2,.06,.24,.028,s,.1),f(.175,.13,0,.17,.024,o,.1)]},[{p:Y(0,.2,0),r:.185},{p:Y(0,.06,.05),r:.11}],1.5);this.part(`jaw`,_,Y(0,.05,.01),()=>[G(new uf(.084,.026,7,14,Math.PI).rotateX(Math.PI/2).scale(1,1,1.35).translate(0,-.055,.02),v5),...[-1,1].map(e=>G(q(Y(e*.084,-.055,.02),Y(e*.108,.04,-.01),.02,.022,6),y5)),...Array.from({length:6},(e,t)=>{let n=(t-2.5)*.024,r=.132-Math.abs(t-2.5)*.01;return G(q(Y(n,-.045,r),Y(n,-.01,r+.002),.011,.009,5),b5)}),f(.035,-.06,.145,.15,.024,a,.05),G(new _l(.092,.075,.045,14,1,!0).scale(1,1,1.32).rotateZ(.12).translate(0,-.075,.03),o,.7)],[{p:Y(0,-.05,.08),r:.055}],.3),n&&this.part(`charm`,_,Y(-.06,.315,.2),()=>[G(new ml(.105,.235,.008).translate(0,-.105,0),x5,.88),...[[-.035,.1,.06],[-.07,-.5,.05],[-.1,.05,.07],[-.128,.7,.05],[-.16,-.1,.065],[-.185,.5,.03]].map(([e,t,n])=>G(new ml(n,.013,.014).rotateZ(t).translate(0,e,0),S5)),G(new ml(.012,.14,.013).translate(.004,-.11,0),S5)],[{p:Y(0,-.1,0),r:.03}],.1);for(let[e,t]of[[`R`,-1],[`L`,1]]){let r=t<0,i=this.part(`arm${e}`,g,Y(t*.215,.4,0),()=>[G(X(.07,0,0,0),o),G(q(Y(0,0,0),Y(0,-.36,0),.042,.036,8),v5,.8),...d(Y(0,0,0),Y(0,-.36,0),.06,.05,7,r?[4]:[2,5]),f(t*.05,-.12,0,.17,.02,s,.3)],u(i7,.05),.7);this.part(`fore${e}`,i,Y(0,-.36,0),()=>[G(X(.046,0,0,0),v5),G(q(Y(0,0,0),Y(0,-.33,0),.036,.028,8),v5,.8),...d(Y(0,-.02,0),Y(0,-.33,0),.05,r&&n?.062:.042,7,r?[]:[3]),...r&&n?[-.17,-.22,-.27].map((e,t)=>G(new uf(.064-t*.004,.024,6,12).rotateX(Math.PI/2+.2-t*.18).translate(0,e,0),l[t%3])):[],G(X(.046,0,-.365,.005,1,1.1,.62),v5),...[-1.5,-.5,.5,1.5].flatMap(e=>[G(q(Y(e*.022,-.39,.005),Y(e*.031,-.475,.018),.014,.012,5),v5),Sx(Y(e*.031,-.465,.017),Y(e*.034,-.55,.05),.013,y5,4)])],[{p:Y(0,0,0),r:.045},{p:Y(0,-.18,0),r:.045},{p:Y(0,-.4,.01),r:.05}],.6);let c=this.part(`thigh${e}`,h,Y(t*.085,-.05,0),()=>[G(q(Y(0,.02,0),Y(0,-.36,0),.06,.045,9),v5,.8),...d(Y(0,.02,0),Y(0,-.36,0),.085,.062,7,r?[5]:[3])],u(n7,.065),1);this.part(`shin${e}`,c,Y(0,-.36,0),()=>[G(X(.05,0,0,0),v5),G(q(Y(0,0,0),Y(0,-.35+.03,0),.042,.032,8),v5,.8),...d(Y(0,-.02,0),Y(0,-.35+.02,0),.06,.05,7,r?[1,2]:[4]),G(X(.055,0,-.35+.03,.02,.9,.75,1.3),o),G(X(.052,0,-.35+.012,.085,1,.55,1.35),a,.75),...[-1,0,1].map(e=>G(X(.02,e*.028,-.35+.008,.155,.9,.7,1.5),v5)),f(t*.045,-.2,-.03,.14,.02,s,.5)],[{p:Y(0,0,0),r:.055},{p:Y(0,-.175,0),r:.05},{p:Y(0,-.31,.04),r:.05}],.8)}this.assemble(`${i}${n}`),this.strips=new g7(l);for(let e of this.strips.meshes)this.root.add(e),this.meshes.push(e);this.strips.wide.splice(0,u7,n?.085:.062,.05,.048,.06,.11,.09,.1,.085,.095),this.root.add(this.base,this.tip)}reset(){super.reset(),this.pose.reset(),this.sway.reset(),this.strips?.reset(),this.floor=null,this.burst=0}began(e){e===`rise`&&this.strips?.reset()}rising(){return-2.25*this.size*(1-W(.45,1.4,this.t))}harm(){if(this.state===`strike`&&this.attack.name===`grave`){let e=this.attack.hits[0];return this.t<e-.05||this.t>e+.16?[]:[{blow:0,a:this.hole.clone(),b:this.hole.clone().setY(this.hole.y+1.45*this.burst),r:.3}]}return super.harm()}hurts(){if(this.attack.name===`whip`){let e=this.strips.points[a7];return{a:e[0].clone(),b:e[d7].clone(),r:.13}}let e=e=>this.nodes[e].localToWorld(Y(0,-.42,0));return{a:this.nodes.foreR.getWorldPosition(Y(0,0,0)).lerp(this.nodes.foreL.getWorldPosition(Y(0,0,0)),.5),b:e(`foreR`).lerp(e(`foreL`),.5),r:.2}}collapse(e,t,n){this.floor=t,super.collapse(e,t,n)}fallen(e){super.fallen(e),this.fade>=1||this.fade===0&&this.t>5||this.cloth(e,1)}animate(e,t,n){let r=this.nodes,i=Math.min(1,this.t/n),a=this.attack.name,o=this.clock,[s,c]={windup:[10,.6],strike:[34,.75],recover:[10,.55],stagger:[13,.35],laugh:[12,.5],rise:[12,.7],approach:[10,.6],hidden:[12,1],fallen:[12,1]}[this.state],l=this.pose.chase(this.goal(t,n),s,c,e),u=Math.sin(this.flinch*Math.PI)*.5;this.state===`strike`&&a===`hammer`&&this.t>=.2&&this.t-e<.2&&this.jelly.kick(`s`,-5);let d=(e,t,n)=>(n7*Math.cos(e)+r7*Math.cos(e+t))*Math.cos(n);r.pelvis.position.y=.075+Math.max(d(l.rL,l.rK,l.rS),d(l.lL,l.lK,l.lS)),this.rig.position.y=Math.max(0,l.hop),this.rig.rotation.y=l.spin,r.pelvis.rotation.set(l.lean*.25,l.twist*.3,l.roll*.4,`YXZ`),r.chest.rotation.set(l.lean*.75-u,l.twist*.7,l.roll*.6,`YXZ`),r.head.rotation.set(l.headX-l.lean*.7-u,l.headY-l.twist*.7,l.headZ-l.roll,`YXZ`),r.jaw.rotation.x=l.jaw+u*.5;let f=this.sway.chase({x:-(l.lean*.6+l.headX)-t*.12,z:-l.roll-this.sidle*.15},9,.28,e),p=Math.sin(o*31)*this.flinch*.06;r.charm?.rotation.set(g4(-f.x*.5-.1,-.7,.1)+Math.sin(o*3.1)*.06,0,-.06+f.z*.3),r.markers?.rotation.set(f.x*.06+p,0,f.z*.12+Math.sin(this.walk*.8)*.025),r.apron.rotation.set(g4(-l.lean*.25-Math.max(0,-l.rL,-l.lL)*.75-t*.1,-1.2,.2)+Math.sin(o*2.3)*.03,0,f.z*.5),r.train.rotation.set(g4(-l.lean*.25+Math.max(0,l.rL,l.lL)*.6+t*.18,-.2,1.1)+Math.sin(o*2)*.04,0,f.z*.5),r.armR.rotation.set(l.rX,l.rY,l.rZ,`ZXY`),r.foreR.rotation.x=l.rE,r.armL.rotation.set(l.lX,l.lY,l.lZ,`ZXY`),r.foreL.rotation.x=l.lE,r.thighR.rotation.set(l.rL,0,l.rS,`ZXY`),r.shinR.rotation.x=l.rK,r.thighL.rotation.set(l.lL,0,l.lS,`ZXY`),r.shinL.rotation.x=l.lK;let m=0;if(this.state===`rise`)this.hole.copy(this.root.position),this.hole.y-=this.rising(),m=.62*W(.05,.4,this.t)*(1-W(1.15,1.6,this.t));else if(a===`grave`&&this.state===`strike`){let e=this.attack.hits[0];this.hole.copy(this.aim),m=this.t<e-.1?.13*W(0,.1,this.t):U(.13,1,W(e-.1,e-.01,this.t))}else a===`grave`&&this.state===`windup`&&i>.8?(this.hole.copy(this.aim),m=.1*W(.8,1,i)):a===`grave`&&this.state===`recover`&&(m=1-W(.25,.8,this.t));this.burst=m>this.burst||this.state===`rise`||this.state===`recover`?m:Math.max(m,this.burst-e*4),this.cloth(e,i)}cloth(e,t){let n=this.strips,r=this.nodes,i=this.size,a=this.t,o=this.clock,s=this.attack.name,c=this.state,l=c===`fallen`,u=this.root;u.updateWorldMatrix(!0,!0);let d=c===`rise`&&a<1.25,f=u.rotation.y,p=Y(Math.sin(f),0,Math.cos(f)),m=Y(p.z,0,-p.x),h=u.position,g=c===`rise`?h.y-this.rising():h.y,_=e=>(l&&this.floor?this.floor.height(e.x,e.z):g)+.025,v=s===`whip`&&!l,y=(e,t,n,i)=>r[e].localToWorld(Y(t,n,i)),b=y(`foreR`,0,-.33,0),x=y(`foreL`,0,-.3,0),S=l?W(0,1.4,a):0,C=(t,r,a)=>{n.long[t]=d?0:U(n.long[t],r*i,_4(a,e))},w=(e,t)=>(n,r)=>{r.copy(p7).addScaledVector(p,-e*(.3+n)).addScaledVector(m,Math.sin(o*2.2+n*4+t)*.16*n)},T=e=>(t,n)=>{let r=e*2.4+t*2.6;n.set(Math.sin(r)*.9,-1,Math.cos(r)*.9)};if(v&&c===`windup`){C(a7,U(1.1,this.reach,W(.05,.6,t)),14);let r=W(.8,.96,t),i=t*t*(this.look.tough?17:11);n.hang(a7,b,(e,t)=>{let n=i-e*2.1;t.set(0,.16-e*.12,0).addScaledVector(m,Math.cos(n)).addScaledVector(p,Math.sin(n)),t.lerp(Y(0,.75-e*.9,0).addScaledVector(p,-.9),r)},24,_(b),e)}else if(v&&c===`strike`){C(a7,this.reach,30);let t=a/this.attack.hits[0],r=this.aim.clone().sub(h).setY(0);r.lengthSq()<.01&&r.copy(p),r.normalize();let o=Y(0,0,0).copy(r).multiplyScalar(this.long()).setY(Math.max(-1.2,g+.55*i-b.y));n.hang(a7,b,(e,n)=>{let i=W(0,1,g4(t*1.75-e*.75)),s=U(2.5,Math.asin(g4(o.y/this.long(),-1,1)),i);n.copy(r).multiplyScalar(Math.cos(s)).setY(Math.sin(s)),t>1&&(n.y+=Math.sin(e*9-a*26)*.16*Math.max(0,1-(t-1)*.9)-(t-1)*.12)},70,_(b),e)}else v&&c===`recover`&&a<1.25?(C(a7,U(this.reach,.9,W(.35,1.2,a)),20),n.hang(a7,b,(e,t)=>{t.copy(p).setY(-1.1+e*.4).addScaledVector(m,Math.sin(e*11+a*7)*.4*e)},9,_(b),e)):(C(a7,l?.8+S*1.5:1.1,c===`stagger`?7:10),n.hang(a7,b,l?T(0):w(.75,0),9,_(b),e));C(o7,l?.4+S*1.1:s===`grave`&&!l&&(c===`windup`||c===`strike`||c===`recover`&&a<.4)?.15:.55,9),n.hang(o7,x,l?T(1):w(.3,2),10,_(x),e);let E=y(`head`,-.05,.16,-.2),D=y(`pelvis`,-.09,.05,-.15);C(s7,l?.6+S*.8:this.look.tough?.62:.4,9),n.hang(s7,E,l?T(2):w(.45,1),8,_(E),e),C(c7,l?.8+S*.9:this.look.tough?.95:.7,9),n.hang(c7,D,l?T(3):w(.4,3),8,_(D),e);let O=c===`rise`?.42:.2;for(let t=l7;t<u7;t++){let r=t-l7,a=r/5*Math.PI*2+.4+f,s=Y(Math.sin(a),0,Math.cos(a)),u=l?0:this.burst*(r%2?.86:1);if(n.long[t]=u*1.75*i,u<=0)continue;let d=this.hole.clone().addScaledVector(s,O*i);d.y-=.05;let p=c===`rise`?2.3:1.2+(1-Math.min(1,this.burst))*2;n.hang(t,d,(e,t)=>{let n=e*e*p+Math.sin(o*9+r*2+e*5)*.16;t.copy(s).multiplyScalar(Math.sin(n)+(c===`rise`?.25:-.16)).setY(Math.cos(n))},60,-1/0,e)}n.draw(u,p,1-W(0,1,this.fade));let k=(e,t)=>e.position.copy(u.worldToLocal(t.clone()));s===`whip`?(k(this.base,n.points[a7][10]),k(this.tip,n.points[a7][d7])):s===`grave`&&c===`strike`?(k(this.base,this.hole),k(this.tip,this.hole.clone().setY(this.hole.y+.75))):(k(this.base,y(`foreR`,0,-.2,0)),k(this.tip,y(`foreR`,0,-.55,.03)))}long(){return Math.max(.1,this.strips.long[a7])}goal(e,t){let n={...t7},r=this.t,i=this.clock,a=this.walk*.85,o=Math.sin(a),s=Math.min(1,e/.8),c=g4(this.sidle/.9,-1,1),l=Math.max(s,Math.abs(c)),u=Math.sin(i*.9)>.55?1:-1,d=Math.max(0,Math.sin(i*2.3+1)-.93)*4;Object.assign(n,{hop:Math.abs(Math.cos(a))*.015*l,lean:.42+Math.sin(i*1.2)*.03,roll:o*.09*l-c*.1,twist:-.12+o*.12*s,headX:.02-d*.3,headY:c*.25,headZ:this.crook*u+d*.3,jaw:.12+Math.max(0,Math.sin(i*1.1))*.22,rX:.05-o*.14*l,rZ:-.26,rE:-.22,lX:-1.05+Math.sin(i*1.5)*.08+o*.08,lZ:.02,lE:-.55+Math.sin(i*2.1)*.12,rL:o*.4*s-.05,rK:.22+Math.max(0,Math.cos(a))*.5*l,lL:-o*.4*s-.05,lK:.22+Math.max(0,-Math.cos(a))*.5*l,rS:-.06+o*.24*c,lS:.06-o*.24*c});let f=this.attack.name,p=Math.min(1,r/t),m=this.attack.hits[0],h={rX:-.62,rY:1,rZ:.05,rE:-1.95,lX:-.5,lY:-1,lZ:-.05,lE:-1.95,rL:0,rK:.02,lL:0,lK:.02,rS:0,lS:0,hop:0,roll:0,twist:0};switch(this.state){case`rise`:r<1.42?Object.assign(n,h,{spin:-(1-W(.45,1.35,r))*Math.PI*1.5,lean:0,headX:.35,headY:0,headZ:0,jaw:0}):Object.assign(n,{lean:-.12,headX:-.3,headY:0,headZ:this.crook,jaw:.75,rX:-.5,rZ:-.9,rE:-.5,lX:-.5,lZ:.9,lE:-.5});break;case`windup`:if(f===`hammer`)Object.assign(n,{rX:-2.95,rY:.1,rZ:.24,rE:-.35-p*.25,lX:-2.95,lY:-.1,lZ:-.24,lE:-.35-p*.25,lean:-.12-p*.2,roll:0,twist:0,headX:.15,headY:0,headZ:Math.sin(i*19)*.05,jaw:.75,rL:-.5,rK:.45,lL:.35,lK:.1,hop:0});else if(f===`whip`){let e=W(.78,.92,p),t=p*p*(this.look.tough?17:11);Object.assign(n,{rX:U(-2.85+Math.sin(t)*.22,-3.35,e),rZ:U(-.28+Math.cos(t)*.22,-.25,e),rE:U(-.2,-.75,e),lX:-1.35,lZ:.35,lE:-.25,lean:U(.05,-.25,e),roll:0,twist:U(-.2,-.6,e),headX:.05,headY:0,headZ:this.crook,jaw:.3+p*.3,rL:.35,rK:.25,lL:-.55,lK:.5,hop:0})}else p<.5?Object.assign(n,{rX:-2.3,rZ:-.35,rE:-.7,lX:-2.3,lZ:.35,lE:-.7,lean:-.1,roll:0,twist:0,headX:-.25,headY:0,headZ:0,jaw:.4,rL:-.3,rK:.4,lL:-.1,lK:.35,hop:0}):Object.assign(n,{rX:-1.15+Math.sin(i*27)*.05,rZ:-.22,rE:-.05,lX:-1.15-Math.sin(i*27)*.05,lZ:.22,lE:-.05,lean:1+Math.sin(i*23)*.02,roll:0,twist:0,headX:-.75,headY:0,headZ:Math.sin(i*21)*.08,jaw:.5,rL:-1.45,rK:2.1,rS:-.25,lL:-1.45,lK:2.1,lS:.25,hop:0});break;case`strike`:if(f===`hammer`)Object.assign(n,{rX:-.85,rY:.1,rZ:.3,rE:-.02,lX:-.85,lY:-.1,lZ:-.3,lE:-.02,lean:r<.06?.2:.72,roll:0,twist:0,headX:-.4,headY:0,headZ:0,jaw:.6,rL:-.95,rK:.95,lL:.55,lK:.35,hop:0});else if(f===`whip`)Object.assign(n,{rX:r<m*.35?-2.4:-1.5,rZ:.05,rE:-.02,lX:.5,lZ:.55,lE:-.4,lean:.55,roll:0,twist:.6,headX:-.3,headY:0,headZ:0,jaw:.7,rL:-.8,rK:.75,lL:.55,lK:.35,hop:0});else{let e=r>m-.12;Object.assign(n,{rX:e?-1.9:-1.15,rZ:-.35,rE:e?-.9:-.05,lX:e?-1.9:-1.15,lZ:.35,lE:e?-.9:-.05,lean:e?.35:1.05,roll:0,twist:0,headX:e?-.5:-.75,headY:0,headZ:0,jaw:.85,rL:-1.35,rK:1.95,rS:-.25,lL:-1.35,lK:1.95,lS:.25,hop:0})}break;case`recover`:if(f===`hammer`&&r<1)Object.assign(n,{rX:-.7,rZ:.2,rE:-.05,lX:-.7,lZ:-.2,lE:-.05,lean:.85+Math.sin(r*6)*.05,twist:0,headX:.25,headZ:this.crook,rL:-.95,rK:1,lL:.4,lK:.45,hop:0});else if(f===`whip`&&r<1.3){let e=gx(.35,1.3,r);Object.assign(n,{rX:-.7-e*.4,rZ:-.1,rE:-.3-e*1.1+Math.sin(r*16)*.25*e,lean:.55,twist:.25,headX:.15,rL:-.5,rK:.55,lL:.35,lK:.35,hop:0})}else f===`grave`&&r<1.1&&Object.assign(n,{rX:-1,rZ:-.3,rE:-.3,lX:-1,lZ:.3,lE:-.3,lean:.95+Math.sin(r*7)*.05,twist:0,headX:.2,headZ:this.crook*1.5,rL:-1.35,rK:1.95,rS:-.2,lL:-1.35,lK:1.95,lS:.2,hop:0});break;case`stagger`:{let e=Math.max(0,1-r/1.35);Object.assign(n,{rX:.1+Math.sin(r*9)*.8*e,rZ:-.95,lX:.1-Math.sin(r*9)*.8*e,lZ:.95,lean:-.38*e+Math.sin(r*8)*.1,roll:Math.sin(r*6)*.28*e,twist:Math.sin(r*5)*.5*e,headX:-.3*e,headZ:Math.sin(r*7+1)*.6*e,jaw:.8,rL:.35,rK:.2,lL:-.35,lK:.6,rS:-.12,lS:.12,hop:0});break}case`laugh`:Object.assign(n,{lean:-.12+Math.sin(r*12)*.05,headX:-.35,headZ:this.crook+Math.sin(r*6)*.2,jaw:.5+Math.sin(r*12)*.35,rX:-.4,rZ:-.8,rE:-.9,lX:-.4,lZ:.8,lE:-.9,hop:Math.abs(Math.sin(r*6))*.03})}return n}},v7=`#e6dabb`,y7=`#b9a883`,b7=`#2a2030`,x7=`#4d4a5c`,S7=`#c9963a`,C7=`#a9a3b0`,w7=[[`#8a3b34`,`#e0b45a`,`#5e2a3a`],[`#3a5570`,`#d9c9a0`,`#2f3f58`],[`#4d5a3c`,`#d8a53c`,`#3c4430`]],T7={hop:0,lean:0,roll:0,twist:0,headX:0,headY:0,headZ:0,jaw:.08,rX:0,rZ:-.15,rE:-.3,wX:0,lX:0,lZ:.15,lE:-.3,rL:0,rK:.1,rS:0,lL:0,lK:.1,lS:0},E7=[[[.25,.56,-.06],[.27,.56,.07],.075,.075],[[.26,.55,.07],[.08,.36,.21],.07,.055],[[.08,.36,.21],[-.1,.19,.19],.055,.035],[[-.1,.19,.19],[-.16,.07,.17],.035,.004],[[.25,.55,-.06],[.06,.33,-.2],.07,.045],[[.06,.33,-.2],[-.04,.16,-.2],.045,.004]],e9=()=>{let e=(e,t,n=.236)=>Y(Math.sin(e)*Math.cos(t)*n,.23+Math.sin(t)*n*.98,Math.cos(e)*Math.cos(t)*n*1.04-.01),t=[.55,.92],n=(n,r)=>e(t[0]+Math.cos(n)*r*1.5,t[1]+Math.sin(n)*r),r=Array.from({length:7},(e,t)=>t*.9);return[G(X(.08,0,0,0,1.15,.45,1).applyQuaternion(new wn().setFromUnitVectors(Y(0,1,0),e(...t,1).sub(Y(0,.23,-.01)).normalize())).translate(...e(...t,.215).toArray()),b7),...r.map((e,t)=>Sx(n(e,.36),n(e+.2,.2-t%2*.07).multiplyScalar(1.01),.022,v7,4)),...[[2.4,.95],[3.6,.8],[5.2,1.05]].flatMap(([e,t])=>[0,1,2].map(r=>G(q(n(e+r%2*.16,U(.34,t,r/3)),n(e+(r+1)%2*.16,U(.34,t,(r+1)/3)),.011-r*.002,.009-r*.003,4),b7)))]},t9=Y(0,.62,0),n9=Math.PI*2,r9=class extends r5{kind=`skeleton`;tough=!!this.look.tough;attacks=this.tough?[{name:`chop`,near:0,far:2.6,windup:1,strike:.45,hits:[.14],live:[[0,.2]],recover:1.3,dash:.9},{name:`whirl`,near:0,far:3,windup:1.2,strike:.75,hits:[.3],live:[[.02,.42]],recover:1.6,dash:1.4,stop:1.2},{name:`skull`,near:2.8,far:6,windup:1.15,strike:.6,hits:[.45],live:[],recover:1.8,thrown:!0,dash:0}]:[{name:`windmill`,near:0,far:2.9,windup:1.2,strike:.5,hits:[.16],live:[[.02,.24]],recover:1.8,dash:1.3,stop:.9},{name:`skull`,near:2.8,far:6,windup:1.2,strike:.6,hits:[.45],live:[],recover:2.1,thrown:!0,dash:0}];chestY=1.25*this.size;joined=!1;pop=2.6;head;pose=new _x(T7);dizzy=0;tilt;tic;constructor(e,t){super(e,t);let n=this.tough,r=Math.floor(this.rng()*w7.length),[i,a,o]=w7[r];this.tilt=H(this.rng,-.12,.12),this.tic=H(this.rng,3.5,6);let s=(e,t)=>[G(q(Y(0,0,0),Y(0,-e,0),t*.75,t*.65,10),v7,.85),...[0,-e].flatMap(e=>[-1,1].map(n=>G(X(t*1.12,n*t*.72,e,0),v7)))],c=(e,t)=>[0,.5,1].map(n=>({p:Y(0,-e*n,0),r:n===.5?t*.8:t*1.25})),l=this.part(`pelvis`,this.rig,Y(0,.8,0),()=>[G(X(.15,0,0,0,1.15,.62,.8),v7),G(X(.085,-.13,.04,0,.8,1.3,1),v7),G(X(.085,.13,.04,0,.8,1.3,1),v7),G(new uf(.2,.028,6,20).rotateX(Math.PI/2).scale(1,1,.75).translate(0,.08,0),o),...[-.13,0,.13].flatMap((e,t)=>[1,-1].map(n=>G(new vl(.1,.4+t%2*.14,3).rotateX(Math.PI).scale(1,1,.25).translate(e,-.2,n*.12),o,.7))),...(n?[[-2.1,2],[.95,3],[2.4,3]]:[]).flatMap(([e,t])=>xx({r:.215,flare:.022,y:.08,h:.075,rows:t,from:e,len:.95,deep:.8,color:i,lace:a}))],[{p:Y(-.13,0,0),r:.12},{p:Y(.13,0,0),r:.12},{p:Y(0,-.02,0),r:.14}],1.4),u=this.part(`spine`,l,Y(0,0,0),()=>[...Array.from({length:7},(e,t)=>G(X(.052,0,.09+t*.075,-.04,1.15,.72,1),v7)),G(q(Y(-.24,.52,-.01),Y(.24,.52,-.01),.04,.04,8),v7),...n?[]:[...[-1,1].flatMap(e=>[G(q(Y(e*.03,.5,.17),Y(e*.25,.555,.02),.026,.032,7),v7),G(X(.1,e*.13,.4,-.15,.75,1.15,.28),y7)]),...E7.flatMap(([e,t,n,r])=>[G(q(Y(...e),Y(...t),n,r,6),o,.8)]),...[[.24,.37,.12],[.3,.4,.02],[.25,.38,-.12]].map(([e,t,n],r)=>G(new vl(.07,.2+r%2*.1,3).rotateX(Math.PI).scale(1,1,.4).rotateY(1.57+(r-1)*.7).translate(e,t,n),o,.7))]],[{p:Y(0,.12,-.04),r:.06},{p:Y(0,.34,-.04),r:.06},{p:Y(-.2,.52,0),r:.05},{p:Y(.2,.52,0),r:.05}],1);[.22,.32,.43].forEach((e,t)=>{let n=.17+t*.022,r=Array.from({length:8},(e,t)=>({p:Y(Math.cos(t*.785)*n,0,Math.sin(t*.785)*n*.72),r:.03}));this.part(`rib${t}`,u,Y(0,e,.05),()=>[G(new uf(n,.028,8,26).rotateX(Math.PI/2).scale(1,1.3,.72),v7),...t===2?[G(K(.055,.21,.03,0,-.08,n*.72),v7)]:[]],r,.5)}),n&&this.part(`plate`,u,Y(0,.5,.03),()=>[...xx({r:.225,flare:.004,y:0,h:.095,rows:4,from:.25,len:3.7,deep:.82,color:i,lace:a}),G(q(Y(.13,0,.16),Y(.15,.04,-.15),.03,.03,6),a)],[.3,1.3,2.3,3.3].flatMap(e=>[-.05,-.32].map(t=>({p:Y(Math.sin(e)*.22,t,Math.cos(e)*.18),r:.03}))),.8),this.head=this.joint(`head`,u,t9,H(this.rng,.95,1.1)),this.part(`skull`,this.head,Y(0,0,0),()=>[G(X(.235,0,.23,-.01,1,.98,1.04),v7),G(X(.15,0,.09,.09,1,.72,.9),v7,.8),...[-1,1].flatMap(e=>[G(X(.082,0,0,0,1.15,.88,.62).rotateZ(e*.32).translate(e*.092,.2,.188),mx),G(new hl(.032,.1,4,8).rotateZ(Math.PI/2+e*.5).translate(e*.095,.285,.215),v7),G(X(.052,e*.155,.115,.135),v7),G(X(.045,e*.13,.05,.14,.7,1.2,.8),y7)]),G(new vl(.034,.06,3).scale(1,1,.5).translate(0,.125,.222),b7),...[[-.05,.36,.5],[-.075,.33,-.6],[-.06,.3,.4]].map(([e,t,n])=>G(new ml(.01,.05,.02).rotateZ(n).translate(e,t,.2),b7)),...n?[]:e9(),...Array.from({length:6},(e,t)=>{let n=(t-2.5)*.036,r=.2-Math.abs(t-2.5)*.012,i=t===0||t===5;return Sx(Y(n,.025,r),Y(n*1.02,i?-.055:-.03,r+.008),.021,`#f6ecd0`,4)})],[{p:Y(0,.22,-.01),r:.235},{p:Y(0,.08,.11),r:.13}],2.2),this.part(`jaw`,this.head,Y(0,.045,.02),()=>[G(new uf(.125,.034,8,16,Math.PI).rotateX(Math.PI/2).scale(1,1,1.28).translate(0,-.085,.02),v7),...[-1,1].map(e=>G(q(Y(e*.125,-.085,.02),Y(e*.14,.03,-.02),.03,.026,6),v7)),...Array.from({length:5},(e,t)=>{let n=(t-2)*.037,r=.168-Math.abs(t-2)*.013;return Sx(Y(n,-.07,r),Y(n,-.005,r+.004),.021,`#f6ecd0`,4)})],[{p:Y(-.1,-.08,.06),r:.04},{p:Y(.1,-.08,.06),r:.04},{p:Y(0,-.08,.17),r:.04}],.4),n&&this.part(`helmet`,this.head,Y(0,.3,-.01),()=>[G(new lf(.262,24,10,0,n9,0,1.5).scale(1,.88,1.04),x7,.7),...Array.from({length:9},(e,t)=>G(new uf(.264,.009,4,12,1.35).rotateZ(.1).rotateY(t/9*n9).scale(1,.88,1.04),b7)),G(X(.035,0,.235,0,1,.7,1),S7),G(new _l(.265,.28,.045,24,1,!0).scale(1,1,1.04),S7,.8),G(new _l(.264,.36,.035,16,1,!0,-1,2).translate(0,-.012,.01),x7),...xx({r:.27,flare:.032,y:-.01,h:.07,rows:3,from:1.15,len:n9-2.3,color:i,lace:a,gap:.1}),...[[.05,.03,.17,.13],[.17,.13,.25,.27],[.25,.27,.27,.44]].map(([e,t,n,r],i)=>i===2?Sx(Y(e,t,.27),Y(n,r,.22),.026,S7,6):G(q(Y(e,t,.27),Y(n,r,.27),.034-i*.004,.03-i*.004,6),S7)),G(q(Y(-.05,.03,.27),Y(-.15,.115,.27),.034,.028,6),S7),Sx(Y(-.14,.105,.27),Y(-.2,.13,.27),.028,S7,4),G(new _l(.062,.062,.02,12).rotateX(Math.PI/2).translate(0,.045,.275),S7)],[{p:Y(0,.08,0),r:.2},{p:Y(.26,-.1,-.12),r:.05},{p:Y(-.26,-.1,-.12),r:.05},{p:Y(0,-.1,-.29),r:.05},{p:Y(.24,.26,.26),r:.03}],1);for(let[e,t]of[[`R`,-1],[`L`,1]]){let r=this.part(`arm${e}`,u,Y(t*.27,.5,0),()=>[...s(.29,.045),...n?[...xx({r:.1,flare:.012,y:.06,h:.075,rows:t>0?4:2,from:t*Math.PI/2-1.15,len:2.3,color:i,lace:a,gap:.06}),G(X(.1,t*.01,.05,0,1,.45,1.05),i)]:[G(X(.07,0,.01,0),v7)]],c(.29,.045),.7),o=this.part(`fore${e}`,r,Y(0,-.33,0),()=>[...s(.27,.038),...n?t>0?[G(new _l(.056,.05,.17,10).translate(0,-.15,0),x7),...[-.08,-.22].map(e=>G(new _l(.06,.06,.02,10).translate(0,e,0),a))]:[]:[G(q(Y(t*.035,0,-.01),Y(t*.03,-.27,-.01),.018,.018,6),y7)]],c(.27,.038),.5);this.part(`hand${e}`,o,Y(0,-.31,0),()=>n?[G(X(.052,0,-.03,0,1,.9,.7),v7),...[-1,0,1].map(e=>Sx(Y(e*.03,-.05,0),Y(e*.042,-.16,.035),.017,v7))]:[G(X(.07,0,-.035,0,1.05,.9,.6),v7),...[-1.5,-.5,.5,1.5].flatMap(e=>[G(q(Y(e*.034,-.07,0),Y(e*.052,-.17,.03),.021,.019,6),v7),G(X(.024,e*.052,-.17,.03),v7),Sx(Y(e*.052,-.17,.03),Y(e*.056,-.3,.09),.02,y7)]),G(q(Y(-t*.05,-.02,.02),Y(-t*.1,-.07,.07),.02,.018,6),v7),Sx(Y(-t*.1,-.07,.07),Y(-t*.09,-.16,.12),.018,y7)],[{p:Y(0,-.04,0),r:.05},{p:Y(0,-.11,.02),r:.03}],.3);let d=this.part(`thigh${e}`,l,Y(t*.12,-.07,0),()=>s(.31,.05),c(.31,.05),.9),f=this.part(`shin${e}`,d,Y(0,-.35,0),()=>[...s(.29,.043),...n?xx({r:.058,flare:0,y:-.03,h:.21,rows:1,from:-1.2,len:2.4,color:i,lace:a,gap:.05}):[G(X(.052,0,0,.045,1,1.1,.6),y7)]],c(.29,.043),.7);this.part(`foot${e}`,f,Y(0,-.33,0),()=>[G(X(.055,0,-.01,-.01),v7),...[-1,0,1].map(e=>G(X(.032,e*.036,-.035,.08,.8,.6,2.6),v7))],[{p:Y(0,-.01,0),r:.05},{p:Y(0,-.03,.12),r:.04}],.4)}n&&this.part(`sword`,this.nodes.handR,Y(0,-.07,0),()=>[G(q(Y(0,0,-.2),Y(0,0,.1),.026,.026,8),b7),...[-.15,-.09,-.03,.03].map(e=>G(new uf(.027,.008,4,8).translate(0,0,e),a)),G(new _l(.075,.075,.022,14).rotateX(Math.PI/2).translate(0,0,.12),S7),...[[.13,.4,0,.004],[.4,.68,.004,.022],[.68,.9,.022,.052]].map(([e,t,n,r])=>G(q(Y(0,n,e),Y(0,r,t+.01),.05,.048,4).scale(.32,1,1),C7)),Sx(Y(0,.052,.89),Y(0,.1,1.08),.046,C7,4).scale(.32,1,1),...[.36,.6].map(e=>G(K(.034,.03,.035,0,-.035,e),b7))],[-.12,.1,.35,.6,.85,1.03].map(e=>({p:Y(0,e>.8?.05:0,e),r:.035})),1.2),this.arm(),this.assemble(`${n?`tough`:`plain`} ${r}`)}arm(){this.tough?this.hold(this.nodes.sword,.35,1.08):(this.nodes.foreR.add(this.base,this.tip),this.base.position.set(0,-.12,0),this.tip.position.set(0,-.58,.05))}hold(e,t,n){e.add(this.base,this.tip);let r=e===this.head;this.base.position.set(0,r?t:0,r?0:t),this.tip.position.set(0,r?n:.07,r?0:n)}reset(){super.reset(),this.pose.reset(),this.dizzy=0}began(e,t){let n=this.attack.name;e===`strike`&&n===`skull`&&this.hurl(this.head,this.attack.hits[0],1.25,{arc:.5,spin:[1/this.attack.hits[0],0,0],hops:!0},()=>{this.dizzy=.9}),e===`recover`&&t===`strike`&&n===`whirl`&&(this.dizzy=1.1),this.toss?this.hold(this.head,.05,.42):this.arm()}animate(e,t,n){let[r,i]={windup:[13,.6],strike:[38,.75],recover:[15,.5],stagger:[18,.35],laugh:[16,.5],rise:[12,.6],approach:[13,.65],hidden:[12,1],fallen:[12,1]}[this.state],a=this.pose.chase(this.goal(t,n),r,i,e),o=this.nodes,s=this.t,c=Math.min(1,s/n),l=this.attack.name,u=Math.sin(this.flinch*Math.PI)*.5,d=this.state===`windup`?c:this.state===`laugh`?.7:0,f=Math.sin(this.clock*55)*.022*d,p=(e,t,n)=>(.35*Math.cos(e)+.33*Math.cos(e+t))*Math.cos(n);o.pelvis.position.y=.12+Math.max(p(a.rL,a.rK,a.rS),p(a.lL,a.lK,a.lS)),this.rig.position.y=Math.max(0,a.hop),this.rig.rotation.y=this.state===`strike`&&l===`whirl`?(1-(1-Math.min(1,s/.62))**1.7)*n9*2:0,o.pelvis.rotation.set(0,a.twist*.25,a.roll*.4),o.spine.rotation.set(a.lean-u,a.twist*.75+f,a.roll*.6+f,`YXZ`),[0,1,2].forEach(e=>{o[`rib${e}`].rotation.set(0,Math.sin(this.clock*40+e*2)*.09*d,Math.sin(this.flinch*9+e*2)*.35*this.flinch)}),o.plate&&(o.plate.rotation.z=Math.sin(this.walk*2)*.02-u*.25),this.head.position.copy(t9),o.jaw.position.set(0,.045,.02),this.dizzy=Math.max(0,this.dizzy-e);let m=this.state===`approach`?gx(.86,.98,this.clock%this.tic/this.tic):0;if(this.head.rotation.set(a.headX-u*.6,a.headY-a.twist*.6+(this.dizzy/1.1)**2*Math.PI*4,a.headZ+m*.65+Math.sin(this.clock*1.7)*.07+Math.sin(this.dizzy*14)*this.dizzy*.25,`YXZ`),o.jaw.rotation.x=a.jaw+m*.4+u*.6+(this.toss?.35+Math.sin(this.clock*26)*.3:0),o.helmet&&(o.helmet.rotation.set(-u*.5,0,this.tilt),o.helmet.position.set(0,.3+u*.12,-.01)),this.state===`stagger`)this.head.position.y+=gx(.02,.62,s)*.42,this.head.rotation.x-=W(.02,.6,s)*n9;else if(this.state===`laugh`){let e=W(.95,1.2,s)**2*(1-W(1.95,2.15,s));o.jaw.position.y-=e*1.22-gx(1.2,1.4,s)*.12,o.jaw.position.z+=e*.32,o.jaw.rotation.x*=1-e}let h=this.state===`windup`&&l===`windmill`?W(0,.2,c)*c**.8*c*4*n9:0;if(o.armR.rotation.set(a.rX+h,0,a.rZ,`ZXY`),o.foreR.rotation.x=a.rE,o.handR.rotation.x=this.tough?a.wX:.1+Math.sin(this.clock*5)*.12,o.armL.rotation.set(a.lX,0,a.lZ,`ZXY`),o.foreL.rotation.x=a.lE,o.thighR.rotation.set(a.rL,0,a.rS,`ZXY`),o.shinR.rotation.x=a.rK,o.footR.rotation.x=-a.rL-a.rK,o.thighL.rotation.set(a.lL,0,a.lS,`ZXY`),o.shinL.rotation.x=a.lK,o.footL.rotation.x=-a.lL-a.lK,this.state===`windup`&&l===`skull`){let e=W(.24,.42,c);if(e>0){this.root.updateWorldMatrix(!0,!0);let t=o.handL.localToWorld(Y(0,-.1,0)),n=this.head.getWorldPosition(Y(0,0,0));this.place(this.head,n.lerp(t,e)),this.head.rotation.y+=Math.sin(this.clock*9)*.25*e}}}goal(e,t){let n={...T7},r=this.t,i=this.clock,a=this.walk,o=Math.sin(a),s=Math.min(1,e/1.2),c=Math.max(-1,Math.min(1,this.sidle/1.1)),l=Math.max(s,Math.abs(c));Object.assign(n,{hop:Math.abs(Math.cos(a))*.035*l,lean:.24,roll:o*.07*l-c*.12,twist:o*.18*s-.15,headX:-.18,headY:Math.sin(i*.9)*.12+c*.3,headZ:-o*.12*l,jaw:.14+Math.max(0,Math.sin(i*2))*.18,rX:-.35+o*.15,rZ:-.55,rE:-.45,wX:.75+o*.12,lX:-1.15-o*.22,lZ:.42,lE:-.4+Math.cos(a*2)*.12,rL:o*.5*s,rK:.2+Math.max(0,Math.cos(a))*.8*l,lL:-o*.4*s,lK:.25+Math.max(0,-Math.cos(a))*.5*l,rS:-.1+o*.3*c,lS:.1-o*.3*c}),this.tough||Object.assign(n,{rX:-1.3+o*.22,rZ:-.3,rE:-.55-Math.cos(a*2)*.12,lX:-.95-o*.22,lean:.34,headX:-.28});let u=this.attack.name,d=Math.min(1,r/t);switch(this.state){case`rise`:{let e=1-W(.9,1.6,r),t=gx(1.35,1.9,r)*Math.sin(r*34);Object.assign(n,{rX:U(n.rX,-2.9,e),rZ:U(n.rZ,0,e),lX:U(n.lX,-2.9,e),rE:-.2+Math.sin(r*9)*.25*e,lE:-.2-Math.sin(r*9)*.25*e,wX:U(n.wX,1.2,e),lean:U(n.lean,.3,e),headX:-.5*e,headY:t*.5,twist:t*.15,jaw:.5*e+.1});break}case`windup`:if(u===`chop`)Object.assign(n,{rX:-2.85-d*.15,rZ:.22,rE:-.35,wX:1.45,lX:-2.75,lZ:.35,lE:-.55,lean:-.2-d*.16,twist:0,roll:0,jaw:.6,headX:.15,headY:0,headZ:0,rL:.12,rK:.05,lL:-1.2-d*.35,lK:1.5+d*.1,hop:0});else if(u===`windmill`)Object.assign(n,{rX:-3.3,rZ:-.38,rE:-.12,lX:-1.6,lZ:.05,lE:-.05,lean:-.24-d*.1,twist:-.35,roll:Math.sin(r*21)*.05*d,jaw:.35+d*.35,headX:.12,headY:0,headZ:.2,rL:.45,rK:.15,lL:-.6,lK:.55,hop:Math.abs(Math.sin(r*14))*.04*d});else if(u===`whirl`){let e=Math.floor(d*5)/5;Object.assign(n,{rX:0,rZ:-1.5,rE:0,wX:1.57,lX:-1.35,lZ:-.25,lE:-.9,twist:-.1-e*.5,lean:.24,roll:.05,jaw:.25,headX:-.3,headY:.2+e*.4,headZ:0,rL:-.75,rK:1.45,rS:-.42,lL:-.75,lK:1.45,lS:.42,hop:0})}else d<.24?Object.assign(n,{lX:-2.3,lZ:.5,lE:-1.2,rX:-.3,headX:.2,headY:0,headZ:Math.sin(r*30)*.15,jaw:.3}):d<.55?Object.assign(n,{lX:-2.9,lZ:.05,lE:-.15,rX:-.7,rZ:-.5,lean:.02,jaw:.5,hop:0}):Object.assign(n,{lX:-3.25,lZ:.35,lE:-.45,rX:-1.5,rZ:-.15,rE:-.1,wX:1.3,lean:-.3,twist:.5,jaw:.5,lL:.15,lK:.05,rL:-1.35,rK:1.3,hop:0});break;case`strike`:u===`chop`?Object.assign(n,{rX:-.75,rZ:.3,rE:-.05,wX:1.05,lX:-.75,lZ:-.42,lE:-.1,lean:.62,roll:0,headX:-.45,jaw:.3,rL:.75,rK:.3,lL:-.85,lK:.8,hop:r<.1?.22:0}):u===`windmill`?Object.assign(n,{rX:-.95,rZ:.3,rE:-.05,lX:.5,lZ:.5,lE:-.4,lean:.68,twist:.45,roll:0,headX:-.5,headY:0,headZ:0,jaw:.75,rL:.7,rK:.35,lL:-.85,lK:.8,hop:r<.1?.16:0}):u===`whirl`?Object.assign(n,{rX:0,rZ:-1.5,rE:0,wX:1.57,lX:0,lZ:1.4,lE:0,twist:.2,lean:.05,roll:0,headX:0,headY:0,headZ:0,jaw:.75,rL:-.1,rK:.2,rS:-.12,lL:-.7,lK:1.3,lS:.12,hop:gx(0,.6,r)*.16}):Object.assign(n,{lX:-.7,lZ:-.35,lE:0,rX:.7,rZ:-.5,rE:-.4,wX:.4,lean:.55,twist:-.55,lL:.7,lK:.35,rL:-.8,rK:.7,hop:0});break;case`recover`:if(u===`chop`&&r<1){let e=gx(.3,.48,r)+gx(.55,.75,r)*1.3,t=W(.82,.88,r);Object.assign(n,{rX:U(-.75,-2.2,t),rZ:.3,rE:-.05-e*.35,wX:1.05,lX:U(-.75,-1.9,t),lZ:U(-.42,.9,t),lE:-.1-e*.35,lean:U(.62-e*.28,-.3,t),headX:-.2,headZ:e*.3,jaw:.08+e*.4,rL:.75-t*.5,rK:.3,lL:-.85+t*.4,lK:.8+e*.3-t*.4,hop:0})}else if(u===`windmill`&&r<1.3){let e=1-r/1.4;Object.assign(n,{rX:-.75+Math.sin(r*8)*.9*e,rZ:-.05,rE:-.1-Math.cos(r*8)*.3*e,lX:-.6,lZ:.15,lE:-.2,lean:.78+Math.sin(r*5)*.06,twist:.2,roll:Math.sin(r*8)*.1*e,headX:.1,headZ:.25,jaw:.5,rL:.55,rK:.35,lL:-.65,lK:.75,hop:0})}else if(u===`whirl`&&r<1.25){let e=1-r/1.35;Object.assign(n,{rX:-.2,rZ:-.7*e-.15,rE:-.2,wX:.9,lX:-.2,lZ:.9*e+.15,lE:-.2,lean:.1+Math.cos(r*8)*.3*e,roll:Math.sin(r*8)*.42*e,jaw:.45,rL:Math.sin(r*8)*.4*e,rS:-.25,lL:-Math.sin(r*8)*.4*e,lS:.25,rK:.3,lK:.3})}else u===`skull`&&this.toss&&Object.assign(n,{lX:-1.7+Math.sin(r*11)*.35,lZ:-.1+Math.sin(r*5)*.4,lE:-.7,rX:-.9,rZ:-.4,rE:-.5,twist:Math.sin(r*5)*.45,lean:.2,rL:Math.sin(r*9)*.2,lL:-Math.sin(r*9)*.2,rK:.3,lK:.3});break;case`stagger`:{let e=Math.max(0,1-r/1.3);Object.assign(n,{rX:.4+Math.sin(r*13)*.7*e,rZ:-1.1,rE:-.3,wX:.6,lX:.4-Math.sin(r*13)*.7*e,lZ:1.1,lE:-.3,lean:-.34*e+Math.sin(r*9)*.1*e,roll:Math.sin(r*7)*.2*e,headY:Math.sin(r*7)*.5*e,headX:-.1,jaw:.6,rL:.35,rK:.25,rS:-.12,lL:-.3,lK:.5,lS:.12,hop:0});break}case`laugh`:{let e=W(1.1,1.2,r)*(1-W(1.95,2.1,r));Object.assign(n,{lean:U(-.2,.4,e),headX:U(-.35,.4,e),headY:0,jaw:.3+Math.sin(r*24)*.25,rX:-.3,lX:U(-.5,-.9,e),lZ:U(-.45,.3,e),lE:U(-1.5,-.2,e),hop:Math.abs(Math.sin(r*12))*.05*(1-e),twist:0})}}return n}},i9=.86,a9=`#efe2bd`,o9=`#f4f1ea`,s9=[[`#4b3862`,`#2b2139`,`#e0922f`,`#e3d6b2`],[`#37464f`,`#1f2a33`,`#d8c24a`,`#d9d6c4`],[`#5a4034`,`#33231f`,`#dba650`,`#e8d9b8`]],c9=[.55,1.15,1.85,2.5],l9=.56,u9=1.04,d9={y:0,hop:0,pitch:0,yaw:0,roll:0,tail:.3,tailSide:0,splay:0,fang:0,raiseR:0,raiseL:0,jabR:0,jabL:0,weave:0,reach:0},f9=l4({vertexColors:!0,rim:.25,side:2,key:`char2`}),p9=Y(0,.62,.98),m9=class extends r5{kind=`spider`;tough=!!this.look.tough;attacks=this.tough?[{name:`jabs`,near:0,far:2.9,windup:.9,strike:.75,hits:[.14,.48],live:[[0,.2],[.4,.56]],recover:1.1,dash:.8},{name:`pounce`,near:2.2,far:5,windup:1.2,strike:.7,hits:[.46],live:[[.25,.56]],recover:1.5,dash:3.4,leap:!0},{name:`web`,near:2.8,far:6,windup:1.05,strike:.6,hits:[.42],live:[],recover:1.4,thrown:!0,dash:0}]:[{name:`jabs`,near:0,far:2.9,windup:1,strike:.75,hits:[.14,.48],live:[[0,.2],[.4,.56]],recover:1.6,dash:.9},{name:`pounce`,near:2.2,far:5,windup:1.3,strike:.7,hits:[.46],live:[[.25,.56]],recover:2,dash:3.4,leap:!0}];chestY=.75*this.size;entrance=1.7;girth=.55;thread;silk;splat;splatT=-1;pose=new _x(d9);tic;constructor(e,t){super(e,t?.tough?t:{...t,size:(t?.size??1)*i9});let n=this.tough,r=Math.floor(this.rng()*s9.length),[i,a,o,s]=s9[r];this.tic=H(this.rng,2.5,4.5);let c=this.part(`body`,this.rig,Y(0,.62,0),()=>[G(X(.27,0,0,0,1,.8,1.08),a,.8),G(X(.205,0,.03,.25,1.12,.92,.9),i,.75),...[-1,1].flatMap(e=>[G(X(.083,0,0,0,1.2,.95,.7).rotateZ(e*.35).translate(e*.092,.07,.378),s),G(X(.071,0,0,0,1.2,.92,.75).rotateZ(e*.35).translate(e*.093,.068,.394),mx),...[[.034,.2,.075,.32],[.03,.055,.185,.375],[.024,.135,.195,.33]].flatMap(([t,n,r,i])=>[G(X(t*1.3,e*n,r,i-.012),o),G(X(t,e*n,r,i+.008),mx)]),G(q(Y(e*.025,.085,.45),Y(e*.2,.165,.34),.026,.036,6),a),...n?[Sx(Y(e*.17,.15,.36),Y(e*.31,.29,.3),.036,s),Sx(Y(e*.1,.19,.3),Y(e*.15,.36,.22),.032,s)]:[],G(q(Y(e*.13,-.08,.36),Y(e*.19,-.12,.52),.035,.028,6),i),Sx(Y(e*.19,-.12,.51),Y(e*.11,-.25,.6),.028,a),...n?[Sx(Y(e*.2,.1,.02),Y(e*.36,.27,-.04),.04,s)]:[G(X(.07,e*.13,.12,.02,1,.6,1.5),i)]]),...(n?[.1,-.05,-.19]:[]).map((e,t)=>Sx(Y(0,.17,e),Y(0,.37-t*.02,e-.08),.04,s))],[{p:Y(0,0,0),r:.23},{p:Y(0,.02,.24),r:.18}],2.4),l=(e,t,n=1)=>{let r=Math.PI*e;return Y(Math.sin(r)*Math.sin(t)*.42*n,.12+Math.sin(r)*Math.cos(t)*.385*n,-.34+Math.cos(r)*.47*n)},u=(e,t,n,r)=>Array.from({length:5},(i,a)=>G(q(l(U(e[0],t[0],a/5),U(e[1],t[1],a/5),.985),l(U(e[0],t[0],(a+1.1)/5),U(e[1],t[1],(a+1.1)/5),.985),n*(1-a/5)+.003,n*(1-(a+1)/5)+.002,5),r));this.part(`abdomen`,c,Y(0,.05,-.24),()=>n?[G(X(.42,0,.12,-.34,1,.92,1.12),a,.7),...[-1,1].flatMap(e=>[...u([.66,e*.8],[.49,e*.17],.1,s),...u([.77,e*.85],[.57,e*.08],.05,o),...u([.53,e*.5],[.4,e*1.05],.04,o),...[.12,.36,.6].flatMap((t,n)=>[...u([.4+n*.012,e*t],[.28+n*.02,e*(t-.05)],.05,s),...u([.17+n*.03,e*(t+.13)],[.28+n*.015,e*(t+.12)],.045,s)])]),...[-1,1].flatMap(e=>[.35,.52,.69,.84].flatMap((t,n)=>[Sx(l(t,e*1.25,.93),l(t+.07,e*1.12,1.45-n*.05),.05,s),Sx(l(t+.05,e*1.95,.93),l(t+.1,e*1.95,1.25),.04,a)])),...[.76,.9].map(e=>Sx(l(e,0,.93),l(e+.06,0,1.42),.045,s)),Sx(Y(0,.1,-.74),Y(0,.16,-1.08),.075,s,6)]:[G(X(.42,0,.12,-.34,1,.92,1.12),a,.7),...[.3,.45,.6,.75].flatMap((e,t)=>[-1,1].flatMap(n=>[...u([e,n*.06],[e+.07,n*(1.35-t*.1)],.062-t*.006,o),...u([e+.05,n*.05],[e+.1,n*.5],.024,s)])),...u([.2,0],[.88,0],.045,s),...[.4,.58,.75].map(e=>Sx(l(e,0,.95),l(e+.04,0,1.24),.045,s)),Sx(Y(0,.1,-.76),Y(0,.12,-.92),.06,a,6)],[{p:Y(0,.12,-.22),r:.33},{p:Y(0,.12,-.46),r:.32}],2);for(let e of[-1,1])this.part(`fang${e}`,c,Y(e*.085,-.07,.38),()=>[G(X(.062,0,-.01,.01,1,1.25,1),a),...n?[G(q(Y(0,-.05,.03),Y(e*.015,-.17,.065),.044,.032,7),a9),Sx(Y(e*.015,-.16,.063),Y(-e*.025,-.31,.02),.033,a9,7)]:[Sx(Y(0,-.05,.03),Y(-e*.012,-.22,.05),.042,a9,7)]],[{p:Y(0,-.06,0),r:.045}],.2);for(let e of[-1,1])c9.forEach((t,r)=>{let l=this.part(`up${e}${r}`,c,Y(e*Math.sin(t)*.2,-.02,Math.cos(t)*.2),()=>[G(q(Y(0,0,0),Y(l9,0,0),.068,.046,5),i),G(q(Y(l9*.4,0,0),Y(l9*.55,0,0),.066,.063,5),o),G(X(.06,l9,0,0),a),...n?[Sx(Y(.54,.02,0),Y(.5900000000000001,.25,0),.042,s),Sx(Y(l9*.55,.03,0),Y(l9*.68,.16,0),.028,a)]:r%3?[]:[Sx(Y(.55,.03,0),Y(.5800000000000001,.15,0),.036,s)]],[.1,.55,1].map(e=>({p:Y(l9*e,0,0),r:.05})),.35);this.part(`low${e}${r}`,l,Y(l9,0,0),()=>[G(q(Y(0,0,0),Y(u9*.55,0,0),.055,.036,5),a),G(q(Y(u9*.28,0,0),Y(u9*.37,0,0),.053,.05,5),o),G(q(Y(u9*.55,0,0),Y(u9*.8,0,0),.036,.027,5),a),Sx(Y(u9*.78,0,0),Y(u9,0,0),.034,s),...(n?[.2,.42,.62]:[]).map((e,t)=>Sx(Y(u9*e,.02,0),Y(u9*e+.075,.13-t*.02,0),.026,s,4))],[.1,.4,.7,.97].map(e=>({p:Y(u9*e,0,0),r:.034})),.3)});this.thread=new ic(yx(`spider/thread`,()=>new _l(.012,.012,14,5).translate(0,7.6,-.5)),new ps({color:`#ffffff`,transparent:!0})),this.thread.scale.y=1/this.size,this.rig.add(this.thread),this.silk=new ic(yx(`spider/silk`,()=>bx([G(X(.19,0,0,0),`#cfc9d6`),...Array.from({length:9},(e,t)=>G(new uf(.192,.014,5,22).rotateX(t*1.1).rotateY(t*1.9).rotateZ(t*.7),o9)),...Array.from({length:7},(e,t)=>Sx(Y(0,.17,0),Y(.03,.31,0),.02,o9,4).rotateX(t*2.2).rotateZ(t*1.3))])),f9);let d=[.75,.55,.7,.5,.78,.6,.66,.52,.72,.58],f=(e,t)=>{let n=e/d.length*Math.PI*2;return Y(Math.cos(n)*d[e%d.length]*t,.03,Math.sin(n)*d[e%d.length]*t)};this.splat=new ic(yx(`spider/splat`,()=>bx([G(X(.16,0,.02,0,1,.3,1),o9),...d.flatMap((e,t)=>[Sx(Y(0,.03,0),f(t,1),.035,o9,4),...[.42,.72].map(e=>G(q(f(t,e),f(t+1,e),.012,.012,4),o9))])])),f9),this.silk.castShadow=!0,this.silk.visible=this.splat.visible=!1,this.rig.add(this.silk),this.root.add(this.splat),this.hold(-1),this.assemble(`${n?`tough`:`plain`} ${r}`)}hold(e){this.nodes[`low${e}0`].add(this.base,this.tip),this.base.position.set(u9*.4,0,0),this.tip.position.set(u9,0,0)}rising(){let e=Math.min(1,this.t/1.25);return 8*(1-e*e*(3-2*e))+(this.t>1.25?Math.sin((this.t-1.25)*12)*.07*Math.max(0,1.7-this.t):0)}collapse(...e){super.collapse(...e),this.thread.visible=this.silk.visible=this.splat.visible=!1;let[t]=e,n=Y(t.z,0,-t.x).normalize().multiplyScalar(4),r=this.parts[0].body.pos.clone(),i=Y(t.x*.5,3.7,t.z*.5);for(let e of this.parts){let t=e.body;t.spin.copy(n),t.vel.copy(i).add(n.clone().cross(t.pos.clone().sub(r)))}let a=(e,t)=>{let n=this.parts.find(t=>t.name===e).body;this.tumble.joints.find(e=>e.b===n).bend={to:new wn().setFromEuler(t),pull:0}};a(`abdomen`,new ri(-.15,0,0));for(let e of[-1,1])c9.forEach((t,n)=>{let r=Math.sin(n*2.4+e)*.12;a(`up${e}${n}`,new ri(0,Math.atan2(-Math.cos(t),e*Math.sin(t)),.62+r,`YXZ`)),a(`low${e}${n}`,new ri(0,0,-2.5+r))})}fallen(e){let t=W(.15,.9,this.t);for(let e of this.tumble.joints)e.bend&&(e.bend.pull=t);if(this.t<1.8){let t=Y(0,-1,0).applyQuaternion(this.parts[0].body.rot),n=t.clone().cross(Y(0,1,0)),r=t.angleTo(Y(0,1,0));n.lengthSq()<1e-4&&n.set(1,0,0);let i=n.normalize().multiplyScalar(Math.min(6,r*5)),a=1-Math.exp(-e*14*W(.1,.4,this.t)),o=Y(0,0,0),s=this.parts.map(e=>e.body);for(let e of s)o.addScaledVector(e.pos,1/s.length);for(let e of s){let t=i.clone().sub(e.spin).multiplyScalar(a*(e===s[0]||e===s[1]?1:.5));e.spin.add(t),e.vel.add(t.cross(e.pos.clone().sub(o)))}}super.fallen(e)}hurts(){return this.attack.name===`pounce`?{a:this.nodes.body.getWorldPosition(new L),b:this.nodes.body.localToWorld(Y(0,0,.8)),r:.34}:super.hurts()}reset(){super.reset(),this.pose.reset(),this.splatT=-1,this.thread.visible=this.silk.visible=this.splat.visible=!1}began(e){this.hold(-1),e===`strike`&&this.attack.name===`web`?this.hurl(this.silk,this.attack.hits[0],.02,{arc:.45,spin:[2,.7,0]},()=>{this.silk.visible=!1,this.splatT=0}):this.toss||(this.silk.visible=!1)}animate(e,t,n){let r={...d9},i=this.t,a=this.clock,o=this.attack.name,s=Math.min(1,i/n),c=this.attack.hits,l=this.nodes,u=gx(.84,.98,a%this.tic/this.tic),d=0,f=12,p=.55;switch(r.y=-.04,r.tail=.42+Math.sin(a*2.2)*.07,r.fang=Math.sin(a*5)*.1,r.roll=-this.sidle*.08,this.state){case`rise`:r.splay=1-W(1.1,1.3,i),r.tail=.1,i>=1.25&&i-e<1.25&&this.jelly.kick(`s`,-7);break;case`approach`:r.yaw=Math.sin(this.walk*.7)*.08,r.raiseR=u*.5,r.raiseL=u*.35;break;case`windup`:o===`jabs`?Object.assign(r,{y:.2,pitch:-.72,raiseR:1,raiseL:1,fang:.75,tail:.1}):o===`pounce`?Object.assign(r,{y:-.36-s*.05,pitch:.12,tail:.95,tailSide:Math.sin(i*17)*.28*Math.min(1,i*2),splay:0,fang:.5,yaw:Math.sin(i*17)*.05}):Object.assign(r,{y:.16,pitch:-.18,tail:.95,weave:1,raiseR:1,raiseL:1,fang:.5}),d=s*.05;break;case`strike`:if(f=34,p=.7,o===`jabs`){let e=i>c[0]+.12,t=i>c[1]-.09;Object.assign(r,e?{y:.05,pitch:t?.12:-.3,yaw:t?-.4:.35,jabL:+!!t,raiseL:1,raiseR:.7,roll:t?.12:0,fang:-.3}:{y:.05,pitch:.1,yaw:.4,jabR:1,raiseR:1,raiseL:1,roll:-.12,fang:-.3}),e&&this.hold(1)}else if(o===`pounce`){let t=i/c[0];Object.assign(r,t<1?{hop:Math.sin(Math.min(1,t)*Math.PI)*1.15,pitch:U(-.6,.45,t),raiseR:1,raiseL:1,reach:1,jabR:W(.5,1,t),jabL:W(.5,1,t),splay:.25,tail:.1,fang:.9}:{y:-.3,pitch:.1,splay:.3,jabR:.9,jabL:.9,raiseR:.6,raiseL:.6,fang:-.4}),t>=1&&i-e<c[0]&&this.jelly.kick(`s`,-8)}else Object.assign(r,{y:0,pitch:.3,tail:.5,jabR:.8,jabL:.8,raiseR:1,raiseL:1,fang:.9});break;case`recover`:o===`pounce`&&i<1?Object.assign(r,{y:-.33,splay:.55,pitch:.12,yaw:Math.sin(i*13)*.22*(1-i),tail:.15}):o===`jabs`&&i<.7?Object.assign(r,{y:-.24,pitch:.2,tail:.6,splay:.15}):o===`web`&&i<.8&&Object.assign(r,{y:-.12,pitch:.05,fang:Math.sin(i*22)*.4});break;case`stagger`:p=.35,Object.assign(r,{y:-.2,pitch:-.45*gx(0,.5,i)+Math.sin(i*8)*.1,roll:Math.sin(i*7)*.35*Math.max(0,1-i),yaw:Math.sin(i*5)*.3,splay:.45,raiseR:gx(0,.6,i),raiseL:gx(.05,.7,i),tail:0});break;case`laugh`:Object.assign(r,{y:Math.abs(Math.sin(i*9))*.1,fang:Math.sin(i*24)*.5,tail:.9,tailSide:Math.sin(i*9)*.25,raiseR:.6+Math.sin(i*12)*.3,raiseL:.6-Math.sin(i*12)*.3})}let m=this.pose.chase(r,f,p,e),h=Math.sin(this.flinch*Math.PI)*.35,g=Math.max(-.42,m.y)+Math.sin(a*3)*.015,_=this.state===`strike`&&o===`pounce`?r.hop:Math.max(0,m.hop)*+(this.state===`strike`);this.rig.position.y=_,l.body.position.y=.62+g,l.body.rotation.set(m.pitch-h,m.yaw,m.roll+Math.sin(a*50)*d+u*Math.sin(a*60)*.05,`YXZ`),l.abdomen.rotation.set(m.tail-m.pitch*.6,m.tailSide,0,`YXZ`),l[`fang-1`].rotation.set(-m.fang*.5,0,-.12-m.fang*.35),l.fang1.rotation.set(-m.fang*.5,0,.12+m.fang*.35),this.thread.visible=this.state===`rise`||this.state===`approach`&&i<.4,this.thread.material.opacity=this.state===`approach`?1-i/.4:1;let v=Math.min(1,Math.hypot(t,this.sidle)/1.2),y=Math.min(1,t/1.2),b=Math.max(-1,Math.min(1,this.sidle/1.2));for(let e of[-1,1])c9.forEach((t,n)=>{let r=this.walk*1.5+(n+ +(e>0))%2*Math.PI,i=Math.max(0,Math.sin(r))*.32*v,o=Math.cos(r)*.24*y,s=n===0,c=s?e<0?m.raiseR:m.raiseL:n===1?m.reach*.7:0,u=s?e<0?m.jabR:m.jabL:0,d=s?m.weave*Math.sin(a*15+e*1.6):0,f=U(t+o-m.yaw*e*-1*.8,s?.12:.6,s?u*.9+m.weave*.5:m.reach*.5)+d*.22,p=Math.atan2(-Math.cos(f),e*Math.sin(f)),h=Math.cos(t)*m.pitch*.9-e*Math.sin(t)*m.roll*.8,_=.72+i+h+m.splay*.3+Math.cos(r)*.16*b*e,x=Math.sin(_-h)*l9+.6+g,S=Math.asin(Math.max(-1,Math.min(1,x/u9))),C=U(_,1.2+Math.sin(a*9+e)*.14-m.weave*.12,c),w=U(-(_-h)-S+i*.8,-.95-m.weave*.5+d*.25,c);C=U(C,.42,u),w=U(w,-.5,u),l[`up${e}${n}`].rotation.set(0,p,C,`YXZ`),l[`low${e}${n}`].rotation.z=w+m.splay*.55});if(this.state===`windup`&&o===`web`){let e=W(.12,.95,s)*1.1;this.silk.visible=e>.02,this.silk.position.copy(p9),this.silk.position.y+=Math.sin(a*15)*.02,this.silk.rotation.set(a*7,a*5,0),this.silk.scale.setScalar(Math.max(.01,e))}if(this.splatT>=0){this.splatT+=e;let t=W(0,.1,this.splatT)*(1+gx(.05,.25,this.splatT)*.25)*(1-W(.75,1.15,this.splatT));this.splat.visible=t>.01,this.splat.scale.setScalar(Math.max(.01,t*1.15)),this.place(this.splat,this.aim),this.splatT>1.2&&(this.splatT=-1,this.splat.visible=!1)}}},h9=`#9db085`,g9=`#6f8263`,_9=`#5c5a63`,v9=`#25202b`,y9=`#ddd3ad`,b9=`#3c3a35`,x9=`#8a6a44`,S9=`#2b2530`,C9=[[`#37333f`,`#8d6f8f`,`#6f6a62`,`#454a5e`],[`#4a3a30`,`#b0905a`,`#75705a`,`#4a4338`],[`#2f3f42`,`#9aa58a`,`#6b6470`,`#3f3a4a`]],w9={hop:0,pitch:0,lift:0,lean:0,roll:0,twist:0,headX:0,headY:0,headZ:0,jaw:0,rX:0,rZ:-.12,rE:-.15,lX:0,lY:0,lZ:.12,lE:-.15,rL:0,rK:.05,rS:0,lL:0,lK:.05,lS:0},T9=`#c9ae74`,E9=[[`#a89a7c`,`#6d6353`],[`#a08a80`,`#5f5458`],[`#93a09a`,`#59646a`]],eS=[[-.95,.2],[.8,.13],[1.55,.22],[2.3,.17],[3.05,.25],[3.8,.15],[4.55,.23]],tS=e=>{let t=(e,t=0,n=Math.PI*2)=>new af(e.map(([e,t])=>new I(e,t)),18,t,n).scale(1,1,.75);return[G(t([[0,-.02],[.14,0],[.128,.1],[.168,.22],[.188,.34],[.15,.45],[.07,.5],[0,.5]]),h9,.8),...[0,1,2,3].flatMap(e=>[-1,1].map(t=>G(q(Y(t*.022,.345-e*.047,.142-e*.004),Y(t*(.14-e*.006),.322-e*.052,.09-e*.004),.013,.01,5),g9))),G(q(Y(0,.4,.125),Y(0,.19,.125),.012,.01,5),g9),G(X(.05,0,.1,.085,1.3,.9,.35),g9),G(q(Y(-.02,.45,.075),Y(-.2,.44,.03),.018,.022,6),h9),G(q(Y(0,.46,0),Y(0,.6,.03),.07,.06,10),h9,.7),G(X(.06,-.225,.405,0),_9),G(t([[.152,-.01],[.15,.1],[.184,.22],[.206,.34],[.165,.455],[.1,.5]],.32,2.9),e,.7),G(t([[.156,-.01],[.152,.1],[.186,.2],[.2,.27]],3.1,2.75),e,.7),G(q(Y(.085,.49,.06),Y(.05,.3,.162),.03,.028,6),e),G(q(Y(.05,.3,.162),Y(-.05,.02,.135),.028,.024,6),e),G(q(Y(.085,.49,.06),Y(0,.47,-.11),.03,.03,6),e),G(q(Y(0,.47,-.11),Y(-.18,.28,-.08),.03,.034,6),e),G(q(Y(-.18,.28,-.08),Y(-.2,.2,.03),.034,.03,6),e),G(q(Y(-.2,.2,.03),Y(-.1,.06,.13),.03,.02,6),e),...[[.18,.36,.08,.1,.05,.13],[.2,.3,.03,.15,.03,.09]].map(([t,n,r,i,a,o])=>G(q(Y(t,n,r),Y(i,a,o),.014,.006,5),e,.6)),G(X(.085,.2,.42,0),e)]},nS=Y(-.235,.4,0),rS=class extends r5{kind=`zombie`;tough=!!this.look.tough;attacks=this.tough?[{name:`claws`,near:0,far:2.4,windup:1.1,strike:.95,hits:[.18,.66],live:[[0,.2],[.44,.66]],recover:1.3,dash:.9},{name:`flop`,near:1.8,far:4.4,windup:1.25,strike:.75,hits:[.48],live:[[.2,.56]],recover:2.5,dash:3,leap:!0},{name:`arm`,near:2.8,far:6,windup:1.25,strike:.6,hits:[.45],live:[],recover:2.15,thrown:!0,dash:0}]:[{name:`slam`,near:0,far:2.9,windup:1.2,strike:.55,hits:[.18],live:[[.02,.22]],recover:1.8,dash:1.4},{name:`arm`,near:2.8,far:6,windup:1.3,strike:.6,hits:[.45],live:[],recover:2.4,thrown:!0,dash:0}];chestY=1.12*this.size;pose=new _x(w9);sway=new _x({x:0,z:0});crook;constructor(e,t){super(e,t);let n=this.tough,r=Math.floor(this.rng()*C9.length),[i,a]=C9[r],[o,s]=n?[C9[r][2],C9[r][3]]:E9[r];this.crook=H(this.rng,.18,.42)*(this.rng()<.5?-1:1);let c=(e,t)=>[0,.5,1].map(n=>({p:Y(0,-e*n,0),r:t})),l=(e,t,n,r=7,i=.15)=>Array.from({length:r},(a,o)=>G(new vl(t*.52,i*(1+o%3*.4),3).rotateX(Math.PI).scale(1,1,.5).rotateY(o/r*Math.PI*2).translate(Math.sin(o/r*Math.PI*2)*t,e,Math.cos(o/r*Math.PI*2)*t*.85),n,.7)),u=(e,t)=>{let n=t.clone().sub(e).normalize(),r=new wn().setFromUnitVectors(Y(0,1,0),n);return[G(q(e,t,.012,.012,6),x9),...[0,2.09,4.19].map(e=>G(new ml(.004,.13,.045).translate(0,0,.026).rotateY(e).applyQuaternion(r).translate(t.x-n.x*.06,t.y-n.y*.06,t.z-n.z*.06),`#cfc6b0`))]},d=this.part(`pelvis`,this.rig,Y(0,.76,0),()=>[G(X(.185,0,-.01,0,1,.75,.8),s),G(new uf(.175,.035,8,20).rotateX(Math.PI/2).scale(1,1,.8).translate(0,.07,0),o),G(q(Y(.03,.07,.15),Y(.07,-.2,.2),.022,.016,5),o),G(q(Y(-.01,.07,.15),Y(-.05,-.14,.19),.022,.016,5),o),...n?[]:[...eS.map(([e],t)=>G(new _l(.19,.235+t%2*.012,.2,5,1,!0,e-.36,.72).scale(1,1,.85).translate(0,-.03,0),o,.8)),...eS.flatMap(([e,t],n)=>[-.19,.05,.24].map((r,i)=>G(new vl(.066,t*(i===1?1.35:.9),3).rotateX(Math.PI).scale(1,1,.35).rotateY(e+r).translate(Math.sin(e+r)*(.236+n%2*.01),-.12-t*.42,Math.cos(e+r)*.2),o,.62))),...[.045,.085].map(e=>G(new uf(.186,.019,6,22).rotateX(Math.PI/2+(e-.06)).scale(1,1,.82).translate(0,e,0),T9)),G(X(.04,-.07,.06,.155),T9),G(q(Y(-.08,.05,.165),Y(-.12,-.16,.21),.017,.022,6),T9),G(q(Y(-.06,.05,.165),Y(-.03,-.1,.215),.017,.022,6),T9)],...(n?[[-.95,3],[.55,2],[1.75,3],[3,3]]:[]).flatMap(([e,t])=>xx({r:.2,flare:.026,y:.06,h:.078,rows:t,from:e,len:.85,deep:.84,color:i,lace:a}))],[{p:Y(-.07,0,0),r:.15},{p:Y(.07,0,0),r:.15}],2),f=this.part(`chest`,d,Y(0,.08,0),()=>n?[G(new af([[0,-.02],[.15,0],[.165,.15],[.205,.34],[.16,.46],[.07,.5],[0,.5]].map(([e,t])=>new I(e,t)),18).scale(1,1,.75),o,.7),G(X(.13,-.055,.375,.04,1,.85,.86),h9),...[0,1,2].map(e=>G(new uf(.118,.011,5,12,1.5).rotateX(Math.PI/2).rotateY(-.85).scale(1,1,.9).rotateZ(.16).translate(-.055,.425-e*.042,.046),g9)),...xx({r:.2,flare:.002,y:.3,h:.1,rows:3,from:-1.7,len:5.7,deep:.82,color:i,lace:a}),...xx({r:.215,flare:0,y:.47,h:.09,rows:2,from:.35,len:3.3,deep:.8,color:i,lace:a}),G(q(Y(.13,.46,.12),Y(.14,.5,-.1),.028,.028,6),a),G(q(Y(0,.46,0),Y(0,.6,.03),.07,.06,10),h9,.7),G(X(.085,.2,.42,0),o),G(X(.08,-.2,.42,0),o),G(X(.055,-.235,.4,0),_9),...u(Y(.09,.3,.1),Y(.24,.44,.5)),...u(Y(-.05,.3,-.1),Y(-.26,.62,-.42)),...u(Y(.08,.36,-.1),Y(.2,.74,-.4)),G(q(Y(-.08,.13,.12),Y(-.13,.17,.25),.012,.012,6),x9)]:tS(o),[{p:Y(0,.12,0),r:.17},{p:Y(0,.34,0),r:.19}],3),p=this.part(`head`,f,Y(0,.56,.03),()=>[G(X(.185,0,.245,-.015,.98,1.06,1.08),h9,.85),G(X(.125,0,.105,.065,.95,.75,.85),h9,.75),...[-1,1].flatMap(e=>[G(X(.064,0,0,0,1.12,.95,.6).rotateZ(e*.28).translate(e*.074,.215,.142),mx),G(new hl(.026,.085,4,8).rotateZ(Math.PI/2+e*.42).translate(e*.075,.283,.155),h9),G(X(.036,e*.125,.15,.105),h9),G(X(.045,e*.108,.085,.1,.55,1.15,.85),g9),G(X(.045,e*.18,.2,-.01,.45,1,.8),h9)]),G(new vl(.026,.055,3).scale(1,1,.5).translate(0,.155,.172),S9),G(X(.085,0,.045,.1,1,.55,.75),`#2a1a26`),...Array.from({length:6},(e,t)=>{let n=(t-2.5)*.028;return Sx(Y(n,.082,.162-Math.abs(t-2.5)*.008),Y(n,.034+t%2*.012,.166-Math.abs(t-2.5)*.008),.016,y9,4)}),...[[.06,.37,.7],[.075,.34,.6]].map(([e,t,n])=>G(new ml(.075,.012,.012).rotateZ(n).translate(e,t,.125),_9)),G(new lf(.2,18,12,Math.PI*.95,Math.PI*1.1,.75,1.15).translate(0,.24,-.02),v9)],[{p:Y(0,.25,0),r:.19},{p:Y(0,.09,.06),r:.11}],1.6);this.part(`jaw`,p,Y(0,.07,.02),()=>[G(new uf(.098,.03,8,14,Math.PI).rotateX(Math.PI/2).scale(1,1,1.3).translate(0,-.055,.02),h9),...[-1,1].map(e=>G(q(Y(e*.098,-.055,.02),Y(e*.12,.05,-.01),.026,.026,6),g9)),...Array.from({length:5},(e,t)=>{let n=(t-2)*.03,r=.146-Math.abs(t-2)*.012;return Sx(Y(n,-.045,r),Y(n,.002-t%2*.012,r),.016,y9,4)})],[{p:Y(0,-.05,.09),r:.06}],.3),this.part(`mane`,p,Y(0,.36,-.06),()=>[...[[-.185,.07,.42],[-.165,0,.52],[-.12,-.08,.5],[-.04,-.12,.58],[.05,-.12,.48],[.12,-.08,.56],[.17,0,.46],[.188,.07,.34]].map(([e,t,n])=>G(q(Y(e*.8,-.03,t*.7),Y(e*1.2,-n,t*1.05),.05,.006,5),v9)),G(X(.05,0,.05,-.03,1,.7,1),v9),G(q(Y(0,.05,-.03),Y(.09,.1,-.02),.032,.04,6),v9),G(q(Y(.09,.1,-.02),Y(.2,-.02,.03),.04,.008,6),v9),G(new uf(.036,.012,5,10).rotateY(1.2).translate(.045,.075,-.025),`#b8ab8c`)],[{p:Y(0,-.12,-.12),r:.05},{p:Y(0,-.36,-.12),r:.04}],.25);for(let[e,t]of[[`R`,-1],[`L`,1]]){let r=this.part(`arm${e}`,f,Y(t*.235,.4,0),()=>[...n||t>0?[G(X(.08,0,0,0),o),G(q(Y(0,0,0),Y(0,-.2,0),.08,.1,10),o,.8),...l(-.2,.09,o,6)]:[G(X(.072,0,0,0),h9),G(X(.03,.01,.045,.035),g9),G(q(Y(0,0,0),Y(0,-.14,0),.066,.05,9),h9)],G(q(Y(0,-.05,0),Y(0,-.31,0),.05,.043,9),h9),G(X(.05,0,-.31,0),h9),...n&&t>0?xx({r:.115,flare:.012,y:.07,h:.085,rows:4,from:Math.PI/2-1.2,len:2.4,color:i,lace:a,gap:.06}):[]],c(.28,.06),.8);this.part(`fore${e}`,r,Y(0,-.31,0),()=>[G(q(Y(0,.01,0),Y(0,-.27,0),.045,.036,9),h9,.85),G(X(.058,0,-.31,.005,1,1.05,.6),h9),...[-1.5,-.5,.5,1.5].flatMap(e=>[G(q(Y(e*.026,-.345,.005),Y(e*.034,-.415,.022),.017,.014,6),h9),Sx(Y(e*.034,-.41,.02),Y(e*.038,-.475,.055),.013,b9,4)]),...n?t>0?[G(new _l(.055,.047,.17,10).translate(0,-.14,0),i),...[-.07,-.21].map(e=>G(new _l(.058,.056,.02,10).translate(0,e,0),a))]:[-.08,-.12,-.17].map(e=>G(new uf(.044,.014,5,10).rotateX(Math.PI/2+.2).translate(0,e,0),`#b8ab8c`)):[G(X(.05,t*.012,-.12,-.012,.75,1.6,.8),_9)]],[{p:Y(0,0,0),r:.05},{p:Y(0,-.15,0),r:.045},{p:Y(0,-.36,.01),r:.05}],.7);let u=this.part(`thigh${e}`,d,Y(t*.1,-.06,0),()=>[G(q(Y(0,.03,0),Y(0,-.34,0),.1,.135,12),s,.75),...l(-.33,.115,s,7,t>0?.1:.2)],c(.3,.08),1.1);this.part(`shin${e}`,u,Y(0,-.33,0),()=>[G(q(Y(0,.03,0),Y(0,-.29,0),.055,.04,9),h9,.8),...n?t>0?[-.1,-.15,-.2].map(e=>G(new uf(.052,.018,5,10).rotateX(Math.PI/2-.15).translate(0,e,0),`#b8ab8c`)):xx({r:.068,flare:0,y:-.02,h:.2,rows:1,from:-1.2,len:2.4,color:i,lace:a,gap:.05}):[G(X(.05,0,0,.022),g9)],G(X(.06,0,-.29,.02,.9,.7,1.3),h9),...[-1,0,1].map(e=>G(X(.026,e*.03,-.31,.115,.9,.7,1.5),h9)),...n||t>0?[G(K(.11,.022,.24,0,-.335,.045),x9),G(new uf(.045,.012,5,10,Math.PI).translate(0,-.3,.05),x9)]:[]],[{p:Y(0,0,0),r:.06},{p:Y(0,-.14,0),r:.055},{p:Y(0,-.29,.04),r:.055}],.9)}this.hold(`R`),this.assemble(`${n?`tough`:`plain`} ${r}`)}hold(e){this.nodes[`fore${e}`].add(this.base,this.tip),this.base.position.set(0,-.12,0),this.tip.position.set(0,-.5,.05)}reset(){super.reset(),this.pose.reset(),this.sway.reset()}began(e){this.hold(`R`),e===`strike`&&this.attack.name===`arm`&&this.hurl(this.nodes.armR,this.attack.hits[0],2.2,{arc:.35,curve:1.1,spin:[0,2.6,0],walk:this.crawl},()=>{this.jelly.kick(`s`,-5)})}hurts(){if(this.attack.name===`slam`){let[e,t]=[`foreR`,`foreL`].map(e=>this.nodes[e].localToWorld(Y(0,-.32,.02)));return{a:e,b:t,r:.2}}return this.attack.name===`flop`?{a:this.nodes.pelvis.getWorldPosition(new L),b:this.nodes.head.localToWorld(Y(0,.2,0)),r:.3}:super.hurts()}crawl=(e,t,n,r,i)=>{let a=this.size,o=this.root.position,s=o.clone().sub(t).setY(0),c=s.length(),l=s.multiplyScalar(1/Math.max(c,.001)),u=Y(0,1,0),d=e=>U(this.aim.y,o.y,e)+.07*a,f=W(.1,.86,e)*.6+Math.min(1,Math.max(0,(e-.1)/.76))*.4,p=Math.min(8,Math.max(3,Math.round(c/.5))),m=f*p%1,h=W(.08,.2,e),g=U(.08,.12+.95*Math.sin(m*Math.PI)**2,h),_=Math.max(0,(e-.86)/.14),v=g+Math.asin(Math.min(1,Math.sin(g)*.72)),y=(.31*Math.cos(g)+.43*Math.cos(g-v))*a*.5,b=Math.max(0,1-e/.1),x=f*Math.max(0,c-.35);r.copy(t).addScaledVector(l,x-y*h),r.y=Math.max(d(f),U(d(f),t.y,b*b))+Math.abs(Math.sin(e*45))*.1*(1-h);let S=Math.sin(f*p*Math.PI)*.3*h,C=l.clone().applyAxisAngle(u,S),w=C.clone().multiplyScalar(-Math.cos(g)).addScaledVector(u,-Math.sin(g)),T=C.clone().multiplyScalar(Math.sin(g)).addScaledVector(u,-Math.cos(g));if(i.setFromRotationMatrix(new br().makeBasis(w.clone().cross(T),w,T)),this.nodes.foreR.rotation.x=U(-v,-.3,_),_>0){let e=r.clone();r.lerpVectors(e,n,W(0,1,_)),r.y+=Math.sin(_*Math.PI)*.35}};animate(e,t,n){let r=this.attack.name,i=this.t,a=Math.min(1,i/n),o=this.nodes,s=this.attack.hits[0],[c,l]={windup:[10,.55],strike:[32,.7],recover:[12,.45],stagger:[13,.35],laugh:[12,.5],rise:[10,.6],approach:[10,.55],hidden:[12,1],fallen:[12,1]}[this.state],u=this.pose.chase(this.goal(t,n),c,l,e),d=Math.sin(this.flinch*Math.PI)*.5;this.state===`strike`&&r===`claws`&&i>.42&&this.hold(`L`),this.state===`strike`&&r===`flop`&&i>=s&&i-e<s&&this.jelly.kick(`s`,-7);let f=(e,t,n)=>(.33*Math.cos(e)+.33*Math.cos(e+t))*Math.cos(n);o.pelvis.position.y=.09+Math.max(f(u.rL,u.rK,u.rS),f(u.lL,u.lK,u.lS)),this.rig.position.y=Math.max(0,u.hop)+u.lift,this.rig.rotation.x=u.pitch,o.pelvis.rotation.set(0,u.twist*.3,u.roll*.4),o.chest.rotation.set(u.lean-d,u.twist*.7,u.roll*.6,`YXZ`),o.head.rotation.set(u.headX-u.lean*.6-d,u.headY-u.twist*.6,u.headZ-u.roll,`YXZ`),o.jaw.rotation.x=u.jaw+d*.5;let p=this.sway.chase({x:-(u.pitch+u.lean*.4+u.headX),z:-(u.headZ+u.roll*.5)*.8},9,.3,e);if(o.mane.rotation.set(Math.max(-.35,Math.min(.9,p.x))+d,0,Math.max(-.5,Math.min(.5,p.z))),o.armR.rotation.set(u.rX,0,u.rZ,`ZXY`),o.foreR.rotation.x=u.rE,o.armL.rotation.set(u.lX,u.lY,u.lZ,`ZXY`),o.foreL.rotation.x=u.lE,o.thighR.rotation.set(u.rL,0,u.rS,`ZXY`),o.shinR.rotation.x=u.rK,o.thighL.rotation.set(u.lL,0,u.lS,`ZXY`),o.shinL.rotation.x=u.lK,o.armR.position.copy(nS),this.state===`windup`&&r===`arm`){o.armR.position.x-=gx(.12,.24,a)*.05+gx(.26,.4,a)*.09;let e=W(.42,.56,a);if(e>0){this.root.updateWorldMatrix(!0,!0);let t=o.foreL.localToWorld(Y(0,-.36,.02)),n=o.armR.getWorldPosition(Y(0,0,0)).lerp(t,e),r=o.armR.getWorldQuaternion(new wn),i=this.root.getWorldQuaternion(new wn).multiply(new wn().setFromEuler(new ri(Math.PI,0,-.5)));this.place(o.armR,n,r.slerp(i,e)),o.foreR.rotation.x=-.7+Math.sin(this.clock*17)*.3}}this.toss&&(o.foreR.rotation.x=-1.25)}goal(e,t){let n={...w9},r=this.t,i=this.clock,a=this.walk*.8,o=Math.sin(a),s=Math.min(1,e/.8),c=Math.max(-1,Math.min(1,this.sidle/.9)),l=Math.max(s,Math.abs(c));Object.assign(n,{hop:Math.abs(Math.cos(a))*.02*l,lean:.34+Math.sin(i*1.1)*.05,roll:o*.16*l-c*.1,twist:o*.22*s,headX:.02,headY:-this.crook*.4+c*.25,headZ:this.crook+Math.sin(i*1.3)*.08,jaw:.3+Math.max(0,Math.sin(i*1.4))*.3,rX:-1.25+Math.sin(i*1.7)*.12-o*.12,rZ:-.08,rE:-.25+Math.sin(i*2.3)*.12,lX:-.35-o*.35*l,lZ:.2,lE:-.35-Math.sin(i*1.9)*.1,rL:o*.5*s,rK:.15+Math.max(0,Math.cos(a))*.7*l,lL:-o*.3*s+.05,lK:.08,rS:-.06+o*.28*c,lS:.12-o*.28*c});let u=this.attack.name,d=Math.min(1,r/t),f=this.attack.hits[0];switch(this.state){case`rise`:{let e=1-W(1,1.7,r);Object.assign(n,{rX:U(n.rX,-3,e)+Math.sin(r*8)*.3*e,lX:U(n.lX,-2.6,e)-Math.sin(r*8)*.3*e,headX:-.5*e,headZ:n.headZ+Math.sin(r*11)*.3*e,jaw:.3+.5*e,lean:U(n.lean,.1,e)});break}case`windup`:if(u===`claws`)Object.assign(n,{rX:-2.6,rZ:.45,rE:-.55+Math.sin(i*21)*.12,lX:-2.5,lZ:-.45,lE:-.55-Math.sin(i*21)*.12,lean:-.3-d*.12,roll:0,twist:0,headX:.12,headY:0,headZ:Math.sin(i*16)*.12,jaw:.95,rL:.3,rK:.1,lL:-.35,lK:.3,hop:0});else if(u===`slam`){let e=Math.sin(r*6)*.1;Object.assign(n,{rX:-2.95-d*.2,rZ:.3,rE:-.5,lX:-2.95-d*.2,lZ:-.3,lE:-.5,lean:-.22-d*.2,roll:e,twist:-e*.6,headX:.05,headY:0,headZ:this.crook*.7,jaw:.5+d*.5,rL:.3,rK:.1,lL:-.4,lK:.35,hop:0})}else if(u===`flop`){let e=Math.sin(r*11)*.08;Object.assign(n,{rL:-1.15,rK:1.9,rS:-.3,lL:-1.15,lK:1.9,lS:.3,lean:.75+e,rX:1.15+e,rZ:-.5,rE:-.1,lX:1.15+e,lZ:.5,lE:-.1,roll:0,twist:0,headX:-.55,headY:0,headZ:0,jaw:.7,hop:0})}else if(d<.45){let e=gx(.1,.24,d)+gx(.26,.44,d)*1.5;Object.assign(n,{rX:-.35,rZ:-.3-e*.25,rE:-.5,lX:-.75,lY:-1.35+e*.25,lZ:-.15,lE:-1.6+e*.35,twist:.25+e*.3,roll:-e*.22,lean:.2,headY:-.5,headZ:.2,headX:.15,jaw:.3+e*.4,hop:0})}else Object.assign(n,{lX:-2.75,lZ:.3,lE:-.75,twist:.6,lean:-.3,roll:0,headY:0,headX:0,headZ:this.crook*.5,jaw:.8,rL:-.5,rK:.5,lL:.4,lK:.1,hop:0});break;case`strike`:if(u===`claws`)Object.assign(n,r>.42?{rX:.5,rZ:-.3,rE:-.3,lX:r>this.attack.hits[1]-.1?-.55:-2.7,lZ:-.45,lE:-.1,twist:-.75,lean:.75,roll:.15,headX:-.3,jaw:.5,lL:-.75,lK:.6,rL:.7,rK:.35,hop:0}:{rX:-.55,rZ:.45,rE:-.1,lX:-2.6,lZ:-.2,lE:-.6,twist:.75,lean:.65,roll:-.15,headX:-.3,jaw:.5,rL:-.75,rK:.6,lL:.7,lK:.35,hop:0});else if(u===`slam`)Object.assign(n,{rX:-1.12,rZ:.22,rE:-.1,lX:-1.12,lZ:-.22,lE:-.1,lean:.85,twist:0,roll:0,headX:-.4,headZ:0,jaw:.45,rL:.55,rK:.4,lL:-.8,lK:.8,hop:0});else if(u===`flop`){let e=Math.min(1,r/f);Object.assign(n,{pitch:W(.1,.95,e)*1.5,lift:Math.sin(e*Math.PI)*.55+e*.2,lean:0,rX:-2.7,rZ:.35,rE:-.1,lX:-2.7,lZ:-.35,lE:-.1,headX:-.75,headZ:0,jaw:.9,rL:.15,rK:.3+Math.sin(r*25)*.3,lL:.15,lK:.3-Math.sin(r*25)*.3,rS:-.2,lS:.2,hop:0})}else Object.assign(n,{lX:-.7,lZ:-.4,lE:0,twist:-.75,lean:.6,headX:-.3,headZ:0,jaw:.6,lL:.6,lK:.35,rL:-.75,rK:.6,hop:0});break;case`recover`:if(u===`claws`&&r<.8)Object.assign(n,{rX:-.1,rZ:-.1,lX:-.35,lZ:0,lean:.95+Math.sin(r*7)*.05,twist:-.2,headX:.3,rL:.5,rK:.3,lL:-.6,lK:.7,hop:0});else if(u===`slam`&&r<1.35){let e=Math.sin(r*6)*.06;Object.assign(n,{rX:-.95-e,rZ:-.06,rE:-.15,lX:-.95-e,lZ:.06,lE:-.15,lean:1+e,twist:0,roll:.06,headX:.35,headZ:this.crook,jaw:.6,rL:.45,rK:.45,lL:-.7,lK:.95,hop:0})}else if(u===`flop`&&r<1.55){let e=gx(.5,1.4,r);Object.assign(n,{pitch:1.52,lift:.2,lean:-.05,headX:-.15-e*.5,headY:0,headZ:.25,jaw:.2+e*.4,rX:-2.7-e*.35,rZ:.5+Math.sin(r*8)*.35*e,rE:-.2,lX:-2.6,lZ:-.6,lE:-.3,rL:.05,rK:.1+gx(.8,1.15,r)*1.3,lL:.05,lK:.1,rS:-.2,lS:.25,roll:0,twist:0,hop:0})}else if(u===`flop`&&r<2.15){let e=W(1.55,2,r);Object.assign(n,{pitch:1.52*(1-e),lift:.2*(1-e),lean:0,headX:.1,headZ:this.crook*1.4,rX:U(-2.6,0,e),lX:U(-2.6,0,e),rE:0,lE:0,rL:0,lL:0,rK:.05,roll:0,twist:0,hop:0})}else u===`arm`&&this.toss&&Object.assign(n,{lX:-1.35,lZ:-.3+Math.sin(r*5)*.1,lE:-.25,lean:.35,twist:-.4,roll:.12,headX:-.1,jaw:.5,rL:-.3,rK:.3,lL:.25});break;case`stagger`:{let e=Math.max(0,1-r/1.4);Object.assign(n,{rX:.2+Math.sin(r*9)*.9*e,lX:.2-Math.sin(r*9)*.9*e,rZ:-.9,lZ:.9,lean:-.42*e+Math.sin(r*8)*.12,roll:Math.sin(r*6)*.3*e,headX:-.35*e,headZ:Math.sin(r*7+1)*.65*e,jaw:.8,rL:.4,rK:.2,lL:-.35,lK:.6,rS:-.15,lS:.15,hop:0});break}case`laugh`:Object.assign(n,{rX:-.5,rZ:-.5,lX:-.5,lZ:.5,rE:-1.2,lE:-1.2,lean:-.2+Math.sin(r*13)*.06,headX:-.4,headZ:this.crook+Math.sin(r*6.5)*.25,jaw:.6+Math.sin(r*13)*.35,hop:Math.abs(Math.sin(r*6.5))*.04})}return n}},iS=(...e)=>e.map(e=>new R(e)),aS={skeleton:iS(`#ece2c8`,`#ffffff`,`#d8c9a4`),zombie:iS(`#8a9a78`,`#5b4a52`,`#d9c8a8`),spider:iS(`#6a4a86`,`#f2a23c`,`#ffffff`),ghost:iS(`#dfeaff`,`#8fd8ff`,`#5a6a9a`),mummy:iS(`#e4d6b4`,`#b9a47c`,`#6d5c48`)},oS={skeleton:r9,zombie:rS,spider:m9,ghost:_5,mummy:_7},sS=e=>e.startsWith(`tough `),cS=e=>e.replace(`tough `,``);function lS(e,t,n,r){let i=new oS[cS(e)](t,{tough:sS(e),seed:n*10+r,size:1+((r*7+n*3)%5-2)*.05});return t.add(i.root),i}var uS={half:3.4,back:-2.4,front:3.4,gap:1.15},dS=1.9;function fS(e,t,n,r,i){return g4(e+t,Math.min(n-i,e),Math.max(r+i,e))}function pS(e,t,n){let r=g4(e.x,-t.half,t.half)-e.x,i=g4(e.z,t.back,t.front)-e.z;return{x:g4(r,-n,n),z:g4(i,-n,n)}}function mS(e,t,n,r=[!0,!0],i=[],a=1/0){e.forEach((e,r)=>{let a=i[r]?dS:0;e.x=fS(e.x,t[r].x,-n.half,n.half,a),e.z=fS(e.z,t[r].z,n.back,n.front,a)});let[o,s]=e;if(!o||!s||Math.abs(o.x-s.x)>=n.gap)return;let c=Math.min(a,Math.sqrt(n.gap**2-(o.x-s.x)**2)-Math.abs(o.z-s.z));if(c<=0)return;let l=o.z>=s.z?1:-1,u=r[0]===r[1]?.5:+!r[0],d=(e,t)=>{let r=e.z;return e.z=fS(e.z,t,n.back,n.front,0),Math.abs(t)-Math.abs(e.z-r)},f=d(o,l*c*u);d(o,l*d(s,-l*(c*(1-u)+f)))}var hS=new L,gS=new L,_S=new L,vS=new L,yS=new L,bS=e=>Math.min(1,Math.max(0,e));function xS(e,t,n){hS.subVectors(e.b,e.a),gS.subVectors(t.b,t.a),_S.subVectors(e.a,t.a);let r=hS.dot(hS),i=hS.dot(gS),a=gS.dot(gS),o=hS.dot(_S),s=gS.dot(_S),c=r*a-i*i,l=c>1e-8?bS((i*s-a*o)/c):0,u=a>1e-8?bS((i*l+s)/a):0;return l=r>1e-8?bS((i*u-o)/r):0,vS.copy(e.a).addScaledVector(hS,l),yS.copy(t.a).addScaledVector(gS,u),n?.copy(vS),vS.distanceTo(yS)}var SS={a:new L,b:new L,r:0};function CS(e,t,n){let r=e??t,i=Math.max(r.a.distanceTo(t.a),r.b.distanceTo(t.b)),a=Math.max(1,Math.ceil(i/.12)),o=new L;for(let i=e?0:a;i<=a;i++)if(SS.a.lerpVectors(r.a,t.a,i/a),SS.b.lerpVectors(r.b,t.b,i/a),xS(SS,n,o)<=t.r+n.r)return o;return null}var wS={side:3.6,near:3.5,far:8.5},TS=(e,t)=>Math.abs(e+.4*t)<.95,ES=[[],[`lone`,`horizon`],[`pair`,`trickle`,`latecomer`,`horizon`],[`pair`,`trickle`,`ambush`,`latecomer`,`horizon`]];function eC(e,t){return{pattern:`steady`,arrivals:Array.from({length:e},(n,r)=>({who:r,wait:.02+r*t,after:0,patience:0,x:(r-(e-1)/2)*2.3*(e>3?.85:1),z:5.2+r*1.3}))}}function tC(e,t,n){let r=null,i=n()<.5?-1:1;return e.map((e,a)=>{if(!e)return{pattern:`lone`,arrivals:[]};let o=ES[Math.min(e,3)].filter(e=>e!==r),s=r=o[Math.floor(n()*o.length)]??`lone`,c=a===0?.02:n()<.4?H(n,.2,.6):H(n,1,2),l=Array.from({length:e},(e,t)=>t);for(let t=e-1;t>0;t--){let e=Math.floor(n()*(t+1));[l[t],l[e]]=[l[e],l[t]]}let u=[],d=(e,r,a=i=-i)=>{let o={x:2.2,z:(e+r)/2},s=-1;for(let i=0;i<12;i++){let i={x:a*H(n,.3,wS.side),z:H(n,e,r)};if(t===1&&TS(i.x,i.z))continue;let c=Math.min(9,...u.map(e=>Math.hypot(e.x-i.x,e.z-i.z)));if(c>s&&(o=i,s=c),c>2.2)break}return u.push(o),o},f=(e,t,r,i=0)=>({who:l[e],wait:t,after:i,patience:i?H(n,13,19):0,...r}),p=[];switch(s){case`pair`:p.push(f(0,c,d(3.6,5.5)),f(1,c+H(n,0,.35),d(3.6,5.5)));for(let t=2,r=c;t<e;t++)p.push(n()<.5?f(t,H(n,.4,2),d(4,7),t-1):f(t,r+=H(n,3.5,7),d(4,7)));break;case`trickle`:{let t=c;for(let r=0;r<e;r++)p.push(f(r,t,d(wS.near,7.5))),t+=n()<.4?H(n,.7,1.6):H(n,3.5,6.5);break}case`ambush`:{p.push(f(0,c,d(4,6.5)));let t=c+H(n,3,6);for(let r=1;r<e;r++)p.push(f(r,t+H(n,0,.5),d(3.6,6)));break}case`latecomer`:{let t=c;for(let r=0;r<e-1;r++)p.push(f(r,t,d(3.8,6.5))),t+=H(n,.3,3);p.push(f(e-1,H(n,.2,1.6),d(3.6,6),1));break}case`horizon`:{let t=d(7.6,wS.far);p.push(f(0,c,t));let r=c+H(n,.8,3.2);for(let t=1;t<e;t++)p.push(f(t,r,d(wS.near,5.2))),r+=H(n,.4,4.5);break}default:p.push(f(0,c,d(3.6,6)))}return{pattern:s,arrivals:p}})}function nC(e,t){let n=t.reduce((e,t)=>e+t.x,0)/t.length,r=Math.max(...t.map(e=>e.z)),i=g4(e.z+Math.max(0,r),wS.near,wS.far+1.5),a=e=>Math.abs(e)<=wS.side&&(t.length>1||!TS(e-n,i-r));for(let t of[n+e.x,n-e.x,n+e.x*.6,n+2.2,n-3])if(a(t))return{x:t,z:i};return{x:g4(n+1.5,-wS.side,wS.side),z:i}}var rC=(...e)=>e.map(e=>new R(e)),iC=rC(`#8a7a6a`,`#b8a58a`,`#6a5a55`),aC=rC(`#ffffff`,`#ffe08a`,`#ffb347`),oC=rC(`#ff5a4a`,`#ffffff`),sC=1.35,cC=1.15,lC=.28,uC=4,dC=[[.4],[-.95,.5],[-1,.2,1.05],[-1.15,0,.6,1.2]],fC=[[0],[-.55,.55],[-.9,0,.9],[-1.1,-.4,.4,1.1]],pC=e=>!!e.thrown||e.near>=2.5,mC=class{index;round;extra;health=1;full=1;at={x:0,z:0};from={x:0,z:0};wasX=0;wasZ=0;target=0;blinked=!1;glint=!1;fixed=!1;felt=new Set;was=new Map;delay=0;mood=0;plan=null;turn=0;last=``;m;kind;tough;constructor(e,t,n,r,i,a){this.index=t,this.round=n,this.extra=r,this.kind=cS(e),this.tough=sS(e),this.m=lS(e,i,a,t)}get up(){return this.m.active&&this.m.state!==`rise`}get contact(){let e=this.m.attack;return e.thrown||e.leap?e.hits[0]-.04:e.live[0][0]+.06}get attacking(){return this.m.state===`windup`||this.m.state===`strike`}pace(e){let t={x:(this.at.x-this.wasX)/Math.max(e,1e-4),z:(this.at.z-this.wasZ)/Math.max(e,1e-4)};return this.wasX=this.at.x,this.wasZ=this.at.z,t}},hC=class{steady;seed;heroes;land;fx;ev;foes;round=0;roundT=0;begun=!1;won=!1;wonT=0;drill=null;r=h4(1);dir=new L(0,0,-1);right=new L(1,0,0);home=new L;constructor(e,t,n,r,i,a,o,s){this.steady=t,this.seed=n,this.heroes=r,this.land=i,this.fx=a,this.ev=s;let c=[...e.flatMap((e,t)=>e.foes.map(e=>({k:e,n:t,extra:!1}))),...e.flatMap((e,t)=>(e.more??[]).map(e=>({k:e,n:t,extra:!0})))];this.foes=c.map(({k:e,n:t,extra:r},i)=>new mC(e,i,t,r,o,n))}get gang(){return this.heroes().length>1?this.foes:this.foes.filter(e=>!e.extra)}members(e){return this.gang.filter(t=>t.round===e)}threatens(e){return this.gang.some(t=>t.attacking&&t.target===e)}now(e){return this.gang.some(t=>t.attacking&&t.glint&&t.target===e)}start(e,t,n=0){this.reset(),this.home.copy(e),this.dir.copy(t),this.right.set(-t.z,0,t.x);let r=this.heroes(),i=Math.max(...this.foes.map(e=>e.round)),a=Array.from({length:i+1},(e,t)=>this.members(t).length);this.steady||(this.r=h4(this.seed*131+n*977+77)),(this.steady?a.map(e=>eC(e,V.apart)):tC(a,r.length,this.r)).forEach((e,n)=>{let i=this.members(n);e.arrivals.forEach((e,n)=>{let a=i[e.who];a.plan=e,a.at.x=e.x,a.at.z=e.z,a.pace(1),a.mood=.4,a.target=n%r.length,a.turn=Math.atan2(-t.x,-t.z),a.last=``})}),this.begun=!0,this.call(0);for(let e of r)e.ready()}call(e){this.round=e,this.roundT=0;for(let t of this.members(e))t.delay=t.plan.after?1/0:t.plan.wait}arrivals(e){this.roundT+=e;let t=this.members(this.round),n=t.filter(e=>e.m.state===`fallen`).length;if(this.round>0&&this.roundT>uC)for(let e of this.gang)e.round<this.round&&e.m.t>uC&&e.m.clear();let r=this.heroes().length;if(n>=t.length-+(r>1&&t.length>1&&!t.some(e=>e.delay>0))&&(n===t.length||this.gang.some(e=>e.round>this.round))){this.gang.some(e=>e.round>this.round)&&this.call(this.round+1);return}for(let e of t)e.delay===1/0&&(n>=e.plan.after||this.roundT>e.plan.patience)&&(e.delay=e.plan.wait);let i=t.filter(e=>e.delay>0).sort((e,t)=>e.delay-t.delay);i.length&&this.gang.filter(e=>e.m.active).length<r&&(i[0].delay=Math.min(i[0].delay,this.steady?.5:r>1?1:2))}release(){this.drill&&(this.drill=null,this.begun&&this.gang.every(e=>e.m.state===`fallen`)&&(this.won=!0))}revive(e){e.m.reset(),e.health=e.full,e.delay=.01,e.glint=e.fixed=!1,e.felt.clear(),e.was.clear(),e.at.x=e.plan.x,e.at.z=e.plan.z,e.pace(1)}reset(){this.drill=null,this.r=h4(this.seed+77),this.won=!1,this.wonT=0,this.round=0,this.roundT=0,this.begun=!1;for(let e of this.foes)e.m.reset(),e.health=e.full=e.tough?V.health[e.kind]:Math.max(2,Math.round(V.health[e.kind]*V.plain)),e.delay=0,e.glint=e.fixed=!1,e.felt.clear(),e.was.clear()}clear(){for(let e of this.foes)e.m.clear()}kick(e,t){for(let n of this.foes)n.m.tumble?.kick(e,.45,t)}world(e){let t=this.home.clone().addScaledVector(this.right,e.x).addScaledVector(this.dir,e.z);return t.y=this.land.height(t.x,t.z),t}chest(e){let t=e.m.root.position.clone();return t.y+=e.m.chestY,t}nearest(e){let t=null;for(let n of this.gang)if(n.up){let r=Math.hypot(n.at.x-e.x,n.at.z-e.z);(!t||r<t.d)&&(t={foe:n,d:r})}return t}sweep(e,t,n,r,i,a,o=!1){let s=!1,c=t?Math.atan2(t.x-e.x,t.z-e.z):0;for(let t of this.gang){if(!t.up)continue;let l=t.at.x-e.x,u=t.at.z-e.z,d=Math.atan2(l,u)-c;Math.hypot(l,u)>n||Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))>r||(s=!0,this.hit(t,e,i,a,o))}return s}slash(e,t,n,r,i,a){for(let o of this.gang){if(!o.up||a.has(o.index))continue;let s=CS(t,n,o.m.bulk);s&&(a.add(o.index),this.hit(o,e,r,i,!1,s))}}hit(e,t,n,r,i,a=this.chest(e)){let o=e.m,s=aS[e.kind],c=o.state===`stagger`;e.health-=c?n*1.5:n;let l=Math.hypot(e.at.x-t.x,e.at.z-t.z)||1,u=i?.7:e.attacking?.08:.28;e.at.x+=(e.at.x-t.x)/l*u,e.at.z+=(e.at.z-t.z)/l*u,o.hurt(),this.fx.burst(a,s,22,5.5),this.fx.ring(a,`#ffffff`,1.1,.22),this.ev.stop(.05),this.ev.shake(.2),e.health<=0?(this.fx.burst(a,s,50,7.5),e.kind===`ghost`&&(this.fx.poof(a,1.2),this.fx.ring(a,`#dfeaff`,3,.5)),o.collapse(r.clone().normalize().multiplyScalar(4.2),this.land,this.seed*31+e.index),!this.drill&&this.gang.every(e=>e.m.state===`fallen`)&&(this.won=!0,this.ev.stop(.16),this.ev.shake(.5))):i&&o.state!==`stagger`&&o.enter(`stagger`)}update(e,t=!0){let n=this.heroes(),r=this.gang;if(t)for(let t of n)t.safe-=e;if(t)for(let t of n)t.rest=this.threatens(t.index)?V.breather:t.rest-e;if(this.begun&&this.arrivals(e),this.drill)for(let e of r)e.m.state===`fallen`&&e.m.t>3&&this.revive(e);for(let t of r)t.m.state!==`fallen`&&(t.m.state!==`hidden`||t.delay>0)&&this.think(t,e);for(let t of r){if(!t.up)continue;let i=t.m.state===`strike`||t.fixed&&t.attacking;for(let n of r)n!==t&&n.up&&!i&&this.shove(t.at,n.at,sC,e*5);for(let e of n)this.shove(t.at,e.at,i?.85:cC,1);i||(t.at.x=g4(t.at.x,-uS.half-1,uS.half+1),t.at.z=Math.max(t.at.z,Math.min(...n.map(e=>e.at.z))+.35))}for(let t of r)this.show(t,e);this.won&&(this.wonT+=e)}shove(e,t,n,r){let i=e.x-t.x,a=e.z-t.z,o=Math.hypot(i,a);if(o>=n)return;let s=(n-o)*Math.min(1,r);o<.001?e.z+=s:(e.x+=i/o*s,e.z+=a/o*s)}think(e,t){let n=e.m,r=this.heroes();if(e.delay>0){if((e.delay-=t)>0)return;if(!this.steady){let t=nC(e.plan,r.map(e=>e.at));e.at.x=t.x,e.at.z=t.z,e.pace(1)}n.enter(`rise`);return}let i=r[Math.min(e.target,r.length-1)],a=()=>Math.hypot(e.at.x-i.at.x,e.at.z-i.at.z);switch(n.state){case`rise`:{let r=n.t-t;if(e.kind===`spider`){if(n.t>=1.25&&r<1.25){let t=this.world(e.at);t.y+=.1,this.fx.burst(t,iC,30,5,0,.12),this.fx.ring(t,`#fff1d6`,2.2,.4),this.ev.shake(.3)}}else if(e.kind!==`ghost`&&n.t<1.4&&Math.floor(n.t*9)!==Math.floor(r*9)){let t=this.world(e.at);t.y+=.1,this.fx.burst(t,iC,8,3.2,0,.11),this.ev.shake(.1)}n.t>n.entrance&&n.enter(`approach`);break}case`approach`:{if(e.mood=this.drill===`calm`?Math.max(e.mood,.8):e.mood-t*(this.drill?1.8:1),!i.here||i.refill>0||e.mood<=0&&this.threatens(e.target)&&r.length>1){let t=r.find(e=>e!==i&&e.here&&e.refill<=0&&!this.threatens(e.index));t&&(i=t,e.target=t.index)}if(this.prowl(e,i,t),e.mood>0||i.rest>0||i.refill>0||this.threatens(i.index))break;let o=a(),s=n.attacks.filter(e=>o>=e.near&&o<=e.far);if(!s.length)break;if((o>3||s.every(pC))&&this.r()>(s.every(pC)?V.ranged:.4)){e.mood=.7;break}let c=s.map(t=>(pC(t)?V.ranged:1)*(t.name===e.last?.35:1)),l=this.r()*c.reduce((e,t)=>e+t,0),u=s[0];for(let[e,t]of c.entries())if(u=s[e],(l-=t)<=0)break;n.attack=u,e.last=u.name,e.blinked=e.glint=e.fixed=!1,e.felt.clear(),e.was.clear(),n.enter(`windup`);break}case`windup`:{let t=n.attack,a=V.warning*t.windup,o=a-n.t;if(!e.glint&&o+e.contact<=V.glint){e.glint=!0;let r=t.leap?this.chest(e):n.tip.getWorldPosition(new L);this.fx.ring(r,`#ffffff`,.75,.3),this.fx.burst(r,aC,9,2.6,0,.06)}if(!e.fixed&&(o<=lC||e.glint&&i.ninja.rolling)&&(e.fixed=!0),o>lC?(e.from.x=e.at.x,e.from.z=e.at.z):t.leap||this.rush(e,1-Math.max(0,o)/lC),n.attack.blink&&!e.blinked&&n.t>=a/2){e.blinked=!0;let t=r.find(e=>e!==i),a=t?i.at.x>t.at.x?1:-1:i.at.x>.3?-1:i.at.x<-.3?1:this.r()<.5?-1:1,o=e.fixed?this.spot(n.aim):i.at;e.at.x=o.x+a*1.35,e.at.z=o.z+.75,e.pace(1),e.from.x=e.at.x,e.from.z=e.at.z}n.t>=a&&(e.from.x=e.at.x,e.from.z=e.at.z,n.enter(`strike`));break}case`strike`:{let r=n.attack,i=r.hits[0];r.leap&&n.t<=i+t&&this.rush(e,W(0,i,n.t)),r.thrown&&r.hits.forEach(r=>{n.t>=r&&n.t-t<r&&this.fx.burst(n.aim.clone().setY(n.aim.y+.75),aS[e.kind],18,4)}),n.t>=r.strike&&n.enter(`recover`);break}case`recover`:n.t>n.attack.recover&&this.calm(e);break;case`stagger`:n.t>V.stunned&&this.calm(e);break;case`laugh`:e.at.z+=t*.8*(n.t<1.4),n.t>2.4&&this.calm(e)}}calm(e){e.mood=V.cooldown*H(this.r,.8,1.25),e.m.enter(`approach`)}rush(e,t){let n=e.m.attack,r=this.spot(e.m.aim),i=r.x-e.from.x,a=r.z-e.from.z,o=Math.hypot(i,a)||1,s=Math.max(0,Math.min(n.dash,o-(n.stop??.95)))*t;s>0&&(e.at.x=e.from.x+i/o*s,e.at.z=e.from.z+a/o*s)}spot(e){let t=e.clone().sub(this.home);return{x:t.dot(this.right),z:t.dot(this.dir)}}prowl(e,t,n){let r=e.m.t+e.index*1.9,i=e.mood<=0&&t.rest<=0&&!this.threatens(t.index),a=this.heroes().length===1,o=e=>Math.hypot(e.at.x-t.at.x,e.at.z-t.at.z),s=e=>Math.atan2(e.at.x-t.at.x,e.at.z-t.at.z),c=V.speed[e.kind],l,u;if(i)l=a?e.index%2?1.3:.75:e.index%2?.95:-.95,u=Math.sqrt(Math.max(.6,2.25-l*l)),e.kind===`spider`&&(c*=r*.9%1<.55?1.35:.1);else{let n=this.gang.filter(t=>t.up&&t.target===e.target),i=n.length,d=n.filter(t=>t!==e&&s(t)<s(e)).length,f=n.filter(t=>t!==e&&o(t)<o(e)).length,p=(a?dC:fC)[Math.min(i,4)-1][Math.min(d,3)]??0,m=Math.sin(r*.85)*.34,h=Math.min(2.45,1.8+f*.25)+Math.sin(r*.6+1)*.2;e.kind===`ghost`&&(m=Math.sin(r*1.3)*.5,h+=Math.sin(r*2.1)*.15),e.kind===`spider`&&(m=Math.floor(r*.9)%2?.45:-.45,c*=r*.9%1<.55?1.35:.1),t.refill>0&&(h=4),l=Math.sin(p+m)*h,u=Math.cos(p+m)*h}let d=g4(t.at.x+l,-uS.half-.6,uS.half+.6)-e.at.x,f=t.at.z+Math.max(.5,u)-e.at.z,p=Math.hypot(d,f);if(p<.02)return;let m=Math.min(p,c*n*Math.min(1,p*2));e.at.x+=d/p*m,e.at.z+=f/p*m}touch(e){let t=e.m,n=t.harm();for(let r of n){let n=e.was.get(r.blow)??null;e.was.set(r.blow,r);for(let i of this.heroes()){let a=`${r.blow}/${i.index}`;if(e.felt.has(a)||!i.here&&i.index!==e.target||i.refill>0)continue;let o=CS(n,r,i.body);if(!o)continue;if(e.felt.add(a),i.sinceBlock<=V.blockGrace){if(this.blocked(e,i,o))return;continue}if(i.safe>0)continue;i.hearts--,i.queued=null,i.ninja.flinch(V.recoil),i.safe=V.recoil+V.mercy;let s=Math.hypot(i.at.x-e.at.x,i.at.z-e.at.z)||1;if(i.step.x=(i.at.x-e.at.x)/s*V.knock,i.step.z=(i.at.z-e.at.z)/s*V.knock,this.ev.stop(.08),this.ev.shake(.45),this.fx.burst(o,oC,24,5),i.hearts<=0){i.refill=2.6,t.enter(`laugh`);return}}}for(let t of e.was.keys())n.some(e=>e.blow===t)||e.was.delete(t)}blocked(e,t,n){let r=Math.hypot(t.at.x-e.at.x,t.at.z-e.at.z)||1,i=t.raised<=V.timing,a=`blocked/${t.index}`;return e.felt.has(a)||(e.felt.add(a),this.ev.blocked(t.index)),i?(this.fx.burst(n,aC,60,9,0,.08),this.fx.ring(n,`#ffe08a`,2,.4),this.fx.ring(n,`#ffffff`,1.2,.25),this.ev.stop(.13),this.ev.shake(.4),e.m.enter(`stagger`),!0):(this.fx.burst(n,aC,10,4,0,.05),this.ev.shake(.16),t.step.x+=(t.at.x-e.at.x)/r*V.shove,t.step.z+=(t.at.z-e.at.z)/r*V.shove,!1)}show(e,t){let n=e.m,r=this.heroes();if(n.active){let i=r[Math.min(e.target,r.length-1)],a=n.root.position.copy(this.world(e.at));if(a.y+=.03+(n.state===`rise`?n.rising():0),n.state!==`strike`&&n.state!==`recover`){let r=e.fixed&&n.state===`windup`,o=r?n.aim:i.ninja.root.position,s=Math.atan2(o.x-a.x,o.z-a.z)-e.turn;e.turn+=Math.atan2(Math.sin(s),Math.cos(s))*(e.blinked&&n.state===`windup`?1:_4(8,t)),n.state===`windup`&&!r&&n.aim.copy(this.world(i.at))}n.root.rotation.y=e.turn}let i=e.pace(t),a=n.state===`approach`,o=this.right.x*i.x+this.dir.x*i.z,s=this.right.z*i.x+this.dir.z*i.z,c=Math.sin(e.turn),l=Math.cos(e.turn);n.sidle=U(n.sidle,a?g4(o*l-s*c,-3,3):0,_4(8,t)),n.update(t,a?g4(o*c+s*l,0,4):0,V.warning*(n.attack?.windup??1)),n.state===`strike`&&this.touch(e),n.state===`strike`&&!n.attack.thrown&&this.fx.foeSlash(n.base.getWorldPosition(new L),n.tip.getWorldPosition(new L),e.index)}},gC=(e,t,n)=>new L(e,t,n),_C=class{maxHits;root=new Ci;pivot=new Ci;hits=0;down=!1;fall=0;wob=0;vel=0;downT=0;constructor(e=3){this.maxHits=e;let t=`#e8c25c`,n=`#8a5a3a`,r=`#3a2a35`,i=(e,t,n,r,i=1)=>new lf(e,18,14).scale(1,i,1).translate(t,n,r),a=t3([G(q(gC(0,-.3,0),gC(0,.6,0),.07,.07,8),n),G(i(.36,0,.92,0,1.25),t,.75),G(new uf(.335,.045,8,22).rotateX(Math.PI/2).translate(0,.78,0),n),G(q(gC(-.78,1.16,0),gC(.78,1.16,0),.1,.1,10),t),G(q(gC(-.6,1.16,0),gC(-.52,1.16,0),.115,.115,10),n),G(q(gC(.52,1.16,0),gC(.6,1.16,0),.115,.115,10),n),G(i(.31,0,1.63,0),`#f3dba0`,.85),G(new uf(.17,.07,8,18).rotateX(Math.PI/2).translate(0,1.36,0),`#c9543f`),G(new vl(.52,.34,22).translate(0,1.95,0),`#cf9a45`,.8),G(i(.045,-.11,1.65,.285),r),G(i(.045,.11,1.65,.285),r),G(K(.13,.03,.03,0,1.52,.295),r)]),o=new ic(a,l4({vertexColors:!0,rim:.2,side:2,key:`char2`}));o.castShadow=!0,this.pivot.add(o,new ic(a,u4(.017))),this.root.add(this.pivot)}reset(){this.hits=0,this.down=!1,this.fall=this.wob=this.vel=this.downT=0,this.root.visible=!0}rise(){this.hits=0,this.down=!1,this.downT=0,this.vel=6}topple(){this.hits=this.maxHits,this.down=!0}hit(e=1){this.down||(this.hits+=e,this.vel=-11,this.hits>=this.maxHits&&(this.down=!0))}update(e){this.vel+=(-this.wob*160-this.vel*5)*e,this.wob+=this.vel*e,this.down?(this.downT+=e,this.fall=Math.min(1.6,this.fall+e*(.6+this.fall*5))):this.fall=Math.max(0,this.fall-e*4.5),this.pivot.rotation.x=g4(this.wob,-.6,.6)*(1-this.fall/1.6)-this.fall,this.pivot.position.y=this.fall>1.5?.25:0}};function vC(e,t){let{level:n,trail:r}=e,i=n.defaultCamera,a=i.fov??50,o=[...i.offset],{lookAhead:s,lookUp:c}=i,l=a;for(let e of n.cameraCues){let n=W(e.from,e.from+10,t)*(1-W(e.to-10,e.to,t));for(let t=0;t<3;t++)o[t]=U(o[t],e.offset[t],n);s=U(s,e.lookAhead,n),c=U(c,e.lookUp,n),l=U(l,e.fov??a,n)}let u=e.footing(t),d=r.heading(t+1.5),f=new L(-d.z,0,d.x),p=u.clone().addScaledVector(d,-o[2]).addScaledVector(f,o[0]);p.y+=o[1];let m=e.footing(Math.min(r.length,t+s)).lerp(u.clone().addScaledVector(d,s),.4);return m.y+=c,{pos:p,look:m,fov:l}}function yC(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=h4(e===`maple`?3:4),i=e===`maple`?95:34;for(let t=0;t<i;t++){let t=r()*Math.PI*2,i=Math.sqrt(r())*(e===`maple`?92:62),a=Math.round(U(205,255,r()));n.fillStyle=`rgb(${a},${a},${a})`,n.save(),n.translate(128+Math.cos(t)*i,128+Math.sin(t)*i),n.rotate(e===`maple`?t+H(r,-.7,.7):Math.PI/2+H(r,-.7,.7));let o=e===`maple`?H(r,17,27):H(r,34,54),s=e===`maple`?o*.52:7;n.beginPath(),n.moveTo(-o,0),n.quadraticCurveTo(0,-s*1.5,o,0),n.quadraticCurveTo(0,s*1.5,-o,0),n.fill(),n.restore()}let a=n.getImageData(0,0,256,256);for(let e=0;e<a.data.length;e+=4)a.data[e+3]<8&&(a.data[e]=a.data[e+1]=a.data[e+2]=235);let o=new vc(new Uint8Array(a.data.buffer),256,256,D);return o.colorSpace=vt,o.generateMipmaps=!0,o.minFilter=d,o.magFilter=l,o.anisotropy=4,o.needsUpdate=!0,o}function bC(e,t,n,r,i){let a=h4(r),o=[],s=[],c=[],l=[],u=Math.min(...e.map(e=>e.c.y-e.r)),d=Math.max(...e.map(e=>e.c.y+e.r)),f=new L,p=new wn,m=new wn,h=new L,g=new L(0,0,1);for(let _ of e)for(let e=0;e<t;e++){let v=1-2*(e+.5)/t,y=e*2.39996+r,b=Math.sqrt(1-v*v);f.set(Math.cos(y)*b,v,Math.sin(y)*b);let x=_.c.clone().addScaledVector(f,_.r*H(a,.62,.95)),S=f.clone().add(new L(H(a,-.6,.6),H(a,-.6,.6),H(a,-.6,.6))).normalize();p.setFromUnitVectors(g,S).multiply(m.setFromAxisAngle(g,a()*6.28));let C=n*_.r*H(a,.8,1.2),w=(x.y-u)/(d-u),T=U(0,1,Math.min(1,w*1.25+.1)),E=U(i.r,1,T),D=U(i.g,1,T),O=U(i.b,1,T);for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])h.set(e*C,t*C,0).applyQuaternion(p).add(x),o.push(h.x,h.y,h.z),s.push(f.x,f.y,f.z),c.push(e*.5+.5,t*.5+.5),l.push(E,D,O)}let _=new ts;return _.setAttribute(`position`,new z(o,3)),_.setAttribute(`normal`,new z(s,3)),_.setAttribute(`uv`,new z(c,2)),_.setAttribute(`color`,new z(l,3)),_}function xC(e,t,n){let r=h4(e*101+5),i=(e,t,n)=>new L(e,t,n),a=[],o=H(r,-.5,.5),s=i(0,-.5,0),c=i(o*.5,1.3,.1),l=i(o*.2,2.5,-.15);a.push(q(s,c,.34,.2),q(c,l,.2,.15));let u=[{c:i(o*.3,4.7,0),r:1.45}],d=4+Math.floor(r()*2);for(let e=0;e<d;e++){let t=e/d*6.28+H(r,-.3,.3),n=H(r,1.4,2.1),o=H(r,3.2,4.2),s=i(l.x+Math.cos(t)*n,o,Math.sin(t)*n);a.push(q(e%2?c:l,s,.12,.05,5)),u.push({c:s.clone().add(i(0,.35,0)),r:H(r,.95,1.35)})}return{wood:G(t3(a),t,.7),leaves:bC(u,30,.62,e,new R(n))}}function SC(e){let t=[];for(let n=0;n<9;n++){let r=new R(e).multiplyScalar(U(.65,1.1,n/8));t.push(G(new _l(.075,.085,1.08,6,1,!0).translate(0,n*1.1,0),r)),t.push(G(new _l(.1,.1,.05,6).translate(0,n*1.1+.55,0),r.clone().multiplyScalar(1.25)))}return t3(t)}function CC(){let e=h4(12),t=[],n=[],r=[];for(let i=0;i<5;i++){let a=i/5*6.28+e(),o=Math.cos(a),s=Math.sin(a),c=H(e,.28,.52),l=H(e,.08,.2),u=o*.06,d=s*.06,f=(e,t)=>{let n=.032*(1-e)*t;return[u+o*l*e*e-s*n,c*e,d+s*l*e*e+o*n,e]},p=[f(0,-1),f(0,1),f(.5,1),f(0,-1),f(.5,1),f(.5,-1),f(.5,-1),f(.5,1),f(1,0)];for(let[e,i,a,o]of p){t.push(e,i,a),n.push(0,1,0);let s=U(.72,1.18,o);r.push(s,s,s)}}let i=new ts;return i.setAttribute(`position`,new z(t,3)),i.setAttribute(`normal`,new z(n,3)),i.setAttribute(`color`,new z(r,3)),i}function wC(e,t,n){let r=(e,t,n)=>new L(e,t,n),i=h4(e*77+9),a=[];for(let e=0;e<6;e++){let t=e/5;a.push({c:r(H(i,-.12,.12),2.5+t*6,H(i,-.12,.12)),r:U(1.5,.5,t)})}return{wood:G(q(r(0,-.5,0),r(0,8,0),.32,.06),t,.7),leaves:bC(a,17,.68,e,new R(n).multiplyScalar(.7))}}function TC(e,t){let n=h4(e*31+7),r=[],i=(e,t,a,o,s)=>{let c=e.clone().addScaledVector(t,a);if(r.push(q(e,c,o,o*.62,6)),s)for(let e=0,r=s>2?2:2+Math.floor(n()*2);e<r;e++)i(c,t.clone().add(new L(H(n,-1,1),H(n,-.35,.55),H(n,-1,1))).normalize(),a*H(n,.6,.82),o*.6,s-1)};return i(new L(0,-.4,0),new L(H(n,-.2,.2),1,H(n,-.2,.2)).normalize(),1.9,.27,4),G(t3(r),new R(t).multiplyScalar(.8),.7)}var EC=class{solid=[];leaf=[];lit=[];water=[];add(...e){return this.solid.push(...e),this}},Z=(e,t,n)=>new L(e,t,n),ew=`#e0402c`,tw=`#ffffff`,nw=`#f0b63c`,rw=`#ecc68c`,iw=(e,t,n)=>new R(e).lerp(new R(t),n),aw=(e,t)=>new R(e).multiplyScalar(t),ow=e=>iw(e.bark,`#b0764e`,.42);function Q(e,t,n={}){let r=e.index?e.toNonIndexed():e,i=r.getAttribute(`position`),a=new Float32Array(i.count*3),o=new R(t),s=new R(n.moss??t);r.computeBoundingBox();let{min:c,max:l}=r.boundingBox,u=Z(0,0,0),d=Z(0,0,0),f=Z(0,0,0),p=n.low??.7,m=n.cover??.5,h=n.seed??1;for(let e=0;e<i.count;e+=3){u.fromBufferAttribute(i,e),d.fromBufferAttribute(i,e+1),f.fromBufferAttribute(i,e+2);let t=(u.x+d.x+f.x)/3,r=(u.z+d.z+f.z)/3,g=d.sub(u).cross(f.sub(u)).normalize().y,_=!!n.moss&&Math.abs(g)>1-m+(y4(t*2.3+5,r*2.3,h)-.5)*.7&&g>0,v=.94+y4(e*.37,h*3.1,3)*.12;for(let t=e;t<e+3;t++){let e=_?v:v*U(p,1,(i.getY(t)-c.y)/(l.y-c.y||1)),n=_?s:o;a[t*3]=n.r*e,a[t*3+1]=n.g*e,a[t*3+2]=n.b*e}}return r.setAttribute(`color`,new fo(a,3)),r}function sw(e,t,n,r,i=2){let a=new rf(1,i);a.deleteAttribute(`uv`),a.deleteAttribute(`normal`);let o=E4(a,1e-4),s=o.getAttribute(`position`),c=Z(0,0,0),l=Array.from({length:8},()=>({n:Z(H(e,-1,1),H(e,-.6,1),H(e,-1,1)).normalize(),d:H(e,.6,.86)}));for(let e=0;e<s.count;e++){c.fromBufferAttribute(s,e);for(let{n:e,d:t}of l){let n=c.dot(e)-t;n>0&&c.addScaledVector(e,-n*.93)}s.setXYZ(e,c.x*t,c.y*n,c.z*r)}return o.rotateY(e()*.8-.4),o.computeVertexNormals(),o}function cw(e,t,n,r,i=.14,a=1){let o=new nu(e),s=new df(o,n,1,r),c=s.getAttribute(`position`),l=Z(0,0,0),u=Z(0,0,0);for(let e=0;e<=n;e++){o.getPointAt(e/n,l);let s=t(e/n);for(let t=0;t<=r;t++){let n=e*(r+1)+t,o=1+(y4(e*.55,t%r*1.3,a)-.5)*2*i;u.fromBufferAttribute(c,n).sub(l).multiplyScalar(s*o).add(l),c.setXYZ(n,u.x,u.y,u.z)}}return s.computeVertexNormals(),s}function lw(e,t,n,r){let i=t.clone().normalize(),a=Math.abs(i.y)>.8?Z(1,0,0):Z(0,1,0),o=new L().crossVectors(i,a).normalize(),s=new L().crossVectors(i,o);return[G(q(e,e.clone().addScaledVector(i,.04),n*.96,n*.7,10),rw),...Array.from({length:6},(t,a)=>{let c=a/6*6.28,l=e.clone().addScaledVector(o,Math.cos(c)*n*.6).addScaledVector(s,Math.sin(c)*n*.6);return G(q(l,l.clone().addScaledVector(i,H(r,.1,.34)*Math.min(1,n*4)),n*.3,.01,4),a%2?rw:aw(rw,.8))})]}function uw(e,t,n,r,i,a,o,s,c=.75){let l=[],u=new R(o),d=[];for(let o=0;o<r;o++){let f=o/r*6.28+s(),p=i*H(s,.75,1.15),m=Math.cos(f),h=Math.sin(f),g=(r,i)=>{let o=a*Math.sin(Math.PI*Math.min(1,r*.8+.2))*i,s=p*c*r;return[e+m*s-h*o,t+p*(r*1.25-r*r*c),n+h*s+m*o]};for(let e=0;e<3;e++){let n=e/3,r=(e+1)/3,i=e<2?[g(n,-1),g(n,1),g(r,1),g(n,-1),g(r,1),g(r,-1)]:[g(n,-1),g(n,1),g(1,0)];for(let e of i){l.push(...e);let n=U(.7,1.12,(e[1]-t)/(p*.6));d.push(u.r*n,u.g*n,u.b*n)}}}let f=new ts;return f.setAttribute(`position`,new z(l,3)),f.setAttribute(`normal`,new z(l.map((e,t)=>+(t%3==1)),3)),f.setAttribute(`color`,new z(d,3)),f.userData.flat=!0,f}function dw(e,t){let n=[],r=[],i=[],a=[],o=new wn,s=new wn,c=Z(0,0,1),l=Z(0,0,0);for(let{at:u,s:d,face:f,color:p}of e){o.setFromUnitVectors(c,f.clone().add(Z(H(t,-.4,.4),H(t,-.4,.4),H(t,-.4,.4))).normalize()).multiply(s.setFromAxisAngle(c,t()*6.28));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])l.set(e*d,t*d,0).applyQuaternion(o).add(u),n.push(l.x,l.y,l.z),r.push(f.x,f.y,f.z),i.push(e*.5+.5,t*.5+.5),a.push(p.r,p.g,p.b)}let u=new ts;for(let[e,t,o]of[[`position`,n,3],[`normal`,r,3],[`uv`,i,2],[`color`,a,3]])u.setAttribute(e,new z(t,o));return u}var fw=(e,t,n=1)=>new R(e.leaves[Math.floor(t()*e.leaves.length)]).lerp(new R(e.leafShade),1-n);function pw(e,t,n,r,i){return dw(Array.from({length:n},(a,o)=>{let s=1-2*(o+.5)/n,c=Math.sqrt(1-s*s),l=o*2.4+t,u=Z(Math.cos(l)*c,s,Math.sin(l)*c);return{at:e.clone().addScaledVector(u,t*H(i,.6,.95)),s:t*H(i,.45,.65),face:u,color:fw(r,i,g4(.55+s*.6))}}),i)}function mw(e,t,n,r,i,a){let o=[];for(let s=0;s<t;s++){let c=(s+H(a,.2,.8))/t,l=e(c).add(Z(0,0,H(a,-.12,.3))),u=n(c),d=r*1.05,f=Math.max(1,Math.round((l.y-u)/d));for(let e=0;e<f;e++){let t=(e+.5)/f,n=r*U(1,.55,t);o.push({at:Z(l.x+H(a,-.04,.04),U(l.y,u+n*1.2,t),l.z+H(a,-.05,.05)),s:n,face:Z(H(a,-.4,.4),.35,1).normalize(),color:i(t)})}}return dw(o,a)}function hw(e,t,n,r,i,a=.36){let o=new wn().setFromUnitVectors(Z(0,0,1),n.clone().normalize());for(let i of[-1,0,1])e.add(G(new uf(r,.05,6,18).applyQuaternion(o).translate(t.x+n.x*i*.08,t.y+n.y*i*.08,t.z+n.z*i*.08),`#f0dfae`,.75));for(let o=0;o<i;o++){let s=Math.abs(n.y)<.5,c=o-(i-1)/2,l=s?t.x+c*.21:t.x+Math.sin(c*.7)*r*1.05,u=s?t.z+r+.04:t.z+Math.cos(c*.7)*r*1.08;gw(e,l,t.y-(s?.02:.03),u,a)}}var gw=(e,t,n,r,i)=>{for(let a=0;a<3;a++)e.lit.push(G(K(.13,i/3+.015,.014,t+(a%2?.055:0),n-(a+.5)*i/3,r+a*.012),tw,.88))},_w=(e,t,n,r)=>Array.from({length:n+1},(i,a)=>{let o=U(e,t,a/n),[s,c]=r(o,a/n);return Z(o,s,c)}),vw=(e,t,n,r,i,a,o,s=t.rock)=>{for(let c=0;c<i;c++){let[i,l]=a(),u=H(n,...o);e.add(Q(sw(n,u,u*.75,u*.9,1).translate(i,r(i,l)+u*.3,l),iw(s,t.pathStone,n()*.4),{moss:t.moss,cover:.3,seed:c+1}))}},yw=e=>e()<.5?-1:1;function bw(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=[],f=a.length;for(let d=0;d<=n;d++){let f=U(e,t,d/n);for(let e of a){let t=U(r(f),i(f),e),n=c(e,f);l.push(f,s(f,t)+o,t),u.push(n.r,n.g,n.b)}}for(let e=0;e<n;e++)for(let t=0;t<f-1;t++){let n=e*f+t;d.push(n,n+f,n+1,n+1,n+f,n+f+1)}let p=new ts;p.setAttribute(`position`,new z(l,3)),p.setAttribute(`normal`,new z(l.map((e,t)=>+(t%3==1)),3)),p.setAttribute(`color`,new z(u,3)),p.setIndex(d);let m=p.toNonIndexed();return m.userData.flat=!0,m}var xw=[(e,t,n,r,i,a)=>{let o=r+3.6,s=e=>Math.sin(e*.7+a)*.1,c=e=>(.5+y4(e*.8,a,4)*.16)*(.2+.8*W(o,o-1.5,Math.abs(e))),l=(e,t)=>(y4(e*1.9+t*9,a,6)-.5)*.3;e.add(bw(-o,o,44,e=>s(e)+c(e)+.24+l(e,1),e=>s(e)-c(e)-.24+l(e,2),[0,.15,.85,1],.035,i,e=>iw(t.path,t.rock,.35).multiplyScalar(e===0||e===1?.72:.5))),e.water.push(bw(-o,o,44,e=>s(e)+c(e)+l(e,1)*.4,e=>s(e)-c(e)+l(e,2)*.4,[0,.25,.75,1],.075,i,e=>new R(e===0||e===1?0:1,1,1)));for(let a of[-1,1])for(let l=0;l<17;l++){let u=U(-o,o,(l+n())/17),d=s(u)+a*(c(u)+H(n,.02,.2)),f=Math.abs(u)>r?H(n,.16,.36):H(n,.1,.2);e.add(Q(sw(n,f*1.25,f*.8,f,1).translate(u,i(u,d)+f*.25,d),iw(t.rock,t.pathStone,n()*.6),{moss:t.moss,cover:Math.abs(u)>r?.45:.18,seed:l}))}for(let a=0;a<4;a++){let a=H(n,-r,r),o=s(a)+H(n,-.3,.3);e.add(Q(sw(n,.17,.12,.14,1).translate(a,i(a,o)+.07,o),aw(t.rock,.8)))}for(let a of[-1,1])for(let c=0;c<7;c++){let l=a*H(n,r+.6,o),u=s(l)+yw(n)*H(n,.5,.95),d=i(l,u);if(e.add(uw(l,d,u,7,H(n,.8,1.25),.035,iw(t.grass[c%t.grass.length],t.bambooLeaf,.5),n,.32)),c%2)for(let r of[-.09,.08]){let i=H(n,1,1.4);e.add(G(q(Z(l+r,d,u),Z(l+r*2.2,d+i,u),.013,.01,4),t.bambooLeaf),G(new hl(.042,.17,3,7).translate(l+r*2.2,d+i,u),aw(ow(t),.85)))}}},(e,t,n,r,i,a)=>{let o=r+2.9,s=e=>W(o,o-1.6,Math.abs(e)),c=(e,t)=>(y4(e*2.6+t*31,a,8)-.5)*.34,l=e=>(.58+c(e,1))*s(e),u=e=>(-.62+c(e,2))*s(e),d=iw(t.bark,t.path,.35),f=new R(`#150f20`);for(let n of[1,-1])e.add(bw(-o,o,70,e=>n>0?l(e)+.17*s(e):u(e)+.03,e=>n>0?l(e)-.03:u(e)-.13*s(e),[0,1],.085,i,()=>aw(t.path,.68)));e.lit.push(bw(-o,o,70,l,u,[0,.5,.52,.72,.74,.9,.91,1],.09,i,(e,n)=>e<.51?f:e<.73?f.clone().lerp(d,.34):e<.905?aw(d,.6+y4(n*3,1,a)*.2):aw(iw(d,t.path,.5),.8)));for(let r of[-1,1])for(let a=0;a<15;a++){let s=U(-o+.8,o-.8,(a+H(n,.1,.9))/15),c=(r>0?l(s)+.12:u(s)-.12)+H(n,-.04,.1)*r,d=H(n,.2,.34),f=r*H(n,.12,.42);e.add(Q(new _l(d*.88,d,H(n,.09,.15),6).rotateY(n()*6).rotateX(f).rotateZ(H(n,-.2,.2)).translate(s,i(s,c)+H(n,.05,.11),c),iw(t.pathStone,t.path,n()*.5),{low:.6}))}vw(e,t,n,i,10,()=>[H(n,-o,o),yw(n)*H(n,.75,1)],[.07,.14]);for(let a of[-1,1])for(let s=0;s<3;s++){let c=a*H(n,r+.4,o),l=.75*yw(n);e.add(uw(c,i(c,l),l,8,.5,.05,t.grass[s%t.grass.length],n))}for(let a=0;a<5;a++){let a=H(n,-r,r),o=u(a),s=i(a,o);e.add(Q(cw([Z(a,s+.02,o-.35),Z(a+.05,s+.1,o-.05),Z(a+H(n,-.2,.2),s+.08,o+.2),Z(a+H(n,-.3,.3),s+.06,o+.34)],e=>.04*(1-e)+.008,6,5),ow(t)))}},(e,t,n,r,i,a)=>{let o=a%2?1:-1,s=o*(r+1.9),c=i(s,-.2),l=ow(t),u={moss:t.moss,cover:.2,low:.5};e.add(Q(cw([Z(s,c-.4,-.2),Z(s+o*.1,c+.9,-.2),Z(s+o*.45,c+2,-.3),Z(s+o*.35,c+3.1,-.2)],e=>.85*(1-e)**2.2+.36,14,12,.16,a),l,u));for(let[r,i,a]of[[1.9,Z(1.3,3.2,.4),.17],[2.3,Z(-.35,3.6,-.6),.14],[2.8,Z(.6,4.1,.3),.2]]){let u=Z(s+o*i.x,c+i.y,i.z);e.add(Q(cw([Z(s+o*.4,c+r,-.25),Z(s+o*(.4+i.x)/2,c+(r+i.y)/2+.1,i.z/2),u],e=>a*(1-e*.7),6,7),l)),e.leaf.push(pw(u.clone().add(Z(0,.25,0)),.95,34,t,n))}for(let t=0;t<7;t++){let c=U(-.62,.62,(t+.5)/7),d=r*2+H(n,2.3,3.7),f=H(n,.17,.26),p=n()*6,m=n()<.4?-.8:.9,h=H(n,.12,.24),g=_w(s-o*.3,s-o*d,18,(e,t)=>{let n=U(c*.5-.1,c*m,W(0,.9,t))+(Math.sin(e*2.3+p)*.13+Math.sin(e*.9+p*2)*.12)*W(0,.2,t);return[i(e,n)+.55*(1-W(0,.16,t))+h*(.5+.8*Math.sin(e*1.9+p))*(1-t*.45)-.02,n]});e.add(Q(cw(g,e=>f*(1-e*.6)+.02,38,7,.24,a+t),iw(l,`#d09a6a`,t%3*.2),{...u,seed:t}))}for(let a=0;a<6;a++){let a=s-o*H(n,.6,r*2+1.4),c=yw(n)*H(n,.55,.8);Math.abs(a)>r-.6&&e.add(uw(a,i(a,c),c,8,.5,.06,iw(t.bambooLeaf,t.moss,.4),n))}},(e,t,n,r,i,a)=>{let o=a%2?-1:1,s=r+2.1,c=ow(t),l=Z(-o*s,i(-o*s,.05)+.3,.05),u=e=>i(e,0)+U(.2,.06,W(-s,s,e*o)),d=[l,..._w(-o*(r+.4),o*s,6,e=>[u(e),Math.sin(e*.5+a)*.08])],f=d.at(-1);e.add(Q(cw(d,e=>U(.4,.31,e)+.3*(1-W(0,.12,e)),34,13,.08,a),c,{moss:t.moss,cover:.42,low:.55,seed:a}),...lw(f,Z(o,.1,0),.27,n)),e.add(Q(sw(n,.34,.75,.8,2).translate(l.x-o*.05,l.y+.2,l.z),iw(t.bark,t.path,.3),{low:.6}));for(let t=0;t<13;t++){let r=t/13*6.28+n()*.3,a=H(n,.8,1.25),s=Math.sin(r)*a+.2,u=Z(l.x-o*H(n,.15,.7),Math.max(i(l.x,0)-.05,l.y+s),l.z+Math.cos(r)*a*.85),d=l.clone().lerp(u,.55).add(Z(o*.12,.06,0));e.add(Q(cw([l.clone().add(Z(0,.3,0)),d,u],e=>.17*(1-e)+.025,6,6,.2,t),aw(c,.92)))}for(let t=0;t<6;t++){let t=o*H(n,r+.5,s+.7),a=Z(Math.min(s,Math.abs(t))*o,u(t)+.15,0),l=Z(t+o*H(n,.4,1.5),i(t,0)+H(n,.25,.8),H(n,-1.1,1.1));e.add(Q(cw([a,a.clone().lerp(l,.5).add(Z(0,.15,0)),l],e=>.11*(1-e)+.025,5,6),c))}for(let[t,n]of[[-r*.45,.4],[r*.3,-.25]]){let r=Z(t,u(t)+.22,.12);e.add(Q(q(r,r.clone().add(Z(n*.4,.13,.3)),.1,.075,8),c),G(q(r.clone().add(Z(n*.4,.13,.3)),r.clone().add(Z(n*.41,.135,.315)),.07,.07,8),rw))}for(let i=0;i<9;i++){let i=H(n,-r,r),a=H(n,.06,.11);e.add(G(new lf(a,8,4,0,6.28,0,1.6).scale(1,.55,1).translate(i,u(i)+H(n,.05,.16),.32),iw(`#f4d9a4`,t.leaves[0],.25),.8))}for(let a=0;a<8;a++){let o=U(-s,s,(a+n())/8),c=a%2?.45:-.45;e.add(uw(o,i(o,c),c,7,Math.abs(o)>r?.6:.3,.05,iw(t.bambooLeaf,t.moss,.4),n))}},(e,t,n,r,i,a)=>{let o=r+3.4,s=e=>.45+.75*W(r-.1,r+1.3,Math.abs(e))*(.85+y4(e,a,5)*.4);for(let a=0;a<4;a++)for(let c=-o+a%2*.18;c<o;){let o=H(n,.44,.84),l=c+o/2,u=a*.25,d=Math.abs(l)<r+.2;if(c+=o,u+.16>s(l)||d&&a===1&&n()<.35)continue;let f=d?H(n,-.16,.16):H(n,-.04,.04),p=sw(n,o*.56,.17,.32-a*.015,1).rotateX(d?H(n,-.25,.25):0).rotateZ(d?H(n,-.16,.16):0);e.add(Q(p.translate(l,i(l,0)+u+.1,f),iw(t.rock,`#efe4d2`,H(n,.1,.5)),{moss:t.moss,cover:d?.2:.42,seed:a*9+Math.round(c*5),low:.75}))}vw(e,t,n,i,16,()=>[H(n,-r-.5,r+.5),yw(n)*H(n,.32,.66)],[.09,.2],iw(t.rock,t.pathStone,.5));for(let a=0;a<8;a++){let s=yw(n)*H(n,r+.2,o),c=yw(n)*.36;e.add(uw(s,i(s,c),c,7,H(n,.45,.75),.05,iw(t.grass[a%t.grass.length],t.bambooLeaf,.4),n))}for(let a of[-1,1])e.leaf.push(mw(e=>Z(a*U(r+1.2,o-.2,e),i(a*o,0)+1.15,.24),6,e=>i(a*o,0)+.45+e*.2,.17,e=>fw(t,n,.95-e*.3),n))}],Sw=.93,Cw=(e,t,n=.9600000000000001)=>{let r=e.getAttribute(`position`);for(let e=0;e<r.count;e++)Math.abs(r.getX(e))<t+.25&&r.getY(e)<n&&r.setY(e,n+(n-r.getY(e))*-.03+.03);return e.computeVertexNormals(),e},ww=(e,t)=>n=>iw(iw(e.moss,e.bambooLeaf,.45+t()*.3),e.groundDark,n*.4),Tw=[(e,t,n,r,i,a)=>{let o=a%2?1:-1,s=ow(t),c=-o*(r+2.7),l=o*(r+1.7),u=i(c,0),d=Z(c,u+.95,.1),f=e=>1.5+.14*((e*o+r)/(2*r)),p=[d,Z(-o*(r+1.2),1.36,.05),..._w(-o*r,o*r,4,e=>[f(e)+Math.sin(e*1.1)*.04,Math.sin(e*.8)*.07]),Z(l,2,-.1),Z(o*(r+3.3),2.35,-.35)],m=p.at(-1);e.add(Q(cw(p,e=>U(.4,.3,e)+.36*(1-W(0,.14,e)),36,13,.1,a),s,{moss:t.moss,cover:.45,low:.5,seed:a})),e.add(Q(sw(n,1.25,1.25,1.1,3).translate(l+o*.15,i(l,0)+.65,-.1),t.rock,{moss:t.moss,cover:.35,low:.6,seed:a})),vw(e,t,n,i,6,()=>[l+o*H(n,-.9,1.6),yw(n)*H(n,.8,1.3)],[.16,.36]),e.add(Q(sw(n,.45,1.3,1.2,2).translate(c-o*.05,u+1.05,.1),iw(t.bark,t.path,.28),{low:.55}));for(let t=0;t<15;t++){let r=t/15*6.28+n()*.3,i=H(n,1.5,2.3),a=Z(c-o*H(n,.1,.9),Math.max(u-.05,u+1.05+Math.sin(r)*i),.1+Math.cos(r)*i*.75);e.add(Q(cw([d,d.clone().lerp(a,.5).add(Z(o*.2,.1,0)),a],e=>.22*(1-e)+.03,7,6,.22,t),aw(s,.9)))}for(let i=0;i<6;i++){let i=Z(o*H(n,r+1.6,r+2.8),2.15,-.2),a=i.clone().add(Z(o*H(n,-.2,1.1),H(n,-.4,1.3),H(n,-1.4,1.2)));e.add(Q(cw([i,i.clone().lerp(a,.5).add(Z(0,.2,0)),a],e=>.12*(1-e)+.03,5,6),s)),e.leaf.push(pw(a,H(n,.7,.9),26,t,n))}e.leaf.push(pw(m.clone().add(Z(0,.45,0)),1.05,34,t,n)),e.leaf.push(mw(e=>{let t=o*U(-r-.6,r+.3,e);return Z(t,f(t)+.1,.3)},52,()=>.9500000000000001+n()*n()*.35,.21,e=>n()<.3?fw(t,n):ww(t,n)(e),n));for(let t of[-.62,.12,.6]){let i=o*r*t,a=Z(i+.15,f(i)+H(n,.4,.55),H(n,.1,.3));e.add(Q(q(Z(i,f(i)+.2,0),a,.1,.055,7),s),...lw(a,Z(.15,1,.1),.06,n))}hw(e,Z(-o*r*.25,f(-o*r*.25),.02),Z(1,.05*o,0),.4,3,.44)},(e,t,n,r,i,a)=>{let o=()=>iw(t.rock,`#efe4d2`,n()*.35),s=e=>({moss:t.moss,cover:.4,low:.5,seed:a+e}),c=sw(n,r+2.2,.5,.95,5);{let e=c.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getX(t),r=y4(n*1.1,e.getZ(t)*1.6,a)-.5;e.setY(t,e.getY(t)*(1.05+r*.5)+.12*Math.cos(n*.5)+r*.12),e.setZ(t,e.getZ(t)*(1+r*.5))}}e.add(Q(Cw(c.rotateY(-.02).translate(0,1.36,0),r),iw(t.rock,`#efe4d2`,.18),s(0)));for(let[t,i]of[[-r*.62,.75],[r*.2,.5],[r*.75,.85]])e.add(Q(sw(n,i,.26,.5,2).translate(t,1.66,H(n,-.15,.1)),o(),s(t)));for(let c of[-1,1]){let l=r+1.45,u=i(c*l,0),d=c===(a%2?1:-1)?1.12:.95;for(let[t,i,a,f,p]of[[.1,.5,1.2,1.1,1.15],[.35,1.7*d,1.05,.95*d,.9],[.7,2.6*d,.62,.75*d,.6],[1.5,.4,.95,.85,1]]){let d=sw(n,a,f,p,2).translate(c*(l+t),u+i,H(n,-.12,.12)),m=d.getAttribute(`position`);for(let e=0;e<m.count;e++)m.getX(e)*c<r+.2&&m.setX(e,c*(r+.2));d.computeVertexNormals(),e.add(Q(d,o(),s(t*9)))}e.leaf.push(mw(e=>Z(c*U(r+.35,r+2.1,e),u+2.4*d-e*.4,.85),7,()=>u+H(n,.5,1.5),.26,ww(t,n),n));for(let a=0;a<3;a++){let a=c*(r+H(n,.7,2.6)),o=H(n,1,1.3);e.add(uw(a,i(a,o),o,9,.7,.07,iw(t.bambooLeaf,t.moss,.4),n))}let f=Z(c*(l+.5),u+3.05*d,0);e.add(Q(cw([f.clone().add(Z(0,-.5,0)),f,f.clone().add(Z(-c*.35,.5,.2))],e=>.1*(1-e)+.03,5,6),ow(t))),e.leaf.push(pw(f.clone().add(Z(-c*.3,.55,.2)),.55,24,t,n))}e.leaf.push(mw(e=>Z(U(-r-.2,r+.2,e),1.62,.78),26,()=>.9700000000000001+n()*n()*.6,.22,ww(t,n),n));for(let i=0;i<4;i++){let i=H(n,-r,r);e.add(uw(i,1.82,.1,7,.36,.05,iw(t.bambooLeaf,t.moss,.3),n))}},(e,t,n,r,i,a)=>{let o=a%2?1:-1,s=iw(t.wood,`#cf4030`,.55),c={low:.62,moss:t.moss,cover:.2,seed:a},l=-o*(r+.75),u=o*(r+.85),d=i(l,0),f=i(u,0);e.add(Q(q(Z(l,d-.2,0),Z(l-o*.22,d+3.3,-.05),.25,.2,12),s,{low:.6}),Q(n3(.42,.36,.45,l,d+.12,0,9),t.pathStone,c),G(n3(.26,.26,.16,l-o*.22,d+3.34,-.05),aw(t.roof,.75))),e.add(Q(q(Z(u,f-.2,0),Z(u+o*.06,f+.85,0),.25,.23,12),s,{low:.6}),...lw(Z(u+o*.06,f+.85,0),Z(0,1,0),.23,n),Q(n3(.42,.36,.45,u,f+.12,0,9),t.pathStone,c));let p=Z(u+o*.7,i(u+o,1)+.25,1),m=Z(u+o*2.9,i(u+o*2.9,1.7)+.2,1.7);e.add(Q(q(p,m,.23,.2,12),s,{low:.6,moss:t.moss,cover:.3}),...lw(p,Z(-o,.1,-.4),.22,n));let h=(t,n,r,i,a,o,s,c,l=0)=>{for(let u=0;u<9;u++){let d=e=>Z(U(t,r,e),U(n,i,e)+l*(2*e-1)**2,s),f=d(u/9),p=d((u+1)/9);e.add(Q(new ml(f.distanceTo(p)+.03,a,o).rotateZ(Math.atan2((p.y-f.y)*Math.sign(p.x-f.x),Math.abs(p.x-f.x))).translate((f.x+p.x)/2,(f.y+p.y)/2,s),c,{low:.82}))}},g=l-+o,_=u+o*1.5;h(g,2.05,_,1.5,.34,.4,.05,s,.2),h(g-o*.15,2.29,_+o*.15,1.74,.13,.58,.05,aw(t.roof,.8),.22),h(l-o*.5,1.26,u+o*.75,1.13,.24,.2,-.12,aw(s,.85));for(let[r,a,s]of[[.7,-.5,.6],[1.5,.1,.72],[2.3,-.4,.5],[1.2,.8,.35]]){let l=u+o*r;e.add(Q(sw(n,s*1.15,s,s,2).translate(l,i(l,a)+s*.6,a),iw(t.rock,t.pathStone,n()*.5),{...c,cover:.35}))}e.add(G(r3(2.6,1.9,.75,.6,.3).rotateZ(-o*.42).rotateY(.3).translate(u+o*2.3,i(u+o*2.3,0)+1.15,-.5),t.roof,.7));for(let r=0;r<9;r++){let r=u+o*H(n,-.1,3),a=H(n,.6,1.5);e.add(G(new _l(.1,.1,.28,7,1,!0,0,3.1).rotateZ(Math.PI/2).rotateY(n()*6).translate(r,i(r,a)+.06,a),aw(t.roof,H(n,.8,1.05))))}let v=_w(-r-.3,r+.3,12,(e,t)=>[U(o>0?1.82:1.42,o>0?1.42:1.82,t)-.3*Math.sin(t*Math.PI)**.8,.32]);e.add(G(cw(v,()=>.065,36,7,.3,a),`#f0dfae`,.8));let y=new nu(v);for(let t=0;t<9;t++){let n=y.getPointAt((t+.7)/9.4);gw(e,n.x,n.y-.03,n.z+.03,Math.min(.42,n.y-.05-Sw))}e.leaf.push(mw(e=>Z(l-o*.1+H(n,-.2,.2),d+U(1.2,3.1,e),.24),9,e=>d+U(.6,2.3,e),.17,ww(t,n),n));for(let r=0;r<6;r++){let a=(r%2?l:u)+H(n,.1,1.8)*(r%2?-o:o),s=H(n,.4,1.2);e.add(uw(a,i(a,s),s,8,.6,.05,t.grass[r%t.grass.length],n))}},(e,t,n,r,i,a)=>{let o=a%2?1:-1,s=-o*(r+1.6),c=i(s,0),l=ow(t),u={moss:t.moss,cover:.28,low:.6,seed:a},d=Z(s+o*.35,c+3.1,-.3);e.add(Q(cw([Z(s-o*.2,c-.4,0),Z(s,c+.7,.05),Z(s-o*.25,c+1.6,-.1),d],e=>.75*(1-e)**2.4+.3,16,12,.2,a),l,u));for(let t=0;t<7;t++){let a=t/7*6.28+.3,d=H(n,.9,1.5),f=s+Math.cos(a)*d,p=Math.sin(a)*d;f*-o<r+.3||e.add(Q(cw([Z(s,c+.45,0),Z((s+f)/2,i(f,p)+.28,p/2),Z(f,i(f,p)-.05,p)],e=>.2*(1-e)+.04,6,6),l,u))}let f=o*(r+1.6),p=e=>1.6+.13*Math.sin(e*1.3+a)+.12*W(r,r+1.6,Math.abs(e)),m=[Z(s-o*.1,c+1.5,-.05),..._w(-o*(r+.4),o*(r+.3),7,e=>[p(e),Math.sin(e*.9+a)*.12]),Z(f,p(f)-.1,.1)];e.add(Q(cw(m,e=>U(.32,.14,e),40,9,.24,a+2),l,{...u,cover:.36}));let h=o*(r+.95),g=i(h,0);for(let n of[-.32,.32])e.add(Q(q(Z(h+n,g-.1,n*.8),Z(h-n*.35,p(h)+.18,-n*.2),.07,.06,7),iw(t.wood,`#a8714f`,.7),{low:.7}));e.add(G(new uf(.13,.045,6,12).rotateX(1.4).translate(h,p(h)-.06,0),`#f0dfae`,.8));let _=e=>{let r=fw(t,n,1);return e<.35?iw(r,t.leafShade,.12):e>.75?iw(r,`#ffffff`,.12):r};e.leaf.push(mw(e=>{let t=o*U(-r-.5,r+1.2,e);return Z(t,p(t)+.05,.12)},48,()=>.9500000000000001+n()*n()*.3,.27,_,n),mw(e=>{let t=o*U(-r-.4,r+1.1,e);return Z(t,p(t)+.12,-.3)},26,()=>1.03+n()*.2,.28,_,n));for(let[r,i,a,u]of[[.2,3.7,-.2,1.05],[-1.1,3.2,.3,.95],[1.2,3.1,-.6,.8],[-.5,3.1,-1.1,.8]]){let f=Z(s+o*r,c+i,a);e.add(Q(cw([d.clone().add(Z(0,-.8,0)),d.clone().lerp(f,.6),f],e=>.15*(1-e)+.03,5,6),l)),e.leaf.push(pw(f,u,30,t,n))}e.leaf.push(mw(e=>Z(s-o*U(-.9,1.7,e),c+3,.7),9,()=>c+H(n,1.6,2.3),.26,_,n));for(let a=0;a<5;a++){let o=s+H(n,-1,.9),c=H(n,.8,1.4);Math.abs(o)>r&&e.add(uw(o,i(o,c),c,8,.55,.05,t.grass[a%t.grass.length],n))}hw(e,Z(s+o*.02,c+.95,.03),Z(0,1,0),.5,3,.4)}],Ew=e=>(e.userData.flat=!0,e),eT=(e,t,n,r,i,a)=>{let o=iw(t.pathStone,t.rock,.3),s=e=>e.scale(a,a,a).translate(n,r,i),c=t=>e.add(s(t));c(Q(new af([[0,.74],[.2,.72],[.33,.58],[.37,.3],[.4,0],[0,0]].map(([e,t])=>new I(e,t)),16),o,{low:.7})),c(G(new lf(.28,16,12).scale(1,1.02,.95).translate(0,.93,0),o,.88)),c(G(new lf(.3,16,7,0,6.29,0,1.3).translate(0,.95,-.02),ew,.8)),c(G(new uf(.285,.035,6,18).rotateX(Math.PI/2).translate(0,1.02,-.02),aw(ew,.8))),c(G(new _l(.24,.43,.34,14,1,!0,-1.1,2.2).translate(0,.56,.03),ew,.8)),c(G(new uf(.24,.04,6,16).rotateX(Math.PI/2).translate(0,.72,0),aw(ew,.85)));for(let e of[-1,1])c(Ew(G(new uf(.05,.014,5,8,Math.PI).rotateZ(Math.PI).translate(e*.105,.94,.258),`#3a2d3f`)));c(Ew(G(new uf(.045,.012,5,8,Math.PI).rotateZ(Math.PI).translate(0,.86,.268),`#5a4a55`)));for(let e of[-1,1])c(Ew(G(new lf(.04,8,6).scale(1,.7,.4).translate(e*.17,.86,.215),`#e8a59a`)))},tT=[(e,t,n,r,i,a)=>{e.add(Q(sw(n,.93,1.02,.84,3).rotateZ(-.12).translate(.02,.6,-.05),iw(t.rock,`#efe4d2`,.22),{moss:t.moss,cover:.42,low:.55,seed:a}),Q(sw(n,.42,.42,.4,2).translate(-.4,.2,.5),t.rock,{moss:t.moss,cover:.4,low:.6,seed:4}),Q(sw(n,.3,.26,.3,2).translate(.48,.12,.5),iw(t.rock,t.pathStone,.5),{moss:t.moss,cover:.25,low:.6}));for(let[r,i,a,o]of[[.08,.05,.72,.62],[-.55,.3,.42,.5],[.6,.2,.3,.5],[-.05,1.42,0,.42],[.3,1.2,.2,.32]])e.add(uw(r,i,a,9,o,.06,iw(t.bambooLeaf,t.moss,.3),n,.6));for(let r=0;r<5;r++)e.add(G(new lf(.035,6,5).translate(H(n,-.5,.5),H(n,.08,.16),H(n,.62,.8)),t.leaves[r%t.leaves.length]))},(e,t,n,r,i,a)=>{let o=ow(t),s={moss:t.moss,cover:.3,low:.55,seed:a},c=yw(n);e.add(Q(cw([Z(0,-.3,0),Z(c*.05,.4,0),Z(-c*.22,1,.05),Z(c*.05,1.5,0),Z(c*.12,1.75,0)],e=>(.42*(1-e)**2+.24)*Math.min(1,(1-e)*3+.2),18,12,.26,a),o,s));for(let t=0;t<9;t++){let r=t/9*6.28+n()*.3,i=H(n,.62,.8),a=Math.cos(r)*i,c=Math.sin(r)*i;e.add(Q(cw([Z(Math.cos(r)*.2,.5,Math.sin(r)*.2),Z(a*.62,.22,c*.62),Z(a,-.03,c)],e=>.16*(1-e)+.04,7,6,.2,t),o,s))}for(let[r,i,a,l]of[[.55,1.95,.05,.3],[-.5,1.75,.15,.27],[.05,2.1,-.25,.33]]){let u=Z(c*r,i,a);e.add(Q(cw([Z(c*.06,1.45,0),Z(c*r*.7,i-.35,a*.6),u],e=>.13*(1-e)+.035,6,7,.2),o,s)),e.leaf.push(pw(u,l,24,t,n))}hw(e,Z(-c*.08,.72,.02),Z(0,1,0),.4,3,.36);for(let r=0;r<4;r++){let r=H(n,.3,2.8);e.add(uw(Math.cos(r)*.62,0,Math.sin(r)*.62,7,.36,.05,iw(t.bambooLeaf,t.moss,.35),n))}},(e,t,n,r,i,a)=>{for(let[r,i,o,s,c,l,u]of[[-.3,.3,.05,.5,.44,.52,.3],[.36,.26,.1,.46,.4,.46,-.35],[.05,.25,-.4,.55,.4,.4,.1],[-.08,.74,-.12,.52,.36,.44,.35],[.34,.68,-.2,.5,.3,.44,-.5],[.02,1.06,-.12,.4,.36,.36,.25],[-.4,.12,.6,.24,.2,.2,0],[.3,.1,.64,.2,.17,.18,0],[.66,.08,-.35,.16,.16,.18,0]])e.add(Q(sw(n,s,c,l,2).rotateZ(u).translate(r,i,o),iw(t.rock,`#efe4d2`,H(n,.1,.5)),{moss:t.moss,cover:i>1?.35:.16,low:.55,seed:a+r*9}));let o=Z(-.55,1.35,.3);e.add(Q(cw([Z(.45,.5,.42),Z(-.05,.85,.5),o],e=>.055*(1-e)+.02,6,6),ow(t))),e.leaf.push(pw(o,.3,22,t,n));for(let r=0;r<10;r++){let i=r/10*6.28,a=H(n,.05,.1);e.add(Q(sw(n,a,a,a,0).translate(Math.cos(i)*.74,a*.4,Math.sin(i)*.82),t.pathStone))}},(e,t,n)=>{let r=iw(t.wood,`#a8714f`,.65),i=aw(r,.8),a=(n,i,a,o,s)=>{let c=[G(new uf(.46,.055,7,20),aw(t.bark,.8)),G(new uf(.4,.03,5,18),r),G(n3(.1,.1,.16,0,0,0).rotateX(Math.PI/2),nw),...Array.from({length:4},(e,t)=>G(K(.84,.055,.05).rotateZ(t*Math.PI/4),r))];e.add(...c.map(e=>e.rotateX(o).rotateY(s).translate(n,i,a)))},o=Array.from({length:5},(e,t)=>G(K(1.3,.05,.16,0,0,(t-2)*.18),t%2?r:i));for(let e of[-.46,.46]){o.push(G(K(1.3,.13,.05,0,.32,e),r));for(let t=0;t<6;t++)o.push(G(K(.06,.36,.05,(t-2.5)*.25,.17,e),i))}o.push(G(K(.05,.36,.9,.64,.17,0),i));for(let[e,t,n]of[[-.2,.05,.31],[.3,-.1,.33],[.06,-.22,.27]])o.push(G(new lf(n,13,9).translate(e,.32+n*.35,t),`#e9d6a6`,.7),G(new lf(n*.34,8,6).translate(e,.36+n*1.3,t),`#e9d6a6`),G(new uf(n*.36,.035,6,12).rotateX(Math.PI/2).translate(e,.33+n*1.15,t),ew));e.add(...o.map(e=>e.rotateZ(-.24).translate(0,.62,-.1))),a(-.2,.5,.45,0,0),a(.38,.22,.66,-1.05,.3),e.add(G(q(Z(-.55,.78,.2),Z(-.8,.95,.45),.04,.035,6),r));let s=(n,r,i,a)=>{e.add(...Array.from({length:6},(e,o)=>G(new lf(a*.62,8,7).scale(.75,1,.75).translate(Math.cos(o*1.047)*a*.45,0,Math.sin(o*1.047)*a*.45).translate(n,r,i),iw(`#ef8a2c`,t.leaves[1],.25),.7)),G(q(Z(n,r+a*.5,i),Z(n+.03,r+a*.9,i),.03,.02,5),t.bambooLeaf))};s(-.52,.13,.7,.21),s(.12,.1,.82,.16),s(-.2,.08,.92,.13)},(e,t,n)=>{e.add(Q(new _l(.78,.84,.24,9).translate(0,.08,0),t.rock,{moss:t.moss,cover:.22,low:.7}),Q(new _l(.6,.66,.2,9).translate(0,.28,-.08),t.pathStone,{moss:t.moss,cover:.12,low:.8})),eT(e,t,0,.36,-.12,1.12),eT(e,t,-.52,.18,.22,.56),eT(e,t,.52,.18,.2,.62);for(let[t,n]of[[-.12,.5],[0,.56],[.12,.5],[0,.48]])e.add(G(new lf(.065,9,7).translate(t,t===0&&n<.5?.35:.25,n),`#f39a2e`,.8));for(let t of[-1,1])e.add(G(n3(.05,.045,.12,t*.28,.26,.56,8),`#fbf3df`)),e.lit.push(G(new lf(.03,6,6).scale(1,1.7,1).translate(t*.28,.37,.56),`#ffd97a`));for(let r=0;r<3;r++)e.add(uw(H(n,-.7,.7),0,H(n,.66,.78),6,.3,.04,t.grass[r],n));e.add(G(q(Z(.66,.15,.4),Z(.7,.95,.42),.014,.012,5),rw));for(let t=0;t<4;t++)e.lit.push(G(new gl(.13,3).translate(.09,.03,0).rotateZ(t*Math.PI/2).translate(.7,.95,.45),t%2?ew:tw))}],nT={jump:xw,slide:Tw,around:tT},rT={jump:xw.length,slide:Tw.length,around:tT.length},iT,aT=e=>{let t=e=>{let t=new R(e);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`};return l4({vertexColors:!0,side:2,key:`brook${e.label}`,fragmentColor:`
  float edge = vColor.r, n = vfbm(vec2(vWPos.x*.8 - uTime*1.1, vWPos.z*2.4)), n2 = vfbm(vec2(vWPos.x*.6 - uTime*.8, vWPos.z*3.4)+30.);
  vec3 w = mix(${t(e.waterLight)}, ${t(e.waterDeep)}, smoothstep(.1,.75,edge)); w = mix(w, ${t(e.waterLight)}, smoothstep(.52,.55,n)*.5);
  float foam = smoothstep(.61,.63,n2) + 1.-smoothstep(.10,.16,edge + (n-.5)*.3);
  diffuseColor.rgb = mix(w, vec3(1.), clamp(foam,0.,1.)*.8);`})};function oT(e,t,n,r,i=()=>0){let a=Math.abs(Math.floor(n)),o=new EC,s=new Ci;if(nT[e][a%rT[e]](o,t,h4(a*31+7),r,i,a),e===`around`){let e=[...o.solid,...o.leaf,...o.lit],t=Math.max(...e.map(e=>(e.computeBoundingBox(),Math.max(-e.boundingBox.min.x,e.boundingBox.max.x))));if(t>.88)for(let n of e)n.scale(.88/t,1,1)}let c=(e,t,n,r=!1)=>{if(!e.length)return;if(!r)for(let t of e)t.deleteAttribute(`uv`);let i=new ic(t3(e),t());i.castShadow=n,s.add(i)};return c(o.solid,()=>l4({vertexColors:!0,side:2,rim:.22,fade:!0,key:`char2`}),!0),c(o.solid.filter(e=>!e.userData.flat),()=>u4(.02,void 0,!0),!1),c(o.leaf,()=>l4({...typeof document>`u`?{}:{map:iT??=yC(`maple`)},alphaTest:.5,side:2,vertexColors:!0,sway:.012,softNormals:!0,fade:!0,key:`leaf`}),!0,!0),c(o.water,()=>aT(t),!1),c(o.lit,()=>a4(new ps({vertexColors:!0,side:2})),!1),s}var sT=.95,cT=.8,lT=.5,uT=.18,dT={ahead:3.2,side:1.8},fT=1.25,pT=e=>e!==`jump`&&e!==`slide`&&e!==`around`,mT=(e,t,n)=>t>1?(e?.5:-.5)*n:0;function hT(e,t,n,r,i=0){return e===`jump`||e===`slide`?[0]:pT(e)?[t*r*(n>1?.5:.58)+i*.5]:n===1?t===0?[i*.6]:[t*.3+i*.25,t*2.1+i*.25]:t===0?[-r*.43+i*.08,r*.43+i*.08]:[t<0?-r*.75:-r*.28,t<0?r*.28:r*.75].map(e=>e+i*.08)}var gT=class{spec;shapes;m;x=[];done=new Set;beaten=!1;s;constructor(e,t,n){this.spec=e,this.shapes=t,this.m=n,this.s=e.s}get what(){return this.spec.what}blocks(e){return this.what===`jump`||this.what===`slide`||this.x.some(t=>Math.abs(t-e)<(this.m?lT:cT)+uT)}},_T=class{land;fx;things;players=1;half;constructor(e,t,n,r,i,a){this.land=t,this.fx=i,this.half=t.level.pathWidth-.2;let o=e=>{let n=t.footing(e),r=t.trail.heading(e);return(e,i)=>t.height(n.x-r.z*e-r.x*i,n.z+r.x*e-r.z*i)-n.y};this.things=e.map((e,i)=>{if(pT(e.what))return new gT(e,[],lS(e.what,r,a+40+i,i));let s=e.what,c=Array.from({length:s===`around`?2:1},(r,c)=>oT(s,n,a*101+i*7+c*3,t.level.pathWidth,s===`around`?void 0:o(e.s)));return r.add(...c),new gT(e,c,null)}),this.lay(1)}lay(e){this.players=e;for(let e of this.things)e.x=this.places(e.spec),e.shapes.forEach((t,n)=>{t.visible=n<e.x.length,t.visible&&this.put(t,e.s,e.x[n])});this.reset(0)}reset(e){for(let t of this.things){if(t.done.clear(),t.beaten=!1,t.s=t.spec.s,t.x=this.places(t.spec),t.m?.reset(),t.s<e+4)for(let e of[0,1])t.done.add(e);let{who:n}=t.spec;n!==void 0&&(t.done.add(1-n),t.beaten=n>=this.players)}}put(e,t,n,r=0){let i=this.land.footing(t),a=this.land.trail.heading(t);n&&(i.x+=-a.z*n,i.z+=a.x*n,i.y=this.land.height(i.x,i.z)),e.position.copy(i),e.rotation.y=Math.atan2(-a.x,-a.z)+r}places(e){if(e.who!==void 0)return[mT(e.who,this.players,this.half)];let t=Math.sin(e.s*12.9898)*43758.5453;return hT(e.what,e.side??0,this.players,this.half,(t-Math.floor(t))*2-1)}way(e,t){let n=t.at.x,r=t=>!e.blocks(t)&&!e.blocks(t-.12)&&!e.blocks(t+.12),{half:i}=this;if(e.what!==`around`||r(n))return 0;for(let e=.1;e<this.half*2;e+=.1){if(n+e<=i&&r(n+e))return 1;if(n-e>=-i&&r(n-e))return-1}return 0}timeTo(e,t,n,r){let i=this.things.find(r=>r.what===e&&!r.done.has(t.index)&&r.s>n-.2);return i?(i.s-n)/Math.max(r,2):1/0}hang(e,t,n,r){let i=this.timeTo(e,t,n,r),a=e===`jump`?.75:.7;return i<fT?g4(i+.3,a,1.55):a}ahead(e,t,n){return this.things.find(r=>r.s>e-.2&&r.s<e+t&&!r.beaten&&n.some(e=>e.here&&!r.done.has(e.index)))??null}over(e,t){return e.beaten||t.every(t=>!t.here||e.done.has(t.index))}ready(e,t){let n=t.ninja;return e.done.has(t.index)||e.beaten||(e.what===`jump`?n.jumping:e.what===`slide`?n.sliding:e.m?t.swung>0:!e.blocks(t.at.x))}update(e,t,n,r){let i=[],a=Math.PI;for(let o of this.things){let s=o.s-t,c=o.m;if(c){let t=s<70&&s>-16;if(t&&c.state===`hidden`&&!o.beaten&&c.enter(`approach`),c.active){let i=0,l=0;if(r&&s<15&&s>.8){let t=(n[o.spec.who??-1]??[...n].sort((e,t)=>Math.abs(e.at.x-o.x[0])-Math.abs(t.at.x-o.x[0]))[0]).at.x-o.x[0],r=o.spec.who===void 0?.7:3;i=g4(t*2,-r,r),l=.3,o.x[0]+=i*e,o.s-=l*e}this.put(c.root,o.s,o.x[0],a),c.root.position.y+=.03,c.sidle+=(-i-c.sidle)*_4(6,e),c.update(e,l,1),t||(c.reset(),s<0&&(o.beaten=!0))}else c.state===`fallen`&&(c.update(e,0,1),s<-10&&c.clear())}if(!(!r||s>dT.ahead+1||s<-3))for(let e of n){if(o.done.has(e.index)||!e.here)continue;let n=o.s-t-e.at.z,r=e.ninja,a=t=>{o.done.add(e.index),i.push({kind:t,hero:e,thing:o})};if(c){if(o.beaten){o.done.add(e.index);continue}e.swung>0&&n>-.6&&n<dT.ahead&&(o.spec.who===e.index||Math.abs(o.x[0]-e.at.x)<dT.side)?(o.beaten=!0,a(`cut`),this.fell(o,e)):Math.abs(n)<.5&&o.blocks(e.at.x)&&!r.jumping?a(`bump`):n<-.6&&o.done.add(e.index)}else if(o.what===`around`)Math.abs(n)<.5&&o.blocks(e.at.x)?a(`bump`):n<-.6&&a(`clear`);else{let e=o.what===`jump`?r.jumping:r.sliding;n<.5&&e?a(`clear`):n<-.2&&a(`bump`)}}}return i}fell(e,t){let n=e.m,r=n.root.position.clone(),i=this.land.trail.heading(e.s),a=t.blow.dot(new L(-i.z,0,i.x));r.y+=n.chestY,n.hurt(),this.fx.burst(r,aS[n.kind],55,7),this.fx.ring(r,`#ffffff`,1.3,.25),n.kind===`ghost`&&this.fx.poof(r,1.2),n.collapse(i.clone().multiplyScalar(4.5).add(new L(-i.z,0,i.x).multiplyScalar(Math.sign(e.x[0]||a||1)*3.4)).setY(2.2),this.land,Math.round(e.spec.s*13))}},vT=[`swing`,`around`,`jump`,`slide`,`cut`,`strafe`,`forward`,`block`,`roll`,`spin`,`beat`],yT=[`left`,`right`,`back`],bT={swing:3,jump:3,slide:3,cut:3,block:3,roll:3,spin:1},xT={side:1.1,forward:2},ST=.9,CT=.34,wT=e=>e===`around`||e===`jump`||e===`slide`?e:`cut`,TT=e=>vT.indexOf(e)>=vT.indexOf(`strafe`),ET=class{count=0;left=0;right=0;forward=0;ways=new Set},eE=class{step=`swing`;proud=0;finished=!1;got=[new ET,new ET];start(e){this.step=e,this.proud=0,this.finished=!1,this.fresh()}fresh(){this.got.forEach((e,t)=>{this.got[t]=new ET})}next(){let e=vT[vT.indexOf(this.step)+1];this.proud=0,e&&(this.step=e,this.fresh())}did(e,t,n){if(e!==this.step||this.finished)return;let r=this.got[t];n?(r.ways.add(n),r.count=r.ways.size):r.count=Math.min(bT[e]??0,r.count+1)}hold(e,t,n,r){let i=this.got[e];if(this.step===`forward`){n&&(i.forward=Math.min(1,i.forward+r/xT.forward));return}if(this.step!==`around`&&this.step!==`strafe`||Math.abs(t)<.25)return;let[a,o]=t<0?[`left`,`right`]:[`right`,`left`],s=r/xT.side;i[a]<1?i[a]=Math.min(1,i[a]+s):i[o]=Math.min(1,i[o]+s*CT)}done(e){let t=this.got[e],n=bT[this.step];return this.finished||(n?t.count>=n:this.step===`forward`?t.forward>=1:this.step!==`beat`&&t.left>=1&&t.right>=1)}missing(e){return yT.find(t=>!this.got[e].ways.has(t))??`back`}update(e,t,n=!1){return this.finished||this.step===`beat`||!this.finished&&this.proud===0&&!(t.length&&t.every(e=>this.done(e))&&!n)||(this.proud+=e,this.proud<ST)?!1:(this.next(),!0)}},tE=7,nE={monster:3.1,other:4.7},rE=[new R(`#ff5a4a`),new R(`#ffffff`)],iE=[`#8a7a6a`,`#b8a58a`,`#d9c8a8`].map(e=>new R(e)),aE=[new R(`#ffe08a`),new R(`#ffffff`)],oE=class{world;all;fx;count;phase=`dressing`;s=tE;speed=0;runSpeed=6.4;hitStop=0;shake=0;centered=0;onPhase=()=>{};dummies=[new _C,new _C,new _C];brawls;camPos=new L;camLook=new L;camFov=50;run;pace=1;lessons;waited=0;glintT=0;visits=[];brawl;next=0;practice;stops;doneT=0;phaseT=0;constructor(e,t,n,r){this.world=e,this.all=t,this.fx=n,this.count=r;let{land:i}=e;this.stops=i.stops,this.practice=this.stops.findIndex(e=>!e.foes.length),this.lessons=e.level.lessons?new eE:null;let a=this.stops[Math.max(0,this.practice)],o=i.trail.heading(a.s),s=new L(-o.z,0,o.x),c=i.footing(a.s).addScaledVector(o,2.3);this.dummies.forEach((t,n)=>{let r=(n-1)*2.3,a=c.clone().addScaledVector(s,r).addScaledVector(o,n===1?.7:0);a.y=i.height(a.x,a.z),t.root.position.copy(a),t.root.rotation.y=Math.atan2(-o.x-s.x*r*.12,-o.z-s.z*r*.12),e.group.add(t.root)});let l={shake:e=>{this.shake=Math.max(this.shake,e)},stop:e=>{this.hitStop=e},blocked:e=>{this.lessons?.did(`block`,e)}};this.brawls=this.stops.map((t,r)=>t.foes.length?new hC(t.rounds,t.steady,r,()=>this.heroes,i,n,e.group,l):null),this.brawl=this.brawls.find(e=>e),this.run=new _T(e.level.course,i,e.palette,e.group,n,i.seed),this.setPlayers(r)}get heroes(){return this.all.slice(0,this.count)}get stage(){return this.stop&&!this.stop.foes.length?`train`:`fight`}get stop(){return this.stops[this.next]}setPlayers(e){this.count=e,this.all.forEach((t,n)=>{t.ninja.root.visible=n<e}),this.run.lay(e),this.restart(!1)}setPhase(e){this.phase=e,this.phaseT=0,this.onPhase(e)}begin(){if(this.phase===`dressing`&&(this.setPhase(`travel`),this.centered&&this.count>1))for(let e of this.heroes)e.homing=!0}restart(e=!0){this.jump(tE),this.speed=0,this.phase=`dressing`,this.phaseT=0,e&&this.onPhase(this.phase),this.snap()}goto(e){this.jump(e),this.speed=this.runSpeed,this.setPhase(`travel`),this.snap()}jump(e){this.s=g4(e,0,this.world.land.trail.length);let t=this.stops.findIndex(e=>e.s>=this.s-1);this.next=t<0?this.stops.length:t;for(let e of this.all)e.ready(),e.charge=1,e.at.z=e.drift=e.push=0;for(let e of this.dummies)e.reset(),e.root.visible=this.practice>=0&&this.next<=this.practice;this.run.reset(this.s),this.pace=1,this.waited=this.glintT=0;for(let e of this.brawls)e?.reset();this.lessons?.start(this.stepAt(this.s))}snap(){for(let e of this.heroes)e.at.x=this.wantedLane(e),this.place(e,0),e.facing=this.wantedFacing(e),this.place(e,0),e.ninja.settle();this.snapCamera()}fight(e=`skeleton`){let t=e===`all`?this.stops.at(-1):this.stops.find(t=>t.foes[0]&&cS(t.foes[0])===e);t&&(this.jump(t.s),this.speed=0,this.arrive(),this.snap())}arrive(){let e=this.stop,t=this.brawls[this.next];if(this.doneT=0,this.phase=`arena`,t){this.brawl=t;let n=this.visits[this.next]??0;this.visits[this.next]=n+1,t.start(this.world.land.footing(e.s),this.world.land.trail.heading(e.s),n)}this.setPhase(`arena`)}leave(){let e=Math.min(...this.heroes.map(e=>e.at.z));this.s+=e;for(let t of this.heroes)t.at.z-=e;if(this.lessons&&this.stage===`fight`)this.lessons.finished=!0,this.setPhase(`finish`);else{for(let e of this.heroes)e.homing=this.count>1;this.next++,this.setPhase(`travel`)}}act(e,t,n=0){if(this.phase===`dressing`)return;if(this.phase===`finish`){(e===`go`||!t&&this.phaseT>2.5)&&this.restart();return}if(e===`go`){this.lessons&&this.skip();return}if(this.phase===`arena`&&(e===`jump`||e===`slide`))return;let r=this.heroes[n]??this.all[0];e===`attack`&&r.ninja.reeling>.15||(r.queued=this.perform(r,e,t)?null:{a:e,stroke:t,left:e===`attack`?.3:.7})}perform(e,t,n){let r=e.ninja,i=this.phase===`arena`,a=i&&this.stage===`train`,o=i&&!a,s=r.weaponName===`stars`,{land:c}=this.world;if(this.phase===`travel`&&t!==`attack`){let n=t===`jump`||t===`special`?`jump`:`slide`,i=this.run.hang(n,e,this.s+e.at.z,this.speed);return(n===`jump`?r.jump(i):r.slide(i))?(this.fx.burst(r.root.position.clone().setY(r.root.position.y+.08),iE,14,2.6,0,.07),!0):!1}if(t===`rollLeft`||t===`rollRight`||t===`rollBack`)return r.roll(t===`rollLeft`?`left`:t===`rollRight`?`right`:`back`)?(e.step.x=e.step.z=0,this.fx.burst(r.root.position.clone().setY(r.root.position.y+.1),iE,16,3,0,.08),o&&this.lessons?.did(`roll`,e.index,t===`rollLeft`?`left`:t===`rollRight`?`right`:`back`),!0):!1;let l=c.trail.heading(this.s),u=new L(-l.z,0,l.x);if(t===`special`){if(e.charge<1)return!0;let t=r.special(()=>{if(this.shake=Math.max(this.shake,.3),a)for(let t of this.dummies)this.gap(e,t)<V.spinReach&&this.strike(t,e,2);o&&this.brawl.sweep(e.at,null,V.spinReach,4,V.spinPower,l.clone().setY(.5),!0)&&this.lessons?.did(`spin`,e.index)});return t&&(e.charge=0),t}!n&&!s&&r.weaponName!==`staff`&&(n=e.backhand?C6(-1,.4,1,-.4):C6(1,.4,-1,-.4));let d=n?S6(n):{x:.3,y:-.2},f=l.clone().multiplyScalar(.8).addScaledVector(u,d.x);f.y=d.y*.7+.15;let p=V.reach+(r.weaponName===`staff`?.3:0);if(!r.attack(()=>{let t=a?this.closest(e):void 0,i=o?this.brawl.nearest(e.at):null;if(s){let a=r.weapon.tip.getWorldPosition(new L),o=t?t.root.position.clone().setY(t.root.position.y+1.1):i?this.brawl.chest(i.foe):a.clone().addScaledVector(l,24),s=n?u.clone().multiplyScalar(-d.x*1.5).setY(-d.y*1.1+.2):new L;this.fx.throwStar(a,o,s,()=>{t?this.strike(t,e):i&&this.brawl.sweep(i.foe.at,null,.5,4,1,f)})}else t&&this.gap(e,t)<p&&this.strike(t,e)},n,!!n&&n.points[0].x<0))return!1;e.felt.clear(),e.was=null,e.blow.copy(f),this.phase===`travel`&&(e.swung=.36),e.backhand=!e.backhand;let m=a?this.spotOf(this.closest(e)):o?this.brawl.nearest(e.at)?.foe.at:void 0;if(m&&!s){let t=m.x-e.at.x,n=m.z-e.at.z,r=Math.hypot(t,n),i=Math.min(a?.7:V.step,Math.max(0,r-1.35));(a||r<3.4)&&(e.step.x=t/r*i,e.step.z=n/r*i)}return!0}closest(e){return this.dummies.filter(e=>!e.down).sort((t,n)=>this.gap(e,t)-this.gap(e,n))[0]}spotOf(e){if(!e)return;let{land:t}=this.world,n=t.trail.heading(this.s),r=e.root.position.clone().sub(t.footing(this.s));return{x:-n.z*r.x+n.x*r.z,z:n.x*r.x+n.z*r.z}}gap(e,t){let n=this.spotOf(t);return Math.hypot(n.x-e.at.x,n.z-e.at.z)}strike(e,t,n=1){if(e.down)return;e.hit(n),n===1&&this.lessons?.did(`swing`,t.index);let r=e.root.position.clone();r.y+=1.15,this.fx.burst(r,[...aE,t.power[0]],e.down?60:26,e.down?7:5),this.fx.ring(r,`#ffffff`,1.1,.22),this.hitStop=.07,this.shake=Math.max(this.shake,e.down?.4:.22)}wantedLane(e){return this.phase===`dressing`&&this.centered&&this.count>1?e.index?.62:-.62:mT(e.index,this.count,this.run.half)}wantedFacing(e){let t=e.ninja.root.position,n=e=>Math.atan2(e.x-t.x,e.z-t.z),{trail:r}=this.world.land;if(this.phase===`dressing`){let e=r.heading(this.s);return Math.atan2(-e.x,-e.z)+(this.centered?0:.38)}if(this.phase===`finish`||this.phase===`arena`&&e.ninja.mood===`cheer`)return n(this.camPos);if(this.phase===`arena`&&!e.ninja.rolling){let t=this.stage===`train`?this.closest(e)?.root:this.faced(e)?.m.root;if(t)return n(t.position)}let i=r.heading(this.s+(this.phase===`arena`?0:.8)),a=this.phase===`travel`?Math.atan2(e.drift*.7,Math.max(this.speed,3)):0;return Math.atan2(i.x,i.z)-a}move(e,t){let n=this.heroes,r=this.phase===`arena`,{from:i,to:a,half:o}=this.world.land.bridge,s=U(this.run.half,o,W(i-10,i-3,this.s)*(1-W(a+1,a+6,this.s))),c=n.map(n=>{let i=n.ninja,a=this.phase===`arena`||this.phase===`travel`?t(n.index).lean:0,o=i.rolling?0:i.guarding||i.busy?.35:1;n.homing&&(this.phase!==`travel`||Math.abs(a)>.25||Math.abs(this.wantedLane(n)-n.at.x)<.1)&&(n.homing=!1);let c=n.homing?g4(this.wantedLane(n)-n.at.x,-e*2.6,e*2.6):0;n.drift=U(n.drift,r?a*V.strafe*o:a*V.veer,_4(9,e)),n.push=U(n.push,r&&t(n.index).forward?V.advance*o:0,_4(9,e));let l=_4(16,e),u=n.step.x*l,d=n.step.z*l;n.step.x-=u,n.step.z-=d;let f=r&&!i.rolling?pS(n.at,uS,e*2):{x:0,z:0},p=r&&n.push>.01?this.forward(n,n.push*e):{x:0,z:0};return r?{x:n.drift*e+i.travel.x+u+f.x+p.x,z:f.z-i.travel.y+d+p.z}:{x:n.drift*e+c+pS(n.at,{...uS,half:s},e*5).x+u,z:-n.at.z*_4(1.6,e)-i.travel.y*.4}}),l=n.map(e=>({...e.at}));mS(n.map(e=>e.at),c,r?uS:{half:s,back:-2,front:4,gap:sT},n.map(e=>e.here),n.map(e=>r&&e.ninja.rolling),e*5),n.forEach((t,n)=>{let i=(t.at.x-l[n].x)/Math.max(e,1e-4),a=(t.at.z-l[n].z)/Math.max(e,1e-4),o=r?this.turned(t):0;t.ninja.walk.set(r?i*Math.cos(o)-a*Math.sin(o):0,r?-a*Math.cos(o)-i*Math.sin(o):0)})}forward(e,t){let n=this.turned(e),r=Math.sin(n),i=Math.cos(n),a=this.stage===`train`?this.dummies.filter(e=>!e.down).map(e=>this.spotOf(e)):this.brawl.gang.filter(e=>e.up).map(e=>e.at);for(let n of a){let a=n.x-e.at.x,o=n.z-e.at.z,s=a*r+o*i;s>0&&Math.abs(a*i-o*r)<.8&&(t=Math.min(t,Math.max(0,s-1.2)))}return{x:r*t,z:i*t}}faced(e){let t=this.brawl.nearest(e.at),n=e.facedFoe;return(!t||!n?.up||!this.brawl.gang.includes(n)||t.d<(t=>Math.hypot(t.at.x-e.at.x,t.at.z-e.at.z))(n)-.6)&&(e.facedFoe=t?.foe??null),e.facedFoe??void 0}turned(e){let t=this.world.land.trail.heading(this.s);return Math.atan2(t.x,t.z)-e.facing}place(e,t){let n=e.ninja,{land:r}=this.world,i=r.footing(this.s,n.root.position),a=r.trail.heading(this.s),{x:o,z:s}=e.at;i.x+=-a.z*o+a.x*s,i.z+=a.x*o+a.z*s;let{from:c,to:l}=r.bridge;!(this.s>c-1&&this.s<l+1)&&Math.hypot(o,s)>.1&&(i.y=r.height(i.x,i.z)),i.y+=.05;let u=this.wantedFacing(e)-e.facing;e.facing+=Math.atan2(Math.sin(u),Math.cos(u))*_4(9,t),n.root.rotation.y=e.facing}wait(e,t){let n=this.lessons,r=this.heroes.filter(e=>e.here),i=1,a=!1;if(n&&this.phase===`travel`){let e=this.run.ahead(this.s,20,this.heroes),t=e?e.s-this.s:99,o=e?.m?nE.monster:nE.other;e&&t<o&&r.some(t=>!this.run.ready(e,t))?(i=.1*g4((t-1.3)/(o-1.3)),a=t<1.4):n.step===`around`&&n.proud===0&&!this.left(`around`)&&r.some(e=>!n.done(e.index))&&(i=0)}if(n?.step===`block`&&this.phase===`arena`){let a=r.filter(e=>this.brawl.now(e.index));a.length?this.glintT+=e*this.pace:this.glintT=this.waited=0,a.some(e=>!n.done(e.index)&&!t(e.index).block&&!e.ninja.rolling)&&this.glintT>.3&&this.glintT<.75&&this.waited<8&&(this.waited+=e,i=.05)}this.pace=a?i:this.pace+(i-this.pace)*_4(i<1?16:20,e)}left(e){return this.run.things.some(t=>wT(t.what)===e&&!this.run.over(t,this.heroes))}startOf(e){return e===`swing`?this.stops[0].s-7:TT(e)?this.stops.at(-1).s-6:Math.max(this.run.things.find(t=>wT(t.what)===e).spec.s-11,this.stops[0].s+1)}stepAt(e){if(this.stops[0]&&e<=this.stops[0].s+1)return`swing`;let t=this.run.things.find(t=>t.spec.s>e+4);return t?wT(t.what):`strafe`}skip(){let e=this.lessons;if(e.finished)return;if(this.phase===`arena`&&this.stage===`fight`){e.step===`beat`?this.setPhase(`finish`):e.next();return}if(TT(e.step)){this.fight(`all`);return}let t=vT[vT.indexOf(e.step)+1];this.goto(this.startOf(t)),e.start(t)}teach(e,t){let n=this.lessons;if(!n||this.phase===`dressing`||this.phase===`finish`)return;let r=this.phase===`arena`&&this.stage===`fight`,i=this.heroes.filter(e=>e.here).map(e=>e.index);if(r&&!TT(n.step)&&n.start(`strafe`),r===TT(n.step))for(let r of i){let i=t(r);n.hold(r,i.lean,i.forward,e)}n.update(e,i,this.phase===`travel`&&this.left(n.step)),r&&(n.step===`beat`?this.brawl.release():this.brawl.drill=n.step===`block`||n.step===`roll`?`rough`:`calm`)}bump(e,t){let n=e.ninja,r=n.root.position.clone();if(r.y+=.7,this.fx.burst(r,rE,20,4.5),this.shake=Math.max(this.shake,.4),this.speed*=.4,n.stumble(),e.queued=null,t.what===`around`){let n=t.x.reduce((t,n)=>Math.abs(n-e.at.x)<Math.abs(t-e.at.x)?n:t);e.step.x=(e.at.x>=n?1:-1)*Math.max(0,1-Math.abs(e.at.x-n))}e.safe>0||e.refill>0||this.lessons||(e.hearts--,e.safe=1,e.hearts<=0&&(e.refill=2.6))}update(e,t){this.wait(e,t);let n=e*this.pace;this.phaseT+=n;let{trail:r}=this.world.land,i=this.heroes,a=this.phase===`arena`;for(let e of i){let r=e.ninja,i=t(e.index);r.blocking=i.block&&a,r.raised=i.raised&&a,e.swung-=n,r.guarding?(e.raised=e.sinceBlock>V.blockGrace?0:e.raised+n,e.sinceBlock=0):e.sinceBlock+=n,e.charge=Math.min(1,e.charge+n/(this.lessons?.step===`spin`?1.5:V.recharge)),e.refill>0&&(e.refill-=n,e.hearts=e.refill<=0?V.hearts:Math.min(V.hearts,Math.floor((2.6-e.refill)/.45))),e.queued&&((e.queued.left-=n)<0||this.perform(e,e.queued.a,e.queued.stroke))&&(e.queued=null)}let o=0;if(this.phase===`travel`){let e=this.stop?this.stop.s:r.length-7;o=Math.min(this.runSpeed,.6+(e-this.s)*1.8),this.s>=e-.08&&(o=0,this.stop?this.arrive():this.setPhase(`finish`))}this.speed=U(this.speed,o,_4(5,n)),this.phase===`travel`&&(this.s=Math.min(r.length,this.s+this.speed*n)),this.move(this.phase===`travel`?e:n,t);for(let e of this.run.update(n,this.s,i,this.phase===`travel`))e.kind!==`bump`&&this.lessons?.did(wT(e.thing.what),e.hero.index),e.kind===`bump`?this.bump(e.hero,e.thing):e.kind===`cut`?(this.hitStop=.05,this.shake=Math.max(this.shake,.25)):this.fx.ring(e.hero.ninja.root.position.clone().setY(e.hero.ninja.root.position.y+.1),e.hero.power[1],1.1,.3);this.teach(e,t);let s=this.phase===`finish`;if(this.phase===`arena`&&this.stage===`train`){if(this.lessons.step===`swing`&&this.lessons.proud===0)for(let e of this.dummies)e.down&&e.downT>1.1&&e.rise();else{for(let e of this.dummies)e.down||e.topple();this.doneT+=n,s=this.doneT>.4,this.doneT>2.9&&this.leave()}}else this.phase===`arena`&&this.brawl.won&&(s=this.brawl.wonT>.6,this.brawl.wonT>3.4&&this.leave());this.brawls.forEach((e,t)=>{if(e&&(e.update(n,e===this.brawl),this.phase===`travel`&&e.won)){for(let t of i)e.kick(t.ninja.root.position,r.heading(this.s).multiplyScalar(this.speed));this.s>this.stops[t].s+24&&e.clear()}});for(let e of this.dummies)e.update(n);for(let e of i){let t=e.ninja;if(t.mood=s?`cheer`:this.phase===`travel`?this.speed>.5?`run`:`idle`:this.phase===`arena`?`ready`:`show`,this.place(e,n),t.update(n,this.speed),t.tada){let n=t.root.position.clone();this.fx.ring(n.clone().setY(n.y+.08),e.power[1],2.2,.45),this.fx.burst(n.setY(n.y+1.1),e.power,46,6.5)}for(let e of t.footfalls)this.fx.burst(e.setY(t.root.position.y+.04),iE,7,1.5,0,.055);if(this.phase===`arena`&&this.stage===`fight`&&t.slashing&&t.weaponName!==`stars`){let t=e.blade;this.brawl.slash(e.at,e.was,t,1,e.blow,e.felt),e.was=t}else e.was=null;this.fx.follow(t,e.power,e.index,n)}this.shake=Math.max(0,this.shake-n*1.8),this.updateCamera(n)}frame(){let{land:e}=this.world,t=e.footing(this.s),n=this.count>1,r=e.trail.heading(this.phase===`arena`?this.s:this.s+1.5),i=new L(-r.z,0,r.x),a=(e,n,a)=>t.clone().addScaledVector(i,e).addScaledVector(r,a).setY(t.y+n);if(this.phase===`dressing`&&this.centered)return n?{pos:a(0,1.2,-4.3*Math.max(1,2.2/this.centered)),look:a(0,.98,0),fov:42,rate:5}:{pos:a(0,1.15,-3.5),look:a(0,.98,0),fov:42,rate:5};if(this.phase===`dressing`)return n?{pos:a(1.3,1.2,-4.5),look:a(1.3,1.1,0),fov:42,rate:5}:{pos:a(.95,1.15,-3.5),look:a(.95,1.12,0),fov:42,rate:5};if(this.phase===`arena`){let e=this.heroes,t=e.reduce((e,t)=>e+t.at.x,0)/e.length,r=Math.min(...e.map(e=>e.at.z)),i=n?Math.abs(e[1].at.x-e[0].at.x):0;if(this.stage===`train`)return{pos:a(t*.7+(n?1:2),2.4,r-4.4-i*.3),look:a(t*.4,.6,1.9),fov:47,rate:3};let o=this.brawl.gang.filter(e=>e.up),s=o.length?o.reduce((e,t)=>e+t.at.x,0)/o.length:t,c=o.length?Math.max(...o.map(e=>e.at.z)):r+3,l=Math.max(0,i-2)*.5+(o.some(e=>e.attacking)?.4:0),u=g4(c-r,2,5);return{pos:a(t*.8+(n?.5:1.7),this.brawl.won?2.1:n?3:2.75,r-(n?4.3:3.7)-u*.14-l),look:a(U(t,s,.4),this.brawl.won?.45:.85,r+u*.55),fov:47,rate:3}}if(this.phase===`finish`){let e=.5+Math.sin(this.phaseT*.16)*.35;return{pos:a(Math.sin(e)*6.8,1.1,-Math.cos(e)*6.8),look:a(0,4,5),fov:66,rate:1.4}}let o=vC(e,this.s),s=this.heroes.reduce((e,t)=>e+t.at.x,0)/this.count;return o.pos.addScaledVector(i,s*.6),o.look.addScaledVector(i,s*.55),{...o,rate:4.2}}aboveGround(e){e.y=Math.max(e.y,this.world.land.height(e.x,e.z)+.7,this.world.land.riverY+.8)}snapCamera(){let e=this.frame();this.aboveGround(e.pos),this.camPos.copy(e.pos),this.camLook.copy(e.look),this.camFov=e.fov}updateCamera(e){let t=this.frame();this.aboveGround(t.pos);let n=this.phase===`travel`?U(1.4,t.rate,W(0,2.5,this.phaseT)):t.rate;this.camPos.lerp(t.pos,_4(n,e)),this.camLook.lerp(t.look,_4(n*1.15,e)),this.camFov=U(this.camFov,t.fov,_4(2,e)),this.aboveGround(this.camPos)}},sE=[{Space:`attack`,KeyE:`special`,KeyZ:`rollLeft`,KeyX:`rollBack`,KeyC:`rollRight`,KeyW:`jump`,KeyS:`slide`,Enter:`go`},{KeyJ:`attack`,Slash:`attack`,KeyK:`special`,KeyU:`rollLeft`,KeyI:`rollBack`,KeyO:`rollRight`,ArrowUp:`jump`,ArrowDown:`slide`}],cE=[{KeyS:`block`,KeyB:`block`,ShiftLeft:`block`,KeyA:`left`,KeyD:`right`,KeyW:`forward`},{ArrowDown:`block`,KeyL:`block`,ShiftRight:`block`,ArrowLeft:`left`,ArrowRight:`right`,ArrowUp:`forward`}],lE=()=>[0,1].map(()=>({block:!1,lean:0,forward:!1,raised:!1})),uE=class{keys=[new Set,new Set];camera={on:!1,held:lE()};touch=lE()[0];players=1;held(e){let t=this.keys[e],n=this.camera.held[e],r=e?null:this.touch,i=e=>t.has(e);return{block:i(`block`)||n.block||!!r?.block,lean:Math.max(-1,Math.min(1,Number(i(`right`))-Number(i(`left`))+n.lean+(r?.lean??0))),forward:i(`forward`)||n.forward||!!r?.forward,raised:n.raised}}cameraOff(){this.camera={on:!1,held:lE()}}enabled=!1;listeners=[];drag=null;dragStart=0;finger=-1;constructor(e){addEventListener(`keydown`,e=>{!this.enabled||e.repeat||e.metaKey||e.ctrlKey||e.target.closest?.(`input,select,.lil-gui`)||(this.hold(e.code,!0),sE.forEach((t,n)=>{let r=t[e.code];r&&(e.preventDefault(),this.send(r,void 0,this.player(n)))}))}),addEventListener(`keyup`,e=>{this.hold(e.code,!1)}),addEventListener(`blur`,()=>{for(let e of this.keys)e.clear();this.drag=null}),e.addEventListener(`pointerdown`,e=>{if(this.enabled&&!this.drag){if(e.button===2)return this.send(`special`);this.drag=[{x:e.clientX,y:-e.clientY}],this.dragStart=e.timeStamp,this.finger=e.pointerId}}),addEventListener(`pointermove`,e=>{if(this.drag&&e.pointerId===this.finger&&(this.drag.push({x:e.clientX,y:-e.clientY}),e.timeStamp-this.dragStart>280&&this.dragLength()>innerHeight*.12)){let t=this.drag.at(-1);this.finish(),this.drag=[t],this.dragStart=e.timeStamp}}),addEventListener(`pointercancel`,e=>{e.pointerId===this.finger&&(this.drag=null)}),addEventListener(`pointerup`,e=>{this.drag&&e.pointerId===this.finger&&((this.drag.length===1||this.dragLength()>innerHeight*.05)&&this.finish(),this.drag=null)}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}player(e){return this.players===2?e:0}hold(e,t){cE.forEach((n,r)=>{let i=n[e],a=this.keys[this.player(r)];i&&(t?a.add(i):a.delete(i))})}dragLength(){let e=this.drag;return Math.max(...e.map(t=>Math.hypot(t.x-e[0].x,t.y-e[0].y)))}finish(){this.send(`attack`,b6(this.drag)??void 0)}on(e){this.listeners.push(e)}send(e,t,n=0){for(let r of this.listeners)r(e,t,n)}},dE={name:`Maple Valley`,seed:7,path:[[0,0,24],[0,0,6],[7,.4,-22],[-7,1.6,-52],[-11,2.8,-78],[0,3,-104],[11,4.6,-132],[5,6.6,-160],[0,7.4,-188],[-10,9.5,-218],[-5,14,-248],[7,20,-276],[0,25,-304]],pathWidth:3.2,river:{z:-103,wiggle:7,width:5,drop:2.1},clearing:{pathIndex:8,radius:15},stops:[{s:74,rounds:[{foes:[`spider`,`tough spider`],more:[`spider`]}],steady:!0},{s:160,rounds:[{foes:[`zombie`,`tough zombie`],more:[`zombie`]}],steady:!0},{s:189,rounds:[{foes:[`mummy`,`tough mummy`],more:[`mummy`]}],steady:!0},{s:`clearing`,rounds:[{foes:[`skeleton`,`tough skeleton`],more:[`skeleton`]}],steady:!0},{s:252,rounds:[{foes:[`ghost`,`tough ghost`],more:[`ghost`]}],steady:!0},{s:296,rounds:[{foes:[`tough skeleton`,`tough ghost`,`tough zombie`],more:[`tough spider`]}],steady:!0}],course:[{s:45,what:`around`,side:-1},{s:58,what:`around`,side:1},{s:91,what:`jump`},{s:102,what:`jump`},{s:113,what:`around`,side:0},{s:148,what:`jump`},{s:175,what:`slide`},{s:204,what:`zombie`,side:0},{s:233,what:`slide`},{s:242,what:`spider`,side:-1},{s:266,what:`jump`},{s:275,what:`skeleton`,side:1},{s:284,what:`slide`},{s:312,what:`mummy`,side:-1},{s:322,what:`jump`}],temple:{pos:[0,36,-344],scale:1.75},bamboo:{fromZ:-34,toZ:-80,count:420},counts:{trees:520,rocks:170,grass:3e4,groundLeaves:2600,lanternEvery:26},defaultCamera:{offset:[.9,3.9,6.6],lookAhead:9,lookUp:.9,fov:52},cameraCues:[{from:44,to:72,offset:[-1.6,1.3,5.2],lookAhead:9,lookUp:2.6},{from:118,to:142,offset:[6.5,2.6,7.5],lookAhead:4,lookUp:1.4,fov:48},{from:262,to:320,offset:[-1.2,1.7,7.5],lookAhead:16,lookUp:6,fov:56}]},fE={practice:{...dE,name:`Practice`,lessons:!0,stops:[{s:27,rounds:[]},{s:`clearing`,rounds:[{foes:[`skeleton`,`zombie`],more:[`zombie`,`skeleton`]}],steady:!0}],course:[{s:44,what:`around`,side:0},{s:56,what:`around`,side:-1},{s:68,what:`around`,side:1},{s:80,what:`around`,side:0},{s:94,what:`jump`},{s:106,what:`jump`},{s:118,what:`jump`},{s:152,what:`slide`},{s:164,what:`slide`},{s:176,what:`slide`},{s:188,what:`zombie`,who:0},{s:188,what:`skeleton`,who:1},{s:197,what:`skeleton`,who:0},{s:197,what:`zombie`,who:1},{s:206,what:`zombie`,who:0},{s:206,what:`skeleton`,who:1}]},adventure:{name:`The Long Road`,seed:11,path:[[0,0,24],[0,0,4],[6,.4,-24],[-4,1.2,-54],[-8,1.8,-84],[0,2.2,-114],[6,2.8,-144],[1,4.2,-174],[-8,6.6,-202],[-2,9.2,-232],[4,10,-258],[3,10.4,-282],[-6,11,-308],[-12,12.5,-336],[-2,14,-364],[6,14.5,-394],[0,15,-424],[-6,15.6,-452],[-1,20,-482],[6,27,-512],[0,34,-540],[-9,38,-568],[-4,41.5,-596],[7,45,-624],[4,47,-652],[0,48,-682],[0,49.5,-712]],pathWidth:3.2,river:{z:-270,wiggle:5,width:5,drop:10},clearing:{pathIndex:25,radius:15},stops:[{s:62,rounds:[{foes:[`zombie`,`zombie`],more:[`zombie`,`zombie`]}]},{s:138,rounds:[{foes:[`skeleton`],more:[`zombie`,`skeleton`]},{foes:[`skeleton`,`zombie`],more:[`skeleton`,`zombie`]}]},{s:232,rounds:[{foes:[`spider`,`spider`],more:[`spider`,`spider`]}]},{s:326,rounds:[{foes:[`spider`],more:[`spider`,`spider`]},{foes:[`skeleton`,`tough spider`],more:[`skeleton`,`spider`]}]},{s:400,rounds:[{foes:[`ghost`],more:[`ghost`,`ghost`]},{foes:[`ghost`,`tough ghost`],more:[`ghost`,`ghost`]}]},{s:470,rounds:[{foes:[`mummy`,`zombie`],more:[`mummy`,`zombie`]},{foes:[`mummy`,`tough mummy`],more:[`zombie`,`mummy`]}]},{s:548,rounds:[{foes:[`ghost`,`tough skeleton`,`ghost`],more:[`tough ghost`,`skeleton`]}]},{s:637,rounds:[{foes:[`spider`,`tough spider`],more:[`spider`,`tough spider`]},{foes:[`tough zombie`],more:[`skeleton`,`tough skeleton`]},{foes:[`tough skeleton`,`tough spider`],more:[`mummy`,`tough zombie`]}]},{s:`clearing`,rounds:[{foes:[`tough zombie`,`skeleton`],more:[`mummy`,`tough zombie`]},{foes:[`tough ghost`,`tough spider`],more:[`ghost`,`tough spider`]},{foes:[`tough mummy`,`tough skeleton`,`tough ghost`],more:[`tough zombie`,`tough mummy`]}]}],course:[{s:23,what:`jump`},{s:35,what:`around`,side:0},{s:48,what:`zombie`,side:0},{s:77,what:`jump`},{s:91,what:`slide`},{s:107,what:`around`,side:-1},{s:123,what:`zombie`,side:1},{s:153,what:`jump`},{s:165,what:`around`,side:1},{s:179,what:`skeleton`,side:0},{s:191,what:`slide`},{s:203,what:`jump`},{s:217,what:`around`,side:0},{s:246,what:`spider`,side:0},{s:258,what:`jump`},{s:270,what:`slide`},{s:283,what:`around`,side:-1},{s:340,what:`slide`},{s:351,what:`jump`},{s:363,what:`spider`,side:-1},{s:375,what:`around`,side:1},{s:386,what:`slide`},{s:415,what:`mummy`,side:0},{s:428,what:`around`,side:-1},{s:440,what:`jump`},{s:454,what:`tough zombie`,side:1},{s:485,what:`mummy`,side:-1},{s:496,what:`around`,side:1},{s:508,what:`jump`},{s:521,what:`tough skeleton`,side:0},{s:533,what:`jump`},{s:562,what:`around`,side:0},{s:574,what:`skeleton`,side:1},{s:586,what:`slide`},{s:597,what:`jump`},{s:608,what:`around`,side:-1},{s:620,what:`tough spider`,side:0},{s:652,what:`jump`},{s:662,what:`slide`},{s:673,what:`tough zombie`,side:0},{s:684,what:`around`,side:1},{s:695,what:`jump`},{s:706,what:`tough mummy`,side:0}],temple:{pos:[0,63,-802],scale:1.55,castle:!0,hill:[38,60],view:[44,125]},depth:920,places:[{kind:`forest`,from:0,to:95},{kind:`village`,from:95,to:178},{kind:`terraces`,from:184,to:282},{kind:`bamboo`,from:316,to:405},{kind:`graves`,from:405,to:503},{kind:`torii`,from:503,to:590},{kind:`pass`,from:592,to:688},{kind:`castle`,from:688,to:762}],bamboo:{fromZ:-286,toZ:-366,count:620},counts:{trees:900,rocks:330,grass:62e3,groundLeaves:4200,lanternEvery:31},defaultCamera:{offset:[.9,3.9,6.6],lookAhead:9,lookUp:.9,fov:53},cameraCues:[{from:100,to:176,offset:[-.9,3.9,6.8],lookAhead:9,lookUp:1},{from:186,to:280,offset:[-1.2,4.2,7.4],lookAhead:10,lookUp:.7,fov:56},{from:284,to:316,offset:[2.4,3.6,7.8],lookAhead:8,lookUp:.8,fov:55},{from:322,to:402,offset:[.8,3.6,6.6],lookAhead:9,lookUp:1.2},{from:500,to:592,offset:[.9,3.7,6.6],lookAhead:9,lookUp:1.1},{from:596,to:684,offset:[-1.4,4.1,7.4],lookAhead:10,lookUp:1,fov:57},{from:712,to:790,offset:[-.9,2.9,7.6],lookAhead:16,lookUp:6,fov:58}]},monsters:dE},pE=e=>typeof e==`string`&&Object.hasOwn(fE,e),mE=class{length;n;xs;ys;zs;constructor(e){let t=new nu(e.path.map(e=>new L(...e)),!1,`centripetal`);t.arcLengthDivisions=2e3,this.length=t.getLength();let n=this.n=Math.max(1e3,Math.round(this.length/.35));this.xs=new Float32Array(n+1),this.ys=new Float32Array(n+1),this.zs=new Float32Array(n+1);let r=new L;for(let e=0;e<=n;e++)t.getPointAt(e/n,r),this.xs[e]=r.x,this.ys[e]=r.y,this.zs[e]=r.z}at(e,t=new L){let n=this.n,r=g4(e/this.length)*n,i=Math.min(n-1,Math.floor(r)),a=r-i;return t.set(U(this.xs[i],this.xs[i+1],a),U(this.ys[i],this.ys[i+1],a),U(this.zs[i],this.zs[i+1],a))}heading(e,t=new L){let n=this.at(g4(e-.6,0,this.length-1.2));return this.at(g4(e+.6,1.2,this.length),t).sub(n),t.y=0,t.normalize()}nearest(e,t){let n=this.n,r=1/0,i=0,a=n=>{let a=this.xs[n]-e,o=this.zs[n]-t,s=a*a+o*o;s<r&&(r=s,i=n)};if(n<=1e3)for(let e=0;e<=n;e+=10)a(e);else{let e=this.indexAtZ(t);a(e);let i=Math.sqrt(r);for(let n=e-10;n>=0&&this.zs[n]-t<i;n-=10)a(n);for(let r=e+10;r<=n&&t-this.zs[r]<i;r+=10)a(r)}let o=i;for(let e=Math.max(0,o-10);e<=Math.min(n,o+10);e++)a(e);return{d:Math.sqrt(r),s:i/n*this.length,y:this.ys[i]}}indexAtZ(e){let t=0,n=this.n;for(;n-t>1;){let r=t+n>>1;this.zs[r]>e?t=r:n=r}return t}heightAtZ(e){let t=this.indexAtZ(e),n=t+1,r=g4((e-this.zs[t])/(this.zs[n]-this.zs[t]||1));return U(this.ys[t],this.ys[n],r)}},hE=7,gE=2.3,_E=1.8,vE={from:6.4,deep:6,high:1.15,steps:6},yE=class{level;seed;trail;clearing;clearingS;stops;pockets;riverY;bridge;constructor(e,t){this.level=e,this.seed=t,this.trail=new mE(e),this.clearing=new L(...e.path[e.clearing.pathIndex]),this.clearingS=this.trail.nearest(this.clearing.x,this.clearing.z).s,this.stops=e.stops.map(e=>({foes:e.rounds[0]?.foes??[],rounds:e.rounds,steady:!!e.steady,s:e.s===`clearing`?this.clearingS-5:e.s})),this.pockets=e.stops.flatMap(e=>e.s===`clearing`?[]:[this.trail.at(e.s+2.5)]),this.riverY=this.trail.heightAtZ(e.river.z)-e.river.drop;let n=1/0,r=0,i=new L;for(let t=0;t<this.trail.length;t+=.25)this.trail.at(t,i),this.riverDistance(i.x,i.z)<e.river.width+2.4&&(n=Math.min(n,t),r=Math.max(r,t));this.bridge={from:n,to:r,half:_E}}riverZ(e){let t=this.level.river;return t.z+Math.sin(e*.045)*t.wiggle+Math.sin(e*.11+1)*t.wiggle*.25}riverDistance(e,t){return Math.abs(t-this.riverZ(e))}openDistance(e,t,n=this.trail.nearest(e,t).d){let r=Math.hypot(e-this.clearing.x,t-this.clearing.z)-this.level.clearing.radius;return Math.max(0,Math.min(n,r,this.pocketDistance(e,t)))}pocketDistance(e,t){let n=1/0;for(let r of this.pockets)n=Math.min(n,Math.hypot(e-r.x,t-r.z)-hE);return n}wornDistance(e,t,n=this.trail.nearest(e,t)){let{from:r,to:i}=this.bridge,a=(this.level.pathWidth-gE+.2)*W(r-11,r-1,n.s)*(1-W(i+1,i+11,n.s));return Math.min(n.d+a,Math.max(0,this.pocketDistance(e,t)+hE*.22+this.level.pathWidth))}taken(e,t){return e<8.5&&this.level.course.some(e=>(e.what===`jump`||e.what===`slide`)&&Math.abs(e.s-t)<3.2)}place(e){return this.level.places?.find(t=>e>=t.from&&e<t.to)?.kind??null}within(e,t){let n=0;for(let r of this.level.places)r.kind===e&&(n=Math.max(n,W(r.from-9,r.from+9,t)*(1-W(r.to-9,r.to+9,t))));return n}shaped(e,t,n,r,i,a){let o=Math.max(this.within(`village`,i.s),this.within(`graves`,i.s)*.92,this.within(`castle`,i.s)*.9);o>0&&(e=U(e,a+(y4(t*.12,n*.12,this.seed+3)-.5)*.9*W(3,9,r),o*(1-W(18,44,r))));let s=t<this.trail.at(i.s).x?-1:1,c=this.within(`terraces`,i.s);c>0&&(e=U(e,i.y-s*Math.max(0,i.d-vE.from)*(vE.high/vE.deep)-.75*W(5.2,8.2,i.d),c*W(0,4,r)*(1-W(42,72,i.d))));let l=this.within(`pass`,i.s);if(l>0){let i=y4(n*.09,s*7,this.seed+12)*.7+y4(n*.31,s*5,this.seed+14)*.5,o=y4(t*.3,n*.3,this.seed+13);s<0?e+=l*(W(5.2+i*3.2,9.6+i*5,r)*(10+i*15)+W(10,26,r)*12+(o-.5)*3.5*W(6,11,r)):e=U(e,a-W(5.4+i*1.5,18,r)*(17+o*4)+W(48,100,r)*40,l)}return e}height(e,t,n=this.trail.nearest(e,t)){let{seed:r,level:i}=this,a=this.openDistance(e,t,n.d),o=this.riverDistance(e,t),s=U(n.y,this.trail.heightAtZ(t),W(i.pathWidth+.6,13,n.d)),c=1-W(0,10,Math.hypot(e-this.clearing.x,t-this.clearing.z)-i.clearing.radius);s=U(s,this.clearing.y,c*W(1,6,n.d));let l=.12+.88*W(4,55,o),u=W(i.pathWidth+2.8,31,a)*(b4(e*.035,t*.035,r)-.3)*8+W(14,100,a)*(12+x4(e*.017,t*.017,r+5)*22);s+=u*l,i.places&&(s=this.shaped(s,e,t,a,n,s-u*l)),s+=W(i.pathWidth+.2,8,a)*(y4(e*.35,t*.35,r+9)-.4)*.5;let[d,f,p]=i.temple.pos,m=Math.hypot(e-d,t-p),[h,g]=i.temple.hill??[19,37];t<p+g+23&&(s=U(f,s,W(h,g,m)));let _=this.riverY-1.3;return U(Math.min(s,_),s,W(i.river.width-1.6,i.river.width+2.6,o))}footing(e,t=new L){this.trail.at(e,t);let{from:n,to:r}=this.bridge;return e>n&&e<r&&(t.y+=Math.sin((e-n)/(r-n)*Math.PI)*1.25+.08),t}};function bE(e,t=1,n=!0){let r=new ic(t3(e),l4({vertexColors:!0,side:2,haze:t,fade:n,key:`solid`}));return r.castShadow=r.receiveShadow=!0,r}var xE=e=>a4(new ps({color:e})),$=(e,t)=>new R(e).multiplyScalar(t);function SE(e){let t=e.pathStone,n=[-1,1].flatMap(e=>[-1,1].map(n=>G(K(.08,.34,.08,e*.2,1.17,n*.2),t)));return{stone:t3([G(n3(.36,.3,.22,0,.05,0,6),$(t,.8)),G(n3(.15,.13,.7,0,.5,0,8),t),G(n3(.2,.34,.16,0,.92,0,6),$(t,.92)),...n,G(r3(.95,.95,.34,.05,.12).translate(0,1.33,0),$(t,.78)),G(new lf(.09,8,6).translate(0,1.71,0),t)]),light:K(.3,.3,.3,0,1.17,0)}}function CE(e){let t=new Ci,n=e.wood;return t.add(bE([...[-1,1].flatMap(t=>[G(n3(.27,.22,4.4,t*2.7,2.2,0),n,.65),G(n3(.42,.38,.5,t*2.7,.15,0),e.pathStone),G(n3(.15,.13,2.4,t*2.7,1.2,.95),n,.7)]),G(K(7,.34,.36,0,4.25,0),n),G(K(6,.24,.26,0,3.5,0),$(n,.85)),G(K(1.3,.72,.12,0,3.86,.2),e.roof),G(K(1.08,.52,.14,0,3.86,.21),e.wall),G(r3(8,2.3,.95,.75,.55).translate(0,4.45,0),e.roof,.8),G(K(6.1,.2,.22,0,5.42,0),$(e.roof,.75))])),t}function wE(e){let t=new Ci,n=[G(K(17,3,15,0,-.6,0),e.pathStone,.75),G(K(14.5,.5,12.5,0,1.1,0),$(e.pathStone,1.05))];for(let t=0;t<9;t++)n.push(G(K(4.4,.28,.5,0,1.08-t*.28,6.4+t*.46),$(e.pathStone,.96-t%2*.08)));let r=[],i=1.35;for(let[t,a,o]of[[11,9,3.2],[8.2,6.6,2.6],[5.6,4.5,2.3]]){n.push(G(K(t-.5,o,a-.5,0,i+o/2,0),e.wall,.88));let s=Math.round(t/1.8);for(let c=0;c<=s;c++){let l=-t/2+t*c/s;for(let t of[-a/2,a/2])n.push(G(n3(.19,.17,o,l,i+o/2,t,8),e.wood));c<s&&c!==Math.floor(s/2)&&r.push(K(t/s*.5,o*.42,.08,l+t/s/2,i+o*.52,a/2-.22))}n.push(G(K(t+.7,.26,a+.7,0,i+o,0),$(e.wood,.85))),n.push(G(r3(t+4.4,a+4.4,2.1,.36,1.1).translate(0,i+o+.05,0),e.roof,.72)),i+=o+1.25}return n.push(G(K(1.7,2.3,.12,0,2.5,4.38),$(e.wood,.55))),n.push(G(n3(.16,.05,3,0,i+1.7,0,8),e.lantern),G(new lf(.38,12,8).translate(0,i+1.1,0),e.lantern)),t.add(bE(n)),t.add(new ic(t3(r),xE(e.lantern))),t}function TE(e,t,n,r=4.6){let i=[],a=Math.round((t.y-e.y)/.3),o=new L,s=Math.abs(t.z-e.z)/a;for(let c=0;c<=a;c++){o.lerpVectors(e,t,c/a),i.push(G(K(r,1.4,s*1.5,o.x,o.y-.6,o.z),$(n.pathStone,.95+c%2*.09)));for(let e of[-1,1])i.push(G(K(.5,1.5,s*1.05,o.x+e*(r/2+.2),o.y-.25,o.z),$(n.rock,.95)))}return bE(i)}function EE(e,t){let{from:n,to:r}=e.bridge,i=[],a=new L,o=new L,s=new br,c=new L(0,1,0),l=(t,n,r=!0)=>{e.footing(n,a),o.copy(e.footing(n+.15)).sub(e.footing(n-.15)),r||(o.y=0),s.lookAt(o,new L,c).setPosition(a),i.push(t.applyMatrix4(s))},u=Math.round((r-n)/.42),d=gE;for(let e=0;e<=u;e++){let i=n+.05+(r-n-.1)*e/u;l(G(K(d*2,.11,.36,0,-.07,0),$(t.wood,.9+e*7%5*.05)),i);for(let e of[-1,1])l(G(K(.22,.26,.46,e*(d-.15),-.25,0),$(t.wood,.7)),i),l(G(K(.13,.12,.46,e*d,.98,0),$(t.wood,1.1)),i),l(G(K(.07,.07,.46,e*d,.55,0),$(t.wood,.95)),i)}let f=Math.max(5,e.level.river.drop+2.5);for(let e=0;e<7;e++)for(let i of[-1,1]){let a=n+.1+(r-n-.2)*e/6;l(G(n3(.11,.1,1.35,i*d,.55,0,8),t.wood,.75),a,!1),l(G(new lf(.14,10,8).translate(i*d,1.29,0),t.lantern),a,!1),e>0&&e<6&&e%2==0&&l(G(n3(.16,.16,f,i*(d-.2),-.2-f/2,0,8),$(t.wood,.6)),a,!1)}return bE(i,1,!1)}function eD(e){let t=new Ci,n=[],r=[],i=new R(e.roof).multiplyScalar(.3),a=new R(e.wall).multiplyScalar(.95),o=$(e.pathStone,.72),s=$(e.roof,.72),c=(t,r,i,a,s,c)=>{n.push(G(new _l(Math.SQRT1_2,Math.SQRT1_2*1.28,1,4,1).rotateY(Math.PI/4).scale(t,i,r).translate(a,s+i/2,c),o,.62));for(let o=0;o<4;o++)for(let l=0;l<9;l++){let u=(o+.5)/4,d=1+.28*(1-u),f=((l+o%2*.5)/9-.47)*t*d;n.push(G(K(t/9*.86*d,i/4*.82,.3,a+f,s+u*i,c+r/2*d-.02),$(e.pathStone,.62+(l*7+o*5)%6*.05)))}},l=(t,o,c,l)=>{let u=o;l.forEach(([o,d,f],p)=>{n.push(G(K(o,f*.62,d,t,u+f*.31,c),i,.8),G(K(o-.1,f*.4,d-.1,t,u+f*.8,c),a,.9));let m=Math.max(2,Math.round(o/2.1));for(let e=0;e<m;e++)r.push(K(o/m*.36,f*.26,.1,t+((e+.5)/m-.5)*o,u+f*.78,c+d/2+.02));for(let r=0;r<=m;r++)n.push(G(K(.16,f*.62,.12,t+(r/m-.5)*o,u+f*.31,c+d/2+.04),$(e.lantern,.55)));n.push(G(r3(o+3.4,d+3.4,p===l.length-1?3:1.7,p===l.length-1?.42:.62,1.15).translate(t,u+f,c),s,.68)),p%2==0&&p<l.length-1&&n.push(G(new _l(.02,o*.24,2.1,4,1).rotateY(Math.PI/4).scale(1,1,.7).translate(t,u+f+1.5,c+d/2+.2),s,.7),G(K(o*.12,.5,.2,t,u+f+1.15,c+d/2+1.05),e.lantern)),u+=f+1.05});let d=l.at(-1)[0];for(let r of[-1,1])n.push(G(new vl(.34,1.7,6).rotateZ(r*.5).translate(t+r*(d+3.4)*.2,u+2.5,c),e.lantern));return u};n.push(G(K(46,2.2,40,0,-1.2,0),$(e.pathStone,.8),.8)),c(21,17,7,0,0,-4),l(0,7,-4,[[17.5,13.5,4.4],[14.6,11.2,3.8],[11.8,9,3.5],[9,7,3.2],[6.4,5.2,3.1]]);for(let e of[-1,1])c(8,8,4.5,e*17.5,0,6),l(e*17.5,4.5,6,[[6.4,6.4,3.4],[4.8,4.8,2.8]]),n.push(G(K(9,3.4,1.2,e*9.6,1.7,9.5),a,.85),G(K(9,.9,1.5,e*9.6,.45,9.5),o),G(r3(9.6,2.8,.9,.9,.1).translate(e*9.6,3.4,9.5),s,.75));for(let t of[-1,1])n.push(G(K(1.1,6,1.4,t*4.3,3,9.8),$(e.wood,.55),.8));return n.push(G(K(11,1.1,1.7,0,5.6,9.8),$(e.wood,.7)),G(r3(13.5,5,2,.7,.9).translate(0,6.2,9.8),s,.7),G(new _l(.75,.75,.2,20).rotateX(Math.PI/2).translate(0,5.6,10.75),e.lantern)),t.add(bE(n,.42),new ic(t3(r),xE(e.lantern))),t}var tD=(e,t,n)=>new L(e,t,n),nD=e=>new R(e.bambooLeaf).lerp(new R(e.groundDark),.45).multiplyScalar(.86),rD=(e,t,n)=>new R(e).lerp(new R(t),n),iD=()=>l4({vertexColors:!0,side:2,fade:!0,key:`solid`}),aD={cast:!0,receive:!0};function oD(e,t,n,r=.5){let i=e.getAttribute(`normal`),a=e.getAttribute(`position`),o=e.getAttribute(`color`),s=new R(t);for(let e=0;e<a.count;e++)i.getY(e)>.35&&y4(a.getX(e)*1.1+a.getY(e)*.7,a.getZ(e)*1.1,n)<r&&o.setXYZ(e,s.r,s.g,s.b);return e}function sD(e,t,n){let r=h4(t),i=H(r,6.4,8),a=H(r,5,6),o=2.5,s=$(e.bark,.85),c=rD(e.wall,e.path,.45),l=[];l.push(G(K(i+1,2.8,a+1,0,-.95,0),$(e.pathStone,.8)),G(K(i+.3,1.6,.9,0,-.35,a/2+.7),$(e.pathStone,.7)),G(K(i+.5,.18,1.3,0,.55,a/2+.7),s));for(let e=0;e<=4;e++)for(let t of[-a/2,a/2])l.push(G(K(.22,o,.22,(e/4-.5)*i,1.7,t),s));for(let t=0;t<4;t++){let s=((t+.5)/4-.5)*i,u=t===1,d=n&&r()<.5?H(r,.8,1.5):o;u?l.push(G(K(i/4-.16,o,.1,s,1.7,a/2-.5),$(e.bark,.35))):l.push(G(K(i/4-.16,d,.1,s,.45+d/2,a/2),c,.86)),l.push(G(K(i/4-.16,o,.1,s,1.7,-a/2),c,.86))}for(let e of[-i/2,i/2])l.push(G(K(.1,o,a-.2,e,1.7,0),c,.86),G(K(.14,.2,a,e,1.9,0),s));let u=G(r3(i+2.6,a+2.8,3.5,.6,.12),rD(e.path,e.bark,.42),.62),d=G(K(i*.68,.35,.8,0,3.45,0),$(e.bark,.75)),f=t3([oD(t3([u]),e.moss,t,.5),d,...[-.3,-.1,.1,.3].map(e=>G(K(.18,.5,1.2,e*i,3.55,0),s))]);if(n&&f.rotateZ(H(r,.07,.13)).rotateX(-.05).translate(.3,-.35,0),l.push(f.translate(0,2.95,0)),n)for(let e=0;e<5;e++)l.push(G(K(H(r,1.4,2.6),.14,.2,0,0,0).rotateY(r()*6).rotateZ(H(r,-.3,.3)).translate(H(r,-i/2,i/2),.35,a/2+H(r,1.4,2.4)),s));return t3(l)}function cD(e){let t=e.wood,n=$(e.bark,.45),r=[];for(let e of[-1,1])r.push(G(q(tD(e*4.42,-.7,0),tD(e*4.18,6.1,0),.3,.24,10),t,.7),G(q(tD(e*4.44,-.7,0),tD(e*4.4,.85,0),.37,.35,10),n));r.push(G(K(9.8,.38,.34,0,5.4,0),$(t,.92)),G(K(.8,.6,.3,0,5.88,0),$(e.lantern,.9)));for(let e=0;e<12;e++){let i=(e/12-.5)*12,a=((e+1)/12-.5)*12,o=e=>6.24+(e/6)**2*.5;r.push(G(q(tD(i,o(i),0),tD(a,o(a),0),.28,.28,4),t),G(q(tD(i,o(i)+.28,0),tD(a,o(a)+.28,0),.32,.32,4),n))}return t3(r)}function lD(e){let t=e.pathStone,n=(t,n)=>oD(t3(t),e.moss,n,.55),r=[G(K(1.05,.25,1.05,0,.05,0),$(t,.72)),G(K(.78,.26,.78,0,.3,0),$(t,.8)),G(K(.44,1.05,.44,0,.95,0),$(t,.92),.8),G(new vl(.31,.2,4).rotateY(Math.PI/4).translate(0,1.57,0),$(t,.85)),G(K(.2,.62,.02,0,1,.23),$(t,.55))],i=[G(K(.9,.22,.6,0,.05,0),$(t,.72)),G(new _l(.36,.36,.2,14,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(0,.9,0),$(t,.88)),G(K(.72,.8,.2,0,.5,0),$(t,.88),.8)],a=[G(K(.8,.5,.8,0,.2,0),$(t,.78)),G(new lf(.42,12,9).scale(1,.85,1).translate(0,.76,0),$(t,.9)),G(r3(1.15,1.15,.42,.1,.12).translate(0,1.05,0),$(t,.78)),G(new lf(.2,10,7).translate(0,1.55,0),t),G(new vl(.15,.3,8).translate(0,1.82,0),t)];return[n(r,1),n(i,2),n(a,3)]}function uD(e){let t=$(e.pathStone,.95);return t3([G(n3(.34,.3,.2,0,.1,0,10),$(e.pathStone,.75)),G(new hl(.21,.35,4,12).translate(0,.48,0),t,.8),G(new lf(.18,14,10).translate(0,.96,0),t),G(new _l(.17,.27,.24,14,1,!0,-1.3,2.6).translate(0,.73,.02),e.wood),G(new lf(.19,14,6,0,6.3,0,1.15).translate(0,.985,0),e.wood),...[-1,1].map(t=>G(K(.055,.014,.02,t*.065,.95,.172),$(e.bark,.5)))])}function dD(e){let t=$(e.bark,.9),n=$(e.roof,.75),r=rD(e.path,e.lantern,.35);return t3([G(n3(.05,.05,2.3,0,1.15,0,6),t),G(q(tD(-.95,1.62,0),tD(.95,1.7,0),.04,.04,6),t),G(new _l(.16,.42,1.05,9,1,!0).translate(0,1.22,0),n,.6),...[-1,1].map(e=>G(K(.62,.34,.12,e*.5,1.56,0).rotateZ(e*-.04),n,.75)),G(new lf(.19,12,9).translate(0,1.98,0),rD(e.wall,e.path,.4)),G(new vl(.52,.34,14).translate(0,2.18,0),r,.75),...[-1,1].map(e=>G(new lf(.025,6,5).translate(e*.07,1.99,.175),`#17121c`))])}function fD(e){let t=[G(K(6.1,1.5,1.3,0,.1,0),$(e.pathStone,.72),.75),G(K(6.1,1.9,.6,0,1.7,0),e.wall,.86),G(K(6.12,.16,.66,0,1.6,0),$(e.bark,.7)),G(new _l(.02,.95,.7,4,1).rotateY(Math.PI/4).scale(6.2/1.34,1,1.05).translate(0,2.95,0),$(e.roof,.85),.75)];for(let n=0;n<8;n++)t.push(G(K(.68,.5,.1,(n+.5-4)*.76,n%2?.3:.55,.65),$(e.pathStone,.62+n%3*.07)));return t3(t)}function pD(e){let t=$(e.bark,.45);return{iron:t3([...[0,1,2].map(e=>{let n=e/3*6.28;return G(q(tD(Math.sin(n)*.42,-.1,Math.cos(n)*.42),tD(Math.sin(n)*-.12,1.5,Math.cos(n)*-.12),.035,.035,5),t)}),G(new _l(.4,.24,.38,10,1,!0).translate(0,1.6,0),t)]),fire:t3([new vl(.27,.75,7).translate(0,1.98,0),new vl(.15,.5,6).translate(.14,1.9,.08),new vl(.14,.42,6).translate(-.13,1.86,-.06)])}}function mD(e,t){let n=new sf(.95,3.7,3,10).translate(.53,3.5,0),r=new cf(.16,.3,20).translate(.53,4.5,.012),i=[0,1,2].map(e=>new gl(.075,10).translate(.53+Math.sin(e*2.09)*0,3.75-e*.42,.012));return{pole:t3([G(n3(.05,.035,5.7,0,2.7,0,6),$(e.bark,.7)),G(q(tD(0,5.38,0),tD(1.05,5.38,0),.025,.025,5),$(e.bark,.7))]),cloth:t3([G(n,t,.85),G(r,e.wall),...i.map(t=>G(t,e.wall))])}}function hD(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=new L,u=new L,d=(t,n)=>(e.trail.at(t,l),e.trail.heading(t,u),{x:l.x-u.z*n,z:l.z+u.x*n,y:l.y}),f=(e,...t)=>{for(let n of[0,1,2,0,2,3])e.push(t[n].x,t[n].y,t[n].z)},p=new R(t.grass[2]),m=new R(t.grass[0]);for(let u of[-1,1])for(let h=0;h<vE.steps;h++)for(let g=n+5;g<r-8;){let n=H(i,9,17),_=Math.min(r-5,g+n),v=(g+_)/2,y=e=>(y4(e*.11,h*3+u,5)-.5)*2.2*!!h,b=vE.from+h*vE.deep,x=e.trail.at(v,l).y-u*(h+.5)*vE.high+.1,S=i()<.42,C=p.clone().lerp(m,i()),w=Array.from({length:5},(e,t)=>{let n=U(g,_-.25,t/4);return[d(n,u*(b+y(n))),d(n,u*(b+vE.deep-.3+y4(n*.11,(h+1)*3+u,5)*2.2-1.1))].map(e=>({...e,y:x}))});if(g=_,w.flat().some(t=>e.openDistance(t.x,t.z)<4.2||e.riverDistance(t.x,t.z)<e.level.river.width+4))continue;let[T,E]=u<0?[1,0]:[0,1],D=(e,t)=>({...e,y:e.y+t});for(let e=0;e<4;e++){f(a,w[e][T],w[e][E],w[e+1][E],w[e+1][T]);let t=w.map(e=>e[1]),n=w.map(e=>e[0]),r=u<0?n:t;f(o,D(r[e],.14),D(r[e],-2.4),D(r[e+1],-2.4),D(r[e+1],.14))}for(let e of[w[0],w[4]])f(o,D(e[0],.12),D(e[0],-2.2),D(e[1],-2.2),D(e[1],.12));let O=w.map(e=>e[u<0?0:1]),k=w.map(e=>e[+(u<0)]);for(let e=0;e<4;e++){let t=.09,n=(e,n,r)=>({x:U(e[n].x,r[n].x,t),y:x+.14,z:U(e[n].z,r[n].z,t)});f(o,D(O[e],.14),D(O[e+1],.14),n(O,e+1,k),n(O,e,k))}for(let e=0;e<26;e++){let n=e/26,r=Math.floor(n*4),a=n*4-r;s.push({x:U(O[r].x,O[r+1].x,a)+H(i,-.12,.12),y:x+H(i,-.35,.1),z:U(O[r].z,O[r+1].z,a)+H(i,-.1,.1),ry:i()*6.28,s:H(i,.9,1.6),color:new R(t.grass[1]).multiplyScalar(H(i,.85,1.05))})}let A=S?9:6,ee=Math.round(n/(S?.62:1.05));if(h<4)for(let e=0;e<ee;e++)for(let t=0;t<A;t++){let n=(e+.5)/ee;w[Math.min(4,Math.round(n*4))];let r=(t+.5)/A*.84+.08,a=w[Math.min(3,Math.floor(n*4))],o=w[Math.min(4,Math.floor(n*4)+1)],c=n*4-Math.floor(n*4),l=U(U(a[0].x,o[0].x,c),U(a[1].x,o[1].x,c),r),u=U(U(a[0].z,o[0].z,c),U(a[1].z,o[1].z,c),r);s.push({x:l+H(i,-.1,.1),y:x-.02,z:u+H(i,-.1,.1),ry:i()*6.28,s:S?H(i,1.6,2.1):H(i,.7,1),color:(S?C:m).clone().multiplyScalar(H(i,.92,1.08))})}if(h<3&&i()<.3){let e=w[2],t=(e[0].x+e[1].x)/2,n=(e[0].z+e[1].z)/2;c.push({x:t,y:x-.1,z:n,ry:Math.atan2(l.x-t,1)+H(i,-.6,.6),tiltZ:H(i,-.12,.12),s:H(i,1,1.2)})}}let h=(e,t)=>{let n=new ts;n.setAttribute(`position`,new z(e,3)),n.computeVertexNormals();let r=new ic(n,t);return r.receiveShadow=!0,r},g=e=>new R(e).toArray().map(e=>e.toFixed(4)).join(`,`),_=l4({side:2,key:`pool${t.label}`,fragmentColor:`
    vec3 e = normalize(vWPos - cameraPosition); float low = 1.-clamp(-e.y*2.2,0.,1.);
    vec3 w = mix(mix(vec3(${g(t.waterDeep)}),vec3(${g(t.waterLight)}),.45), mix(vec3(${g(t.skyMid)}),vec3(${g(t.haze)}),.35), .35+.6*low);
    float n = vfbm(vWPos.xz*vec2(1.1,.5)+uTime*.12); w = mix(w, vec3(${g(t.cloud)}), smoothstep(.60,.63,n)*.4);
    diffuseColor.rgb = w;`}),v=h(o,l4({side:2,softNormals:!0,key:`bank${t.label}`,fragmentColor:`diffuseColor.rgb = mix(vec3(${g(t.groundDark)}), vec3(${g(t.ground)}), step(.5, vfbm(vWPos.xz*.42+9.)*.6 + vnoise(vec2(vWPos.x+vWPos.z, vWPos.y*3.))*.4)) * .78;`})),y=v.geometry.getAttribute(`normal`);for(let e=0;e<y.count;e++){let t=tD(y.getX(e)*.3,1,y.getZ(e)*.3).normalize();y.setXYZ(e,t.x,t.y,t.z)}return[h(a,_),v,a3(CC(),l4({vertexColors:!0,side:2,sway:.1,softNormals:!0,key:`grass`}),s,{receive:!0,chunk:20,far:110}),a3(dD(t),iD(),c,{...aD,far:170})]}function gD(e,t,n,r){let i=[],a=[],o=[],s=[-34,-22,-13,-8,-4.4,4.4,8,13,22,34],c=Math.round((r-n)/4),l=new L,u=new L;for(let t=0;t<2;t++)for(let o=0;o<=c;o++)for(let d of s){let s=U(n,r,o/c);e.trail.at(s,l),e.trail.heading(s,u);let f=l.x-u.z*d,p=l.z+u.x*d;i.push(f,Math.max(l.y-.3,e.height(f,p))+.35+t*.5,p),a.push(Math.min(1,Math.max(0,(Math.abs(d)-4.4)/5))*Math.min(1,o/4,(c-o)/4)*(Math.abs(d)>30?0:1))}let d=s.length;for(let e=0;e<2;e++)for(let t=0;t<c;t++)for(let n=0;n<d-1;n++){let r=(e*(c+1)+t)*d+n;o.push(r,r+1,r+d,r+1,r+d+1,r+d)}let f=new ts;f.setAttribute(`position`,new z(i,3)),f.setAttribute(`aFade`,new z(a,1)),f.setIndex(o);let p=new ic(f,new bf({transparent:!0,depthWrite:!1,side:2,uniforms:{...r4,uColor:{value:new R(t.haze).lerp(new R(t.cloud),.5)}},vertexShader:`attribute float aFade; varying float vF; varying vec3 vW; void main(){ vF=aFade; vW=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 uColor; uniform float uTime; varying float vF; varying vec3 vW; ${o4} void main(){ float n=vfbm(vW.xz*.13+vec2(uTime*.05,uTime*.02)+vW.y); gl_FragColor=vec4(uColor, vF*smoothstep(.34,.62,n)*.62*smoothstep(1.5,7.,distance(vW,cameraPosition)));
#include <colorspace_fragment>
}`}));return p.renderOrder=2,p}function _D(e,t,n){let r=e.trail.at(n),i=e.trail.heading(n),a=[],o=[],s=[],c=(t,n=0)=>{let a=r.x+i.z*t+i.x*n,o=r.z-i.x*t+i.z*n;return tD(a,e.height(a,o),o)},l=6,u=c(l).y;for(;l<14&&c(l+.25).y<u+.7;)l+=.25;for(let e=0;e<=40;e++){let t=U(l-.5,l+11,e/40),n=c(t).y;for(let r of[-1,0,1]){let i=c(t,r*2.9*(1+.15*Math.sin(e*1.3)));a.push(i.x+.6,Math.max(i.y,n)+(e?.5:0),i.z),o.push(r,e/40)}}for(let e=0;e<40;e++)for(let t of[0,1]){let n=e*3+t;s.push(n,n+1,n+3,n+1,n+4,n+3)}let d=new ts;d.setAttribute(`position`,new z(a,3)),d.setAttribute(`uv`,new z(o,2)),d.setIndex(s),d.setAttribute(`normal`,new z(a.map((e,t)=>[i.z*-.5,.75,i.x*.5][t%3]),3));let f=e=>new R(e).toArray().join(`,`),p=`mix(vec3(${f(t.waterLight)}), vec3(1.), .55)`,m=new ic(d,l4({side:2,softNormals:!0,key:`fall${t.label}`,vertexHead:`varying vec2 vR;`,vertexBody:`vR = uv;`,fragmentHead:`varying vec2 vR;`,fragmentColor:`float n = vfbm(vec2(vR.x*7., vR.y*4. + uTime*1.6)); diffuseColor.rgb = mix(vec3(${f(t.waterLight)}), ${p}, smoothstep(.44,.5,n)) * .92; if (abs(vR.x) > .5 + n*.7) discard;`})),h=c(l-1),g=new gl(1,28);g.rotateX(-Math.PI/2);let _=new ic(g,l4({softNormals:!0,key:`pool${t.label}`,vertexHead:`varying vec2 vR;`,vertexBody:`vR = position.xz;`,fragmentHead:`varying vec2 vR;`,fragmentColor:`float d = length(vR), n = vfbm(vR*3.); diffuseColor.rgb = mix(vec3(${f(t.waterLight)}), ${p}, step(.72, fract(d*3. - uTime*.7 + n*.5)));`})),v=h.y;for(let e=0;e<6.28;e+=.5)v=Math.max(v,Math.min(h.y+.35,c(l-1+Math.cos(e)*1.5,Math.sin(e)*2.6).y));_.position.set(h.x,v+.06,h.z),_.scale.set(1.7,1,3),_.rotation.y=Math.atan2(-i.x,-i.z);let y=[];for(let e=0;e<15;e++){let n=e/15*6.28,r=c(l-1-Math.cos(n)*1.75,Math.sin(n)*3.05),i=.34+.2*Math.abs(Math.sin(e*2.7));y.push({x:r.x,y:Math.max(r.y,v)-.08,z:r.z,ry:e*2.1,s:i,color:new R(t.rock)})}let b=new Ci;return b.add(m,_,a3(i3(e.level.seed+90),l4({key:`slab`}),y,{far:200})),b}function vD(e,t,n,r){let i=new Ci,a=h4(r+90),o=new L,s=new L,c=(t,n,r={})=>{e.trail.at(t,o),e.trail.heading(t,s);let i=o.x-s.z*n,a=o.z+s.x*n;return{x:i,y:e.height(i,a),z:a,ry:Math.atan2(s.z*Math.sign(n),-s.x*Math.sign(n)),s:1,...r}},l=(t,n)=>{let r=e.trail.nearest(t.x,t.z);return e.openDistance(t.x,t.z,r.d)>n&&!e.taken(r.d,r.s)},u=t=>(e.trail.heading(t,s),Math.atan2(-s.x,-s.z)),d=(t,n)=>e.stops.some(e=>t>e.s-n+2&&t<e.s+n+3);for(let s of t.places??[]){let{from:f,to:p}=s;({village:()=>{let e=[sD(n,r+1,!1),sD(n,r+2,!0),sD(n,r+5,!0)],t=[[],[],[]],o=0;for(let e of[-1,1])for(let n=f+6+(e>0?7:0);n<p-2;n+=H(a,13,17)){let r=c(n,e*H(a,11.6,13.6),{s:H(a,.92,1.12)});r.ry+=H(a,-.25,.25),r.y-=.1,l(r,7.5)&&t[o++%3].push(r);let i=c(n+7,e*H(a,21.5,26),{s:H(a,.95,1.15)});i.ry+=H(a,-.5,.5),l(i,7)&&t[o++%3].push(i)}e.forEach((e,n)=>i.add(a3(e,iD(),t[n],{...aD,far:260})));let s=$(n.bamboo,.8),u=t3([...Array.from({length:7},(e,t)=>G(n3(.045,.045,1.1+t%3*.1,(t-3)*.32,.45,0,6),s)),G(q(tD(-1.1,.4,.05),tD(1.1,.4,.05),.035,.035,5),s),G(q(tD(-1.1,.8,.05),tD(1.1,.78,.05),.035,.035,5),s)]),d=[];for(let e of[-1,1])for(let t=f;t<p;t+=2.3)if(a()<.6){let n=c(t,e*6,{tilt:a()<.22?H(a,.5,1.2):H(a,-.08,.08)});l(n,5)&&d.push(n)}i.add(a3(u,iD(),d,{...aD,far:120}))},terraces:()=>{i.add(...hD(e,n,f,p,a))},graves:()=>{let t=[[],[],[]],r=[],o=[];for(let e of[-1,1])for(let n=f-4;n<p+4;n+=1.9)for(let r of[5.6,7.6,9.8,12.2,15.2,18.6]){if(a()<.26)continue;let i=c(n+H(a,-.4,.4),e*(r+H(a,-.35,.35)),{s:H(a,.8,1.35),tilt:H(a,-.14,.14),tiltZ:a()<.25?H(a,-.38,.38):H(a,-.1,.1)});i.ry+=H(a,-.2,.2),i.y-=.08,l(i,4.8)&&(t[Math.floor(a()*3)].push(i),a()<.3&&o.push({...i,x:i.x+H(a,-.5,.5),z:i.z-.55,tiltZ:H(a,-.2,.2),s:H(a,.9,1.25)}))}for(let[e,t]of[[f+5,-1],[f+27,1],[p-24,-1],[p-8,1]])for(let n=0;n<8;n++){let i=c(e+n*.95,t*4.5,{s:H(a,.92,1.12),tiltZ:H(a,-.05,.05)});l(i,4)&&r.push(i)}lD(n).forEach((e,n)=>i.add(a3(e,iD(),t[n],{...aD,chunk:30,far:120})));let s=t3([-.22,0,.22].map((e,t)=>G(K(.13,1.9+t%2*.3,.03,e,.9,0),rD(n.path,n.bark,.35),.8)));i.add(a3(uD(n),iD(),r,{...aD,far:110}),a3(s,iD(),o,{...aD,chunk:30,far:90}),gD(e,n,f-6,p+6))},torii:()=>{let r=[];for(let n=f-4;n<p+3;n+=2.3)!d(n,8)&&!t.course.some(e=>Math.abs(e.s-n)<3.1)&&(e.trail.at(n,o),r.push({x:o.x,y:o.y,z:o.z,ry:u(n),s:1}));i.add(a3(cD(n),iD(),r,{...aD,chunk:30,far:230}))},pass:()=>{i.add(_D(e,n,f+27),_D(e,n,f+72));let t=[[],[]];for(let e=f+4;e<p-2;e+=H(a,2.2,4.2)){let r=a()<.4,i=-(r?H(a,9.4,12.2):H(a,6.4,8.4)),o=r?H(a,1.8,3):H(a,.7,1.5),s=c(e,i,{ry:a()*6.28,tilt:H(a,-.15,.15),s:o,sy:o*(r?H(a,2,3.2):H(a,.8,1.3)),color:new R(n.rock).multiplyScalar(H(a,.86,1.06))});l(s,4+o*1.1)&&Math.abs(e-f-27)>6&&Math.abs(e-f-72)>6&&t[a()<.5?0:1].push(s)}t.forEach((e,t)=>i.add(a3(i3(r+60+t),l4({fade:!0,key:`slab`}),e,{...aD,far:220})))},castle:()=>{let r=[[],[]],o=[],s=[];for(let n of[-1,1]){for(let i=f-8,o=0;i<p-26;i+=4.4,o++){let s=c(i,n*4.9,{ry:u(i)+H(a,-.15,.15),s:H(a,.95,1.08)});if(l(s,4.4))r[o%2].push(s);else{let a=c(i,n*13.4,{ry:u(i)});Math.hypot(a.x-e.clearing.x,a.z-e.clearing.z)>t.clearing.radius-2.5&&r[o%2].push(a)}}for(let e=f-3;e<p-26;e+=8.8){let t=c(e,n*4.4);l(t,4)&&o.push(t)}for(let e=f-4;e<p-1;e+=6){let t=c(e,n*17.5);t.y-=.15,s.push(t)}}for(let t=0;t<8;t++){let n=t/8*6.28+.39,r=e.clearing.x+Math.cos(n)*11.5,i=e.clearing.z+Math.sin(n)*11.5;e.trail.nearest(r,i).d>5.5&&o.push({x:r,y:e.height(r,i),z:i,s:1.25})}let d=e.trail.at(e.trail.length),[m,h,g]=t.temple.pos,_=tD(m,h-.4,g+13*t.temple.scale);for(let t=1;t<7;t++)for(let n of[-1,1]){let r=d.clone().lerp(_,t/7),i=r.x+n*5.2;o.push({x:i,y:Math.max(e.height(i,r.z),r.y-.5),z:r.z,s:1.2})}[new R(n.wood),new R(n.roof).multiplyScalar(.6)].forEach((e,t)=>{let a=mD(n,e);i.add(a3(a.pole,iD(),r[t],{cast:!0,far:230}),a3(a.cloth,l4({vertexColors:!0,side:2,sway:.035,fade:!0,key:`banner`}),r[t],{cast:!0,far:230}))});let v=pD(n);i.add(a3(v.iron,iD(),o,{cast:!0,far:160}),a3(v.fire,xE(n.lantern),o,{far:200}),a3(fD(n),iD(),s,{...aD,far:260}))}})[s.kind]?.()}return i}function yD(e){let t=new bf({side:1,depthWrite:!1,uniforms:{...r4,uTop:{value:new R(e.skyTop)},uMid:{value:new R(e.skyMid)},uCloud:{value:new R(e.cloud)},uCloudShade:{value:new R(e.cloudShade)},uStars:{value:e.stars}},vertexShader:`varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uTop,uMid,uHaze,uHazeSun,uSunDir,uSunColor,uCloud,uCloudShade; uniform float uTime,uStars;
      ${o4}
      float puffs(vec2 q){ return vfbm(q) * .75 + vnoise(q*4.3) * .12; }
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        float s = max(dot(d,uSunDir),0.);
        vec3 c = mix(uMid,uTop,smoothstep(.12,.62,h));
        c = mix(mix(uHaze,uHazeSun,pow(s,4.)),c,smoothstep(-.02,.24,h));
        if(uStars>0.){ vec2 g=d.xz/(h+.35)*38.; vec2 id=floor(g); float r=hash21(id);
          float tw=.6+.4*sin(uTime*2.+r*60.);
          c += uStars*tw*step(.93,r)*smoothstep(.12,.0,length(fract(g)-.5))*smoothstep(.05,.3,h); }
        c += uSunColor * (pow(s,24.)*.16 + pow(s,220.)*.35);
        c = mix(c, uSunColor*1.15, smoothstep(.9986,.9990,s));
        // Tall painted cloud banks near the horizon.
        float az = atan(d.x,-d.z);
        vec2 q = vec2(az*3.2 + uTime*.004, h*7.);
        float bank = puffs(q) + .10 - smoothstep(.02,.5,h)*.42 - smoothstep(.12,.0,h)*.25;
        float m = smoothstep(.40,.425,bank);
        float lit = puffs(q + vec2(uSunDir.x*.22,.26));
        vec3 cc = mix(uCloud,uCloudShade,smoothstep(.40,.47,lit)*.85);
        cc = mix(cc, uHaze, smoothstep(.3,.02,h)*.55);
        c = mix(c,cc,m*.95);
        // Thin brushed streaks higher up.
        vec2 w = d.xz/(h+.25); float st = vfbm(vec2(w.x*1.2+uTime*.006, w.y*4.5)+40.);
        c = mix(c,uCloud,smoothstep(.60,.78,st)*.5*smoothstep(.25,.5,h));
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`}),n=new ic(new lf(1400,48,32),t);return n.frustumCulled=!1,n.renderOrder=-10,n}function bD(e,t){let n=[],r=[],i=[],a=new R(e.mountain),o=new R(e.mountainCap),s=new R(e.moss).lerp(a,.45),c=new R;for(let e=0;e<=70;e++){let i=e/70,l=U(210,1050,i);for(let e=0;e<=480;e++){let u=e/480*Math.PI*2,d=Math.sin(u)*l,f=-Math.cos(u)*l,p=x4(d*.0031+40,f*.0031+40,t+60,5),m=.45+.55*Math.sin(i*Math.PI*3)**2,h=-35+p**1.45*m*U(150,560,i)*W(0,.12,i);n.push(d,h,f);let g=W(178,192,h+(x4(d*.03,f*.03,3,2)-.4)*90);c.copy(s).lerp(a,W(-10,60,h)).lerp(o,g),r.push(c.r,c.g,c.b)}}for(let e=0;e<70;e++)for(let t=0;t<480;t++){let n=e*481+t,r=n+1,a=n+480+1,o=a+1;i.push(n,r,a,r,o,a)}let l=new ts;l.setAttribute(`position`,new z(n,3)),l.setAttribute(`color`,new z(r,3)),l.setIndex(i),l.computeVertexNormals();let u=new ic(l,l4({vertexColors:!0,side:2,haze:.42,key:`mountains`}));return u.frustumCulled=!1,u}var xD=-125,SD=125,CD=75,wD=430,TD={grass:95,litter:65,slabs:110,stalks:210,trees:300,rocks:230,lanterns:200};function ED(e,t){let n=-(e.level.depth??wD),r=Math.round(316*(CD-n)/505),i=[],a=[],o=[];for(let t=0;t<=r;t++)for(let o=0;o<=156;o++){let s=o/156*2-1,c=Math.sign(s)*Math.abs(s)**1.5*SD,l=U(CD,n,t/r),u=e.trail.nearest(c,l);i.push(c,e.height(c,l,u),l),a.push(e.wornDistance(c,l,u),e.riverDistance(c,l))}for(let e=0;e<r;e++)for(let t=0;t<156;t++){let n=e*157+t,r=n+1,i=n+156+1,a=i+1;o.push(n,r,i,r,a,i)}let s=new ts;s.setAttribute(`position`,new z(i,3)),s.setAttribute(`aOpen`,new z(a,2)),s.setIndex(o),s.computeVertexNormals();let c=e=>{let t=new R(e);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},l=e.clearing,u=l4({key:`terrain${t.label}${e.level.name}`,vertexHead:`attribute vec2 aOpen; varying vec2 vOpen; varying vec3 vUpN;`,vertexBody:`vOpen = aOpen; vUpN = normal;`,fragmentHead:`varying vec2 vOpen; varying vec3 vUpN;`,fragmentColor:`
      float big = vfbm(vWPos.xz*.07), mid = vfbm(vWPos.xz*.42+9.), fine = vnoise(vWPos.xz*vec2(2.6,1.9));
      vec3 g = mix(${c(t.ground)}, ${c(t.groundDark)}, smoothstep(.42,.60,big*.6+mid*.4));
      g *= .97 + .06*step(.55,mid);
      float slope = 1.-normalize(vUpN).y;
      vec3 rk = mix(${c(t.rock)}, ${c(t.rock)}*.78, smoothstep(.45,.55,vnoise(vec2(vWPos.x*.25+vWPos.z*.25, vWPos.y*1.1))));
      g = mix(g, rk, smoothstep(.27,.33,slope + (mid-.5)*.16));
      float arena = length(vWPos.xz - vec2(${l.x.toFixed(2)},${l.z.toFixed(2)}));
      float worn = min(vOpen.x - ${e.level.pathWidth.toFixed(2)}, arena - ${(e.level.clearing.radius*.62).toFixed(2)});
      worn += (mid-.5)*1.5 + (fine-.5)*.35;
      vec3 dirt = ${c(t.path)} * (.93 + .10*step(.5,mid) + .05*step(.62,fine));
      g = mix(g, ${c(t.path)}*.74, 1.-smoothstep(.16,.24,worn));
      g = mix(g, dirt, 1.-smoothstep(-.06,.02,worn));
      float bank = vOpen.y - ${(e.level.river.width+.6).toFixed(2)} + (mid-.5)*2.;
      g = mix(g, mix(${c(t.pathStone)},${c(t.rock)},step(.5,fine))*.9, 1.-smoothstep(.0,.25,bank));
      diffuseColor.rgb = g;`});if(!e.level.places){let e=new ic(s,u);return e.receiveShadow=!0,e.name=`terrain`,e}let d=new Ci,f=new L,p=new ya;d.name=`terrain`;for(let e=0;e<r;e+=40){let t=new ts,n=Math.min(40,r-e);for(let e of[`position`,`normal`,`aOpen`])t.setAttribute(e,s.getAttribute(e));t.setIndex(o.slice(e*156*6,(e+n)*156*6)),p.makeEmpty();for(let t=e*157;t<(e+n+1)*157;t++)p.expandByPoint(f.fromArray(i,t*3));t.boundingBox=p.clone(),t.boundingSphere=p.getBoundingSphere(new vo);let a=new ic(t,u);a.receiveShadow=!0,d.add(a)}return d}function eO(e,t){let n=e.level.river.width+2.5,r=[],i=[],a=[];for(let t=0;t<=160;t++)for(let a of[-1,1]){let o=U(xD,SD,t/160);r.push(o,e.riverY,e.riverZ(o)+a*n),i.push(o,a*n)}for(let e=0;e<160;e++){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}let o=new ts;o.setAttribute(`position`,new z(r,3)),o.setAttribute(`uv`,new z(i,2)),o.setAttribute(`normal`,new z(r.map((e,t)=>+(t%3==1)),3)),o.setIndex(a);let s=l4({side:2,key:`river${t.label}`,vertexHead:`varying vec2 vR;`,vertexBody:`vR = uv;`,fragmentHead:`varying vec2 vR;`,fragmentColor:`
      vec3 deep = vec3(${new R(t.waterDeep).toArray().join(`,`)}), light = vec3(${new R(t.waterLight).toArray().join(`,`)});
      float a = abs(vR.y);
      float n = vfbm(vec2(vR.x*.55 - uTime*.9, vR.y*1.5));
      float n2 = vfbm(vec2(vR.x*.35 - uTime*.55, vR.y*2.6)+30.);
      vec3 c = mix(deep, light, smoothstep(1.,${e.level.river.width.toFixed(1)},a)*.55);
      c = mix(c, light, smoothstep(.52,.55,n)*.45);
      float foam = smoothstep(.60,.62,n2) + smoothstep(-.02,.03, a + (n-.5)*1.6 - ${(e.level.river.width-.55).toFixed(2)});
      diffuseColor.rgb = mix(c, vec3(1.), clamp(foam,0.,1.)*.85);`});s.gradientMap=null;let c=new ic(o,s);return c.receiveShadow=!0,c}function tO(e,t,n,r){let i=new Ci,a=h4(r+1),[o,,s]=t.temple.pos,[c,l]=t.temple.view??[23,82],u=t.temple.hill?.[1]??25,d=!!t.places,f=t.depth??wD,p=e=>d?{far:e}:{},m=(e,t)=>Math.hypot(e-o,t-s)<u,h=t.pathWidth+2.2,g=(e,n=0)=>e<t.bamboo.fromZ+n&&e>t.bamboo.toZ-n,_={maple:yC(`maple`),bamboo:yC(`bamboo`)},v=l4({map:_.maple,alphaTest:.5,side:2,vertexColors:!0,sway:.012,fade:!0,softNormals:!0,key:`leaf`}),y=l4({vertexColors:!0,fade:!0,key:`wood`}),b=[[],[],[],[]],x=[],S=[],C=nD(n),w=Array.from({length:Math.floor(e.trail.length/3)},(t,n)=>vC(e,n*3).pos),T=[];for(let i=0,u=0;u<t.counts.trees&&i<(d?4e4:2e4);i++){let i=H(a,60,30-f),p=a()<.5?-1:1,_=a()<.3,v=g4(e.trail.at(e.trail.nearest(0,i).s).x+p*(_?H(a,h+.6,14):H(a,12,105)),-120,120),y=e.openDistance(v,i);if(y<h+.6||e.taken(y-1.5,e.trail.nearest(v,i).s)||e.riverDistance(v,i)<t.river.width+3||m(v,i)||g(i,6)&&y<17||w.some(e=>Math.hypot(e.x-v,e.z-i)<6.6)||Math.abs(v-o)<c&&i<s+l&&i>s)continue;let E=d?e.place(e.trail.nearest(v,i).s):null;if(E&&(E===`terraces`&&y<46||E===`village`&&y<26&&a()<.72||E===`graves`&&y<6.4||E===`castle`&&y<14||E===`pass`&&y<13))continue;let D=H(a,.8,1.45)*(y>40?1.35:1);if(T.some(e=>Math.hypot(e.x-v,e.z-i)<(e.r+D)*1.5))continue;T.push({x:v,z:i,r:D});let O=E===`torii`?.92:E===`graves`?.62:E===`pass`||E===`castle`?.8:E===`bamboo`?.5:.12;if(E===`graves`&&y<20){S.push({x:v,y:e.height(v,i)-.15,z:i,ry:a()*6.28,s:D*H(a,.8,1.15)}),u++;continue}if(E&&a()<O){let t=D*H(a,.95,1.4);x.push({x:v,y:e.height(v,i)-.3,z:i,ry:a()*6.28,s:t,sy:t*H(a,1,1.3),color:C.clone().multiplyScalar(H(a,.86,1.12))}),u++;continue}let k=Math.floor(g4(y4(v*.03,i*.03,r+21)*1.3-.15,0,.999)*n.leaves.length),A=new R(a()<.72?n.leaves[k]:n.leaves[Math.floor(a()*n.leaves.length)]).multiplyScalar(H(a,.93,1.08));b[u%4].push({x:v,y:e.height(v,i)-.1,z:i,ry:a()*6.28,s:D,sy:D*H(a,.92,1.18),color:A}),u++}b.forEach((e,t)=>{let a=xC(r+t,n.bark,n.leafShade);i.add(a3(a.wood,y,e.map(({color:e,...t})=>t),{cast:!0,receive:!0,...p(TD.trees)})),i.add(a3(a.leaves,v,e,{cast:!0,...p(TD.trees)}))}),d&&[0,1].forEach(e=>{let t=x.filter((t,n)=>n%2===e),a=wC(r+40+e,n.bark,n.groundDark);i.add(a3(a.wood,y,t.map(({color:e,...t})=>t),{cast:!0,receive:!0,...p(TD.trees)})),i.add(a3(a.leaves,l4({map:_.bamboo,alphaTest:.5,side:2,vertexColors:!0,sway:.004,fade:!0,softNormals:!0,key:`leaf`}),t,{cast:!0,...p(TD.trees)})),i.add(a3(TC(r+50+e,n.bark),y,S.filter((t,n)=>n%2===e),{cast:!0,receive:!0,...p(TD.trees)}))});let E=[];for(let n=0;E.length<t.bamboo.count&&n<2e4;n++){let n=H(a,t.bamboo.fromZ,t.bamboo.toZ),r=e.trail.at(e.trail.nearest(0,n).s).x+(a()<.5?-1:1)*(h+a()**1.4*15),i=e.trail.nearest(r,n);if(e.openDistance(r,n,i.d)<h||e.taken(i.d,i.s)||e.riverDistance(r,n)<t.river.width+3)continue;let o=H(a,.75,1.2);E.push({x:r,y:e.height(r,n),z:n,ry:a()*6.28,tilt:H(a,-.07,.07),tiltZ:H(a,-.07,.07),s:o})}i.add(a3(SC(n.bamboo),l4({vertexColors:!0,sway:.006,fade:!0,key:`stalk`}),E,{cast:!0,receive:!0,...p(TD.stalks)})),i.add(a3(function(e){let t=(e,t,n)=>new L(e,t,n);return bC([{c:t(.2,6.2,0),r:.8},{c:t(-.3,7.6,.2),r:1},{c:t(.1,9.1,-.1),r:.9}],9,.85,8,new R(e))}(n.groundDark),l4({map:_.bamboo,color:n.bambooLeaf,alphaTest:.5,side:2,vertexColors:!0,sway:.006,fade:!0,softNormals:!0,key:`leaf`}),E,{cast:!0,...p(TD.stalks)}));let D=[];for(let i=0;D.length<t.counts.grass&&i<(d?34e4:16e4);i++){let i=a()*e.trail.length,o=e.trail.at(i),s=e.trail.heading(i),c=(a()<.5?-1:1)*(t.pathWidth-.1+a()**1.7*24),l=H(a,-2,2),u=o.x-s.z*c+s.x*l,d=o.z+s.x*c+s.z*l,f=e.wornDistance(u,d),p=Math.hypot(u-e.clearing.x,d-e.clearing.z)-t.clearing.radius*.62;if(Math.min(f-t.pathWidth,p)<.25+y4(u,d,2)*.8||e.riverDistance(u,d)<t.river.width+1.4||b4(u*.16,d*.16,r+30,2)<.36)continue;let m=H(a,.7,1.5),h=n.grass[Math.floor(g4(y4(u*.12,d*.12,r+31)*1.2-.1,0,.999)*n.grass.length)];D.push({x:u,y:e.height(u,d)-.03,z:d,ry:a()*6.28,s:m,color:new R(h).multiplyScalar(H(a,.92,1.08))})}i.add(a3(CC(),l4({vertexColors:!0,side:2,sway:.16,softNormals:!0,key:`grass`}),D,{receive:!0,chunk:24,...p(TD.grass)}));let O=[];for(;O.length<t.counts.groundLeaves;){let r=a()*e.trail.length,i=e.trail.at(r),o=i.x+H(a,-1,1)*H(a,0,13),s=i.z+H(a,-3,3);e.riverDistance(o,s)<t.river.width+2.6||O.push({x:o,y:e.height(o,s)+.035,z:s,ry:a()*6.28,tilt:H(a,-.2,.2),s:H(a,.07,.15),color:o3(a,n.leaves)})}let k=new gl(1,5).rotateX(-Math.PI/2).scale(1,1,.6);return i.add(a3(k,l4({side:2,softNormals:!0,key:`litter`}),O,{receive:!0,...p(TD.litter),...d?{chunk:30}:{}})),i}function nO(e,t,n,r){let i=new Ci,a=h4(r+2),o=l4({fade:!0,key:`rock${n.label}`,vertexHead:`varying float vUp;`,vertexBody:`
      #ifdef USE_INSTANCING
        vUp = normalize(mat3(instanceMatrix)*normal).y;
      #else
        vUp = normal.y;
      #endif`,fragmentHead:`varying float vUp;`,fragmentColor:`diffuseColor.rgb = mix(diffuseColor.rgb, ${(e=>{let t=new R(e);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`})(n.moss)}, smoothstep(.70,.76,vUp + (vfbm(vWPos.xz*1.7)-.5)*.5));`}),s=[[],[],[]],c=!!t.places,l=e=>c?{far:e}:{};for(let r=0,i=0;i<t.counts.rocks&&r<8e3;r++){let r=H(a,40,90-(t.depth??wD)),o=a()<(c?.14:.3),l=o?H(a,-55,55):e.trail.at(e.trail.nearest(0,r).s).x+(a()<.5?-1:1)*H(a,t.pathWidth+1,40),u=o?e.riverZ(l)+(a()<.5?-1:1)*H(a,t.river.width-1.4,t.river.width+2):r,d=e.openDistance(l,u),f=o?H(a,.35,1.1):H(a,.3,.8)*(1+W(6,30,d)*H(a,1,5)),p=e.trail.nearest(l,u);e.taken(p.d-f,p.s)||e.place(p.s)===`terraces`&&d<44||d<t.pathWidth+.7+f*1.3||Math.hypot(l-t.temple.pos[0],u-t.temple.pos[2])<(t.temple.hill?.[1]??32)||s[i++%3].push({x:l,y:e.height(l,u)+f*.12,z:u,ry:a()*6.28,tilt:H(a,-.25,.25),s:f,sy:f*H(a,.7,1.5),color:new R(n.rock).multiplyScalar(H(a,.88,1.1))})}s.forEach((e,t)=>i.add(a3(i3(r+t*7),o,e,{cast:!0,receive:!0,...l(TD.rocks)})));let u=[];for(let r=1;r<e.trail.length-1;r+=H(a,.5,.8)){if(r>e.bridge.from-.6&&r<e.bridge.to+.6)continue;let i=e.trail.at(r),o=e.trail.heading(r),s=H(a,-1,1)*H(a,.4,1)*t.pathWidth*.8,c=i.x-o.z*s,l=i.z+o.x*s;u.push({x:c,y:e.height(c,l)-.02,z:l,ry:a()*6.28,s:H(a,.34,.62),sy:.09,color:new R(n.pathStone).multiplyScalar(H(a,.9,1.08))})}i.add(a3(new _l(.88,1,1,7),l4({key:`slab`}),u,{receive:!0,...l(TD.slabs)}));let d=SE(n),f=[],p=1,m=t.pathWidth+1.2;for(let n=14;n<e.trail.length;n+=t.counts.lanternEvery){p=-p;let r=e.place(n);if(r===`torii`||r===`castle`||e.taken(m,n)||n>e.bridge.from-3&&n<e.bridge.to+3)continue;let i=e.trail.at(n),a=e.trail.heading(n),o=i.x-a.z*m*p,s=i.z+a.x*m*p;Math.hypot(o-e.clearing.x,s-e.clearing.z)<t.clearing.radius||e.pockets.some(e=>Math.hypot(o-e.x,s-e.z)<6.5)||f.push({x:o,y:e.height(o,s),z:s,ry:Math.atan2(a.x,a.z),s:1.05})}for(let n=0;n<6;n++){let r=n/6*Math.PI*2+.52,i=t.clearing.radius-2,a=e.clearing.x+Math.cos(r)*i,o=e.clearing.z+Math.sin(r)*i;e.trail.nearest(a,o).d>3&&f.push({x:a,y:e.height(a,o),z:o,ry:-r,s:1.25})}return i.add(a3(d.stone,l4({vertexColors:!0,side:2,fade:!0,key:`solid`}),f,{cast:!0,receive:!0,...l(TD.lanterns)})),i.add(a3(d.light,a4(new ps({color:n.lantern})),f,l(TD.lanterns))),i}function rO(e,t){let n=new gl(.075,5).scale(1,.6,1),r=h4(99),i=new Float32Array(t*4).map(()=>r());n.setAttribute(`aSeed`,new Sc(i,4));let a=new ps({side:2});a.onBeforeCompile=e=>{Object.assign(e.uniforms,r4),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aSeed; uniform float uTime,uWind;`).replace(`#include <project_vertex>`,`
        vec3 bx = vec3(34.,15.,34.);
        vec3 w = aSeed.xyz*bx + vec3(1.3*uWind,-.75-.5*aSeed.w,.7*uWind)*uTime;
        w += vec3(sin(uTime*1.1+aSeed.x*40.),0.,cos(uTime*.9+aSeed.y*40.))*.6;
        w = mod(w - cameraPosition, bx) - bx*.5 + cameraPosition;
        float a = uTime*(1.5+2.*aSeed.w)+aSeed.x*30., b = uTime*(1.+aSeed.z)+aSeed.y*30.;
        vec3 q = position*(.7+aSeed.w*.9)*smoothstep(1.8,4.5,distance(w,cameraPosition));
        q.yz = mat2(cos(a),sin(a),-sin(a),cos(a))*q.yz; q.xz = mat2(cos(b),sin(b),-sin(b),cos(b))*q.xz;
        vec4 mvPosition = viewMatrix*vec4(w+q,1.);
        gl_Position = projectionMatrix*mvPosition;`)};let o=new rl(n,a,t);for(let n=0;n<t;n++)o.setColorAt(n,o3(r,e.leaves,.12));return o.frustumCulled=!1,o}var iO=class{palette;level;group=new Ci;land;sun;leaves;sky;peaks;near=[];constructor(e,t,n,r=!1){this.palette=t;let i=t,a=this.level=r?{...e,counts:{...e.counts,grass:Math.round(e.counts.grass*.35),groundLeaves:Math.round(e.counts.groundLeaves*.5)}}:e;this.land=new yE(a,n),r4.uHaze.value.set(i.haze),r4.uHazeSun.value.set(i.hazeSun),r4.uHazeDensity.value=i.hazeDensity,r4.uSunColor.value.set(i.sun),r4.uSunDir.value.set(.62,.62,-.32).normalize(),this.sky=yD(i),this.peaks=bD(i,n),this.leaves=rO(i,420),this.group.add(this.sky,this.peaks,ED(this.land,i),eO(this.land,i),this.leaves,tO(this.land,a,i,n),nO(this.land,a,i,n),EE(this.land,i));let o=this.land.trail.at(13),s=CE(i);s.position.copy(o),s.position.y-=.05;let c=this.land.trail.heading(13);s.rotation.y=Math.atan2(-c.x,-c.z),s.scale.set((a.pathWidth+.75)/2.43,1.52,1.4);let l=a.temple.castle?eD(i):wE(i);l.position.set(...a.temple.pos),l.scale.setScalar(a.temple.scale);let u=this.land.trail.at(this.land.trail.length);u.z+=.5;let d=new L(l.position.x,l.position.y-.4,l.position.z+(a.temple.castle?13:10.8)*a.temple.scale);this.group.add(s,l,TE(u,d,i,a.temple.castle?7:5.4)),a.places&&this.group.add(vD(this.land,a,i,n)),this.group.traverse(e=>{let t=e.userData.far;e instanceof rl&&t&&this.near.push({mesh:e,far:t,middle:e.boundingSphere.center,r:e.boundingSphere.radius})}),this.sun=new sm(i.sun,i.sunIntensity),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(r?1024:2048);let f=this.sun.shadow.camera;f.left=f.bottom=-30,f.right=f.top=30,f.near=1,f.far=170,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.group.add(this.sun,this.sun.target,new yp(i.shadowTint,i.bounce,i.ambient))}follow(e,t){this.sky.position.copy(e),this.peaks.position.set(e.x*.9,e.y*.5,e.z*.86),r4.uMistY.value=t.y-6;for(let t of this.near)t.mesh.visible=t.middle.distanceTo(e)-t.r<t.far;let n=60/this.sun.shadow.mapSize.x,r=e=>Math.round(e/n)*n;this.sun.target.position.set(r(t.x),r(t.y),r(t.z)),this.sun.position.copy(this.sun.target.position).addScaledVector(r4.uSunDir.value,90)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{if(e instanceof ic){e.geometry.dispose();for(let t of[e.material].flat())t.map?.dispose(),t.dispose()}e instanceof rl&&e.dispose()}),this.sun.dispose()}},aO=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},oO=(e,t)=>Math.min(t,Math.max(-t,e)),sO=class{s;value=0;spot=null;rest={head:0,slope:0};tilt=0;began=0;sure=0;held=0;busyAt=-9;rolledAt=-9;waiting=!1;seenAt=0;easedAt=0;constructor(e){this.s=e}update(e){let t=this.s,{t:n}=e,r=Math.min(e.dt,.05),i=e=>1-Math.exp(-r/e),a=(e.head-e.middle)/e.unit;this.spot===null&&(this.spot=e.head,this.began=n,this.rest={head:oO(a,t.crook),slope:oO(e.slope,t.crook)}),this.seenAt=this.easedAt=n;let o=n=>{this.rest.head=oO(this.rest.head+(a-this.rest.head)*n,t.crook),this.rest.slope=oO(this.rest.slope+(e.slope-this.rest.slope)*n,t.crook)};if(n-this.began<t.settle){let t=r/Math.max(n-this.began,.001);return o(t),this.spot+=(e.head-this.spot)*t,this.value=0}let s=(e.head-this.spot)/e.unit,c=e.slope-this.rest.slope,l=a-this.rest.head+c*aO(.03,.12,s*Math.sign(c)),u=(l+Math.sign(l)*Math.min(Math.abs(l),t.help*Math.max(0,s*Math.sign(l))))*e.facing;e.busy&&(this.busyAt=n);let d=n-this.busyAt<.35;this.tilt+=(u-this.tilt)*i(d?t.smoothBusy:t.smooth);let f=Math.abs(this.tilt),p=f<t.dead&&Math.abs(u)<t.dead;if(e.rolling?(this.rolledAt=n,this.waiting=!0):this.waiting&&(p||n-this.rolledAt>.8)&&(this.waiting=!1),p&&!e.rolling?(this.held=0,this.spot+=(e.head-this.spot)*i(.7),!d&&e.facing>=1&&(this.sure+=r,o(i(4)))):e.rolling||(this.held+=r,this.sure<3&&Math.abs(a+e.slope)<Math.abs(this.rest.head+this.rest.slope)?o(i(1.5)):this.held>t.relearn&&(o(i(2)),this.spot+=(e.head-this.spot)*i(2),this.sure=0)),e.rolling||this.waiting)return this.value=0;let m=1-aO(t.tired,t.tired+2,this.held),h=Math.min(1,Math.max(0,(f-t.dead)/(t.full-t.dead)))*m;return this.value=h?Math.sign(this.tilt)*h:0}miss(e){if(e-this.seenAt>this.s.hold){let t=Math.exp(-Math.max(0,e-Math.max(this.easedAt,this.seenAt+this.s.hold))/this.s.fade);this.value*=t,this.tilt*=t,Math.abs(this.value)<.02&&(this.value=0)}return this.easedAt=Math.max(this.easedAt,e),this.value}},cO={startSpeed:4.5,endSpeed:1.8,minTravel:.75,maxSeconds:.6,rest:.3,turnBack:.18,earlySpeed:5.5,earlyTravel:.55};function lO(e){let t=e[0],n=e[e.length-1],r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].y-e[t-1].y));let i=r[r.length-1]||1,a=0,o=0,s=0;e.forEach((e,c)=>{let l=r[c]/i,u=2*l*(1-l);a+=u*(e.x-(1-l)**2*t.x-l*l*n.x),o+=u*(e.y-(1-l)**2*t.y-l*l*n.y),s+=u*u});let c=s>1e-6?{x:a/s,y:o/s}:{x:(t.x+n.x)/2,y:(t.y+n.y)/2};return Array.from({length:12},(e,r)=>{let i=r/11,a=1-i;return{x:a*a*t.x+2*a*i*c.x+i*i*n.x,y:a*a*t.y+2*a*i*c.y+i*i*n.y}})}var uO=class{speed=0;path=[];last=null;going=!1;peak=0;live=null;get active(){return this.going}use(e){this.live=e}lose(){this.live=null,this.last=null,this.going=!1,this.path=[],this.speed=0}update(e){let t=cO,n=this.last;if(this.last=e,!n)return null;let r=e.t-n.t;if(r<=0)return this.last=n,null;if(this.speed+=(Math.hypot(e.x-n.x,e.y-n.y)/r-this.speed)*(1-Math.exp(-r*35)),!this.going)return this.speed>t.startSpeed&&(this.going=!0,this.live=null,this.peak=this.speed,this.path=[n,e]),null;this.path.push(e),this.peak=Math.max(this.peak,this.speed);let i=this.path[0],a=e=>Math.hypot(e.x-i.x,e.y-i.y),o=0;this.path.forEach((e,t)=>{a(e)>a(this.path[o])&&(o=t)});let s=a(this.path[o]),c=s-a(e)>t.turnBack;if(!c&&this.speed>=t.endSpeed&&e.t-i.t<=t.maxSeconds){if(s<t.earlyTravel||this.speed<t.earlySpeed&&!this.live)return null;let n=b6(lO(this.path));return n?this.live?(this.live.points=n.points,null):{stroke:n,from:i.t,to:e.t,peak:this.peak,early:!0}:null}let l=this.path.slice(0,o+1),u=this.path.slice(o);this.going=c,this.path=c?u:[];let d=s>=t.minTravel?b6(lO(l)):null,f=this.peak,p=this.live;return this.peak=this.speed,this.live=null,p?(d&&(p.points=d.points),null):d?{stroke:d,from:i.t,to:l[l.length-1].t,peak:f,early:!1}:null}},dO={minSeen:.4,maxGap:.18,raiseHeight:.05,raiseHold:.18,duck:.42,duckStanding:.66,rollAside:.75,rollDip:.13,quickMove:.8,quickFall:.33,sideways:.24,duckEnd:.24,duckMaxSeconds:3,jump:.28,jumpHead:.18,landing:.4,windUp:.15,oneLower:.35,chargeHold:.3,crossHold:.06,crossRelease:.15,lean:{dead:.13,full:.32,help:.5,crook:.2,settle:1,smooth:.12,smoothBusy:.7,tired:20,relearn:40,hold:.4,fade:.2}},fO=class{v=null;raw=null;speed=0;next(e,t,n){if(!this.v||!this.raw||t>.3)return this.speed=0,this.raw={x:e.x,y:e.y},this.v={x:e.x,y:e.y};let r=e=>1-Math.exp(-2*Math.PI*e*t);this.speed+=(Math.hypot(e.x-this.raw.x,e.y-this.raw.y)/Math.max(t,.001)/n-this.speed)*r(2.5);let i=r(.8+Math.max(0,this.speed-1.5)*3);return this.raw={x:e.x,y:e.y},this.v={x:this.v.x+(e.x-this.v.x)*i,y:this.v.y+(e.y-this.v.y)*i}}},pO=[`nose`,`head`,`shoulderL`,`shoulderR`,`elbowL`,`elbowR`,`wristL`,`wristR`],mO=(e,t,n,r)=>{let i=(e,t,n)=>(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x);return i(e,t,n)*i(e,t,r)<0&&i(n,r,e)*i(n,r,t)<0},hO=class{body=null;scale=0;duckAmount=0;blocking=!1;dodging=!1;leaning=new sO(dO.lean);get lean(){return this.leaning.value}hands={left:new uO,right:new uO};filters=Object.fromEntries(pO.map(e=>[e,new fO]));seenAt={};trail=[];quietUntil=0;windUp=null;headTop=null;headMid=0;headTrail=[];duckSince=0;jumps=!1;ground=null;climb=[];inAir=!1;airT=0;lowT=0;owed=null;crossSince=null;uncrossSince=null;raisedSince=null;raised=null;forward=!1;highSince=0;powerReady=!0;lastTime=null;update(e){let t=dO,n=e.time,r=this.lastTime===null?0:n-this.lastTime,i=[],a=()=>({events:i,blocking:this.blocking,dodging:this.dodging,lean:this.lean,raised:this.raised,forward:this.forward});if(this.lastTime!==null&&r<=0)return a();this.lastTime=n;let o=Math.hypot(e.shoulderL.x-e.shoulderR.x,e.shoulderL.y-e.shoulderR.y);if(Math.min(e.shoulderL.seen,e.shoulderR.seen)<t.minSeen||!(o>0))return this.leaning.miss(n),a();this.scale?this.dodging||(this.scale+=(o-this.scale)*(1-Math.exp(-r/(o>this.scale?.4:6)))):this.scale=o;let s={time:n};for(let r of pO){let i=r===`head`?e.head??e.nose:e[r];i.seen>=t.minSeen||!this.body?(s[r]={...this.filters[r].next(i,n-(this.seenAt[r]??n),this.scale),seen:i.seen},this.seenAt[r]=n):s[r]={...this.body[r],seen:i.seen}}this.body=s;let c=e=>n-(this.seenAt[e]??-9)<=t.maxGap,l=(s.shoulderL.x+s.shoulderR.x)/2,u=(s.shoulderL.y+s.shoulderR.y)/2,d=e=>({x:(e.x-l)/this.scale,y:(e.y-u)/this.scale}),f=d(s.wristL),p=d(s.wristR),m=d(s.nose);this.jumps&&this.watchJump(n,r,u,s.nose.y,c(`nose`),i);let h=s.nose.y,g=s.nose.x,_=this.scale;if(c(`nose`)){this.headTop===null&&(this.headTop=h,this.headMid=g);let e=h>this.headTop,a=this.dodging?e?.5:1/0:e?.35:5;this.headTop+=(h-this.headTop)*(1-Math.exp(-r/a)),this.jumps&&this.ground&&(this.inAir||n-this.airT<t.landing)&&(this.headTop=Math.min(this.headTop,this.ground.head));let o=(this.headTop-h)/_,c=(g-this.headMid)/_;this.dodging||(this.headMid+=(g-this.headMid)*(1-Math.exp(-r/1.5)));let l=this.headTrail;for(l.length&&n-l.at(-1).t>.3&&(l.length=0),l.push({t:n,x:g,y:h});n-l[0].t>.400001;)l.shift();let u=0,d=0;for(let e of l)d=Math.max(d,(e.y-h)/_),n-e.t<=.3+1e-6&&(u=Math.max(u,Math.hypot(e.x-g,e.y-h)/_));let f=(s.head.x-(this.leaning.spot??s.head.x))/_,p=f*c>0?Math.abs(f):0,m=Math.max(Math.abs(f),Math.abs(c))<Math.max(t.sideways,o*.6),v=Math.max(0,o-f*f/3.9),y=m||d>t.quickFall&&v>t.rollDip?o/(this.jumps?t.duckStanding:t.duck):0,b=o>t.rollDip&&u>t.quickMove-Math.min(.2,v)?p/t.rollAside:0;if(this.duckAmount=Math.max(0,y,b),!this.dodging&&this.duckAmount>1&&!(this.jumps&&(this.inAir||n-this.airT<t.landing))){this.dodging=!0,this.duckSince=n;let e=c>t.sideways?`right`:c<-t.sideways?`left`:`back`;this.blocking?this.owed={way:e,until:n+.5}:i.push({kind:`dodge`,way:e}),this.quietUntil=Math.max(this.quietUntil,n+.3)}else this.dodging&&n-this.duckSince>t.duckMaxSeconds?(this.dodging=!1,this.headTop=h,this.headMid=g):this.dodging&&o<t.duckEnd&&Math.abs(c)<t.rollAside*.6&&(this.dodging=!1)}if(c(`head`)){let{left:e,right:t}=this.hands,i=o/this.scale;this.leaning.update({t:n,dt:r,unit:_,middle:l,head:s.head.x,slope:(s.shoulderL.y-s.shoulderR.y)/this.scale,facing:Math.min(1,Math.max(0,(i-.55)/.25)),busy:e.active||t.active||Math.max(e.speed,t.speed)>2.5||Math.max(f.y,p.y)>0,rolling:this.dodging})}else this.leaning.miss(n);let v=c(`wristL`)&&c(`wristR`);if(v){let e=this.blocking?.2:0,r=Math.max(f.y,p.y)<m.y+.35&&Math.min(f.y,p.y)>-.95-e,i=Math.abs(f.y-p.y)<.65+e&&Math.max(Math.abs(f.x),Math.abs(p.x))<.8+e;r&&i&&(f.x-p.x>.12-e||mO(s.elbowL,s.wristL,s.elbowR,s.wristR))?(this.crossSince??=n,this.uncrossSince=null,n-this.crossSince>=t.crossHold&&(this.blocking=!0)):(this.crossSince=null,this.uncrossSince??=n,n-this.uncrossSince>=t.crossRelease&&(this.blocking=!1))}else n-Math.min(this.seenAt.wristL??-9,this.seenAt.wristR??-9)>.6&&(this.blocking=!1);this.owed&&!this.blocking&&(this.dodging&&n<this.owed.until&&i.push({kind:`dodge`,way:this.owed.way}),this.owed=null);let y=v&&Math.min(f.y,p.y)>m.y+t.raiseHeight;y?(this.raisedSince??=n,this.powerReady&&n-this.raisedSince>=t.raiseHold&&(this.powerReady=!1,i.push({kind:`power`}),this.quietUntil=n+.4)):(this.raisedSince=null,Math.max(f.y,p.y)<m.y&&(this.powerReady=!0));let b=m.y+t.raiseHeight-(this.raised?.15:0),x=this.blocking||this.dodging?null:c(`wristL`)&&f.y>b&&p.y<m.y-t.oneLower?`left`:c(`wristR`)&&p.y>b&&f.y<m.y-t.oneLower?`right`:null;for(x!==this.raised&&(this.raised=x,this.highSince=n),this.forward=!!x&&n-this.highSince>=t.chargeHold,this.forward&&(this.windUp=null),this.trail.push({t:n,left:f,right:p});n-this.trail[0].t>.8;)this.trail.shift();for(let[e,r,a]of[[`left`,`wristL`,f],[`right`,`wristR`,p]]){if(!c(r)){this.hands[e].lose();continue}if(s[r].seen<t.minSeen)continue;let o=this.hands[e].update({...a,t:n});if(!o||n<this.quietUntil||this.blocking||this.crossSince!==null||y||this.isPair(o.from,o.to))continue;let l={kind:`swing`,hand:e,stroke:o.stroke},u=S6(o.stroke).y>.5;(!o.early||!u&&this.alone(e,o.from))&&(u&&!this.windUp?this.windUp={event:l,at:n}:(o.early&&this.hands[e].use(o.stroke),this.windUp=null,i.push(l),this.quietUntil=n+cO.rest))}return this.windUp&&(y||this.blocking?this.windUp=null:!x&&n-this.windUp.at>t.windUp&&!this.hands.left.active&&!this.hands.right.active&&(i.push(this.windUp.event),this.windUp=null,this.quietUntil=n+cO.rest)),a()}watchJump(e,t,n,r,i,a){let o=dO,s=this.ground??={y:n,head:r},c=(n-s.y)/this.scale,l=this.climb;for(l.length&&e-l.at(-1).t>.3&&(l.length=0),l.push({t:e,y:n});e-l[0].t>.35+1e-6;)l.shift();let u=(n-Math.min(...l.map(e=>e.y)))/this.scale;if(this.inAir){let t=e-this.airT>.9;t&&(s.y=n,s.head=r),(t||c<.12)&&(this.inAir=!1,this.airT=e);return}if(c>o.jump&&u>o.jump&&(!i||(r-s.head)/this.scale>o.jumpHead)){this.inAir=!0,this.airT=e,a.push({kind:`jump`});return}if(c<-.15){if(this.lowT+=t,this.lowT<o.duckMaxSeconds)return}else this.lowT=0;let d=1-Math.exp(-t/1.2);s.y+=(n-s.y)*d,s.head+=(r-s.head)*d}miss(e){this.leaning.miss(e)}alone(e,t){let n=this.trail.find(e=>e.t>=t-1e-6),r=this.trail.at(-1);if(!n||!r)return!1;let i=e===`left`?`right`:`left`;return Math.hypot(r[i].x-n[i].x,r[i].y-n[i].y)<.3||Math.hypot(r.left.x-r.right.x,r.left.y-r.right.y)<.55&&Math.hypot(n.left.x-n.right.x,n.left.y-n.right.y)<.55}isPair(e,t){let n=this.trail.find(t=>t.t>=e-1e-6),r=this.trail.findLast(e=>e.t<=t+1e-6);if(!n||!r)return!1;let i=r.left.x-n.left.x,a=r.left.y-n.left.y,o=r.right.x-n.right.x,s=r.right.y-n.right.y,c=Math.max(Math.hypot(n.left.x-n.right.x,n.left.y-n.right.y),Math.hypot(r.left.x-r.right.x,r.left.y-r.right.y))>.65,l=i*o<0&&Math.min(Math.abs(i),Math.abs(o))>.3,u=a*s>0&&Math.min(Math.abs(a),Math.abs(s))>.4;return c&&(l||u)}},gO=class{count;middle;slots=[null,null];constructor(e=1,t=-16/18){this.count=e,this.middle=t}jumps=[!1,!1];setCount(e){this.count=e,this.slots.fill(null)}lean(e){return this.slots[e]?.reader.lean??0}update(e,t){this.slots.forEach((e,n)=>{e&&t-e.seen>1.2&&(this.slots[n]=null)});let n=e=>(e.shoulderL.x+e.shoulderR.x)/2,r=e=>(e.shoulderL.y+e.shoulderR.y)/2,i=e=>Math.hypot(e.shoulderL.x-e.shoulderR.x,e.shoulderL.y-e.shoulderR.y),a=e=>(e.shoulderL.seen+e.shoulderR.seen+e.nose.seen)/3,o=[];for(let t of[...e].sort((e,t)=>a(t)*i(t)-a(e)*i(e)))a(t)>.4&&!o.some(e=>Math.hypot(n(e)-n(t),r(e)-r(t))<.8*Math.max(i(e),i(t)))&&o.push(t);let s=[];if(this.count===1){let e=this.slots[0],t=e?o.reduce((t,r)=>!t||Math.abs(n(r)-e.x)<Math.abs(n(t)-e.x)?r:t,null):o[0];t&&s.push([t,0])}else if(o.length>=2){let[e,t]=o.slice(0,2).sort((e,t)=>n(e)-n(t));s.push([e,0],[t,1])}else if(o[0]){let e=n(o[0])-this.middle,t=e=>{let t=this.slots[e];return!!t&&Math.abs(t.x-n(o[0]))<i(o[0])},r=t(0)?.12:t(1)?-.12:0;s.push([o[0],e<r?0:1])}return this.slots.forEach((e,n)=>{s.some(e=>e[1]===n)||e?.reader.miss(t)}),s.map(([e,r])=>{let a=n(e),o=this.slots[r],s=o&&Math.abs(o.x-a)<1.2*Math.max(o.reader.scale,i(e))?o:{reader:new hO,x:a,seen:t};return this.slots[r]=s,s.x=a,s.seen=t,s.reader.jumps=!!this.jumps[r],{...s.reader.update(e),player:r}})}},_O=`ninja-players`;function vO(){try{return localStorage.getItem(_O)===`2`?2:1}catch{return 1}}function yO(e){try{localStorage.setItem(_O,String(e))}catch{}}var bO=[`#ffd23e`,`#5ad1ff`];function xO(e,t,n,r=!1){let i=e.getContext(`2d`),a=e.width=e.clientWidth,o=e.height=e.clientHeight,s=r?Math.max(a,o*n):Math.min(a,o*n),c=s/n,l=(a-s)/2,u=(o-c)/2,d=e=>l+(1+e.x/n)*s,f=e=>u-e.y*c,p=Math.max(3,c*.013);return i.lineCap=`round`,t.slots.forEach((e,t)=>{let n=e?.reader.body;if(n){i.strokeStyle=i.fillStyle=bO[t],i.lineWidth=p;for(let[e,t]of[[n.shoulderL,n.shoulderR],[n.shoulderL,n.elbowL],[n.elbowL,n.wristL],[n.shoulderR,n.elbowR],[n.elbowR,n.wristR]])i.globalAlpha=Math.min(e.seen,t.seen)>.4?.95:.25,i.beginPath(),i.moveTo(d(e),f(e)),i.lineTo(d(t),f(t)),i.stroke();for(let e of[n.wristL,n.wristR])i.globalAlpha=e.seen>.4?1:.25,i.beginPath(),i.arc(d(e),f(e),p*1.8,0,7),i.fill();i.globalAlpha=.95,i.beginPath(),i.arc(d(n.nose),f(n.nose),e.reader.scale*c*.33,0,7),i.stroke()}}),i.globalAlpha=1,i}var SO=class e{video;worker;onBodies;onError;inferenceMs=0;delayMs=0;rate=0;busy=!1;last=0;stopped=!1;constructor(e,t,n,r){this.video=e,this.worker=t,this.onBodies=n,this.onError=r}static async open(t,n,r,i=1){let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:`user`,width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:60},resizeMode:`none`}}),o=new Worker(new URL(new URL(`pose.worker-BvzapfEw.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{await new Promise((e,t)=>{o.onmessage=n=>`error`in n.data?t(Error(n.data.error)):e(),o.onerror=e=>t(Error(e.message||`tracking could not load`)),o.postMessage({people:i,model:new URL(`models/pose_landmarker_full.task`,document.baseURI).href})}),t.srcObject=a,await t.play()}catch(e){throw o.terminate(),a.getTracks().forEach(e=>e.stop()),e}let s=new e(t,o,n,r);return o.onmessage=e=>s.reply(e.data),s.next(),s}setPeople(e){this.worker.postMessage({people:e})}close(){this.stopped=!0,this.worker.terminate(),this.video.srcObject?.getTracks().forEach(e=>e.stop()),this.video.srcObject=null}next(){this.video.requestVideoFrameCallback(()=>{this.stopped||(this.next(),this.busy||this.send())})}async send(){this.busy=!0;let e=performance.now();try{let{videoWidth:t,videoHeight:n}=this.video,r=Math.min(1,1280/t),i=await createImageBitmap(this.video,{resizeWidth:Math.round(t*r),resizeHeight:Math.round(n*r),resizeQuality:`low`});this.worker.postMessage({frame:i,time:e},[i])}catch{this.busy=!1}}reply(e){if(this.stopped)return;if(this.busy=!1,`error`in e)return this.onError(e.error);if(!(`people`in e))return;let t=performance.now(),n=(e,t)=>e?e+(t-e)*.08:t;this.inferenceMs=n(this.inferenceMs,e.ms),this.delayMs=n(this.delayMs,t-e.time),this.last&&(this.rate=n(this.rate,1e3/(e.time-this.last))),this.last=e.time,this.onBodies(e.people.map(t=>CO(t,e.time/1e3,this.video.videoWidth/this.video.videoHeight)),e.time/1e3)}};function CO(e,t,n){let r=t=>({x:-e[t].x*n,y:-e[t].y,seen:e[t].visibility??1}),[i,a]=[r(7),r(8)],o={x:(i.x+a.x)/2,y:(i.y+a.y)/2,seen:Math.max(i.seen,a.seen)},s=(t,n,i)=>{let a=r(t);return e[t].y>.03||e[n].y>e[i].y||(e[i].visibility??1)<.5?a:{x:a.x,y:Math.min(a.y,.12),seen:Math.max(a.seen,.5)}};return{time:t,nose:r(0),head:o,shoulderL:r(11),shoulderR:r(12),elbowL:r(13),elbowR:r(14),wristL:s(15,13,11),wristR:s(16,14,12)}}var wO=(e,t,n=``)=>`<svg viewBox="0 0 48 48" fill="${e}" stroke="#3a2436" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" paint-order="stroke"><path d="${t}"/>${n}</svg>`,TO={fire:wO(`#ff8a24`,`M25 4C27 13 38 17 38 30A14 14 0 0 1 10 30C10 23 14 20 15 14C18 16 20 18 20 21C24 17 26 11 25 4Z`,`<path d="M24.5 24C25 29 31 30 31 35.5A7 7 0 0 1 17 35.5C17 31 22 30 24.5 24Z" fill="#ffe27a" stroke="none"/>`),water:wO(`#4ab4f2`,`M24 4C30 14 38 21 38 30A14 14 0 0 1 10 30C10 21 18 14 24 4Z`,`<path d="M17 30A7.5 7.5 0 0 0 23 37" fill="none" stroke="#fff" stroke-width="3.5"/>`),leaf:wO(`#6fc44a`,`M41 7C20 6 7 15 9 30C10 38 17 41 24 39C37 36 42 22 41 7Z`,`<path d="M31 17L7 42" fill="none" stroke-width="3.5"/>`),lightning:wO(`#ffe14a`,`M29 4L10 27H22L18 44L38 20H26Z`),ice:wO(`none`,`M24 5V43M7.5 14.5L40.5 33.5M40.5 14.5L7.5 33.5`,`<path d="M24 5V43M7.5 14.5L40.5 33.5M40.5 14.5L7.5 33.5M19 8L24 13L29 8M19 40L24 35L29 40M7 20L14 18L12 11M41 28L34 30L36 37M41 20L34 18L36 11M7 28L14 30L12 37" stroke="#3a2436" stroke-width="9"/><path d="M24 5V43M7.5 14.5L40.5 33.5M40.5 14.5L7.5 33.5M19 8L24 13L29 8M19 40L24 35L29 40M7 20L14 18L12 11M41 28L34 30L36 37M41 20L34 18L36 11M7 28L14 30L12 37" stroke="#d6f3ff" stroke-width="4"/>`)},EO=class{sides=[...document.querySelectorAll(`.side`)];box=document.getElementById(`foes`);bars=new Map;p=new L;last=``;overheads(e,t){for(let[t,n]of this.bars)e.includes(t)||(n.classList.remove(`on`),this.fill(n,t),t.m.root.parent||(n.remove(),this.bars.delete(t)));for(let n of e){let e=this.p.copy(n.m.root.position);e.y+=n.m.chestY*1.6+.22;let r=e.distanceTo(t.position);e.project(t);let i=this.bars.get(n);i||(i=document.createElement(`div`),i.innerHTML=`<i></i><b></b>`,this.box.append(i),this.bars.set(n,i)),i.classList.toggle(`on`,e.z<1),i.style.fontSize=`${innerHeight*.24/Math.max(r,3)}px`,i.style.width=`${1.2+n.full*.42}em`,i.style.transform=`translate(${(e.x+1)/2*innerWidth}px, ${Math.max(.03,(1-e.y)/2)*innerHeight}px) translate(-50%, -100%)`,this.fill(i,n)}}fill(e,t){let n=`calc((100% - .22em) * ${Math.max(0,t.health/t.full).toFixed(3)})`;for(let t of e.children)t.dataset.w!==n&&(t.dataset.w=n,t.style.width=n)}update(e,t){let n=e.brawl,r=e.phase===`arena`,i=e.phase===`travel`&&e.run.things.length>0,a=r&&e.stage===`fight`&&!n.won,o=e.heroes;this.overheads(a?n.gang.filter(e=>e.up):[],t),this.sides.forEach((e,t)=>{let n=o[t],r=e.querySelector(`.spin b`);if(!n)return;r.style.width=`${n.charge*100}%`,e.classList.toggle(`ready`,n.charge>=1);let i=e.querySelector(`.spin i`),a=n.ninja.element;i.dataset.e!==a&&(i.dataset.e=a,i.innerHTML=TO[a])});let s=[a,r,i,V.hearts,...o.map(e=>e.hearts)].join();s!==this.last&&(this.last=s,this.sides.forEach((e,t)=>{let n=o[t];e.classList.toggle(`on`,(r||i)&&!!n),e.classList.toggle(`run`,i),n&&(e.querySelector(`.hearts`).innerHTML=`♥`.repeat(Math.max(0,n.hearts))+`<i>${`♥`.repeat(Math.max(0,V.hearts-n.hearts))}</i>`)}))}},ek=new URLSearchParams(location.search).has(`touch`)||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,tk=e=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,nk={sword:tk(`<path d="M41 6C33 9 23 19 16 29l4 4C30 25 39 15 41 6ZM11 26l12 12M16 33l-8 8"/>`),stars:tk(`<path d="M24 4l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z"/><circle cx="24" cy="24" r="2"/>`),nunchucks:tk(`<path d="M9 42L20 15M39 42L28 15" stroke-width="6"/><path d="M20 11c2-5 6-5 8 0"/>`),staff:tk(`<path d="M7 41L41 7" stroke-width="5"/><path d="M12 31l5 5M31 12l5 5"/>`),practice:tk(`<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="1.5"/>`),adventure:tk(`<path d="M5 41L18 17l8 13 5-8 12 19ZM18 17V6l9 4-9 4"/>`),sai:tk(`<path d="M24 4v40M24 28c-9 0-12-3-11-9 .5-3 0-5-2-8M24 28c9 0 12-3 11-9-.5-3 0-5 2-8"/><path d="M24 32v12" stroke-width="6"/>`)},rk=class{styles;look;map;players;cb;el;who=0;constructor(e,t,n,r,i){this.styles=e,this.look=t,this.map=n,this.players=r,this.cb=i,this.el=document.getElementById(`menu`);let a=e=>Object.entries(i2).map(([t,n])=>`<button class="swatch" data-k="${e}" data-v="${t}" style="--c:${n}" aria-label="${t} ${e===`suit`?`clothes`:`scarf`}"></button>`).join(``);this.el.innerHTML=`
      <h1>Make your ninja</h1>
      <div class="panel dress">
      <div class="row who"><button class="tile" data-k="who" data-v="0">Player 1</button><button class="tile" data-k="who" data-v="1">Player 2</button></div>
      <section><h2>Clothes</h2><div class="row">${a(`suit`)}</div></section>
      <section><h2>Scarf and power color</h2><div class="row">${a(`scarf`)}</div></section>
      <section><h2>Weapon</h2><div class="row">${s2.map(e=>`<button class="tile" data-k="weapon" data-v="${e}">${nk[e]}<span>${o2[e].label}</span></button>`).join(``)}</div></section>
      <button class="seated" role="switch" data-k="seated" aria-checked="false"><i></i>Accessibility mode</button>
      </div><div class="panel trip">
      <section><h2>World</h2><div class="row">${Object.entries(f4).map(([e,t])=>`<button class="tile" data-k="look" data-v="${e}"><i>${t.emoji}</i><span>${t.label}</span></button>`).join(``)}</div></section>
      <div class="row maps"><button class="tile" data-k="map" data-v="practice">${nk.practice}<span>Practice</span></button><button class="tile" data-k="map" data-v="adventure">${nk.adventure}<span>Adventure</span></button></div>
      <button class="go" data-k="go">Go!</button>
      <div class="cams"><button class="tile" data-k="players" data-v="1">1 player</button><button class="tile" data-k="players" data-v="2">2 players</button>
      <button class="camera" data-k="camera" aria-pressed="false">Play with the camera</button></div></div>`,this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset.k,r=t.dataset.v;if(n===`go`)return this.cb.go();if(n===`players`)return this.players=r===`2`?2:1,this.who=this.players-1,this.mark(),this.cb.players(this.players);if(n===`who`)return this.who=Number(r),this.mark();if(n===`camera`)return this.cb.camera();if(n===`map`)return this.map=r,this.mark(),this.wait(t),this.cb.map(this.map);if(n===`look`)return this.look=r,this.mark(),this.wait(t),this.cb.look(this.look);let i=this.styles[this.who],a=this.styles[this.who]=n===`seated`?{...i,seated:!i.seated}:{...i,[n]:r};this.mark(),this.cb.style(this.who,a)}),this.el.addEventListener(`keydown`,e=>{let t=[...this.el.querySelectorAll(`button`)].filter(e=>e.getClientRects().length),n=t.indexOf(document.activeElement);if(n<0)return;let r=e=>e.closest(`section`)??e,i;if(e.key===`ArrowRight`)i=t[n+1];else if(e.key===`ArrowLeft`)i=t[n-1];else if(e.key===`ArrowDown`)i=t.slice(n).find(e=>r(e)!==r(t[n]));else if(e.key===`ArrowUp`)i=t.slice(0,n).reverse().find(e=>r(e)!==r(t[n]));else return;e.preventDefault(),i?.focus()}),this.mark()}mark(){let e=this.styles[this.who],t={suit:e.suit,scarf:e.scarf,weapon:e.weapon,look:this.look,map:this.map,players:String(this.players),who:String(this.who)};this.el.querySelector(`.seated`).setAttribute(`aria-checked`,String(!!e.seated)),this.el.querySelector(`.who`).hidden=this.players===1;for(let e of this.el.querySelectorAll(`button[data-v]`))e.setAttribute(`aria-pressed`,String(t[e.dataset.k]===e.dataset.v))}wait(e){this.ready(),e.classList.add(`wait`)}ready(){for(let e of this.el.querySelectorAll(`.wait`))e.classList.remove(`wait`)}camera(e,t){let n=this.el.querySelector(`.camera`);n.textContent=e,n.setAttribute(`aria-pressed`,String(t)),this.el.classList.toggle(`camera-on`,t)}setMap(e){this.map=e,this.mark()}setPlayers(e){this.players=e,this.who=0,this.mark()}show(e){this.el.classList.toggle(`hidden`,!e),this.el.inert=!e,e?this.el.querySelector(`.go`).focus({preventScroll:!0}):document.activeElement?.blur()}},ik=`#2d1c2b`,ak=`#fff6e6`,ok={head:[50,25],neck:[50,45],hip:[50,84],r:[[71,61],[72,80]],l:[[29,61],[28,80]]};function sk(e,t=0,n=0){let r=e*Math.PI/180,i=Math.cos(r),a=Math.sin(r),o=([e,r])=>[50+n+(e-50)*i-(r-84)*a,84+(e-50)*a+(r-84)*i+t];return{head:o(ok.head),neck:o(ok.neck),hip:o(ok.hip),r:[o(ok.r[0]),o(ok.r[1])],l:[o(ok.l[0]),o(ok.l[1])]}}var ck=(e,t,n)=>`<path d="M0 -10L10 2H4V11H-4V2H-10Z" transform="translate(${e} ${t}) rotate(${n})" fill="#e2453c" stroke="${ak}" stroke-width="2.5" paint-order="stroke"/>`,lk={...ok,r:[[74,34],[71,10]],l:[[26,34],[29,10]]},uk={head:[50,56],neck:[50,68],hip:[50,88],r:[[76,76],[68,92]],l:[[24,76],[32,92]],arrow:ck(50,20,180)},dk={head:[50,28],neck:[50,41],hip:[50,64],r:[[64,53],[65,67]],l:[[36,53],[35,67]],legs:[[[56,78],[56,95]],[[44,78],[44,95]]]},fk={head:[50,14],neck:[50,27],hip:[50,49],r:[[68,32],[76,20]],l:[[32,32],[24,20]],legs:[[[63,61],[55,76]],[[37,61],[45,76]]]},pk={swing:[{...ok,r:[[78,38],[90,20]]},{...ok,r:[[62,66],[24,70]]}],cut:[{...ok,r:[[78,38],[90,20]]},{...ok,r:[[62,66],[24,70]]}],beat:[{...ok,r:[[78,38],[90,20]]},{...ok,r:[[62,66],[24,70]]}],around:[{...sk(-24),arrow:ck(76,18,-90)},{...sk(24),arrow:ck(24,18,90)}],strafe:[{...sk(-24),arrow:ck(76,18,-90)},{...sk(24),arrow:ck(24,18,90)}],jump:[ok,lk],hop:[dk,fk],slide:[ok,uk],forward:[ok,{...ok,r:[[74,34],[71,8]]}],block:[ok,{...ok,r:[[74,68],[34,50]],l:[[26,68],[66,50]]}],rollLeft:[ok,{...sk(-40,-3,10),arrow:ck(80,16,-90)}],rollRight:[ok,{...sk(40,-3,-10),arrow:ck(20,16,90)}],roll:[ok,uk],spin:[ok,lk]};function mk(e){let t=(e,t,n)=>`M${e.join(` `)}L${t.join(` `)}L${n.join(` `)}`,n=(e,t)=>`<path d="${e}" stroke="${ak}" stroke-width="${t+8}"/><path d="${e}" stroke="${ik}" stroke-width="${t}"/>`,r=e.hip[0]-e.neck[0],i=e.hip[1]-e.neck[1],a=Math.hypot(r,i)||1,o=t=>[e.neck[0]-i/a*t+r/a*4,e.neck[1]+r/a*t+i/a*4],s=t=>[e.hip[0]-i/a*t,e.hip[1]+r/a*t],c=!!e.legs,l=c?9:14,[u,d]=[o(-l),o(l)];return`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${(e.legs??[]).map((r,i)=>n(t([e.hip[0]+(i?-4:4),e.hip[1]],...r),8)).join(``)}
    <path d="M${u.join(` `)}L${d.join(` `)}L${s(l*.62).join(` `)}L${s(-l*.62).join(` `)}Z" fill="${ik}" stroke="${ik}" stroke-width="${c?11:16}"/>
    <circle cx="${e.head[0]}" cy="${e.head[1]}" r="${c?11:14.5}" fill="${ik}" stroke="${ak}" stroke-width="4" paint-order="stroke"/>${n(t(d,...e.l),c?7:9)}${n(t(u,...e.r),c?7:9)}</g>${e.arrow??``}`}var hk=e=>`<svg viewBox="0 0 100 100">${pk[e].map((e,t)=>`<g class="f${t}">${mk(e)}</g>`).join(``)}</svg>`,gk={swing:{camera:`Swing your arm!`,keys:`Swing!`,touch:`Swing!`},around:{camera:`Lean side to side!`,keys:`Go around!`,touch:`Go around!`},jump:{camera:`Jump!`,keys:`Jump!`,touch:`Jump!`},slide:{camera:`Duck to slide!`,keys:`Slide!`,touch:`Slide!`},cut:{camera:`Swing at the monsters!`,keys:`Swing at the monsters!`,touch:`Swing at the monsters!`},strafe:{camera:`Lean side to side!`,keys:`Move side to side!`,touch:`Move side to side!`},forward:{camera:`Raise one arm to walk!`,keys:`Walk forward!`,touch:`Walk forward!`},block:{camera:`Cross arms to block!`,keys:`Block!`,touch:`Hold to block!`},roll:{camera:`Duck to roll!`,keys:`Roll!`,touch:`Roll!`},spin:{camera:`Raise both arms to spin!`,keys:`Spin!`,touch:`Spin!`},beat:{camera:`Beat them all!`,keys:`Beat them all!`,touch:`Beat them all!`}},_k={left:`left`,right:`right`,back:`straight down`},vk={swing:[`Space`,`J`],cut:[`Space`,`J`],beat:[`Space`,`J`],around:[`A D`,`← →`],strafe:[`A D`,`← →`],jump:[`W`,`↑`],slide:[`S`,`↓`],forward:[`W`,`↑`],block:[`S`,`↓`],spin:[`E`,`K`]},yk={left:[`Z`,`U`],back:[`X`,`I`],right:[`C`,`O`]},bk=class{el=document.getElementById(`sign`);pics=this.el.querySelector(`.pics`);words=this.el.querySelector(`.words`);tally=this.el.querySelector(`.tally`);last=[``,``,``];blink=!1;constructor(e){this.el.querySelector(`button`).addEventListener(`click`,t=>{e(),t.currentTarget.blur()})}put(e,t,n){this.last[e]!==n&&(this.last[e]=n,t.innerHTML=n)}update(e,t,n,r){let i=e.lessons,a=!!i&&!i.finished&&(e.phase===`travel`||e.phase===`arena`)&&!(e.phase===`arena`&&e.stage===`fight`&&e.brawl.won);if(this.el.classList.toggle(`on`,a),!a)return;let o=r%1.3>.6;o!==this.blink&&(this.blink=o,this.el.classList.toggle(`b`,o)),this.el.classList.toggle(`done`,i.proud>0);let s=t.filter((t,n)=>e.heroes[n]?.here),c=s.length?s:t;this.put(0,this.pics,this.drawings(i,c,e).map(hk).join(``)),this.put(1,this.words,this.say(i,c,n,e)),this.put(2,this.tally,t.map((e,r)=>this.row(i,e,r,n,t.length)).join(``))}way(e,t){return e.missing(t.heroes.find(t=>t.here&&!e.done(t.index))?.index??0)}drawings(e,t,n){if(e.step===`jump`)return[...new Set(t.map(e=>e.seated?`jump`:`hop`))];if(e.step===`roll`){let t=this.way(e,n);return[t===`left`?`rollLeft`:t===`right`?`rollRight`:`roll`]}return[e.step]}say(e,t,n,r){if(e.step===`jump`&&n===`camera`)return t.every(e=>e.seated)?`Raise both arms to jump!`:t.some(e=>e.seated)?`Jump, or raise both arms!`:`Jump!`;if(e.step===`roll`){let t=this.way(e,r);return n===`camera`?`Duck ${_k[t]} to roll!`:`Roll ${t}!`}return gk[e.step][n]}row(e,t,n,r,i){let a=e.got[n],o=bT[e.step],s=e=>`${Math.round(e*100)}%`,c=r===`keys`?`<kbd>${(e.step===`roll`?yk[e.missing(n)]:vk[e.step])[i>1?n:0]}</kbd>`:``,l=o?`<span class="pips">${Array.from({length:o},(e,t)=>`<i class="${t<a.count?`on`:``}"></i>`).join(``)}</span><em>${a.count}/${o}</em>`:e.step===`beat`?``:e.step===`forward`?`<span class="fill"><b style="left:0;width:${s(a.forward)}"></b></span>`:`<span class="fill two"><b style="right:50%;width:${s(a.left/2)}"></b><b style="left:50%;width:${s(a.right/2)}"></b></span>`;return l||c?`<div class="${e.done(n)?`ok`:``}" style="--p:${t.color}">${c}${l}</div>`:``}},xk=e=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Sk={swing:xk(`<path d="M41 6C33 9 23 19 16 29l4 4C30 25 39 15 41 6ZM11 26l12 12M16 33l-8 8"/>`),block:xk(`<path d="M24 5l16 6v12c0 10-7 16-16 20C15 39 8 33 8 23V11Z"/>`),spin:xk(`<path d="M39 24a15 15 0 1 1-5-11M39 6v9h-9"/><circle cx="24" cy="24" r="4"/>`),roll:xk(`<path d="M8 34c0-14 24-18 28-4M36 18v13H23"/>`),jump:xk(`<path d="M24 32V8M13 19L24 8l11 11M10 41h28"/>`),slide:xk(`<path d="M24 8v24M13 21l11 11 11-11M10 41h28"/>`),home:xk(`<path d="M7 23L24 8l17 15M12 20v20h24V20"/>`)},Ck={swing:`swing`,cut:`swing`,beat:`swing`,around:`stick`,strafe:`stick`,forward:`stick`,jump:`jump`,slide:`slide`,block:`block`,roll:`roll`,spin:`spin`},wk=class{input;el=document.getElementById(`touch`);was=``;constructor(e,t){this.input=e;let n=e=>`<button data-b="${e}" aria-label="${e}">${Sk[e]}</button>`;this.el.innerHTML=`<div class="stick" data-b="stick"><i></i></div><div class="pad">${[`roll`,`spin`,`block`,`slide`,`jump`,`swing`].map(n).join(``)}</div>${n(`home`)}`;let r=this.el.querySelector(`.stick`),i=r.querySelector(`i`),a=e.touch,o=-1,s=e=>{let t=r.getBoundingClientRect(),n=t.width/2,o=(e.clientX-t.left-n)/n,s=(e.clientY-t.top-n)/n,c=Math.max(1,Math.hypot(o,s));o/=c,s/=c,i.style.translate=`${o*n*.6}px ${s*n*.6}px`,a.lean=Math.abs(o)<.25?0:Math.max(-1,Math.min(1,o*1.35)),a.forward=s<-.45&&-s>Math.abs(o)*.8},c=e=>{e.pointerId===o&&(o=-1,a.lean=0,a.forward=!1,i.style.translate=``)};r.addEventListener(`pointerdown`,e=>{o=e.pointerId,r.setPointerCapture(o),s(e)}),r.addEventListener(`pointermove`,e=>{e.pointerId===o&&s(e)}),r.addEventListener(`pointerup`,c),r.addEventListener(`pointercancel`,c);for(let n of this.el.querySelectorAll(`button`)){let r=n.dataset.b,i=()=>{n.classList.remove(`down`),r===`block`&&(a.block=!1)};n.addEventListener(`pointerdown`,i=>{n.setPointerCapture(i.pointerId),n.classList.add(`down`),r===`home`?t():r===`block`?a.block=!0:e.send(r===`swing`?`attack`:r===`spin`?`special`:r===`roll`?a.lean<-.3?`rollLeft`:a.lean>.3?`rollRight`:`rollBack`:r)}),n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i)}}update(e,t){let n=e.phase===`travel`||e.phase===`arena`,r=n?e.phase===`travel`?`run`:e.stage:``,i=n&&e.lessons&&!e.lessons.finished?Ck[e.lessons.step]??``:``,a=[r,t,i].join();if(a!==this.was){this.was=a,this.el.className=n?`on ${r} ${t?``:`camera`}`:``;for(let e of this.el.querySelectorAll(`[data-b]`))e.classList.toggle(`want`,e.dataset.b===i);if(!t||!n){let e=this.input.touch;e.lean=0,e.forward=e.block=!1}}}},Tk=`ninja-look`,Ek=`ninja-map`,eA={all:`all`,fight:`skeleton`,skeleton:`skeleton`,zombie:`zombie`,spider:`spider`,ghost:`ghost`,mummy:`mummy`},tA=25,nA=ek?1184e3:3686400;function rA(){try{let e=localStorage.getItem(Ek);return pE(e)&&e!==`monsters`?e:`practice`}catch{return`practice`}}function iA(){try{let e=localStorage.getItem(Tk);return p4(e)?e:`autumn`}catch{return`autumn`}}var aA=new class{renderer;scene=new ia;camera=new im(50,1,.1,2600);world;journey;heroes;input;styles;look;map=`practice`;seed=0;paused=!1;timeScale=1;freeCam=!1;ninjaSize=1;headSize=1;runSpeed=6.4;leafAmount=1;sunTurn=0;sunHeight=0;frameMs=0;fx=new r6;orbit;menu;hint=document.getElementById(`hint`);hintText=``;sign;touch;stale=!1;graduate=!1;hud=new EO;shakeT=0;tracker=null;players=new gO(vO());cameraBusy=!1;lastSeen=[0,0];lastAct=[0,0];clock=0;lastLook=0;constructor(e){let t=new URLSearchParams(location.search),n=f2(),r=t.get(`players`);this.styles=[u2({...n[0],...Object.fromEntries(t)}),n[1]],r&&this.players.setCount(r===`2`?2:1),ek&&(this.players.setCount(1),document.body.classList.add(`phone`));let i=t.get(`look`);this.look=p4(i)?i:iA();let a=t.get(`map`),o=t.get(`s`);this.map=pE(a)?a:o!==null&&Object.hasOwn(eA,o)?`monsters`:rA(),this.seed=Number(t.get(`seed`))>0?Number(t.get(`seed`)):fE[this.map].seed,this.renderer=new sy({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=0,this.renderer.info.autoReset=!1,this.orbit=new vy(this.camera,e),this.orbit.enabled=!1,this.input=new uE(e),this.input.players=this.players.count,this.heroes=this.styles.map((e,t)=>new b8(t,e)),this.scene.add(...this.heroes.map(e=>e.ninja.root),this.fx.group),this.menu=new rk([...this.styles],this.look,this.map,this.players.count,{map:e=>{this.pick(e),this.rebuildSoon()},style:(e,t)=>{this.styles[e]=t,this.heroes[e].dress(t),p2(e,t)},look:e=>{this.look=e;try{localStorage.setItem(Tk,e)}catch{}this.rebuildSoon()},go:()=>{ek&&this.fill(),this.begin()},camera:()=>void this.toggleCamera(),players:e=>{ek||yO(e),this.setPlayers(e)}}),this.sign=new bk(()=>this.input.send(`go`)),ek&&(this.touch=new wk(this.input,()=>this.journey.restart())),this.rebuild(),this.input.on((e,t,n)=>{this.lastAct[n]=this.clock,!this.paused&&!this.freeCam&&this.journey.act(e,t,n)}),addEventListener(`resize`,()=>this.resize()),this.resize();let s=t.get(`s`);s!==null&&Object.hasOwn(eA,s)?this.journey.fight(eA[s]):s!==null&&Number.isFinite(Number(s))&&this.goto(Number(s)),this.bindDevKeys(),sessionStorage.getItem(`camera`)===`on`&&this.toggleCamera()}setPlayers(e){this.players.setCount(e),this.tracker?.setPeople(e),this.input.players=e,this.journey.setPlayers(e)}fill(){let e=screen.orientation;document.documentElement.requestFullscreen?.().then(()=>e.lock?.(`landscape`)).catch(()=>{})}async toggleCamera(){if(this.cameraBusy)return;let e=document.getElementById(`mirror`);if(this.tracker)this.tracker.close(),this.tracker=null,this.input.cameraOff(),e.hidden=!0,sessionStorage.removeItem(`camera`),this.menu.camera(`Play with the camera`,!1),ek&&this.players.count===2&&(this.setPlayers(1),this.menu.setPlayers(1)),this.phaseChanged(this.journey.phase);else{this.cameraBusy=!0,this.menu.camera(`Starting camera...`,!1),this.players.setCount(this.players.count);try{this.tracker=await SO.open(e.querySelector(`video`),(e,t)=>this.bodies(e,t),()=>{this.tracker&&(this.toggleCamera(),this.menu.camera(`Camera stopped. Try again`,!1))},this.players.count),this.input.camera.on=!0,e.hidden=!1,sessionStorage.setItem(`camera`,`on`),this.menu.camera(`Camera on. Raise both arms to start!`,!0),this.phaseChanged(this.journey.phase)}catch(e){sessionStorage.removeItem(`camera`),this.menu.camera(e.name===`NotAllowedError`?`Camera is blocked. Allow it, then try again`:`No camera found. Try again`,!1)}finally{this.cameraBusy=!1}}}bodies(e,t){let n=this.tracker?.video;n?.videoWidth&&(this.players.middle=-n.videoWidth/n.videoHeight/2),this.lastLook=this.clock,this.players.jumps=this.styles.map(e=>!e.seated);let r=this.players.update(e,t),i=this.journey.phase===`travel`;this.input.camera.held.forEach((e,n)=>{let i=r.find(e=>e.player===n);i&&(this.lastSeen[n]=t,this.lastAct[n]=this.clock),(i||t-this.lastSeen[n]>.5)&&(e.block=!!i?.blocking,e.forward=!!i?.forward,e.raised=!!i?.raised),e.lean=this.players.lean(n)});for(let e of r)for(let t of e.events)t.kind===`swing`?this.input.send(`attack`,t.stroke,e.player):t.kind===`dodge`?this.input.send(t.way===`left`?`rollLeft`:t.way===`right`?`rollRight`:`rollBack`,void 0,e.player):t.kind===`jump`?i&&this.input.send(`jump`,void 0,e.player):this.journey.phase===`dressing`?this.begin():i&&!this.styles[e.player].seated||this.input.send(`special`,void 0,e.player);let a=this.tracker?.video;a&&xO(document.querySelector(`#mirror canvas`),this.players,a.videoWidth/a.videoHeight,!0)}begin(){this.catchUp(),this.journey.begin()}rebuildSoon(){this.stale||(this.stale=!0,requestAnimationFrame(()=>setTimeout(()=>this.catchUp())))}catchUp(){this.stale&&this.rebuild()}rebuild(){this.stale=!1;let e=this.journey?.s,t=this.journey?.phase;this.world?.dispose(),this.world=new iO(fE[this.map],f4[this.look],this.seed,ek),this.scene.add(this.world.group);let n=r4.uSunDir.value;this.sunTurn=Math.round(Cn.radToDeg(Math.atan2(n.x,-n.z))),this.sunHeight=Math.round(Cn.radToDeg(Math.asin(n.y))),this.journey=new oE(this.world,this.heroes,this.fx,this.players.count),ek&&(this.journey.centered=innerWidth/innerHeight),this.journey.onPhase=e=>this.phaseChanged(e),this.phaseChanged(this.journey.phase),e!==void 0&&t!==`dressing`&&this.journey.goto(e),this.renderer.compile(this.scene,this.camera),this.menu.ready()}goto(e){this.catchUp(),this.journey.goto(e)}phaseChanged(e){e===`finish`?this.graduate=!!this.journey.lessons:e!==`dressing`&&(this.graduate=!1),this.menu.show(e===`dressing`),this.input.enabled=e!==`dressing`,this.showHint()}showHint(){let e=this.journey,t=!!this.input?.camera.on;if(!e)return;let n=e.phase===`finish`?e.lessons?`You are ready for adventure!`:`You made it!`:``;n!==this.hintText&&(this.hintText=n,n&&(this.hint.textContent=n),this.hint.classList.toggle(`on`,n!==``)),this.sign?.update(e,e.heroes.map((e,t)=>({seated:!!this.styles[t].seated,color:i2[this.styles[t].suit]})),t?`camera`:ek?`touch`:`keys`,this.clock),this.touch?.update(e,!t)}go(e){this.pick(e),this.rebuild()}pick(e){if(this.map=e,this.seed=fE[e].seed,e!==`monsters`)try{localStorage.setItem(Ek,e)}catch{}this.menu?.setMap(e)}fight(e){this.catchUp(),this.map===`practice`&&this.go(`monsters`),this.journey.fight(e)}bindDevKeys(){let e=m4(this),t=document.getElementById(`stats`),n=!1;addEventListener(`keydown`,r=>{if(!(r.metaKey||r.ctrlKey||r.target.closest?.(`input,select`)))switch(r.code){case`Backquote`:case`F1`:r.preventDefault(),(n=!n)?e.show():e.hide(),t.hidden=!n;break;case`KeyP`:this.paused=!this.paused;break;case`Period`:this.stepOnce();break;case`KeyV`:this.toggleCamera();break;case`KeyF`:this.freeCam=!this.freeCam,this.syncFreeCam();break;case`KeyR`:this.journey.restart();break;case`Digit2`:this.goto(this.world.land.clearingS-14);break;case`Digit3`:this.goto(this.world.land.bridge.from-14);break;case`Digit5`:this.fight(`skeleton`);break;case`Digit6`:this.fight(`zombie`);break;case`Digit7`:this.fight(`spider`);break;case`Digit8`:this.fight(`ghost`);break;case`Digit9`:this.fight(`all`);break;case`Digit0`:this.fight(`mummy`);break;case`Digit4`:this.goto(270)}}),setInterval(()=>{if(!n)return;let e=this.renderer.info.render,r=this.tracker?`
${this.tracker.rate.toFixed(0)} camera looks a second
${this.tracker.delayMs.toFixed(0)} ms camera delay`:``;t.textContent=`${(1e3/this.frameMs).toFixed(0)} fps
${e.calls} draws
${(e.triangles/1e6).toFixed(2)}M triangles
${this.journey.s.toFixed(0)} m along the trail${r}`},300)}syncFreeCam(){this.orbit.enabled=this.freeCam,this.freeCam&&this.orbit.target.copy(this.heroes[0].ninja.root.position).add(new L(0,1,0))}stepOnce(){this.paused=!0,this.advance(1/60),this.render()}resize(){let e=innerWidth,t=innerHeight;this.renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(nA/(e*t)))),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,ek&&(this.journey.centered=e/t)}tick(e){ek&&innerHeight>innerWidth||(e>0&&(this.frameMs=this.frameMs?this.frameMs*.95+e*1e3*.05:e*1e3),this.paused||this.advance(Math.min(e,.05)*this.timeScale),this.render())}advance(e){this.graduate&&this.journey.phase===`dressing`&&(this.graduate=!1,this.go(`adventure`)),r4.uTime.value+=e,this.journey.hitStop-=e;let t=this.journey.hitStop>0?.06:1;if(this.journey.runSpeed=this.runSpeed,this.clock+=e,this.clock-this.lastLook>.5)for(let e of this.input.camera.held)e.lean=0,e.forward=!1;if(this.heroes.forEach((e,t)=>{(this.input.keys[t].size||!t&&(this.input.touch.lean||this.input.touch.forward||this.input.touch.block))&&(this.lastAct[t]=this.clock),e.ninja.root.scale.setScalar(this.ninjaSize),e.ninja.headScale=this.headSize,e.here=this.input.camera.on?!!this.players.slots[t]:this.clock-this.lastAct[t]<tA}),this.journey.lessons&&!this.journey.heroes.some(e=>e.here))for(let e of this.journey.heroes)e.here=!0;this.journey.update(e*t,e=>this.input.held(e)),this.fx.update(e*t),this.shakeT+=e}render(){let e=this.journey,t=this.camera;if(this.freeCam)this.orbit.update();else{t.position.copy(e.camPos),t.lookAt(e.camLook);let n=e.shake*e.shake*.35;t.position.x+=Math.sin(this.shakeT*71)*n,t.position.y+=Math.sin(this.shakeT*89+1)*n,t.fov=e.camFov}t.updateMatrixWorld();let n=t.getWorldDirection(new L);r4.uNear.value=this.freeCam?0:Math.max(0,Math.min(...e.heroes.map(e=>e.ninja.root.position.clone().sub(t.position).dot(n)))-1.2),r4.uLens.value.set(this.renderer.domElement.width,Math.tan(Cn.degToRad(t.fov/2))*t.aspect),t.updateProjectionMatrix();let r=Cn.degToRad(this.sunTurn),i=Cn.degToRad(this.sunHeight);r4.uSunDir.value.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i)),this.world.leaves.count=Math.round(420*this.leafAmount),this.world.follow(t.position,this.heroes[0].ninja.root.position),this.showHint(),this.hud.update(e,t),this.renderer.info.reset(),this.renderer.render(this.scene,t)}}(document.getElementById(`view`));if(window.game=aA,new URLSearchParams(location.search).has(`manual`))aA.render();else{let e=performance.now();aA.renderer.setAnimationLoop(t=>{aA.tick(Math.max(0,t-e)/1e3),e=t})}document.body.dataset.ready=`true`;