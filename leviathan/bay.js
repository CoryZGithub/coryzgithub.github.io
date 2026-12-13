var cl=0,Ga=1,hl=2;var Wa=1,ul=2,cn=3,yn=0,xe=1,ve=2,wn=0,ti=1,$i=2,Xa=3,qa=4,dl=5,Bn=100,fl=101,pl=102,ml=103,gl=104,_l=200,xl=201,vl=202,yl=203,Rr=204,Ir=205,Ml=206,Sl=207,bl=208,Tl=209,wl=210,El=211,Al=212,Cl=213,Rl=214,eo=0,no=1,io=2,ei=3,so=4,ro=5,oo=6,ao=7,Ya=0,Il=1,Pl=2,En=0,Ll=1,Dl=2,Ul=3,Nl=4,Fl=5,Ol=6,Bl=7;var Za=300,ci=301,hi=302,lo=303,co=304,Ys=306,Ni=1e3,Fn=1001,Pr=1002,Ue=1003,zl=1004;var Zs=1005;var He=1006,ho=1007;var hn=1008;var qe=1009,Ja=1010,$a=1011,Ki=1012,uo=1013,Wn=1014,un=1015,Xn=1016,fo=1017,po=1018,Qi=1020,Ka=35902,Qa=35899,ja=1021,t1=1022,$e=1023,Fi=1026,ji=1027,Js=1028,mo=1029,e1=1030,go=1031;var _o=1033,$s=33776,Ks=33777,Qs=33778,js=33779,xo=35840,vo=35841,yo=35842,Mo=35843,So=36196,bo=37492,To=37496,wo=37808,Eo=37809,Ao=37810,Co=37811,Ro=37812,Io=37813,Po=37814,Lo=37815,Do=37816,Uo=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Vo=36495,Ho=36283,Go=36284,Wo=36285,Xo=36286;var gs=2300,Lr=2301,Cr=2302,Ia=2400,Pa=2401,La=2402;var kl=3200,Vl=3201;var n1=0,Hl=1,An="",ke="srgb",ni="srgb-linear",_s="linear",Kt="srgb";var jn=7680;var Da=519,Gl=512,Wl=513,Xl=514,i1=515,ql=516,Yl=517,Zl=518,Jl=519,Ua=35044;var s1="300 es",en=2e3,xs=2001;var Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],N1=1234567,ds=Math.PI/180,Oi=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function r1(i,t){return(i%t+t)%t}function Qc(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jc(i,t,e){return i!==t?(e-i)/(t-i):0}function fs(i,t,e){return(1-e)*i+e*t}function th(i,t,e,n){return fs(i,t,1-Math.exp(-e*n))}function eh(i,t=1){return t-Math.abs(r1(i,t*2)-t)}function nh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ih(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rh(i,t){return i+Math.random()*(t-i)}function oh(i){return i*(.5-Math.random())}function ah(i){i!==void 0&&(N1=i);let t=N1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lh(i){return i*ds}function ch(i){return i*Oi}function hh(i){return(i&i-1)===0&&i!==0}function uh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fh(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var me={DEG2RAD:ds,RAD2DEG:Oi,generateUUID:ui,clamp:Xt,euclideanModulo:r1,mapLinear:Qc,inverseLerp:jc,lerp:fs,damp:th,pingpong:eh,smoothstep:nh,smootherstep:ih,randInt:sh,randFloat:rh,randFloatSpread:oh,seededRandom:ah,degToRad:lh,radToDeg:ch,isPowerOfTwo:hh,ceilPowerOfTwo:uh,floorPowerOfTwo:dh,setQuaternionFromProperEuler:fh,normalize:Pe,denormalize:Di},ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*v,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),E=Math.atan2(A,p*w);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let y=a*w;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(F1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(F1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sa=new N,F1=new Sn,zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],w=s[1],b=s[4],y=s[7],A=s[2],E=s[5],L=s[8];return r[0]=o*v+a*w+l*A,r[3]=o*m+a*b+l*E,r[6]=o*p+a*y+l*L,r[1]=c*v+h*w+u*A,r[4]=c*m+h*b+u*E,r[7]=c*p+h*y+u*L,r[2]=f*v+d*w+g*A,r[5]=f*m+d*b+g*E,r[8]=f*p+d*y+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ra=new zt;function o1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $l(){let i=vs("canvas");return i.style.display="block",i}var O1={};function Bi(i){i in O1||(O1[i]=!0,console.warn(i))}function Kl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var B1=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z1=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=vn(s.r),s.g=vn(s.g),s.b=vn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:B1,fromXYZ:z1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:B1,fromXYZ:z1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var Yt=ph();function vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,Dr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=vs("canvas")),Mi.width=t.width,Mi.height=t.height;let s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vn(e[n]/255)*255):e[n]=vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mh=0,zi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oa(s[o].image)):r.push(oa(s[o]))}else r=oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gh=0,aa=new N,Le=class i extends Mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=He,o=hn,a=$e,l=qe,c=i.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ui(),this.name="",this.source=new zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Za)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Za;Le.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,A=(p+1)/2,E=(h+f)/4,L=(u+v)/4,C=(g+m)/4;return b>y&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=L/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=L/r,s=C/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ur=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Le(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Ur{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ys=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(r,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),or.subVectors(this.max,os),Si.subVectors(t.a,os),bi.subVectors(t.b,os),Ti.subVectors(t.c,os),Rn.subVectors(bi,Si),In.subVectors(Ti,bi),Jn.subVectors(Si,Ti);let e=[0,-Rn.z,Rn.y,0,-In.z,In.y,0,-Jn.z,Jn.y,Rn.z,0,-Rn.x,In.z,0,-In.x,Jn.z,0,-Jn.x,-Rn.y,Rn.x,0,-In.y,In.x,0,-Jn.y,Jn.x,0];return!la(e,Si,bi,Ti,or)||(e=[1,0,0,0,1,0,0,0,1],!la(e,Si,bi,Ti,or))?!1:(ar.crossVectors(Rn,In),e=[ar.x,ar.y,ar.z],la(e,Si,bi,Ti,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new N,new N,new N,new N,new N,new N,new N,new N],Qe=new N,rr=new zn,Si=new N,bi=new N,Ti=new N,Rn=new N,In=new N,Jn=new N,os=new N,or=new N,ar=new N,$n=new N;function la(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$n.fromArray(i,r);let a=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),h=n.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _h=new zn,as=new N,ca=new N,ii=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_h.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(ca)),this.expandByPoint(as.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mn=new N,ha=new N,lr=new N,Pn=new N,ua=new N,cr=new N,da=new N,Ms=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ha.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),Pn.copy(this.origin).sub(ha);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lr),a=Pn.dot(this.direction),l=-Pn.dot(lr),c=Pn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ha).addScaledVector(lr,f),d}intersectSphere(t,e){mn.subVectors(t.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,s,r){ua.subVectors(e,t),cr.subVectors(n,t),da.crossVectors(ua,cr);let o=this.direction.dot(da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pn.subVectors(this.origin,t);let l=a*this.direction.dot(cr.crossVectors(Pn,cr));if(l<0)return null;let c=a*this.direction.dot(ua.cross(Pn));if(c<0||l+c>o)return null;let h=-a*Pn.dot(da);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xh,t,vh)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Ln.crossVectors(n,Be),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Ln.crossVectors(n,Be)),Ln.normalize(),hr.crossVectors(Be,Ln),s[0]=Ln.x,s[4]=hr.x,s[8]=Be.x,s[1]=Ln.y,s[5]=hr.y,s[9]=Be.y,s[2]=Ln.z,s[6]=hr.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],b=n[7],y=n[11],A=n[15],E=s[0],L=s[4],C=s[8],x=s[12],M=s[1],_=s[5],R=s[9],P=s[13],U=s[2],F=s[6],B=s[10],W=s[14],k=s[3],Q=s[7],K=s[11],nt=s[15];return r[0]=o*E+a*M+l*U+c*k,r[4]=o*L+a*_+l*F+c*Q,r[8]=o*C+a*R+l*B+c*K,r[12]=o*x+a*P+l*W+c*nt,r[1]=h*E+u*M+f*U+d*k,r[5]=h*L+u*_+f*F+d*Q,r[9]=h*C+u*R+f*B+d*K,r[13]=h*x+u*P+f*W+d*nt,r[2]=g*E+v*M+m*U+p*k,r[6]=g*L+v*_+m*F+p*Q,r[10]=g*C+v*R+m*B+p*K,r[14]=g*x+v*P+m*W+p*nt,r[3]=w*E+b*M+y*U+A*k,r[7]=w*L+b*_+y*F+A*Q,r[11]=w*C+b*R+y*B+A*K,r[15]=w*x+b*P+y*W+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,A=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,E=e*w+n*b+s*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=w*L,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*L,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*L,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*L,t[4]=b*L,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*L,t[8]=y*L,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*L,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*L,t[12]=A*L,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*L,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,w=l*c,b=l*h,y=l*u,A=n.x,E=n.y,L=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+y)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+b)*L,s[9]=(m-w)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),a=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);let c=1/r,h=1/o,u=1/a;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=en,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===en)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=en,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===en)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===xs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wi=new N,je=new oe,xh=new N(0,0,0),vh=new N(1,1,1),Ln=new N,hr=new N,Be=new N,k1=new oe,V1=new Sn,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return k1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(k1,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return V1.setFromEuler(this),this.setFromQuaternion(V1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yh=0,H1=new N,Ei=new Sn,gn=new oe,ur=new N,ls=new N,Mh=new N,Sh=new Sn,G1=new N(1,0,0),W1=new N(0,1,0),X1=new N(0,0,1),q1={type:"added"},bh={type:"removed"},Ai={type:"childadded",child:null},fa={type:"childremoved",child:null},we=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new nn,n=new Sn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(G1,t)}rotateY(t){return this.rotateOnAxis(W1,t)}rotateZ(t){return this.rotateOnAxis(X1,t)}translateOnAxis(t,e){return H1.copy(t).applyQuaternion(this.quaternion),this.position.add(H1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(G1,t)}translateY(t){return this.translateOnAxis(W1,t)}translateZ(t){return this.translateOnAxis(X1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(ls,ur,this.up):gn.lookAt(ur,ls,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(gn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(q1),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bh),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(q1),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new N(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new N,_n=new N,pa=new N,xn=new N,Ci=new N,Ri=new N,Y1=new N,ma=new N,ga=new N,_a=new N,xa=new $t,va=new $t,ya=new $t,Nn=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),_n.subVectors(n,e),pa.subVectors(t,e);let o=tn.dot(tn),a=tn.dot(_n),l=tn.dot(pa),c=_n.dot(_n),h=_n.dot(pa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(o,xn.y),l.addScaledVector(a,xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xa.setScalar(0),va.setScalar(0),ya.setScalar(0),xa.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xa,r.x),o.addScaledVector(va,r.y),o.addScaledVector(ya,r.z),o}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),_n.subVectors(t,e),tn.cross(_n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),tn.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ci.subVectors(s,n),Ri.subVectors(r,n),ma.subVectors(t,n);let l=Ci.dot(ma),c=Ri.dot(ma);if(l<=0&&c<=0)return e.copy(n);ga.subVectors(t,s);let h=Ci.dot(ga),u=Ri.dot(ga);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ci,o);_a.subVectors(t,r);let d=Ci.dot(_a),g=Ri.dot(_a);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ri,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Y1.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Y1,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Ci,o).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=r1(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ma(o,r,t+1/3),this.g=Ma(o,r,t),this.b=Ma(o,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Yt.workingToColorSpace(Ae.copy(this),t),Math.round(Xt(Ae.r*255,0,255))*65536+Math.round(Xt(Ae.g*255,0,255))*256+Math.round(Xt(Ae.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=ke){Yt.workingToColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(dr);let n=fs(Dn.h,dr.h,e),s=fs(Dn.s,dr.s,e),r=fs(Dn.l,dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Ot;Ot.NAMES=Ql;var Th=0,bn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=ti,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rr,this.blendDst=Ir,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ir&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Da&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},an=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new N,fr=new ct,wh=0,Ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}};var bs=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Eh=0,Je=new oe,Sa=new we,Ii=new N,ze=new zn,cs=new zn,Te=new N,se=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o1(t)?Ts:bs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(ze.min,cs.min),ze.expandByPoint(Te),Te.addVectors(ze.max,cs.max),ze.expandByPoint(Te)):(ze.expandByPoint(cs.min),ze.expandByPoint(cs.max))}ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Te.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),Te.add(Ii)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;let c=new N,h=new N,u=new N,f=new ct,d=new ct,g=new ct,v=new N,m=new N;function p(C,x,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let _=1/(d.x*g.y-g.x*d.y);isFinite(_)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(_),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(_),a[C].add(v),a[x].add(v),a[M].add(v),l[C].add(m),l[x].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,x=w.length;C<x;++C){let M=w[C],_=M.start,R=M.count;for(let P=_,U=_+R;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new N,y=new N,A=new N,E=new N;function L(C){A.fromBufferAttribute(s,C),E.copy(A);let x=a[C];b.copy(x),b.sub(A.multiplyScalar(A.dot(x))).normalize(),y.crossVectors(E,x);let _=y.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,_)}for(let C=0,x=w.length;C<x;++C){let M=w[C],_=M.start,R=M.count;for(let P=_,U=_+R;P<U;P+=3)L(t.getX(P+0)),L(t.getX(P+1)),L(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Z1=new oe,Kn=new Ms,pr=new ii,J1=new N,mr=new N,gr=new N,_r=new N,ba=new N,xr=new N,$1=new N,vr=new N,ae=class extends we{constructor(t=new se,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ba.fromBufferAttribute(u,t),o?xr.addScaledVector(ba,h):xr.addScaledVector(ba.sub(e),h))}e.add(xr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(pr.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(pr,J1)===null||Kn.origin.distanceToSquared(J1)>(t.far-t.near)**2))&&(Z1.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(Z1),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,A=b;y<A;y+=3){let E=a.getX(y),L=a.getX(y+1),C=a.getX(y+2);s=yr(this,p,t,n,c,h,u,E,L,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=yr(this,o,t,n,c,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,A=b;y<A;y+=3){let E=y,L=y+1,C=y+2;s=yr(this,p,t,n,c,h,u,E,L,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let w=m,b=m+1,y=m+2;s=yr(this,o,t,n,c,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ah(i,t,e,n,s,r,o,a){let l;if(t.side===xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===yn,a),l===null)return null;vr.copy(a),vr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vr);return c<e.near||c>e.far?null:{distance:c,point:vr.clone(),object:i}}function yr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,mr),i.getVertexPosition(l,gr),i.getVertexPosition(c,_r);let h=Ah(i,t,e,n,mr,gr,_r,$1);if(h){let u=new N;Nn.getBarycoord($1,mr,gr,_r,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=Nn.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Nn.getNormal(mr,gr,_r,f.normal),h.face=f,h.barycoord=u}return h}var ln=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(v,m,p,w,b,y,A,E,L,C,x){let M=y/L,_=A/C,R=y/2,P=A/2,U=E/2,F=L+1,B=C+1,W=0,k=0,Q=new N;for(let K=0;K<B;K++){let nt=K*_-P;for(let Z=0;Z<F;Z++){let dt=Z*M-R;Q[v]=dt*w,Q[m]=nt*b,Q[p]=U,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Z/L),u.push(1-K/C),W+=1}}for(let K=0;K<C;K++)for(let nt=0;nt<L;nt++){let Z=f+nt+F*K,dt=f+nt+F*(K+1),bt=f+(nt+1)+F*(K+1),tt=f+(nt+1)+F*K;l.push(Z,dt,tt),l.push(dt,bt,tt),k+=6}a.addGroup(d,k,x),d+=k,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){let t={};for(let e=0;e<i.length;e++){let n=di(i[e]);for(let s in n)t[s]=n[s]}return t}function Ch(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function a1(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var jl={clone:di,merge:Re},Rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=di(t.uniforms),this.uniformsGroups=Ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ws=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new N,K1=new ct,Q1=new ct,_e=class extends ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oi*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,K1,Q1),e.subVectors(Q1,K1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pi=-90,Li=1,Fr=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(Pi,Li,t,e);s.layers=this.layers,this.add(s);let r=new _e(Pi,Li,t,e);r.layers=this.layers,this.add(r);let o=new _e(Pi,Li,t,e);o.layers=this.layers,this.add(o);let a=new _e(Pi,Li,t,e);a.layers=this.layers,this.add(a);let l=new _e(Pi,Li,t,e);l.layers=this.layers,this.add(l);let c=new _e(Pi,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===en)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Es=class extends Le{constructor(t=[],e=ci,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Or=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Es(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xe,blending:wn});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===hn&&(e.minFilter=He),new Fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ce=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ph={type:"move"},ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ph)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var si=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var As=class extends Le{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,h=Ue,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=new N,Lh=new N,Dh=new zt,on=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ta.subVectors(n,e).cross(Lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dh.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new ii,Uh=new ct(.5,.5),Mr=new N,Vi=class{constructor(t=new on,e=new on,n=new on,s=new on,r=new on,o=new on){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=en,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],w=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,p-g,A-w).normalize(),s[1].setComponents(c+o,d+h,p+g,A+w).normalize(),s[2].setComponents(c+a,d+u,p+v,A+b).normalize(),s[3].setComponents(c-a,d-u,p-v,A-b).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,A-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-y).normalize(),e===en)s[5].setComponents(c+l,d+f,p+m,A+y).normalize();else if(e===xs)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);let e=Uh.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hi=class extends bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},j1=new oe,Na=new Ms,Sr=new ii,br=new N,kn=class extends we{constructor(t=new se,e=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;j1.copy(s).invert(),Na.copy(t.ray).applyMatrix4(j1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);br.fromBufferAttribute(u,m),tl(br,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)br.fromBufferAttribute(u,g),tl(br,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tl(i,t,e,n,s,r,o){let a=Na.distanceSqToPoint(i);if(a<e){let l=new N;Na.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ri=class extends Le{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cs=class extends Le{constructor(t,e,n=Wn,s,r,o,a=Ue,l=Ue,c,h=Fi,u=1){if(h!==Fi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rs=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Is=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function w(){let y=new N,A=new N,E=0,L=(e-t)/n;for(let C=0;C<=r;C++){let x=[],M=C/r,_=M*(e-t)+t;for(let R=0;R<=s;R++){let P=R/s,U=P*l+a,F=Math.sin(U),B=Math.cos(U);A.x=_*F,A.y=-M*n+m,A.z=_*B,u.push(A.x,A.y,A.z),y.set(F,L,B).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-M),x.push(g++)}v.push(x)}for(let C=0;C<s;C++)for(let x=0;x<r;x++){let M=v[x][C],_=v[x+1][C],R=v[x+1][C+1],P=v[x][C+1];(t>0||x!==0)&&(h.push(M,_,P),E+=3),(e>0||x!==r-1)&&(h.push(_,R,P),E+=3)}c.addGroup(p,E,0),p+=E}function b(y){let A=g,E=new ct,L=new N,C=0,x=y===!0?t:e,M=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let _=g;for(let R=0;R<=s;R++){let U=R/s*l+a,F=Math.cos(U),B=Math.sin(U);L.x=x*B,L.y=m*M,L.z=x*F,u.push(L.x,L.y,L.z),f.push(0,M,0),E.x=F*.5+.5,E.y=B*.5*M+.5,d.push(E.x,E.y),g++}for(let R=0;R<s;R++){let P=A+R,U=_+R;y===!0?h.push(U,U+1,P):h.push(U+1,U,P),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var We=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new oe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gi=class extends We{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Br=class extends Gi{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function l1(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Tr=new N,wa=new l1,Ea=new l1,Aa=new l1,Wi=class extends We{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tr.subVectors(s[0],s[1]).add(s[0]),c=Tr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),wa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Ea.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Aa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ea.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Aa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(wa.calc(l),Ea.calc(l),Aa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function el(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Nh(i,t){let e=1-i;return e*e*t}function Fh(i,t){return 2*(1-i)*i*t}function Oh(i,t){return i*i*t}function ps(i,t,e,n){return Nh(i,t)+Fh(i,e)+Oh(i,n)}function Bh(i,t){let e=1-i;return e*e*e*t}function zh(i,t){let e=1-i;return 3*e*e*i*t}function kh(i,t){return 3*(1-i)*i*i*t}function Vh(i,t){return i*i*i*t}function ms(i,t,e,n,s){return Bh(i,t)+zh(i,e)+kh(i,n)+Vh(i,s)}var Ps=class extends We{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zr=class extends We{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y),ms(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ls=class extends We{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends We{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ds=class extends We{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends We{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y),ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends We{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(el(a,l.x,c.x,h.x,u.x),el(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Fa=Object.freeze({__proto__:null,ArcCurve:Br,CatmullRomCurve3:Wi,CubicBezierCurve:Ps,CubicBezierCurve3:zr,EllipseCurve:Gi,LineCurve:Ls,LineCurve3:kr,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:Us,SplineCurve:Ns}),Vr=class extends We{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fa[s.type]().fromJSON(s))}return this}},Fs=class extends Vr{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ls(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ds(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ps(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ns(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Gi(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class extends Fs{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}};function Hh(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tc(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Yh(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Os(r,o,e,a,l,c,0),o}function tc(i,t,e,n,s){let r;if(s===su(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=nl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=nl(o/n|0,i[o],i[o+1],r);return r&&qi(r,r.next)&&(zs(r),r=r.next),r}function oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qi(e,e.next)||he(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Qh(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wh(i,n,s,r):Gh(i)){t.push(l.i,i.i,c.i),zs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xh(oi(i),t),Os(i,t,e,n,s,r,2)):o===2&&qh(i,t,e,n,s,r):Os(oi(i),t,e,n,s,r,1);break}}}function Gh(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&us(s,a,r,l,o,c,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wh(i,t,e,n){let s=i.prev,r=i,o=i.next;if(he(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=Oa(d,g,t,e,n),w=Oa(v,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=w;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&us(a,h,l,u,c,f,b.x,b.y)&&he(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&us(a,h,l,u,c,f,y.x,y.y)&&he(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&us(a,h,l,u,c,f,b.x,b.y)&&he(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&us(a,h,l,u,c,f,y.x,y.y)&&he(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xh(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qi(n,s)&&nc(n,e,e.next,s)&&Bs(n,s)&&Bs(s,n)&&(t.push(n.i,e.i,s.i),zs(e),zs(e.next),e=i=s),e=e.next}while(e!==i);return oi(e)}function qh(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eu(o,a)){let l=ic(o,a);o=oi(o,o.next),l=oi(l,l.next),Os(o,t,e,n,s,r,0),Os(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Yh(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=tc(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tu(c))}s.sort(Zh);for(let r=0;r<s.length;r++)e=Jh(s[r],e);return e}function Zh(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jh(i,t){let e=$h(i,t);if(!e)return t;let n=ic(e,i);return oi(n,n.next),oi(e,e.next)}function $h(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(qi(i,e))return e;do{if(qi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ec(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Bs(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Kh(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Kh(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function Qh(i,t,e,n){let s=i;do s.z===0&&(s.z=Oa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jh(s)}function jh(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Oa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ec(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function us(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ec(i,t,e,n,s,r,o,a)}function eu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nu(i,t)&&(Bs(i,t)&&Bs(t,i)&&iu(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||qi(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qi(i,t){return i.x===t.x&&i.y===t.y}function nc(i,t,e,n){let s=Er(he(i,t,e)),r=Er(he(i,t,n)),o=Er(he(e,n,i)),a=Er(he(e,n,t));return!!(s!==r&&o!==a||s===0&&wr(i,e,t)||r===0&&wr(i,n,t)||o===0&&wr(e,i,n)||a===0&&wr(e,t,n))}function wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Er(i){return i>0?1:i<0?-1:0}function nu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function iu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ic(i,t){let e=Ba(i.i,i.x,i.y),n=Ba(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nl(i,t,e,n){let s=Ba(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ba(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function su(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var za=class{static triangulate(t,e,n=2){return Hh(t,e,n)}},On=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];il(t),sl(n,t);let o=t.length;e.forEach(il);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sl(n,e[l]);let a=za.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function il(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vn=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let b=0;b<c;b++){let y=b*u-r;g.push(y,-w,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,y=w+c*(p+1),A=w+1+c*(p+1),E=w+1+c*p;d.push(b,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ks=class i extends se{constructor(t=new Xi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;On.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let w=g[m];On.isClockWise(w)===!0&&(g[m]=w.reverse())}let v=On.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let w=g[m];d=d.concat(w)}for(let m=0,p=d.length;m<p;m++){let w=d[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,p=v.length;m<p;m++){let w=v[m],b=w[0]+u,y=w[1]+u,A=w[2]+u;n.push(b,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ru(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ru(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Tn=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let w=[],b=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+y,1-b),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let b=h[p][w+1],y=h[p][w],A=h[p+1][w],E=h[p+1][w+1];(p!==0||o>0)&&d.push(b,y,E),(p!==n-1||l<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vs=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;o.push(v,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hs=class i extends se{constructor(t=new Us(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ct,h=new N,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),w(),p()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],A=o.binormals[b];for(let E=0;E<=s;E++){let L=E/s*Math.PI*2,C=Math.sin(L),x=-Math.cos(L);l.x=x*y.x+C*A.x,l.y=x*y.y+C*A.y,l.z=x*y.z+C*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let A=(s+1)*(b-1)+(y-1),E=(s+1)*b+(y-1),L=(s+1)*b+y,C=(s+1)*(b-1)+y;g.push(A,E,C),g.push(E,L,C)}}function w(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Gs=class extends bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=n1,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hr=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gr=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wr=class extends ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ia,endingEnd:Ia}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pa:r=t,a=2*e-n;break;case La:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pa:o=t,l=2*n-e;break;case La:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+w*o[c+A]+b*o[l+A]+y*o[u+A];return r}},Xr=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},qr=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gs:e=this.InterpolantFactoryMethodDiscrete;break;case Lr:e=this.InterpolantFactoryMethodLinear;break;case Cr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return Cr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ou(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Lr;var Hn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=gs;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="color";var Zr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="number";var Jr=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ws=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jr(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=gs;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="vector";var Kr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sc=new Kr,Qr=class{constructor(t){this.manager=t!==void 0?t:sc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xs=class extends Yi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ca=new oe,rl=new N,ol=new N,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rl.setFromMatrixPosition(t.matrixWorld),e.position.copy(rl),ol.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ol),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var al=new oe,hs=new N,Ra=new N,ka=class extends jr{constructor(){super(new _e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(hs),Ra.copy(n.position),Ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ra),n.updateMatrixWorld(),s.makeTranslation(-hs.x,-hs.y,-hs.z),al.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,n.coordinateSystem,n.reversedDepth)}},qs=class extends Yi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ka}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},li=class extends ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Va=class extends jr{constructor(){super(new li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends Yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Va}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var to=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var c1="\\[\\]\\.:\\/",au=new RegExp("["+c1+"]","g"),h1="[^"+c1+"]",lu="[^"+c1.replace("\\.","")+"]",cu=/((?:WC+[\/:])*)/.source.replace("WC",h1),hu=/(WCOD+)?/.source.replace("WCOD",lu),uu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",h1),du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",h1),fu=new RegExp("^"+cu+hu+uu+du+"$"),pu=["material","materials","bones","map"],Ha=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(au,"")}static parseTrackName(t){let e=fu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Ha;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jp=new Float32Array(1);var ll=new ct,Ji=class{constructor(t=new ct(1/0,1/0),e=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ll.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ll).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function u1(i,t,e,n){let s=mu(n);switch(e){case ja:return i*t;case Js:return i*t/s.components*s.byteLength;case mo:return i*t/s.components*s.byteLength;case e1:return i*t*2/s.components*s.byteLength;case go:return i*t*2/s.components*s.byteLength;case t1:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case _o:return i*t*4/s.components*s.byteLength;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case ko:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ho:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mu(i){switch(i){case qe:case Ja:return{byteLength:1,components:1};case Ki:case $a:case Xn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Wn:case uo:case un:return{byteLength:4,components:1};case Ka:case Qa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _u(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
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
#endif`,wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eu=`#ifdef USE_BATCHING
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
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pu=`#ifdef USE_IRIDESCENCE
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
#endif`,Lu=`#ifdef USE_BUMPMAP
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vu=`#define PI 3.141592653589793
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
} // validated`,Hu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`struct PhysicalMaterial {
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
}`,_d=`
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nf=`float getShadowMask() {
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
}`,sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,df=`#ifdef USE_TRANSMISSION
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
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,wf=`#if DEPTH_PACKING == 3200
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
}`,Ef=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`uniform float scale;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define NORMAL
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
}`,zf=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Vf=`#define PHONG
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
}`,Hf=`#define STANDARD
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
}`,Gf=`#define STANDARD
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
}`,Wf=`#define TOON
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
}`,Xf=`#define TOON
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
}`,qf=`uniform float size;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,Jf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:xu,alphahash_pars_fragment:vu,alphamap_fragment:yu,alphamap_pars_fragment:Mu,alphatest_fragment:Su,alphatest_pars_fragment:bu,aomap_fragment:Tu,aomap_pars_fragment:wu,batching_pars_vertex:Eu,batching_vertex:Au,begin_vertex:Cu,beginnormal_vertex:Ru,bsdfs:Iu,iridescence_fragment:Pu,bumpmap_pars_fragment:Lu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Uu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Fu,color_fragment:Ou,color_pars_fragment:Bu,color_pars_vertex:zu,color_vertex:ku,common:Vu,cube_uv_reflection_fragment:Hu,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Xu,emissivemap_fragment:qu,emissivemap_pars_fragment:Yu,colorspace_fragment:Zu,colorspace_pars_fragment:Ju,envmap_fragment:$u,envmap_common_pars_fragment:Ku,envmap_pars_fragment:Qu,envmap_pars_vertex:ju,envmap_physical_pars_fragment:hd,envmap_vertex:td,fog_vertex:ed,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:od,lights_lambert_fragment:ad,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:ud,lights_toon_pars_fragment:dd,lights_phong_fragment:fd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:_d,lights_fragment_maps:xd,lights_fragment_end:vd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:bd,map_fragment:Td,map_pars_fragment:wd,map_particle_fragment:Ed,map_particle_pars_fragment:Ad,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Id,morphcolor_vertex:Pd,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ud,normal_fragment_begin:Nd,normal_fragment_maps:Fd,normal_pars_fragment:Od,normal_pars_vertex:Bd,normal_vertex:zd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:qd,premultiplied_alpha_fragment:Yd,project_vertex:Zd,dithering_fragment:Jd,dithering_pars_fragment:$d,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:tf,shadowmap_vertex:ef,shadowmask_pars_fragment:nf,skinbase_vertex:sf,skinning_pars_vertex:rf,skinning_vertex:of,skinnormal_vertex:af,specularmap_fragment:lf,specularmap_pars_fragment:cf,tonemapping_fragment:hf,tonemapping_pars_fragment:uf,transmission_fragment:df,transmission_pars_fragment:ff,uv_pars_fragment:pf,uv_pars_vertex:mf,uv_vertex:gf,worldpos_vertex:_f,background_vert:xf,background_frag:vf,backgroundCube_vert:yf,backgroundCube_frag:Mf,cube_vert:Sf,cube_frag:bf,depth_vert:Tf,depth_frag:wf,distanceRGBA_vert:Ef,distanceRGBA_frag:Af,equirect_vert:Cf,equirect_frag:Rf,linedashed_vert:If,linedashed_frag:Pf,meshbasic_vert:Lf,meshbasic_frag:Df,meshlambert_vert:Uf,meshlambert_frag:Nf,meshmatcap_vert:Ff,meshmatcap_frag:Of,meshnormal_vert:Bf,meshnormal_frag:zf,meshphong_vert:kf,meshphong_frag:Vf,meshphysical_vert:Hf,meshphysical_frag:Gf,meshtoon_vert:Wf,meshtoon_frag:Xf,points_vert:qf,points_frag:Yf,shadow_vert:Zf,shadow_frag:Jf,sprite_vert:$f,sprite_frag:Kf},pt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},dn={basic:{uniforms:Re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Re([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Re([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Re([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Re([pt.points,pt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Re([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Re([pt.common,pt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Re([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Re([pt.sprite,pt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Re([pt.common,pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Re([pt.lights,pt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};dn.physical={uniforms:Re([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var qo={r:0,b:0,g:0},fi=new nn,Qf=new oe;function jf(i,t,e,n,s,r,o){let a=new Ot(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function v(b){let y=!1,A=g(b);A===null?p(a,l):A&&A.isColor&&(p(A,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Ys)?(h===void 0&&(h=new ae(new ln(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:di(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fi.copy(y.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qf.makeRotationFromEuler(fi)),h.material.toneMapped=Yt.getTransfer(A.colorSpace)!==Kt,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ae(new Vn(2,2),new ue({name:"BackgroundMaterial",uniforms:di(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(A.colorSpace)!==Kt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(qo,a1(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:m,dispose:w}}function t0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,_,R,P,U){let F=!1,B=u(P,R,_);r!==B&&(r=B,c(r.object)),F=d(M,P,R,U),F&&g(M,P,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(M,_,R,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,_,R){let P=R.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let F=U[_.id];F===void 0&&(F={},U[_.id]=F);let B=F[P];return B===void 0&&(B=f(l()),F[P]=B),B}function f(M){let _=[],R=[],P=[];for(let U=0;U<e;U++)_[U]=0,R[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:R,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,_,R,P){let U=r.attributes,F=_.attributes,B=0,W=R.getAttributes();for(let k in W)if(W[k].location>=0){let K=U[k],nt=F[k];if(nt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),K===void 0||K.attribute!==nt||nt&&K.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(M,_,R,P){let U={},F=_.attributes,B=0,W=R.getAttributes();for(let k in W)if(W[k].location>=0){let K=F[k];K===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));let nt={};nt.attribute=K,K&&K.data&&(nt.data=K.data),U[k]=nt,B++}r.attributes=U,r.attributesNum=B,r.index=P}function v(){let M=r.newAttributes;for(let _=0,R=M.length;_<R;_++)M[_]=0}function m(M){p(M,0)}function p(M,_){let R=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;R[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),U[M]!==_&&(i.vertexAttribDivisor(M,_),U[M]=_)}function w(){let M=r.newAttributes,_=r.enabledAttributes;for(let R=0,P=_.length;R<P;R++)_[R]!==M[R]&&(i.disableVertexAttribArray(R),_[R]=0)}function b(M,_,R,P,U,F,B){B===!0?i.vertexAttribIPointer(M,_,R,U,F):i.vertexAttribPointer(M,_,R,P,U,F)}function y(M,_,R,P){v();let U=P.attributes,F=R.getAttributes(),B=_.defaultAttributeValues;for(let W in F){let k=F[W];if(k.location>=0){let Q=U[W];if(Q===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let K=Q.normalized,nt=Q.itemSize,Z=t.get(Q);if(Z===void 0)continue;let dt=Z.buffer,bt=Z.type,tt=Z.bytesPerElement,H=bt===i.INT||bt===i.UNSIGNED_INT||Q.gpuType===uo;if(Q.isInterleavedBufferAttribute){let X=Q.data,ot=X.stride,ft=Q.offset;if(X.isInstancedInterleavedBuffer){for(let it=0;it<k.locationSize;it++)p(k.location+it,X.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let it=0;it<k.locationSize;it++)b(k.location+it,nt/k.locationSize,bt,K,ot*tt,(ft+nt/k.locationSize*it)*tt,H)}else{if(Q.isInstancedBufferAttribute){for(let X=0;X<k.locationSize;X++)p(k.location+X,Q.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let X=0;X<k.locationSize;X++)m(k.location+X);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let X=0;X<k.locationSize;X++)b(k.location+X,nt/k.locationSize,bt,K,nt*tt,nt/k.locationSize*X*tt,H)}}else if(B!==void 0){let K=B[W];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(k.location,K);break;case 3:i.vertexAttrib3fv(k.location,K);break;case 4:i.vertexAttrib4fv(k.location,K);break;default:i.vertexAttrib1fv(k.location,K)}}}}w()}function A(){C();for(let M in n){let _=n[M];for(let R in _){let P=_[R];for(let U in P)h(P[U].object),delete P[U];delete _[R]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let _=n[M.id];for(let R in _){let P=_[R];for(let U in P)h(P[U].object),delete P[U];delete _[R]}delete n[M.id]}function L(M){for(let _ in n){let R=n[_];if(R[M.id]===void 0)continue;let P=R[M.id];for(let U in P)h(P[U].object),delete P[U];delete R[M.id]}}function C(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function e0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function n0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==$e&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let C=L===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==qe&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==un&&!C)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function i0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new on,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,b=w*4,y=p.clippingState||null;l.value=y,y=h(g,f,b,d);for(let A=0;A!==b;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function s0(i){let t=new WeakMap;function e(o,a){return a===lo?o.mapping=ci:a===co&&(o.mapping=hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lo||a===co)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Or(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var es=4,rc=[.125,.215,.35,.446,.526,.582],gi=20,d1=new li,oc=new Ot,f1=null,p1=0,m1=0,g1=!1,mi=(1+Math.sqrt(5))/2,ts=1/mi,ac=[new N(-mi,ts,0),new N(mi,ts,0),new N(-ts,0,mi),new N(ts,0,mi),new N(0,mi,-ts),new N(0,mi,ts),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],r0=new N,Jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=r0}=r;f1=this._renderer.getRenderTarget(),p1=this._renderer.getActiveCubeFace(),m1=this._renderer.getActiveMipmapLevel(),g1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(f1,p1,m1),this._renderer.xr.enabled=g1,t.scissorTest=!1,Yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ci||t.mapping===hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),f1=this._renderer.getRenderTarget(),p1=this._renderer.getActiveCubeFace(),m1=this._renderer.getActiveMipmapLevel(),g1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:Xn,format:$e,colorSpace:ni,depthBuffer:!1},s=lc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o0(r)),this._blurMaterial=a0(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,d1)}_sceneToCubeUV(t,e,n,s,r){let l=new _e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(oc),u.toneMapping=En,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new an({name:"PMREM.Background",side:xe,depthWrite:!1,depthTest:!1}),m=new ae(new ln,v),p=!1,w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(oc),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let A=this._cubeSize;Yo(s,y*A,b>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ci||t.mapping===hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,d1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ac[(s-r-1)%ac.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);let p=[],w=0;for(let L=0;L<gi;++L){let C=L/v,x=Math.exp(-C*C/2);p.push(x),L===0?w+=x:L<m&&(w+=2*x)}for(let L=0;L<p.length;L++)p[L]=p[L]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let y=this._sizeLods[s],A=3*y*(s>b-es?s-b+es:0),E=4*(this._cubeSize-y);Yo(e,A,E,3*y,2*y),l.setRenderTarget(e),l.render(u,d1)}};function o0(i){let t=[],e=[],n=[],s=i,r=i-es+1+rc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-es?l=rc[o-i+es-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let L=E%3*2/3-1,C=E>2?0:-1,x=[L,C,0,L+2/3,C,0,L+2/3,C+1,0,L,C,0,L+2/3,C+1,0,L,C+1,0];w.set(x,v*g*E),b.set(f,m*g*E);let M=[E,E,E,E,E,E];y.set(M,p*g*E)}let A=new se;A.setAttribute("position",new Ve(w,v)),A.setAttribute("uv",new Ve(b,m)),A.setAttribute("faceIndex",new Ve(y,p)),t.push(A),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lc(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a0(i,t,e){let n=new Float32Array(gi),s=new N(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:E1(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function cc(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:E1(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function hc(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:E1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function E1(){return`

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
	`}function l0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lo||l===co,h=l===ci||l===hi;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Jo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jo(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function c0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function h0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let b=0,y=w.length;b<y;b+=3){let A=w[b+0],E=w[b+1],L=w[b+2];f.push(A,E,E,L,L,A)}}else if(g!==void 0){let w=g.array;v=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let A=b+0,E=b+1,L=b+2;f.push(A,E,E,L,L,A)}}else return;let m=new(o1(f)?Ts:bs)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function u0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function d0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f0(i,t,e){let n=new WeakMap,s=new $t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*u),L=new ys(E,y,A,u);L.type=un,L.needsUpdate=!0;let C=b*4;for(let M=0;M<u;M++){let _=m[M],R=p[M],P=w[M],U=y*A*4*M;for(let F=0;F<_.count;F++){let B=F*C;d===!0&&(s.fromBufferAttribute(_,F),E[U+B+0]=s.x,E[U+B+1]=s.y,E[U+B+2]=s.z,E[U+B+3]=0),g===!0&&(s.fromBufferAttribute(R,F),E[U+B+4]=s.x,E[U+B+5]=s.y,E[U+B+6]=s.z,E[U+B+7]=0),v===!0&&(s.fromBufferAttribute(P,F),E[U+B+8]=s.x,E[U+B+9]=s.y,E[U+B+10]=s.z,E[U+B+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new ct(y,A)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function p0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Rc=new Le,uc=new Cs(1,1),Ic=new ys,Pc=new Nr,Lc=new Es,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dc[s];if(r===void 0&&(r=new Float32Array(s),dc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=fc[t];e===void 0&&(e=new Int32Array(t),fc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Me(e,n)}}function y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Me(e,n)}}function M0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Me(e,n)}}function S0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function E0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function I0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uc.compareFunction=i1,r=uc):r=Rc,e.setTexture2D(t||r,s)}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pc,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lc,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ic,s)}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return x0;case 35674:return v0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return T0;case 35669:case 35673:return w0;case 5125:return E0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}function N0(i,t){i.uniform1fv(this.addr,t)}function F0(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function O0(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function B0(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function z0(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k0(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V0(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H0(i,t){i.uniform1iv(this.addr,t)}function G0(i,t){i.uniform2iv(this.addr,t)}function W0(i,t){i.uniform3iv(this.addr,t)}function X0(i,t){i.uniform4iv(this.addr,t)}function q0(i,t){i.uniform1uiv(this.addr,t)}function Y0(i,t){i.uniform2uiv(this.addr,t)}function Z0(i,t){i.uniform3uiv(this.addr,t)}function J0(i,t){i.uniform4uiv(this.addr,t)}function $0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rc,r[o])}function K0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pc,r[o])}function Q0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Lc,r[o])}function j0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ic,r[o])}function tp(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return j0}}var x1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},v1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tp(e.type)}},y1=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_1=/(\w+)(\])?(\[|\.)?/g;function _c(i,t){i.seq.push(t),i.map[t.id]=t}function ep(i,t,e){let n=i.name,s=n.length;for(_1.lastIndex=0;;){let r=_1.exec(n),o=_1.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_c(e,c===void 0?new x1(a,i,t):new v1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new y1(a),_c(e,u)),e=u}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ep(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var np=37297,ip=0;function sp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vc=new zt;function rp(i){Yt._getMatrix(vc,Yt.workingColorSpace,i);let t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case _s:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sp(i.getShaderSource(t),a)}else return r}function op(i,t){let e=rp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ap(i,t){let e;switch(t){case Ll:e="Linear";break;case Dl:e="Reinhard";break;case Ul:e="Cineon";break;case Nl:e="ACESFilmic";break;case Ol:e="AgX";break;case Bl:e="Neutral";break;case Fl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new N;function lp(){Yt.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function hp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function up(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function tr(i){return i!==""}function Mc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function M1(i){return i.replace(dp,pp)}var fp=new Map;function pp(i,t){let e=Gt[t];if(e===void 0){let n=fp.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return M1(e)}var mp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(mp,gp)}function gp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _p(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cn&&(t="SHADOWMAP_TYPE_VSM"),t}function xp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ci:case hi:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hi:t="ENVMAP_MODE_REFRACTION";break}return t}function yp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ya:t="ENVMAP_BLENDING_MULTIPLY";break;case Il:t="ENVMAP_BLENDING_MIX";break;case Pl:t="ENVMAP_BLENDING_ADD";break}return t}function Mp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sp(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_p(e),c=xp(e),h=vp(e),u=yp(e),f=Mp(e),d=cp(e),g=hp(r),v=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(m=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Gt.tonemapping_pars_fragment:"",e.toneMapping!==En?ap("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,op("linearToOutputTexel",e.outputColorSpace),lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=M1(o),o=Mc(o,e),o=Sc(o,e),a=M1(a),a=Mc(a,e),a=Sc(a,e),o=bc(o),a=bc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===s1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===s1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,y=w+p+a,A=xc(s,s.VERTEX_SHADER,b),E=xc(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(_){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(E)||"",F=R.trim(),B=P.trim(),W=U.trim(),k=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{let K=yc(s,A,"vertex"),nt=yc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+F+`
`+K+`
`+nt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||W==="")&&(Q=!1);Q&&(_.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(E),C=new ns(s,v),x=up(s,v)}let C;this.getUniforms=function(){return C===void 0&&L(this),C};let x;this.getAttributes=function(){return x===void 0&&L(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,np)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ip++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}var bp=0,S1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new b1(t),e.set(t,n)),n}},b1=class{constructor(t){this.id=bp++,this.code=t,this.usedTimes=0}};function Tp(i,t,e,n,s,r,o){let a=new Ss,l=new S1,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,_,R,P){let U=R.fog,F=P.geometry,B=x.isMeshStandardMaterial?R.environment:null,W=(x.isMeshStandardMaterial?e:t).get(x.envMap||B),k=W&&W.mapping===Ys?W.image.height:null,Q=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=K!==void 0?K.length:0,Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let dt,bt,tt,H;if(Q){let Jt=dn[Q];dt=Jt.vertexShader,bt=Jt.fragmentShader}else dt=x.vertexShader,bt=x.fragmentShader,l.update(x),tt=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);let X=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),ft=P.isInstancedMesh===!0,it=P.isBatchedMesh===!0,Rt=!!x.map,fe=!!x.matcap,D=!!W,Qt=!!x.aoMap,Ft=!!x.lightMap,Lt=!!x.bumpMap,vt=!!x.normalMap,re=!!x.displacementMap,Tt=!!x.emissiveMap,Ht=!!x.metalnessMap,be=!!x.roughnessMap,pe=x.anisotropy>0,I=x.clearcoat>0,S=x.dispersion>0,G=x.iridescence>0,$=x.sheen>0,et=x.transmission>0,J=pe&&!!x.anisotropyMap,Ct=I&&!!x.clearcoatMap,ht=I&&!!x.clearcoatNormalMap,wt=I&&!!x.clearcoatRoughnessMap,Et=G&&!!x.iridescenceMap,at=G&&!!x.iridescenceThicknessMap,_t=$&&!!x.sheenColorMap,Ut=$&&!!x.sheenRoughnessMap,At=!!x.specularMap,mt=!!x.specularColorMap,kt=!!x.specularIntensityMap,O=et&&!!x.transmissionMap,lt=et&&!!x.thicknessMap,ut=!!x.gradientMap,yt=!!x.alphaMap,st=x.alphaTest>0,j=!!x.alphaHash,St=!!x.extensions,Bt=En;x.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let ee={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:bt,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:it,batchingColor:it&&P._colorsTexture!==null,instancing:ft,instancingColor:ft&&P.instanceColor!==null,instancingMorph:ft&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ni,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:fe,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:k,aoMap:Qt,lightMap:Ft,bumpMap:Lt,normalMap:vt,displacementMap:f&&re,emissiveMap:Tt,normalMapObjectSpace:vt&&x.normalMapType===Hl,normalMapTangentSpace:vt&&x.normalMapType===n1,metalnessMap:Ht,roughnessMap:be,anisotropy:pe,anisotropyMap:J,clearcoat:I,clearcoatMap:Ct,clearcoatNormalMap:ht,clearcoatRoughnessMap:wt,dispersion:S,iridescence:G,iridescenceMap:Et,iridescenceThicknessMap:at,sheen:$,sheenColorMap:_t,sheenRoughnessMap:Ut,specularMap:At,specularColorMap:mt,specularIntensityMap:kt,transmission:et,transmissionMap:O,thicknessMap:lt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===ti&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:st,alphaHash:j,combine:x.combine,mapUv:Rt&&v(x.map.channel),aoMapUv:Qt&&v(x.aoMap.channel),lightMapUv:Ft&&v(x.lightMap.channel),bumpMapUv:Lt&&v(x.bumpMap.channel),normalMapUv:vt&&v(x.normalMap.channel),displacementMapUv:re&&v(x.displacementMap.channel),emissiveMapUv:Tt&&v(x.emissiveMap.channel),metalnessMapUv:Ht&&v(x.metalnessMap.channel),roughnessMapUv:be&&v(x.roughnessMap.channel),anisotropyMapUv:J&&v(x.anisotropyMap.channel),clearcoatMapUv:Ct&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ht&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(x.sheenRoughnessMap.channel),specularMapUv:At&&v(x.specularMap.channel),specularColorMapUv:mt&&v(x.specularColorMap.channel),specularIntensityMapUv:kt&&v(x.specularIntensityMap.channel),transmissionMapUv:O&&v(x.transmissionMap.channel),thicknessMapUv:lt&&v(x.thicknessMap.channel),alphaMapUv:yt&&v(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(vt||pe),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Rt||yt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ve,flipSided:x.side===xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:St&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&x.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function p(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let _ in x.defines)M.push(_),M.push(x.defines[_]);return x.isRawShaderMaterial===!1&&(w(M,x),b(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function w(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function b(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let M=g[x.type],_;if(M){let R=dn[M];_=jl.clone(R.uniforms)}else _=x.uniforms;return _}function A(x,M){let _;for(let R=0,P=h.length;R<P;R++){let U=h[R];if(U.cacheKey===M){_=U,++_.usedTimes;break}}return _===void 0&&(_=new Sp(i,M,x,r),h.push(_)),_}function E(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function L(x){l.remove(x)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:L,programs:h,dispose:C}}function wp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ec(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ep),n.length>1&&n.sort(f||wc),s.length>1&&s.sort(f||wc)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ap(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ec,i.set(n,[o])):s>=r.length?(o=new Ec,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ot};break;case"SpotLight":e={position:new N,direction:new N,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Rp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ip=0;function Pp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lp(i){let t=new Cp,e=Rp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new oe,o=new oe;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,b=0,y=0,A=0,E=0,L=0;c.sort(Pp);for(let x=0,M=c.length;x<M;x++){let _=c[x],R=_.color,P=_.intensity,U=_.distance,F=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=R.r*P,u+=R.g*P,f+=R.b*P;else if(_.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(_.sh.coefficients[B],P);L++}else if(_.isDirectionalLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let W=_.shadow,k=e.get(_);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=_.shadow.matrix,w++}n.directional[d]=B,d++}else if(_.isSpotLight){let B=t.get(_);B.position.setFromMatrixPosition(_.matrixWorld),B.color.copy(R).multiplyScalar(P),B.distance=U,B.coneCos=Math.cos(_.angle),B.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),B.decay=_.decay,n.spot[v]=B;let W=_.shadow;if(_.map&&(n.spotLightMap[A]=_.map,A++,W.updateMatrices(_),_.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,_.castShadow){let k=e.get(_);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=F,y++}v++}else if(_.isRectAreaLight){let B=t.get(_);B.color.copy(R).multiplyScalar(P),B.halfWidth.set(_.width*.5,0,0),B.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=B,m++}else if(_.isPointLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),B.distance=_.distance,B.decay=_.decay,_.castShadow){let W=_.shadow,k=e.get(_);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=_.shadow.matrix,b++}n.point[g]=B,g++}else if(_.isHemisphereLight){let B=t.get(_);B.skyColor.copy(_.color).multiplyScalar(P),B.groundColor.copy(_.groundColor).multiplyScalar(P),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=L,n.version=Ip++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ac(i){let t=new Lp(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dp(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ac(i),t.set(s,[a])):r>=o.length?(a=new Ac(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Np=`uniform sampler2D shadow_pass;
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
}`;function Fp(i,t,e){let n=new Vi,s=new ct,r=new ct,o=new $t,a=new Hr({depthPacking:Vl}),l=new Gr,c={},h=e.maxTextureSize,u={[yn]:xe,[xe]:yn,[ve]:ve},f=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Up,fragmentShader:Np}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let p=this.type;this.render=function(E,L,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),R=i.state;R.setBlending(wn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=p!==cn&&this.type===cn,U=p===cn&&this.type!==cn;for(let F=0,B=E.length;F<B;F++){let W=E[F],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();if(s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||P===!0||U===!0){let nt=this.type!==cn?{minFilter:Ue,magFilter:Ue}:{};k.map!==null&&k.map.dispose(),k.map=new Ge(s.x,s.y,nt),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let K=k.getViewportCount();for(let nt=0;nt<K;nt++){let Z=k.getViewport(nt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),R.viewport(o),k.updateMatrices(W,nt),n=k.getFrustum(),y(L,C,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===cn&&w(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,_)};function w(E,L){let C=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ge(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,C,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,C,d,v,null)}function b(E,L,C,x){let M=null,_=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(_!==void 0)M=_;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let R=M.uuid,P=L.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let F=U[P];F===void 0&&(F=M.clone(),U[P]=F,L.addEventListener("dispose",A)),M=F}if(M.visible=L.visible,M.wireframe=L.wireframe,x===cn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=C}return M}function y(E,L,C,x,M){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===cn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let P=t.update(E),U=E.material;if(Array.isArray(U)){let F=P.groups;for(let B=0,W=F.length;B<W;B++){let k=F[B],Q=U[k.materialIndex];if(Q&&Q.visible){let K=b(E,Q,x,M);E.onBeforeShadow(i,E,L,C,P,K,k),i.renderBufferDirect(C,null,P,K,E,k),E.onAfterShadow(i,E,L,C,P,K,k)}}}else if(U.visible){let F=b(E,U,x,M);E.onBeforeShadow(i,E,L,C,P,F,null),i.renderBufferDirect(C,null,P,F,E,null),E.onAfterShadow(i,E,L,C,P,F,null)}}let R=E.children;for(let P=0,U=R.length;P<U;P++)y(R[P],L,C,x,M)}function A(E){E.target.removeEventListener("dispose",A);for(let C in c){let x=c[C],M=E.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var Op={[eo]:no,[io]:oo,[so]:ao,[ei]:ro,[no]:eo,[oo]:io,[ao]:so,[ro]:ei};function Bp(i,t){function e(){let O=!1,lt=new $t,ut=null,yt=new $t(0,0,0,0);return{setMask:function(st){ut!==st&&!O&&(i.colorMask(st,st,st,st),ut=st)},setLocked:function(st){O=st},setClear:function(st,j,St,Bt,ee){ee===!0&&(st*=Bt,j*=Bt,St*=Bt),lt.set(st,j,St,Bt),yt.equals(lt)===!1&&(i.clearColor(st,j,St,Bt),yt.copy(lt))},reset:function(){O=!1,ut=null,yt.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,ut=null,yt=null,st=null;return{setReversed:function(j){if(lt!==j){let St=t.get("EXT_clip_control");j?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),lt=j;let Bt=st;st=null,this.setClear(Bt)}},getReversed:function(){return lt},setTest:function(j){j?X(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(j){ut!==j&&!O&&(i.depthMask(j),ut=j)},setFunc:function(j){if(lt&&(j=Op[j]),yt!==j){switch(j){case eo:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case ei:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=j}},setLocked:function(j){O=j},setClear:function(j){st!==j&&(lt&&(j=1-j),i.clearDepth(j),st=j)},reset:function(){O=!1,ut=null,yt=null,st=null,lt=!1}}}function s(){let O=!1,lt=null,ut=null,yt=null,st=null,j=null,St=null,Bt=null,ee=null;return{setTest:function(Jt){O||(Jt?X(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Jt){lt!==Jt&&!O&&(i.stencilMask(Jt),lt=Jt)},setFunc:function(Jt,fn,rn){(ut!==Jt||yt!==fn||st!==rn)&&(i.stencilFunc(Jt,fn,rn),ut=Jt,yt=fn,st=rn)},setOp:function(Jt,fn,rn){(j!==Jt||St!==fn||Bt!==rn)&&(i.stencilOp(Jt,fn,rn),j=Jt,St=fn,Bt=rn)},setLocked:function(Jt){O=Jt},setClear:function(Jt){ee!==Jt&&(i.clearStencil(Jt),ee=Jt)},reset:function(){O=!1,lt=null,ut=null,yt=null,st=null,j=null,St=null,Bt=null,ee=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,b=null,y=null,A=null,E=null,L=new Ot(0,0,0),C=0,x=!1,M=null,_=null,R=null,P=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=W>=2);let Q=null,K={},nt=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),dt=new $t().fromArray(nt),bt=new $t().fromArray(Z);function tt(O,lt,ut,yt){let st=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ut;St++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(lt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return j}let H={};H[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(ei),Lt(!1),vt(Ga),X(i.CULL_FACE),Qt(wn);function X(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ot(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ft(O,lt){return u[O]!==lt?(i.bindFramebuffer(O,lt),u[O]=lt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function it(O,lt){let ut=d,yt=!1;if(O){ut=f.get(lt),ut===void 0&&(ut=[],f.set(lt,ut));let st=O.textures;if(ut.length!==st.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let j=0,St=st.length;j<St;j++)ut[j]=i.COLOR_ATTACHMENT0+j;ut.length=st.length,yt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ut)}function Rt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let fe={[Bn]:i.FUNC_ADD,[fl]:i.FUNC_SUBTRACT,[pl]:i.FUNC_REVERSE_SUBTRACT};fe[ml]=i.MIN,fe[gl]=i.MAX;let D={[_l]:i.ZERO,[xl]:i.ONE,[vl]:i.SRC_COLOR,[Rr]:i.SRC_ALPHA,[wl]:i.SRC_ALPHA_SATURATE,[bl]:i.DST_COLOR,[Ml]:i.DST_ALPHA,[yl]:i.ONE_MINUS_SRC_COLOR,[Ir]:i.ONE_MINUS_SRC_ALPHA,[Tl]:i.ONE_MINUS_DST_COLOR,[Sl]:i.ONE_MINUS_DST_ALPHA,[El]:i.CONSTANT_COLOR,[Al]:i.ONE_MINUS_CONSTANT_COLOR,[Cl]:i.CONSTANT_ALPHA,[Rl]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(O,lt,ut,yt,st,j,St,Bt,ee,Jt){if(O===wn){v===!0&&(ot(i.BLEND),v=!1);return}if(v===!1&&(X(i.BLEND),v=!0),O!==dl){if(O!==m||Jt!==x){if((p!==Bn||y!==Bn)&&(i.blendEquation(i.FUNC_ADD),p=Bn,y=Bn),Jt)switch(O){case ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case Xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,b=null,A=null,E=null,L.set(0,0,0),C=0,m=O,x=Jt}return}st=st||lt,j=j||ut,St=St||yt,(lt!==p||st!==y)&&(i.blendEquationSeparate(fe[lt],fe[st]),p=lt,y=st),(ut!==w||yt!==b||j!==A||St!==E)&&(i.blendFuncSeparate(D[ut],D[yt],D[j],D[St]),w=ut,b=yt,A=j,E=St),(Bt.equals(L)===!1||ee!==C)&&(i.blendColor(Bt.r,Bt.g,Bt.b,ee),L.copy(Bt),C=ee),m=O,x=!1}function Ft(O,lt){O.side===ve?ot(i.CULL_FACE):X(i.CULL_FACE);let ut=O.side===xe;lt&&(ut=!ut),Lt(ut),O.blending===ti&&O.transparent===!1?Qt(wn):Qt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;a.setTest(yt),yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function vt(O){O!==cl?(X(i.CULL_FACE),O!==_&&(O===Ga?i.cullFace(i.BACK):O===hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),_=O}function re(O){O!==R&&(B&&i.lineWidth(O),R=O)}function Tt(O,lt,ut){O?(X(i.POLYGON_OFFSET_FILL),(P!==lt||U!==ut)&&(i.polygonOffset(lt,ut),P=lt,U=ut)):ot(i.POLYGON_OFFSET_FILL)}function Ht(O){O?X(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function be(O){O===void 0&&(O=i.TEXTURE0+F-1),Q!==O&&(i.activeTexture(O),Q=O)}function pe(O,lt,ut){ut===void 0&&(Q===null?ut=i.TEXTURE0+F-1:ut=Q);let yt=K[ut];yt===void 0&&(yt={type:void 0,texture:void 0},K[ut]=yt),(yt.type!==O||yt.texture!==lt)&&(Q!==ut&&(i.activeTexture(ut),Q=ut),i.bindTexture(O,lt||H[O]),yt.type=O,yt.texture=lt)}function I(){let O=K[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(O){dt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),dt.copy(O))}function Ut(O){bt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),bt.copy(O))}function At(O,lt){let ut=c.get(lt);ut===void 0&&(ut=new WeakMap,c.set(lt,ut));let yt=ut.get(O);yt===void 0&&(yt=i.getUniformBlockIndex(lt,O.name),ut.set(O,yt))}function mt(O,lt){let yt=c.get(lt).get(O);l.get(lt)!==yt&&(i.uniformBlockBinding(lt,yt,O.__bindingPointIndex),l.set(lt,yt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,K={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,b=null,y=null,A=null,E=null,L=new Ot(0,0,0),C=0,x=!1,M=null,_=null,R=null,P=null,U=null,dt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ot,bindFramebuffer:ft,drawBuffers:it,useProgram:Rt,setBlending:Qt,setMaterial:Ft,setFlipSided:Lt,setCullFace:vt,setLineWidth:re,setPolygonOffset:Tt,setScissorTest:Ht,activeTexture:be,bindTexture:pe,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Et,texImage3D:at,updateUBOMapping:At,uniformBlockBinding:mt,texStorage2D:ht,texStorage3D:wt,texSubImage2D:$,texSubImage3D:et,compressedTexSubImage2D:J,compressedTexSubImage3D:Ct,scissor:_t,viewport:Ut,reset:kt}}function zp(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):vs("canvas")}function v(I,S,G){let $=1,et=pe(I);if((et.width>G||et.height>G)&&($=G/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor($*et.width),Ct=Math.floor($*et.height);u===void 0&&(u=g(J,Ct));let ht=S?g(J,Ct):u;return ht.width=J,ht.height=Ct,ht.getContext("2d").drawImage(I,0,0,J,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Ct+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,S,G,$,et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=S;if(S===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),S===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Ct=et?_s:Yt.getTransfer($);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Ct===Kt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,S){let G;return I?S===null||S===Wn||S===Qi?G=i.DEPTH24_STENCIL8:S===un?G=i.DEPTH32F_STENCIL8:S===Ki&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===Qi?G=i.DEPTH_COMPONENT24:S===un?G=i.DEPTH_COMPONENT32F:S===Ki&&(G=i.DEPTH_COMPONENT16),G}function A(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ue&&I.minFilter!==He?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=I.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function L(I){let S=I.target;S.removeEventListener("dispose",L),M(S)}function C(I){let S=n.get(I);if(S.__webglInit===void 0)return;let G=I.source,$=f.get(G);if($){let et=$[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&x(I),Object.keys($).length===0&&f.delete(G)}n.remove(I)}function x(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let G=I.source,$=f.get(G);delete $[S.__cacheKey],o.memory.textures--}function M(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let et=0;et<S.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[$][et]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let $=0,et=G.length;$<et;$++){let J=n.get(G[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(I)}let _=0;function R(){_=0}function P(){let I=_;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),_+=1,I}function U(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function F(I,S){let G=n.get(I);if(I.isVideoTexture&&Ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,I,S);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function B(I,S){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){H(G,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function W(I,S){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){H(G,I,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function k(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){X(G,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Q={[Ni]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},K={[Ue]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},nt={[Gl]:i.NEVER,[Jl]:i.ALWAYS,[Wl]:i.LESS,[i1]:i.LEQUAL,[Xl]:i.EQUAL,[Zl]:i.GEQUAL,[ql]:i.GREATER,[Yl]:i.NOTEQUAL};function Z(I,S){if(S.type===un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===He||S.magFilter===ho||S.magFilter===Zs||S.magFilter===hn||S.minFilter===He||S.minFilter===ho||S.minFilter===Zs||S.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,K[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==Zs&&S.minFilter!==hn||S.type===un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function dt(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));let $=S.source,et=f.get($);et===void 0&&(et={},f.set($,et));let J=U(S);if(J!==I.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[J].usedTimes++;let Ct=et[I.__cacheKey];Ct!==void 0&&(et[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&x(S)),I.__cacheKey=J,I.__webglTexture=et[J].texture}return G}function bt(I,S,G){return Math.floor(Math.floor(I/G)/S)}function tt(I,S,G,$){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,$,S.data);else{J.sort((at,_t)=>at.start-_t.start);let Ct=0;for(let at=1;at<J.length;at++){let _t=J[Ct],Ut=J[at],At=_t.start+_t.count,mt=bt(Ut.start,S.width,4),kt=bt(_t.start,S.width,4);Ut.start<=At+1&&mt===kt&&bt(Ut.start+Ut.count-1,S.width,4)===mt?_t.count=Math.max(_t.count,Ut.start+Ut.count-_t.start):(++Ct,J[Ct]=Ut)}J.length=Ct+1;let ht=i.getParameter(i.UNPACK_ROW_LENGTH),wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let at=0,_t=J.length;at<_t;at++){let Ut=J[at],At=Math.floor(Ut.start/4),mt=Math.ceil(Ut.count/4),kt=At%S.width,O=Math.floor(At/S.width),lt=mt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,kt,O,lt,ut,G,$,S.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function H(I,S,G){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let et=dt(I,S),J=S.source;e.bindTexture($,I.__webglTexture,i.TEXTURE0+G);let Ct=n.get(J);if(J.version!==Ct.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let ht=Yt.getPrimaries(Yt.workingColorSpace),wt=S.colorSpace===An?null:Yt.getPrimaries(S.colorSpace),Et=S.colorSpace===An||ht===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=v(S.image,!1,s.maxTextureSize);at=be(S,at);let _t=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type),At=b(S.internalFormat,_t,Ut,S.colorSpace,S.isVideoTexture);Z($,S);let mt,kt=S.mipmaps,O=S.isVideoTexture!==!0,lt=Ct.__version===void 0||et===!0,ut=J.dataReady,yt=A(S,at);if(S.isDepthTexture)At=y(S.format===ji,S.type),lt&&(O?e.texStorage2D(i.TEXTURE_2D,1,At,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,_t,Ut,null));else if(S.isDataTexture)if(kt.length>0){O&&lt&&e.texStorage2D(i.TEXTURE_2D,yt,At,kt[0].width,kt[0].height);for(let st=0,j=kt.length;st<j;st++)mt=kt[st],O?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,mt.width,mt.height,_t,Ut,mt.data):e.texImage2D(i.TEXTURE_2D,st,At,mt.width,mt.height,0,_t,Ut,mt.data);S.generateMipmaps=!1}else O?(lt&&e.texStorage2D(i.TEXTURE_2D,yt,At,at.width,at.height),ut&&tt(S,at,_t,Ut)):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,_t,Ut,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,At,kt[0].width,kt[0].height,at.depth);for(let st=0,j=kt.length;st<j;st++)if(mt=kt[st],S.format!==$e)if(_t!==null)if(O){if(ut)if(S.layerUpdates.size>0){let St=u1(mt.width,mt.height,S.format,S.type);for(let Bt of S.layerUpdates){let ee=mt.data.subarray(Bt*St/mt.data.BYTES_PER_ELEMENT,(Bt+1)*St/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Bt,mt.width,mt.height,1,_t,ee)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,at.depth,_t,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,At,mt.width,mt.height,at.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,at.depth,_t,Ut,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,At,mt.width,mt.height,at.depth,0,_t,Ut,mt.data)}else{O&&lt&&e.texStorage2D(i.TEXTURE_2D,yt,At,kt[0].width,kt[0].height);for(let st=0,j=kt.length;st<j;st++)mt=kt[st],S.format!==$e?_t!==null?O?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,mt.width,mt.height,_t,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,At,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,mt.width,mt.height,_t,Ut,mt.data):e.texImage2D(i.TEXTURE_2D,st,At,mt.width,mt.height,0,_t,Ut,mt.data)}else if(S.isDataArrayTexture)if(O){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,At,at.width,at.height,at.depth),ut)if(S.layerUpdates.size>0){let st=u1(at.width,at.height,S.format,S.type);for(let j of S.layerUpdates){let St=at.data.subarray(j*st/at.data.BYTES_PER_ELEMENT,(j+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,at.width,at.height,1,_t,Ut,St)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,Ut,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,at.width,at.height,at.depth,0,_t,Ut,at.data);else if(S.isData3DTexture)O?(lt&&e.texStorage3D(i.TEXTURE_3D,yt,At,at.width,at.height,at.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,Ut,at.data)):e.texImage3D(i.TEXTURE_3D,0,At,at.width,at.height,at.depth,0,_t,Ut,at.data);else if(S.isFramebufferTexture){if(lt)if(O)e.texStorage2D(i.TEXTURE_2D,yt,At,at.width,at.height);else{let st=at.width,j=at.height;for(let St=0;St<yt;St++)e.texImage2D(i.TEXTURE_2D,St,At,st,j,0,_t,Ut,null),st>>=1,j>>=1}}else if(kt.length>0){if(O&&lt){let st=pe(kt[0]);e.texStorage2D(i.TEXTURE_2D,yt,At,st.width,st.height)}for(let st=0,j=kt.length;st<j;st++)mt=kt[st],O?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,_t,Ut,mt):e.texImage2D(i.TEXTURE_2D,st,At,_t,Ut,mt);S.generateMipmaps=!1}else if(O){if(lt){let st=pe(at);e.texStorage2D(i.TEXTURE_2D,yt,At,st.width,st.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ut,at)}else e.texImage2D(i.TEXTURE_2D,0,At,_t,Ut,at);m(S)&&p($),Ct.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function X(I,S,G){if(S.image.length!==6)return;let $=dt(I,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let J=n.get(et);if(et.version!==J.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let Ct=Yt.getPrimaries(Yt.workingColorSpace),ht=S.colorSpace===An?null:Yt.getPrimaries(S.colorSpace),wt=S.colorSpace===An||Ct===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Et=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let j=0;j<6;j++)!Et&&!at?_t[j]=v(S.image[j],!0,s.maxCubemapSize):_t[j]=at?S.image[j].image:S.image[j],_t[j]=be(S,_t[j]);let Ut=_t[0],At=r.convert(S.format,S.colorSpace),mt=r.convert(S.type),kt=b(S.internalFormat,At,mt,S.colorSpace),O=S.isVideoTexture!==!0,lt=J.__version===void 0||$===!0,ut=et.dataReady,yt=A(S,Ut);Z(i.TEXTURE_CUBE_MAP,S);let st;if(Et){O&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,kt,Ut.width,Ut.height);for(let j=0;j<6;j++){st=_t[j].mipmaps;for(let St=0;St<st.length;St++){let Bt=st[St];S.format!==$e?At!==null?O?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,Bt.width,Bt.height,At,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,Bt.width,Bt.height,At,mt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,kt,Bt.width,Bt.height,0,At,mt,Bt.data)}}}else{if(st=S.mipmaps,O&&lt){st.length>0&&yt++;let j=pe(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,kt,j.width,j.height)}for(let j=0;j<6;j++)if(at){O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_t[j].width,_t[j].height,At,mt,_t[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,_t[j].width,_t[j].height,0,At,mt,_t[j].data);for(let St=0;St<st.length;St++){let ee=st[St].image[j].image;O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,ee.width,ee.height,At,mt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,kt,ee.width,ee.height,0,At,mt,ee.data)}}else{O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At,mt,_t[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,At,mt,_t[j]);for(let St=0;St<st.length;St++){let Bt=st[St];O?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,At,mt,Bt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,kt,At,mt,Bt.image[j])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ot(I,S,G,$,et,J){let Ct=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),wt=b(G.internalFormat,Ct,ht,G.colorSpace),Et=n.get(S),at=n.get(G);if(at.__renderTarget=S,!Et.__hasExternalTextures){let _t=Math.max(1,S.width>>J),Ut=Math.max(1,S.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,wt,_t,Ut,S.depth,0,Ct,ht,null):e.texImage2D(et,J,wt,_t,Ut,0,Ct,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,at.__webglTexture,0,re(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,at.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(I,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let $=S.depthTexture,et=$&&$.isDepthTexture?$.type:null,J=y(S.stencilBuffer,et),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=re(S);Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,J,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let $=S.textures;for(let et=0;et<$.length;et++){let J=$[et],Ct=r.convert(J.format,J.colorSpace),ht=r.convert(J.type),wt=b(J.internalFormat,Ct,ht,J.colorSpace),Et=re(S);G&&Tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,wt,S.width,S.height):Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let et=$.__webglTexture,J=re(S);if(S.depthTexture.format===Fi)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===ji)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Rt(I){let S=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=$}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?it(S.__webglFramebuffer[0],I):it(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),ft(S.__webglDepthbuffer[$],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else{let $=I.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ft(S.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,S,G){let $=n.get(I);S!==void 0&&ot($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Rt(I)}function D(I){let S=I.texture,G=n.get(I),$=n.get(S);I.addEventListener("dispose",L);let et=I.textures,J=I.isWebGLCubeRenderTarget===!0,Ct=et.length>1;if(Ct||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let wt=0;wt<S.mipmaps.length;wt++)G.__webglFramebuffer[ht][wt]=i.createFramebuffer()}else G.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)G.__webglFramebuffer[ht]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ht=0,wt=et.length;ht<wt;ht++){let Et=n.get(et[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Tt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let wt=et[ht];G.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);let Et=r.convert(wt.format,wt.colorSpace),at=r.convert(wt.type),_t=b(wt.internalFormat,Et,at,wt.colorSpace,I.isXRRenderTarget===!0),Ut=re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,_t,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Z(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)ot(G.__webglFramebuffer[ht][wt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,wt);else ot(G.__webglFramebuffer[ht],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ht=0,wt=et.length;ht<wt;ht++){let Et=et[ht],at=n.get(Et),_t=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,at.__webglTexture),Z(_t,Et),ot(G.__webglFramebuffer,I,Et,i.COLOR_ATTACHMENT0+ht,_t,0),m(Et)&&p(_t)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),Z(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)ot(G.__webglFramebuffer[wt],I,S,i.COLOR_ATTACHMENT0,ht,wt);else ot(G.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,ht,0);m(S)&&p(ht),e.unbindTexture()}I.depthBuffer&&Rt(I)}function Qt(I){let S=I.textures;for(let G=0,$=S.length;G<$;G++){let et=S[G];if(m(et)){let J=w(I),Ct=n.get(et).__webglTexture;e.bindTexture(J,Ct),p(J),e.unbindTexture()}}}let Ft=[],Lt=[];function vt(I){if(I.samples>0){if(Tt(I)===!1){let S=I.textures,G=I.width,$=I.height,et=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),ht=S.length>1;if(ht)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Et]);let at=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,et,i.NEAREST),l===!0&&(Ft.length=0,Lt.length=0,Ft.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ft.push(J),Lt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Et]);let at=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function re(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function be(I,S){let G=I.colorSpace,$=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ni&&G!==An&&(Yt.getTransfer(G)===Kt?($!==$e||et!==qe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Tt}function kp(i,t){function e(n,s=An){let r,o=Yt.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ka)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ja)return i.BYTE;if(n===$a)return i.SHORT;if(n===Ki)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===ja)return i.ALPHA;if(n===t1)return i.RGB;if(n===$e)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Js)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===e1)return i.RG;if(n===go)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===$s||n===Ks||n===Qs||n===js)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Go||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hp=`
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

}`,T1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:Vp,fragmentShader:Hp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w1=class extends Mn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new T1,p={},w=e.getContextAttributes(),b=null,y=null,A=[],E=[],L=new ct,C=null,x=new _e;x.viewport=new $t;let M=new _e;M.viewport=new $t;let _=[x,M],R=new to,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let X=A[H];return X===void 0&&(X=new ki,A[H]=X),X.getTargetRaySpace()},this.getControllerGrip=function(H){let X=A[H];return X===void 0&&(X=new ki,A[H]=X),X.getGripSpace()},this.getHand=function(H){let X=A[H];return X===void 0&&(X=new ki,A[H]=X),X.getHandSpace()};function F(H){let X=E.indexOf(H.inputSource);if(X===-1)return;let ot=A[X];ot!==void 0&&(ot.update(H.inputSource,H.frame,c||o),ot.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let H=0;H<A.length;H++){let X=E[H];X!==null&&(E[H]=null,A[H].disconnect(X))}P=null,U=null,m.reset();for(let H in p)delete p[H];t.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ft=null,it=null;w.depth&&(it=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=w.stencil?ji:Fi,ft=w.stencil?Qi:Wn);let Rt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ge(f.textureWidth,f.textureHeight,{format:$e,type:qe,depthTexture:new Cs(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ge(d.framebufferWidth,d.framebufferHeight,{format:$e,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(H){for(let X=0;X<H.removed.length;X++){let ot=H.removed[X],ft=E.indexOf(ot);ft>=0&&(E[ft]=null,A[ft].disconnect(ot))}for(let X=0;X<H.added.length;X++){let ot=H.added[X],ft=E.indexOf(ot);if(ft===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=E.length){E.push(ot),ft=Rt;break}else if(E[Rt]===null){E[Rt]=ot,ft=Rt;break}if(ft===-1)break}let it=A[ft];it&&it.connect(ot)}}let k=new N,Q=new N;function K(H,X,ot){k.setFromMatrixPosition(X.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);let ft=k.distanceTo(Q),it=X.projectionMatrix.elements,Rt=ot.projectionMatrix.elements,fe=it[14]/(it[10]-1),D=it[14]/(it[10]+1),Qt=(it[9]+1)/it[5],Ft=(it[9]-1)/it[5],Lt=(it[8]-1)/it[0],vt=(Rt[8]+1)/Rt[0],re=fe*Lt,Tt=fe*vt,Ht=ft/(-Lt+vt),be=Ht*-Lt;if(X.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(be),H.translateZ(Ht),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),it[10]===-1)H.projectionMatrix.copy(X.projectionMatrix),H.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let pe=fe+Ht,I=D+Ht,S=re-be,G=Tt+(ft-be),$=Qt*D/I*pe,et=Ft*D/I*pe;H.projectionMatrix.makePerspective(S,G,$,et,pe,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function nt(H,X){X===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(X.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let X=H.near,ot=H.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),R.near=M.near=x.near=X,R.far=M.far=x.far=ot,(P!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,U=R.far),R.layers.mask=H.layers.mask|6,x.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let ft=H.parent,it=R.cameras;nt(R,ft);for(let Rt=0;Rt<it.length;Rt++)nt(it[Rt],ft);it.length===2?K(R,x,M):R.projectionMatrix.copy(x.projectionMatrix),Z(H,R,ft)};function Z(H,X,ot){ot===null?H.matrix.copy(X.matrixWorld):(H.matrix.copy(ot.matrixWorld),H.matrix.invert(),H.matrix.multiply(X.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(X.projectionMatrix),H.projectionMatrixInverse.copy(X.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Oi*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(H){return p[H]};let dt=null;function bt(H,X){if(h=X.getViewerPose(c||o),g=X,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ft=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let D=0;D<ot.length;D++){let Qt=ot[D],Ft=null;if(d!==null)Ft=d.getViewport(Qt);else{let vt=u.getViewSubImage(f,Qt);Ft=vt.viewport,D===0&&(t.setRenderTargetTextures(y,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(y))}let Lt=_[D];Lt===void 0&&(Lt=new _e,Lt.layers.enable(D),Lt.viewport=new $t,_[D]=Lt),Lt.matrix.fromArray(Qt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Qt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),D===0&&(R.matrix.copy(Lt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(Lt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let D=u.getDepthInformation(ot[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ot.length;D++){let Qt=ot[D].camera;if(Qt){let Ft=p[Qt];Ft||(Ft=new Rs,p[Qt]=Ft);let Lt=u.getCameraImage(Qt);Ft.sourceTexture=Lt}}}}for(let ot=0;ot<A.length;ot++){let ft=E[ot],it=A[ot];ft!==null&&it!==void 0&&it.update(ft,X,c||o)}dt&&dt(H,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let tt=new Cc;tt.setAnimationLoop(bt),this.setAnimationLoop=function(H){dt=H},this.dispose=function(){}}},pi=new nn,Gp=new oe;function Wp(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,a1(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,pi.copy(y),pi.x*=-1,pi.y*=-1,pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(pi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xp(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let y=b.program;n.uniformBlockBinding(w,y)}function c(w,b){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(w,A);let E=t.render.frame;r[w.id]!==E&&(f(w),r[w.id]=E)}function h(w){let b=u();w.__bindingPointIndex=b;let y=i.createBuffer(),A=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],y=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,L=y.length;E<L;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,M=C.length;x<M;x++){let _=C[x];if(d(_,E,x,A)===!0){let R=_.__offset,P=Array.isArray(_.value)?_.value:[_.value],U=0;for(let F=0;F<P.length;F++){let B=P[F],W=v(B);typeof B=="number"||typeof B=="boolean"?(_.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+U,_.__data)):B.isMatrix3?(_.__data[0]=B.elements[0],_.__data[1]=B.elements[1],_.__data[2]=B.elements[2],_.__data[3]=0,_.__data[4]=B.elements[3],_.__data[5]=B.elements[4],_.__data[6]=B.elements[5],_.__data[7]=0,_.__data[8]=B.elements[6],_.__data[9]=B.elements[7],_.__data[10]=B.elements[8],_.__data[11]=0):(B.toArray(_.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,y,A){let E=w.value,L=b+"_"+y;if(A[L]===void 0)return typeof E=="number"||typeof E=="boolean"?A[L]=E:A[L]=E.clone(),!0;{let C=A[L];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[L]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(w){let b=w.uniforms,y=0,A=16;for(let L=0,C=b.length;L<C;L++){let x=Array.isArray(b[L])?b[L]:[b[L]];for(let M=0,_=x.length;M<_;M++){let R=x[M],P=Array.isArray(R.value)?R.value:[R.value];for(let U=0,F=P.length;U<F;U++){let B=P[U],W=v(B),k=y%A,Q=k%W.boundary,K=k+Q;y+=Q,K!==0&&A-K<W.storage&&(y+=A-K),R.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=W.storage}}}let E=y%A;return E>0&&(y+=A-E),w.__size=y,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var $o=class{constructor(t={}){let{canvas:e=$l(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=ke;let E=0,L=0,C=null,x=-1,M=null,_=new $t,R=new $t,P=null,U=new Ot(0),F=0,B=e.width,W=e.height,k=1,Q=null,K=null,nt=new $t(0,0,B,W),Z=new $t(0,0,B,W),dt=!1,bt=new Vi,tt=!1,H=!1,X=new oe,ot=new N,ft=new $t,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function fe(){return C===null?k:1}let D=n;function Qt(T,z){return e.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){let z="webgl2";if(D=Qt(z,T),D===null)throw Qt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ft,Lt,vt,re,Tt,Ht,be,pe,I,S,G,$,et,J,Ct,ht,wt,Et,at,_t,Ut,At,mt,kt;function O(){Ft=new c0(D),Ft.init(),At=new kp(D,Ft),Lt=new n0(D,Ft,t,At),vt=new Bp(D,Ft),Lt.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),re=new d0(D),Tt=new wp,Ht=new zp(D,Ft,vt,Tt,Lt,At,re),be=new s0(y),pe=new l0(y),I=new _u(D),mt=new t0(D,I),S=new h0(D,I,re,mt),G=new p0(D,S,I,re),at=new f0(D,Lt,Ht),ht=new i0(Tt),$=new Tp(y,be,pe,Ft,Lt,mt,ht),et=new Wp(y,Tt),J=new Ap,Ct=new Dp(Ft),Et=new jf(y,be,pe,vt,G,d,l),wt=new Fp(y,G,Lt),kt=new Xp(D,re,Lt,vt),_t=new e0(D,Ft,re),Ut=new u0(D,Ft,re),re.programs=$.programs,y.capabilities=Lt,y.extensions=Ft,y.properties=Tt,y.renderLists=J,y.shadowMap=wt,y.state=vt,y.info=re}O();let lt=new w1(y,D);this.xr=lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(B,W,!1))},this.getSize=function(T){return T.set(B,W)},this.setSize=function(T,z,q=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,W=z,e.width=Math.floor(T*k),e.height=Math.floor(z*k),q===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(B*k,W*k).floor()},this.setDrawingBufferSize=function(T,z,q){B=T,W=z,k=q,e.width=Math.floor(T*q),e.height=Math.floor(z*q),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,z,q,Y){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,z,q,Y),vt.viewport(_.copy(nt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(Z)},this.setScissor=function(T,z,q,Y){T.isVector4?Z.set(T.x,T.y,T.z,T.w):Z.set(T,z,q,Y),vt.scissor(R.copy(Z).multiplyScalar(k).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){vt.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,q=!0){let Y=0;if(T){let V=!1;if(C!==null){let rt=C.texture.format;V=rt===_o||rt===go||rt===mo}if(V){let rt=C.texture.type,gt=rt===qe||rt===Wn||rt===Ki||rt===Qi||rt===fo||rt===po,Mt=Et.getClearColor(),xt=Et.getClearAlpha(),Dt=Mt.r,Nt=Mt.g,It=Mt.b;gt?(g[0]=Dt,g[1]=Nt,g[2]=It,g[3]=xt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Dt,v[1]=Nt,v[2]=It,v[3]=xt,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}z&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Et.dispose(),J.dispose(),Ct.dispose(),Tt.dispose(),be.dispose(),pe.dispose(),G.dispose(),mt.dispose(),kt.dispose(),$.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",rn),lt.removeEventListener("sessionend",R1),Yn.stop()};function ut(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=re.autoReset,z=wt.enabled,q=wt.autoUpdate,Y=wt.needsUpdate,V=wt.type;O(),re.autoReset=T,wt.enabled=z,wt.autoUpdate=q,wt.needsUpdate=Y,wt.type=V}function st(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let z=T.target;z.removeEventListener("dispose",j),St(z)}function St(T){Bt(T),Tt.remove(T)}function Bt(T){let z=Tt.get(T).programs;z!==void 0&&(z.forEach(function(q){$.releaseProgram(q)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,q,Y,V,rt){z===null&&(z=it);let gt=V.isMesh&&V.matrixWorld.determinant()<0,Mt=qc(T,z,q,Y,V);vt.setMaterial(Y,gt);let xt=q.index,Dt=1;if(Y.wireframe===!0){if(xt=S.getWireframeAttribute(q),xt===void 0)return;Dt=2}let Nt=q.drawRange,It=q.attributes.position,qt=Nt.start*Dt,jt=(Nt.start+Nt.count)*Dt;rt!==null&&(qt=Math.max(qt,rt.start*Dt),jt=Math.min(jt,(rt.start+rt.count)*Dt)),xt!==null?(qt=Math.max(qt,0),jt=Math.min(jt,xt.count)):It!=null&&(qt=Math.max(qt,0),jt=Math.min(jt,It.count));let de=jt-qt;if(de<0||de===1/0)return;mt.setup(V,Y,Mt,q,xt);let ne,te=_t;if(xt!==null&&(ne=I.get(xt),te=Ut,te.setIndex(ne)),V.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*fe()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(V.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),vt.setLineWidth(Pt*fe()),V.isLineSegments?te.setMode(D.LINES):V.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else V.isPoints?te.setMode(D.POINTS):V.isSprite&&te.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Bi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Pt=V._multiDrawStarts,le=V._multiDrawCounts,Zt=V._multiDrawCount,Fe=xt?I.get(xt).bytesPerElement:1,yi=Tt.get(Y).currentProgram.getUniforms();for(let Oe=0;Oe<Zt;Oe++)yi.setValue(D,"_gl_DrawID",Oe),te.render(Pt[Oe]/Fe,le[Oe])}else if(V.isInstancedMesh)te.renderInstances(qt,de,V.count);else if(q.isInstancedBufferGeometry){let Pt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,le=Math.min(q.instanceCount,Pt);te.renderInstances(qt,de,le)}else te.render(qt,de)};function ee(T,z,q){T.transparent===!0&&T.side===ve&&T.forceSinglePass===!1?(T.side=xe,T.needsUpdate=!0,sr(T,z,q),T.side=yn,T.needsUpdate=!0,sr(T,z,q),T.side=ve):sr(T,z,q)}this.compile=function(T,z,q=null){q===null&&(q=T),p=Ct.get(q),p.init(z),b.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let rt=V.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){let Mt=rt[gt];ee(Mt,q,V),Y.add(Mt)}else ee(rt,q,V),Y.add(rt)}),p=b.pop(),Y},this.compileAsync=function(T,z,q=null){let Y=this.compile(T,z,q);return new Promise(V=>{function rt(){if(Y.forEach(function(gt){Tt.get(gt).currentProgram.isReady()&&Y.delete(gt)}),Y.size===0){V(T);return}setTimeout(rt,10)}Ft.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Jt=null;function fn(T){Jt&&Jt(T)}function rn(){Yn.stop()}function R1(){Yn.start()}let Yn=new Cc;Yn.setAnimationLoop(fn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){Jt=T,lt.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},lt.addEventListener("sessionstart",rn),lt.addEventListener("sessionend",R1),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,z,C),p=Ct.get(T,b.length),p.init(z),b.push(p),X.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),bt.setFromProjectionMatrix(X,en,z.reversedDepth),H=this.localClippingEnabled,tt=ht.init(this.clippingPlanes,H),m=J.get(T,w.length),m.init(),w.push(m),lt.enabled===!0&&lt.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&na(rt,z,-1/0,y.sortObjects)}na(T,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,K),Rt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Rt&&Et.addToRenderList(m,T),this.info.render.frame++,tt===!0&&ht.beginShadows();let q=p.state.shadowsArray;wt.render(q,T,z),tt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,V=m.transmissive;if(p.setupLights(),z.isArrayCamera){let rt=z.cameras;if(V.length>0)for(let gt=0,Mt=rt.length;gt<Mt;gt++){let xt=rt[gt];P1(Y,V,T,xt)}Rt&&Et.render(T);for(let gt=0,Mt=rt.length;gt<Mt;gt++){let xt=rt[gt];I1(m,T,xt,xt.viewport)}}else V.length>0&&P1(Y,V,T,z),Rt&&Et.render(T),I1(m,T,z);C!==null&&L===0&&(Ht.updateMultisampleRenderTarget(C),Ht.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(y,T,z),mt.resetDefaultState(),x=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],tt===!0&&ht.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function na(T,z,q,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||bt.intersectsSprite(T)){Y&&ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(X);let gt=G.update(T),Mt=T.material;Mt.visible&&m.push(T,gt,Mt,q,ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||bt.intersectsObject(T))){let gt=G.update(T),Mt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ft.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),ft.copy(gt.boundingSphere.center)),ft.applyMatrix4(T.matrixWorld).applyMatrix4(X)),Array.isArray(Mt)){let xt=gt.groups;for(let Dt=0,Nt=xt.length;Dt<Nt;Dt++){let It=xt[Dt],qt=Mt[It.materialIndex];qt&&qt.visible&&m.push(T,gt,qt,q,ft.z,It)}}else Mt.visible&&m.push(T,gt,Mt,q,ft.z,null)}}let rt=T.children;for(let gt=0,Mt=rt.length;gt<Mt;gt++)na(rt[gt],z,q,Y)}function I1(T,z,q,Y){let V=T.opaque,rt=T.transmissive,gt=T.transparent;p.setupLightsView(q),tt===!0&&ht.setGlobalState(y.clippingPlanes,q),Y&&vt.viewport(_.copy(Y)),V.length>0&&ir(V,z,q),rt.length>0&&ir(rt,z,q),gt.length>0&&ir(gt,z,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function P1(T,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ge(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Xn:qe,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let rt=p.state.transmissionRenderTarget[Y.id],gt=Y.viewport||_;rt.setSize(gt.z*y.transmissionResolutionScale,gt.w*y.transmissionResolutionScale);let Mt=y.getRenderTarget(),xt=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(U),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Rt&&Et.render(q);let Nt=y.toneMapping;y.toneMapping=En;let It=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),tt===!0&&ht.setGlobalState(y.clippingPlanes,Y),ir(T,q,Y),Ht.updateMultisampleRenderTarget(rt),Ht.updateRenderTargetMipmap(rt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let jt=0,de=z.length;jt<de;jt++){let ne=z[jt],te=ne.object,Pt=ne.geometry,le=ne.material,Zt=ne.group;if(le.side===ve&&te.layers.test(Y.layers)){let Fe=le.side;le.side=xe,le.needsUpdate=!0,L1(te,q,Y,Pt,le,Zt),le.side=Fe,le.needsUpdate=!0,qt=!0}}qt===!0&&(Ht.updateMultisampleRenderTarget(rt),Ht.updateRenderTargetMipmap(rt))}y.setRenderTarget(Mt,xt,Dt),y.setClearColor(U,F),It!==void 0&&(Y.viewport=It),y.toneMapping=Nt}function ir(T,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let V=0,rt=T.length;V<rt;V++){let gt=T[V],Mt=gt.object,xt=gt.geometry,Dt=gt.group,Nt=gt.material;Nt.allowOverride===!0&&Y!==null&&(Nt=Y),Mt.layers.test(q.layers)&&L1(Mt,z,q,xt,Nt,Dt)}}function L1(T,z,q,Y,V,rt){T.onBeforeRender(y,z,q,Y,V,rt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(y,z,q,Y,T,rt),V.transparent===!0&&V.side===ve&&V.forceSinglePass===!1?(V.side=xe,V.needsUpdate=!0,y.renderBufferDirect(q,z,Y,V,T,rt),V.side=yn,V.needsUpdate=!0,y.renderBufferDirect(q,z,Y,V,T,rt),V.side=ve):y.renderBufferDirect(q,z,Y,V,T,rt),T.onAfterRender(y,z,q,Y,V,rt)}function sr(T,z,q){z.isScene!==!0&&(z=it);let Y=Tt.get(T),V=p.state.lights,rt=p.state.shadowsArray,gt=V.state.version,Mt=$.getParameters(T,V.state,rt,z,q),xt=$.getProgramCacheKey(Mt),Dt=Y.programs;Y.environment=T.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(T.isMeshStandardMaterial?pe:be).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",j),Dt=new Map,Y.programs=Dt);let Nt=Dt.get(xt);if(Nt!==void 0){if(Y.currentProgram===Nt&&Y.lightsStateVersion===gt)return U1(T,Mt),Nt}else Mt.uniforms=$.getUniforms(T),T.onBeforeCompile(Mt,y),Nt=$.acquireProgram(Mt,xt),Dt.set(xt,Nt),Y.uniforms=Mt.uniforms;let It=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=ht.uniform),U1(T,Mt),Y.needsLights=Zc(T),Y.lightsStateVersion=gt,Y.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.lightProbe.value=V.state.probe,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.directionalShadowMap.value=V.state.directionalShadowMap,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotShadowMap.value=V.state.spotShadowMap,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMap.value=V.state.pointShadowMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Nt,Y.uniformsList=null,Nt}function D1(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=ns.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function U1(T,z){let q=Tt.get(T);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function qc(T,z,q,Y,V){z.isScene!==!0&&(z=it),Ht.resetTextureUnits();let rt=z.fog,gt=Y.isMeshStandardMaterial?z.environment:null,Mt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ni,xt=(Y.isMeshStandardMaterial?pe:be).get(Y.envMap||gt),Dt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Nt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,qt=!!q.morphAttributes.normal,jt=!!q.morphAttributes.color,de=En;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=y.toneMapping);let ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,te=ne!==void 0?ne.length:0,Pt=Tt.get(Y),le=p.state.lights;if(tt===!0&&(H===!0||T!==M)){let Ie=T===M&&Y.id===x;ht.setState(Y,T,Ie)}let Zt=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==le.state.version||Pt.outputColorSpace!==Mt||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==xt||Y.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ht.numPlanes||Pt.numIntersection!==ht.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Nt||Pt.morphTargets!==It||Pt.morphNormals!==qt||Pt.morphColors!==jt||Pt.toneMapping!==de||Pt.morphTargetsCount!==te)&&(Zt=!0):(Zt=!0,Pt.__version=Y.version);let Fe=Pt.currentProgram;Zt===!0&&(Fe=sr(Y,z,V));let yi=!1,Oe=!1,rs=!1,ce=Fe.getUniforms(),Ye=Pt.uniforms;if(vt.useProgram(Fe.program)&&(yi=!0,Oe=!0,rs=!0),Y.id!==x&&(x=Y.id,Oe=!0),yi||M!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(D,"projectionMatrix",T.projectionMatrix),ce.setValue(D,"viewMatrix",T.matrixWorldInverse);let De=ce.map.cameraPosition;De!==void 0&&De.setValue(D,ot.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&ce.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Oe=!0,rs=!0)}if(V.isSkinnedMesh){ce.setOptional(D,V,"bindMatrix"),ce.setOptional(D,V,"bindMatrixInverse");let Ie=V.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ce.setValue(D,"boneTexture",Ie.boneTexture,Ht))}V.isBatchedMesh&&(ce.setOptional(D,V,"batchingTexture"),ce.setValue(D,"batchingTexture",V._matricesTexture,Ht),ce.setOptional(D,V,"batchingIdTexture"),ce.setValue(D,"batchingIdTexture",V._indirectTexture,Ht),ce.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&ce.setValue(D,"batchingColorTexture",V._colorsTexture,Ht));let Ze=q.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&at.update(V,q,Fe),(Oe||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ce.setValue(D,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ye.envMap.value=xt,Ye.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Ye.envMapIntensity.value=z.environmentIntensity),Oe&&(ce.setValue(D,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&Yc(Ye,rs),rt&&Y.fog===!0&&et.refreshFogUniforms(Ye,rt),et.refreshMaterialUniforms(Ye,Y,k,W,p.state.transmissionRenderTarget[T.id]),ns.upload(D,D1(Pt),Ye,Ht)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ns.upload(D,D1(Pt),Ye,Ht),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(D,"center",V.center),ce.setValue(D,"modelViewMatrix",V.modelViewMatrix),ce.setValue(D,"normalMatrix",V.normalMatrix),ce.setValue(D,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Ie=Y.uniformsGroups;for(let De=0,ia=Ie.length;De<ia;De++){let Zn=Ie[De];kt.update(Zn,Fe),kt.bind(Zn,Fe)}}return Fe}function Yc(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Zc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,z,q){let Y=Tt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Tt.get(T.texture).__webglTexture=z,Tt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let q=Tt.get(T);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};let Jc=D.createFramebuffer();this.setRenderTarget=function(T,z=0,q=0){C=T,E=z,L=q;let Y=!0,V=null,rt=!1,gt=!1;if(T){let xt=Tt.get(T);if(xt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(xt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(xt.__hasExternalTextures)Ht.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let It=T.depthTexture;if(xt.__boundDepthTexture!==It){if(It!==null&&Tt.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(gt=!0);let Nt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[z])?V=Nt[z][q]:V=Nt[z],rt=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?V=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?V=Nt[q]:V=Nt,_.copy(T.viewport),R.copy(T.scissor),P=T.scissorTest}else _.copy(nt).multiplyScalar(k).floor(),R.copy(Z).multiplyScalar(k).floor(),P=dt;if(q!==0&&(V=Jc),vt.bindFramebuffer(D.FRAMEBUFFER,V)&&Y&&vt.drawBuffers(T,V),vt.viewport(_),vt.scissor(R),vt.setScissorTest(P),rt){let xt=Tt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,xt.__webglTexture,q)}else if(gt){let xt=z;for(let Dt=0;Dt<T.textures.length;Dt++){let Nt=Tt.get(T.textures[Dt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Dt,Nt.__webglTexture,q,xt)}}else if(T!==null&&q!==0){let xt=Tt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(T,z,q,Y,V,rt,gt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt){vt.bindFramebuffer(D.FRAMEBUFFER,xt);try{let Dt=T.textures[Mt],Nt=Dt.format,It=Dt.type;if(!Lt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&q>=0&&q<=T.height-V&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt),D.readPixels(z,q,Y,V,At.convert(Nt),At.convert(It),rt))}finally{let Dt=C!==null?Tt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,z,q,Y,V,rt,gt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt)if(z>=0&&z<=T.width-Y&&q>=0&&q<=T.height-V){vt.bindFramebuffer(D.FRAMEBUFFER,xt);let Dt=T.textures[Mt],Nt=Dt.format,It=Dt.type;if(!Lt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qt),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt),D.readPixels(z,q,Y,V,At.convert(Nt),At.convert(It),0);let jt=C!==null?Tt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,jt);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kl(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(qt),D.deleteSync(de),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(T.image.width*Y),rt=Math.floor(T.image.height*Y),gt=z!==null?z.x:0,Mt=z!==null?z.y:0;Ht.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,gt,Mt,V,rt),vt.unbindTexture()};let $c=D.createFramebuffer(),Kc=D.createFramebuffer();this.copyTextureToTexture=function(T,z,q=null,Y=null,V=0,rt=null){rt===null&&(V!==0?(Bi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=V,V=0):rt=0);let gt,Mt,xt,Dt,Nt,It,qt,jt,de,ne=T.isCompressedTexture?T.mipmaps[rt]:T.image;if(q!==null)gt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Nt=q.min.y,It=q.isBox3?q.min.z:0;else{let Ze=Math.pow(2,-V);gt=Math.floor(ne.width*Ze),Mt=Math.floor(ne.height*Ze),T.isDataArrayTexture?xt=ne.depth:T.isData3DTexture?xt=Math.floor(ne.depth*Ze):xt=1,Dt=0,Nt=0,It=0}Y!==null?(qt=Y.x,jt=Y.y,de=Y.z):(qt=0,jt=0,de=0);let te=At.convert(z.format),Pt=At.convert(z.type),le;z.isData3DTexture?(Ht.setTexture3D(z,0),le=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ht.setTexture2DArray(z,0),le=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(z,0),le=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let Zt=D.getParameter(D.UNPACK_ROW_LENGTH),Fe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),yi=D.getParameter(D.UNPACK_SKIP_PIXELS),Oe=D.getParameter(D.UNPACK_SKIP_ROWS),rs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Dt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,It);let ce=T.isDataArrayTexture||T.isData3DTexture,Ye=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Ze=Tt.get(T),Ie=Tt.get(z),De=Tt.get(Ze.__renderTarget),ia=Tt.get(Ie.__renderTarget);vt.bindFramebuffer(D.READ_FRAMEBUFFER,De.__webglFramebuffer),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let Zn=0;Zn<xt;Zn++)ce&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,V,It+Zn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(z).__webglTexture,rt,de+Zn)),D.blitFramebuffer(Dt,Nt,gt,Mt,qt,jt,gt,Mt,D.DEPTH_BUFFER_BIT,D.NEAREST);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Tt.has(T)){let Ze=Tt.get(T),Ie=Tt.get(z);vt.bindFramebuffer(D.READ_FRAMEBUFFER,$c),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Kc);for(let De=0;De<xt;De++)ce?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.__webglTexture,V,It+De):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ze.__webglTexture,V),Ye?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.__webglTexture,rt,de+De):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,rt),V!==0?D.blitFramebuffer(Dt,Nt,gt,Mt,qt,jt,gt,Mt,D.COLOR_BUFFER_BIT,D.NEAREST):Ye?D.copyTexSubImage3D(le,rt,qt,jt,de+De,Dt,Nt,gt,Mt):D.copyTexSubImage2D(le,rt,qt,jt,Dt,Nt,gt,Mt);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ye?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(le,rt,qt,jt,de,gt,Mt,xt,te,Pt,ne.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(le,rt,qt,jt,de,gt,Mt,xt,te,ne.data):D.texSubImage3D(le,rt,qt,jt,de,gt,Mt,xt,te,Pt,ne):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,rt,qt,jt,gt,Mt,te,Pt,ne.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,rt,qt,jt,ne.width,ne.height,te,ne.data):D.texSubImage2D(D.TEXTURE_2D,rt,qt,jt,gt,Mt,te,Pt,ne);D.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,rs),rt===0&&z.generateMipmaps&&D.generateMipmap(le),vt.unbindTexture()},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){E=0,L=0,C=null,vt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};function Dc(i,t,e){let n=Uint8Array.from({length:65536},()=>e()*256),s=new As(n,256,256,Js);s.wrapS=s.wrapT=Ni,s.magFilter=s.minFilter=He,s.needsUpdate=!0,t.noiseMap={value:s};let r=`
    varying vec3 p;
    uniform float time, night, progress;
    uniform sampler2D noiseMap;
    float n(vec2 a){return texture2D(noiseMap,a/256.).r;}
    float fbm(vec2 a){
      float f=0.,w=.55;
      for(int i=0;i<6;i++){
        f+=w*n(a);a=mat2(1.74,1.04,-1.04,1.74)*a;w*=.5;
      } return f;
    }
    vec3 sun(){return normalize(vec3(-.291,.098-.25*smoothstep(.0,.42,progress),-1.));}
    vec3 moon(){return normalize(vec3(.39,.04+.29*night,-1.));}
  `,o=new ae(new Tn(310,36,20),new ue({uniforms:t,side:xe,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:r+`
    float stars(vec2 a){
      vec2 cell=floor(a);float s=n(cell+.5);
      float d=length(fract(a)-.2-.6*vec2(n(cell+8.5),n(cell-8.5)));
      float r=.023+.052*n(cell-3.5);
      return step(.945,s)*(.4+.6*pow(abs(sin(time*.63+s*361.)),2.))*(1.-smoothstep(.0,r+fwidth(a.x)*.6,d));
    }
    void main(){
      vec3 d=normalize(p);
      float y=max(d.y,0.),b=length(d-sun()),m=length(d-moon());
      vec2 a=vec2(atan(d.x,-d.z),asin(d.y));
      vec3 dusk=mix(vec3(1.,.48,.21),vec3(.63,.20,.32),smoothstep(0.,.23,y));
      dusk=mix(dusk,vec3(.065,.064,.225),smoothstep(.085,.53,y));
      dusk+=vec3(1.,.39,.09)*(.07/(.07+b*b*7.));
      vec3 dark=mix(vec3(.047,.051,.18),vec3(.001,.003,.024),smoothstep(0.,.48,y));
      float band=exp(-abs(a.y-.46-.34*a.x)*6.);
      float gas=fbm(a*5.7+time*.003);
      dark+=band*pow(gas,3.)*mix(vec3(.08,.68,.86),vec3(.62,.15,.9),gas);
      dark+=(stars(a*92.)+stars(a*193.)*.45+stars(a*41.)*2.)*(.36+band)*smoothstep(.03,.31,y);
      dark+=vec3(.38,.58,1.)*(.006/(.004+m*m*4.)+2.1*(1.-smoothstep(.023,.024,m)));
      vec3 c=mix(dusk,dark,night);
      float twilight=4.*night*(1.-night);
      c=mix(c,mix(vec3(.33,.5,.72),vec3(.023,.21,.51),smoothstep(.01,.37,y)),twilight*.94);
      vec2 st=d.xz/(y+.065)*vec2(1.75,3.9)+vec2(time*.034,0.);
      float cloud=fbm(st);
      float veil=smoothstep(.43,.75,cloud)*smoothstep(.0,.09,y);
      vec3 cloudColor=mix(mix(vec3(1.,.49,.29),vec3(.19,.073,.22),smoothstep(.49,.72,cloud)+.23*y),vec3(.025,.031,.12)*(.4+.6*gas),night);
      c=mix(c,cloudColor,veil*(.75-.56*night-.18*twilight));
      c+=vec3(1.,.57,.18)*(1.-night)*(.06/(.008+b*2.)+5.*(1.-smoothstep(.034,.035,b)))*(1.-.7*veil);
      c*=mix(.56,1.,smoothstep(-.5,.18,d.x)+night*(1.-smoothstep(-.5,.18,d.x)));
      gl_FragColor=vec4(max(c,0.),1.);
    }`}));o.renderOrder=-100,i.add(o);let a=new Ge(1,1,{type:t.type.value});t.reflection={value:a.texture};let l=new _e,c=new ae(new Vn(1100,1100),new ue({uniforms:t,vertexShader:"varying vec3 p; void main(){p=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:r+`
    uniform vec2 resolution;
    uniform sampler2D reflection;
    uniform vec3 beast;
    uniform float roam;
    float wave(vec2 q){
      float t=time*.73;
      q.y+=.32*sin(q.x*1.5+t)+.14*sin(q.x*3.-t);
      return .46*n(q*vec2(1.,3.)+t)+.26*n(q*vec2(2.2,6.)-t)+.17*n(q*vec2(5.,14.)+t*1.3)+.11*n(q*vec2(12.,31.)-t);
    }
    void main(){
      vec2 uv=gl_FragCoord.xy/resolution;
      vec3 v=normalize(cameraPosition-p);
      float d=length(p-cameraPosition),l=length(p.xz-beast.xz);
      float wake=(1.-roam)*exp(-abs(l-abs(progress-.53)*86.)*.46)*smoothstep(.39,.54,progress)*(1.-smoothstep(.59,.8,progress));
      vec2 q=p.xz;
      float h=wave(q);
      vec2 slope=vec2(wave(q+vec2(.045,0.))-h,wave(q+vec2(0.,.045))-h);
      slope+=wake*.22*sin(l*3.1-time*3.)*normalize(q-beast.xz);
      vec3 normal=normalize(vec3(-slope.x*1.28,1.,-slope.y*.69));
      vec2 offset=slope*vec2(.082,.27)*min(1.,9./d);
      vec3 ref=texture2D(reflection,clamp(vec2(uv.x,1.-uv.y)+offset,.001,.999)).rgb;
      float gloss=pow(1.-clamp(dot(normal,v),0.,1.),3.);
      vec3 base=mix(vec3(.019,.055,.13),vec3(.002,.012,.045),night);
      vec3 col=mix(base,ref,.11+.66*gloss);
      vec3 r=reflect(-v,normal);
      float spec=pow(max(0.,dot(r,sun())),850.);
      col+=vec3(2.,.85,.24)*spec*(1.-night);
      col+=vec3(.22,.49,.85)*pow(max(0.,dot(r,moon())),530.)*night;
      float foam=smoothstep(.55,.81,h);
      col+=vec3(.02,.79,1.1)*night*(wake*(foam+.19)+exp(-.035*l*l)*exp(-abs(beast.y)*.44)*(.36+foam)+foam*.13);
      gl_FragColor=vec4(col,1.);
    }`}));return c.rotation.x=-Math.PI/2,i.add(c),{water:c,mirror:a,reflect(h,u){o.position.copy(u.position),l.copy(u),l.position.y*=-1,l.quaternion.x*=-1,l.quaternion.z*=-1,o.position.y=l.position.y,c.visible=!1,h.setRenderTarget(a),h.render(i,l),c.visible=!0,o.position.copy(u.position)}}}function Uc(i){let t=new Ge(1,1,{type:i.type.value,generateMipmaps:!0,minFilter:hn}),e=new si,n=new li(-1,1,1,-1,0,1);return i.photo={value:t.texture},e.add(new ae(new Vn(2,2),new ue({uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D photo;
      uniform float glow;
      // Bound stray HDR samples before they can light an entire bloom tile.
      vec3 radiance(float level){
        vec3 s=textureLod(photo,v,level).rgb;
        if(any(isnan(s))||any(isinf(s)))return vec3(0.);
        return clamp(s,0.,8.);
      }
      void main(){
        vec3 c=radiance(0.);
        vec3 halo=vec3(0.);
        for(int i=2;i<=6;i++){
          vec3 layer=radiance(float(i));
          halo+=max(layer-.16,0.)*.089;
        }
        c+=halo*glow;
        c*=1.1-.38*dot(v-.5,v-.5);
        c=1.-exp(-1.28*c);
        c=pow(c,vec3(.49));
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        gl_FragColor=vec4(c+(grain-.5)*.022,1.);
      }`}))),{frame:t,draw(s){s.setRenderTarget(null),s.render(e,n)}}}var er=new N;function Ke(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;er.copy(t),er[n]=0,er.normalize();let c=.5*o/(o+a),h=1-er.angleTo(i)/l;return Math.sign(er[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Qo=class i extends ln{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new N,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[w+0]=Ke(v,c,"z","y",r,n),d[w+1]=1-Ke(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[w+0]=1-Ke(v,c,"z","y",r,n),d[w+1]=1-Ke(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[w+0]=1-Ke(v,c,"x","z",r,t),d[w+1]=Ke(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[w+0]=1-Ke(v,c,"x","z",r,t),d[w+1]=1-Ke(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[w+0]=1-Ke(v,c,"x","y",r,t),d[w+1]=1-Ke(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[w+0]=Ke(v,c,"x","y",r,t),d[w+1]=1-Ke(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Nc(i,t){let e=new Ce;i.add(e);let n=([_,R,P])=>[(_-360)*P*.001,(320-R)*P*.001,4-P],s=[],r=[],o=[],a=[],l=[],c=[],h=(_,R)=>[new Ot(_).toArray(),new Ot(R).toArray()],u=h(11237248,6645124),f=h(5783634,2171713),d=h(14988953,9673922),g=h(3617356,1185842),v=h(3158596,792880),m=h(5259338,1517632),p=[[1,.43,.12],[3.2,1.45,.31]],w=[[.55,.8,1.1],[1.4,2.5,4]],b=[[1.2,.025,.06],[4,.035,.1]],y=[[1,.21,.56],[3,.29,1.9]];function A(_,R){for(let P=2;P<_.length;P++)for(let U of[_[0],_[P-1],_[P]])s.push(...n(U)),r.push(...R[0]),o.push(...R[1])}function E(_,R,P,U,F,B){A([[_,R,F],[_+P,R,F],[_+P,R+U,F],[_,R+U,F]],B)}function L(_,R,P,U){for(let F=0;F<_.length-1;F++){let[B,W,k,Q]=_[F],[K,nt,Z]=_[F+1],dt=Math.max(1,Math.round((K-B)/P));for(let[bt,tt]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let[H,X,ot]=bt?[K,nt,Z]:[B,W,k];a.push(...n([H,tt?321:X,ot])),l.push(bt*dt,tt*(321-X)/R),c.push(U,Q,B)}}}let C=[];for(let _=0;_<=22;_++){let R=Math.PI*_/22;C.push([174-27*Math.cos(R),162-4*Math.sin(R),92-5*Math.sin(R),.53+.57*Math.sin(R)+.29*Math.sin(3*R+.8)])}L(C,4.6,2.8,1);for(let _=0;_<5;_++)E(169+_*2.8,159,1.9,4.1,85,b);L([[97,199,113,.6],[109,195,111,1],[112,198,114]],5,4,0),E(101,190,1.1,8,111,g),E(100,194,8,2,110,w),L([[223,219,109,.84],[239,215,107,1.21],[252,220,110,.56],[274,224,112]],4.2,3,2),L([[272,177,98,.58],[284,168,95,.86],[305,170,96]],4.9,3.5,0),L([[300,122,86,.61],[314,109,82,1.15],[346,112,84,1.35],[354,118,87]],5.25,3.8,2),E(309,116,3,2,81,b),L([[342,247,66,.77],[373,237,63,1.14],[403,240,65]],5.4,4.2,0),L([[384,228,95,.7],[399,220,92,1.15],[432,221,94]],4,3,1),L([[404,93,79,.79],[445,74,73,.5],[452,72,72,1.32],[472,70,74,1.65],[484,77,77]],5.15,4.4,3),A([[404,93,79],[411,79,78],[466,31,74],[472,70,74],[452,72,72]],f),A([[466,31,74],[483,60,77],[484,77,77],[472,70,74]],g),A([[411,79,77.9],[466,31,73.9],[454,57,73]],h(3294308,1585751));for(let _=0;_<7;_++){let R=409+_*6.6,P=89-_*3.08,U=77.6-_*1.09;A([[R,P,U],[R+3.7,P-12-_*.73,U],[R+6.4,P-3,U]],g),A([[R+.5,P-1,U-.12],[R+3.65,P-9-_*.67,U-.12],[R+4.7,P-2.9,U-.12]],p)}for(let _=0;_<5;_++)E(454+_*5.5,58+_*.52,2.7,11,70,d);for(let _=0;_<6;_++)E(405+_*2.5,181-_*.48,1.65,4.1,70,b);L([[501,137,73,.69],[530,127,68,.9],[551,124,65,1.08],[578,126,67,1.23],[591,131,69]],11.8,9,4),L([[541,148,64,.74],[575,139,61,1.02],[603,146,63,1.25],[616,154,65]],11.7,9,4),A([[501,137,72.9],[530,124,68],[542,121,65],[577,123,67],[591,131,69],[551,124,65]],f),L([[598,158,91,.58],[623,151,87,1.25],[646,152,88,.79],[653,160,91]],6.1,5,3),A([[604,154,86],[625,136,85],[647,153,86]],y);for(let _=0;_<5;_++)E(606+_*3.7,151-_*3.1,37-_*7,1.4,84,w);L([[650,209,93,.58],[681,204,88,.96],[712,207,91]],7.55,5.6,4);for(let _ of[676,689,703])E(_,192,1.1,15,85,f);for(let[_,R,P]of[[-99,267,80],[-13,254,39],[34,277,53],[116,270,37],[701,255,71],[774,242,52],[834,271,81]])L([[_,R,104,.6],[_+P*.64,R-6,100,.9],[_+P,R,106]],6.5,5,0);E(-900,262,2650,14,47,f),E(-900,261,2650,6,46.8,u),E(-900,259,2650,2,46.7,d),E(-900,270,2650,1.6,46.7,g);for(let _=-10;_<=12;_++){let R=182+_*86;for(let[P,U]of[[0,47],[7,51]])E(R+P-3.8,271,8,50,U,u),E(R+P+.7,271,4,50,U-.13,f),A([[R+P-13,271,U-.2],[R+P+13,271,U-.2],[R+P+4,284,U-.2],[R+P-4,284,U-.2]],u);E(R-7,315,23,6,46.4,g),E(R-2.8,287,1.6,27,46.4,p),E(R+12,275,3.5,1.9,46.4,p),_%2===0&&(E(R-15,233,1.35,28,46.5,g),E(R-16,232,3.8,2.7,46.3,p)),E(R+36,260,6,1.37,46.5,_%3?w:b)}E(87,306,582,10,58,g);for(let _=0;_<85;_++)E(84+_*6.95,309,1.6,2,57.9,_%5===2?p:w);let x=Math.sin;for(let _ of[-1,1]){let R=_<0?148:627;for(let P=0;P<64;P++){let U=R+P*_*13,F=42-P*.067,B=14+6*x(P*2.77)+6*x(P*.52),W=x(P*8.11)>0?v:m;E(U-9,300,20,23,F,v);for(let k=0;k<10;k++){let Q=k*.62832,K=Q+.629,nt=1+.16*x(P+k*3.3);A([[U,301,F-.05],[U+16*Math.cos(Q),301-B*x(Q)*nt,F-.05],[U+16*Math.cos(K),301-B*x(K)*(1+.16*x(P+(k+1)*3.3)),F-.05]],W)}E(U-6,315,13,1.8,F-.13,d),E(U-2,312,2.6,3.9,F-.15,P%4?p:w)}for(let P=0;P<8;P++){let U=R+_*(14+P*24+7*x(P*4)),F=248+12*x(P*3.64),B=40-P*.1;E(U,F,2.2,310-F,B,g);for(let W=-4;W<=4;W++){let k=U+W*3.8;A([[U,F,B-.11],[k,F-12+Math.abs(W)*2.6,B-.11],[k+W*.6,F-7+Math.abs(W)*4.2,B-.11]],v)}}}function M(_,R,P,U){let F=new se;F.setAttribute("position",new Wt(_,3));for(let[B,W]of Object.entries(R))F.setAttribute(B,new Wt(W,W.length*3/_.length));e.add(new ae(F,new ue({uniforms:{night:t},side:ve,vertexShader:P,fragmentShader:U})))}return M(s,{day:r,evening:o},`
    uniform float night;attribute vec3 day,evening;varying vec3 tint;
    void main(){tint=mix(day,evening,night);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"),M(a,{grid:l,details:c},`
    attribute vec2 grid;attribute vec3 details;
    varying vec2 floorUV;varying vec3 info;
    void main(){floorUV=grid;info=details;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,`
    uniform float night;
    varying vec2 floorUV;varying vec3 info;
    float rand(vec2 x){return fract(sin(dot(x,vec2(54.31,93.49)))*3765.57);}
    void main(){
      float style=floor(info.x+.5),side=info.y;
      float facade=floor(info.z+.5);
      vec2 cell=floor(floorUV),p=abs(fract(floorUV)-.5);
      vec2 aa=min(vec2(.43),fwidth(floorUV)*.52);
      float rib=style==3.?.32:.415;
      float pane=style==4.?.29:(style==1.?.22:.34);
      vec2 glass=1.-smoothstep(vec2(rib,pane)-aa,vec2(rib,pane)+aa,p);
      float inside=glass.y*mix(.53,1.,glass.x);
      float row=rand(vec2(cell.y,facade));
      float room=rand(cell+facade);
      vec3 base=mix(vec3(.159,.092,.152),vec3(.017,.025,.065),night);
      vec3 sky=mix(vec3(.23,.17,.27),vec3(.032,.074,.15),night);
      if(style==2.||style==3.)sky*=vec3(.57,1.13,1.48);
      if(style==4.)sky*=vec3(1.15,.86,1.03);
      vec3 color=mix(base,sky*(.73+.43*row),inside)*side;
      if(style==3.)color+=vec3(.056,.08,.105)*(1.-glass.x)*side;
      float lit=step(.956-.099*night,room)*(.46+row*.7);
      if(style==4.&&row>.89)lit+=.65;
      vec3 lamp=mix(vec3(.42,.83,1.2),vec3(1.7,.79,.28),step(.26,row));
      color+=lamp*lit*mix(.19,.88,night)*glass.x*glass.y;
      gl_FragColor=vec4(color,1.);
    }`),_=>{let R=me.clamp(_*1.09,.36,1);e.scale.set(R,R,1)}}function Fc(i,t,e){function n(tt,H=0,X=0,ot=0){let ft=new Ce;return tt.add(ft),ft.position.set(H,X,ot),ft}let s=(tt,H=.1)=>new Gs({color:tt,metalness:H,roughness:.42});function r(tt,H,X,ot=0,ft=0,it=0){let Rt=new ae(H,X.isMaterial?X:s(X));return tt.add(Rt),Rt.position.set(ot,ft,it),Rt}let o=(tt,H,X,ot,ft,it,Rt,fe,D=0)=>r(tt,D?new Qo(it,Rt,fe,4,D):new ln(it,Rt,fe),H,X,ot,ft),a=(tt,H,X,ot,ft,it)=>r(tt,new Tn(it,32,20),H,X,ot,ft),l=(tt,H,X,ot,ft,it,Rt)=>r(tt,new Is(it,it*1.02,Rt,24),H,X,ot,ft),c=(tt,H,X)=>new an({color:new Ot(tt,H,X)}),h=s(16184575,.21),u=s(3364814,.5),f=s(1450049,.6),d=s(396322,.48),g=c(.12,2,3.4),v=n(i,1.55,0,0),m=s(11163694),p=document.createElement("canvas");p.width=512,p.height=128;let w=p.getContext("2d");w.fillStyle="#ffc793",w.fillRect(0,0,512,128);for(let tt=0;tt<940;tt++)w.fillStyle=t()>.5?"#401d1221":"#ffffff29",w.fillRect(t()*570-90,t()*128,t()*170,t()*3);m.map=new ri(p),m.map.anisotropy=8;for(let tt=0;tt<18;tt++){let H=tt*.38-1.25;o(v,m,3,.78+t()*.009,H,6,.19,.369,.024);for(let X of[.13,.26])l(v,f,X,.884,H,.021,.014)}o(v,m,.27,.57,1.7,.35,.27,6.1);let b=s(14855280);for(let tt of[-1.19,2.52]){l(v,m,.1,.35,tt,.169,2.07);for(let H=0;H<5;H++)r(v,new Vs(.17,.023,8,32),b,.1,1.15+.044*H,tt).rotation.x=1.57;l(v,b,.1,1.39,tt,.158,.015)}let y=n(v,.46,.91,.31);y.rotation.y=-1.08;let A=n(y,0,1.04,0);o(A,h,0,0,0,1.09,.85,.87,.293),o(A,f,0,-.018,.316,1.02,.7,.361,.176),o(A,d,0,-.018,.337,.971,.645,.35,.172),l(A,f,0,.52,0,.024,.28),a(A,u,0,.665,0,.082),a(A,g,0,.69,.014,.058),o(y,h,0,.34,0,.59,.62,.52,.16),l(y,f,0,.64,0,.19,.16);let E=[],L=[];for(let tt of[-1,1]){let H=l(A,u,.542*tt,0,0,.211,.135);H.rotation.z=Math.PI/2,l(A,h,.615*tt,0,0,.153,.032).rotation.z=Math.PI/2,l(A,g,.635*tt,0,0,.08,.01).rotation.z=Math.PI/2,E.push(o(A,g,tt*.176,.004,.516,.069,.209,.036,.018)),a(y,u,tt*.34,.47,0,.14),o(y,h,tt*.37,.36,.153,.181,.202,.42,.09).rotation.x=.59,L.push(a(y,f,tt*.31,.28,.427,.121)),o(y,u,tt*.16,.068,.308,.251,.197,.59,.088),o(y,h,tt*.16,-.124,.598,.207,.395,.21,.08),o(y,u,tt*.16,-.308,.651,.27,.218,.367,.082),o(y,f,tt*.16,-.414,.651,.26,.046,.36,.022)}o(y,u,0,.207,.54,.916,.053,.488,.024);let C=n(y,0,.218,.77);C.rotation.x=.34,o(C,s(4809116,.67),0,.29,0,.92,.593,.052,.026),o(C,g,0,.29,-.03,.86,.531,.012),o(C,h,0,.29,.03,.115,.115,.012,.006).rotation.z=.785;let x=new qs(4771583,.51,1.6);x.position.set(0,.52,.64),y.add(x);let M=new Zi(16760185,3.7);M.position.set(4,6,-7),i.add(M);let _=new Xs(16772606,15499374,1.85);i.add(_);let R=new Zi(10001151,1.36);R.position.set(-5,3,3),i.add(R);let P=Nc(i,e),U=c(1,.48,.14),F=[],B=new an({color:16764317,side:ve});for(let[tt,H,X]of[[-8.8,-17,.81],[-17,-24,.63],[14,-29,.85]]){let ot=n(i,tt,.075,H);ot.scale.setScalar(X),a(ot,f,0,0,0,.5).scale.set(2.25,.43,.7),l(ot,m,0,1.39,0,.018,2.86);let it=new Xi;it.moveTo(-.048,.36),it.lineTo(-.048,2.74),it.quadraticCurveTo(-.7,1.25,-.98,.39),it.moveTo(.066,.4),it.lineTo(.066,2.44),it.lineTo(.82,.4),r(ot,new ks(it),B),a(ot,U,0,2.83,0,.045),F.push(ot)}let W=[];for(let tt=0;tt<11;tt++){let ot=function(ft,it){return[Math.cos(H)*ft*X-Math.sin(H)*it,Math.sin(ft*2.99)*(.62+tt*.053)-ft*ft*1.43-Math.abs(it)*.9,Math.sin(H)*ft*X+Math.cos(H)*it]},H=tt*2.4,X=2.5+t()*1.8;for(let ft=0;ft<33;ft++){let it=ft/33;for(let Rt of[-1,1])W.push(...ot(it,0),...ot(it+.041,0),...ot(it+.156,Rt*(.52-.31*it)*(.75+t()*.5)))}}let k=n(v,3.16,0,-.65),Q=new se;Q.setAttribute("position",new Wt(W,3)),Q.computeVertexNormals();let K=s(2376245);K.side=ve;let nt=r(k,Q,K,-.36,5,0);nt.scale.x=.69,l(k,m,0,2.51,0,.13,5.2).rotation.z=.14;let Z=[];for(let tt=0;tt<90;tt++)Z.push(t()*16-8,t()*4,t()*8-6);let dt=new se;dt.setAttribute("position",new Wt(Z,3));let bt=new kn(dt,new Hi({size:.029,color:new Ot(2,1.32,.31),transparent:!0}));return i.add(bt),(tt,H,X,ot)=>{P(ot);let ft=me.smoothstep(H,.23,.47);A.rotation.x=.19-.64*ft+.042*Math.cos(tt*2),A.rotation.y=.44-1.45*ft+.09*Math.sin(tt*.93),E.forEach(it=>it.scale.y=1-.91*Math.pow(Math.max(0,Math.cos(tt*1.86)),160)),L.forEach((it,Rt)=>it.position.y=.28+.031*Math.sin(tt*16+Rt*3)*(1-ft)),M.intensity=3.7-X*3.33,_.intensity=1.85-X*1.57,R.intensity=1.36-X*.59,U.color.setRGB(.47+X*1.8,.2+X*1.2,.095+X*.51),B.color.setRGB(1-.94*X,.61-.55*X,.36-.23*X),F.forEach((it,Rt)=>{it.rotation.z=.052*Math.sin(tt*1.2+Rt),it.position.y=.08+.053*Math.cos(tt*1.42+Rt)}),nt.rotation.x=.037*Math.sin(tt*.85),bt.position.set(Math.sin(.37*tt),.26*Math.sin(tt*.85),Math.cos(.42*tt)),bt.material.opacity=.31+X*.65}}var Oc=`
uniform float time,progress;
vec3 flap(vec3 p){
  float w=abs(p.x)*.1;
  float beat=time*1.04-w*2.85-p.z*.13+progress*4.;
  p.y+=w*w*(2.45*sin(beat)+.54)+w*.44*sin(beat+.8);
  p.x*=1.-.1*w*sin(beat)*sin(beat);
  if(p.z< -4.){
    float tail=max(0.,-p.z-4.);
    p.x+=tail*.19*sin(time*1.3-tail*.54);
    p.y+=tail*.13*cos(time-tail*.4);
  }
  return p;
}`;function qp(i){let t=document.createElement("canvas");t.width=2048,t.height=1024;let e=t.getContext("2d");e.fillStyle="black",e.fillRect(0,0,2048,1024),e.fillStyle="#fff";function n(r,o,a){e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()}for(let r=0;r<4800;r++)n(i()*2048,i()*1024,i()**4*2.8+.35);e.strokeStyle="#9cdfff",e.lineWidth=1.25;for(let r=0;r<54;r++){let o=i()*2048,a=i()*1024;for(let l=0;l<6;l++)e.beginPath(),e.moveTo(o,a),o+=i()*166-83,a+=i()*150-75,e.lineTo(o,a),e.stroke(),n(o,a,2+i()*4)}let s=new ri(t);return s.anisotropy=4,s}function Bc(i,t,e){let n=new Ce;i.add(n),t.stars={value:qp(e)};let s=new ue({uniforms:t,side:ve,vertexShader:Oc+`
      varying vec3 pos,local;
      varying vec2 st;
      void main(){
        local=position;st=uv;
        pos=(modelMatrix*vec4(flap(position),1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      varying vec3 pos,local;
      varying vec2 st;
      uniform float time;
      uniform sampler2D stars;
      void main(){
        if(pos.y<0.)discard;
        // At grazing angles a wing triangle can project to less than a pixel.
        vec3 N=cross(dFdx(pos),dFdy(pos));
        N*=inversesqrt(max(1e-16,dot(N,N)));
        vec3 V=normalize(cameraPosition-pos);
        float f=pow(clamp(1.-abs(dot(V,N)),0.,1.),2.5);
        float x=abs(local.x),z=local.z;
        float v=clamp(st.y,0.,1.);
        float edge=exp(-min(v,1.-v)*56.);
        float veins=sin(83.*v+2.*sin(x*1.6+v*6.+time*.5)+x*1.2+4.*sin(z*1.67+x*.9+time*.72));
        float ripple=sin(18.*v-x*1.7+sin(z*2.+time)+time*1.7);
        float light=.5+.5*sin(x*.65-z*.8-time*1.8);
        vec3 aqua=vec3(.023,1.43,2.49),lavender=vec3(.78,.29,2.);
        vec3 iridescent=mix(aqua,lavender,.5+.48*sin(x*.84+v*4.-time*.7));
        vec3 col=vec3(.009,.026,.135)+iridescent*(.019+.069*light+.038*ripple+.029*veins)*(.48+x*.085);
        col+=vec3(.017,.085,.15)*exp(-x*x*.48);
        col+=iridescent*(f*.89+edge*1.3+pow(max(0.,veins),9.)*.28);
        col+=texture2D(stars,vec2(local.x*.05+.5,local.z*.12+.5)).rgb*mix(aqua,vec3(2.),.65)*(.75+light);
        float gill=abs(z-.24*x*x-.6);
        col+=aqua*step(x,1.36)*smoothstep(.55,.75,x)*step(gill,1.38)*pow(max(0.,cos(gill*11.)),12.)*.71;
        gl_FragColor=vec4(clamp(col,0.,8.),1.);
      }`});function r(w,b=s){let y=new ae(w,b);return n.add(y),y}function o(w,b){let y=Math.abs(w),A=1-y,E=3.65-3.8*y-2.22*y*y+.53*Math.exp(-((y-.13)**2)/.006),L=-2.37-2.65*Math.exp(-y*7)+1.15*Math.sin(y*Math.PI),C=(E-L)*Math.pow(A,.18),x=(.12+.98*Math.exp(-y*y*16)+.22*A)*Math.sqrt(A);return new N(10*w,x*Math.sin(b)-y*.28,E-C*(.5-.5*Math.cos(b)))}let a=new se,l=[],c=[],h=[];for(let w=0;w<=160;w++)for(let b=0;b<=64;b++){let y=b*Math.PI/32;l.push(...o(w/80-1,y).toArray()),c.push(w/160,.5-.5*Math.cos(y));let A=w*65+b;w&&b&&h.push(A-66,A-65,A,A-66,A,A-1)}a.setAttribute("position",new Wt(l,3)),a.setAttribute("uv",new Wt(c,2)),a.setIndex(h),r(a);function u(w,b,y){let A=new Wi(w.map(C=>new N(...C))),E=new Hs(A,72,1,12,!1),L=E.attributes.position;for(let C=0;C<L.count;C++){let x=Math.floor(C/13)/72,M=A.getPointAt(x),_=new N().fromBufferAttribute(L,C).lerp(M,1-(b*(1-x)**2+y));L.setXYZ(C,_.x,_.y,_.z)}r(E)}u([[0,0,-3],[0,0,-6],[0,.25,-10],[0,-.9,-16]],.32,.035);for(let w of[-1,1])u([[1.3*w,0,3],[1.52*w,.08,4.25],[1.27*w,.33,5.05],[.92*w,.48,5.29]],.39,.057),r(new Tn(.17,24,16),new an({color:new Ot(3,2.5,1.2)})).position.set(1.84*w,-.18,3.02);let f=[],d=[];for(let w=0;w<6300;w++){let b=e()*2-1;f.push(...o(b,e()*Math.PI*2).toArray()),d.push(e(),e(),e())}let g=new se;g.setAttribute("position",new Wt(f,3)),g.setAttribute("seed",new Wt(d,3)),n.add(new kn(g,new ue({uniforms:t,transparent:!0,depthWrite:!1,blending:$i,vertexShader:Oc+`
      attribute vec3 seed;varying float alpha;
      uniform vec2 resolution;
      void main(){
        float age=fract(seed.x+time*.18);
        vec3 p=flap(position);
        p+=vec3((seed.y-.5)*3.,(seed.z-.58)*4.,-12.)*age*age;
        vec4 world=modelMatrix*vec4(p,1.);
        alpha=step(0.,world.y)*pow(1.-age,1.6);
        gl_Position=projectionMatrix*viewMatrix*world;
        gl_PointSize=clamp(resolution.y*(.029+.088*seed.z)*length(modelMatrix[0].xyz)/gl_Position.w,1.,22.);
      }`,fragmentShader:`varying float alpha;
      void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.3,1.7,2.5,alpha*pow(max(0.,1.-2.*r),2.));}`})));let v=[];for(let w=0;w<5200;w++)v.push(e(),e(),e());let m=new se;m.setAttribute("position",new Wt(v,3));let p=new kn(m,new ue({uniforms:t,transparent:!0,depthWrite:!1,blending:$i,vertexShader:`uniform float progress;uniform vec2 resolution;varying float alpha;
      void main(){
        float a=position.x*6.283,t=(progress-.485-position.z*.054)*14.;
        float r=2.+position.z*4.+t*3.5;
        float y=t*(3.+position.y*10.)-7.4*t*t;
        vec3 p=vec3(cos(a)*r*1.45,y,sin(a)*r*.54-15.);
        alpha=step(0.,y)*(.4+position.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp(resolution.y*.072/gl_Position.w,1.,14.);
      }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.22,1.35,2.,alpha*max(0.,1.-2.*length(gl_PointCoord-.5)));}"}));return p.frustumCulled=!1,i.add(p),(w,b,y,A,E,L)=>{if(L){n.visible=!0,p.visible=!1,n.scale.setScalar(.204),n.position.set(L.x,L.y+L.bob,L.z),n.rotation.set(-.075-L.pitch*.32,Math.PI-L.yaw,L.bank*.55,"YXZ"),t.beast.value.copy(n.position);return}let C=me.smoothstep(b,.42,.68),x=me.smoothstep(b,.59,1),M=-15+x*(.12+Math.sin(w*.38)*1.08);n.visible=b>.43,p.visible=b>.48&&b<.68,n.scale.setScalar(Math.min(1,.736*E)),n.position.set(x*((Math.sin(w*.28)*1.22+y*3)*Math.min(1,E*E)),-5.8+C*(12.22+.6*Math.sin(w*.9)+x*A*1.74),M),t.beast.value.copy(n.position),n.rotation.set(-.95+C*.34+x*(.15*Math.sin(w*.45)-A*.14),-.45+x*(.29*Math.sin(w*.34)+y*.53),.14+.15*Math.sin(w*.56)-x*y*.32,"YXZ")}}var qn={coasts:[[[3350,-3350,370,-3350,377,-3335,374,-3302,357,-3283,321,-3269,305,-3252,302,-3237,318,-3215,322,-3191,310,-3174,285,-3168,233,-3174,220,-3189,238,-3245,259,-3276,261,-3350,-2244,-3350,-2253,-3305,-2256,-3221,-2268,-3141,-2267,-3107,-2260,-3079,-2204,-2958,-2157,-2887,-2142,-2876,-2111,-2867,-2034,-2860,-1930,-2837,-1895,-2814,-1834,-2786,-1734,-2682,-1672,-2588,-1649,-2564,-1500,-2357,-1501,-2334,-1478,-2307,-1436,-2239,-1351,-2165,-1252,-2041,-1207,-2021,-1206,-2013,-1219,-1990,-1203,-1968,-1135,-1969,-1128,-1977,-1122,-2006,-1091,-2021,-1114,-1989,-1115,-1959,-1106,-1920,-1093,-1905,-997,-1865,-909,-1844,-745,-1831,-746,-1902,-729,-1905,-722,-1901,-723,-1828,-646,-1829,-617,-1824,-566,-1780,-552,-1759,-543,-1733,-547,-1617,-552,-1587,-529,-1586,-528,-1556,-567,-1528,-611,-1274,-681,-920,-685,-864,-680,-839,-647,-753,-605,-677,-583,-653,-578,-629,-441,-509,-219,-282,-105,-153,-69,-75,-48,41,-45,124,-28,190,-8,228,14,236,14,242,2,253,0,266,6,284,204,366,308,423,600,316,610,303,676,287,692,278,739,272,746,263,816,245,861,220,947,200,955,213,1305,102,1403,-37,1398,-61,1404,-102,1408,-324,1443,-323,1444,-388,1420,-388,1415,-415,1416,-482,1423,-486,1429,-779,1415,-799,1269,-954,1269,-1059,1306,-1022,1313,-1031,1318,-1027,1312,-1021,1399,-927,1392,-915,1422,-886,1456,-860,1463,-859,1467,-868,1462,-874,1471,-887,1487,-889,1488,-900,1442,-929,1433,-919,1435,-932,1466,-933,1469,-945,1434,-946,1428,-951,1416,-966,1419,-984,1411,-1004,1414,-1042,1422,-1047,1422,-1153,1416,-1174,1420,-1192,1431,-1204,1469,-1201,1490,-1214,1505,-1208,1515,-1213,1573,-1206,1615,-1229,1583,-1207,1597,-1201,1597,-1188,1536,-1187,1535,-1153,1596,-1146,1596,-1130,1584,-1129,1584,-1125,1554,-1124,1555,-1013,1544,-1012,1544,-992,1556,-993,1563,-984,1573,-984,1581,-993,1591,-992,1592,-1e3,1603,-1006,1666,-1030,1687,-1029,1706,-1010,1647,-957,1645,-942,1622,-924,1628,-922,1630,-910,1628,-901,1619,-901,1617,-887,1616,-737,1619,-723,1631,-714,1633,-671,1618,-625,1600,-610,1596,-594,1601,-584,1621,-579,1618,-533,1627,-525,1623,-466,1628,-456,1619,-444,1597,-444,1589,-438,1589,-403,1594,-401,1591,-309,1589,-301,1576,-302,1573,-290,1576,-278,1587,-279,1590,-272,1586,-175,1584,-168,1578,-167,1569,-170,1567,-178,1548,-178,1542,-107,1565,-106,1570,-102,1564,-66,1578,-64,1578,-9,1588,-6,1579,46,1585,89,1567,94,1559,113,1556,199,1532,220,1516,281,1457,445,1461,449,1476,450,1613,444,1669,449,1683,454,1694,467,1698,514,1687,538,1647,547,1425,541,1424,548,1444,549,1446,556,1427,560,1423,573,1454,573,1463,578,1460,622,1457,623,1457,647,1461,647,1459,671,1477,671,1477,659,1471,659,1472,623,1482,623,1481,679,1478,686,1457,685,1457,677,1443,677,1443,669,1426,669,1413,634,1387,634,1376,655,1360,697,1371,705,1367,726,1343,769,1295,891,1290,890,1283,904,1280,916,1284,922,1265,974,1257,975,1244,1003,1229,1050,1238,1053,1237,1059,1225,1087,1235,1095,1220,1107,1206,1170,1199,1186,1192,1185,1187,1198,1181,1249,1193,1278,1203,1282,1199,1288,1202,1323,1185,1486,1203,1507,1204,1515,1180,1595,1158,1770,1131,1803,1123,1826,1112,1950,1119,1999,1226,1911,1241,1908,1276,1880,1289,1896,1160,2003,1164,2007,1115,2047,1156,2097,1117,2129,1129,2143,1271,2026,1294,2054,1301,2048,1297,2042,1309,2032,1286,2003,1321,1974,1314,1966,1159,2095,1129,2059,1135,2055,1158,2083,1367,1911,1374,1920,1434,1871,1440,1879,1451,1870,1477,1902,1398,1967,1425,2001,1162,2219,1130,2267,1158,2321,1182,2439,1179,2452,1154,2453,1159,2490,1189,2491,1207,2549,1208,2579,1272,2659,1281,2710,1303,2734,1308,2735,1434,2653,1454,2639,1471,2618,1522,2585,1543,2582,1565,2597,1566,2629,1361,2805,1369,2807,1574,2639,1582,2640,1608,2685,1609,2697,1503,2825,1499,2822,1486,2827,1485,2820,1490,2814,1485,2809,1430,2875,1458,2875,1395,2952,1389,2969,1399,3001,1421,3025,1520,3171,1612,3350,1644,3350,1644,3339,1654,3324,1682,3314,1697,3323,1706,3350,2226,3350,2173,3332,2168,3321,2155,3313,2103,3324,2081,3315,2111,3299,2101,3267,2088,3186,2070,3134,2082,3156,2077,3127,2094,3126,2095,3150,2106,3155,2128,3188,2137,3188,2141,3184,2139,3172,2114,3160,2106,3134,2111,3120,2123,3116,2128,3118,2132,3136,2152,3171,2176,3167,2186,3172,2195,3215,2191,3232,2195,3237,2207,3234,2215,3246,2211,3258,2197,3261,2198,3266,2306,3296,2329,3288,2343,3276,2358,3253,2366,3231,2372,3231,2388,3246,2397,3238,2417,3252,2439,3253,2439,3279,2419,3283,2416,3295,2406,3301,2409,3313,2406,3319,2305,3322,2300,3330,2298,3350,2874,3350,2878,2546,2874,2497,2852,2499,2850,2479,2855,2345,2857,2340,2869,2339,2871,2318,2868,2269,2852,2267,2862,2082,2856,2006,2484,1668,2477,1658,2488,1641,2359,1520,2355,1518,2342,1531,2322,1512,2317,1491,2336,1492,2337,1488,2337,1218,2334,1213,2310,1215,2324,1150,2321,1145,2296,1137,2292,1116,2300,1101,2359,1117,2371,1116,2395,1089,2407,1042,2418,1031,2435,1036,2468,1071,2472,1071,2474,1064,2468,1057,2477,1045,2481,1024,2500,1001,2500,991,2439,934,2423,890,2389,840,2350,751,2341,697,2344,521,2370,435,2406,339,2420,328,2452,277,2473,267,2476,255,2470,232,2474,220,2751,-271,2820,-271,2820,-178,2837,-178,2838,-271,2935,-269,2940,-276,2940,-315,2961,-315,3023,-331,3086,-336,3109,-345,3136,-377,3171,-388,3229,-389,3304,-366,3317,-377,3350,-378,3350,-3350],[1243,-126,1224,-150,1227,-167,1238,-165,1244,-151,1270,-139,1271,-126,1243,-126],[1299,-80,1244,-81,1241,-94,1250,-98,1312,-97,1311,-87,1299,-80],[1769,-39,1761,-51,1758,-80,1764,-108,1772,-115,1774,-83,1783,-67,1793,-86,1795,-84,1791,-66,1795,-57,1793,-50,1785,-57,1780,-41,1769,-39],[1827,2837,1773,2798,1767,2779,1858,2779,1862,2848,1827,2837],[1836,2929,1801,2862,1804,2854,1885,2886,1878,2902,1844,2932,1836,2929],[2415,-3268,2410,-3295,2418,-3303,2423,-3299,2445,-3308,2473,-3295,2497,-3294,2497,-3288,2484,-3287,2449,-3296,2434,-3271,2415,-3268],[2516,-3168,2425,-3171,2412,-3179,2411,-3200,2419,-3236,2489,-3275,2510,-3278,2527,-3273,2541,-3253,2542,-3238,2522,-3205,2524,-3172,2516,-3168],[2825,-2837,2826,-2895,2853,-2895,2858,-2888,2862,-2836,2831,-2833,2825,-2837],[2135,-1001,2131,-1011,2133,-1020,2154,-1036,2175,-1036,2254,-981,2255,-963,2233,-956,2154,-956,2136,-972,2131,-986,2135,-1001],[2560,2101,2531,2072,2536,2058,2578,2057,2582,2083,2575,2089,2580,2091,2600,2086,2598,2081,2587,2079,2585,2061,2591,2055,2603,2057,2605,2112,2594,2111,2587,2105,2593,2096,2555,2086,2560,2101],[2615,2770,2609,2766,2608,2733,2608,2717,2615,2713,2610,2706,2610,2651,2615,2644,2623,2649,2623,2758,2615,2770],[2612,2934,2611,2826,2622,2817,2624,2929,2612,2934],[2224,3002,2173,3002,2169,2995,2183,2990,2387,2984,2392,2991,2385,2996,2387,3017,2382,3031,2368,3042,2363,3035,2355,3038,2355,3054,2343,3062,2343,3068,2356,3088,2364,3085,2365,3076,2388,3076,2415,3095,2416,3118,2431,3124,2436,3138,2434,3147,2417,3165,2414,3157,2400,3151,2388,3151,2372,3159,2351,3159,2325,3151,2307,3139,2303,3125,2301,3079,2308,3076,2313,3095,2327,3093,2327,3085,2316,3070,2326,3059,2330,3045,2327,3036,2338,3014,2323,2996,2296,2998,2305,3014,2299,3020,2296,3037,2290,3031,2287,3018,2279,3021,2274,3033,2259,3030,2248,3020,2294,3011,2291,3e3,2246,3001,2252,3013,2244,3016,2226,3013,2224,3002]],[[3350,1744,3327,1721,3283,1695,3291,1643,3267,1530,3255,1508,3205,1447,3172,1433,3165,1423,3122,1406,3095,1386,3034,1369,3016,1367,2953,1396,2935,1384,2918,1380,2856,1326,2844,1329,2813,1299,2798,1289,2777,1302,2748,1339,2745,1365,2754,1385,2914,1548,2907,1555,2923,1570,2902,1592,2913,1601,2884,1633,2897,1646,2914,1627,2923,1636,2941,1616,2953,1626,2982,1593,3136,1735,3137,1758,3195,1812,3205,1800,3229,1803,3309,1825,3350,1849,3350,1744]],[[1238,3350,1257,3266,1259,3211,1251,3154,1231,3093,1157,2948,822,2243,794,2194,490,1569,469,1553,419,1573,399,1589,363,1593,345,1590,314,1563,266,1491,250,1455,253,1424,262,1407,273,1400,298,1401,324,1414,386,1489,411,1495,430,1487,439,1463,324,1236,101,751,14,574,-25,520,-80,466,-105,469,-321,697,-236,758,-233,783,-243,823,-266,1040,-318,1380,-312,1432,-289,1471,-267,1486,-237,1491,-203,1481,-152,1449,-115,1434,-21,1421,7,1405,50,1367,60,1367,77,1378,85,1405,77,1421,23,1448,-3,1453,-71,1451,-88,1456,-113,1475,-124,1491,-130,1517,-111,1574,-83,1601,-39,1628,-29,1641,-24,1657,-38,1677,-61,1675,-83,1659,-112,1623,-140,1563,-171,1538,-202,1525,-240,1519,-286,1527,-309,1545,-342,1597,-357,1643,-359,1674,-353,1715,-336,1753,-300,1788,-276,1800,-229,1815,-177,1823,-157,1836,-145,1852,-144,1865,-156,1897,-185,1907,-203,1900,-224,1873,-255,1845,-294,1823,-343,1822,-369,1838,-382,1856,-395,1898,-416,2141,-432,2213,-433,2272,-429,2311,-421,2338,-396,2374,-367,2392,-338,2401,-243,2405,-194,2421,-129,2465,-102,2511,-77,2593,-61,2619,61,2668,210,2653,211,2658,289,2626,324,2622,380,2629,408,2639,442,2658,468,2686,484,2711,489,2734,483,2764,473,2781,458,2800,426,2826,382,2851,295,2886,245,2923,230,2958,226,2985,230,3007,259,3062,277,3076,304,3080,326,3074,354,3062,422,3013,447,3003,474,3001,501,3014,535,3070,516,3088,495,3050,478,3033,445,3033,424,3037,392,3056,330,3107,302,3113,275,3112,254,3102,235,3083,219,3048,204,2984,204,2932,214,2915,245,2884,319,2853,395,2813,414,2793,425,2764,424,2728,415,2700,400,2679,363,2654,312,2649,253,2668,142,2717,103,2729,43,2727,-4,2706,-47,2676,-92,2632,-144,2537,-159,2525,-217,2503,-264,2463,-290,2448,-330,2440,-359,2440,-389,2450,-416,2473,-445,2532,-436,2666,-435,2753,-424,2816,-396,2862,-378,2879,-331,2906,-272,2920,-225,2944,-170,2997,-155,3074,-154,3136,-162,3231,-136,3350,1238,3350]],[[-188,3350,-214,3217,-211,3188,-181,3077,-186,3018,-199,2998,-224,2972,-253,2953,-347,2933,-374,2922,-407,2929,-426,2956,-426,3001,-408,3194,-405,3350,-188,3350]],[[-3350,-3350,-3350,3350,-3260,3350,-3264,3125,-3217,2881,-3190,2781,-3168,2738,-3137,2690,-3101,2654,-2935,2511,-2812,2380,-2710,2297,-1972,1797,-1871,1719,-1815,1667,-1800,1667,-1481,1338,-1451,1322,-1416,1313,-1014,1236,-959,1201,-929,1168,-899,1107,-879,955,-835,892,-782,833,-739,793,-687,760,-451,639,-382,627,-355,588,-184,417,-154,367,-129,341,-119,321,-111,243,-142,33,-164,-76,-180,-103,-300,-238,-353,-280,-406,-346,-503,-442,-633,-549,-697,-608,-737,-683,-749,-726,-763,-816,-782,-985,-762,-981,-644,-1565,-650,-1650,-698,-1712,-783,-1741,-995,-1753,-1153,-1805,-1231,-1839,-1425,-2016,-1451,-2021,-1483,-2047,-1472,-2060,-1498,-2091,-1504,-2086,-1549,-2152,-1574,-2209,-1593,-2267,-1595,-2294,-1614,-2335,-1719,-2496,-1766,-2547,-1798,-2598,-1816,-2640,-1849,-2673,-1877,-2712,-1911,-2743,-2012,-2791,-2116,-2801,-2145,-2809,-2190,-2836,-2232,-2786,-2218,-2832,-2221,-2838,-2263,-2861,-2275,-2880,-2292,-2924,-2353,-3029,-2373,-3085,-2383,-3133,-2390,-3180,-2386,-3234,-2367,-3300,-2343,-3350,-3350,-3350],[-1917,719,-1936,714,-1941,701,-1894,628,-1872,610,-1869,614,-1868,687,-1872,718,-1917,719],[-2234,945,-2242,944,-2243,891,-2186,886,-2234,945]],[[914,2055,921,2045,917,2003,937,1936,945,1879,947,1763,962,1755,964,1740,957,1683,952,1524,942,1461,970,1147,965,1095,957,1069,950,1064,924,1063,920,1057,925,964,935,935,983,893,1029,821,1092,636,1101,595,1093,519,1070,469,1051,396,1041,377,1016,372,987,383,969,403,941,471,921,477,905,469,892,437,904,426,917,425,918,403,905,402,905,353,901,351,846,369,796,373,539,459,306,526,281,538,236,636,282,750,484,1156,579,1368,665,1516,757,1716,761,1733,755,1740,759,1758,772,1779,783,1778,785,1802,810,1858,814,1853,801,1825,806,1824,822,1846,832,1878,874,1959,914,2055],[713,578,682,558,682,543,690,534,712,532,757,550,762,574,752,631,747,636,732,633,726,597,713,578],[477,872,419,837,401,819,398,805,433,793,449,794,480,862,477,872],[498,967,476,942,475,932,485,916,502,906,525,916,540,935,498,967],[907,642,897,649,893,646,897,616,908,619,921,603,929,606,930,624,940,632,955,631,966,617,978,620,975,637,957,638,951,645,907,642],[822,1071,814,1063,814,1039,841,1010,881,1005,883,969,911,958,906,1060,822,1071],[807,1533,756,1431,754,1419,759,1416,811,1421,832,1438,822,1532,807,1533]]],roads:[[1,[712,-799,662,-939,666,-2350]],[0,[-2035,-2051,-2031,-2350]],[0,[-214,-1969,-286,-2024]],[0,[105,-159,-218,-979,-210,-1367,-214,-1969]],[0,[70,-1511,70,-1597]],[0,[-1098,-2133,-1095,-2233,-1117,-2336,-1115,-2350]],[0,[-2049,-79,-2044,-1249]],[0,[810,-534,712,-799]],[0,[209,-1261,213,-1373]],[0,[1599,-1883,1602,-2042]],[0,[-1356,-227,-1349,-886]],[0,[-2033,-1779,-2037,-1856]],[0,[1231,-2171,1229,-2276,1225,-2288,1219,-2289]],[0,[-1624,-2142,-1513,-1986]],[0,[1047,-2205,1042,-2278]],[0,[1352,-1337,1354,-2159]],[0,[-2043,-1374,-2039,-1696]],[0,[-1231,-886,-1227,-1251]],[0,[-1135,-2350,-1137,-2336,-1115,-2233,-1122,-2133]],[0,[-484,-787,-535,-930]],[0,[516,-320,323,-815,244,-994]],[0,[1015,-351,1015,-727]],[0,[2062,-588,1997,-765]],[0,[-574,-174,-583,-189,-622,-195,-642,-228,-638,-274]],[0,[-1275,-188,-1273,-263]],[1,[185,-191,-149,-1049,-142,-2350]],[0,[1354,-2263,1353,-2350]],[0,[-1643,-75,-1635,-1238]],[0,[-358,-1160,-358,-1351,-351,-1365]],[0,[-852,-67,-849,-265]],[0,[628,-460,613,-551,588,-635]],[0,[1107,-350,1118,-727]],[0,[1246,-1567,1233,-1617]],[0,[1722,-1210,1723,-2236]],[0,[140,-1724,143,-2350]],[1,[2264,-753,2284,-888,2290,-987,2284,-2350]],[0,[-1151,-2130,-1330,-2350]],[0,[-1633,-1450,-1624,-2142,-1700,-2350]],[0,[-1769,-2350,-1781,-2345,-1828,-2345]],[0,[1436,-2188,1468,-2216,1480,-2260]],[0,[1957,-861,1945,-955,1967,-1405,1967,-2260]],[0,[-1190,-535,-1187,-884]],[0,[1272,-1648,1275,-1723]],[0,[750,-2030,750,-2105]],[0,[803,-822,801,-902]],[0,[-541,-1822,-546,-2350]],[0,[-1136,-924,-1132,-1260]],[0,[-1442,-73,-1426,-1689]],[0,[130,-1120,148,-1131,148,-1254,138,-1271,139,-1371]],[0,[-1846,-77,-1846,-645,-1828,-2350]],[0,[-2036,-1938,-2035,-2018]],[0,[-1760,-1731,-1759,-1791]],[0,[1095,-916,1106,-1282]],[0,[407,-999,412,-1525]],[0,[209,-1261,151,-1335,139,-1371]],[0,[1350,-1020,1351,-1309]],[0,[-1273,-424,-1267,-886]],[0,[649,-847,662,-939]],[0,[-1223,-1445,-1222,-1687]],[0,[343,-1922,343,-2125]],[0,[961,-2015,956,-2040,956,-2144]],[0,[-214,-1969,-144,-2024]],[0,[1352,-1349,1354,-2159]],[0,[-1140,-2042,-1174,-2027,-1197,-2033,-1301,-2170,-1389,-2263,-1414,-2312,-1457,-2350]],[0,[269,-226,-76,-1104,-75,-1721]],[0,[-31,-107,-163,-344,-329,-747,-360,-836,-410,-946,-439,-967]],[0,[2088,-1347,2089,-2198]],[0,[-1126,-71,-1117,-84,-1112,-262]],[0,[350,-259,-5,-1158,-2,-2350]],[0,[1353,-2323,1353,-2350]],[0,[213,-1373,215,-1444,234,-1475,260,-1477,262,-1507,296,-1596,256,-1693,264,-1751,263,-2350]],[0,[365,-2284,365,-2350]],[0,[-2246,-1379,-2235,-2350]],[0,[177,-950,188,-970,197,-1012,207,-1124,209,-1261]],[0,[876,-917,916,-351]],[0,[2290,-520,2290,-675]],[0,[340,-1478,340,-1599]],[0,[1230,-1724,1234,-2131]],[0,[1478,-1309,1480,-2260]],[0,[1846,-1406,1845,-2262]],[0,[-1109,-599,-1106,-883]],[0,[-1196,-71,-1194,-263]],[1,[2250,-753,2273,-943]],[0,[1102,-1153,1015,-1107,941,-1051,948,-916]],[0,[1997,-765,1957,-861]],[0,[-881,-1846,-881,-1995,-869,-2027,-865,-2135]],[0,[1480,-2260,1479,-2350]],[0,[-430,-1721,-428,-2350]],[0,[1085,-2144,1088,-2291]],[0,[1599,-1324,1602,-1803]],[0,[-2253,-81,-2248,-1248]],[0,[764,-417,642,-740]],[0,[2211,-2350,2211,-1274,2228,-1198,2269,-1095,2277,-1024,2273,-943]],[0,[1617,-599,1655,-600,1681,-609,1807,-611,1871,-631,1911,-654,1924,-665,1939,-697,1948,-838,1957,-861]],[0,[876,-2144,876,-2264]],[0,[-786,-265,-786,-452]],[0,[-1346,-72,-1355,-86,-1356,-155,-1332,-189]],[0,[-1652,840,-1653,1481]],[0,[660,-376,658,51]],[0,[-944,-69,-945,93]],[0,[-2151,-80,-2155,736]],[0,[-2165,1006,-2166,1141]],[0,[-1547,-74,-1547,14]],[1,[2241,785,2203,753,2152,684,2136,649,2117,573,2115,-348,2124,-425,2231,-642,2264,-753]],[1,[2226,797,2350,915]],[0,[-762,-64,-764,96]],[0,[-468,-217,-465,-120,-474,451,-469,578,-438,622,-322,685]],[0,[-31,-107,4,-10,5,158,18,196,78,224]],[1,[185,-191,276,49]],[0,[916,-351,928,-201,901,-75,898,52]],[0,[1002,-203,1003,-114]],[0,[-2049,-79,-2054,737]],[0,[-1846,-77,-1849,367,-1844,430]],[0,[-1126,-71,-1136,-58,-1137,91]],[0,[816,1648,827,1620,844,1527,847,1462,841,1431,832,1416,799,1394,785,1017,780,660,784,596,798,537,838,427,833,371]],[0,[-1947,-78,-1952,237]],[0,[-1240,197,-1249,1260]],[0,[-2259,1141,-2255,1524,-2260,1538,-2218,1602,-2229,1634,-2089,1838]],[0,[-675,198,-681,577]],[0,[956,-96,965,64]],[1,[2250,-753,2202,-613,2111,-444,2095,-362,2098,559,2108,614,2144,705,2183,756,2226,797]],[0,[-964,746,-965,894]],[0,[-1546,300,-1552,1327,-1536,1348]],[0,[-1648,337,-1649,809]],[0,[-574,-174,-590,577,-584,632,-569,667]],[0,[-2061,873,-2062,1329]],[1,[2241,785,2350,887]],[0,[298,332,374,304,716,209,745,182]],[0,[-1751,820,-1713,822,-1712,867,-1749,871,-1755,865]],[0,[-672,-66,-673,97]],[0,[-905,380,-908,738,-883,757,-884,895]],[0,[105,-159,228,167,298,332]],[0,[-2166,1330,-2104,1424]],[0,[-1346,-72,-1339,-59,-1340,90]],[0,[23,-128,107,85,192,70]],[0,[-856,209,-859,379]],[0,[276,49,374,304]],[0,[2290,-520,2292,698,2275,743,2241,785]],[0,[-1237,-71,-1238,90]],[0,[-2331,1008,-2350,1043]],[0,[-765,199,-771,781]],[0,[-1341,249,-1350,1274]],[0,[-1140,188,-1140,471,-1131,481,-1134,714,-1147,765,-1149,1241]],[0,[-946,201,-949,380]],[0,[516,-320,597,-111,598,18,595,27,575,43]],[0,[1107,-350,1098,-83,1070,-39,1040,-23,959,-1]],[0,[-1643,-75,-1647,127]],[0,[-1442,-73,-1452,1293]],[0,[350,-259,475,71,552,252]],[0,[785,1017,716,1018,664,999,569,930,508,863,461,760,298,332]],[0,[794,-346,799,52]],[0,[-852,-67,-855,95]],[0,[-2253,-81,-2260,983]],[0,[-1958,739,-1960,1141]],[0,[-1850,564,-1854,937,-1845,950,-1856,966,-1855,1334,-1812,1631]],[0,[-1905,872,-1903,739]],[1,[-163,-344,806,-717,867,-731,889,-726,1221,-726]],[0,[-288,-1447,-211,-1457,-178,-1470,-5,-1473]],[0,[-358,-1160,-5,-1158]],[0,[-218,-979,130,-1120,294,-1129,662,-1129]],[0,[244,-994,304,-991]],[0,[662,-1192,735,-1211,741,-1219,742,-1373]],[0,[1601,-1722,2210,-1724]],[0,[666,-2223,1068,-2228,1106,-2214,1226,-2214,1231,-2204]],[0,[808,-2066,956,-2065]],[0,[-143,-2231,258,-2230,270,-2201,388,-2200]],[0,[666,-2134,680,-2145,1085,-2144]],[0,[-297,-673,286,-898]],[0,[138,1454,160,1503,232,1628,342,1731,403,1819,660,2350]],[0,[905,-524,1215,-519]],[0,[2291,-598,2350,-598]],[0,[260,-1477,663,-1480]],[0,[1354,-2263,1636,-2255,1803,-2276,1967,-2284,2286,-2274]],[0,[-358,-1234,-289,-1265]],[0,[-31,-107,764,-417]],[0,[916,-351,1210,-349]],[0,[1215,-519,1390,-336]],[0,[895,-1452,976,-1380]],[0,[1353,-2119,1537,-2118]],[0,[2286,-1725,2350,-1725]],[0,[750,-2074,797,-2074]],[0,[587,-2126,654,-2127,666,-2134]],[0,[463,-1923,652,-1925,664,-1918]],[0,[1108,-1961,2088,-1957]],[0,[661,-189,799,-188]],[0,[-286,-2024,343,-2021,665,-2026,956,-2040,1602,-2042,1723,-2037,1969,-2044,2286,-2042]],[0,[-2,-2315,4,-2303,256,-2302,269,-2284,436,-2283]],[0,[-285,-2129,387,-2125]],[0,[-286,-1921,-214,-1925,-155,-1924,-143,-1918,262,-1914,334,-1918,343,-1922]],[0,[-287,-1821,262,-1818,703,-1825,795,-1804,2350,-1799]],[0,[411,-1724,700,-1726,830,-1805]],[0,[774,-2031,956,-2040,1602,-2042,1723,-2037,1969,-2044,2350,-2040]],[0,[1307,-1643,2350,-1640]],[0,[-47,60,142,46,250,-18,495,-112,511,-112]],[0,[-360,-836,116,-1020,146,-1027,244,-994]],[0,[214,-114,375,-115]],[0,[296,-1596,340,-1599]],[0,[1109,-1884,2350,-1880]],[0,[1096,-1644,1272,-1648]],[0,[-285,-2232,-228,-2232]],[0,[-262,-589,241,-784,662,-939]],[0,[-284,-2334,-8,-2330,4,-2303,256,-2302,269,-2284,436,-2283]],[0,[1102,-1724,1460,-1723,1477,-1717,1559,-1718]],[0,[-214,-1263,209,-1261]],[0,[-230,-507,689,-863,827,-911,876,-917,1226,-915]],[0,[-76,-192,-13,-217]],[0,[109,-261,810,-534]],[0,[908,-115,1207,-108]],[0,[2089,-1483,2350,-1481]],[0,[577,-1623,701,-1624,839,-1705,925,-1705]],[0,[1268,-2151,1412,-2182,1436,-2188,1397,-2191,1378,-2203,1364,-2220,1354,-2263,1348,-2205,1341,-2193,1268,-2151]],[0,[1137,-1535,1195,-1569,2350,-1560]],[0,[1225,-1148,1428,-934]],[0,[1478,-2201,2210,-2198]],[0,[1723,-2121,2350,-2116]],[0,[-287,-1593,70,-1597]],[0,[511,-112,887,-111]],[0,[148,-1194,208,-1195]],[0,[2210,-1960,2350,-1959]],[0,[2287,-2193,2350,-2193]],[0,[314,-1373,313,-1477]],[0,[304,-991,361,-991,662,-1027]],[0,[-287,-1719,140,-1724]],[0,[-292,-935,-280,-949,-257,-956]],[0,[-329,-747,-155,-821,177,-950,304,-991]],[0,[596,-16,657,-16]],[0,[715,-35,731,-35]],[0,[855,-47,869,-46]],[0,[1230,-2350,1244,-2343,1519,-2350]],[0,[1268,-2151,1161,-2128,1130,-2112,1109,-2075,1108,-2040]],[0,[1137,-1535,1193,-1521,1232,-1488,1968,-1484]],[0,[-1133,-1204,-2350,-1216]],[0,[-771,748,-2350,735]],[1,[-163,-344,-797,-79,-852,-67,-2350,-82]],[0,[-73,-90,-31,-107]],[0,[-2035,-2018,-2350,-2024]],[0,[-1831,-2100,-2350,-2106]],[0,[-287,-1821,-541,-1822]],[0,[-1152,-554,-1190,-535,-1426,-536,-1449,-559,-2350,-570]],[0,[-1536,1348,-1561,1337,-1653,1334,-2350,1331]],[0,[-1755,865,-1845,950]],[0,[-2350,1030,-2317,1031]],[0,[-1751,847,-1806,847,-1806,887,-1801,892]],[0,[-1833,-1937,-2023,-1937]],[0,[-1025,-1121,-2350,-1135]],[0,[-2040,-1616,-2350,-1619]],[0,[-2051,-1856,-2350,-1861]],[0,[-550,671,-589,663,-1045,658]],[0,[-1249,1146,-2350,1137]],[0,[-638,-274,-786,-265,-1273,-263]],[0,[-2054,600,-2350,597]],[0,[-1354,-309,-1846,-312,-1863,-318,-2350,-324]],[0,[-2256,1438,-2350,1436]],[0,[-286,-2024,-954,-2026]],[0,[-1587,-1370,-2350,-1379]],[0,[-1548,-1527,-2350,-1539]],[0,[-1030,-1526,-1223,-1527]],[0,[-1850,1373,-2350,1702]],[0,[-168,164,-470,160]],[0,[-1441,-229,-1834,-230,-1860,-199,-2350,-203]],[0,[-1638,-967,-2350,-974]],[0,[-1963,1331,-2350,1586]],[0,[-1856,1008,-2165,1006,-2192,993]],[0,[-825,-1533,-851,-1528,-868,-1478,-883,-1459,-912,-1445,-963,-1443]],[0,[-474,-2232,-1234,-2233,-1301,-2170]],[0,[-286,-1921,-538,-1920,-546,-1949,-880,-1948]],[0,[-474,451,-480,576,-1850,564]],[0,[-2237,-2267,-2350,-2269]],[0,[-1830,-2182,-2237,-2187]],[0,[14,236,-142,264,-2350,233]],[0,[-360,-836,-569,-756,-542,-681]],[0,[-319,516,-371,474,-474,451]],[0,[-1435,-722,-2350,-732]],[0,[-2260,983,-2350,982]],[0,[-1832,-2013,-2026,-2018]],[0,[-2036,-1938,-2350,-1943]],[0,[-284,-2334,-1290,-2337,-1312,-2326,-1389,-2263]],[0,[-1081,-1066,-1125,-1066,-1135,-1042,-2350,-1055]],[0,[-329,-747,-510,-683,-582,-679,-933,-699,-992,-685,-1057,-651,-1109,-649,-1423,-650,-1448,-639,-2350,-651]],[0,[-2237,-2187,-2350,-2189]],[0,[138,1454,129,1559,83,1686,1,1853,-31,1954,-59,2172,-60,2311,-54,2350]],[0,[-2002,328,-2350,324]],[0,[-2175,1715,-2288,1793]],[0,[-2054,464,-2350,461]],[0,[-1751,327,-1848,299]],[0,[-1829,-2262,-2237,-2267]],[0,[-1835,-1780,-2033,-1779]],[0,[-1828,-2345,-2253,-2350]],[0,[-2031,-2347,-2235,-2350]],[0,[-1834,-1853,-1901,-1858,-2037,-1856]],[0,[-784,-1212,-772,-1242,-731,-1288,-717,-1332,-713,-1368,-728,-1397,-763,-1408,-781,-1403,-848,-1368,-881,-1362,-1021,-1363]],[0,[-884,895,-1652,888,-1712,867]],[0,[-439,-967,-535,-930,-642,-949,-652,-959]],[0,[-47,60,-183,67,-449,66,-581,97]],[0,[-585,384,-1041,378]],[0,[339,2091,245,2137]],[0,[-2289,1546,-2350,1543]],[0,[-1853,871,-2082,873]],[0,[-1351,-201,-1441,-211]],[0,[-287,-1719,-430,-1721]],[0,[-804,-891,-989,-890,-1029,-883,-2350,-895]],[0,[-979,-1681,-2350,-1699]],[0,[-285,-2129,-749,-2139,-1151,-2130]],[0,[-358,-1234,-519,-1160,-578,-1148,-723,-1169,-756,-1181,-781,-1204,-809,-1251,-836,-1272,-856,-1277,-1090,-1283]],[0,[-1022,-1443,-2350,-1457]],[0,[-2051,-1775,-2350,-1780]],[0,[-1438,-479,-2350,-489]],[0,[-679,477,-1783,469]],[0,[-364,-651,-495,-640]],[0,[-851,-169,-1020,-168,-1046,-188,-1332,-189]],[0,[-581,97,-2350,74]],[0,[-1445,339,-1648,337,-1673,331]],[0,[23,-128,-292,-935,-284,-2350]],[0,[-1830,-2182,-2237,-2187]],[1,[276,49,-149,-1049,-142,-2350]],[1,[266,24,351,-15,435,-73,509,-151,559,-218,596,-286,623,-402,663,-732,701,-830,758,-924,828,-1009,900,-1075,969,-1126,1081,-1191,1236,-1250,1357,-1274,1649,-1292,1782,-1292,1888,-1271,2028,-1219,2106,-1168,2289,-1026]],[1,[276,49,392,-11,450,-53,549,-152,612,-270,642,-371,653,-439,663,-634,678,-707,714,-803,782,-912,857,-1003,980,-1108,1086,-1169,1152,-1198,1249,-1231,1350,-1251,1455,-1259,1762,-1256,1830,-1251,1958,-1216,2070,-1161,2290,-987]],[1,[2350,887,2203,753,2173,719,2136,649,2114,544,2117,-392,2138,-458,2231,-642,2264,-753]],[1,[2250,-753,2202,-613,2111,-444,2095,-362,2098,559,2108,614,2129,674,2162,732,2350,915]],[1,[2226,797,2350,915]],[0,[1221,-726,1207,-108,1191,-47,1168,-16,1e3,44,962,50,658,51,575,43,538,47,78,224,14,236]],[1,[-2350,-1279,-1824,-1264,-1309,-1278,-1132,-1298,-879,-1308,-732,-1333,-591,-1370,-497,-1383,1,-1395,72,-1414,178,-1471,221,-1511,261,-1570,307,-1675,480,-2014,514,-2087,542,-2168,547,-2261,528,-2350]],[0,[-749,-2139,-749,-2350]],[0,[480,-2014,611,-2196,678,-2248]],[0,[678,-2248,737,-2278,845,-2309,1105,-2314,867,-2283,678,-2248]],[0,[-582,-1384,-589,-1348]],[0,[-1759,-1791,-1825,-1790,-1835,-1780]],[0,[-1140,-2042,-1121,-2069,-1118,-2095,-1151,-2130]],[0,[-706,-120,-706,-271]],[0,[-198,99,-469,73]],[0,[435,-289,114,-1103,130,-1120]],[0,[-174,860,-105,955,-6,1060,49,1132,93,1219,125,1329,138,1454]],[0,[-111,1105,-65,1128,6,1247]],[0,[138,1454,59,1501,-50,1508,-70,1527,-61,1556,-22,1581,3,1605,11,1620,16,1667,-13,1710,-38,1727,-76,1769,-117,1903,-170,1945,-206,1950,-239,1934,-296,1881,-318,1881,-327,1894,-328,1920]],[0,[562,1743,214,1915,158,1990,117,2034,65,2060,35,2067,-11,2065,-47,2056,-95,2021,-133,1976,-144,1929]],[0,[701,-830,677,-800,595,-659,566,-627]],[0,[597,-111,593,-140,602,-176,643,-302,652,-370,653,-439]],[0,[597,-111,642,-96,658,-84,748,24,799,52]],[0,[1686,31,1677,297]],[0,[2111,-444,2350,-442]],[0,[2114,108,2350,110]],[0,[130,2330,148,2350]],[0,[-2332,982,-2328,955]],[0,[-2350,1884,-2297,1982]],[0,[-164,317,-472,314]],[0,[338,-1374,337,-1426]],[0,[600,-1129,599,-1374]],[0,[856,-1706,856,-1734,848,-1741,847,-1773]],[0,[1022,-1703,1023,-1669,1052,-1668]],[0,[-1756,1509,-1824,1510,-1844,1480,-1991,1577,-2175,1715]],[0,[1396,2314,1480,2310]],[0,[903,1317,916,1189]],[0,[910,1728,876,1651,881,1639,901,1631]],[0,[798,1342,841,1343]],[0,[591,1296,643,1273]],[0,[1016,586,1002,646]],[0,[1945,-955,1680,-957]],[0,[909,854,936,874]],[0,[1478,1982,1192,2214]],[0,[1956,330,2096,329]],[0,[1957,406,2095,406]],[0,[1677,297,1880,293]],[0,[871,660,885,649,899,558,919,490,877,460,860,466,836,514,822,573]],[0,[-582,-1384,-553,-1522,-443,-1610,-433,-1626,-428,-1654,-430,-1721]],[0,[407,-1942,468,-2209,485,-2243,515,-2280]],[0,[458,-2258,438,-2141,398,-1974,364,-1893]],[0,[804,608,857,611]],[0,[-365,-122,-377,-191]],[0,[493,-2295,467,-2318]],[0,[305,-1616,323,-1598]],[0,[-382,-991,-381,-1144,-389,-1207]],[0,[-2350,-1264,-2061,-1261,-1904,-1267]],[1,[968,-2336,1221,-2335,1353,-2323,1480,-2327,1722,-2350]],[1,[2250,-753,2202,-613,2111,-444,2095,-362,2098,559,2108,614,2129,674,2162,732,2350,915]],[0,[458,-2258,429,-2197,364,-1893]],[0,[515,-2280,540,-2303,573,-2319,621,-2333,826,-2337]],[0,[-1035,-70,-1051,1223]],[0,[-495,-640,-504,-654,-510,-683]],[1,[2350,-982,2063,-1199,1960,-1247,1832,-1284,1723,-1293,1425,-1282,1296,-1264,1236,-1250,1128,-1213,1010,-1152,924,-1093,828,-1009,758,-924,701,-830,663,-732,623,-402,596,-286,559,-218,479,-117,435,-73,351,-15,218,47,156,66,102,74,-651,128,-1400,131,-1512,159,-1590,196,-1679,264,-1959,642,-2350,1144]],[0,[-382,-991,-412,-1045]],[0,[-142,2038,-170,2232,-170,2268]],[0,[-105,2342,-130,2305,-170,2268,-269,2223,-339,2209]],[0,[713,2054,325,2242,285,2233,177,2236,94,2250,46,2265,-60,2311,-114,2350]],[0,[598,-352,439,-767]],[0,[623,-402,586,-294,549,-224,488,-147,378,-52,218,47]],[0,[749,-697,746,-735,767,-827,806,-941]],[0,[280,47,342,29]],[0,[562,1743,856,2350]],[0,[2350,-753,2004,-750]],[0,[2114,329,2270,329,2308,344,2350,344]],[0,[242,1774,196,1864,179,1959,194,2026,224,2098,279,2190,325,2242,361,2273,453,2315,526,2316,583,2304,787,2209]],[0,[245,1896,395,2208]],[0,[-250,736,-85,832,65,992,121,1063,181,1175,215,1286,240,1443,308,1569,427,1669,486,1779,761,2350]],[0,[1657,2099,1556,2117,1487,2101,1438,2107,1177,2315]],[0,[681,-1442,747,-1441]],[0,[662,-1027,731,-1091,976,-1380,1033,-1435,1066,-1478,1090,-1537,1109,-1803]],[0,[860,-1342,817,-1388]],[0,[1019,-1554,1027,-1562,1030,-1610]],[0,[1022,-1703,1023,-1669,1052,-1668]],[1,[712,-799,749,-864,830,-973,857,-1003,980,-1108,1086,-1169,1152,-1198,1249,-1231,1350,-1251,1455,-1259,1762,-1256,1830,-1251,1895,-1236,1984,-1205,2070,-1161,2290,-987]],[0,[1553,-2131,1552,-2201]],[0,[2289,-1076,2322,-1069,2350,-1040]],[0,[-2104,1424,-1901,1707]],[0,[-1753,1034,-1756,1582]],[0,[1267,2241,1280,2350]],[0,[846,1277,906,1282]],[0,[569,930,552,952,544,1010,543,1114,583,1244]],[0,[1916,-202,1914,-156,1734,-152]],[0,[-1022,-1443,-963,-1443,-965,-1679,-979,-1681]],[0,[1934,264,1880,235,1682,236]],[0,[894,476,867,534,850,658]],[0,[-1651,-1346,-2350,-1377]],[0,[-1686,-2319,-1652,-2336,-1654,-2350]],[0,[-515,-1363,-503,-1364]],[0,[-537,-1412,-546,-1470,-533,-1505,-497,-1523,-465,-1516,-448,-1486,-450,-1451,-474,-1430,-537,-1412]],[0,[2289,-944,2160,-943,2137,-953,2123,-966,2111,-1004,2118,-1028,2135,-1047,2170,-1059,2224,-1041]],[0,[2294,-830,2350,-830]],[0,[278,2350,196,2311,130,2330]],[0,[-1312,-17,-1312,18,-1340,22,-1312,25,-1311,61]],[0,[-2350,958,-2328,955]],[0,[296,-1596,305,-1616]],[0,[150,-1378,159,-1408,152,-1455,164,-1482]],[0,[1106,-1282,1113,-1300,1130,-1309,1221,-1311]],[0,[-849,-265,-849,-300,-817,-347,-816,-463]],[1,[1105,-2314,1220,-2305,1547,-2299,1882,-2316,2350,-2284]],[0,[-183,67,-168,164,-142,264,-179,366,-392,593,-550,671,-667,709,-705,731,-771,781,-884,895,-905,957,-915,1016,-921,1113,-977,1187,-1051,1223,-1452,1293,-1494,1312,-1536,1348,-1653,1481,-1756,1582,-1901,1707,-2350,2021]],[0,[515,-2280,547,-2261,598,-2246,678,-2248]],[0,[-526,-1362,-505,-1332,-437,-1266]],[0,[-1707,-1726,-1707,-1789]],[0,[-1631,-1725,-1707,-1726]],[0,[-468,-63,-809,-62,-852,-67]],[0,[-292,-935,-310,-939,-362,-971,-382,-991]],[0,[-294,-21,-468,-22]],[0,[-392,593,-394,612,-388,630,-250,736]],[0,[-250,736,-206,785,-186,822,-174,860]],[0,[637,1898,224,2098,70,2160,17,2172,-59,2172,-251,2143]],[0,[-2344,1698,-2211,1923]],[0,[-330,2049,-339,2209]],[0,[642,-740,678,-772]],[0,[231,1383,134,1386]],[0,[2115,-47,2350,-45]],[0,[2092,696,2093,904]],[0,[2116,559,2310,560,2325,556]],[0,[2290,634,1901,633,1836,685,1785,702,1724,701,1627,670]],[0,[-1857,1237,-2350,1236]],[0,[1507,2060,1556,2117]],[0,[925,-1705,1053,-1701,1058,-1767]],[0,[938,-1555,1019,-1554]],[0,[2272,-1078,2203,-1127]],[0,[-1773,882,-1751,905,-1753,999]],[0,[2350,473,2305,620,2290,634]],[0,[892,1565,895,1583]],[0,[816,1648,933,1892]],[0,[841,1343,896,1348,906,1356,898,1416,881,1421,846,1380,841,1343]],[0,[725,1294,721,1319,743,1358,798,1358]],[0,[665,1438,681,1437,688,1445,761,1600,784,1633,816,1648]],[0,[-100,1838,-111,1805,-138,1784,-223,1764,-256,1747,-275,1721,-288,1681,-287,1632,-261,1588,-209,1585,-174,1605,-126,1696,-38,1727]],[0,[-174,860,-206,822,-237,800]],[0,[-786,-265,-786,-452]],[0,[-328,-1433,-356,-1446,-478,-1530,-512,-1530,-543,-1506,-551,-1486,-555,-1463,-548,-1409]],[0,[-114,-176,-76,-192]],[0,[1013,467,1046,455]],[0,[835,1577,895,1583]],[0,[956,-2040,956,-2144]],[0,[591,1296,572,1257,584,1250]],[0,[262,-1744,280,-1668,305,-1616]],[0,[-382,-991,-383,-950,-376,-912,-347,-841]],[0,[2219,-519,2169,-519]],[0,[2219,-519,2198,-533,2191,-559]],[0,[2172,-620,2220,-753,2237,-783,2287,-830,2350,-856]],[0,[2111,-444,2172,-620]],[1,[1221,-1311,2350,-1305]],[1,[-2350,-1353,-1801,-1341,-1428,-1354,-1219,-1354,-1127,-1350,-1022,-1335,-879,-1337,-505,-1397,-2,-1409,89,-1455,158,-1515,186,-1541,255,-1647,407,-1942,506,-2113,525,-2175,530,-2229,528,-2285,510,-2350]],[0,[849,-2350,968,-2336,826,-2337]],[0,[-1035,-70,-1022,-1443,-1017,-1536,-1004,-1620]],[0,[-1073,-944,-1118,-945,-1136,-962,-1638,-967]],[0,[-503,-1364,213,-1373,783,-1373,820,-1389,895,-1452,920,-1489,934,-1523,938,-1555,919,-1805]],[0,[-1525,-1449,-1521,-1690]],[0,[-1014,-1884,-995,-2008,-993,-2132]],[0,[-1748,412,-1755,865]],[0,[568,724,520,605,610,567,656,531,695,513,730,512,798,537]],[0,[-197,-424,305,-619]],[0,[-261,457,-318,406,-473,402]],[0,[-6,1060,65,992]],[0,[124,1327,152,1321,140,1273]],[0,[-105,955,-111,1105,-123,1182,-117,1223,-98,1269]],[0,[342,29,367,34,382,51,384,75,372,92,349,99,324,96,284,71]],[0,[663,-268,797,-266]],[0,[731,-35,784,-35,798,-41]],[1,[1221,-726,1226,-915,1221,-1311]],[0,[1934,264,1918,-138]],[0,[1616,1251,1357,1481,1353,1516,1358,1815]],[0,[2116,-362,2350,-360]],[0,[2115,-280,2350,-278]],[0,[-1843,-808,-2350,-812]],[0,[164,-1482,307,-1675]],[0,[2203,-1127,2100,-1197,1975,-1253,1883,-1281,1782,-1292]],[0,[-2151,-80,-2155,736]],[0,[895,1583,911,1680,910,1728,916,1743]],[0,[1046,590,1038,659,1024,705,975,824,892,927,830,931,832,707,873,704]],[0,[843,1231,910,1238]],[0,[1652,1413,2240,1391]],[0,[-515,-1363,-537,-1412]],[0,[2288,-934,2166,-931,2143,-935,2123,-949,2112,-962,2101,-992,2077,-1117,2058,-1150,2014,-1192]],[0,[2286,-2274,2350,-2273]],[0,[178,-1412,158,-1442,164,-1482]],[0,[803,644,853,642]],[0,[911,521,1032,515]],[0,[515,-2280,493,-2295]],[0,[467,-2318,458,-2258]],[0,[-310,-1437,-288,-1447]],[0,[-491,-1571,-451,-1524,-375,-1468,-310,-1437]],[0,[782,-615,898,-628]],[0,[1137,-1535,1092,-1556]],[1,[-2350,-82,-852,-67,-797,-79,-163,-344,800,-715,867,-731,889,-726,1221,-726,1226,-915,1221,-1311,2350,-1305]],[0,[381,-1821,703,-1825,795,-1804,2350,-1799]],[1,[-2350,1178,-1943,653,-1714,341,-1658,276,-1582,214,-1509,179,-1409,154,-1333,149,-1245,154,-651,153,112,99,212,73,276,49,392,-11,450,-53,549,-152,612,-270,642,-371,653,-439,663,-634,678,-707,714,-803,749,-864,857,-1003,980,-1108,1086,-1169,1152,-1198,1249,-1231,1350,-1251,1455,-1259,1762,-1256,1830,-1251,1958,-1216,2070,-1161,2350,-943]],[1,[2350,887,2203,753,2173,719,2136,649,2114,544,2117,-392,2138,-458,2231,-642,2264,-753]],[1,[-2350,-82,-852,-67,-797,-79,-163,-344,89,-441,-149,-1049,-142,-2350]],[1,[-2350,-1279,-1824,-1264,-1309,-1278,-1132,-1298,-879,-1308,-732,-1333,-591,-1370,-497,-1383,1,-1395,72,-1414,178,-1471,221,-1511,261,-1570,307,-1675,480,-2014,514,-2087,542,-2168,547,-2261,528,-2350]],[0,[-1004,-1620,-958,-1928,-951,-2350]],[0,[826,-2337,612,-2346,574,-2340,536,-2324,493,-2295]],[0,[577,-1623,587,-2126]],[0,[-666,-1342,-589,-1348,-525,-1331,-468,-1283,-437,-1266]],[0,[-2342,-1943,-2341,-2024]],[1,[2350,-982,2063,-1199,1960,-1247,1832,-1284,1723,-1293,1425,-1282,1296,-1264,1236,-1250,1128,-1213,1010,-1152,924,-1093,828,-1009,758,-924,701,-830,663,-732,623,-402,596,-286,559,-218,479,-117,435,-73,351,-15,218,47,156,66,102,74,-651,128,-1400,131,-1512,159,-1590,196,-1679,264,-1959,642,-2350,1144]],[0,[-149,-1049,-358,-1054]],[0,[-117,-264,782,-615]],[0,[102,74,129,60,148,39,151,11,141,-10,66,-61,36,-95]],[0,[-988,894,-989,1089,-1e3,1113,-1023,1140,-1048,1156]],[0,[-243,1326,-98,1269,57,1235,93,1219]],[0,[32,1504,27,1567,11,1620]],[0,[748,-34,749,7]],[0,[748,24,745,182]],[0,[1880,293,1934,264,2290,266]],[0,[2114,187,2350,188]],[0,[2114,482,2290,482]],[0,[664,999,649,1030,652,1098,672,1182,725,1294,796,1294]],[0,[652,1098,698,1088,698,1067,705,1061,747,1061,752,1067,752,1107,746,1114,706,1114,698,1095,652,1098]],[0,[294,-992,293,-1373]],[0,[294,-1252,599,-1247,663,-1267,599,-1282,545,-1285,294,-1282]],[0,[681,-1442,663,-1443]],[0,[779,-1669,768,-1685,767,-1730,813,-1750]],[0,[834,-1370,860,-1342]],[0,[742,-1300,766,-1297]],[0,[955,-1555,954,-1510]],[0,[1221,-1311,1220,-1483,1193,-1521,1219,-1557,1246,-1567]],[0,[1188,-1163,1225,-1148]],[0,[-1441,-177,-1846,-175]],[0,[-1120,153,-1250,187,-1346,233,-1445,246,-1661,310,-1714,341]],[0,[1397,2350,1392,2142]],[0,[1468,2099,1481,2350]],[0,[886,1106,841,1116,840,1170,832,1176,792,1179,842,1188,845,1314]],[0,[895,593,1016,586,1081,592]],[0,[1046,455,1068,517,1081,592,1070,655]],[0,[838,1562,892,1565]],[0,[1046,590,1032,515,995,407]],[0,[1198,1861,1266,1806]],[0,[613,443,683,681]],[0,[-367,770,-237,800]],[0,[810,570,861,577]],[0,[-526,-1362,-515,-1363]],[0,[-1319,-1527,-1319,-1688]],[0,[2085,1076,2218,1078,2309,1097]],[0,[2172,-620,2140,-573,2128,-565,2091,-564,2062,-588]],[0,[2278,-841,2304,-881,2318,-887,2350,-889]],[1,[1105,-2314,1220,-2305,1547,-2299,1882,-2316,2350,-2284]],[0,[447,-2350,467,-2318]],[0,[-1067,-651,-1068,-854]],[0,[-738,-1949,-736,-2095]],[0,[-439,-967,-417,-1031]],[0,[2115,-125,2350,-122]],[0,[-389,-1207,-425,-1272,-483,-1323,-515,-1363]],[0,[-437,-1266,-414,-1235,-402,-1203,-399,-1165,-412,-1045]],[0,[-1630,-1789,-1707,-1789]],[0,[-1141,277,-1188,277]],[0,[-297,164,-296,316]],[0,[-288,1681,-219,1676,-126,1696]],[0,[-95,2021,-142,2038,-257,2055,-330,2049]],[0,[-328,1920,-342,2036,-330,2049,-279,2060,-259,2080,-251,2143,-263,2176,-280,2192,-294,2201,-349,2210,-356,2216,-360,2275,-351,2312,-340,2324,-228,2350]],[0,[314,1563,232,1628,165,1724,112,1835,78,1951,65,2060,70,2160,94,2250,137,2350]],[0,[46,2265,37,2350]],[0,[959,-1,936,-2]],[0,[1916,-202,2350,-200]],[0,[672,1182,711,1172,755,1173,757,1237,734,1237,702,1248]],[0,[178,-1412,233,-1501]],[0,[207,-1124,221,-1043,244,-994]],[1,[701,-830,758,-924,828,-1009,900,-1075,969,-1126,1128,-1213,1236,-1250,1357,-1274,1425,-1282,1723,-1293,1782,-1292,1888,-1271,2003,-1230,2063,-1199,2289,-1026]],[0,[1226,-915,1423,-710]],[0,[2237,-1175,2234,-1138,2223,-1128,2203,-1127]],[0,[-829,-696,-835,-662]],[0,[-1116,126,-1444,89,-1541,139,-1629,199,-1679,264]],[0,[-88,791,-177,776]],[0,[-700,-463,-704,-521,-689,-539,-678,-532]],[0,[503,-1725,504,-2025]],[0,[-781,-1403,-791,-1419,-849,-1397]],[0,[-234,-1386,-304,-1380,-349,-1369,-389,-1334,-403,-1305,-402,-1268,-389,-1207]],[0,[-537,-1412,-548,-1409]],[0,[1310,-2302,1606,-2285,1967,-2284]],[1,[876,-917,880,-1080,896,-1135,912,-1166,950,-1213,999,-1250,1054,-1273,1115,-1283,1557,-1272,1762,-1273,1824,-1267,1901,-1251,1985,-1223,2064,-1179,2350,-961]],[0,[520,605,418,647]],[0,[665,1438,651,1420,591,1296]],[0,[-271,-1424,-328,-1433]],[0,[-410,-946,-417,-1031]],[0,[1032,-2144,1032,-2039]],[0,[2288,-1170,2259,-1163,2237,-1175]],[1,[-2350,1178,-1943,653,-1714,341,-1658,276,-1582,214,-1509,179,-1409,154,-1333,149,-1245,154,-651,153,112,99,212,73,276,49,392,-11,450,-53,549,-152,612,-270,642,-371,653,-439,663,-634,678,-707,714,-803,749,-864,857,-1003,980,-1108,1086,-1169,1152,-1198,1249,-1231,1350,-1251,1455,-1259,1762,-1256,1830,-1251,1958,-1216,2070,-1161,2350,-943]],[1,[-2350,-1353,-1801,-1341,-1428,-1354,-1219,-1354,-1127,-1350,-1022,-1335,-879,-1337,-505,-1397,-2,-1409,89,-1455,158,-1515,186,-1541,255,-1647,407,-1942,506,-2113,525,-2175,530,-2229,528,-2285,510,-2350]],[0,[898,52,893,106,832,256,825,292,838,427,798,537,784,596,785,1017,799,1394]],[0,[662,-1027,731,-1091,976,-1380,1033,-1435,1081,-1505,1092,-1556,1109,-1803,1108,-2040]],[0,[793,-2001,798,-2144]],[0,[-544,-2092,-611,-2094]],[0,[-417,-1031,-412,-1045]],[1,[2289,-1026,2284,-2350]],[0,[-328,-1433,-537,-1412]],[0,[70,-1680,71,-1723]],[0,[-1031,-1605,-2040,-1616]],[0,[-1004,-1620,-1034,-1685]],[0,[1686,31,2350,32]],[0,[717,510,691,417]],[0,[-706,-120,-706,-271]],[0,[-261,-167,-324,-134,-365,-122,-465,-120]],[0,[-413,-238,-396,-211,-310,-122,-296,-81,-295,66]],[0,[-771,781,-710,749,-653,730,-600,730,-466,752]],[0,[-174,860,-201,1019,-214,1186,-259,1394,-241,1420,-207,1423,-11,1342,48,1330,125,1329]],[0,[-239,1934,-253,1990,-257,2055]],[0,[447,-6,473,-15,596,-16]],[0,[342,29,355,29,475,71]],[0,[885,-821,1224,-821]],[0,[2219,-519,2350,-520]],[0,[2290,-675,2350,-675]],[0,[1705,1232,1644,1231,1616,1251]],[0,[510,2152,583,2304]],[0,[364,-1893,268,-1709,184,-1601]],[0,[412,-1525,663,-1525]],[0,[560,-1479,555,-1525]],[0,[766,-1297,786,-1284,830,-1320]],[0,[972,-1452,902,-1383]],[0,[1845,-1643,1845,-2262]],[0,[1846,-1406,1845,-1643]],[0,[-1435,-803,-1639,-806]],[0,[-1239,-424,-1429,-427,-1447,-395,-2253,-407]],[0,[1672,-2350,1610,-2339]],[0,[-1277,-71,-1275,-188]],[0,[-1746,-76,-1751,298]],[0,[846,1277,845,1314,903,1317,925,1134,921,1118,901,1105,841,1116,840,1170,832,1176,792,1179,842,1188,846,1277]],[0,[886,1106,841,1116,840,1170,832,1176,792,1179,842,1188,845,1314]],[0,[832,707,873,704,921,710,965,688,1024,705]],[0,[1016,586,1002,646]],[0,[899,558,1040,549]],[0,[1266,1806,1358,1815]],[0,[543,1114,501,1032,544,1010]],[0,[504,-1374,505,-1089,497,-1009]],[0,[1955,484,2095,482]],[0,[2093,904,2085,1076,2083,1398,2096,1679,2126,1755,2350,1960]],[0,[1722,-1210,1958,-1211]],[0,[150,-1378,178,-1412]],[0,[467,-2350,467,-2318]],[0,[-879,-1308,-666,-1342]],[0,[799,381,492,481,485,505,520,605]],[0,[838,427,893,425,889,375]],[0,[501,1032,489,1029,470,988]],[0,[184,-1601,115,-1533,37,-1473,10,-1453,-41,-1433,-83,-1424,-271,-1424]],[0,[-310,-1437,-271,-1424]],[0,[-284,-912,-317,-926,-331,-952]],[1,[968,-2336,1221,-2335,1353,-2323,1480,-2327,1722,-2350]],[1,[712,-799,662,-939,666,-2350]],[0,[-611,-1949,-611,-2094]],[0,[-666,-1342,-593,-1357,-526,-1362]],[0,[-652,-959,-638,-1045,-590,-1103,-578,-1148,-576,-1185,-605,-1275,-589,-1348]],[0,[150,-1378,139,-1371,147,-1525,150,-1540,184,-1601]],[0,[-1760,-1731,-1835,-1731]],[0,[-1148,1146,-1249,1146]],[0,[-364,-651,-311,-656,-297,-673]],[0,[-569,667,-552,696,-528,720,-466,752]],[0,[-367,770,-177,776]],[0,[16,1667,83,1686,165,1724,242,1774,284,1808,321,1858,472,2171,538,2350]],[0,[798,-41,805,-47,855,-47]],[0,[1358,1815,1427,1814,1455,1846,1481,1902,1478,1982]],[0,[2005,109,2097,108]],[0,[2241,785,1790,1145,1705,1232,1666,1324,1652,1413,1670,1864,1671,2e3,1657,2099,1670,2350]],[0,[2114,406,2281,405,2299,420,2350,420]],[0,[2116,559,2310,560,2325,556]],[0,[1220,-1405,2350,-1402]],[0,[233,-1501,257,-1531,279,-1573,363,-1785]],[0,[766,-1297,779,-1307,780,-1335]],[0,[955,-1704,956,-1753,961,-1758,988,-1758]],[0,[-1107,-761,-1435,-764]],[0,[1477,2257,1556,2117]],[0,[807,1116,841,1116]],[0,[898,1455,892,1565]],[0,[1028,395,1046,455]],[0,[665,1438,749,1397,799,1394]],[0,[871,660,874,738,886,764,891,803,909,829,909,854]],[0,[380,785,717,669,780,660,871,660]],[0,[1955,558,2098,559]],[0,[-574,-174,-574,-392,-631,-455,-700,-463,-816,-463,-828,-473,-835,-505,-826,-612,-835,-662]],[0,[-470,160,-212,121]],[0,[-466,752,-367,770]],[0,[909,854,871,893,833,896]],[0,[-548,-1409,-713,-1363]],[0,[-548,-1409,-526,-1362]],[0,[-328,-1433,-310,-1437]],[0,[-1237,0,-1285,0]],[0,[1e3,520,972,458]],[0,[508,863,474,884,392,814,368,757,354,763]],[0,[493,-2295,458,-2258]],[0,[233,-1501,202,-1435,213,-1373,178,-1412]],[0,[-849,-265,-849,-300,-817,-347,-816,-463]]],buildings:[[21,[231,245,195,327,215,336,205,358,132,326,129,333,15,282,10,269,18,251,40,248,93,128,185,95,216,179,209,193,228,202,221,218]],[20,[-116,562,-124,604,-117,606,-114,581,-107,584,-104,573,-76,577,-77,586,-65,587,-67,604,-54,599,-63,592,-53,579,-31,596,-23,592,-15,612,-13,606,11,600,-8,612,-7,634,-13,650,4,663,12,664,13,657,34,660,32,675,42,684,39,700,-14,697,-17,687,-24,694,-33,686,-27,678,-39,676,-40,690,-19,706,-27,715,-47,699,-78,708,-83,695,-71,691,-64,656,-75,655,-107,667,-102,672,-111,734,-141,729,-138,702,-155,715,-175,710,-200,718,-260,705,-261,679,-250,646,-199,584,-178,585,-179,592,-186,592,-190,616,-181,617,-175,572,-166,572,-165,564,-158,565,-158,573,-143,579,-141,565,-124,568,-123,560]],[12,[1730,102,1887,101,1887,92,1912,92,1913,232,1888,232,1888,223,1707,232,1706,94,1730,93]],[12,[1149,47,1171,46,1188,18,1209,48,1235,39,1247,78,1214,88,1216,111,1173,122,1169,108,1147,114,1138,123,1151,118,1155,130,1036,168,1017,95,1053,113,1058,98,1049,70,1037,71,1035,89,1015,79,1010,57,1174,6,1167,41]],[14,[1189,-232,1186,-141,1168,-127,1166,-42,1116,-5,989,36,971,17,978,2,1111,-51,1118,-234]],[19,[76,726,118,811,58,867,70,880,42,905,31,893,15,908,-36,854,-37,847,-40,850,-75,812,-4,745,6,756,-3,764,20,784,27,777,24,773]],[32,[610,65,674,80,675,102,663,102,663,132,671,132,671,146,663,146,663,178,674,178,674,201,610,216,543,200,533,144,542,80,561,80]],[17,[1081,-1121,1081,-1113,1091,-1114,1091,-1068,1084,-1068,1084,-1057,1050,-1057,1047,-1053,1048,-1041,1089,-1041,1089,-1020,1051,-1020,1048,-998,1088,-998,1087,-974,1049,-974,1046,-947,1058,-953,1086,-951,1085,-930,1038,-930,1037,-943,1023,-942,1023,-929,954,-930,954,-950,989,-950,989,-972,951,-973,951,-993,989,-992,988,-1017,950,-1017,950,-1037,987,-1035,990,-1054,978,-1058,959,-1048,954,-1052,958,-1060,966,-1060,966,-1066,1001,-1068,1001,-1077,1027,-1077,1033,-1109,1070,-1113,1070,-1120]],[16,[-238,-151,-203,-116,-199,-94,-211,-82,-227,-84,-227,-69,-198,-69,-196,-11,-177,-11,-175,-3,-164,0,-169,46,-271,46,-271,35,-278,35,-279,-2,-271,-2,-270,-69,-238,-69,-237,-84,-246,-84,-250,-94,-253,-87,-279,-87,-292,-135,-259,-143,-262,-146,-255,-152]],[11,[1757,-118,1878,-117,1878,-127,1893,-127,1892,-17,1756,-26,1741,-18,1742,-127,1757,-127]],[16,[-591,-919,-588,-914,-568,-918,-566,-909,-555,-913,-514,-807,-532,-800,-527,-792,-506,-800,-503,-792,-598,-758,-595,-749,-609,-744,-648,-846,-641,-849,-646,-863,-605,-875,-609,-887,-620,-883,-632,-913]],[21,[359,662,357,657,400,642,412,675,353,696,348,681,356,678,353,669,357,668,343,663,343,671,331,677,319,699,323,706,306,714,272,699,255,655,266,617,272,619,279,604,286,608,298,567,302,569,320,534,349,529,346,517,355,514,375,563,332,577,335,583,330,595,324,593,350,644,343,655]],[11,[-1804,-878,-1808,-832,-1783,-832,-1783,-823,-1777,-864,-1783,-878,-1754,-878,-1754,-823,-1729,-832,-1735,-878,-1708,-878,-1708,-822,-1716,-818,-1707,-818,-1707,-743,-1719,-743,-1726,-818,-1726,-741,-1834,-741,-1833,-772,-1784,-764,-1784,-783,-1833,-779,-1833,-806,-1783,-806,-1783,-818,-1832,-822,-1832,-878]],[6,[-533,-1139,-535,-1144,-521,-1152,-455,-1182,-440,-1188,-429,-1184,-426,-1162,-456,-1152,-450,-1128,-432,-1131,-426,-1116,-431,-1114,-429,-1109,-444,-1102,-435,-1095,-437,-1088,-433,-1087,-441,-1062,-437,-1060,-446,-1006,-443,-990,-494,-972,-527,-1056,-491,-1068,-493,-1083,-459,-1092,-476,-1147,-480,-1152,-531,-1133,-513,-1077,-540,-1067,-550,-1089,-531,-1092,-538,-1110,-554,-1107,-563,-1129]],[5,[-1266,-1740,-1270,-1706,-1413,-1706,-1412,-1726,-1339,-1725,-1329,-1737,-1439,-1739,-1441,-1723,-1471,-1724,-1465,-1821,-1442,-1821,-1439,-1743,-1404,-1751,-1407,-1782,-1338,-1790,-1397,-1794,-1397,-1817,-1339,-1817,-1339,-1806,-1296,-1804,-1302,-1756,-1293,-1756,-1293,-1741,-1342,-1741]],[7,[-1043,-387,-1044,-281,-1104,-282,-1104,-291,-1110,-291,-1109,-297,-1104,-297,-1103,-318,-1111,-318,-1112,-280,-1139,-284,-1139,-280,-1152,-280,-1149,-369,-1131,-369,-1131,-395,-1052,-394]],[10,[1222,-2026,1218,-1894,1128,-1893,1123,-2009,1145,-2025]],[13,[482,162,358,215,330,142,469,88,484,126]],[32,[982,-102,1009,-75,1017,-85,1011,-89,1017,-97,1023,-92,1030,-100,1085,-98,1085,-92,1078,-92,1077,-59,1067,-48,993,-20,973,-41,959,-27,967,-18,958,-8,953,-13,949,-10,943,36,914,36,910,-20,918,-20,912,-30,930,-47,952,-47,953,-85,964,-100]],[6,[489,-207,485,-219,477,-216,482,-202,475,-199,481,-181,448,-133,411,-128,380,-204,375,-202,366,-236,444,-265,441,-258,451,-231,510,-250,501,-283,492,-280,491,-284,499,-287,513,-281,529,-241,524,-239,526,-233,512,-228,515,-219,508,-210]],[14,[1714,-1954,1712,-1897,1625,-1896,1625,-1909,1591,-1909,1592,-1894,1509,-1891,1517,-1916,1509,-1921,1536,-1921,1536,-1913,1565,-1920,1530,-1925,1529,-1952]],[6,[-1867,-479,-1862,-418,-2048,-421,-2049,-481]],[12,[-352,-732,-332,-680,-342,-676,-331,-648,-325,-650,-321,-640,-466,-631,-485,-680,-437,-692,-439,-698]],[6,[858,74,854,88,861,88,861,102,854,108,847,142,761,143,730,133,727,54,773,59,778,97,784,97,794,54,817,54,845,62]],[10,[900,-2014,899,-1981,850,-1981,853,-1936,901,-1936,901,-1830,844,-1827,846,-1981,808,-1981,808,-2014]],[9,[-1766,751,-1759,842,-1773,846,-1762,849,-1801,892,-1802,850,-1784,842,-1811,842,-1803,893,-1841,930,-1837,761]],[26,[466,485,507,595,419,628,384,535,397,530,389,509,417,499,422,513,443,505,439,496]],[14,[606,464,630,536,604,554,592,537,604,528,600,520,584,526,597,562,526,588,501,512,496,514,487,488,525,475,534,502,595,481,601,487,593,468]],[27,[93,-243,146,-261,202,-117,149,-97,138,-126,131,-121,123,-141,130,-144]],[6,[348,-1060,339,-1060,339,-1054,332,-1054,335,-1059,326,-1059,326,-1055,320,-1059,311,-1051,300,-1051,300,-1041,338,-1038,286,-1038,287,-1127,385,-1127,397,-1121,398,-1041,364,-1036,364,-1043,355,-1043,355,-1037,341,-1037]],[20,[1149,-449,1155,-468,1168,-452,1197,-453,1195,-361,1160,-360,1157,-392,1146,-391,1147,-362,1117,-361,1119,-514,1164,-515,1163,-500,1151,-500]],[32,[475,288,498,347,473,356,470,347,431,363,424,344,416,347,420,358,380,373,377,366,370,369,375,381,336,393,317,344,375,330,370,318,393,309,398,324,414,318,412,313]],[6,[-948,-14,-877,-16,-859,-10,-862,79,-949,76]],[14,[796,386,800,399,805,399,808,433,794,481,799,483,786,516,717,488,696,416]],[10,[-912,-880,-912,-845,-918,-845,-914,-812,-938,-812,-938,-822,-945,-822,-942,-763,-964,-763,-964,-769,-1010,-766,-1010,-812,-948,-813,-949,-822,-969,-822,-969,-816,-1007,-816,-1007,-845,-987,-842,-987,-853,-1009,-853,-1009,-876]],[36,[1562,1891,1421,2007,1394,1974,1534,1857]],[25,[500,604,541,707,471,732,430,630,438,627,441,635,475,622,472,614,484,610,487,617,496,613,493,606]],[12,[1385,-215,1389,-105,1380,-72,1327,-111,1325,-197,1335,-231,1344,-215]],[17,[-1120,-417,-1169,-446,-1088,-559,-1043,-527]],[26,[462,-854,483,-801,449,-788,440,-807,433,-804,442,-782,389,-762,367,-760,356,-780,351,-778,341,-809]],[22,[35,-304,42,-285,32,-279,48,-285,60,-252,53,-249,57,-240,62,-242,71,-220,79,-223,84,-207,19,-182,-23,-281,-22,-286]],[16,[439,-727,451,-729,465,-698,452,-694,480,-617,429,-595,420,-617,439,-625,411,-701,444,-716,380,-692,371,-726,432,-750]],[22,[1003,-702,1003,-545,997,-536,933,-538,934,-544,928,-544,923,-591,947,-591,946,-575,953,-556,983,-558,984,-590,967,-591,966,-662,983,-663,983,-685,981,-689,965,-689,962,-711,993,-711]],[6,[-1762,906,-1765,1017,-1840,1017,-1840,965,-1829,948,-1772,896]],[10,[1250,-50,1293,-38,1293,-19,1331,-20,1351,-3,1314,38,1305,66,1293,49,1283,57,1275,48,1288,36,1299,42,1291,22,1273,31,1260,14,1242,14,1230,-30]],[31,[1123,-810,1118,-771,1121,-739,1027,-740,1028,-811]],[32,[1005,-811,1007,-739,913,-737,916,-770,910,-809]],[13,[346,-715,367,-663,359,-661,401,-576,349,-557,335,-592,352,-598,325,-665,308,-659,294,-695]],[8,[1345,-1557,1345,-1496,1239,-1496,1239,-1557]],[6,[1008,-1948,990,-1830,942,-1830,942,-1870,969,-1870,968,-1889,935,-1878,943,-1947]],[10,[-597,-153,-596,-146,-591,-146,-593,-77,-623,-78,-624,-101,-610,-101,-604,-114,-598,-114,-598,-120,-605,-122,-628,-122,-628,-115,-642,-114,-645,-96,-629,-90,-629,-78,-659,-78,-659,-109,-662,-78,-756,-80,-756,-87]],[8,[1836,-1416,1735,-1415,1734,-1474,1836,-1475]],[10,[1735,-1396,1839,-1395,1839,-1338,1735,-1337]],[7,[-1757,-224,-1752,-144,-1823,-134,-1825,-223]],[7,[-555,-1943,-555,-1857,-627,-1858,-627,-1943]],[9,[2008,771,2029,760,2032,797,2007,798,1987,890,1949,881,1968,798,1959,798,1960,760,2008,760]],[12,[-927,-250,-931,-221,-938,-224,-938,-234,-947,-235,-946,-182,-1019,-181,-1019,-256,-947,-256,-947,-250]],[16,[1592,-1708,1592,-1653,1488,-1655,1488,-1701,1499,-1710]],[10,[-695,-1573,-694,-1490,-772,-1489,-772,-1511,-761,-1511,-761,-1573]],[6,[543,-1161,533,-1157,582,-1162,582,-1141,512,-1140,507,-1248,585,-1243,586,-1198,523,-1197,523,-1165]],[6,[582,-1296,502,-1303,503,-1371,585,-1368]],[10,[-343,-3,-350,1,-350,49,-452,45,-452,-6]],[10,[593,-496,609,-466,492,-421,468,-478,537,-506,546,-483,500,-464,509,-441,587,-472,585,-478,579,-476,564,-515,598,-529,608,-501]],[16,[1597,1657,1616,1680,1479,1792,1459,1769]],[5,[338,-244,348,-209,212,-160,200,-190,277,-220,282,-218,285,-223]],[81,[4,-358,10,-342,20,-346,24,-334,-37,-312,-46,-339,-91,-321,-84,-302,-89,-292,-105,-286,-115,-290,-130,-333,-126,-341,-100,-344,-92,-325,-40,-346,-56,-369,-13,-385,4,-374,10,-361]],[14,[-391,-809,-370,-752,-416,-734,-421,-748,-467,-724,-482,-765,-465,-771,-468,-777,-457,-782,-455,-771,-433,-779,-438,-794]],[13,[630,-763,544,-730,539,-752,524,-782,610,-815]],[9,[1487,-1873,1539,-1873,1530,-1832,1542,-1819,1555,-1842,1575,-1842,1558,-1846,1562,-1873,1589,-1873,1590,-1815,1487,-1812,1487,-1841,1507,-1845,1487,-1845]],[8,[1592,-1772,1510,-1767,1572,-1761,1572,-1742,1487,-1733,1487,-1794,1592,-1791]],[6,[-1784,-451,-1765,-450,-1765,-434,-1726,-432,-1726,-422,-1675,-421,-1675,-411,-1845,-413,-1846,-475,-1797,-472,-1797,-459,-1819,-459,-1819,-435,-1791,-434]],[14,[489,-1292,421,-1291,420,-1364,488,-1365]],[7,[-743,-657,-739,-629,-744,-623,-786,-628,-786,-552,-819,-551,-817,-647,-808,-647,-807,-659]],[6,[-848,-457,-848,-410,-854,-411,-856,-395,-849,-395,-851,-378,-859,-350,-864,-346,-899,-354,-891,-463,-868,-466]],[5,[-1608,-535,-1608,-519,-1479,-517,-1480,-488,-1631,-490,-1631,-519,-1617,-519,-1617,-535]],[34,[191,-469,252,-488,274,-433,271,-427,215,-405,209,-407,187,-462]],[6,[-1738,-560,-1655,-558,-1657,-492,-1737,-492]],[12,[450,-1629,485,-1603,463,-1582,442,-1604,453,-1615,439,-1623,397,-1574,388,-1583,421,-1616,376,-1669,402,-1694,456,-1640]],[6,[-1561,-105,-1630,-101,-1625,-125,-1594,-125,-1594,-141,-1626,-140,-1633,-163,-1627,-153,-1627,-165,-1536,-159,-1536,-139,-1567,-139,-1546,-127,-1546,-117,-1561,-120]],[35,[636,561,676,662,614,685,610,675,638,664,606,654,601,646,609,627,632,635,651,628,636,586,582,606,577,590,633,570]],[14,[-592,-377,-594,-363,-599,-363,-599,-326,-591,-326,-591,-273,-599,-273,-600,-243,-595,-243,-590,-224,-596,-220,-615,-226,-621,-220,-625,-227,-618,-230,-618,-241,-611,-241,-611,-249,-614,-263,-622,-263,-622,-272,-632,-272,-637,-278,-628,-307,-636,-311,-639,-320,-632,-332,-623,-332,-623,-341,-615,-341,-611,-348,-610,-360,-620,-363,-622,-378]],[6,[447,761,390,780,366,711,423,691]],[22,[-767,-258,-721,-258,-722,-174,-740,-174,-740,-164,-769,-164,-775,-191,-769,-195,-774,-230,-769,-233,-773,-233,-775,-247]],[6,[-714,-1683,-703,-1619,-764,-1607,-771,-1677]],[6,[-337,343,-336,358,-360,358,-360,333,-354,333,-354,327,-334,327,-334,320,-239,320,-239,347,-229,347,-229,353,-257,359,-257,368,-265,368,-265,358,-335,359,-335,353,-320,352,-321,343]],[6,[-1372,-531,-1364,-478,-1402,-474,-1402,-435,-1427,-435,-1428,-531]],[6,[715,-46,686,-50,687,-81,672,-83,672,-75,650,-76,624,-85,625,-117,699,-115,719,-108,724,-96,716,-77]],[6,[837,-1641,837,-1612,826,-1612,826,-1594,803,-1595,803,-1583,848,-1592,848,-1569,810,-1569,810,-1579,803,-1579,808,-1566,789,-1563,777,-1574,791,-1590,750,-1593,753,-1607,814,-1605,812,-1621,763,-1620,763,-1641]],[11,[-1661,751,-1668,812,-1736,806,-1735,750]],[15,[-41,-502,-102,-475,-126,-536,-64,-560]],[14,[-55,-778,-115,-755,-139,-816,-79,-839]],[20,[601,-558,541,-535,518,-596,578,-618]],[37,[330,208,273,230,249,167,306,145]],[9,[-1705,355,-1700,432,-1667,426,-1658,447,-1737,459,-1738,395]],[15,[687,426,708,495,645,514,629,461,638,458,633,442]],[7,[1314,-1398,1314,-1353,1269,-1347,1333,-1337,1238,-1338,1239,-1397,1245,-1380,1269,-1380,1269,-1398]],[25,[1200,-747,1141,-743,1143,-811,1202,-810]],[10,[-1210,487,-1206,518,-1194,515,-1193,487,-1151,488,-1158,557,-1179,557,-1177,534,-1190,534,-1191,558,-1233,552,-1232,486]],[76,[-118,-443,-92,-386,-151,-363,-174,-422]],[41,[14,-611,-53,-589,-65,-621,-38,-631,-47,-666,-12,-680]],[6,[-922,-1723,-917,-1620,-949,-1615,-954,-1718]],[38,[149,-735,174,-677,116,-655,92,-713]],[7,[1411,-679,1407,-558,1389,-546,1393,-538,1382,-545,1389,-554,1377,-554,1381,-672]],[7,[-1199,-592,-1200,-545,-1261,-544,-1260,-618,-1229,-617,-1223,-593]],[9,[740,-422,686,-401,679,-404,667,-451,726,-477,745,-429,738,-426]],[9,[-110,-918,-88,-860,-147,-838,-170,-896,-143,-906,-132,-877,-139,-907]],[6,[1897,-229,1888,-197,1853,-197,1851,-185,1834,-181,1830,-251,1890,-253]],[6,[2024,-581,2024,-527,1956,-527,1957,-582]],[15,[740,697,746,898,728,898,729,794,725,794,721,759,720,697]],[19,[-181,-292,-139,-249,-134,-252,-112,-219,-104,-224,-88,-195,-125,-182,-145,-201,-154,-219,-138,-223,-201,-282]],[9,[27,-771,41,-770,58,-730,44,-724,37,-742,29,-739,31,-734,37,-737,43,-723,30,-718,13,-759,21,-765,0,-757,12,-759,30,-716,0,-703,-18,-746,-5,-755,-21,-748,-26,-760,35,-785,39,-775]],[6,[781,-86,780,-66,791,-64,787,-46,721,-55,723,-92,745,-89,753,-100,743,-100,746,-113,798,-104,791,-84]],[68,[-166,-805,-150,-773,-154,-771,-145,-746,-199,-727,-220,-786]],[5,[1910,-1397,1915,-1366,1915,-1394,1960,-1395,1960,-1377,1930,-1377,1930,-1336,1882,-1335,1882,-1351,1857,-1359,1854,-1386,1881,-1386,1882,-1370,1895,-1364,1898,-1396]],[19,[1628,-490,1667,-495,1664,-405,1640,-406,1643,-479,1628,-479,1627,-443,1611,-443,1613,-520,1629,-519]],[15,[-551,-976,-548,-968,-563,-962,-566,-969,-603,-954,-611,-962,-623,-1005,-567,-1027,-547,-978]],[60,[-191,-633,-245,-612,-267,-669,-212,-690]],[7,[-1782,671,-1781,704,-1763,704,-1763,726,-1828,727,-1829,714,-1839,714,-1839,671]],[6,[-1865,20,-1896,21,-1900,-20,-1910,-1,-1924,-1,-1925,-42,-1901,-41,-1895,-62,-1860,-66,-1860,-57,-1878,-57,-1879,-41,-1857,-41,-1858,-19,-1874,-19]],[36,[-138,-681,-123,-672,-118,-659,-166,-641,-188,-700,-135,-720,-127,-717,-117,-689]],[87,[109,-340,138,-283,94,-265,92,-272,79,-267,64,-306,72,-317,69,-324]],[15,[716,525,733,581,673,600,655,544]],[6,[-916,-135,-912,-86,-956,-90,-952,-143,-957,-143,-957,-169,-928,-168,-928,-161,-903,-155,-903,-138]],[6,[372,-1224,395,-1220,396,-1143,313,-1142,319,-1165,378,-1164,368,-1169]],[6,[-145,-1168,-145,-1187,-145,-1224,-141,-1234,-91,-1233,-95,-1168]],[6,[-1922,-532,-1922,-523,-1858,-523,-1858,-496,-1978,-497,-1977,-524]],[7,[-1219,658,-1142,661,-1149,723,-1201,723,-1195,661,-1206,661,-1205,684,-1218,684]],[9,[-135,847,-110,886,-84,859,-58,885,-95,924,-103,925,-144,883,-155,852]],[16,[-406,-628,-405,-589,-450,-588,-453,-612,-453,-588,-496,-586,-497,-625]],[7,[1398,1824,1449,1856,1401,1897,1364,1841]],[6,[961,-158,963,-175,945,-177,944,-191,947,-200,962,-201,961,-211,946,-214,946,-225,985,-227,989,-233,989,-225,982,-225,981,-208,982,-187,989,-187,989,-130,951,-132,952,-153,970,-154,970,-158]],[4,[493,1953,437,1854,461,1834,503,1927,507,1946]],[6,[1361,-1399,1451,-1397,1445,-1371,1413,-1370,1419,-1341,1362,-1339,1362,-1351,1383,-1346,1382,-1394]],[11,[1641,-1841,1715,-1840,1715,-1813,1625,-1812,1619,-1876,1641,-1875]],[4,[-1007,-341,-1008,-295,-861,-293,-862,-278,-1024,-280,-1023,-341]],[7,[-1681,-926,-1681,-905,-1830,-906,-1829,-928]],[8,[-1078,-1185,-1078,-1172,-1047,-1172,-1047,-1137,-1121,-1137,-1122,-1184]],[13,[-1722,917,-1720,1005,-1705,1005,-1706,960,-1681,959,-1683,1017,-1738,1017,-1739,917]],[85,[196,-371,217,-317,162,-296,156,-325,150,-327,162,-358]],[8,[1787,1202,1803,1224,1821,1211,1832,1225,1784,1261,1773,1247,1753,1261,1744,1249,1764,1234,1750,1214,1790,1184,1798,1194]],[5,[1239,-1842,1346,-1841,1345,-1813,1239,-1812]],[17,[-996,396,-988,400,-989,395,-955,396,-955,416,-965,416,-966,410,-968,419,-956,420,-956,434,-974,434,-971,421,-976,418,-996,419,-996,437,-1001,437,-995,440,-995,463,-1030,462,-1029,448,-1020,448,-1023,419,-1016,418,-1021,417,-1020,410,-1029,411,-1029,395]],[12,[-730,-419,-730,-393,-735,-393,-736,-383,-723,-374,-718,-349,-725,-349,-724,-338,-736,-328,-754,-327,-765,-339,-769,-363,-753,-383,-757,-419]],[18,[1096,-345,1095,-250,1062,-251,1063,-345]],[8,[1894,1423,1895,1452,1793,1454,1792,1425]],[5,[-1855,-739,-1931,-735,-1946,-770,-1855,-770]],[17,[-493,608,-493,615,-509,615,-509,626,-519,626,-519,633,-528,633,-527,639,-566,640,-571,635,-570,595,-565,595,-565,588,-514,589,-509,608]],[10,[377,-904,399,-849,376,-840,371,-853,345,-838,342,-845,333,-842,323,-854,328,-856,324,-866,333,-869,331,-876,345,-881,341,-890]],[10,[-77,480,-79,492,-65,493,-71,544,-122,538,-116,487,-102,488,-101,477]],[8,[-474,-1810,-474,-1785,-469,-1810,-442,-1810,-454,-1752,-493,-1753,-493,-1772,-468,-1779,-524,-1784,-515,-1792,-524,-1810]],[5,[1057,-475,1055,-396,1048,-392,1048,-385,1038,-385,1038,-368,1047,-369,1047,-362,1025,-362,1026,-391,1036,-391,1036,-401,1025,-401,1026,-476]],[5,[-1398,-418,-1400,-321,-1430,-322,-1428,-419]],[82,[23,-815,-28,-795,-47,-844,4,-864]],[10,[280,-407,303,-347,298,-345,293,-357,270,-347,265,-359,237,-348,222,-383]],[7,[2006,-668,2014,-616,1952,-617,1959,-670]],[4,[-1800,98,-1801,183,-1835,182,-1834,97]],[18,[-11,-1151,13,-1089,-20,-1076,-28,-1096,-8,-1109,-31,-1100,-35,-1111,-19,-1131,-38,-1139,-38,-1112,-59,-1112,-59,-1150]],[6,[760,682,771,869,760,870,749,690,710,697,691,711,688,706,657,717,654,710,729,684]],[13,[-859,-1574,-768,-1578,-767,-1542,-858,-1551]],[16,[218,-75,237,-26,188,-7,167,-68,177,-70,187,-63]],[7,[1927,-1009,1926,-990,1862,-992,1865,-1056,1901,-1055,1900,-1010]],[7,[-1855,-798,-1855,-774,-1970,-774,-1970,-799]],[8,[1714,-1792,1713,-1764,1620,-1774,1610,-1766,1610,-1794]],[6,[-210,177,-208,218,-280,213,-279,170,-270,176]],[45,[-55,-276,-48,-273,-29,-224,-35,-222,-32,-217,-63,-205,-70,-208,-96,-260]],[5,[-1400,-296,-1401,-205,-1429,-200,-1430,-297]],[14,[1447,864,1481,876,1478,885,1492,890,1486,910,1471,905,1465,920,1411,897,1421,868,1443,876]],[9,[-787,-53,-787,-43,-776,-43,-773,-35,-773,32,-793,36,-806,33,-804,-27,-813,-27,-813,-35,-805,-35,-805,-52]],[6,[1176,2002,1275,1923,1290,1914,1304,1924,1303,1934,1298,1927,1181,2023,1161,2028]],[14,[721,838,707,844,659,723,678,715,722,825,717,827]],[7,[1063,-672,1063,-606,1025,-606,1026,-680]],[10,[431,936,441,959,465,947,470,966,453,975,450,970,403,980,390,952,417,935,414,930,423,926,420,919,442,907,450,922]],[7,[1103,-711,1102,-698,1092,-698,1092,-682,1102,-681,1101,-641,1090,-641,1095,-624,1090,-624,1090,-607,1070,-607,1073,-710]],[134,[-22,-201,3,-149,-10,-133,-27,-131,-53,-184,-42,-202]],[7,[584,807,593,828,606,823,616,850,575,870,566,848,554,853,543,823]],[13,[-357,-1673,-319,-1673,-328,-1630,-319,-1630,-319,-1604,-356,-1604]],[96,[344,-460,332,-454,281,-475,272,-491,281,-494,277,-505,308,-504,334,-492,353,-473,341,-468]],[7,[-1509,1155,-1506,1242,-1536,1243,-1536,1189,-1520,1189,-1520,1179,-1540,1174,-1541,1155]],[25,[-219,-1253,-219,-1225,-254,-1225,-245,-1179,-268,-1179,-263,-1225,-275,-1225,-275,-1253]],[12,[-1680,895,-1680,912,-1693,912,-1699,849,-1694,819,-1668,818,-1667,895]],[6,[956,-322,940,-322,936,-346,986,-344,988,-274,985,-292,943,-287,940,-304,957,-304]],[12,[-655,-447,-617,-421,-635,-405,-630,-400,-642,-387,-647,-392,-654,-384,-670,-397,-657,-417,-672,-429,-689,-429,-689,-451]],[12,[60,-481,78,-449,15,-425,2,-457]],[7,[752,-1007,731,-980,746,-967,765,-979,778,-969,747,-943,738,-954,724,-937,693,-963,711,-996,727,-983,749,-1009]],[6,[1187,-1395,1187,-1345,1150,-1346,1151,-1358,1135,-1363,1135,-1395]],[8,[-1835,-538,-1785,-537,-1785,-492,-1835,-493]],[6,[-1557,-56,-1555,21,-1591,21,-1590,-41,-1572,-41,-1572,-56]],[6,[-1852,-1043,-1857,-982,-1887,-982,-1898,-1042]],[6,[-369,298,-375,285,-373,265,-311,267,-313,304,-322,303,-322,313,-336,312,-342,290,-348,290,-349,303]],[20,[-852,-556,-847,-481,-852,-481,-852,-471,-870,-471,-870,-481,-881,-481,-881,-546,-870,-546,-870,-556]],[4,[-1915,-395,-1902,-367,-2002,-366,-2006,-391,-1988,-381,-1961,-395]],[4,[-1855,-880,-1855,-843,-1867,-842,-1867,-868,-1890,-872,-1890,-828,-1854,-828,-1854,-819,-1907,-818,-1915,-880]],[7,[-754,270,-687,271,-689,312,-716,309,-716,301,-755,304]],[20,[1667,956,1659,1001,1611,981,1625,946,1617,936]],[5,[571,-1814,572,-1794,558,-1793,541,-1758,513,-1758,523,-1777,513,-1776,522,-1791,512,-1809]],[19,[31,-29,47,-24,67,31,57,38,36,38,31,33,13,-14]],[6,[1049,-134,1009,-130,1006,-194,1045,-193,1046,-170,1022,-170,1022,-153,1049,-153]],[5,[-1957,-1384,-2033,-1383,-2034,-1412,-1957,-1413]],[8,[-692,-529,-661,-510,-657,-516,-647,-505,-651,-499,-641,-489,-646,-485,-641,-480,-655,-465,-660,-470,-665,-465,-682,-477,-700,-499,-695,-504,-706,-515]],[4,[-224,-1512,-224,-1462,-255,-1462,-255,-1478,-278,-1485,-278,-1512]],[4,[-1296,-394,-1261,-380,-1304,-321,-1320,-333,-1308,-350,-1321,-360]],[8,[-1660,727,-1739,728,-1740,700,-1660,699]],[6,[1371,1717,1397,1695,1425,1709,1429,1723,1420,1743,1397,1748,1376,1737]],[6,[392,-1230,299,-1227,299,-1252,395,-1253]],[20,[833,174,811,216,803,212,799,219,789,214,784,222,769,214,773,207,761,205,771,186,794,177,797,170,810,177,818,166]],[20,[65,-702,87,-643,74,-640,68,-646,45,-636,28,-681,55,-690,52,-697]],[10,[397,876,405,892,431,879,438,899,421,907,416,903,404,909,400,904,371,912,359,884,398,855,403,866]],[4,[-1707,-1517,-1707,-1476,-1738,-1485,-1732,-1475,-1756,-1475,-1742,-1484,-1764,-1484,-1765,-1517]],[6,[-1364,-296,-1365,-234,-1375,-221,-1395,-221,-1393,-296]],[4,[386,1849,393,1868,405,1862,415,1881,405,1886,438,1928,443,1943,424,1954,391,1894,399,1890,372,1857]],[15,[-779,-1628,-769,-1603,-859,-1593,-854,-1618]],[4,[-1500,-30,-1562,58,-1568,53,-1531,0,-1541,1,-1535,-55,-1507,-59]],[5,[-1855,-135,-1855,-108,-1887,-108,-1886,-89,-1915,-89,-1915,-135]],[24,[-984,-556,-983,-472,-1009,-471,-1010,-555]],[6,[-517,-408,-490,-379,-525,-346,-557,-384,-537,-403,-533,-399]],[5,[1222,-1636,1198,-1608,1138,-1608,1138,-1636]],[43,[174,-839,185,-811,194,-815,199,-804,190,-800,197,-782,166,-770,144,-827]],[6,[1462,1717,1436,1708,1427,1690,1449,1664,1474,1672,1485,1692]],[10,[1185,-1685,1230,-1685,1230,-1656,1144,-1655,1143,-1674,1185,-1675]],[10,[-153,-1710,-161,-1677,-179,-1685,-179,-1659,-205,-1658,-207,-1711]],[28,[-703,679,-703,695,-710,695,-721,713,-740,718,-740,724,-758,723,-758,675]],[8,[1161,-670,1159,-607,1144,-607,1145,-647,1139,-606,1124,-606,1126,-672]],[17,[1283,-714,1282,-695,1259,-695,1260,-624,1243,-621,1250,-715]],[11,[-1866,1338,-1861,1368,-1920,1397,-1928,1382,-1876,1361,-1917,1356,-1917,1339]],[29,[-57,-939,-45,-927,-51,-925,-35,-882,-66,-870,-87,-928]],[19,[-52,-752,-47,-742,-42,-744,-35,-725,-65,-714,-62,-704,-91,-694,-106,-732,-81,-741,-72,-718,-67,-720,-76,-743]],[5,[1557,-1395,1557,-1384,1573,-1384,1574,-1354,1514,-1353,1513,-1383]],[6,[1137,-308,1131,-301,1148,-301,1145,-242,1116,-242,1111,-290]],[6,[-1363,-385,-1364,-321,-1393,-321,-1393,-399]],[9,[-879,-254,-866,-249,-866,-234,-875,-234,-875,-230,-867,-229,-871,-223,-867,-208,-875,-203,-866,-203,-868,-184,-926,-186,-926,-204,-916,-204,-916,-196,-878,-196,-878,-205,-887,-207,-888,-228,-879,-231,-875,-242,-916,-242,-916,-234,-926,-234,-926,-251]],[6,[2029,358,1953,364,1953,337,2029,338]],[28,[407,-482,378,-471,357,-524,364,-526,362,-532,384,-540,391,-537]],[14,[-481,-193,-479,-139,-519,-140,-518,-180,-489,-195]],[4,[69,-886,87,-840,49,-825,31,-872]],[10,[1739,-1840,1740,-1824,1742,-1840,1776,-1829,1776,-1840,1816,-1840,1816,-1814,1733,-1813]],[5,[-583,-496,-548,-460,-556,-449,-586,-480,-599,-467,-551,-416,-560,-408,-570,-418,-578,-411,-583,-416,-575,-424,-614,-461]],[4,[743,-1420,743,-1387,682,-1388,682,-1420]],[4,[743,-1500,743,-1468,682,-1469,683,-1501]],[8,[-186,-870,-170,-828,-229,-805,-238,-827,-199,-837,-205,-853,-212,-850,-215,-859]],[10,[241,-262,183,-239,171,-268,230,-291]],[8,[1790,-1709,1790,-1671,1737,-1676,1737,-1709]],[7,[-180,-1810,-182,-1730,-205,-1730,-205,-1810]],[8,[-105,-1789,-104,-1731,-135,-1731,-137,-1788]],[30,[339,-742,281,-719,270,-748,328,-770]],[16,[1402,-1137,1402,-1051,1380,-1051,1380,-1137]],[6,[-1970,-1527,-1969,-1516,-1909,-1521,-1905,-1501,-1995,-1498,-1983,-1527]],[10,[-1925,331,-1934,351,-1911,359,-1911,345,-1891,346,-1888,373,-1951,373,-1950,331]],[6,[-1910,-258,-1910,-244,-1887,-244,-1887,-210,-1932,-210,-1933,-258]],[18,[-1682,-1570,-1668,-1559,-1678,-1540,-1687,-1540,-1687,-1560,-1731,-1551,-1731,-1559,-1784,-1559,-1784,-1542,-1793,-1542,-1783,-1569]],[10,[-186,-1154,-187,-1074,-208,-1074,-209,-1154]],[10,[-1884,273,-1884,335,-1911,335,-1911,317,-1897,307,-1906,307,-1906,288,-1926,298,-1926,273]],[10,[1339,-1954,1345,-1892,1326,-1893,1331,-1927,1289,-1927,1288,-1954]],[6,[584,-360,534,-341,531,-349,522,-345,515,-366,573,-388]],[6,[-754,-1164,-743,-1134,-798,-1116,-807,-1144]],[38,[-406,-887,-433,-876,-455,-933,-428,-943]],[10,[98,-1710,98,-1689,110,-1700,116,-1694,103,-1682,132,-1681,132,-1667,98,-1667,98,-1639,82,-1639,83,-1710]],[6,[1639,-1194,1658,-1197,1663,-1181,1654,-1178,1663,-1178,1668,-1163,1660,-1160,1676,-1140,1645,-1121,1636,-1164,1648,-1168]],[41,[114,-589,124,-562,66,-540,56,-567,100,-584,111,-583]],[12,[774,-337,775,-284,766,-284,766,-307,721,-307,721,-336]],[8,[-1482,676,-1482,693,-1502,693,-1502,708,-1519,699,-1524,726,-1538,726,-1538,675]],[9,[-350,1656,-310,1659,-325,1679,-312,1692,-323,1693,-322,1703,-303,1713,-342,1725]],[31,[-69,761,-71,779,-80,778,-86,786,-135,777,-134,770,-143,769,-140,751]],[11,[-1895,404,-1895,444,-1916,444,-1910,424,-1931,417,-1964,424,-1964,404]],[6,[574,-309,537,-294,521,-298,512,-320,554,-337,569,-330]],[6,[-1845,-592,-1848,-639,-1802,-637,-1802,-612,-1820,-612,-1820,-586]],[15,[-417,-1790,-374,-1790,-374,-1751,-417,-1751]],[26,[-378,-71,-372,-46,-444,-45,-444,-61,-432,-61,-432,-71]],[20,[657,894,661,903,672,898,690,940,679,945,682,953,666,960,662,950,653,954,635,914,645,909,641,901]],[20,[743,936,748,948,755,945,762,961,752,965,755,974,715,990,710,980,702,983,696,967,705,964,700,953]],[59,[-372,541,-386,550,-435,497,-434,489,-422,480,-371,533]],[10,[-1972,404,-1973,423,-1984,430,-1977,447,-1956,440,-1957,462,-1997,461,-1998,403]],[6,[1158,-585,1157,-531,1122,-532,1123,-584]],[80,[29,-34,15,-34,8,-46,-6,-88,3,-98,16,-98,20,-91,37,-47,37,-41]],[40,[95,-786,85,-773,68,-776,60,-798,121,-821,129,-799]],[10,[1592,-1603,1592,-1579,1523,-1579,1523,-1603]],[6,[-1322,-120,-1309,-120,-1309,-105,-1289,-105,-1298,-95,-1269,-97,-1270,-87,-1372,-89,-1368,-105,-1323,-104]],[4,[172,956,121,982,108,955,158,930]],[10,[-1815,290,-1816,318,-1830,318,-1835,302,-1836,342,-1858,354,-1857,322,-1848,320,-1858,313,-1854,289]],[8,[717,-276,674,-275,673,-313,716,-314]],[4,[514,42,484,55,467,10,486,2,484,-5,494,-9]],[22,[1721,920,1684,1019,1670,1014,1707,914]],[10,[359,805,362,812,368,809,376,831,388,825,392,840,376,848,373,844,360,851,357,846,344,852,330,824]],[14,[-869,-1613,-863,-1564,-890,-1562,-887,-1587,-903,-1586,-905,-1610]],[5,[1456,-1547,1445,-1502,1425,-1502,1425,-1523,1403,-1524,1403,-1547]],[6,[659,1024,698,1027,698,1055,684,1055,683,1036,669,1036,669,1075,675,1075,675,1067,688,1067,688,1085,657,1085]],[7,[1713,-1635,1713,-1608,1641,-1609,1666,-1622,1640,-1622,1640,-1634]],[10,[-1985,521,-1950,543,-1980,589,-2001,576,-1978,559,-1975,541,-1996,539]],[12,[1164,-1774,1168,-1730,1122,-1731,1123,-1768]],[11,[-46,-998,-39,-978,-56,-971,-55,-968,-97,-954,-106,-965,-106,-978,-64,-997,-62,-992]],[6,[-660,-353,-660,-346,-665,-346,-665,-310,-660,-310,-660,-302,-665,-302,-665,-287,-676,-287,-676,-300,-683,-300,-683,-310,-676,-310,-676,-347,-694,-347,-694,-284,-704,-284,-704,-353]],[5,[-86,-1712,-85,-1670,-114,-1670,-114,-1692,-137,-1694,-138,-1711]],[16,[1797,-770,1770,-788,1788,-815,1815,-797]],[7,[1576,-165,1658,-165,1664,-146,1576,-145]],[16,[-252,-797,-311,-775,-320,-798,-261,-821]],[4,[-1785,-1855,-1759,-1862,-1769,-1847,-1761,-1819,-1777,-1830,-1800,-1826,-1793,-1846,-1805,-1860,-1792,-1866]],[10,[-1901,479,-1913,496,-1921,489,-1935,522,-1968,499,-1957,483,-1946,497,-1921,465]],[4,[-1855,-1171,-1855,-1141,-1918,-1150,-1918,-1170]],[5,[-1151,-634,-1152,-583,-1180,-583,-1180,-638]],[6,[-1519,-122,-1456,-125,-1456,-98,-1520,-99]],[2,[839,-1153,707,-997,702,-1002,834,-1158]],[10,[-937,502,-937,510,-921,510,-922,539,-937,539,-937,513,-941,513,-942,539,-958,539,-959,509,-942,508,-941,502,-956,502,-957,488,-921,487,-920,502]],[16,[1308,-1752,1308,-1733,1239,-1734,1239,-1772,1252,-1772,1252,-1752]],[8,[1188,-595,1200,-581,1199,-532,1178,-532,1167,-590]],[5,[-185,-1654,-185,-1624,-162,-1624,-162,-1603,-179,-1617,-179,-1602,-206,-1602,-206,-1653]],[11,[-527,372,-485,373,-487,411,-526,410]],[17,[-318,-608,-374,-605,-375,-631,-319,-633,-310,-614]],[18,[-1805,647,-1837,648,-1837,599,-1806,598]],[132,[-248,-340,-266,-344,-274,-357,-271,-374,-256,-383,-239,-379,-231,-365,-236,-348]],[7,[-944,-1141,-944,-1116,-984,-1115,-985,-1159,-957,-1159,-957,-1141]],[4,[788,-569,800,-539,757,-522,754,-529,779,-539,777,-545,756,-537,754,-542,738,-535,736,-528,729,-545]],[10,[-1861,360,-1829,386,-1856,425,-1875,411,-1856,385,-1877,383]],[5,[-1292,263,-1299,311,-1323,311,-1327,269]],[8,[1097,-1250,1096,-1219,1047,-1220,1048,-1251]],[28,[49,706,49,718,23,743,-1,718,-1,723,-16,723,-16,706]],[16,[1638,-586,1637,-532,1609,-532,1610,-587]],[40,[59,-485,0,-462,-9,-485,50,-507]],[27,[-825,-253,-817,-249,-801,-253,-801,-249,-785,-254,-781,-241,-785,-234,-802,-237,-821,-221,-821,-199,-833,-196,-840,-200,-835,-216,-840,-216,-836,-230,-840,-230,-840,-239,-829,-239]],[26,[-44,-1989,-41,-1969,-27,-1969,-29,-1960,-43,-1964,-38,-1943,-86,-1947,-86,-1967,-55,-1967,-63,-1985]],[6,[-75,32,-86,0,-81,-1,-85,-19,-78,-21,-80,-29,-69,-32,-67,-39,-52,30,-61,28,-59,37,-65,38,-67,30]],[7,[105,-122,46,-99,38,-122,97,-143]],[9,[1345,-1794,1345,-1766,1335,-1766,1335,-1777,1324,-1766,1282,-1774,1282,-1793]],[24,[-459,-1219,-549,-1188,-553,-1204,-464,-1234]],[7,[1022,-1175,1017,-1213,1089,-1210,1063,-1198]],[5,[1147,-1867,1217,-1867,1223,-1848,1139,-1848]],[6,[958,-639,940,-636,939,-644,918,-643,918,-679,956,-678]],[6,[778,1245,778,1280,767,1288,754,1288,754,1270,767,1270,767,1257,742,1257,742,1283,728,1283,728,1245]],[6,[-507,187,-508,195,-513,195,-513,225,-547,226,-546,184]],[7,[820,-825,797,-824,794,-888,817,-889]],[6,[-1744,-578,-1745,-605,-1726,-604,-1726,-623,-1702,-621,-1704,-580]],[12,[-1685,44,-1685,72,-1737,72,-1737,44]],[7,[811,1316,820,1324,845,1317,845,1326,868,1320,880,1330,906,1324,906,1339,811,1332]],[5,[1890,-903,1889,-873,1844,-871,1845,-903]],[6,[-27,-1250,-31,-1178,-46,-1168,-55,-1178,-59,-1250]],[30,[139,-760,87,-741,76,-764,130,-784]],[5,[179,-908,130,-889,121,-915,169,-933]],[55,[-176,270,-176,296,-231,296,-231,270]],[10,[-198,-1970,-166,-1970,-156,-1952,-163,-1933,-202,-1932]],[6,[2027,-951,2027,-927,1966,-931,1976,-951]],[10,[1835,-1787,1836,-1764,1817,-1764,1817,-1775,1774,-1771,1774,-1793]],[9,[11,-1802,116,-1802,116,-1789,11,-1790]],[5,[-1364,-604,-1368,-554,-1392,-547,-1391,-605]],[7,[1958,-1792,1958,-1765,1896,-1773,1896,-1792]],[7,[774,1121,774,1158,752,1163,763,1133,737,1134,739,1161,727,1162,725,1123]],[6,[381,1821,358,1828,328,1781,345,1767]],[22,[-228,-1040,-228,-1008,-254,-1010,-254,-1032,-280,-1034,-280,-1047,-233,-1047,-233,-1040]],[5,[185,-894,192,-875,133,-852,124,-875]],[6,[780,1304,781,1342,742,1344,742,1331,769,1337,769,1319,730,1323,730,1304]],[6,[-1122,-239,-1123,-196,-1156,-200,-1151,-242]],[9,[4,-539,-26,-527,-41,-568,-11,-578]],[9,[1468,-1842,1465,-1813,1420,-1813,1420,-1841]],[29,[49,-388,57,-368,77,-376,86,-355,66,-347,63,-355,52,-347,43,-351,45,-363,36,-359,28,-380]],[8,[1714,-1761,1715,-1747,1609,-1747,1609,-1759]],[5,[1238,1762,1243,1811,1218,1811,1207,1785,1218,1785,1225,1755]],[12,[-1706,220,-1731,227,-1735,179,-1706,179]],[11,[928,-981,928,-940,900,-931,899,-981]],[8,[271,-620,229,-605,219,-633,260,-648]],[28,[-212,881,-215,903,-235,901,-234,824,-217,834,-221,867]],[25,[-778,-176,-778,-109,-802,-108,-802,-118,-797,-118,-798,-134,-803,-134,-803,-147,-797,-147,-799,-176]],[7,[469,-1515,528,-1513,529,-1493,469,-1492]],[6,[-713,368,-755,371,-757,332,-731,332,-731,347,-713,349]],[10,[-87,849,-107,873,-126,858,-132,830,-126,817]],[8,[-347,202,-383,202,-384,169,-346,169]],[23,[1408,849,1387,909,1368,903,1389,842]],[15,[1353,1339,1329,1323,1345,1299,1369,1315]],[15,[1299,1342,1275,1326,1291,1302,1315,1318]],[15,[1244,1344,1220,1328,1237,1304,1260,1321]],[5,[-188,-1561,-159,-1570,-158,-1540,-181,-1540,-181,-1557,-185,-1542,-204,-1549,-206,-1576,-188,-1576]],[4,[-615,488,-613,564,-630,564,-629,488]],[12,[697,-631,685,-656,716,-668,731,-632,700,-618,697,-627,701,-633]],[4,[-1854,-256,-1854,-210,-1882,-214,-1882,-256]],[10,[334,758,337,765,343,762,356,793,320,806,315,788,311,790,306,780]],[14,[1296,-1917,1299,-1892,1237,-1892,1236,-1911]],[10,[-793,-316,-788,-311,-789,-284,-837,-287,-837,-296,-830,-296,-830,-313]],[6,[-856,839,-871,851,-869,782,-849,783,-849,820]],[15,[1372,-1161,1372,-1062,1359,-1062,1359,-1161]],[16,[1741,-343,1718,-359,1734,-382,1757,-366]],[15,[110,1344,115,1404,92,1404,98,1357,71,1360,70,1348]],[6,[696,1118,677,1121,693,1163,676,1167,660,1109,691,1100]],[11,[966,585,906,587,906,567,965,565]],[11,[1036,596,1026,653,1005,650,1016,592]],[6,[1421,953,1400,1010,1381,1003,1402,946]],[9,[162,-1713,162,-1623,148,-1623,150,-1713]],[6,[711,1181,750,1183,750,1226,722,1227,736,1194,711,1198]],[7,[-1856,-926,-1855,-902,-1907,-903,-1899,-926]],[17,[1952,-1452,1952,-1437,1881,-1438,1875,-1470,1880,-1452]],[5,[1149,-1070,1149,-1049,1108,-1049,1108,-1084,1132,-1084,1132,-1070]],[6,[-1396,-634,-1396,-586,-1411,-586,-1411,-603,-1426,-603,-1426,-633]],[6,[734,1059,734,1064,744,1064,745,1099,708,1104,708,1091,732,1090,732,1075,707,1080,707,1062]],[8,[-1768,-2001,-1768,-1971,-1809,-1976,-1804,-2001]],[16,[-646,606,-646,636,-685,635,-684,605]],[6,[-1573,-449,-1613,-446,-1612,-460,-1593,-461,-1618,-462,-1617,-476,-1573,-474,-1573,-461,-1586,-458]],[6,[1215,1401,1267,1394,1267,1418,1218,1418]],[5,[1354,-75,1329,-35,1308,-49,1333,-88]],[17,[1467,-1697,1467,-1655,1437,-1655,1438,-1690]],[11,[-1793,338,-1819,376,-1839,363,-1813,324]],[7,[-1855,-703,-1916,-699,-1916,-719,-1855,-720]],[8,[-1952,1661,-1952,1685,-1974,1700,-2003,1673,-1992,1666,-1990,1678]],[6,[-1812,-688,-1738,-687,-1738,-672,-1813,-673]],[4,[-1784,-1168,-1784,-1144,-1831,-1144,-1831,-1168]],[9,[-1709,880,-1705,911,-1740,912,-1748,889,-1740,880]],[11,[1014,500,997,507,974,453,991,445]],[11,[1023,542,965,548,963,529,1021,523]],[4,[-1460,-470,-1456,-440,-1494,-441,-1498,-470]],[8,[1230,-1717,1230,-1693,1173,-1697,1173,-1714]],[11,[1071,580,1052,584,1039,527,1058,523]],[11,[1031,577,972,583,970,564,1029,558]],[11,[1058,518,1040,524,1022,468,1040,462]],[11,[1033,452,1014,457,1e3,399,1018,394]],[4,[1904,1346,1886,1393,1866,1385,1886,1338]],[2,[350,1640,335,1657,298,1624,313,1607]],[5,[-30,728,-30,736,-46,733,-48,745,-81,740,-77,713,-44,718]],[14,[1414,1684,1392,1669,1407,1647,1429,1662]],[6,[-1743,-703,-1813,-704,-1812,-720,-1743,-719]],[14,[-161,-960,-158,-951,-148,-955,-140,-935,-149,-932,-155,-946,-152,-930,-179,-920,-190,-948]],[5,[-1232,-846,-1232,-786,-1251,-786,-1250,-846]],[19,[-269,-837,-328,-814,-335,-830,-275,-853]],[5,[-153,-1776,-153,-1730,-177,-1730,-177,-1776]],[11,[1072,598,1060,655,1042,651,1054,594]],[7,[-1142,643,-1174,643,-1164,606,-1140,605]],[6,[-877,-667,-843,-665,-840,-636,-877,-639]],[8,[-1594,-1782,-1562,-1774,-1568,-1746,-1609,-1756]],[8,[1239,-1953,1267,-1953,1267,-1914,1238,-1915]],[7,[964,-482,931,-481,931,-513,963,-514]],[5,[-1495,-596,-1455,-597,-1454,-570,-1495,-574]],[6,[1566,652,1525,649,1528,623,1569,628]],[14,[428,1705,414,1717,374,1676,388,1663]],[6,[-965,-756,-937,-756,-938,-716,-966,-717]],[4,[1875,-1553,1929,-1553,1929,-1532,1875,-1532]],[11,[888,538,883,597,865,595,870,538]],[6,[-1790,-268,-1790,-245,-1835,-245,-1835,-269]],[14,[-576,-1293,-549,-1216,-561,-1211,-591,-1282]],[4,[-1788,-300,-1777,-273,-1835,-272,-1835,-286,-1802,-287,-1802,-300]],[7,[1291,1825,1325,1854,1304,1871,1277,1836]],[8,[-1508,-1780,-1494,-1758,-1534,-1747,-1541,-1774]],[5,[1390,1177,1368,1162,1383,1141,1404,1155]],[13,[-656,397,-601,399,-601,416,-653,417]],[4,[-796,-469,-795,-402,-811,-402,-811,-469]],[12,[-480,-108,-481,-79,-514,-77,-514,-111]],[17,[1991,-228,1970,-243,1984,-264,2006,-250]],[11,[-1077,-103,-1105,-103,-1104,-140,-1076,-140]],[5,[-797,-322,-811,-322,-811,-392,-796,-392]],[28,[-191,-320,-178,-300,-215,-285,-223,-305]],[7,[1776,-1920,1776,-1896,1733,-1896,1733,-1919]],[4,[-788,-540,-788,-524,-798,-524,-798,-488,-814,-488,-814,-540]],[7,[2006,368,2006,391,1953,383,1953,367]],[6,[-1856,157,-1894,157,-1894,130,-1856,130]],[4,[1165,-903,1163,-869,1136,-869,1132,-903]],[8,[731,-1658,688,-1657,688,-1675,738,-1679]],[12,[240,-510,211,-500,199,-530,227,-541]],[4,[-1045,-250,-1045,-239,-1059,-239,-1060,-225,-1103,-226,-1103,-235,-1084,-239,-1084,-251]],[4,[622,-1011,622,-994,606,-994,607,-987,553,-992,553,-996,571,-996,572,-1007,578,-1009]],[6,[-1825,-664,-1843,-665,-1842,-720,-1824,-720]],[3,[-1261,259,-1261,295,-1289,292,-1289,258]],[9,[-156,-1101,-157,-1058,-180,-1058,-180,-1101]],[6,[-1644,-1721,-1645,-1709,-1725,-1710,-1725,-1722]],[6,[-226,-1588,-227,-1549,-252,-1549,-251,-1589]],[6,[780,1233,763,1233,762,1172,778,1172]],[19,[1098,-391,1099,-361,1065,-360,1065,-388]],[5,[-113,-1362,-113,-1326,-141,-1326,-141,-1362]],[6,[772,1031,770,1047,708,1047,709,1031]],[4,[1388,-1459,1398,-1428,1361,-1429,1361,-1452]],[6,[-120,-943,-136,-937,-156,-995,-142,-1e3]],[6,[67,-1833,1,-1834,1,-1851,65,-1849]],[4,[-1820,1345,-1807,1385,-1826,1398,-1840,1349]],[12,[1702,-66,1667,-51,1657,-74,1693,-89]],[7,[133,-1797,132,-1727,119,-1727,118,-1797]],[7,[129,34,100,39,90,10,117,0]],[5,[422,-986,422,-982,446,-984,446,-980,422,-976,423,-962,391,-958,390,-984]],[8,[162,-1787,161,-1727,149,-1727,146,-1797]],[9,[1345,-2001,1345,-1973,1298,-1976,1303,-1993,1328,-1985,1328,-2001]],[4,[-1232,-717,-1232,-675,-1259,-676,-1258,-711]],[4,[-1287,-474,-1287,-438,-1311,-438,-1312,-480]],[6,[301,1645,346,1681,333,1697,303,1661,289,1661]],[8,[1056,-881,1056,-870,1011,-871,1012,-904,1027,-904,1027,-893,1042,-889,1040,-882]],[6,[-254,430,-266,436,-290,409,-260,386,-264,382,-258,377,-251,385,-260,393,-249,405,-267,415]],[5,[-1856,198,-1886,198,-1887,167,-1856,167]],[7,[-1199,-866,-1199,-820,-1220,-820,-1220,-866]],[6,[-1905,-1653,-1905,-1624,-1936,-1625,-1938,-1653]],[5,[375,-1028,375,-1006,330,-1003,330,-1016,344,-1017,345,-1028,354,-1027,354,-1018,367,-1028,367,-1035,380,-1035]],[7,[-1204,-246,-1208,-203,-1232,-203,-1223,-250]],[9,[236,1559,259,1591,238,1605,229,1576,226,1595,212,1576]],[7,[1740,1293,1720,1280,1733,1259,1754,1273]],[5,[-1746,-1722,-1746,-1710,-1822,-1711,-1822,-1723]],[6,[735,1361,723,1367,692,1310,706,1302]],[18,[1990,-284,1970,-298,1984,-318,2004,-305]],[14,[208,-500,180,-490,169,-518,197,-529]],[9,[-304,-1503,-329,-1494,-328,-1532,-303,-1531]],[8,[-1450,-352,-1450,-320,-1480,-324,-1480,-352]],[61,[582,474,584,480,574,484,572,477,556,482,558,489,549,492,547,486,535,490,531,477,587,458,591,471]],[10,[1006,-439,975,-439,974,-468,1006,-468]],[6,[1340,1389,1295,1426,1285,1414,1330,1377]],[6,[4,-1871,58,-1868,56,-1853,0,-1855]],[10,[958,548,916,551,913,530,957,529]],[4,[1713,-143,1718,-128,1632,-105,1628,-117,1639,-108]],[6,[-1871,1021,-1871,1052,-1898,1052,-1898,1020]],[8,[-900,487,-862,488,-863,514,-896,514,-895,493,-900,493]],[6,[590,771,578,743,613,729,623,758,607,765,603,755,594,759,598,768]],[12,[1987,5,1967,-9,1981,-28,2e3,-15]],[36,[-77,-1061,-127,-1042,-133,-1057,-82,-1076]],[5,[306,1879,332,1913,307,1924,289,1886]],[18,[-601,615,-601,638,-639,638,-639,615]],[22,[168,998,173,1006,189,998,195,1009,147,1034,141,1022,154,1016,150,1007]],[16,[-136,-498,-165,-488,-175,-515,-148,-526]],[7,[-73,1456,-56,1492,-66,1496,-70,1486,-82,1502,-97,1492]],[4,[186,1456,204,1503,187,1510,184,1482,173,1480,180,1471,168,1463]],[7,[1561,1200,1541,1186,1555,1167,1574,1180]],[4,[-1327,-603,-1327,-547,-1342,-547,-1341,-603]],[5,[-1935,-1677,-1890,-1676,-1890,-1658,-1935,-1659]],[10,[843,634,799,636,798,616,842,614]],[6,[1345,-1398,1344,-1351,1332,-1351,1325,-1398]],[25,[-25,-76,-66,-59,-73,-78,-33,-94]],[14,[35,647,15,657,-2,621,17,611]],[16,[80,-612,83,-605,92,-609,97,-596,88,-592,91,-585,77,-580,74,-587,54,-579,49,-592,70,-600,67,-607]],[7,[1924,-1524,1960,-1521,1960,-1495,1931,-1494]],[8,[898,1933,914,1965,898,1972,883,1940,883,1926,897,1919,909,1924]],[4,[-763,-528,-765,-474,-781,-474,-779,-529]],[7,[542,1927,528,1934,504,1885,518,1878]],[8,[812,1745,792,1755,778,1727,810,1711,815,1721,803,1727]],[10,[1666,-1394,1665,-1348,1646,-1348,1647,-1394]],[8,[862,1833,882,1853,847,1870,836,1845]],[10,[186,-1250,186,-1201,159,-1201,158,-1215,171,-1216,173,-1250]],[4,[-1857,-603,-1857,-573,-1885,-573,-1885,-603]],[18,[1557,1402,1537,1388,1551,1369,1570,1382]],[5,[221,1446,216,1458,227,1460,220,1469,236,1492,219,1498,202,1450]],[7,[-1589,-353,-1589,-324,-1617,-324,-1617,-353]],[6,[482,-1438,518,-1438,518,-1415,482,-1415]],[9,[919,1561,903,1562,901,1510,917,1509]],[7,[2006,-1792,2006,-1764,1972,-1773,1972,-1795]],[5,[749,-589,754,-575,780,-585,785,-570,747,-556,736,-584]],[4,[431,-11,446,23,430,30,423,29,409,1]],[2,[-512,-1234,-531,-1229,-543,-1270,-525,-1275]],[11,[-1932,315,-1968,316,-1968,292,-1933,291]],[15,[1881,-668,1862,-681,1875,-700,1894,-687]],[6,[720,1228,706,1235,684,1187,698,1180]],[10,[855,522,848,566,830,563,837,519]],[7,[1659,-950,1700,-950,1692,-920,1678,-920,1678,-935,1659,-935]],[8,[1803,1926,1767,1933,1766,1908,1802,1906]],[4,[502,-741,478,-732,466,-762,489,-772]],[5,[727,12,727,40,700,40,700,9]],[4,[524,-690,493,-677,483,-700,516,-711]],[15,[1273,1153,1254,1140,1267,1121,1286,1134]],[4,[1535,-1444,1535,-1426,1489,-1426,1489,-1444]],[7,[-528,293,-565,293,-566,272,-528,272]],[4,[-1904,198,-1915,229,-1938,226,-1939,198]],[11,[806,580,850,580,850,598,806,599]],[4,[-252,-1809,-253,-1770,-271,-1770,-277,-1811]],[3,[830,-1100,758,-1012,753,-1017,825,-1104]],[7,[1435,1430,1453,1447,1432,1464,1415,1436]],[6,[-317,372,-317,391,-358,393,-357,373]],[11,[911,497,894,538,878,531,894,490]],[5,[-1643,-1772,-1701,-1771,-1701,-1785,-1644,-1786]],[6,[945,211,950,222,916,235,904,215,937,202,938,214]],[11,[677,-826,658,-794,639,-805,658,-837]],[5,[720,-1559,698,-1558,698,-1592,724,-1592]],[6,[217,-698,202,-692,186,-716,231,-732,235,-722,210,-712]],[11,[879,479,864,519,846,513,862,472]],[6,[-1811,-359,-1748,-357,-1749,-344,-1812,-347]],[10,[933,1729,918,1729,916,1676,931,1675]],[5,[280,1575,270,1581,232,1522,241,1516]],[6,[-285,1583,-295,1570,-309,1586,-333,1571,-307,1559,-311,1545,-279,1577]],[6,[251,1115,223,1133,216,1123,215,1108,232,1109,232,1075]],[6,[-1699,-810,-1702,-852,-1683,-853,-1681,-811]],[13,[-532,565,-567,565,-567,545,-520,540,-520,548,-532,548]],[9,[167,-1802,226,-1801,225,-1788,165,-1789]],[9,[1103,-556,1103,-532,1069,-532,1070,-556]],[5,[1668,-1444,1668,-1436,1693,-1436,1693,-1419,1652,-1421,1651,-1444]],[6,[22,-1538,27,-1493,5,-1493,4,-1538]],[6,[-1903,-1731,-1857,-1728,-1857,-1713,-1903,-1709]],[5,[-1854,-1118,-1851,-1093,-1884,-1093,-1884,-1119]],[3,[302,1722,325,1743,306,1763,283,1742]],[5,[-1644,-1742,-1701,-1741,-1701,-1755,-1644,-1756]],[13,[1563,1558,1545,1545,1557,1527,1576,1539]],[6,[-1652,-810,-1671,-809,-1671,-852,-1652,-852]],[8,[1519,-1956,1519,-1930,1488,-1924,1488,-1934,1508,-1937,1488,-1937,1488,-1952]],[5,[974,-363,945,-362,940,-392,968,-391]],[7,[-1773,259,-1774,292,-1797,296,-1797,259]],[2,[-806,-1644,-889,-1643,-889,-1652,-806,-1653]],[4,[-855,-907,-876,-907,-877,-942,-855,-942]],[48,[1802,-1187,1779,-1141,1765,-1148,1789,-1194]],[7,[958,-617,959,-595,923,-595,921,-616]],[6,[-1046,-716,-1047,-670,-1066,-671,-1061,-717]],[5,[1393,-1794,1393,-1776,1361,-1766,1361,-1795]],[6,[773,1107,757,1108,757,1058,772,1057]],[16,[558,1760,574,1794,555,1803,538,1769]],[3,[-1818,-49,-1818,-40,-1799,-39,-1799,-22,-1838,-23,-1838,-40]],[6,[1821,-1844,1794,-1843,1793,-1872,1820,-1873]],[14,[-124,-466,-155,-455,-163,-478,-133,-489]],[4,[-862,-118,-863,-81,-884,-82,-883,-119]],[11,[864,599,882,600,877,643,859,641]],[6,[-371,-1860,-373,-1838,-412,-1840,-410,-1862]],[8,[308,-825,280,-812,270,-835,297,-848]],[6,[-412,167,-404,204,-442,205,-442,194,-421,193,-424,168]],[4,[907,-1790,912,-1765,902,-1764,895,-1740,883,-1785]],[6,[-1655,-737,-1701,-739,-1701,-756,-1654,-754]],[11,[281,89,254,99,244,74,271,64]],[7,[-998,-56,-1e3,4,-1023,3,-1023,-7,-1007,-7,-1008,-46,-1015,-48,-1016,-56]],[20,[93,-397,68,-387,58,-413,83,-423]],[6,[490,-1879,490,-1845,468,-1845,468,-1879]],[6,[-1355,425,-1356,457,-1367,457,-1373,432,-1374,457,-1384,457,-1385,425]],[20,[1990,-340,1972,-353,1984,-371,2002,-358]],[7,[856,1242,896,1245,895,1265,855,1263]],[7,[869,1121,870,1161,850,1162,849,1121]],[6,[830,1125,831,1165,810,1166,809,1125]],[6,[832,1231,833,1271,813,1272,811,1231]],[7,[910,1147,907,1187,886,1186,890,1146]],[7,[954,1127,951,1167,930,1165,933,1125]],[8,[1375,932,1358,977,1344,972,1361,926]],[20,[1990,-395,1972,-407,1984,-426,2002,-413]],[5,[-975,-332,-975,-303,-1001,-303,-1001,-332]],[8,[267,-686,277,-657,265,-652,260,-664,243,-658,237,-675]],[6,[-1202,-42,-1207,-15,-1226,-15,-1228,-58,-1220,-42]],[9,[1388,-1952,1388,-1924,1361,-1925,1362,-1953]],[12,[1266,1692,1248,1680,1260,1662,1278,1674]],[12,[1235,1718,1217,1706,1230,1688,1248,1700]],[7,[715,-1356,727,-1342,704,-1343,710,-1325,692,-1325,700,-1343,684,-1344,688,-1356]],[7,[-511,324,-511,329,-492,329,-493,348,-526,350,-526,324]],[8,[-485,271,-485,293,-519,292,-519,271]],[4,[178,1401,182,1437,160,1439,168,1414,158,1419,156,1403]],[4,[-159,-1479,-187,-1479,-187,-1505,-160,-1506]],[11,[759,-641,741,-635,729,-667,735,-669,733,-675,745,-679]],[27,[887,415,869,417,866,376,883,375]],[6,[349,-365,327,-356,315,-385,337,-393]],[11,[-727,586,-728,591,-717,591,-718,611,-758,610,-757,592,-733,592,-733,586]],[5,[-1932,-928,-1932,-910,-1974,-910,-1969,-928]],[15,[781,-478,758,-469,749,-492,779,-504,785,-487,778,-484]],[6,[815,-689,776,-673,769,-689,809,-704]],[7,[-1900,93,-1900,105,-1921,105,-1922,133,-1933,132,-1933,93]],[6,[-1545,-542,-1597,-542,-1597,-556,-1545,-556]],[2,[1502,1145,1484,1132,1496,1115,1514,1127]],[10,[921,1615,906,1617,900,1571,916,1569]],[10,[33,1044,56,1077,42,1086,35,1086,29,1077,40,1069,35,1061,20,1065,14,1057]],[6,[-1723,-385,-1676,-386,-1674,-370,-1691,-369,-1700,-382,-1702,-372,-1729,-373]],[6,[1310,1778,1310,1800,1335,1799,1335,1809,1291,1809,1297,1779]],[5,[343,1960,350,1974,359,1970,365,1982,346,1990,328,1952,347,1944,352,1955]],[15,[1989,-453,1971,-465,1983,-482,2001,-470]],[6,[49,-1548,33,-1548,33,-1593,49,-1593]],[3,[113,1483,106,1521,86,1519,88,1494]],[6,[-1396,-571,-1396,-547,-1426,-547,-1426,-571]],[13,[-687,331,-688,368,-708,368,-706,331]],[12,[1319,1154,1302,1142,1314,1124,1331,1136]],[5,[592,657,597,670,586,674,593,691,578,697,565,665]],[6,[-1045,-816,-1046,-772,-1062,-773,-1061,-817]],[5,[-1902,-141,-1917,-141,-1918,-185,-1902,-185]],[6,[-1681,-766,-1701,-766,-1701,-801,-1681,-801]],[7,[952,1104,940,1117,910,1092,922,1079]],[22,[-147,806,-145,813,-129,816,-144,822,-142,831,-165,835,-170,810]],[7,[-262,1312,-278,1321,-278,1339,-299,1337,-298,1310]],[6,[1269,-1715,1269,-1691,1240,-1691,1240,-1715]],[8,[-995,223,-996,244,-1028,244,-1028,223]],[4,[1881,-1494,1855,-1494,1860,-1523,1881,-1523]],[4,[-1200,-529,-1195,-505,-1232,-509,-1232,-528]],[6,[-1656,-864,-1700,-865,-1700,-881,-1656,-880]],[7,[-821,765,-816,780,-828,784,-830,779,-852,782,-858,761]],[4,[656,-1771,656,-1735,628,-1735,628,-1751,642,-1751,642,-1765]],[7,[64,944,76,936,84,945,67,961,51,949,41,938,55,921,66,932]],[7,[972,871,949,898,935,885,958,858]],[4,[-1910,-1492,-1910,-1468,-1928,-1468,-1929,-1479,-1948,-1479,-1948,-1491]],[4,[653,-930,653,-900,636,-893,626,-920]],[4,[910,-1018,930,-1019,931,-1011,937,-1012,938,-992,911,-991]],[6,[-1652,-803,-1650,-767,-1669,-767,-1670,-803]],[8,[929,819,910,825,899,791,918,785]],[6,[832,-238,863,-235,860,-213,830,-216]],[8,[1706,-31,1676,-18,1668,-38,1698,-50]],[8,[918,938,887,956,878,940,909,922]],[4,[-1183,56,-1148,62,-1148,79,-1183,80]],[4,[-89,-1653,-89,-1623,-111,-1622,-111,-1653]],[4,[487,-994,487,-982,471,-982,471,-967,452,-966,451,-991]],[4,[-1306,-1483,-1320,-1471,-1352,-1479,-1352,-1490,-1339,-1496,-1327,-1482,-1327,-1495,-1315,-1496]],[6,[-1320,-177,-1318,-140,-1340,-140,-1328,-176]],[5,[1403,-1761,1403,-1750,1380,-1750,1380,-1734,1361,-1734,1361,-1757]],[7,[824,894,804,895,803,862,823,861]],[5,[-1663,610,-1689,617,-1664,632,-1695,632,-1695,606]],[8,[-962,486,-963,533,-976,533,-977,486]],[8,[-1095,263,-1095,290,-1109,290,-1109,278,-1128,278,-1128,262]],[8,[1014,798,999,830,982,823,997,791]],[8,[1026,758,1017,792,999,787,1007,754]],[11,[-642,-48,-637,-22,-659,-18,-663,-42]],[8,[959,721,928,735,920,717,952,703]],[4,[-1597,-40,-1597,-23,-1636,-23,-1636,-41]],[8,[923,873,902,901,887,889,907,861]],[8,[1269,-1472,1269,-1440,1240,-1440,1256,-1472]],[8,[856,750,838,751,835,718,855,716]],[8,[932,1327,931,1360,922,1359,931,1371,914,1371,915,1326]],[7,[821,736,802,737,800,704,820,703]],[8,[945,900,924,928,909,917,930,889]],[4,[-307,-1191,-327,-1191,-324,-1226,-307,-1226]],[5,[-356,1882,-368,1896,-351,1908,-355,1923,-373,1918,-370,1903,-382,1900,-375,1877]],[8,[985,677,950,678,949,660,984,659]],[8,[981,775,975,793,942,782,947,765]],[8,[1057,687,1042,719,1025,711,1040,679]],[8,[1584,1962,1556,1985,1545,1971,1573,1948]],[5,[1391,-1636,1402,-1607,1376,-1607,1375,-1635]],[8,[999,712,995,728,961,719,966,701]],[10,[928,1667,914,1669,910,1623,924,1622]],[8,[996,836,976,865,961,855,980,826]],[8,[945,853,927,859,916,826,933,820]],[8,[873,788,854,789,852,755,871,754]],[5,[-1046,-1034,-1046,-1020,-1070,-1020,-1070,-1028,-1093,-1028,-1093,-1042,-1069,-1041,-1069,-1034]],[2,[-1651,-266,-1651,-239,-1672,-239,-1660,-259,-1676,-261,-1683,-239,-1683,-266]],[4,[207,1511,224,1544,207,1553,210,1538,199,1539,204,1528,190,1520]],[24,[1633,1008,1649,1029,1608,1007,1613,991,1635,998]],[4,[-1540,-1721,-1562,-1720,-1563,-1749,-1541,-1750]],[8,[888,1897,893,1916,874,1920,863,1900,898,1885]],[7,[656,-1815,652,-1788,627,-1795,627,-1815]],[8,[-1093,299,-1093,315,-1131,315,-1131,297]],[4,[-1949,-127,-1949,-108,-1939,-113,-1933,-98,-1964,-97,-1964,-127]],[7,[858,885,838,887,836,854,855,852]],[6,[-1850,-1546,-1866,-1545,-1872,-1589,-1850,-1575]],[9,[133,-1620,132,-1606,87,-1607,86,-1621]],[9,[157,-605,169,-603,176,-586,147,-577,140,-596]],[6,[-190,-53,-184,-55,-189,-73,-173,-78,-170,-70,-164,-71,-158,-51,-168,-48,-170,-56,-188,-46]],[6,[-1769,-1785,-1769,-1773,-1821,-1773,-1821,-1786]],[5,[-1854,-143,-1869,-143,-1870,-184,-1854,-185]],[7,[-915,466,-932,467,-932,436,-937,431,-915,430]],[4,[-1280,-610,-1294,-605,-1302,-638,-1280,-639]],[8,[1037,723,1027,754,1009,748,1019,716]],[3,[80,1240,77,1265,86,1256,90,1270,69,1277,59,1247]],[8,[818,815,800,816,798,782,816,781]],[6,[-1073,-1105,-1073,-1092,-1120,-1093,-1120,-1106]],[8,[874,827,855,828,854,794,873,794]],[7,[-1059,588,-1059,608,-1090,608,-1092,588]],[5,[-1769,-1755,-1769,-1743,-1821,-1744,-1821,-1756]],[4,[-38,-1707,-41,-1663,-58,-1663,-50,-1708]],[6,[792,1701,805,1708,783,1720,779,1708,765,1709,800,1688,805,1696]],[4,[-1220,80,-1226,63,-1193,56,-1190,78]],[6,[46,-1007,17,-996,9,-1014,38,-1026]],[6,[559,-81,561,-94,550,-93,559,-51,552,-51,547,-99,578,-102,581,-67,576,-67,574,-91,568,-91,569,-82]],[8,[916,721,916,735,883,734,880,729,884,715]],[6,[1843,1308,1842,1299,1823,1271,1849,1275,1851,1303,1849,1310]],[8,[816,776,798,777,797,743,815,742]],[4,[355,1366,380,1365,389,1386,362,1398]],[6,[371,1702,397,1736,381,1748,383,1735,355,1714]],[5,[-1373,-49,-1352,-28,-1358,-21,-1368,-30,-1379,-19,-1394,-35]],[6,[-56,-420,-91,-406,-97,-422,-63,-436]],[8,[895,663,896,697,878,697,878,663]],[3,[538,-389,507,-381,501,-398,531,-408]],[5,[1751,1472,1752,1496,1718,1497,1717,1475,1741,1482]],[11,[1834,-1952,1834,-1923,1812,-1923,1812,-1951]],[8,[987,661,1022,658,1023,676,988,678]],[4,[-1360,-677,-1390,-677,-1389,-697,-1360,-697]],[10,[-269,-1851,-233,-1852,-232,-1837,-268,-1836]],[8,[868,920,835,920,835,902,868,901]],[6,[-1689,586,-1664,593,-1663,602,-1694,602,-1694,577,-1663,576,-1663,585]],[26,[-197,-357,-220,-348,-229,-371,-205,-380]],[9,[-1458,492,-1457,517,-1469,518,-1469,494,-1493,494,-1493,482]],[13,[-158,-454,-183,-444,-191,-466,-167,-475]],[8,[820,933,802,934,801,900,819,899]],[6,[-820,-405,-836,-405,-836,-423,-822,-422,-822,-445,-814,-444,-816,-396,-821,-396]],[8,[821,854,803,855,802,821,820,820]],[7,[781,1377,730,1385,729,1373,780,1363]],[15,[1514,1664,1498,1652,1509,1636,1526,1647]],[8,[-295,1761,-276,1761,-288,1782,-308,1772,-296,1746]],[5,[-1465,-436,-1466,-408,-1487,-408,-1487,-436]],[5,[1759,-1947,1759,-1924,1732,-1924,1732,-1947]],[5,[-1045,-1011,-1045,-968,-1059,-967,-1059,-1011]],[7,[1645,-1603,1645,-1582,1615,-1582,1615,-1603]],[8,[857,1290,897,1292,896,1309,856,1307]],[6,[-198,1440,-195,1466,-224,1464,-227,1446]],[8,[-1296,368,-1329,369,-1329,350,-1296,350]],[8,[820,1749,834,1760,801,1776,794,1759]],[8,[996,739,986,769,971,765,979,732]],[7,[571,-391,553,-384,542,-413,561,-420]],[5,[1155,-1421,1155,-1411,1113,-1412,1113,-1427]],[7,[859,1806,834,1843,825,1824]],[14,[1715,-1555,1715,-1538,1680,-1538,1680,-1555]],[5,[656,-1518,655,-1487,636,-1487,636,-1518]],[5,[-784,722,-784,736,-826,736,-826,722]],[5,[-1049,-957,-1049,-914,-1063,-914,-1062,-957]],[4,[1587,-1552,1587,-1541,1533,-1541,1533,-1552]],[4,[1121,-864,1121,-837,1103,-837,1096,-865]],[18,[113,-509,85,-498,78,-516,107,-527]],[8,[-252,1075,-252,1082,-236,1082,-236,1093,-222,1090,-222,1097,-269,1093,-263,1075]],[6,[1752,1329,1743,1360,1734,1367,1720,1347]],[25,[-208,-382,-231,-374,-239,-396,-216,-405]],[8,[854,677,858,694,823,696,823,678]],[8,[942,660,946,678,912,679,911,662]],[4,[730,-703,711,-696,701,-722,720,-729]],[8,[1518,-1635,1518,-1615,1488,-1615,1488,-1635]],[4,[-1697,-681,-1697,-662,-1728,-662,-1728,-681]],[7,[447,1946,431,1985,419,1960]],[3,[965,-458,966,-423,949,-424,949,-432,935,-433,935,-439,951,-439,950,-451,957,-457]],[4,[-252,-1652,-252,-1613,-263,-1613,-263,-1642,-276,-1642,-276,-1652]],[6,[-1537,-1636,-1537,-1626,-1598,-1628,-1598,-1637]],[6,[622,-1796,593,-1795,592,-1815,622,-1816]],[6,[-1492,-1818,-1466,-1817,-1467,-1795,-1493,-1796]],[5,[-1516,1268,-1522,1303,-1537,1306,-1539,1279]],[6,[-569,432,-572,413,-545,413,-536,432]],[9,[203,-1712,203,-1667,190,-1667,190,-1712]],[9,[55,-1748,55,-1734,10,-1736,10,-1748]],[12,[1860,-779,1844,-790,1855,-806,1871,-795]],[6,[-1553,-326,-1540,-353,-1540,-341,-1522,-343,-1521,-326]],[4,[-1401,-694,-1409,-665,-1425,-688]],[6,[-991,-459,-992,-412,-1003,-411,-1007,-445,-1e3,-452,-995,-447,-995,-459]],[23,[-258,272,-258,295,-282,294,-284,271]],[3,[-1493,-25,-1537,47,-1555,61]],[8,[1467,-1874,1467,-1846,1445,-1846,1444,-1869]],[4,[-1248,-58,-1248,-43,-1286,-42,-1286,-58]],[6,[-79,1399,-73,1418,-97,1422,-104,1399]],[4,[-1881,-1404,-1869,-1396,-1849,-1396,-1848,-1382,-1881,-1382]],[6,[1364,-1597,1394,-1597,1394,-1576,1363,-1576]],[6,[149,1234,156,1213,174,1208,179,1229]],[7,[900,1428,902,1444,864,1448,862,1432]],[7,[874,1374,896,1404,883,1414,861,1383]],[7,[850,1392,872,1423,859,1432,837,1402]],[4,[1209,-1030,1196,-1022,1178,-1056,1204,-1055]],[4,[-238,1145,-250,1166,-267,1162,-267,1140]],[26,[-546,-137,-561,-136,-566,-141,-565,-164,-546,-170]],[15,[1787,-342,1771,-353,1782,-369,1798,-358]],[4,[-608,441,-608,476,-624,476,-624,441]],[13,[12,-518,-18,-507,-24,-524,5,-535]],[5,[1501,568,1502,585,1469,583,1468,568]],[8,[-233,1182,-274,1184,-271,1168,-242,1172]],[16,[1578,1618,1562,1607,1573,1592,1589,1602]],[7,[1750,-1763,1732,-1763,1731,-1794,1749,-1794]],[9,[399,-1413,399,-1385,374,-1385,383,-1413]],[4,[1461,951,1510,970,1507,979,1457,962]],[7,[-299,1614,-329,1615,-320,1588,-304,1594,-309,1610]],[6,[1262,1445,1275,1435,1295,1461,1281,1471]],[4,[-1865,-634,-1859,-612,-1885,-611,-1886,-634]],[4,[127,1985,142,1985,124,2005,110,1987,133,1962]],[9,[-252,1772,-266,1798,-276,1792,-270,1761]],[7,[-168,-247,-181,-241,-210,-269,-201,-278]],[9,[-845,441,-850,452,-846,465,-855,465,-857,452,-865,451,-866,463,-876,463,-875,441]],[7,[863,-1098,845,-1075,830,-1087,849,-1110]],[6,[210,-1896,171,-1898,172,-1912,211,-1910]],[6,[-1289,60,-1250,61,-1250,76,-1289,75]],[6,[-179,1550,-160,1566,-175,1583,-195,1559]],[3,[311,1958,292,1966,281,1942,299,1933]],[6,[-1537,-1594,-1538,-1585,-1597,-1586,-1597,-1595]],[15,[1046,-514,1047,-485,1028,-485,1027,-514]],[4,[1416,1478,1392,1497,1381,1484,1405,1464]],[10,[920,1457,916,1501,904,1500,907,1456]],[5,[260,1126,271,1148,249,1159,239,1139]],[6,[15,1119,23,1147,35,1151,19,1161,0,1129]],[9,[1618,-1827,1599,-1827,1599,-1852,1618,-1852]],[8,[1790,-1133,1779,-1110,1750,-1124,1755,-1135,1774,-1126,1779,-1138]],[11,[-1055,-1247,-1055,-1226,-1076,-1226,-1076,-1254]],[4,[-365,1975,-371,1989,-359,1989,-359,2e3,-390,1993,-382,1974]],[8,[620,1210,591,1225,585,1206,615,1195]],[9,[-1157,-54,-1149,-39,-1184,-39,-1184,-54]],[6,[239,1724,226,1744,222,1725,204,1730,218,1710]],[6,[-1768,-1435,-1768,-1426,-1822,-1427,-1821,-1437]],[6,[-156,-1036,-150,-1017,-180,-1010,-182,-1025]],[5,[687,-258,685,-226,673,-227,668,-259]],[4,[1705,-1238,1705,-1222,1671,-1222,1671,-1237]],[4,[1202,-1150,1202,-1137,1159,-1137,1167,-1146,1159,-1150]],[4,[-788,673,-788,687,-827,687,-827,673]],[5,[1492,1174,1489,1201,1470,1201,1471,1173]],[10,[-1254,23,-1268,30,-1255,49,-1280,49,-1280,23]],[6,[-1769,-1397,-1769,-1387,-1823,-1388,-1823,-1398]],[4,[552,-641,543,-630,514,-656,523,-666]],[7,[-800,-1430,-860,-1417,-802,-1439]],[6,[876,-1524,865,-1531,865,-1507,849,-1507,849,-1533,884,-1534]],[5,[-1761,591,-1793,591,-1793,574,-1761,574]],[5,[-1761,616,-1793,616,-1793,600,-1762,599]],[6,[1583,-45,1624,-53,1630,-40,1601,-28]],[6,[-1443,-1159,-1443,-1142,-1474,-1141,-1474,-1159]],[7,[-1886,-149,-1886,-185,-1873,-186,-1872,-149]],[6,[-301,1991,-314,1991,-314,1961,-299,1961]],[6,[-1819,-1599,-1766,-1598,-1766,-1588,-1819,-1588]],[11,[-27,-1079,-46,-1073,-55,-1093,-37,-1103]],[6,[-1647,-700,-1682,-700,-1682,-715,-1647,-715]],[3,[-1015,-1905,-1027,-1888,-1047,-1895,-1040,-1916]],[5,[-1232,-495,-1247,-446,-1248,-486]],[2,[-804,-1720,-890,-1712,-890,-1718]],[4,[-1598,73,-1613,73,-1614,41,-1605,37]],[6,[-846,-1517,-785,-1508,-846,-1508]],[2,[1389,-47,1374,-33,1356,-60,1361,-67]],[13,[-1468,7,-1483,2,-1461,-29,-1455,-3]],[3,[-1964,170,-1966,198,-1996,196,-1978,186,-1977,170]],[6,[519,-919,527,-906,507,-906,509,-898,495,-894,491,-900,488,-911]],[7,[825,1771,845,1782,814,1798,804,1780]],[6,[834,1101,808,1101,808,1081,834,1081]],[9,[-1268,910,-1266,935,-1289,939,-1290,914]],[5,[-1126,865,-1115,881,-1133,881,-1133,851,-1108,851,-1108,861]],[4,[-185,1223,-179,1246,-207,1250,-197,1238,-204,1223]],[4,[38,-1703,23,-1681,6,-1688,6,-1700]],[5,[656,-1957,657,-1935,627,-1935,628,-1952]],[6,[-991,-362,-1010,-362,-1010,-377,-1016,-377,-1016,-383,-1010,-383,-1010,-388,-991,-388]],[7,[849,1784,824,1818,817,1801]],[16,[1697,-859,1682,-869,1693,-884,1708,-874]],[6,[-1640,-544,-1639,-557,-1601,-556,-1602,-542]],[7,[1711,-1576,1683,-1576,1683,-1594,1711,-1595]],[6,[-220,1899,-200,1911,-209,1931,-228,1922]],[9,[373,-391,357,-385,350,-408,371,-415]],[8,[239,1667,219,1692,207,1681,227,1657]],[4,[1954,-1894,1946,-1894,1945,-1948,1955,-1948]],[4,[-1090,-57,-1089,-40,-1126,-45,-1126,-56]],[6,[-1538,-1554,-1538,-1545,-1596,-1545,-1596,-1554]],[19,[1977,-146,1962,-157,1972,-172,1987,-161]],[3,[291,1788,304,1780,313,1794,299,1804,278,1783,292,1770,301,1779]],[4,[-742,-612,-743,-596,-774,-597,-773,-614]],[6,[1410,1203,1410,1226,1388,1227,1388,1203]],[7,[477,-880,458,-873,451,-891,472,-904]],[9,[-198,1353,-218,1363,-234,1351,-211,1336]],[8,[1873,-1831,1873,-1812,1854,-1812,1854,-1839]],[6,[209,-1875,174,-1876,174,-1889,206,-1890]],[15,[1222,-1842,1222,-1814,1204,-1814,1204,-1842]],[6,[-1648,-1589,-1701,-1588,-1702,-1598,-1648,-1598]],[6,[-225,979,-226,1001,-244,1e3,-242,986,-254,984,-256,976]],[8,[926,1414,926,1447,910,1447,909,1414]],[8,[930,1377,930,1410,914,1410,913,1377]],[15,[1859,-441,1844,-451,1854,-466,1869,-456]],[5,[-1358,-1514,-1358,-1506,-1412,-1506,-1413,-1516]],[4,[-1872,-341,-1873,-330,-1920,-331,-1916,-342]],[13,[-1693,917,-1682,937,-1712,938,-1712,917]],[11,[926,1779,915,1784,897,1748,908,1742]],[4,[-1200,-637,-1201,-608,-1219,-610,-1218,-637]],[5,[1506,696,1506,688,1544,678,1540,700]],[4,[-999,640,-999,646,-1031,648,-1030,622,-1017,622,-1013,639]],[7,[714,1126,716,1153,698,1164,698,1127]],[5,[-1795,1564,-1787,1578,-1806,1586,-1804,1554,-1785,1553]],[4,[1867,-1894,1859,-1894,1858,-1948,1867,-1949]],[4,[735,-1762,716,-1761,719,-1791,734,-1791]],[3,[1396,955,1380,997,1367,992,1389,952]],[7,[944,1172,942,1202,925,1201,927,1170]],[7,[901,1195,899,1225,882,1224,884,1194]],[7,[934,1286,933,1316,915,1315,917,1285]],[7,[938,1246,937,1276,919,1275,921,1245]],[7,[835,1277,835,1308,818,1308,818,1277]],[7,[941,1210,939,1241,922,1240,923,1209]],[6,[831,1188,831,1219,814,1219,813,1189]],[6,[-1611,-442,-1574,-441,-1575,-427,-1612,-429]],[5,[1887,-1633,1920,-1633,1921,-1615,1888,-1614]],[4,[49,-1650,56,-1619,41,-1619,37,-1650]],[8,[-692,545,-692,561,-722,561,-722,545]],[4,[311,1300,316,1311,292,1326,284,1306]],[8,[722,-1277,720,-1254,694,-1259,694,-1272]],[8,[518,-747,505,-741,492,-772,506,-778]],[7,[-1874,1248,-1874,1262,-1910,1261,-1909,1247]],[24,[151,-613,134,-606,125,-631,143,-637]],[13,[-1447,-547,-1447,-520,-1465,-520,-1465,-547]],[4,[1389,1425,1366,1444,1356,1432,1379,1413]],[4,[-1318,-509,-1322,-487,-1342,-491,-1342,-509]],[6,[719,1548,691,1559,686,1547,719,1533]],[7,[-1085,264,-1052,264,-1052,279,-1085,279]],[7,[-1349,257,-1348,276,-1376,276,-1376,256]],[5,[-241,1112,-241,1134,-266,1128,-262,1107]],[6,[1632,-84,1638,-67,1613,-58,1607,-74]],[11,[259,-709,226,-696,221,-710,233,-708,230,-713,253,-721]],[7,[-255,-922,-252,-916,-243,-920,-234,-899,-254,-894,-263,-918]],[4,[-1542,-1792,-1544,-1763,-1559,-1763,-1561,-1792]],[10,[141,1277,151,1319,139,1321,130,1280]],[6,[-1015,505,-1033,504,-1032,481,-1011,482]],[9,[-230,1535,-229,1559,-254,1560,-255,1544]],[5,[566,969,596,970,594,983,558,979,557,963,565,963]],[7,[873,1097,846,1098,845,1080,872,1079]],[44,[-162,-561,-189,-550,-195,-567,-169,-577]],[5,[-995,40,-999,70,-1010,69,-1015,40]],[6,[-137,970,-143,979,-160,965,-143,941,-134,947,-144,963]],[5,[369,1881,381,1906,362,1915,367,1902,351,1890]],[6,[1802,-933,1782,-932,1782,-956,1802,-957]],[18,[-614,591,-614,611,-639,611,-639,591]],[4,[-808,587,-808,595,-789,595,-789,606,-821,607,-821,587]],[6,[-1193,220,-1193,237,-1221,236,-1221,220]],[11,[-1807,575,-1807,590,-1838,589,-1838,574]],[4,[-183,1190,-197,1190,-197,1163,-175,1164]],[6,[-1764,650,-1794,652,-1794,635,-1764,634]],[7,[1398,-1589,1435,-1589,1435,-1576,1398,-1576]],[11,[198,1615,188,1622,168,1592,178,1585]],[4,[-1199,-1466,-1209,-1466,-1209,-1513,-1199,-1513]],[7,[-1604,792,-1603,807,-1635,804,-1636,793]],[4,[-264,1251,-266,1274,-285,1274,-288,1248]],[6,[-1522,-1673,-1462,-1666,-1522,-1665]],[6,[-1684,-638,-1653,-637,-1653,-622,-1685,-623]],[9,[-145,936,-159,957,-180,950,-175,929,-170,930,-168,948,-161,949,-153,937,-162,928,-154,925]],[5,[-952,-57,-954,-32,-972,-32,-971,-57]],[4,[60,1192,70,1215,51,1222,42,1204]],[9,[1591,-2006,1592,-1972,1575,-1973,1580,-2002]],[7,[1929,-1068,1928,-1042,1917,-1043,1904,-1069]],[4,[224,1774,207,1789,192,1771,200,1758]],[6,[-1127,757,-1098,762,-1098,773,-1120,770,-1118,786,-1128,786]],[10,[885,1619,884,1630,841,1625,843,1614]],[12,[1292,1663,1278,1653,1288,1639,1302,1649]],[12,[1309,1632,1295,1623,1305,1608,1319,1618]],[13,[1223,1548,1209,1539,1218,1524,1233,1534]],[13,[1282,1553,1268,1543,1277,1529,1292,1539]],[13,[1256,1522,1242,1513,1252,1498,1266,1508]],[14,[1249,1580,1235,1570,1245,1556,1259,1566]],[6,[268,570,251,567,261,542,269,538,275,552]],[4,[-1318,713,-1319,732,-1339,732,-1337,701]],[7,[623,-1117,623,-1091,604,-1091,604,-1117]],[3,[-7,1011,15,1031,2,1042,-17,1020]],[6,[412,-1504,447,-1503,446,-1489,412,-1490]],[4,[-958,673,-958,692,-984,692,-983,673]],[4,[-1661,-23,-1690,-23,-1691,-38,-1661,-39]],[7,[550,1184,518,1199,512,1188,544,1171]],[5,[-1805,-324,-1835,-324,-1835,-339,-1806,-340]],[6,[710,1531,686,1542,681,1530,710,1515]],[6,[-1596,-1675,-1536,-1667,-1596,-1667]],[6,[-1301,-161,-1301,-125,-1313,-125,-1314,-161]],[5,[1787,-1513,1779,-1495,1759,-1495,1760,-1514]],[5,[161,-1856,189,-1845,189,-1836,156,-1835]],[6,[1319,1493,1307,1502,1289,1478,1301,1469]],[7,[749,1597,718,1611,712,1598,743,1584]],[7,[790,1682,759,1696,754,1684,784,1670]],[6,[708,1510,677,1524,672,1512,702,1498]],[7,[690,1477,660,1491,654,1478,685,1464]],[7,[783,1666,752,1680,746,1668,777,1654]],[6,[682,1458,651,1472,646,1460,676,1446]],[6,[757,1614,726,1628,720,1615,751,1601]],[6,[732,1562,701,1575,696,1563,726,1549]],[7,[699,1492,668,1506,662,1494,693,1480]],[6,[765,1631,734,1645,729,1632,760,1618]],[7,[774,1648,743,1662,738,1650,769,1636]],[7,[740,1579,710,1593,704,1581,735,1567]],[4,[247,-1864,246,-1844,227,-1839,227,-1856,239,-1852,240,-1864,224,-1873]],[3,[-352,1963,-353,1974,-381,1969,-378,1950]],[4,[1171,-1111,1200,-1110,1200,-1095,1170,-1096]],[3,[-1891,504,-1933,546,-1897,499]],[8,[-963,266,-963,283,-974,283,-974,276,-976,282,-990,282,-990,265]],[5,[-1291,-1505,-1237,-1514,-1237,-1504]],[6,[1832,-950,1832,-928,1811,-928,1811,-950]],[7,[-88,-1312,-90,-1290,-108,-1290,-109,-1312]],[8,[481,1580,487,1593,466,1601,462,1589,477,1583,456,1580,459,1570]],[5,[-1650,-601,-1650,-573,-1666,-573,-1666,-601]],[5,[-1357,-1633,-1357,-1624,-1411,-1633,-1399,-1634]],[8,[-199,1542,-205,1564,-225,1564,-221,1542]],[5,[-1135,-1511,-1135,-1503,-1186,-1503,-1186,-1513]],[5,[-1058,-1669,-1109,-1661,-1109,-1670]],[9,[850,1536,888,1539,887,1552,849,1550]],[10,[885,1590,884,1603,846,1600,847,1587]],[8,[-672,-566,-655,-555,-673,-537,-687,-551]],[6,[-1290,-1633,-1236,-1624,-1290,-1623]],[5,[-482,184,-482,224,-494,224,-493,184]],[5,[-1261,1212,-1262,1225,-1295,1227,-1295,1215]],[7,[-1076,-742,-1076,-718,-1094,-718,-1094,-742]],[7,[437,-494,419,-487,411,-508,429,-515]],[6,[-1075,-861,-1076,-837,-1094,-838,-1093,-862]],[4,[1735,-1129,1734,-1107,1714,-1111,1715,-1130]],[4,[492,1006,505,1018,489,1023,475,993,487,987]],[5,[-1980,1379,-2003,1394,-2012,1380,-1989,1364]],[3,[-230,1010,-235,1027,-228,1027,-228,1037,-249,1031,-253,1015]],[4,[-1128,225,-1094,228,-1094,241,-1128,238]],[5,[-1358,-1552,-1359,-1544,-1412,-1545,-1412,-1554]],[5,[-362,1927,-359,1940,-345,1939,-345,1948,-378,1946,-376,1931]],[8,[-333,1742,-308,1734,-308,1755,-324,1762]],[7,[-431,425,-420,432,-406,431,-411,448,-423,445,-423,440,-425,445,-436,442]],[4,[-1861,-1415,-1866,-1441,-1848,-1441,-1850,-1415]],[8,[4,-1025,-25,-1014,-30,-1027,-1,-1038]],[5,[-1134,-1623,-1184,-1632,-1134,-1631]],[5,[-1413,-1465,-1359,-1473,-1359,-1463]],[5,[-225,-1671,-225,-1658,-259,-1658,-259,-1671]],[6,[-1979,-129,-1979,-96,-1993,-96,-1993,-129]],[3,[442,-347,427,-341,418,-367,433,-373]],[4,[-126,1421,-154,1438,-160,1425,-129,1411]],[5,[-1237,-1551,-1237,-1542,-1291,-1542,-1291,-1552]],[4,[-1975,-31,-2005,-30,-2006,-45,-1975,-45]],[6,[-1134,-1590,-1134,-1581,-1185,-1582,-1185,-1591]],[5,[-1319,-451,-1319,-433,-1343,-433,-1342,-451]],[4,[-83,1008,-62,1025,-70,1038,-83,1024,-87,1028,-96,1016]],[4,[1345,-1762,1345,-1734,1331,-1734,1328,-1762]],[7,[-1057,612,-1061,630,-1083,627,-1086,612]],[4,[-816,298,-848,299,-848,285,-816,285]],[6,[207,-1934,185,-1933,184,-1952,207,-1953]],[7,[-1349,21,-1375,31,-1349,37,-1383,37,-1383,20]],[11,[906,1737,894,1742,879,1712,891,1706]],[6,[287,1633,272,1645,258,1622,268,1612]],[3,[-1950,-1653,-1950,-1628,-1968,-1628,-1967,-1653]],[6,[-354,1838,-343,1827,-330,1847,-348,1855]],[7,[1303,-1846,1279,-1845,1293,-1875,1302,-1875]],[7,[906,1091,881,1094,879,1077,904,1074]],[6,[-1756,-638,-1756,-629,-1798,-629,-1798,-640]],[7,[-1315,-18,-1315,15,-1328,15,-1328,-18]],[16,[1781,-304,1767,-314,1776,-327,1790,-318]],[5,[-1463,-1634,-1513,-1626,-1513,-1635]],[5,[-1237,-1472,-1238,-1463,-1291,-1463,-1292,-1472]],[5,[-1060,-1469,-1060,-1460,-1111,-1463,-1110,-1471]],[6,[-1109,-1631,-1058,-1631,-1058,-1622,-1109,-1623]],[4,[-1932,-851,-1970,-850,-1970,-862,-1933,-862]],[6,[-1199,418,-1228,418,-1229,404,-1200,403]],[4,[-534,48,-535,67,-565,60,-565,53,-552,54,-552,47]],[5,[-980,-458,-980,-410,-989,-410,-989,-458]],[6,[543,628,542,635,537,606,556,603,561,630]],[6,[601,1150,568,1157,566,1143,598,1136]],[5,[7,1111,-3,1119,-23,1095,-12,1086]],[4,[-128,1038,-129,1046,-154,1046,-153,1022,-138,1023,-139,1038]],[7,[-1854,-392,-1855,-379,-1885,-379,-1885,-394]],[4,[-40,1488,-55,1482,-51,1466,-33,1465]],[4,[1715,-1872,1715,-1844,1696,-1845,1701,-1872]],[5,[-1236,-1590,-1237,-1582,-1290,-1583,-1289,-1591]],[6,[-1133,-1670,-1133,-1662,-1184,-1662,-1183,-1671]],[3,[-1057,708,-1057,731,-1084,727,-1084,718,-1072,718,-1067,708]],[9,[-1357,41,-1357,59,-1380,59,-1380,40]],[4,[593,1105,558,1109,558,1095,592,1092]],[6,[530,1795,541,1818,523,1827,528,1815,512,1803]],[7,[897,1352,896,1371,873,1370,874,1351]],[6,[-1059,-1503,-1111,-1502,-1111,-1511,-1060,-1510]],[10,[449,-1396,449,-1381,421,-1381,421,-1397]],[4,[219,1421,199,1423,194,1404,214,1402]],[11,[218,-668,232,-642,218,-635,207,-664]],[5,[593,1121,561,1125,559,1111,589,1111]],[6,[-1134,-1550,-1134,-1542,-1185,-1540,-1185,-1550]],[3,[-1705,-6,-1715,-6,-1716,-46,-1705,-46]],[7,[-18,1754,-34,1748,-16,1728,-3,1735]],[4,[-1113,328,-1103,349,-1117,354,-1125,336]],[4,[535,805,512,813,508,803,514,801,512,795,528,785]],[6,[-578,-1960,-612,-1973,-577,-1972]],[6,[835,1372,848,1390,833,1402,831,1387,818,1386]],[4,[-114,1645,-103,1661,-119,1674,-127,1663,-115,1655,-134,1652]],[11,[886,1702,875,1707,862,1676,874,1671]],[11,[-981,534,-1002,534,-1002,514,-981,513]],[12,[1736,-781,1722,-790,1731,-804,1745,-794]],[8,[316,282,302,273,311,260,325,269]],[6,[-153,-1809,-153,-1792,-177,-1792,-176,-1810]],[12,[-1766,-1,-1760,13,-1793,14,-1792,1]],[7,[868,1350,867,1373,848,1372,849,1349]],[6,[-41,-1574,-66,-1574,-66,-1590,-41,-1591]],[6,[110,1166,119,1187,103,1195,103,1177,92,1172]],[4,[-169,1646,-175,1671,-192,1654]],[8,[-896,-1433,-896,-1391,-906,-1391,-906,-1433]],[8,[-144,1710,-128,1715,-137,1735,-156,1724]],[3,[-435,344,-459,345,-459,329,-436,326]],[5,[-1681,135,-1677,162,-1693,162,-1693,137]],[6,[-90,1201,-83,1224,-102,1225,-108,1202]],[8,[1881,-946,1880,-936,1851,-933,1851,-949]],[4,[527,1001,516,1007,499,977,510,971]],[7,[-1504,298,-1504,312,-1533,312,-1534,298]],[6,[665,1424,681,1416,666,1406,695,1395,694,1412]],[6,[242,1701,228,1696,245,1674,257,1684]],[8,[-85,-1009,-114,-998,-119,-1010,-90,-1021]],[9,[-962,-1428,-962,-1419,-1005,-1416,-1005,-1426]],[6,[-282,1849,-259,1855,-267,1875,-282,1863,-287,1870]],[7,[-1296,26,-1296,59,-1308,59,-1308,26]],[6,[1448,672,1471,674,1469,694,1447,692]],[5,[-1367,-1594,-1359,-1585,-1411,-1584,-1412,-1592]],[3,[-865,227,-865,244,-889,244,-889,227]],[6,[-1135,-1471,-1135,-1463,-1186,-1463,-1186,-1471]],[8,[872,1217,855,1218,855,1194,872,1193]],[10,[208,1630,198,1655,183,1650,195,1626]],[8,[554,1198,525,1212,519,1202,549,1186]],[7,[-1251,-15,-1252,-3,-1284,-3,-1284,-16]],[6,[-1851,1615,-1861,1602,-1844,1585,-1833,1602]],[6,[-1463,373,-1477,373,-1478,345,-1463,345]],[5,[-1320,-688,-1320,-665,-1338,-665,-1338,-688]],[6,[469,1001,440,1015,435,1004,464,989]],[6,[-1463,-1593,-1463,-1585,-1513,-1585,-1513,-1594]],[3,[1140,-1657,1136,-1683,1177,-1684,1139,-1677]],[17,[1737,-198,1724,-207,1733,-220,1746,-211]],[4,[-141,1584,-129,1603,-145,1617,-156,1596]],[7,[-1958,-32,-1972,-31,-1972,-60,-1958,-60]],[4,[1917,-816,1916,-801,1889,-802,1889,-817]],[8,[-224,1603,-224,1617,-254,1621,-250,1602]],[4,[-643,286,-639,299,-652,299,-652,308,-663,307,-662,286]],[7,[551,1204,558,1217,527,1228,522,1217]],[4,[1959,-1835,1958,-1815,1938,-1815,1938,-1835]],[9,[-1052,300,-1051,319,-1073,319,-1073,300]],[7,[615,1193,581,1204,578,1191,612,1182]],[6,[1416,-1085,1421,-1103,1439,-1101,1436,-1079]],[4,[-1040,-1464,-1048,-1463,-1048,-1508,-1038,-1506]],[3,[834,-588,835,-543,827,-543,824,-588]]],trees:[204,-81,-410,-276,-458,-83,-266,-556,-480,-388,245,-163,233,270,-405,-568,-66,-103,-255,422,-261,-552,-300,82,-345,-455,-295,-412,-468,-317,-350,-197,-212,429,159,47,-275,-437,-247,367,44,45,-14,-104,2,-394,-5,221,-243,452,-419,-111,-119,-606,112,-433,-376,-462,-265,235,237,-21,-81,-143,-281,-72,97,-613,-402,237,-295,-403,-329,118,-247,467,-288,-524,105,-489,-467,-399,-401,-595,-59,-464,-346,-95,-336,-442,247,326,-86,-172,-294,447,-447,476,-355,-45,220,-135,-270,220,-299,-589,244,340,-18,-93,-143,-325,96,-3,100,110,27,38,-324,-228,89,-384,-422,-540,-322,155,56,193,-215,231,45,43,-245,-160,-296,-206,235,141,229,128,-436,-270,125,-65,197,-230,113,-178,-242,-329,-9,552,104,-140,131,-390,-363,358,-424,-273,-138,520,-376,-527,-183,200,-227,141,-334,494,-418,-346,-389,350,17,245,230,80,-18,187,-121,554,-243,-574,-41,-556,-108,-164,-91,-353,-305,-558,-240,-565,-457,438,-261,467,-338,416,46,-404,-413,540,-87,-586,-342,436,-214,150,-316,56,-347,-458,-426,449,-449,-263,-118,274,-166,-548,-72,-350,-451,-156,176,-85,-344,19,-321,-79,-197,-553,-239,285,-188,-354,57,159,-320,-591,-436,-180,-273,-450,-239,-336,-342,-77,-212,51,193,-594,-479,13,35,184,91,-63,164,-576,-387,-188,-444,216,-268,237,-236,-608,112,-464,-17,-311,-122,557,-275,487,-152,360,-472,-388,42,-339,70,15,-4,-385,-396,365,-36,47,-16,-104,-182,401,214,355,255,-562,161,-405,-427,545,-346,-486,-384,-501,-177,-92,-170,-302,-175,-481,-169,-230,-43,15,-415,-204,-136,-261,-431,-85,-391,-78,-384,-534,-319,-98,-366,342,-446,-141,-443,363,-75,-160,-209,78,-29,67,-417,541,-438,276,198,-550,76,-187,-394,361,-396,-498,-130,-602,-359,-220,-192,49,-201,220,-66,531,-253,377,224,278,58,-322,-82,-336,-275,-29,63,1,-212,305,-206,235,-398,489,13,-559,247,182,-380,-280,-479,-559,-91,-238,-304,145,-291,412,-299,-379,-193,-477,-230,309,-375,217,-278,487,-223,-581,-389,-8,84,-8,-315,-548,-352,244,-449,-327,-281,49,-292,443,232,289,-333,57,-428,-577,222,128,-306,-71,-80,557,-278,224,-385,-574,-426,-171,-145,-261,171,-94,243,303,68,-284,98,-250,-277,41,-59,504,-424,-280,-82,-611,-295,-426,-324,204,-153,335,-369,517,-161,353,-353,-214,-311,222,-434,369,146,-77,-257,-602,-269,-410,26,190,239,12,-7,-507,-158,275,-352,-83,-320,-104,6,-383,-130,510,133,-419,-340,230,-442,350,-416,-584,198,-595,-339,-505,-356,-438,-129,-592,-196,210,192,-591,-343,-168,-338,-103,-286,-201,148,-402,-454,-89,-360,-563,-184,-545,-151,-286,-382,-477,-432,170,-374,296,-327,-586,-243,229,-450,-35,-245,-438,132,-44,-207,-429,90,90,-209,137,-194,131,-200,-500,180,-539,60,-604,-239,-410,-1464,-141,298,-545,-1130,930,-1238,173,-1216,-1230,1199,1379,511,-1033,91,-261,571,211,872,982,-1368,-1025,842,-508,-1507,144,-1229,1160,-1301,-703,62,-896,530,-1188,-1095,-913,-1030,984,773,960,1320,-880,-1146,-1013,1238,-79,-782,448,664,834,-136,560,-425,-1412,1336,1019,-397,-570,-977,-1192,-1464,801,-939,-558,-438,-85,305,1387,920,-1144,-596,-175,-627,-245,965,-1295,-482,-823,-265,140,-695,-1354,-1163,-1421,-58,-1451,-170,77,759,9,76,964,1081,-1353,297,1233,-1013,190,-1074,767,-1489,-832,837,-679,-1266,632,1313,84,-1409,-62,-489,-1195,-1135,-164,-1178,-503,-271,-82,1329,1303,-820,-772,321,-454,-1451,-1236,-878,697,1029,-1384,-794,-778,1410,1424,28,-691,-531,421,-872,-827,1390,1359,1284,1030,201,-1286,1020,-1379,-1325,696,-891,-147,-1182,-1499,-309,-771,-825,-841,329,700,495,-1347,547,1241,507,321,1200,-312,-1476,-526,-317,-680,-587,-317,-233,912,-827,-1467,-630,-35,105,-1312,953,815,606,287,-1343,-1116,749,1027,1478,831,-1299,511,-596,324,-544,497,1224,1482,-1327,1168,604,-1392,79,1285,78,-677,760,1455,269,-1322,1376,-616,-806,-842,-1066,-1424,98,-1199,-1421,330,1130,-1358,565,1006,1255,1279,124,-1355,-1308,-618,-201,351,477,-1219,104,-1340,-773,-322,883,-1499,649,1353,587,-835,-909,-55,-252,-1359,-996,683,1334,-880,-1258,917,321,-71,-1164,430,-1096,-592,-1075,-27,-1424,1110,549,932,-35,1245,924,-858,-467,-1340,1416,776,-1318,534,-1070,209,1068,-129,-178,-1344,873,211,-278,-1072,-125,-1320,-1148,-1271,-227,-1096,-1365,-907,178,-274,1301,-886,-1423,928,1121,-1046,-1464,230,-664,322,248,-733,-1168,-1390,-1208,836,-1081,770,-686,-413,1306,992,370,248,211,-764,-625,226,-668,-897,-926,-1269,71,-991,340,-617,-109,569,-860,705,810,-639,708,662,1496,366,-348,-1247,-1458,276,854,-193,505,181,-1008,34,1173,-975,641,-996,416,-121,-1015,-436,-178,1117,362,-80,140,-498,-741,643,962,-678,-1421,-978,-14,1038,-1450,-1011,-558,-27,-61,-1178,1281,-52,-905,-25,922,-684,264,-1234,-781,-944,29,-974,-1254,439,-1199,-1405,-918,-715,807,-162,-1065,542,1494,369,612,1021,863,-760,846,-1197,-1123,23,-953,185,-201,953,811,-23,-304,-1135,-1490,-56,857,154,-1193,-24,721,-1039,-841,-1125,-1435,1230,1403,-399,-1472,707,-806,842,807,-803,25,907,313,76,440,-269,1033,95,-762,-1201,594,1165,457,-562,995,-248,1217,1427,879,-666,-1303,-609,-972,13,-1225,-366,-13,958,-637,503,672,206,1128,-967,300,1375,-447,244,-1059,-746,-1152,-1428,76,717,553,-971,699,-1040,-499,-417,-218,1433,1300,-262,281,-1301,-410,-519,369,-1487,768,-1285,-1064,503,-800,354,-14,577,-1358,-975,-1431,74,779,-1028,-1226,689,-1270,-1087,861,19,70,-380,-1426,969,120,-1043,1324,1510,306,-68,-991,429,-1383,-622,-1169,794,-63,-646,850,62,-1504,-1327,548,-1194,-192,335,-882,-31,-217,79,651,-1008,-71,1493,331,707,770,-1433,-94,-690,1091,21,579,-1271,-969,-914,-1394,347,-960,25,-1004,-1386,-103,746,726,-579,-1299,701,-1283,-408,703,-1174,608,-885,757,-1480,-1024,707,-1280,1069,1420,1234,199,-1253,414,870,265,1332,-1424,306,784,-1001,504,-186,-857,-680,157,-542,864,-1319,-892,-1466,-1424,321,-1298,183,-836,-1039,-51,-402,-894,285,713,904,-976,-1225,456,-341,95,-481,-542,-1352,-1175,1123,830,-142,-1436,1260,-488,537,1335,1256,93,-1234,837,21,853,405,-1078,-1263,1372,-1363,256,-304,365,-915,43,-1299,-1093,25,252,-569,612,-1352,-988,-631,1245,-842,-270,-1291,-946,-972,315,-787,-1426,587,1073,-868,-574,302,-790,-1255,-1493,-352,-420,-577,-1307,-775,-1458,-156,1281,1165,839,-447,-750,-7,582,727,151,103,1333,-604,-569,647,-879,360,-1233,351,16,20,1478,1124,-197,946,-869,-809,-826,-44,262,1188,1439,-1227,1378,681,-987,-728,105,939,-1439,1127,1330,-1325,-1262,423,873,193,678,-1234,-258,-503,-1127,350,1252,1376,-833,600,-436,-1487,1172,-1128,-699,61,-1338,822,92,-1228,-659,-150,1289,-498,-453,-878,678,-1255,-139,-746,-632,-489,-912,231,-1388,-791,-943,-564,26,1009,-1458,-1427,-1124,1129,-844,-766,1494,647,-41,1096,1505,957,1319,-610,1264,1012,-299,-1503,-63,-1324,-220,236,-1271,1254,136,-987,-1118,1155,1386,-436,621,-853,944,-1228,-112,1368,-627,-5,767,1484,1239,1066,1436,705,716,-1236,-279,-33,-1192,1213,-1034,-1362,-15,19,-270,1227,888,-558,-1221,168,-551,183,-1398,119,1103,-689,-881,365,-809,-1202,-1286,377,271,1132,1052,-699,-1236,-515,-813,398,-888,-1209,-957,-440,470,-1422,372,-333,-1245,-1156,21,1479,31,-1457,-1161,-1145,1464,1249,-1098,-901,1144,-1463,-1061,450,1402,1285,1040,-551,1207,1421,610,-233,-159,1121,631,-53,-833,608,1117,-1490,1320,-206,894,452,1238,-1166,-644,-298,1482,1125,-1420,625,-1014,-1042,-1027,1232,1254,-170,1047,-543,1174,-1452,675,1359,-260,-1313,-1018,-815,804,482,-926,-1094,6,1367,-972,206,828,-887,-393,-736,-386,-1257,-970,543,537,280,-1363,-13,1403,731,-915,-364,1428,-1443,275,1328,754,164,-829,-1284,115,1240,-632,-1012,-172,1006,163,1454,906,131,275,-249,739,-237,585,14,1179,-60,29,-666,-663,198,442,790,-330,-218,1255,-834,-463,-968,326,110,422,-1169,-1263,-143,-750,405,-174,237,-1190,597,-1312,95,-184,1024,-1422,-798,-1394,-726,-357,-590,-957,55,232,222,725,-142,-1168,-125,502,-380,1342,-17,49,-1170,16,-353,-671,-911,-721,-619,284,263,-1018,-820,215,99,877,-577,572,225,-871,192,1338,-1465,-513,-579,448,-1104,618,1143,1222,-52,1171,140,-166,-714,-1278,-407,-1428,495,-1223,1224,150,-629,676,-592,-1339,1155,569,-714,431,-422,25,-680,1046,-736,315,55,477,-720,-369,-1484,666,978,713,1424,772,-1186,-877,700,462,-1420,90,-940,-1479,1226,-713,455,697,-1136,454,-455,875,-407,-972,141,-164,-1139,337,-1328,1361,1451,556,-1116,314,745,722,-298,-1392,-862,-1223,997,-1461,-1116,813,-475,945,103,462,-361,1504,-1233,1056,667,514,1105,764,-1014,-116,1011,-1470,1097,600,222,1494,658,1250,-1024,-1072,1038,-293,1263,-1315,-83,245,-1324,1366,1076,1335,-1005,763,-1493,-563,-628,-113,1326,714,-212,-941,411,816,677,726,909,120,1263,-92,1362,-171,1362,-961,622,-1249,-377,-403,-263,-1302,-1111,-807,-153,-975,738,-1389,985,-974,-604,-812,348,637,1161,18,-1328,-1395,-1253,-1123,-979,-616,-1056,1059,-424,-965,3,-1386,-46,-597,403,1393,937,-924,-913,1272,-937,887,-359,-975,-1078,-665,501,-980,-1214,-1299,1079,111,-1451,225,-941,-1425,550,-1440,-1317,947,-1187,1163,-1468,-530,-879,-875,550,183,-12,-1016,-424,1499,1481,438,661,1089,-124,-758,-1371,-960,76,-728,-33,558,-1191,-985,-87,484,195,1398,1371,27,-1172,-192,-1435,-875,851,190,-1299,-606,-516,-604,-1021,-445,-817,-1394,868,-609,-693,153,-1301,-869,-965,626,-1450,-1448,-862,529,-1421,-1059,978,994,652,-423,-1472,-1380,287,-878,-1452,-1023,-415,1445,-918,803,390,-1280,-1143,-787,503,779,1114,-1099,-891,-1320,583,-429,598,-687,-186,272,1361,-932,855,-1358,-975,-847,624,1142,-704,1248,-416,-1377,783,-1026,1113,975,-434,-1210,-874,926,-1438,-137,158,-948,-662,-1301,1241,-1472,859,-1379,-639,609,-1308,-716,-586,-1373,-779,1276,-63,692,-31,-708,-439,1241,1125,-1323,944]};function jo(i){let t=[];for(let e=0;e<i.length;e+=2)t.push(new ct(i[e]*.1,i[e+1]*.1));return t[0].equals(t.at(-1))&&t.pop(),t}function Ne(i,t,e,n,s=0){return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>{let a=r*e/2,l=o*n/2;return new ct(i+a*Math.cos(s)-l*Math.sin(s),t+l*Math.cos(s)+a*Math.sin(s))})}function zc(i,t,e,n){return Array.from({length:n},(s,r)=>new ct(i+e*Math.cos(r*6.283185/n),t+e*Math.sin(r*6.283185/n)))}function kc(i,t){let e=3308,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=[],r=[],o=[],a=[],l=[2.1,.88,.24],c=[.41,1.48,2.3],h=[2.4,.24,1.27],u=[1.6,.1,.15],f=new Map,d=(C,x)=>C*1e3+x;function g(C,x){let{min:M,max:_}=new Ji().setFromPoints(C),R={poly:C,height:x,min:M,max:_};for(let P=Math.floor((M.x-10)/10);P<=Math.floor((_.x+10)/10);P++)for(let U=Math.floor((M.y-10)/10);U<=Math.floor((_.y+10)/10);U++){let F=d(P,U);f.has(F)||f.set(F,[]),f.get(F).push(R)}}function v(C,x){let M=0;for(let{poly:_,height:R,min:P,max:U}of f.get(d(Math.floor(C/10),Math.floor(x/10)))||[]){if(R<=M||C<P.x-9||C>U.x+9||x<P.y-9||x>U.y+9)continue;let F=!1,B=100;for(let k=0,Q=_.length-1;k<_.length;Q=k++){let K=_[Q],nt=_[k],Z=nt.x-K.x,dt=nt.y-K.y;K.y>x!=nt.y>x&&C<K.x+Z*(x-K.y)/dt&&(F=!F);let bt=me.clamp(((C-K.x)*Z+(x-K.y)*dt)/(Z*Z+dt*dt||1),0,1);B=Math.min(B,(K.x+Z*bt-C)**2+(K.y+dt*bt-x)**2)}let W=F?0:Math.sqrt(B);M=Math.max(M,R*(1-me.smoothstep(W,1.48,Math.min(9,2.9+R*.31))))}return M}function m(C,x,M,_=0,R=0,P=0,U=0){s.push(C.x,x,C.y),r.push(...M),o.push(_,R),a.push(P,U)}function p(C,x,M,_=[]){let R=On.triangulateShape(C,_),P=C.concat(..._);for(let U of R)for(let F of U)m(P[F],x,M)}function w(C,x,M,_,R=0,P=0){for(let U=0;U<C.length;U++){let F=C[U],B=C[(U+1)%C.length],W=F.distanceTo(B);if(W<.004)continue;let k=.61+.39*Math.abs((B.x-F.x)*.69/W+(B.y-F.y)*.72/W),Q=_.map(Z=>Z*k),K=Math.max(1,Math.round(W*3.9)),nt=Math.max(1,Math.round((M-x)/.375));m(F,x,Q,0,0,R,P),m(B,x,Q,K,0,R,P),m(B,M,Q,K,nt,R,P),m(F,x,Q,0,0,R,P),m(B,M,Q,K,nt,R,P),m(F,M,Q,0,nt,R,P)}}function b(C,x,M,_){w(C,x,M,_),p(C,M,_)}function y(C,x,M,_,R,P=0,U=0){let F=x.x-C.x,B=x.y-C.y,W=Math.hypot(F,B);if(W<.01)return;let k=new ct(-B,F).multiplyScalar(_*.5/W);for(let[Q,K]of[[1,1],[0,1],[0,-1],[1,1],[0,-1],[1,-1]])m((Q?C:x).clone().addScaledVector(k,K),M,R,Q?0:W,K,P,U)}function A(C,x,M,_,R,P){let U=new ct(x,M);for(let F=0;F<C.length;F++){let B=P.map(W=>W*(F%2?.68:1));m(C[F],_,B),m(C[(F+1)%C.length],_,B),m(U,R,B)}}for(let C of qn.coasts){let[x,...M]=C.map(jo);p(x,.24,[.027,.065,.068],M);for(let _ of[x,...M]){w(_,0,.245,[.062,.074,.135]);for(let R=0;R<_.length;R++){let P=_[R],U=_[(R+1)%_.length];if(Math.abs(P.x)>214||Math.abs(P.y)>214)continue;y(P,U,.253,.18,[.165,.134,.138]);let F=Math.ceil(P.distanceTo(U)/1.37);for(let B=0;B<F;B++){let W=P.clone().lerp(U,B/F),k=W.x<0&&W.y<40?c:l;w(Ne(W.x,W.y,.085,.085),.13,.36,k)}}}}for(let[C,x]of qn.roads){let M=jo(x);for(let _=1;_<M.length;_++){let R=M[_-1],P=M[_];y(R,P,.263,C?1.25:.75,[.014,.019,.039],-1,n()*90)}}for(let[C,x,M,_]of[[-12,25,2,25],[-15,6,-4,6],[-15,9,-3,10],[-36,-26,-24,-31],[-76,-69,-59,-68],[-73,-117,-61,-116],[-70,-137,-58,-137],[32.5,39,38,52],[83,22,84,38],[-42,61,-30,69],[-39,80,-23,77],[-64,74,-46,74]]){let R=new ct(C,x),P=new ct(M,_),U=R.distanceTo(P),F=Math.atan2(_-x,M-C),B=Ne((C+M)/2,(x+_)/2,U,1.45,F);b(B,1.12,1.42,[.12,.09,.135]),g(B,1.42),y(R,P,1.435,1.33,[.026,.027,.048],-1,8);for(let[W,k,Q]of[[0,3,-1],[1,2,1]]){let K=[B[W],B[k]],nt=P.clone().sub(R).normalize().multiplyScalar(4.5*Q);K.push(K[1].clone().add(nt),K[0].clone().add(nt));for(let Z of[0,1,2,0,2,3])m(K[Z],Z<2?1.43:.27,[.066,.067,.1]);for(let[Z,dt]of[[0,3],[1,2]])m(K[Z],.265,[.068,.056,.095]),m(K[dt],.265,[.068,.056,.095]),m(K[Z],1.426,[.068,.056,.095]);g(K,1.42)}for(let W of[0,2])y(B[W],B[W+1],1.46,.062,c);for(let W=1;W<U;W+=3.2){let k=R.clone().lerp(P,W/U);w(Ne(k.x,k.y,.28,1.16,F),0,1.15,[.14,.11,.18]),w(Ne(k.x,k.y,.32,1.19,F),.91,1.09,l)}}for(let[C,x]of qn.buildings){let M=jo(x),_=C*.1+.24,R=new Ji().setFromPoints(M),{x:P,y:U}=R.getCenter(new ct),F=(Z,dt)=>Math.hypot(P-Z,U-dt)<1.32,B=1+Math.floor(n()*3),W=0;F(-25.3,-36.2)&&(M=zc(P,U,2.28,36),_=13.96,B=2),F(-2.6,-16.8)&&(M=Ne(P,U,4.43,5.12,-.38),_=16.8,B=3,W=2.5),F(-13.3,-40.4)&&(_=15.8,B=3),F(-5.3,-33.6)&&(_=16.6,M=Ne(P,U,5.55,4.9,-.38),B=2),F(1.6,-6.6)&&(_=10.4,B=2),F(18.3,-33.4)&&(_=12.9,W=1.6,B=3),F(10,-30.2)&&(_=14.2,B=1);let k=n()*95,Q=[[0],[.094,.089,.162],[.069,.102,.175],[.035,.133,.191]][B].map(Z=>Z*(.76+k*.004)),K=W&&_<15?h:B===2?l:c,nt=Math.max(.65,_);if(w(M,.24,nt,Q,B,k),p(M,nt,[.061,.076,.121]),nt>1.2){let Z=M.map(dt=>dt.clone().lerp(new ct(P,U),.04));w(Z,nt,nt+.11,[.15,.17,.232]);for(let dt=0;dt<Math.min(5,Math.floor((R.max.x-R.min.x)*.68));dt++){let bt=Ne(P+dt*.58-.66,U-.65,.38,.78,-.38);b(bt,nt,nt+.21,[.102,.12,.19])}}if(nt>4.1)if(w(M,nt-.09,nt,K.map(Z=>Z*.69)),W){A(M,P+.42,U,nt,nt+W,[.096,.134,.28]);for(let Z=0;Z<6;Z++){let dt=1-Z/6,bt=M.map(H=>H.clone().lerp(new ct(P+.42,U),1-dt*1.013)),tt=nt+W*Z/6;w(bt,tt,tt+.058,W>2?l:h)}}else b(Ne(P,U,1.18,1,-.38),nt,nt+.34,[.041,.065,.097]),w(Ne(P,U,.087,.087),nt+.34,nt+.56,u);g(M,nt+W+(W?0:.34))}for(let{x:C,y:x}of jo(qn.trees)){let M=n()<.36,_=M?.85+n()*.49:.61+n()*.43,R=[.019+.023*n(),.114+.09*n(),.08+.04*n()];if(w(Ne(C,x,.072,.072),.24,_,[.12,.068,.042]),M){let P=new ct(C,x);for(let U=0;U<8;U++){let F=U*.7854+C,B=.35+n()*.23,W=new ct(C+B*Math.cos(F),x+B*Math.sin(F)),k=new ct(-Math.sin(F),Math.cos(F)).multiplyScalar(.097),Q=P.clone().lerp(W,.6);for(let K of[-1,1])m(P,_-.12,R),m(Q.clone().addScaledVector(k,K),_+.123,R),m(W,_-.18,R)}}else{let P=zc(C,x,.24+n()*.36,6);A(P,C,x,_-.14,_+.32,R),A(P,C,x,_-.14,_-.39,[.016,.071,.062])}n()<.2&&w(Ne(C+.12,x+.06,.063,.063),.26,.46,l)}for(let[C,x]of[[-6,32],[3,57],[12,73],[28,92],[43,115],[17,45],[50,39],[75,31],[-48,96],[-83,126],[111,71],[125,4],[-38,-35]]){let M=Ne(C,x,.64,1.9,-.33);b(M,.025,.19,[.21,.23,.39]);let _=new ct(C,x);m(M[0],.27,[.5,.36,.21]),m(_,1.68,[.64,.59,.44]),m(M[2],.27,[.76,.65,.5]),w(Ne(C,x,.04,.04),.13,1.68,[.14,.16,.2]),w(Ne(C,x,.068,.068),1.67,1.78,l),g(M,1.74)}let E=new se;for(let[C,x,M]of[["position",s,3],["shade",r,3],["grid",o,2],["style",a,2]])E.setAttribute(C,new Wt(x,M));let L=new ue({side:ve,uniforms:t,vertexShader:`
      attribute vec3 shade;
      attribute vec2 grid,style;
      varying vec3 c,world;
      varying vec2 cell,info;
      void main(){
        c=shade;cell=grid;info=style;world=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 c,world;
      varying vec2 cell,info;
      uniform float night,time;
      uniform vec3 beast;
      float hash(vec2 p){return fract(sin(dot(p,vec2(33.61,51.88)))*8429.31);}
      void main(){
        vec3 eye=cameraPosition-world;
        float d=length(eye);
        // Cut away foreground walls that get between the chase camera and the ray.
        vec3 axis=beast-cameraPosition;
        float along=dot(-eye,axis)/max(dot(axis,axis),.001);
        if(cameraPosition.y>0.&&along<.95&&length(eye+axis*along)<2.38)discard;
        vec3 tint=c*mix(vec3(1.9,1.23,1.22),vec3(.36,.47,.61),night);
        if(info.x>.5){
          vec2 pane=abs(fract(cell)-.5);
          vec2 aa=min(fwidth(cell)*.54,vec2(.42));
          float style=floor(info.x+.5),seed=floor(info.y);
          vec2 glass=1.-smoothstep(vec2(.41,.315)-aa,vec2(.41,.315)+aa,pane);
          float band=hash(vec2(seed,floor(cell.y)));
          float lamp=hash(floor(cell)+seed);
          float lit=smoothstep(.79,.86,lamp+.1*band);
          if(style==2.)lit+=.48*step(.93,band);
          vec3 warm=mix(vec3(1.65,.73,.24),vec3(.34,.76,1.32),step(.65,band));
          tint*=.48+glass.y*(.29+glass.x*.44)+.36*band;
          tint+=glass.x*glass.y*lit*warm*(.15+.85*night);
          tint+=vec3(.03,.07,.16)*smoothstep(1.,14.,world.y);
          if(style==3.)tint+=.085*(1.-glass.x);
        }else if(info.x<-.5){
          float side=sign(cell.y);
          float car=fract((cell.x+side*time*1.54+info.y)/4.);
          tint+=step(.91,abs(cell.y))*vec3(.31,.16,.05);
          tint+=step(car,.077)*(1.-smoothstep(.07,.27,abs(abs(cell.y)-.51)))*mix(vec3(1.9,.18,.06),vec3(1.9,1.37,.63),step(0.,side));
        }else if(max(c.r,c.b)>.75)tint=c;
        if(world.y<.25)tint*=.76+.17*sin(world.x*.52+world.z*.74)+.055*hash(floor(world.xz*6.));
        vec3 mist=mix(vec3(.54,.25,.234),vec3(.039,.053,.143),night);
        mist+=vec3(-.076,.092,.108)*4.*night*(1.-night);
        float fog=1.-exp(-.000049*d*d);
        gl_FragColor=vec4(mix(tint,mist,fog),1.);
      }`});return i.add(new ae(E,L)),{clearance:v}}function Vc(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d");t.translate(512,512),t.scale(.25,.25);function e(n){t.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)t.lineTo(n[s],n[s+1])}t.fillStyle="#091934",t.fillRect(-2048,-2048,4096,4096),t.fillStyle="#35506b",t.strokeStyle="#81adbb",t.lineWidth=3;for(let n of qn.coasts){t.beginPath();for(let s of n)e(s);t.fill("evenodd"),t.stroke()}t.strokeStyle="#547088",t.lineWidth=3,t.beginPath();for(let[,n]of qn.roads)e(n);t.stroke(),t.fillStyle="#ffc892";for(let[n,s]of qn.buildings)n>49&&(t.beginPath(),e(s),t.fill());return i}var Se=i=>document.querySelector(i),{clamp:ta,damp:xi,degToRad:g5}=me,Zp=new Set(["KeyA","KeyD","KeyW","KeyS","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"]),A1=162;function Hc(){return{x:-5.8,z:50,y:7.8,altitude:7.8,yaw:-.077,bank:0,pitch:0,speed:4.1,hover:!1,turningBack:!1}}function Jp(i,t,e,n){let s=Math.max(1,Math.ceil(e*60)),r=e/s;for(let o=0;o<s;o++){let a=Math.hypot(i.x,i.z),l=i.x*Math.sin(i.yaw)-i.z*Math.cos(i.yaw);a>A1-12&&l>0&&(i.turningBack=!0),(a<A1-15||l<-a*.65)&&(i.turningBack=!1);let c=t.turn;if(i.turningBack){let p=Math.atan2(-i.x,i.z)-i.yaw;c=Math.sin(p)<0?-1:1}i.speed=xi(i.speed,i.hover?0:t.boost?10.2:4.1,4.4,r),i.bank=xi(i.bank,c,5.6,r),i.yaw+=i.bank*r*(i.turningBack?1.93:1.24);let h=Math.sin(i.yaw),u=-Math.cos(i.yaw);i.x+=h*i.speed*r,i.z+=u*i.speed*r;let f=Math.min(1,A1/Math.max(.01,Math.hypot(i.x,i.z)));i.x*=f,i.z*=f,i.pitch=xi(i.pitch,t.lift,5.5,r),i.altitude=ta(i.altitude+i.pitch*r*(t.boost?7.8:4.3),1.23,42);let d=i.speed*.36,g=n(i.x,i.z)+1.22,v=n(i.x+h*d,i.z+u*d)+1.22,m=n(i.x-h*2.6,i.z-u*2.6)+.68;i.y=Math.max(g,xi(i.y,Math.max(i.altitude,g,v,m),i.y<v?6.2:3.3,r))}}function $p(i,t){return i<-38&&t<-10?"West Bank":i<-14&&t>68?"Davis Islands":i>107?"Port of Tampa":i>22&&t>50?"Harbour Island":i>26&&t>20?"Garrison Channel":i>32?"Channel District":t<-85?"North Downtown":i<-56?"Bayshore":t>54?"Hillsborough Bay":t>2||i<-26?"Hillsborough River":"Downtown Tampa"}function Gc(i,t,e){let n=Se("#hud"),s=Se("#stick"),r=new Set,o=Se("#radar"),a=o.getContext("2d"),l=Hc(),c,h,u,f=!1,d=!1,g=0,v=0,m=0,p={turn:0,lift:0,boost:!1},w=new ct,b=[["Blue hour",.72,.296],["Midnight",1,.88],["Sunset",.04,.055]];function y(){Se("#hover").textContent=l.hover?"Resume":"Hover",Se("#hover").setAttribute("aria-pressed",l.hover)}function A(){l=Hc(),L(),y(),v=8,m=0}function E(){u=null,s.hidden=!0,w.set(0,0)}function L(){E(),f=!1,r.clear(),Se("#boost").classList.remove("pressed")}function C(){l.hover=!l.hover,y()}Se("#homeFlight").onclick=A,Se("#hover").onclick=C,Se("#day").onclick=()=>{g=(g+1)%b.length,Se("#day span").textContent=b[g][0]};let x=Se("#boost");x.onpointerdown=_=>{x.setPointerCapture(_.pointerId),f=!0,l.hover&&C(),x.classList.add("pressed")},x.onlostpointercapture=x.onpointercancel=x.onpointerup=()=>{f=!1,x.classList.remove("pressed")},x.oncontextmenu=_=>_.preventDefault(),e.addEventListener("pointerdown",_=>{!d||u||_.button!==0||(v=0,e.setPointerCapture(_.pointerId),e.focus({preventScroll:!0}),u={x:_.clientX,y:_.clientY,id:_.pointerId},s.hidden=!1,s.style.left=u.x+"px",s.style.top=u.y+"px")}),e.addEventListener("pointermove",_=>{if(!d||!u||u.id!==_.pointerId)return;let R=ta(innerWidth*.092,44,95);w.set((_.clientX-u.x)/R,(u.y-_.clientY)/R).clampScalar(-1,1),s.firstElementChild.style.transform="translate("+w.x*31+"px,"+-w.y*31+"px)"}),e.addEventListener("lostpointercapture",_=>{_.pointerId===u?.id&&E()}),addEventListener("keydown",_=>{!d||_.ctrlKey||_.metaKey||_.altKey||_.target.matches("input")||(Zp.has(_.code)&&(_.preventDefault(),r.add(_.code),v=0,l.hover&&_.code.startsWith("Shift")&&C()),_.code==="Space"&&!_.target.matches("button:focus-visible,a:focus-visible")&&(_.preventDefault(),_.repeat||C()),_.code==="KeyR"&&!_.repeat&&A())}),addEventListener("keyup",_=>r.delete(_.code)),addEventListener("blur",L),document.addEventListener("visibilitychange",L);function M(){a.drawImage(h,512+l.x*2.5-106,512+l.z*2.5-106,212,212,0,0,260,260),a.save(),a.translate(130,130),a.rotate(l.yaw),a.fillStyle="#50f4ff30",a.beginPath(),a.moveTo(0,0),a.lineTo(-47,-84),a.lineTo(47,-84),a.fill(),a.fillStyle="#fff9dc",a.strokeStyle="#072133",a.lineWidth=3,a.beginPath(),a.moveTo(0,-20),a.lineTo(13,12),a.lineTo(0,6),a.lineTo(-13,12),a.closePath(),a.fill(),a.stroke(),a.restore()}return{get active(){return d},set(_){d=_,i.visible=_,n.hidden=!_,d&&!c&&(c=kc(i,t),h=Vc()),_?(A(),g=0,Se("#day span").textContent=b[g][0]):L(),e.style.cursor=_?"crosshair":"default",Se("#orbitLabel").hidden=Se("#orbitHelp").hidden=_,Se("#flightHelp").hidden=!_,document.body.classList.toggle("flying",_)},step(_,R,P){let U=(H,X)=>Number(r.has(H)||r.has(X));p.turn=ta(U("KeyD","ArrowRight")-U("KeyA","ArrowLeft")+w.x,-1,1),p.lift=ta(U("KeyW","ArrowUp")-U("KeyS","ArrowDown")+w.y,-1,1),p.boost=f||!!U("ShiftLeft","ShiftRight"),Jp(l,p,_,c.clearance);let F=Math.sin(l.yaw),B=-Math.cos(l.yaw),W=1-me.smoothstep(P.aspect,.5,1.45),k=5.1+W*2.78,Q=l.x-F*k,K=l.z-B*k,nt=2.39+W*1.52,Z=Math.max(l.y+nt,c.clearance(Q,K)+1.2);l.cameraY||(l.cameraY=Z),l.cameraY=Math.max(xi(l.cameraY,Z,6.5,_),l.y+nt*.87),P.position.set(Q,l.cameraY,K),P.lookAt(l.x+F*.5,l.y+.97+W*.33+l.pitch*.44,l.z+B*.5);let dt=57+W*14+Math.max(0,l.speed-4.1)*1.25;Math.abs(P.fov-dt)>.03&&(P.fov=dt,P.updateProjectionMatrix());let[,bt,tt]=b[g];return t.night.value=xi(t.night.value,bt,3.5,_),t.progress.value=xi(t.progress.value,tt,3.5,_),l.bob=.09*Math.sin(R*1.53),v-=_,m-=_,m<=0&&(M(),Se("#place").textContent=l.turningBack?"Turning inland":$p(l.x,l.z),Se("#alt").textContent=Math.round(l.y*10)+" m",Se("#velocity").textContent=Math.round(l.speed*10)+" m/s",Se("#guide").hidden=v<0,m=.09),l}}}var Vt=i=>document.querySelector(i),sn=Vt("#world"),nr=Vt("main"),C1=Vt("#toggle"),ea=Vt("#begin"),ss=Vt("#seek"),vi=Vt("#panel"),Wc=matchMedia("(prefers-reduced-motion: reduce)").matches,Cn;function Kp(){let i=new AudioContext,t=i.createGain(),e=i.createStereoPanner();t.gain.value=1e-4,t.connect(i.destination),e.connect(t);let n=i.createBuffer(1,i.sampleRate*6,i.sampleRate),s=n.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=Math.random()*2-1;function r(c,h){let u=c?i.createOscillator():i.createBufferSource(),f=i.createGain();if(f.gain.value=h,c)u.frequency.value=c,u.connect(f);else{let d=i.createBiquadFilter();d.frequency.value=820,u.buffer=n,u.loop=!0,u.connect(d),d.connect(f)}return f.connect(c?e:t),u.start(),{gain:f.gain,freq:u.frequency}}let o=r(0,.1),a=r(66,.01),l=r(43.65,.02);return r(130.81,.013),r(196,.009),r(261.8,.006),{ac:i,out:t,update(c,h,u){let f=Math.exp(-(((h-.55)*15)**2)),d=i.currentTime;o.gain.setTargetAtTime(.075+.043*Math.sin(c*1.03)+f*.51,d,.18),a.freq.setTargetAtTime(87.3+43.5*f+Math.sin(c*1.25)*.77,d,.12),a.gain.setTargetAtTime(.012+.077*f+.02*h,d,.1),l.gain.setTargetAtTime(.018+.095*f,d,.15),e.pan.setTargetAtTime(u*.6,d,.08)}}}Vt("#audio").onclick=async function(){let i=this.getAttribute("aria-pressed")!=="true";Cn??=Kp(),await Cn.ac.resume(),Cn.out.gain.setTargetAtTime(i?.77:0,Cn.ac.currentTime,.08),this.setAttribute("aria-pressed",i),this.lastElementChild.textContent=i?"Sound on":"Sound off"};Vt("#full").hidden=!document.fullscreenEnabled;Vt("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();function Xc(){Vt("#hud").hidden=Vt("#stick").hidden=sn.hidden=nr.hidden=Vt("footer").hidden=Vt("#tools").hidden=Vt("#hint").hidden=Vt("#audio").hidden=vi.hidden=!0,Vt("#fallback").hidden=!1}sn.addEventListener("webglcontextlost",Xc);function Qp(){let i=new $o({canvas:sn,powerPreference:"high-performance"});i.info.autoReset=!1;let t=71363,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=new si,s=new _e(48,1,.05,420),r={time:{value:0},night:{value:0},progress:{value:0},resolution:{value:new ct},beast:{value:new N},roam:{value:0},glow:{value:1},type:{value:i.extensions.has("EXT_color_buffer_float")?Xn:qe}},o=new Ce,a=new Ce;n.add(o,a),a.visible=!1;let l=Dc(n,r,e),c=Uc(r),h=Fc(o,e,r.night),u=Bc(n,r,e),f=Gc(a,r,sn),d=0,g=0,v=0,m=!1,p=0,w=1,b=0,y=0,A=null,E=0,L=0,C=new ct,x=new ct,M=me.smoothstep;function _(){let Z=innerWidth/innerHeight;s.aspect=Z,s.updateProjectionMatrix();let dt=Math.min(devicePixelRatio,1.8,Math.sqrt(22e5/(innerWidth*innerHeight)))*w,bt=Math.floor(innerWidth*dt),tt=Math.floor(innerHeight*dt);i.setSize(bt,tt,!1),r.resolution.value.set(bt,tt),c.frame.setSize(bt,tt),l.mirror.setSize(bt>>1,tt>>1)}_(),addEventListener("resize",_);function R(Z){m=Z,C1.setAttribute("aria-label",Z?"Pause":"Play"),C1.querySelector("path").setAttribute("d",Z?"M6 4h4v16H6zM14 4h4v16h-4z":"m7 4 12 8-12 8z"),Z&&(nr.hidden=!0,Vt("footer").hidden=!1)}function P(Z){R(!1),g=me.clamp(Z,0,1),nr.hidden=g>0,Vt("footer").hidden=!nr.hidden,g||(d=E=L=0,C.set(0,0),Vt("#free").checked=!1)}function U(Z){R(!1),A=null,E=L=0,Vt("#free").checked=!1,vi.hidden=!0,Vt("#tools").setAttribute("aria-expanded","false"),f.set(Z),o.visible=!Z,nr.hidden=Z,Vt("footer").hidden=Vt("#hint").hidden=!0,Z&&(r.night.value=.72,r.progress.value=.296,Vt("#mesh").dispatchEvent(new Event("change")),sn.focus({preventScroll:!0}))}function F(){let Z=location.hash==="#flight";if(U(Z),Z)return;let dt={"#skyline":.295,"#breach":.56}[location.hash];dt!==void 0?(P(dt),d=dt):(P(0),location.hash==="#journey"&&R(!0))}addEventListener("hashchange",F);function B(){d>=.999&&(d=g=0),R(!m)}ea.onclick=C1.onclick=B,Vt("#restart").onclick=()=>{history.replaceState(null,"",location.pathname),P(0)},ss.oninput=()=>{P(ss.valueAsNumber/1e3),d=g},Vt("#tools").onclick=()=>{vi.hidden=!vi.hidden,Vt("#tools").setAttribute("aria-expanded",!vi.hidden)},Vt("#close").onclick=()=>{Vt("#tools").click(),Vt("#tools").focus()},Vt("#mesh").onchange=Z=>n.traverse(dt=>{dt.isMesh&&dt!==l.water&&dt.material.side!==xe&&(dt.material.wireframe=Z.target.checked)}),Vt("#light").onchange=Z=>r.glow.value=Number(Z.target.checked),F(),Vt("#free").onchange=()=>{E=L=0,sn.style.cursor=Vt("#free").checked?"grab":"default"},addEventListener("wheel",Z=>{f.active||vi.contains(Z.target)||Z.ctrlKey||P(g+me.clamp(Z.deltaY*(Z.deltaMode?14:1)/3200,-.08,.08))},{passive:!0}),addEventListener("keydown",Z=>{if(Z.key==="Escape"&&!vi.hidden){Vt("#close").click();return}if(f.active){Z.key==="Escape"&&(location.hash="");return}Z.target.matches("input,button,a")||(Z.code==="Space"&&(Z.preventDefault(),B()),(Z.key==="ArrowRight"||Z.key==="ArrowLeft")&&P(g+(Z.key==="ArrowRight"?.05:-.05)))}),sn.onpointerdown=Z=>{f.active||(sn.setPointerCapture(Z.pointerId),A=[Z.clientX,Z.clientY],W(Z))};function W(Z){f.active||(Vt("#free").checked?A&&(E=me.clamp(E+(Z.clientX-A[0])*.005,-1.08,1.08),L=me.clamp(L+(Z.clientY-A[1])*.004,-.12,.64),A=[Z.clientX,Z.clientY]):C.set(2*Z.clientX/innerWidth-1,1-2*Z.clientY/innerHeight))}sn.onpointermove=W,sn.onlostpointercapture=()=>A=null,document.addEventListener("visibilitychange",()=>{p=b=y=0,Cn&&(document.hidden?Cn.ac.suspend():Cn.ac.resume())});let k=-1;function Q(Z){let dt=p?Math.min(.1,(Z-p)/1e3):0;if(p=Z,(!Wc||m||f.active)&&(v+=dt),r.time.value=v,r.roam.value=Number(f.active),f.active){let bt=f.step(dt,v,s);u(v,1,0,0,s.aspect,bt),Cn?.update(v,1,bt.bank)}else K(dt);s.updateMatrixWorld(),i.info.reset(),l.reflect(i,s),i.setRenderTarget(c.frame),i.render(n,s),c.draw(i),nt(Z),ea.disabled&&(ea.disabled=!1,ea.lastElementChild.textContent="Watch journey"),sn.hidden||requestAnimationFrame(Q)}function K(Z){m?(d=g=Math.min(1,d+Z/20),d===1&&R(!1)):d=Wc?g:me.damp(d,g,9,Z),x.lerp(C,1-Math.exp(-Z*3.2));let dt=s.aspect,bt=1-M(dt,.58,1.32),tt=M(d,.02,.47),H=M(d,.18,.59);r.night.value=tt,r.progress.value=d,h(v,d,tt,dt),u(v,d,x.x,x.y,dt);let X=M(d,.04,.29)*(1-M(d,.36,.56)),ot=X*(3.58-1.24*bt),ft=1.36*bt*(1-H)-H*.52-ot,it=2.07-H*.96,Rt=6+bt*2.1-H*(4.3+bt*2.1),fe=.063+bt*.039+H*.186+.066*M(d,.51,.78)-X*(.086+.033*bt),D=48-X*(11-6*bt);s.fov!==D&&(s.fov=D,s.updateProjectionMatrix());let Qt=5+H*12,Ft=new N(ft+(.33-.27*X)*H+Qt*((.046-.017*bt)*X+ot/78),it+Qt*Math.tan(fe),Rt-Qt);s.position.set(ft+.12*x.x,it+.036*Math.sin(v*.95)+x.y*.08,Rt),Vt("#free").checked&&(s.position.sub(Ft).applyAxisAngle(new N(1,0,0),-L).applyAxisAngle(new N(0,1,0),-E).add(Ft),s.position.y=Math.max(.45,s.position.y)),s.lookAt(Ft),Cn?.update(v,d,x.x);let Lt=d<.22?0:d<.47?1:d<.7?2:3;k!==Lt&&(k=Lt,Vt("#chapter").textContent=["01  Dusk","02  Tampa","03  Breach","04  Flight"][k]),Vt("#hint").hidden=d<.75||Vt("#free").checked;let vt=Math.round(d*1e3);(ss.valueAsNumber!==vt||ss.style.getPropertyValue("--pct")!==vt/10+"%")&&(ss.value=vt,ss.style.setProperty("--pct",vt/10+"%"))}function nt(Z){if(b||(b=Z),y++,Z-b>1200){let dt=y*1e3/(Z-b),{calls:bt,triangles:tt}=i.info.render;Vt("#stats").textContent=Math.round(dt)+" FPS \xB7 "+bt+" draws \xB7 "+Math.round(tt/1e3)+"k triangles",dt<32&&w>.58&&(w*=.81,_()),b=Z,y=0}}requestAnimationFrame(Q)}try{Qp()}catch(i){console.error(i),Xc()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
