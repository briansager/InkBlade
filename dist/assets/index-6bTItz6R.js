(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hl="174",Bu=0,Xl=1,Uu=2,bh=1,wh=2,ei=3,li=0,je=1,Ue=2,Ei=0,Xi=1,ql=2,Yl=3,Kl=4,ku=5,zi=100,Ou=101,Fu=102,Hu=103,zu=104,Gu=200,Vu=201,Wu=202,Xu=203,po=204,mo=205,qu=206,Yu=207,Ku=208,ju=209,$u=210,Zu=211,Ju=212,Qu=213,td=214,go=0,_o=1,xo=2,Es=3,vo=4,yo=5,Mo=6,So=7,Ah=0,ed=1,nd=2,bi=0,id=1,sd=2,rd=3,Rh=4,ad=5,od=6,ld=7,jl="attached",cd="detached",Ch=300,bs=301,ws=302,To=303,Eo=304,ga=306,As=1e3,Mi=1001,ca=1002,$e=1003,Ih=1004,Qs=1005,an=1006,Jr=1007,ri=1008,ci=1009,Ph=1010,Lh=1011,or=1012,ul=1013,Ki=1014,In=1015,pr=1016,dl=1017,fl=1018,Rs=1020,Dh=35902,Nh=1021,Bh=1022,_n=1023,Uh=1024,kh=1025,vs=1026,Cs=1027,pl=1028,ml=1029,Oh=1030,gl=1031,_l=1033,Qr=33776,ta=33777,ea=33778,na=33779,bo=35840,wo=35841,Ao=35842,Ro=35843,Co=36196,Io=37492,Po=37496,Lo=37808,Do=37809,No=37810,Bo=37811,Uo=37812,ko=37813,Oo=37814,Fo=37815,Ho=37816,zo=37817,Go=37818,Vo=37819,Wo=37820,Xo=37821,ia=36492,qo=36494,Yo=36495,Fh=36283,Ko=36284,jo=36285,$o=36286,Hh=2200,hd=2201,ud=2202,lr=2300,cr=2301,wa=2302,gs=2400,_s=2401,ha=2402,xl=2500,dd=2501,fd=0,zh=1,Zo=2,pd=3200,md=3201,Gh=0,gd=1,yi="",we="srgb",Je="srgb-linear",ua="linear",pe="srgb",Qi=7680,$l=519,_d=512,xd=513,vd=514,Vh=515,yd=516,Md=517,Sd=518,Td=519,Jo=35044,Zl="300 es",ai=2e3,da=2001;class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jl=1234567;const nr=Math.PI/180,Is=180/Math.PI;function Dn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[r&255]+ze[r>>8&255]+ze[r>>16&255]+ze[r>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function vl(r,t){return(r%t+t)%t}function Ed(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function bd(r,t,e){return r!==t?(e-r)/(t-r):0}function ir(r,t,e){return(1-e)*r+e*t}function wd(r,t,e,n){return ir(r,t,1-Math.exp(-e*n))}function Ad(r,t=1){return t-Math.abs(vl(r,t*2)-t)}function Rd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Cd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Id(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Pd(r,t){return r+Math.random()*(t-r)}function Ld(r){return r*(.5-Math.random())}function Dd(r){r!==void 0&&(Jl=r);let t=Jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nd(r){return r*nr}function Bd(r){return r*Is}function Ud(r){return(r&r-1)===0&&r!==0}function kd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Od(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fd(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ue(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const et={DEG2RAD:nr,RAD2DEG:Is,generateUUID:Dn,clamp:Vt,euclideanModulo:vl,mapLinear:Ed,inverseLerp:bd,lerp:ir,damp:wd,pingpong:Ad,smoothstep:Rd,smootherstep:Cd,randInt:Id,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Nd,radToDeg:Bd,isPowerOfTwo:Ud,ceilPowerOfTwo:kd,floorPowerOfTwo:Od,setQuaternionFromProperEuler:Fd,normalize:ue,denormalize:Rn};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,i,s,a,o,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],y=i[4],x=i[7],w=i[2],A=i[5],C=i[8];return s[0]=a*_+o*v+l*w,s[3]=a*g+o*y+l*A,s[6]=a*p+o*x+l*C,s[1]=c*_+h*v+u*w,s[4]=c*g+h*y+u*A,s[7]=c*p+h*x+u*C,s[2]=d*_+f*v+m*w,s[5]=d*g+f*y+m*A,s[8]=d*p+f*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new kt;function Wh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function hr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hd(){const r=hr("canvas");return r.style.display="block",r}const Ql={};function Oi(r){r in Ql||(Ql[r]=!0,console.warn(r))}function zd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Gd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const tc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){const r={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pe&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Je]:{primaries:t,whitePoint:n,transfer:ua,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),r}const Zt=Wd();function oi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ys(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ts;class Xd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=hr("canvas")),ts.width=t.width,ts.height=t.height;const n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ts}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=oi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qd=0;class yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ra(i[a].image)):s.push(Ra(i[a]))}else s=Ra(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ra(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;class Ie extends Zi{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=Mi,i=Mi,s=an,a=ri,o=_n,l=ci,c=Ie.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Dn(),this.name="",this.source=new yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Ch;Ie.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,i=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,w=(p+1)/2,A=(h+d)/4,C=(u+_)/4,I=(m+g)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=C/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=I/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=C/s,i=I/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends Zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new yl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends Kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xh extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-o;const p=l*d+c*f+h*m+u*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,p*v);g=Math.sin(g*A)/w,o=Math.sin(o*A)/w}const x=o*v;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new R,nc=new Nn;class Bn{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),yr.subVectors(this.max,Vs),es.subVectors(t.a,Vs),ns.subVectors(t.b,Vs),is.subVectors(t.c,Vs),hi.subVectors(ns,es),ui.subVectors(is,ns),Ci.subVectors(es,is);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ci.z,Ci.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ci.z,0,-Ci.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ci.y,Ci.x,0];return!Ia(e,es,ns,is,yr)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,es,ns,is,yr))?!1:(Mr.crossVectors(hi,ui),e=[Mr.x,Mr.y,Mr.z],Ia(e,es,ns,is,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const jn=[new R,new R,new R,new R,new R,new R,new R,new R],Tn=new R,vr=new Bn,es=new R,ns=new R,is=new R,hi=new R,ui=new R,Ci=new R,Vs=new R,yr=new R,Mr=new R,Ii=new R;function Ia(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ii.fromArray(r,s);const o=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $d=new Bn,Ws=new R,Pa=new R;class Wn{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ws,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Pa)),this.expandByPoint(Ws.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $n=new R,La=new R,Sr=new R,di=new R,Da=new R,Tr=new R,Na=new R;class _a{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){La.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(La);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=di.dot(this.direction),l=-di.dot(Sr),c=di.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(Sr,d),f}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),i=$n.dot($n)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,i,s){Da.subVectors(e,t),Tr.subVectors(n,t),Na.crossVectors(Da,Tr);let a=this.direction.dot(Na),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);const l=o*this.direction.dot(Tr.crossVectors(di,Tr));if(l<0)return null;const c=o*this.direction.dot(Da.cross(di));if(c<0||l+c>a)return null;const h=-o*di.dot(Na);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,m,_,g){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,m,_,g)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),s=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),fi.crossVectors(n,sn),fi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),fi.crossVectors(n,sn)),fi.normalize(),Er.crossVectors(sn,fi),i[0]=fi.x,i[4]=Er.x,i[8]=sn.x,i[1]=fi.y,i[5]=Er.y,i[9]=sn.y,i[2]=fi.z,i[6]=Er.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],y=n[7],x=n[11],w=n[15],A=i[0],C=i[4],I=i[8],E=i[12],S=i[1],P=i[5],H=i[9],O=i[13],q=i[2],K=i[6],W=i[10],Z=i[14],G=i[3],st=i[7],ut=i[11],yt=i[15];return s[0]=a*A+o*S+l*q+c*G,s[4]=a*C+o*P+l*K+c*st,s[8]=a*I+o*H+l*W+c*ut,s[12]=a*E+o*O+l*Z+c*yt,s[1]=h*A+u*S+d*q+f*G,s[5]=h*C+u*P+d*K+f*st,s[9]=h*I+u*H+d*W+f*ut,s[13]=h*E+u*O+d*Z+f*yt,s[2]=m*A+_*S+g*q+p*G,s[6]=m*C+_*P+g*K+p*st,s[10]=m*I+_*H+g*W+p*ut,s[14]=m*E+_*O+g*Z+p*yt,s[3]=v*A+y*S+x*q+w*G,s[7]=v*C+y*P+x*K+w*st,s[11]=v*I+y*H+x*W+w*ut,s[15]=v*E+y*O+x*Z+w*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+e*l*f-e*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+g*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=u*g*c-_*d*c+_*l*f-o*g*f-u*l*p+o*d*p,y=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,x=h*_*c-m*u*c+m*o*f-a*_*f-h*o*p+a*u*p,w=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,A=e*v+n*y+i*x+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=v*C,t[1]=(_*d*s-u*g*s-_*i*f+n*g*f+u*i*p-n*d*p)*C,t[2]=(o*g*s-_*l*s+_*i*c-n*g*c-o*i*p+n*l*p)*C,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*C,t[4]=y*C,t[5]=(h*g*s-m*d*s+m*i*f-e*g*f-h*i*p+e*d*p)*C,t[6]=(m*l*s-a*g*s-m*i*c+e*g*c+a*i*p-e*l*p)*C,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*f+e*l*f)*C,t[8]=x*C,t[9]=(m*u*s-h*_*s-m*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(a*_*s-m*o*s+m*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=w*C,t[13]=(h*_*i-m*u*i+m*n*d-e*_*d-h*n*g+e*u*g)*C,t[14]=(m*o*i-a*_*i-m*n*l+e*_*l+a*n*g-e*o*g)*C,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,m=s*u,_=a*h,g=a*u,p=o*u,v=l*c,y=l*h,x=l*u,w=n.x,A=n.y,C=n.z;return i[0]=(1-(_+p))*w,i[1]=(f+x)*w,i[2]=(m-y)*w,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+p))*A,i[6]=(g+v)*A,i[7]=0,i[8]=(m+y)*C,i[9]=(g-v)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ss.set(i[0],i[1],i[2]).length();const a=ss.set(i[4],i[5],i[6]).length(),o=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);const c=1/s,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=ai){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(o===ai)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===da)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=ai){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-s),d=(e+t)*c,f=(n+i)*h;let m,_;if(o===ai)m=(a+s)*u,_=-2*u;else if(o===da)m=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new R,En=new Ot,Zd=new R(0,0,0),Jd=new R(1,1,1),fi=new R,Er=new R,sn=new R,ic=new Ot,sc=new Nn;class Vn{constructor(t=0,e=0,n=0,i=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sc.setFromEuler(this),this.setFromQuaternion(sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qd=0;const rc=new R,rs=new Nn,Zn=new Ot,br=new R,Xs=new R,tf=new R,ef=new Nn,ac=new R(1,0,0),oc=new R(0,1,0),lc=new R(0,0,1),cc={type:"added"},nf={type:"removed"},as={type:"childadded",child:null},Ba={type:"childremoved",child:null};class ee extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ee.DEFAULT_UP.clone();const t=new R,e=new Vn,n=new Nn,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new kt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return rc.copy(t).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?br.copy(t):br.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Xs,br,this.up):Zn.lookAt(br,Xs,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(Zn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cc),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cc),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ee.DEFAULT_UP=new R(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new R,Jn=new R,Ua=new R,Qn=new R,os=new R,ls=new R,hc=new R,ka=new R,Oa=new R,Fa=new R,Ha=new re,za=new re,Ga=new re;class Cn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){bn.subVectors(i,e),Jn.subVectors(n,e),Ua.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Jn),l=bn.dot(Ua),c=Jn.dot(Jn),h=Jn.dot(Ua),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Ha.setScalar(0),za.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ha,s.x),a.addScaledVector(za,s.y),a.addScaledVector(Ga,s.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Jn.subVectors(t,e),bn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),bn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;os.subVectors(i,n),ls.subVectors(s,n),ka.subVectors(t,n);const l=os.dot(ka),c=ls.dot(ka);if(l<=0&&c<=0)return e.copy(n);Oa.subVectors(t,i);const h=os.dot(Oa),u=ls.dot(Oa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(os,a);Fa.subVectors(t,s);const f=os.dot(Fa),m=ls.dot(Fa);if(m>=0&&f<=m)return e.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ls,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return hc.subVectors(s,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(hc,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Va(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=vl(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Va(a,s,t+1/3),this.g=Va(a,s,t),this.b=Va(a,s,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Zt.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Vt(Ge.r*255,0,255))*65536+Math.round(Vt(Ge.g*255,0,255))*256+Math.round(Vt(Ge.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,i=Ge.g,s=Ge.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=we){Zt.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,i=Ge.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(wr);const n=ir(pi.h,wr.h,e),i=ir(pi.s,wr.s,e),s=ir(pi.l,wr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new ft;ft.NAMES=Yh;let sf=0;class Gn extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Xi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new R,Ar=new Dt;let rf=0;class Ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jo,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jo&&(t.usage=this.usage),t}}class Kh extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jh extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let af=0;const dn=new Ot,Wa=new ee,cs=new R,rn=new Bn,qs=new Bn,Ne=new R;class De extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?jh:Kh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(rn.min,qs.min),rn.expandByPoint(Ne),Ne.addVectors(rn.max,qs.max),rn.expandByPoint(Ne)):(rn.expandByPoint(qs.min),rn.expandByPoint(qs.max))}rn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),Ne.add(cs)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new R,l[I]=new R;const c=new R,h=new R,u=new R,d=new Dt,f=new Dt,m=new Dt,_=new R,g=new R;function p(I,E,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,E),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[I].add(_),o[E].add(_),o[S].add(_),l[I].add(g),l[E].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,E=v.length;I<E;++I){const S=v[I],P=S.start,H=S.count;for(let O=P,q=P+H;O<q;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new R,x=new R,w=new R,A=new R;function C(I){w.fromBufferAttribute(i,I),A.copy(w);const E=o[I];y.copy(E),y.sub(w.multiplyScalar(w.dot(E))).normalize(),x.crossVectors(A,E);const P=x.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,E=v.length;I<E;++I){const S=v[I],P=S.start,H=S.count;for(let O=P,q=P+H;O<q;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uc=new Ot,Pi=new _a,Rr=new Wn,dc=new R,Cr=new R,Ir=new R,Pr=new R,Xa=new R,Lr=new R,fc=new R,Dr=new R;class z extends ee{constructor(t=new De,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Lr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Xa.fromBufferAttribute(u,t),a?Lr.addScaledVector(Xa,h):Lr.addScaledVector(Xa.sub(e),h))}e.add(Lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Pi.copy(t.ray).recast(t.near),!(Rr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Rr,dc)===null||Pi.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(uc.copy(s).invert(),Pi.copy(t.ray).applyMatrix4(uc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){const A=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);i=Nr(this,p,t,n,c,h,u,A,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);i=Nr(this,a,t,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){const A=x,C=x+1,I=x+2;i=Nr(this,p,t,n,c,h,u,A,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,y=g+1,x=g+2;i=Nr(this,a,t,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function of(r,t,e,n,i,s,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===li,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:r}}function Nr(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Cr),r.getVertexPosition(l,Ir),r.getVertexPosition(c,Pr);const h=of(r,t,e,n,Cr,Ir,Pr,fc);if(h){const u=new R;Cn.getBarycoord(fc,Cr,Ir,Pr,u),i&&(h.uv=Cn.getInterpolatedAttribute(i,o,l,c,u,new Dt)),s&&(h.uv1=Cn.getInterpolatedAttribute(s,o,l,c,u,new Dt)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};Cn.getNormal(Cr,Ir,Pr,d.normal),h.face=d,h.barycoord=u}return h}class Ut extends De{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(_,g,p,v,y,x,w,A,C,I,E){const S=x/C,P=w/I,H=x/2,O=w/2,q=A/2,K=C+1,W=I+1;let Z=0,G=0;const st=new R;for(let ut=0;ut<W;ut++){const yt=ut*P-O;for(let Et=0;Et<K;Et++){const zt=Et*S-H;st[_]=zt*v,st[g]=yt*y,st[p]=q,c.push(st.x,st.y,st.z),st[_]=0,st[g]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Et/C),u.push(1-ut/I),Z+=1}}for(let ut=0;ut<I;ut++)for(let yt=0;yt<C;yt++){const Et=d+yt+K*ut,zt=d+yt+K*(ut+1),X=d+(yt+1)+K*(ut+1),it=d+(yt+1)+K*ut;l.push(Et,zt,it),l.push(zt,X,it),G+=6}o.addGroup(f,G,E),f+=G,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){const t={};for(let e=0;e<r.length;e++){const n=Ps(r[e]);for(const i in n)t[i]=n[i]}return t}function lf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function $h(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const cf={clone:Ps,merge:Ye};var hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zh extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new R,pc=new Dt,mc=new Dt;class Ke extends Zh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,pc,mc),e.subVectors(mc,pc)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class df extends ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(hs,us,t,e);i.layers=this.layers,this.add(i);const s=new Ke(hs,us,t,e);s.layers=this.layers,this.add(s);const a=new Ke(hs,us,t,e);a.layers=this.layers,this.add(a);const o=new Ke(hs,us,t,e);o.layers=this.layers,this.add(o);const l=new Ke(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new Ke(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Jh extends Ie{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ff extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ut(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ei});s.uniforms.tEquirect.value=e;const a=new z(i,s),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=an),new df(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class St extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ml{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(t),this.density=e}clone(){return new Ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mf extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new R;class Sl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const gc=new R,_c=new re,xc=new re,_f=new R,vc=new Ot,Br=new R,Ya=new Wn,yc=new Ot,Ka=new _a;class xf extends z{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jl,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),t.ray.intersectsSphere(Ya)!==!1&&(yc.copy(i).invert(),Ka.copy(t.ray).applyMatrix4(yc),!(this.boundingBox!==null&&Ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ka)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;_c.fromBufferAttribute(i.attributes.skinIndex,t),xc.fromBufferAttribute(i.attributes.skinWeight,t),gc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=xc.getComponent(s);if(a!==0){const o=_c.getComponent(s);vc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(_f.copy(gc).applyMatrix4(vc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Qh extends ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tu extends Ie{constructor(t=null,e=1,n=1,i,s,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mc=new Ot,vf=new Ot;class Tl{constructor(t=[],e=[]){this.uuid=Dn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:vf;Mc.multiplyMatrices(o,e[s]),Mc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Tl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new tu(e,t,t,_n,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Qh),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Qo extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ds=new Ot,Sc=new Ot,Ur=[],Tc=new Bn,yf=new Ot,Ys=new z,Ks=new Wn;class eu extends z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Tc.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Tc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ks.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ds),Sc.multiplyMatrices(n,ds),Ys.matrixWorld=Sc,Ys.raycast(t,Ur);for(let a=0,o=Ur.length;a<o;a++){const l=Ur[a];l.instanceId=s,l.object=this,e.push(l)}Ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tu(new Float32Array(i*this.count),i,this.count,pl,In));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new R,Mf=new R,Sf=new kt;class Fi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ja.subVectors(n,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sf.getNormalMatrix(t),i=this.coplanarPoint(ja).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Wn,kr=new R;class El{constructor(t=new Fi,e=new Fi,n=new Fi,i=new Fi,s=new Fi,a=new Fi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,g-f,x-p).normalize(),n[1].setComponents(l+s,d+c,g+f,x+p).normalize(),n[2].setComponents(l+a,d+h,g+m,x+v).normalize(),n[3].setComponents(l-a,d-h,g-m,x-v).normalize(),n[4].setComponents(l-o,d-u,g-_,x-y).normalize(),e===ai)n[5].setComponents(l+o,d+u,g+_,x+y).normalize();else if(e===da)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(kr.x=i.normal.x>0?t.max.x:t.min.x,kr.y=i.normal.y>0?t.max.y:t.min.y,kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nu extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const fa=new R,pa=new R,Ec=new Ot,js=new _a,Or=new Wn,$a=new R,bc=new R;class bl extends ee{constructor(t=new De,e=new nu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)fa.fromBufferAttribute(e,i-1),pa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=fa.distanceTo(pa);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=s,t.ray.intersectsSphere(Or)===!1)return;Ec.copy(i).invert(),js.copy(t.ray).applyMatrix4(Ec);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),v=h.getX(_+1),y=Fr(this,t,js,l,p,v,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Fr(this,t,js,l,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=Fr(this,t,js,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Fr(this,t,js,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fr(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(fa.fromBufferAttribute(o,i),pa.fromBufferAttribute(o,s),e.distanceSqToSegment(fa,pa,$a,bc)>n)return;$a.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo($a);if(!(c<t.near||c>t.far))return{distance:c,point:bc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const wc=new R,Ac=new R;class Tf extends bl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)wc.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wc.distanceTo(Ac);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ef extends bl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class iu extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rc=new Ot,tl=new _a,Hr=new Wn,zr=new R;class su extends ee{constructor(t=new De,e=new iu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=s,t.ray.intersectsSphere(Hr)===!1)return;Rc.copy(i).invert(),tl.copy(t.ray).applyMatrix4(Rc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);zr.fromBufferAttribute(u,g),Cc(zr,g,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)zr.fromBufferAttribute(u,m),Cc(zr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Cc(r,t,e,n,i,s,a){const o=tl.distanceSqToPoint(r);if(o<e){const l=new R;tl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class wl extends Ie{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ru extends Ie{constructor(t,e,n,i,s,a,o,l,c,h=vs){if(h!==vs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Ki),n===void 0&&h===Cs&&(n=Rs),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Al extends De{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Vt(i,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,d=new Dt,f=new R,m=new R,_=new R;let g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=e;v++){const y=n+v*h*i,x=Math.sin(y),w=Math.cos(y);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*x,u.y=t[A].y,u.z=t[A].x*w,a.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),o.push(d.x,d.y);const C=l[3*A+0]*x,I=l[3*A+1],E=l[3*A+0]*w;c.push(C,I,E)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const x=y+v*t.length,w=x,A=x+t.length,C=x+t.length+1,I=x+1;s.push(w,A,I),s.push(C,I,A)}this.setIndex(s),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.points,t.segments,t.phiStart,t.phiLength)}}class ma extends De{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new R,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class de extends De{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function v(){const x=new R,w=new R;let A=0;const C=(e-t)/n;for(let I=0;I<=s;I++){const E=[],S=I/s,P=S*(e-t)+t;for(let H=0;H<=i;H++){const O=H/i,q=O*l+o,K=Math.sin(q),W=Math.cos(q);w.x=P*K,w.y=-S*n+g,w.z=P*W,u.push(w.x,w.y,w.z),x.set(K,C,W).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-S),E.push(m++)}_.push(E)}for(let I=0;I<i;I++)for(let E=0;E<s;E++){const S=_[E][I],P=_[E+1][I],H=_[E+1][I+1],O=_[E][I+1];(t>0||E!==0)&&(h.push(S,P,O),A+=3),(e>0||E!==s-1)&&(h.push(P,H,O),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const w=m,A=new Dt,C=new R;let I=0;const E=x===!0?t:e,S=x===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const P=m;for(let H=0;H<=i;H++){const q=H/i*l+o,K=Math.cos(q),W=Math.sin(q);C.x=E*W,C.y=g*S,C.z=E*K,u.push(C.x,C.y,C.z),d.push(0,S,0),A.x=K*.5+.5,A.y=W*.5*S+.5,f.push(A.x,A.y),m++}for(let H=0;H<i;H++){const O=w+H,q=P+H;x===!0?h.push(q,q+1,O):h.push(q+1,q,O),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Be extends de{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xa extends De{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new R,x=new R,w=new R;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],x),f(e[A+2],w),l(y,x,w,v)}function l(v,y,x,w){const A=w+1,C=[];for(let I=0;I<=A;I++){C[I]=[];const E=v.clone().lerp(x,I/A),S=y.clone().lerp(x,I/A),P=A-I;for(let H=0;H<=P;H++)H===0&&I===A?C[I][H]=E:C[I][H]=E.clone().lerp(S,H/P)}for(let I=0;I<A;I++)for(let E=0;E<2*(A-I)-1;E++){const S=Math.floor(E/2);E%2===0?(d(C[I][S+1]),d(C[I+1][S]),d(C[I][S])):(d(C[I][S+1]),d(C[I+1][S+1]),d(C[I+1][S]))}}function c(v){const y=new R;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){const v=new R;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(x,1-w)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],x=a[v+2],w=a[v+4],A=Math.max(y,x,w),C=Math.min(y,x,w);A>.9&&C<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const v=new R,y=new R,x=new R,w=new R,A=new Dt,C=new Dt,I=new Dt;for(let E=0,S=0;E<s.length;E+=9,S+=6){v.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),A.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),w.copy(v).add(y).add(x).divideScalar(3);const P=g(w);_(A,S+0,v,P),_(C,S+2,y,P),_(I,S+4,x,P)}}function _(v,y,x,w){w<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.vertices,t.indices,t.radius,t.details)}}class Rl extends xa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rl(t.radius,t.detail)}}class va extends xa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new va(t.radius,t.detail)}}class Hn extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*d-a;for(let y=0;y<c;y++){const x=y*u-s;m.push(x,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,x=v+c*(p+1),w=v+1+c*(p+1),A=v+1+c*p;f.push(y,x,A),f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class qi extends De{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new R,m=new Dt;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=s+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const v=p+g,y=v,x=v+n+1,w=v+n+2,A=v+1;o.push(y,x,A),o.push(x,w,A)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class mn extends De{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(i+A*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+A*s)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+x,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const y=h[p][v+1],x=h[p][v],w=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(y,x,A),(p!==n-1||l<Math.PI)&&f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class An extends De{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;a.push(_,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fe extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xn extends fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bf extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wf extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Gr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Af(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rf(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ic(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function au(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class mr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Cf extends mr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gs,endingEnd:gs}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case _s:s=t,o=2*e-n;break;case ha:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _s:a=t,l=2*n-e;break;case ha:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let w=0;w!==o;++w)s[w]=p*a[h+w]+v*a[c+w]+y*a[l+w]+x*a[u+w];return s}}class ou extends mr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}}class If extends mr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class qn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new If(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case cr:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Af(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wa,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=cr;class ks extends qn{constructor(t,e,n){super(t,e,n)}}ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=lr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class lu extends qn{}lu.prototype.ValueTypeName="color";class Ls extends qn{}Ls.prototype.ValueTypeName="number";class Pf extends mr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Ds extends qn{InterpolantFactoryMethodLinear(t){return new Pf(this.times,this.values,this.getValueSize(),t)}}Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends qn{constructor(t,e,n){super(t,e,n)}}Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=lr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;class Ns extends qn{}Ns.prototype.ValueTypeName="vector";class el{constructor(t="",e=-1,n=[],i=xl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Dn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Df(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,a=n.length;s!==a;++s)e.push(qn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Rf(l);l=Ic(l,1,h),c=Ic(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ls(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,_){if(f.length!==0){const g=[],p=[];au(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){const y=d[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Ls(".morphTargetInfluence["+_+"]",g,p))}l=f.length*a}else{const f=".bones["+e[u].name+"]";n(Ns,f+".position",d,"pos",i),n(Ds,f+".quaternion",d,"rot",i),n(Ns,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Lf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ls;case"vector":case"vector2":case"vector3":case"vector4":return Ns;case"color":return lu;case"quaternion":return Ds;case"bool":case"boolean":return ks;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Df(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Lf(r.type);if(r.times===void 0){const e=[],n=[];au(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Si={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Nf{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const Bf=new Nf;class Fs{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class Uf extends Error{constructor(t,e){super(t),this.response=e}}class cu extends Fs{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Si.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ti[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let A=0,C=h.length;A<C;A++){const I=h[A];I.onProgress&&I.onProgress(w)}p.enqueue(x),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Uf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Si.add(t,c);const h=ti[t];delete ti[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ti[t];if(h===void 0)throw this.manager.itemError(t),c;delete ti[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class kf extends Fs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Si.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=hr("img");function l(){h(),Si.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Of extends Fs{constructor(t){super(t)}load(t,e,n,i){const s=new Ie,a=new kf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ya extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ff extends ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Za=new Ot,Pc=new R,Lc=new R;class Cl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hf extends Cl{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zf extends ya{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Dc=new Ot,$s=new R,Ja=new R;class Gf extends Cl{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),Ja.copy(n.position),Ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ja),n.updateMatrixWorld(),i.makeTranslation(-$s.x,-$s.y,-$s.z),Dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc)}}class hu extends ya{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Il extends Zh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vf extends Cl{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uu extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new Vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Wf extends Fs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Si.get(t);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Si.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Si.add(t,l),s.manager.itemStart(t)}}class Xf extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class qf{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,a;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,a=i;s!==a;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Nn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const a=this._workIndex*s;Nn.multiplyQuaternionsFlat(t,a,t,e,t,n),Nn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,s){const a=1-i;for(let o=0;o!==s;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,s){for(let a=0;a!==s;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const Pl="\\[\\]\\.:\\/",Yf=new RegExp("["+Pl+"]","g"),Ll="[^"+Pl+"]",Kf="[^"+Pl.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",Ll),$f=/(WCOD+)?/.source.replace("WCOD",Kf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),Qf=new RegExp("^"+jf+$f+Zf+Jf+"$"),tp=["material","materials","bones","map"];class ep{constructor(t,e,n){const i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class le{constructor(t,e,n){this.path=e,this.parsedPath=n||le.parseTrackName(e),this.node=le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new le.Composite(t,e,n):new le(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(t){const e=Qf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);tp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=le.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}le.Composite=ep;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class np{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,a=s.length,o=new Array(a),l={endingStart:gs,endingEnd:gs};for(let c=0;c!==a;++c){const h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=hd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,a=s/i,o=i/s;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case dd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case xl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const a=n===ud;if(t===0)return s===-1?i:a&&(s&1)===1?e-i:i;if(n===Hh){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=_s,i.endingEnd=_s):(t?i.endingStart=this.zeroSlopeAtStart?_s:gs:i.endingStart=ha,e?i.endingEnd=this.zeroSlopeAtEnd?_s:gs:i.endingEnd=ha)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=e,o[1]=s+t,l[1]=n,this}}const ip=new Float32Array(1);class sp extends Zi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;m=new qf(le.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let a=s[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new ou(new Float32Array(2),new Float32Array(2),1,ip),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let a=typeof t=="string"?el.findByName(i,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=xl),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new np(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?el.findByName(n,t):t,a=s?s.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Nc(r,t,e,n){const i=rp(n);switch(e){case Nh:return r*t;case Uh:return r*t;case kh:return r*t*2;case pl:return r*t/i.components*i.byteLength;case ml:return r*t/i.components*i.byteLength;case Oh:return r*t*2/i.components*i.byteLength;case gl:return r*t*2/i.components*i.byteLength;case Bh:return r*t*3/i.components*i.byteLength;case _n:return r*t*4/i.components*i.byteLength;case _l:return r*t*4/i.components*i.byteLength;case Qr:case ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wo:case Ro:return Math.max(r,16)*Math.max(t,8)/4;case bo:case Ao:return Math.max(r,8)*Math.max(t,8)/2;case Co:case Io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case No:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ia:case qo:case Yo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Fh:case Ko:return Math.ceil(r/4)*Math.ceil(t/4)*8;case jo:case $o:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(r){switch(r){case ci:case Ph:return{byteLength:1,components:1};case or:case Lh:case pr:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Ki:case ul:case In:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function du(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ap(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:bp,color_fragment:wp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Ip,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Bp,emissivemap_pars_fragment:Up,colorspace_fragment:kp,colorspace_pars_fragment:Op,envmap_fragment:Fp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:zp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Qp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:jp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Tm,normal_fragment_begin:Em,normal_fragment_maps:bm,normal_pars_fragment:wm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Bm,premultiplied_alpha_fragment:Um,project_vertex:km,dithering_fragment:Om,dithering_pars_fragment:Fm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:$m,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:Tg,meshmatcap_vert:Eg,meshmatcap_frag:bg,meshnormal_vert:wg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Bg,shadow_vert:Ug,shadow_frag:kg,sprite_vert:Og,sprite_frag:Fg},rt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ye([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ye([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ye([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ye([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ye([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ye([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ye([rt.points,rt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ye([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ye([rt.common,rt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ye([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ye([rt.sprite,rt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ye([rt.common,rt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ye([rt.lights,rt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Fn.physical={uniforms:Ye([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Vr={r:0,b:0,g:0},Di=new Vn,Hg=new Ot;function zg(r,t,e,n,i,s,a){const o=new ft(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const w=m(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),x=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,x){const w=m(x);w&&(w.isCubeTexture||w.mapping===ga)?(h===void 0&&(h=new z(new Ut(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ps(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Di.copy(x.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Di)),h.material.toneMapped=Zt.getTransfer(w.colorSpace)!==pe,(u!==w||d!==w.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new z(new Hn(2,2),new xn({name:"BackgroundMaterial",uniforms:Ps(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Vr,$h(r)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:g,dispose:v}}function Gg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(S,P,H,O,q){let K=!1;const W=u(O,H,P);s!==W&&(s=W,c(s.object)),K=f(S,O,H,q),K&&m(S,O,H,q),q!==null&&t.update(q,r.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(S,P,H,O),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,P,H){const O=H.wireframe===!0;let q=n[S.id];q===void 0&&(q={},n[S.id]=q);let K=q[P.id];K===void 0&&(K={},q[P.id]=K);let W=K[O];return W===void 0&&(W=d(l()),K[O]=W),W}function d(S){const P=[],H=[],O=[];for(let q=0;q<e;q++)P[q]=0,H[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:O,object:S,attributes:{},index:null}}function f(S,P,H,O){const q=s.attributes,K=P.attributes;let W=0;const Z=H.getAttributes();for(const G in Z)if(Z[G].location>=0){const ut=q[G];let yt=K[G];if(yt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),ut===void 0||ut.attribute!==yt||yt&&ut.data!==yt.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function m(S,P,H,O){const q={},K=P.attributes;let W=0;const Z=H.getAttributes();for(const G in Z)if(Z[G].location>=0){let ut=K[G];ut===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor));const yt={};yt.attribute=ut,ut&&ut.data&&(yt.data=ut.data),q[G]=yt,W++}s.attributes=q,s.attributesNum=W,s.index=O}function _(){const S=s.newAttributes;for(let P=0,H=S.length;P<H;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){const H=s.newAttributes,O=s.enabledAttributes,q=s.attributeDivisors;H[S]=1,O[S]===0&&(r.enableVertexAttribArray(S),O[S]=1),q[S]!==P&&(r.vertexAttribDivisor(S,P),q[S]=P)}function v(){const S=s.newAttributes,P=s.enabledAttributes;for(let H=0,O=P.length;H<O;H++)P[H]!==S[H]&&(r.disableVertexAttribArray(H),P[H]=0)}function y(S,P,H,O,q,K,W){W===!0?r.vertexAttribIPointer(S,P,H,q,K):r.vertexAttribPointer(S,P,H,O,q,K)}function x(S,P,H,O){_();const q=O.attributes,K=H.getAttributes(),W=P.defaultAttributeValues;for(const Z in K){const G=K[Z];if(G.location>=0){let st=q[Z];if(st===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const ut=st.normalized,yt=st.itemSize,Et=t.get(st);if(Et===void 0)continue;const zt=Et.buffer,X=Et.type,it=Et.bytesPerElement,gt=X===r.INT||X===r.UNSIGNED_INT||st.gpuType===ul;if(st.isInterleavedBufferAttribute){const at=st.data,Rt=at.stride,se=st.offset;if(at.isInstancedInterleavedBuffer){for(let It=0;It<G.locationSize;It++)p(G.location+It,at.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let It=0;It<G.locationSize;It++)g(G.location+It);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let It=0;It<G.locationSize;It++)y(G.location+It,yt/G.locationSize,X,ut,Rt*it,(se+yt/G.locationSize*It)*it,gt)}else{if(st.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)p(G.location+at,st.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<G.locationSize;at++)g(G.location+at);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let at=0;at<G.locationSize;at++)y(G.location+at,yt/G.locationSize,X,ut,yt*it,yt/G.locationSize*at*it,gt)}}else if(W!==void 0){const ut=W[Z];if(ut!==void 0)switch(ut.length){case 2:r.vertexAttrib2fv(G.location,ut);break;case 3:r.vertexAttrib3fv(G.location,ut);break;case 4:r.vertexAttrib4fv(G.location,ut);break;default:r.vertexAttrib1fv(G.location,ut)}}}}v()}function w(){I();for(const S in n){const P=n[S];for(const H in P){const O=P[H];for(const q in O)h(O[q].object),delete O[q];delete P[H]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const H in P){const O=P[H];for(const q in O)h(O[q].object),delete O[q];delete P[H]}delete n[S.id]}function C(S){for(const P in n){const H=n[P];if(H[S.id]===void 0)continue;const O=H[S.id];for(const q in O)h(O[q].object),delete O[q];delete H[S.id]}}function I(){E(),a=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Vg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==_n&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ci&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==In&&!I)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function Xg(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Fi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const v=s?0:n,y=v*4;let x=p.clippingState||null;l.value=x,x=h(m,d,y,f);for(let w=0;w!==y;++w)x[w]=e[w];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function qg(r){let t=new WeakMap;function e(a,o){return o===To?a.mapping=bs:o===Eo&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===To||o===Eo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ff(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const xs=4,Bc=[.125,.215,.35,.446,.526,.582],Gi=20,Qa=new Il,Uc=new ft;let to=null,eo=0,no=0,io=!1;const Hi=(1+Math.sqrt(5))/2,fs=1/Hi,kc=[new R(-Hi,fs,0),new R(Hi,fs,0),new R(-fs,0,Hi),new R(fs,0,Hi),new R(0,Hi,-fs),new R(0,Hi,fs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Yg=new R;class Oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=Yg}=s;to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(to,eo,no),this._renderer.xr.enabled=io,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:pr,format:_n,colorSpace:Je,depthBuffer:!1},i=Fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(s)),this._blurMaterial=jg(s,t,e)}return i}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,i,s){const l=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Uc),u.toneMapping=bi,u.autoClear=!1;const m=new ge({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),_=new z(new Ut,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Uc),g=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));const x=this._cubeSize;Wr(i,y*x,v>2?x:0,x,x),u.setRenderTarget(i),g&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bs||t.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new z(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Wr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kc[(i-s-1)%kc.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new z(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):Gi;g>Gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);const p=[];let v=0;for(let C=0;C<Gi;++C){const I=C/_,E=Math.exp(-I*I/2);p.push(E),C===0?v+=E:C<g&&(v+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const x=this._sizeLods[i],w=3*x*(i>y-xs?i-y+xs:0),A=4*(this._cubeSize-x);Wr(e,w,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Qa)}}function Kg(r){const t=[],e=[],n=[];let i=r;const s=r-xs+1+Bc.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-xs?l=Bc[a-r+xs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,I=A>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];v.set(E,_*m*A),y.set(d,g*m*A);const S=[A,A,A,A,A,A];x.set(S,p*m*A)}const w=new De;w.setAttribute("position",new Ee(v,_)),w.setAttribute("uv",new Ee(y,g)),w.setAttribute("faceIndex",new Ee(x,p)),t.push(w),i>xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fc(r,t,e){const n=new ji(r,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function jg(r,t,e){const n=new Float32Array(Gi),i=new R(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Hc(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function zc(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function $g(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===To||l===Eo,h=l===bs||l===ws;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Oc(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Oc(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Zg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jg(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){const w=v[y+0],A=v[y+1],C=v[y+2];d.push(w,A,A,C,C,w)}}else if(m!==void 0){const v=m.array;_=m.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const w=y+0,A=y+1,C=y+2;d.push(w,A,A,C,C,w)}}else return;const g=new(Wh(d)?jh:Kh)(d,1);g.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Qg(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function e0(r,t,e){const n=new WeakMap,i=new re;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let w=o.attributes.position.count*x,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const C=new Float32Array(w*A*4*u),I=new Xh(C,w,A,u);I.type=In,I.needsUpdate=!0;const E=x*4;for(let P=0;P<u;P++){const H=p[P],O=v[P],q=y[P],K=w*A*4*P;for(let W=0;W<H.count;W++){const Z=W*E;m===!0&&(i.fromBufferAttribute(H,W),C[K+Z+0]=i.x,C[K+Z+1]=i.y,C[K+Z+2]=i.z,C[K+Z+3]=0),_===!0&&(i.fromBufferAttribute(O,W),C[K+Z+4]=i.x,C[K+Z+5]=i.y,C[K+Z+6]=i.z,C[K+Z+7]=0),g===!0&&(i.fromBufferAttribute(q,W),C[K+Z+8]=i.x,C[K+Z+9]=i.y,C[K+Z+10]=i.z,C[K+Z+11]=q.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new Dt(w,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function n0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const fu=new Ie,Gc=new ru(1,1),pu=new Xh,mu=new jd,gu=new Jh,Vc=[],Wc=[],Xc=new Float32Array(16),qc=new Float32Array(9),Yc=new Float32Array(4);function Hs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Vc[i];if(s===void 0&&(s=new Float32Array(i),Vc[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Pe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ma(r,t){let e=Wc[t];e===void 0&&(e=new Int32Array(t),Wc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function i0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function s0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function r0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function a0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function o0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Yc.set(n),r.uniformMatrix2fv(this.addr,!1,Yc),Le(e,n)}}function l0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;qc.set(n),r.uniformMatrix3fv(this.addr,!1,qc),Le(e,n)}}function c0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Xc.set(n),r.uniformMatrix4fv(this.addr,!1,Xc),Le(e,n)}}function h0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function u0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function d0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function f0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function p0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function m0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function g0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function _0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function x0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Gc.compareFunction=Vh,s=Gc):s=fu,e.setTexture2D(t||s,i)}function v0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mu,i)}function y0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gu,i)}function M0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pu,i)}function S0(r){switch(r){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return a0;case 35674:return o0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}function T0(r,t){r.uniform1fv(this.addr,t)}function E0(r,t){const e=Hs(t,this.size,2);r.uniform2fv(this.addr,e)}function b0(r,t){const e=Hs(t,this.size,3);r.uniform3fv(this.addr,e)}function w0(r,t){const e=Hs(t,this.size,4);r.uniform4fv(this.addr,e)}function A0(r,t){const e=Hs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function R0(r,t){const e=Hs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function C0(r,t){const e=Hs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function I0(r,t){r.uniform1iv(this.addr,t)}function P0(r,t){r.uniform2iv(this.addr,t)}function L0(r,t){r.uniform3iv(this.addr,t)}function D0(r,t){r.uniform4iv(this.addr,t)}function N0(r,t){r.uniform1uiv(this.addr,t)}function B0(r,t){r.uniform2uiv(this.addr,t)}function U0(r,t){r.uniform3uiv(this.addr,t)}function k0(r,t){r.uniform4uiv(this.addr,t)}function O0(r,t,e){const n=this.cache,i=t.length,s=Ma(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||fu,s[a])}function F0(r,t,e){const n=this.cache,i=t.length,s=Ma(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||mu,s[a])}function H0(r,t,e){const n=this.cache,i=t.length,s=Ma(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||gu,s[a])}function z0(r,t,e){const n=this.cache,i=t.length,s=Ma(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||pu,s[a])}function G0(r){switch(r){case 5126:return T0;case 35664:return E0;case 35665:return b0;case 35666:return w0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return B0;case 36295:return U0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return z0}}class V0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S0(e.type)}}class W0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G0(e.type)}}class X0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function Kc(r,t){r.seq.push(t),r.map[t.id]=t}function q0(r,t,e){const n=r.name,i=n.length;for(so.lastIndex=0;;){const s=so.exec(n),a=so.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Kc(e,c===void 0?new V0(o,r,t):new W0(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new X0(o),Kc(e,u)),e=u}}}class sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);q0(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function jc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Y0=37297;let K0=0;function j0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const $c=new kt;function $0(r){Zt._getMatrix($c,Zt.workingColorSpace,r);const t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case ua:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Zc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+j0(r.getShaderSource(t),a)}else return i}function Z0(r,t){const e=$0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J0(r,t){let e;switch(t){case id:e="Linear";break;case sd:e="Reinhard";break;case rd:e="Cineon";break;case Rh:e="ACESFilmic";break;case od:e="AgX";break;case ld:e="Neutral";break;case ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new R;function Q0(){Zt.getLuminanceCoefficients(Xr);const r=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function e_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function tr(r){return r!==""}function Jc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(r){return r.replace(i_,r_)}const s_=new Map;function r_(r,t){let e=Ht[t];if(e===void 0){const n=s_.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}const a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(r){return r.replace(a_,o_)}function o_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function eh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function l_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function c_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function u_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case ed:t="ENVMAP_BLENDING_MIX";break;case nd:t="ENVMAP_BLENDING_ADD";break}return t}function d_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function f_(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=l_(e),c=c_(e),h=h_(e),u=u_(e),d=d_(e),f=t_(e),m=e_(s),_=i.createProgram();let g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(g=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==bi?J0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Z0("linearToOutputTexel",e.outputColorSpace),Q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),a=nl(a),a=Jc(a,e),a=Qc(a,e),o=nl(o),o=Jc(o,e),o=Qc(o,e),a=th(a),o=th(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+g+a,x=v+p+o,w=jc(i,i.VERTEX_SHADER,y),A=jc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,w),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(r.debug.checkShaderErrors){const H=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(w).trim(),q=i.getShaderInfoLog(A).trim();let K=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,A);else{const Z=Zc(i,w,"vertex"),G=Zc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+Z+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||q==="")&&(W=!1);W&&(P.diagnostics={runnable:K,programLog:H,vertexShader:{log:O,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(w),i.deleteShader(A),I=new sa(i,_),E=n_(i,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Y0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let p_=0;class m_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new g_(t),e.set(t,n)),n}}class g_{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}}function __(r,t,e,n,i,s,a){const o=new qh,l=new m_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,P,H,O){const q=H.fog,K=O.geometry,W=E.isMeshStandardMaterial?H.environment:null,Z=(E.isMeshStandardMaterial?e:t).get(E.envMap||W),G=Z&&Z.mapping===ga?Z.image.height:null,st=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,yt=ut!==void 0?ut.length:0;let Et=0;K.morphAttributes.position!==void 0&&(Et=1),K.morphAttributes.normal!==void 0&&(Et=2),K.morphAttributes.color!==void 0&&(Et=3);let zt,X,it,gt;if(st){const he=Fn[st];zt=he.vertexShader,X=he.fragmentShader}else zt=E.vertexShader,X=E.fragmentShader,l.update(E),it=l.getVertexShaderID(E),gt=l.getFragmentShaderID(E);const at=r.getRenderTarget(),Rt=r.state.buffers.depth.getReversed(),se=O.isInstancedMesh===!0,It=O.isBatchedMesh===!0,be=!!E.map,Me=!!E.matcap,qt=!!Z,L=!!E.aoMap,cn=!!E.lightMap,Yt=!!E.bumpMap,Kt=!!E.normalMap,bt=!!E.displacementMap,ve=!!E.emissiveMap,Tt=!!E.metalnessMap,b=!!E.roughnessMap,M=E.anisotropy>0,U=E.clearcoat>0,j=E.dispersion>0,J=E.iridescence>0,Y=E.sheen>0,Mt=E.transmission>0,ct=M&&!!E.anisotropyMap,mt=U&&!!E.clearcoatMap,Qt=U&&!!E.clearcoatNormalMap,tt=U&&!!E.clearcoatRoughnessMap,_t=J&&!!E.iridescenceMap,Ct=J&&!!E.iridescenceThicknessMap,Pt=Y&&!!E.sheenColorMap,xt=Y&&!!E.sheenRoughnessMap,jt=!!E.specularMap,Ft=!!E.specularColorMap,me=!!E.specularIntensityMap,D=Mt&&!!E.transmissionMap,ot=Mt&&!!E.thicknessMap,V=!!E.gradientMap,$=!!E.alphaMap,dt=E.alphaTest>0,ht=!!E.alphaHash,Bt=!!E.extensions;let Se=bi;E.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Se=r.toneMapping);const He={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:zt,fragmentShader:X,defines:E.defines,customVertexShaderID:it,customFragmentShaderID:gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:It,batchingColor:It&&O._colorsTexture!==null,instancing:se,instancingColor:se&&O.instanceColor!==null,instancingMorph:se&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Je,alphaToCoverage:!!E.alphaToCoverage,map:be,matcap:Me,envMap:qt,envMapMode:qt&&Z.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:cn,bumpMap:Yt,normalMap:Kt,displacementMap:d&&bt,emissiveMap:ve,normalMapObjectSpace:Kt&&E.normalMapType===gd,normalMapTangentSpace:Kt&&E.normalMapType===Gh,metalnessMap:Tt,roughnessMap:b,anisotropy:M,anisotropyMap:ct,clearcoat:U,clearcoatMap:mt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:tt,dispersion:j,iridescence:J,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:jt,specularColorMap:Ft,specularIntensityMap:me,transmission:Mt,transmissionMap:D,thicknessMap:ot,gradientMap:V,opaque:E.transparent===!1&&E.blending===Xi&&E.alphaToCoverage===!1,alphaMap:$,alphaTest:dt,alphaHash:ht,combine:E.combine,mapUv:be&&_(E.map.channel),aoMapUv:L&&_(E.aoMap.channel),lightMapUv:cn&&_(E.lightMap.channel),bumpMapUv:Yt&&_(E.bumpMap.channel),normalMapUv:Kt&&_(E.normalMap.channel),displacementMapUv:bt&&_(E.displacementMap.channel),emissiveMapUv:ve&&_(E.emissiveMap.channel),metalnessMapUv:Tt&&_(E.metalnessMap.channel),roughnessMapUv:b&&_(E.roughnessMap.channel),anisotropyMapUv:ct&&_(E.anisotropyMap.channel),clearcoatMapUv:mt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(E.sheenRoughnessMap.channel),specularMapUv:jt&&_(E.specularMap.channel),specularColorMapUv:Ft&&_(E.specularColorMap.channel),specularIntensityMapUv:me&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:ot&&_(E.thicknessMap.channel),alphaMapUv:$&&_(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Kt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(be||$),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Se,decodeVideoTexture:be&&E.map.isVideoTexture===!0&&Zt.getTransfer(E.map.colorSpace)===pe,decodeVideoTextureEmissive:ve&&E.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(E.emissiveMap.colorSpace)===pe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ue,flipSided:E.side===je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Bt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&E.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(v(S,E),y(S,E),S.push(r.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function v(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const S=m[E.type];let P;if(S){const H=Fn[S];P=cf.clone(H.uniforms)}else P=E.uniforms;return P}function w(E,S){let P;for(let H=0,O=h.length;H<O;H++){const q=h[H];if(q.cacheKey===S){P=q,++P.usedTimes;break}}return P===void 0&&(P=new f_(r,S,E,s),h.push(P)),P}function A(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:I}}function x_(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function v_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function nh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ih(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,m,_,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||v_),n.length>1&&n.sort(d||nh),i.length>1&&i.sort(d||nh)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function y_(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new ih,r.set(n,[a])):i>=s.length?(a=new ih,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function M_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new ft};break;case"SpotLight":e={position:new R,direction:new R,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function S_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let T_=0;function E_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function b_(r){const t=new M_,e=S_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Ot,a=new Ot;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,y=0,x=0,w=0,A=0,C=0;c.sort(E_);for(let E=0,S=c.length;E<S;E++){const P=c[E],H=P.color,O=P.intensity,q=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*O,u+=H.g*O,d+=H.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],O);C++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,G=e.get(P);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=W,f++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(H).multiplyScalar(O),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[_]=W;const Z=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Z.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=Z.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=K,x++}_++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(H).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=W,g++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const Z=P.shadow,G=e.get(P);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=W,m++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==w||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=w,I.numLightProbes=C,n.version=T_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function sh(r){const t=new b_(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function w_(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new sh(r),t.set(i,[o])):s>=a.length?(o=new sh(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;function C_(r,t,e){let n=new El;const i=new Dt,s=new Dt,a=new re,o=new bf({depthPacking:md}),l=new wf,c={},h=e.maxTextureSize,u={[li]:je,[je]:li,[Ue]:Ue},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new De;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new z(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(A,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const E=r.getRenderTarget(),S=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),H=r.state;H.setBlending(Ei),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=p!==ei&&this.type===ei,q=p===ei&&this.type!==ei;for(let K=0,W=A.length;K<W;K++){const Z=A[K],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const st=G.getFrameExtents();if(i.multiply(st),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,G.mapSize.y=s.y)),G.map===null||O===!0||q===!0){const yt=this.type!==ei?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new ji(i.x,i.y,yt),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ut=G.getViewportCount();for(let yt=0;yt<ut;yt++){const Et=G.getViewport(yt);a.set(s.x*Et.x,s.y*Et.y,s.x*Et.z,s.y*Et.w),H.viewport(a),G.updateMatrices(Z,yt),n=G.getFrustum(),x(C,I,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&v(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(E,S,P)};function v(A,C){const I=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ji(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(C,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(C,null,I,f,_,null)}function y(A,C,I,E){let S=null;const P=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const H=S.uuid,O=C.uuid;let q=c[H];q===void 0&&(q={},c[H]=q);let K=q[O];K===void 0&&(K=S.clone(),q[O]=K,C.addEventListener("dispose",w)),S=K}if(S.visible=C.visible,S.wireframe=C.wireframe,E===ei?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=r.properties.get(S);H.light=I}return S}function x(A,C,I,E,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ei)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const O=t.update(A),q=A.material;if(Array.isArray(q)){const K=O.groups;for(let W=0,Z=K.length;W<Z;W++){const G=K[W],st=q[G.materialIndex];if(st&&st.visible){const ut=y(A,st,E,S);A.onBeforeShadow(r,A,C,I,O,ut,G),r.renderBufferDirect(I,null,O,ut,A,G),A.onAfterShadow(r,A,C,I,O,ut,G)}}}else if(q.visible){const K=y(A,q,E,S);A.onBeforeShadow(r,A,C,I,O,K,null),r.renderBufferDirect(I,null,O,K,A,null),A.onAfterShadow(r,A,C,I,O,K,null)}}const H=A.children;for(let O=0,q=H.length;O<q;O++)x(H[O],C,I,E,S)}function w(A){A.target.removeEventListener("dispose",w);for(const I in c){const E=c[I],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const I_={[go]:_o,[xo]:Mo,[vo]:So,[Es]:yo,[_o]:go,[Mo]:xo,[So]:vo,[yo]:Es};function P_(r,t){function e(){let D=!1;const ot=new re;let V=null;const $=new re(0,0,0,0);return{setMask:function(dt){V!==dt&&!D&&(r.colorMask(dt,dt,dt,dt),V=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ht,Bt,Se,He){He===!0&&(dt*=Se,ht*=Se,Bt*=Se),ot.set(dt,ht,Bt,Se),$.equals(ot)===!1&&(r.clearColor(dt,ht,Bt,Se),$.copy(ot))},reset:function(){D=!1,V=null,$.set(-1,0,0,0)}}}function n(){let D=!1,ot=!1,V=null,$=null,dt=null;return{setReversed:function(ht){if(ot!==ht){const Bt=t.get("EXT_clip_control");ot?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const Se=dt;dt=null,this.setClear(Se)}ot=ht},getReversed:function(){return ot},setTest:function(ht){ht?at(r.DEPTH_TEST):Rt(r.DEPTH_TEST)},setMask:function(ht){V!==ht&&!D&&(r.depthMask(ht),V=ht)},setFunc:function(ht){if(ot&&(ht=I_[ht]),$!==ht){switch(ht){case go:r.depthFunc(r.NEVER);break;case _o:r.depthFunc(r.ALWAYS);break;case xo:r.depthFunc(r.LESS);break;case Es:r.depthFunc(r.LEQUAL);break;case vo:r.depthFunc(r.EQUAL);break;case yo:r.depthFunc(r.GEQUAL);break;case Mo:r.depthFunc(r.GREATER);break;case So:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$=ht}},setLocked:function(ht){D=ht},setClear:function(ht){dt!==ht&&(ot&&(ht=1-ht),r.clearDepth(ht),dt=ht)},reset:function(){D=!1,V=null,$=null,dt=null,ot=!1}}}function i(){let D=!1,ot=null,V=null,$=null,dt=null,ht=null,Bt=null,Se=null,He=null;return{setTest:function(he){D||(he?at(r.STENCIL_TEST):Rt(r.STENCIL_TEST))},setMask:function(he){ot!==he&&!D&&(r.stencilMask(he),ot=he)},setFunc:function(he,Mn,Kn){(V!==he||$!==Mn||dt!==Kn)&&(r.stencilFunc(he,Mn,Kn),V=he,$=Mn,dt=Kn)},setOp:function(he,Mn,Kn){(ht!==he||Bt!==Mn||Se!==Kn)&&(r.stencilOp(he,Mn,Kn),ht=he,Bt=Mn,Se=Kn)},setLocked:function(he){D=he},setClear:function(he){He!==he&&(r.clearStencil(he),He=he)},reset:function(){D=!1,ot=null,V=null,$=null,dt=null,ht=null,Bt=null,Se=null,He=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,y=null,x=null,w=null,A=null,C=new ft(0,0,0),I=0,E=!1,S=null,P=null,H=null,O=null,q=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let st=null,ut={};const yt=r.getParameter(r.SCISSOR_BOX),Et=r.getParameter(r.VIEWPORT),zt=new re().fromArray(yt),X=new re().fromArray(Et);function it(D,ot,V,$){const dt=new Uint8Array(4),ht=r.createTexture();r.bindTexture(D,ht),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Bt=0;Bt<V;Bt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(ot+Bt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ht}const gt={};gt[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),gt[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),gt[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(r.DEPTH_TEST),a.setFunc(Es),Yt(!1),Kt(Xl),at(r.CULL_FACE),L(Ei);function at(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Rt(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function se(D,ot){return u[D]!==ot?(r.bindFramebuffer(D,ot),u[D]=ot,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ot),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function It(D,ot){let V=f,$=!1;if(D){V=d.get(ot),V===void 0&&(V=[],d.set(ot,V));const dt=D.textures;if(V.length!==dt.length||V[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Bt=dt.length;ht<Bt;ht++)V[ht]=r.COLOR_ATTACHMENT0+ht;V.length=dt.length,$=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,$=!0);$&&r.drawBuffers(V)}function be(D){return m!==D?(r.useProgram(D),m=D,!0):!1}const Me={[zi]:r.FUNC_ADD,[Ou]:r.FUNC_SUBTRACT,[Fu]:r.FUNC_REVERSE_SUBTRACT};Me[Hu]=r.MIN,Me[zu]=r.MAX;const qt={[Gu]:r.ZERO,[Vu]:r.ONE,[Wu]:r.SRC_COLOR,[po]:r.SRC_ALPHA,[$u]:r.SRC_ALPHA_SATURATE,[Ku]:r.DST_COLOR,[qu]:r.DST_ALPHA,[Xu]:r.ONE_MINUS_SRC_COLOR,[mo]:r.ONE_MINUS_SRC_ALPHA,[ju]:r.ONE_MINUS_DST_COLOR,[Yu]:r.ONE_MINUS_DST_ALPHA,[Zu]:r.CONSTANT_COLOR,[Ju]:r.ONE_MINUS_CONSTANT_COLOR,[Qu]:r.CONSTANT_ALPHA,[td]:r.ONE_MINUS_CONSTANT_ALPHA};function L(D,ot,V,$,dt,ht,Bt,Se,He,he){if(D===Ei){_===!0&&(Rt(r.BLEND),_=!1);return}if(_===!1&&(at(r.BLEND),_=!0),D!==ku){if(D!==g||he!==E){if((p!==zi||x!==zi)&&(r.blendEquation(r.FUNC_ADD),p=zi,x=zi),he)switch(D){case Xi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ql:r.blendFunc(r.ONE,r.ONE);break;case Yl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ql:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Yl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,w=null,A=null,C.set(0,0,0),I=0,g=D,E=he}return}dt=dt||ot,ht=ht||V,Bt=Bt||$,(ot!==p||dt!==x)&&(r.blendEquationSeparate(Me[ot],Me[dt]),p=ot,x=dt),(V!==v||$!==y||ht!==w||Bt!==A)&&(r.blendFuncSeparate(qt[V],qt[$],qt[ht],qt[Bt]),v=V,y=$,w=ht,A=Bt),(Se.equals(C)===!1||He!==I)&&(r.blendColor(Se.r,Se.g,Se.b,He),C.copy(Se),I=He),g=D,E=!1}function cn(D,ot){D.side===Ue?Rt(r.CULL_FACE):at(r.CULL_FACE);let V=D.side===je;ot&&(V=!V),Yt(V),D.blending===Xi&&D.transparent===!1?L(Ei):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const $=D.stencilWrite;o.setTest($),$&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?at(r.SAMPLE_ALPHA_TO_COVERAGE):Rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){S!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),S=D)}function Kt(D){D!==Bu?(at(r.CULL_FACE),D!==P&&(D===Xl?r.cullFace(r.BACK):D===Uu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Rt(r.CULL_FACE),P=D}function bt(D){D!==H&&(W&&r.lineWidth(D),H=D)}function ve(D,ot,V){D?(at(r.POLYGON_OFFSET_FILL),(O!==ot||q!==V)&&(r.polygonOffset(ot,V),O=ot,q=V)):Rt(r.POLYGON_OFFSET_FILL)}function Tt(D){D?at(r.SCISSOR_TEST):Rt(r.SCISSOR_TEST)}function b(D){D===void 0&&(D=r.TEXTURE0+K-1),st!==D&&(r.activeTexture(D),st=D)}function M(D,ot,V){V===void 0&&(st===null?V=r.TEXTURE0+K-1:V=st);let $=ut[V];$===void 0&&($={type:void 0,texture:void 0},ut[V]=$),($.type!==D||$.texture!==ot)&&(st!==V&&(r.activeTexture(V),st=V),r.bindTexture(D,ot||gt[D]),$.type=D,$.texture=ot)}function U(){const D=ut[st];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{r.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{r.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{r.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{r.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{r.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qt(){try{r.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{r.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{r.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{r.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){zt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),zt.copy(D))}function xt(D){X.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function jt(D,ot){let V=c.get(ot);V===void 0&&(V=new WeakMap,c.set(ot,V));let $=V.get(D);$===void 0&&($=r.getUniformBlockIndex(ot,D.name),V.set(D,$))}function Ft(D,ot){const $=c.get(ot).get(D);l.get(ot)!==$&&(r.uniformBlockBinding(ot,$,D.__bindingPointIndex),l.set(ot,$))}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,ut={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,y=null,x=null,w=null,A=null,C=new ft(0,0,0),I=0,E=!1,S=null,P=null,H=null,O=null,q=null,zt.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:at,disable:Rt,bindFramebuffer:se,drawBuffers:It,useProgram:be,setBlending:L,setMaterial:cn,setFlipSided:Yt,setCullFace:Kt,setLineWidth:bt,setPolygonOffset:ve,setScissorTest:Tt,activeTexture:b,bindTexture:M,unbindTexture:U,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:_t,texImage3D:Ct,updateUBOMapping:jt,uniformBlockBinding:Ft,texStorage2D:Qt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:Mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:Pt,viewport:xt,reset:me}}function L_(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,M){return f?new OffscreenCanvas(b,M):hr("canvas")}function _(b,M,U){let j=1;const J=Tt(b);if((J.width>U||J.height>U)&&(j=U/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Y=Math.floor(j*J.width),Mt=Math.floor(j*J.height);u===void 0&&(u=m(Y,Mt));const ct=M?m(Y,Mt):u;return ct.width=Y,ct.height=Mt,ct.getContext("2d").drawImage(b,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Mt+")."),ct}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function g(b){return b.generateMipmaps}function p(b){r.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(b,M,U,j,J=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=M;if(M===r.RED&&(U===r.FLOAT&&(Y=r.R32F),U===r.HALF_FLOAT&&(Y=r.R16F),U===r.UNSIGNED_BYTE&&(Y=r.R8)),M===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(Y=r.R8UI),U===r.UNSIGNED_SHORT&&(Y=r.R16UI),U===r.UNSIGNED_INT&&(Y=r.R32UI),U===r.BYTE&&(Y=r.R8I),U===r.SHORT&&(Y=r.R16I),U===r.INT&&(Y=r.R32I)),M===r.RG&&(U===r.FLOAT&&(Y=r.RG32F),U===r.HALF_FLOAT&&(Y=r.RG16F),U===r.UNSIGNED_BYTE&&(Y=r.RG8)),M===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(Y=r.RG8UI),U===r.UNSIGNED_SHORT&&(Y=r.RG16UI),U===r.UNSIGNED_INT&&(Y=r.RG32UI),U===r.BYTE&&(Y=r.RG8I),U===r.SHORT&&(Y=r.RG16I),U===r.INT&&(Y=r.RG32I)),M===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),U===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),U===r.UNSIGNED_INT&&(Y=r.RGB32UI),U===r.BYTE&&(Y=r.RGB8I),U===r.SHORT&&(Y=r.RGB16I),U===r.INT&&(Y=r.RGB32I)),M===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),U===r.UNSIGNED_INT&&(Y=r.RGBA32UI),U===r.BYTE&&(Y=r.RGBA8I),U===r.SHORT&&(Y=r.RGBA16I),U===r.INT&&(Y=r.RGBA32I)),M===r.RGB&&U===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),M===r.RGBA){const Mt=J?ua:Zt.getTransfer(j);U===r.FLOAT&&(Y=r.RGBA32F),U===r.HALF_FLOAT&&(Y=r.RGBA16F),U===r.UNSIGNED_BYTE&&(Y=Mt===pe?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(b,M){let U;return b?M===null||M===Ki||M===Rs?U=r.DEPTH24_STENCIL8:M===In?U=r.DEPTH32F_STENCIL8:M===or&&(U=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Rs?U=r.DEPTH_COMPONENT24:M===In?U=r.DEPTH_COMPONENT32F:M===or&&(U=r.DEPTH_COMPONENT16),U}function w(b,M){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==$e&&b.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function A(b){const M=b.target;M.removeEventListener("dispose",A),I(M),M.isVideoTexture&&h.delete(M)}function C(b){const M=b.target;M.removeEventListener("dispose",C),S(M)}function I(b){const M=n.get(b);if(M.__webglInit===void 0)return;const U=b.source,j=d.get(U);if(j){const J=j[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(b),Object.keys(j).length===0&&d.delete(U)}n.remove(b)}function E(b){const M=n.get(b);r.deleteTexture(M.__webglTexture);const U=b.source,j=d.get(U);delete j[M.__cacheKey],a.memory.textures--}function S(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let J=0;J<M.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(M.__webglFramebuffer[j][J]);else r.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)r.deleteFramebuffer(M.__webglFramebuffer[j]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const U=b.textures;for(let j=0,J=U.length;j<J;j++){const Y=n.get(U[j]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(U[j])}n.remove(b)}let P=0;function H(){P=0}function O(){const b=P;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),P+=1,b}function q(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function K(b,M){const U=n.get(b);if(b.isVideoTexture&&bt(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){const j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,b,M);return}}e.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+M)}function W(b,M){const U=n.get(b);if(b.version>0&&U.__version!==b.version){X(U,b,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+M)}function Z(b,M){const U=n.get(b);if(b.version>0&&U.__version!==b.version){X(U,b,M);return}e.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+M)}function G(b,M){const U=n.get(b);if(b.version>0&&U.__version!==b.version){it(U,b,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+M)}const st={[As]:r.REPEAT,[Mi]:r.CLAMP_TO_EDGE,[ca]:r.MIRRORED_REPEAT},ut={[$e]:r.NEAREST,[Ih]:r.NEAREST_MIPMAP_NEAREST,[Qs]:r.NEAREST_MIPMAP_LINEAR,[an]:r.LINEAR,[Jr]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},yt={[_d]:r.NEVER,[Td]:r.ALWAYS,[xd]:r.LESS,[Vh]:r.LEQUAL,[vd]:r.EQUAL,[Sd]:r.GEQUAL,[yd]:r.GREATER,[Md]:r.NOTEQUAL};function Et(b,M){if(M.type===In&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===an||M.magFilter===Jr||M.magFilter===Qs||M.magFilter===ri||M.minFilter===an||M.minFilter===Jr||M.minFilter===Qs||M.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,st[M.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,st[M.wrapT]),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,st[M.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,ut[M.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,ut[M.minFilter]),M.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==Qs&&M.minFilter!==ri||M.type===In&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");r.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function zt(b,M){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",A));const j=M.source;let J=d.get(j);J===void 0&&(J={},d.set(j,J));const Y=q(M);if(Y!==b.__cacheKey){J[Y]===void 0&&(J[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,U=!0),J[Y].usedTimes++;const Mt=J[b.__cacheKey];Mt!==void 0&&(J[b.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(M)),b.__cacheKey=Y,b.__webglTexture=J[Y].texture}return U}function X(b,M,U){let j=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=r.TEXTURE_3D);const J=zt(b,M),Y=M.source;e.bindTexture(j,b.__webglTexture,r.TEXTURE0+U);const Mt=n.get(Y);if(Y.version!==Mt.__version||J===!0){e.activeTexture(r.TEXTURE0+U);const ct=Zt.getPrimaries(Zt.workingColorSpace),mt=M.colorSpace===yi?null:Zt.getPrimaries(M.colorSpace),Qt=M.colorSpace===yi||ct===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let tt=_(M.image,!1,i.maxTextureSize);tt=ve(M,tt);const _t=s.convert(M.format,M.colorSpace),Ct=s.convert(M.type);let Pt=y(M.internalFormat,_t,Ct,M.colorSpace,M.isVideoTexture);Et(j,M);let xt;const jt=M.mipmaps,Ft=M.isVideoTexture!==!0,me=Mt.__version===void 0||J===!0,D=Y.dataReady,ot=w(M,tt);if(M.isDepthTexture)Pt=x(M.format===Cs,M.type),me&&(Ft?e.texStorage2D(r.TEXTURE_2D,1,Pt,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,Pt,tt.width,tt.height,0,_t,Ct,null));else if(M.isDataTexture)if(jt.length>0){Ft&&me&&e.texStorage2D(r.TEXTURE_2D,ot,Pt,jt[0].width,jt[0].height);for(let V=0,$=jt.length;V<$;V++)xt=jt[V],Ft?D&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(r.TEXTURE_2D,V,Pt,xt.width,xt.height,0,_t,Ct,xt.data);M.generateMipmaps=!1}else Ft?(me&&e.texStorage2D(r.TEXTURE_2D,ot,Pt,tt.width,tt.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,tt.width,tt.height,_t,Ct,tt.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,tt.width,tt.height,0,_t,Ct,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Pt,jt[0].width,jt[0].height,tt.depth);for(let V=0,$=jt.length;V<$;V++)if(xt=jt[V],M.format!==_n)if(_t!==null)if(Ft){if(D)if(M.layerUpdates.size>0){const dt=Nc(xt.width,xt.height,M.format,M.type);for(const ht of M.layerUpdates){const Bt=xt.data.subarray(ht*dt/xt.data.BYTES_PER_ELEMENT,(ht+1)*dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,ht,xt.width,xt.height,1,_t,Bt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,xt.width,xt.height,tt.depth,_t,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,V,Pt,xt.width,xt.height,tt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,xt.width,xt.height,tt.depth,_t,Ct,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,V,Pt,xt.width,xt.height,tt.depth,0,_t,Ct,xt.data)}else{Ft&&me&&e.texStorage2D(r.TEXTURE_2D,ot,Pt,jt[0].width,jt[0].height);for(let V=0,$=jt.length;V<$;V++)xt=jt[V],M.format!==_n?_t!==null?Ft?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,V,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,V,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(r.TEXTURE_2D,V,Pt,xt.width,xt.height,0,_t,Ct,xt.data)}else if(M.isDataArrayTexture)if(Ft){if(me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Pt,tt.width,tt.height,tt.depth),D)if(M.layerUpdates.size>0){const V=Nc(tt.width,tt.height,M.format,M.type);for(const $ of M.layerUpdates){const dt=tt.data.subarray($*V/tt.data.BYTES_PER_ELEMENT,($+1)*V/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,_t,Ct,dt)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,_t,Ct,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,tt.width,tt.height,tt.depth,0,_t,Ct,tt.data);else if(M.isData3DTexture)Ft?(me&&e.texStorage3D(r.TEXTURE_3D,ot,Pt,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,_t,Ct,tt.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,tt.width,tt.height,tt.depth,0,_t,Ct,tt.data);else if(M.isFramebufferTexture){if(me)if(Ft)e.texStorage2D(r.TEXTURE_2D,ot,Pt,tt.width,tt.height);else{let V=tt.width,$=tt.height;for(let dt=0;dt<ot;dt++)e.texImage2D(r.TEXTURE_2D,dt,Pt,V,$,0,_t,Ct,null),V>>=1,$>>=1}}else if(jt.length>0){if(Ft&&me){const V=Tt(jt[0]);e.texStorage2D(r.TEXTURE_2D,ot,Pt,V.width,V.height)}for(let V=0,$=jt.length;V<$;V++)xt=jt[V],Ft?D&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,_t,Ct,xt):e.texImage2D(r.TEXTURE_2D,V,Pt,_t,Ct,xt);M.generateMipmaps=!1}else if(Ft){if(me){const V=Tt(tt);e.texStorage2D(r.TEXTURE_2D,ot,Pt,V.width,V.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Ct,tt)}else e.texImage2D(r.TEXTURE_2D,0,Pt,_t,Ct,tt);g(M)&&p(j),Mt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function it(b,M,U){if(M.image.length!==6)return;const j=zt(b,M),J=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+U);const Y=n.get(J);if(J.version!==Y.__version||j===!0){e.activeTexture(r.TEXTURE0+U);const Mt=Zt.getPrimaries(Zt.workingColorSpace),ct=M.colorSpace===yi?null:Zt.getPrimaries(M.colorSpace),mt=M.colorSpace===yi||Mt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Qt=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let $=0;$<6;$++)!Qt&&!tt?_t[$]=_(M.image[$],!0,i.maxCubemapSize):_t[$]=tt?M.image[$].image:M.image[$],_t[$]=ve(M,_t[$]);const Ct=_t[0],Pt=s.convert(M.format,M.colorSpace),xt=s.convert(M.type),jt=y(M.internalFormat,Pt,xt,M.colorSpace),Ft=M.isVideoTexture!==!0,me=Y.__version===void 0||j===!0,D=J.dataReady;let ot=w(M,Ct);Et(r.TEXTURE_CUBE_MAP,M);let V;if(Qt){Ft&&me&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,jt,Ct.width,Ct.height);for(let $=0;$<6;$++){V=_t[$].mipmaps;for(let dt=0;dt<V.length;dt++){const ht=V[dt];M.format!==_n?Pt!==null?Ft?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ht.width,ht.height,Pt,ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,ht.width,ht.height,Pt,xt,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,jt,ht.width,ht.height,0,Pt,xt,ht.data)}}}else{if(V=M.mipmaps,Ft&&me){V.length>0&&ot++;const $=Tt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,jt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_t[$].width,_t[$].height,Pt,xt,_t[$].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,_t[$].width,_t[$].height,0,Pt,xt,_t[$].data);for(let dt=0;dt<V.length;dt++){const Bt=V[dt].image[$].image;Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Bt.width,Bt.height,Pt,xt,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,jt,Bt.width,Bt.height,0,Pt,xt,Bt.data)}}else{Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pt,xt,_t[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,jt,Pt,xt,_t[$]);for(let dt=0;dt<V.length;dt++){const ht=V[dt];Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Pt,xt,ht.image[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,jt,Pt,xt,ht.image[$])}}}g(M)&&p(r.TEXTURE_CUBE_MAP),Y.__version=J.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function gt(b,M,U,j,J,Y){const Mt=s.convert(U.format,U.colorSpace),ct=s.convert(U.type),mt=y(U.internalFormat,Mt,ct,U.colorSpace),Qt=n.get(M),tt=n.get(U);if(tt.__renderTarget=M,!Qt.__hasExternalTextures){const _t=Math.max(1,M.width>>Y),Ct=Math.max(1,M.height>>Y);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,mt,_t,Ct,M.depth,0,Mt,ct,null):e.texImage2D(J,Y,mt,_t,Ct,0,Mt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,b),Kt(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,tt.__webglTexture,0,Yt(M)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,tt.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(b,M,U){if(r.bindRenderbuffer(r.RENDERBUFFER,b),M.depthBuffer){const j=M.depthTexture,J=j&&j.isDepthTexture?j.type:null,Y=x(M.stencilBuffer,J),Mt=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=Yt(M);Kt(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,Y,M.width,M.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,Y,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Y,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,b)}else{const j=M.textures;for(let J=0;J<j.length;J++){const Y=j[J],Mt=s.convert(Y.format,Y.colorSpace),ct=s.convert(Y.type),mt=y(Y.internalFormat,Mt,ct,Y.colorSpace),Qt=Yt(M);U&&Kt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Qt,mt,M.width,M.height):Kt(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Qt,mt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,mt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Rt(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);const J=j.__webglTexture,Y=Yt(M);if(M.depthTexture.format===vs)Kt(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(M.depthTexture.format===Cs)Kt(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function se(b){const M=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=j}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Rt(M.__webglFramebuffer,b)}else if(U){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=r.createRenderbuffer(),at(M.__webglDepthbuffer[j],b,!1);else{const J=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),at(M.__webglDepthbuffer,b,!1);else{const j=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function It(b,M,U){const j=n.get(b);M!==void 0&&gt(j.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&se(b)}function be(b){const M=b.texture,U=n.get(b),j=n.get(M);b.addEventListener("dispose",C);const J=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=M.version,a.memory.textures++),Y){U.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[ct]=[];for(let mt=0;mt<M.mipmaps.length;mt++)U.__webglFramebuffer[ct][mt]=r.createFramebuffer()}else U.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)U.__webglFramebuffer[ct]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let ct=0,mt=J.length;ct<mt;ct++){const Qt=n.get(J[ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&Kt(b)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){const mt=J[ct];U.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[ct]);const Qt=s.convert(mt.format,mt.colorSpace),tt=s.convert(mt.type),_t=y(mt.internalFormat,Qt,tt,mt.colorSpace,b.isXRRenderTarget===!0),Ct=Yt(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,_t,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,U.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),at(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Et(r.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)gt(U.__webglFramebuffer[ct][mt],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else gt(U.__webglFramebuffer[ct],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(M)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,mt=J.length;ct<mt;ct++){const Qt=J[ct],tt=n.get(Qt);e.bindTexture(r.TEXTURE_2D,tt.__webglTexture),Et(r.TEXTURE_2D,Qt),gt(U.__webglFramebuffer,b,Qt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),g(Qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ct=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,j.__webglTexture),Et(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)gt(U.__webglFramebuffer[mt],b,M,r.COLOR_ATTACHMENT0,ct,mt);else gt(U.__webglFramebuffer,b,M,r.COLOR_ATTACHMENT0,ct,0);g(M)&&p(ct),e.unbindTexture()}b.depthBuffer&&se(b)}function Me(b){const M=b.textures;for(let U=0,j=M.length;U<j;U++){const J=M[U];if(g(J)){const Y=v(b),Mt=n.get(J).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}const qt=[],L=[];function cn(b){if(b.samples>0){if(Kt(b)===!1){const M=b.textures,U=b.width,j=b.height;let J=r.COLOR_BUFFER_BIT;const Y=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(b),ct=M.length>1;if(ct)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const Qt=n.get(M[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Qt,0)}r.blitFramebuffer(0,0,U,j,0,0,U,j,J,r.NEAREST),l===!0&&(qt.length=0,L.length=0,qt.push(r.COLOR_ATTACHMENT0+mt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(qt.push(Y),L.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const Qt=n.get(M[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,Qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function Yt(b){return Math.min(i.maxSamples,b.samples)}function Kt(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(b){const M=a.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function ve(b,M){const U=b.colorSpace,j=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Je&&U!==yi&&(Zt.getTransfer(U)===pe?(j!==_n||J!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function Tt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=It,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Kt}function D_(r,t){function e(n,i=yi){let s;const a=Zt.getTransfer(i);if(n===ci)return r.UNSIGNED_BYTE;if(n===dl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return r.BYTE;if(n===Lh)return r.SHORT;if(n===or)return r.UNSIGNED_SHORT;if(n===ul)return r.INT;if(n===Ki)return r.UNSIGNED_INT;if(n===In)return r.FLOAT;if(n===pr)return r.HALF_FLOAT;if(n===Nh)return r.ALPHA;if(n===Bh)return r.RGB;if(n===_n)return r.RGBA;if(n===Uh)return r.LUMINANCE;if(n===kh)return r.LUMINANCE_ALPHA;if(n===vs)return r.DEPTH_COMPONENT;if(n===Cs)return r.DEPTH_STENCIL;if(n===pl)return r.RED;if(n===ml)return r.RED_INTEGER;if(n===Oh)return r.RG;if(n===gl)return r.RG_INTEGER;if(n===_l)return r.RGBA_INTEGER;if(n===Qr||n===ta||n===ea||n===na)if(a===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===wo||n===Ao||n===Ro)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Io||n===Po)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Co||n===Io)return a===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Po)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===No||n===Bo||n===Uo||n===ko||n===Oo||n===Fo||n===Ho||n===zo||n===Go||n===Vo||n===Wo||n===Xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Lo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===qo||n===Yo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ia)return a===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Ko||n===jo||n===$o)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ia)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`;class U_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xn({vertexShader:N_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k_ extends Zi{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new U_,g=e.getContextAttributes();let p=null,v=null;const y=[],x=[],w=new Dt;let A=null;const C=new Ke;C.viewport=new re;const I=new Ke;I.viewport=new re;const E=[C,I],S=new Xf;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=y[X];return it===void 0&&(it=new qa,y[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=y[X];return it===void 0&&(it=new qa,y[X]=it),it.getGripSpace()},this.getHand=function(X){let it=y[X];return it===void 0&&(it=new qa,y[X]=it),it.getHandSpace()};function O(X){const it=x.indexOf(X.inputSource);if(it===-1)return;const gt=y[it];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",K);for(let X=0;X<y.length;X++){const it=x[X];it!==null&&(x[X]=null,y[X].disconnect(it))}P=null,H=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",q),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,at=null,Rt=null;g.depth&&(Rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=g.stencil?Cs:vs,at=g.stencil?Rs:Ki);const se={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(se),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ji(d.textureWidth,d.textureHeight,{format:_n,type:ci,depthTexture:new ru(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ji(f.framebufferWidth,f.framebufferHeight,{format:_n,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(X){for(let it=0;it<X.removed.length;it++){const gt=X.removed[it],at=x.indexOf(gt);at>=0&&(x[at]=null,y[at].disconnect(gt))}for(let it=0;it<X.added.length;it++){const gt=X.added[it];let at=x.indexOf(gt);if(at===-1){for(let se=0;se<y.length;se++)if(se>=x.length){x.push(gt),at=se;break}else if(x[se]===null){x[se]=gt,at=se;break}if(at===-1)break}const Rt=y[at];Rt&&Rt.connect(gt)}}const W=new R,Z=new R;function G(X,it,gt){W.setFromMatrixPosition(it.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);const at=W.distanceTo(Z),Rt=it.projectionMatrix.elements,se=gt.projectionMatrix.elements,It=Rt[14]/(Rt[10]-1),be=Rt[14]/(Rt[10]+1),Me=(Rt[9]+1)/Rt[5],qt=(Rt[9]-1)/Rt[5],L=(Rt[8]-1)/Rt[0],cn=(se[8]+1)/se[0],Yt=It*L,Kt=It*cn,bt=at/(-L+cn),ve=bt*-L;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ve),X.translateZ(bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Rt[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Tt=It+bt,b=be+bt,M=Yt-ve,U=Kt+(at-ve),j=Me*be/b*Tt,J=qt*be/b*Tt;X.projectionMatrix.makePerspective(M,U,j,J,Tt,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function st(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let it=X.near,gt=X.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(gt=_.depthFar)),S.near=I.near=C.near=it,S.far=I.far=C.far=gt,(P!==S.near||H!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,H=S.far),C.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,S.layers.mask=C.layers.mask|I.layers.mask;const at=X.parent,Rt=S.cameras;st(S,at);for(let se=0;se<Rt.length;se++)st(Rt[se],at);Rt.length===2?G(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),ut(X,S,at)};function ut(X,it,gt){gt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let yt=null;function Et(X,it){if(h=it.getViewerPose(c||a),m=it,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let at=!1;gt.length!==S.cameras.length&&(S.cameras.length=0,at=!0);for(let It=0;It<gt.length;It++){const be=gt[It];let Me=null;if(f!==null)Me=f.getViewport(be);else{const L=u.getViewSubImage(d,be);Me=L.viewport,It===0&&(t.setRenderTargetTextures(v,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(v))}let qt=E[It];qt===void 0&&(qt=new Ke,qt.layers.enable(It),qt.viewport=new re,E[It]=qt),qt.matrix.fromArray(be.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(be.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Me.x,Me.y,Me.width,Me.height),It===0&&(S.matrix.copy(qt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),at===!0&&S.cameras.push(qt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const It=u.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&_.init(t,It,i.renderState)}}for(let gt=0;gt<y.length;gt++){const at=x[gt],Rt=y[gt];at!==null&&Rt!==void 0&&Rt.update(at,it,c||a)}yt&&yt(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}const zt=new du;zt.setAnimationLoop(Et),this.setAnimationLoop=function(X){yt=X},this.dispose=function(){}}}const Ni=new Vn,O_=new Ot;function F_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,$h(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(g.envMap.value=y,Ni.copy(x),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),g.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Ni)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function H_(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(m(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",g));const w=y.program;n.updateUBOMapping(v,w);const A=t.render.frame;s[v.id]!==A&&(d(v),s[v.id]=A)}function h(v){const y=u();v.__bindingPointIndex=y;const x=r.createBuffer(),w=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,C=x.length;A<C;A++){const I=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,S=I.length;E<S;E++){const P=I[E];if(f(P,A,E,w)===!0){const H=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let K=0;K<O.length;K++){const W=O[K],Z=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,H+q,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,q),q+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,y,x,w){const A=v.value,C=y+"_"+x;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{const I=w[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return w[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(v){const y=v.uniforms;let x=0;const w=16;for(let C=0,I=y.length;C<I;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,P=E.length;S<P;S++){const H=E[S],O=Array.isArray(H.value)?H.value:[H.value];for(let q=0,K=O.length;q<K;q++){const W=O[q],Z=_(W),G=x%w,st=G%Z.boundary,ut=G+st;x+=st,ut!==0&&w-ut<Z.storage&&(x+=w-ut),H.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=Z.storage}}}const A=x%w;return A>0&&(x+=w-A),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class z_{constructor(t={}){const{canvas:e=Hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=bi,this.toneMappingExposure=1;const x=this;let w=!1,A=0,C=0,I=null,E=-1,S=null;const P=new re,H=new re;let O=null;const q=new ft(0);let K=0,W=e.width,Z=e.height,G=1,st=null,ut=null;const yt=new re(0,0,W,Z),Et=new re(0,0,W,Z);let zt=!1;const X=new El;let it=!1,gt=!1;this.transmissionResolutionScale=1;const at=new Ot,Rt=new Ot,se=new R,It=new re,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Me=!1;function qt(){return I===null?G:1}let L=n;function cn(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hl}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),L===null){const N="webgl2";if(L=cn(N,T),L===null)throw cn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Yt,Kt,bt,ve,Tt,b,M,U,j,J,Y,Mt,ct,mt,Qt,tt,_t,Ct,Pt,xt,jt,Ft,me,D;function ot(){Yt=new Zg(L),Yt.init(),Ft=new D_(L,Yt),Kt=new Wg(L,Yt,t,Ft),bt=new P_(L,Yt),Kt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ve=new t0(L),Tt=new x_,b=new L_(L,Yt,bt,Tt,Kt,Ft,ve),M=new qg(x),U=new $g(x),j=new ap(L),me=new Gg(L,j),J=new Jg(L,j,ve,me),Y=new n0(L,J,j,ve),Pt=new e0(L,Kt,b),tt=new Xg(Tt),Mt=new __(x,M,U,Yt,Kt,me,tt),ct=new F_(x,Tt),mt=new y_,Qt=new w_(Yt),Ct=new zg(x,M,U,bt,Y,f,l),_t=new C_(x,Y,Kt),D=new H_(L,ve,Kt,bt),xt=new Vg(L,Yt,ve),jt=new Qg(L,Yt,ve),ve.programs=Mt.programs,x.capabilities=Kt,x.extensions=Yt,x.properties=Tt,x.renderLists=mt,x.shadowMap=_t,x.state=bt,x.info=ve}ot();const V=new k_(x,L);this.xr=V,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=Yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(W,Z,!1))},this.getSize=function(T){return T.set(W,Z)},this.setSize=function(T,N,k=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,Z=N,e.width=Math.floor(T*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(T,N,k){W=T,Z=N,G=k,e.width=Math.floor(T*k),e.height=Math.floor(N*k),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,N,k,F){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,N,k,F),bt.viewport(P.copy(yt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,N,k,F){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,N,k,F),bt.scissor(H.copy(Et).multiplyScalar(G).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){bt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,k=!0){let F=0;if(T){let B=!1;if(I!==null){const Q=I.texture.format;B=Q===_l||Q===gl||Q===ml}if(B){const Q=I.texture.type,lt=Q===ci||Q===Ki||Q===or||Q===Rs||Q===dl||Q===fl,pt=Ct.getClearColor(),vt=Ct.getClearAlpha(),Lt=pt.r,Nt=pt.g,wt=pt.b;lt?(m[0]=Lt,m[1]=Nt,m[2]=wt,m[3]=vt,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Lt,_[1]=Nt,_[2]=wt,_[3]=vt,L.clearBufferiv(L.COLOR,0,_))}else F|=L.COLOR_BUFFER_BIT}N&&(F|=L.DEPTH_BUFFER_BIT),k&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ct.dispose(),mt.dispose(),Qt.dispose(),Tt.dispose(),M.dispose(),U.dispose(),Y.dispose(),me.dispose(),D.dispose(),Mt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ol),V.removeEventListener("sessionend",Fl),Ai.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=ve.autoReset,N=_t.enabled,k=_t.autoUpdate,F=_t.needsUpdate,B=_t.type;ot(),ve.autoReset=T,_t.enabled=N,_t.autoUpdate=k,_t.needsUpdate=F,_t.type=B}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){const N=T.target;N.removeEventListener("dispose",Bt),Se(N)}function Se(T){He(T),Tt.remove(T)}function He(T){const N=Tt.get(T).programs;N!==void 0&&(N.forEach(function(k){Mt.releaseProgram(k)}),T.isShaderMaterial&&Mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,k,F,B,Q){N===null&&(N=be);const lt=B.isMesh&&B.matrixWorld.determinant()<0,pt=Cu(T,N,k,F,B);bt.setMaterial(F,lt);let vt=k.index,Lt=1;if(F.wireframe===!0){if(vt=J.getWireframeAttribute(k),vt===void 0)return;Lt=2}const Nt=k.drawRange,wt=k.attributes.position;let te=Nt.start*Lt,ae=(Nt.start+Nt.count)*Lt;Q!==null&&(te=Math.max(te,Q.start*Lt),ae=Math.min(ae,(Q.start+Q.count)*Lt)),vt!==null?(te=Math.max(te,0),ae=Math.min(ae,vt.count)):wt!=null&&(te=Math.max(te,0),ae=Math.min(ae,wt.count));const Ae=ae-te;if(Ae<0||Ae===1/0)return;me.setup(B,F,pt,k,vt);let Te,ne=xt;if(vt!==null&&(Te=j.get(vt),ne=jt,ne.setIndex(Te)),B.isMesh)F.wireframe===!0?(bt.setLineWidth(F.wireframeLinewidth*qt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(B.isLine){let At=F.linewidth;At===void 0&&(At=1),bt.setLineWidth(At*qt()),B.isLineSegments?ne.setMode(L.LINES):B.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else B.isPoints?ne.setMode(L.POINTS):B.isSprite&&ne.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ne.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const At=B._multiDrawStarts,ke=B._multiDrawCounts,oe=B._multiDrawCount,Sn=vt?j.get(vt).bytesPerElement:1,Ji=Tt.get(F).currentProgram.getUniforms();for(let nn=0;nn<oe;nn++)Ji.setValue(L,"_gl_DrawID",nn),ne.render(At[nn]/Sn,ke[nn])}else if(B.isInstancedMesh)ne.renderInstances(te,Ae,B.count);else if(k.isInstancedBufferGeometry){const At=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ke=Math.min(k.instanceCount,At);ne.renderInstances(te,Ae,ke)}else ne.render(te,Ae)};function he(T,N,k){T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,xr(T,N,k),T.side=li,T.needsUpdate=!0,xr(T,N,k),T.side=Ue):xr(T,N,k)}this.compile=function(T,N,k=null){k===null&&(k=T),p=Qt.get(k),p.init(N),y.push(p),k.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==k&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const F=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const Q=B.material;if(Q)if(Array.isArray(Q))for(let lt=0;lt<Q.length;lt++){const pt=Q[lt];he(pt,k,B),F.add(pt)}else he(Q,k,B),F.add(Q)}),p=y.pop(),F},this.compileAsync=function(T,N,k=null){const F=this.compile(T,N,k);return new Promise(B=>{function Q(){if(F.forEach(function(lt){Tt.get(lt).currentProgram.isReady()&&F.delete(lt)}),F.size===0){B(T);return}setTimeout(Q,10)}Yt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Mn=null;function Kn(T){Mn&&Mn(T)}function Ol(){Ai.stop()}function Fl(){Ai.start()}const Ai=new du;Ai.setAnimationLoop(Kn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(T){Mn=T,V.setAnimationLoop(T),T===null?Ai.stop():Ai.start()},V.addEventListener("sessionstart",Ol),V.addEventListener("sessionend",Fl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(N),N=V.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,N,I),p=Qt.get(T,y.length),p.init(N),y.push(p),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Rt),gt=this.localClippingEnabled,it=tt.init(this.clippingPlanes,gt),g=mt.get(T,v.length),g.init(),v.push(g),V.enabled===!0&&V.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&Ea(Q,N,-1/0,x.sortObjects)}Ea(T,N,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,ut),Me=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Me&&Ct.addToRenderList(g,T),this.info.render.frame++,it===!0&&tt.beginShadows();const k=p.state.shadowsArray;_t.render(k,T,N),it===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=g.opaque,B=g.transmissive;if(p.setupLights(),N.isArrayCamera){const Q=N.cameras;if(B.length>0)for(let lt=0,pt=Q.length;lt<pt;lt++){const vt=Q[lt];zl(F,B,T,vt)}Me&&Ct.render(T);for(let lt=0,pt=Q.length;lt<pt;lt++){const vt=Q[lt];Hl(g,T,vt,vt.viewport)}}else B.length>0&&zl(F,B,T,N),Me&&Ct.render(T),Hl(g,T,N);I!==null&&C===0&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(x,T,N),me.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],it===!0&&tt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ea(T,N,k,F){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){F&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Rt);const lt=Y.update(T),pt=T.material;pt.visible&&g.push(T,lt,pt,k,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){const lt=Y.update(T),pt=T.material;if(F&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),It.copy(lt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(Rt)),Array.isArray(pt)){const vt=lt.groups;for(let Lt=0,Nt=vt.length;Lt<Nt;Lt++){const wt=vt[Lt],te=pt[wt.materialIndex];te&&te.visible&&g.push(T,lt,te,k,It.z,wt)}}else pt.visible&&g.push(T,lt,pt,k,It.z,null)}}const Q=T.children;for(let lt=0,pt=Q.length;lt<pt;lt++)Ea(Q[lt],N,k,F)}function Hl(T,N,k,F){const B=T.opaque,Q=T.transmissive,lt=T.transparent;p.setupLightsView(k),it===!0&&tt.setGlobalState(x.clippingPlanes,k),F&&bt.viewport(P.copy(F)),B.length>0&&_r(B,N,k),Q.length>0&&_r(Q,N,k),lt.length>0&&_r(lt,N,k),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function zl(T,N,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[F.id]===void 0&&(p.state.transmissionRenderTarget[F.id]=new ji(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?pr:ci,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const Q=p.state.transmissionRenderTarget[F.id],lt=F.viewport||P;Q.setSize(lt.z*x.transmissionResolutionScale,lt.w*x.transmissionResolutionScale);const pt=x.getRenderTarget();x.setRenderTarget(Q),x.getClearColor(q),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Me&&Ct.render(k);const vt=x.toneMapping;x.toneMapping=bi;const Lt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),p.setupLightsView(F),it===!0&&tt.setGlobalState(x.clippingPlanes,F),_r(T,k,F),b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let wt=0,te=N.length;wt<te;wt++){const ae=N[wt],Ae=ae.object,Te=ae.geometry,ne=ae.material,At=ae.group;if(ne.side===Ue&&Ae.layers.test(F.layers)){const ke=ne.side;ne.side=je,ne.needsUpdate=!0,Gl(Ae,k,F,Te,ne,At),ne.side=ke,ne.needsUpdate=!0,Nt=!0}}Nt===!0&&(b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q))}x.setRenderTarget(pt),x.setClearColor(q,K),Lt!==void 0&&(F.viewport=Lt),x.toneMapping=vt}function _r(T,N,k){const F=N.isScene===!0?N.overrideMaterial:null;for(let B=0,Q=T.length;B<Q;B++){const lt=T[B],pt=lt.object,vt=lt.geometry,Lt=F===null?lt.material:F,Nt=lt.group;pt.layers.test(k.layers)&&Gl(pt,N,k,vt,Lt,Nt)}}function Gl(T,N,k,F,B,Q){T.onBeforeRender(x,N,k,F,B,Q),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(x,N,k,F,T,Q),B.transparent===!0&&B.side===Ue&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,x.renderBufferDirect(k,N,F,B,T,Q),B.side=li,B.needsUpdate=!0,x.renderBufferDirect(k,N,F,B,T,Q),B.side=Ue):x.renderBufferDirect(k,N,F,B,T,Q),T.onAfterRender(x,N,k,F,B,Q)}function xr(T,N,k){N.isScene!==!0&&(N=be);const F=Tt.get(T),B=p.state.lights,Q=p.state.shadowsArray,lt=B.state.version,pt=Mt.getParameters(T,B.state,Q,N,k),vt=Mt.getProgramCacheKey(pt);let Lt=F.programs;F.environment=T.isMeshStandardMaterial?N.environment:null,F.fog=N.fog,F.envMap=(T.isMeshStandardMaterial?U:M).get(T.envMap||F.environment),F.envMapRotation=F.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Bt),Lt=new Map,F.programs=Lt);let Nt=Lt.get(vt);if(Nt!==void 0){if(F.currentProgram===Nt&&F.lightsStateVersion===lt)return Wl(T,pt),Nt}else pt.uniforms=Mt.getUniforms(T),T.onBeforeCompile(pt,x),Nt=Mt.acquireProgram(pt,vt),Lt.set(vt,Nt),F.uniforms=pt.uniforms;const wt=F.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=tt.uniform),Wl(T,pt),F.needsLights=Pu(T),F.lightsStateVersion=lt,F.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.directionalShadowMap.value=B.state.directionalShadowMap,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotShadowMap.value=B.state.spotShadowMap,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMap.value=B.state.pointShadowMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),F.currentProgram=Nt,F.uniformsList=null,Nt}function Vl(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=sa.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Wl(T,N){const k=Tt.get(T);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Cu(T,N,k,F,B){N.isScene!==!0&&(N=be),b.resetTextureUnits();const Q=N.fog,lt=F.isMeshStandardMaterial?N.environment:null,pt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Je,vt=(F.isMeshStandardMaterial?U:M).get(F.envMap||lt),Lt=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Nt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),wt=!!k.morphAttributes.position,te=!!k.morphAttributes.normal,ae=!!k.morphAttributes.color;let Ae=bi;F.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ae=x.toneMapping);const Te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=Te!==void 0?Te.length:0,At=Tt.get(F),ke=p.state.lights;if(it===!0&&(gt===!0||T!==S)){const Xe=T===S&&F.id===E;tt.setState(F,T,Xe)}let oe=!1;F.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ke.state.version||At.outputColorSpace!==pt||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==vt||F.fog===!0&&At.fog!==Q||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==tt.numPlanes||At.numIntersection!==tt.numIntersection)||At.vertexAlphas!==Lt||At.vertexTangents!==Nt||At.morphTargets!==wt||At.morphNormals!==te||At.morphColors!==ae||At.toneMapping!==Ae||At.morphTargetsCount!==ne)&&(oe=!0):(oe=!0,At.__version=F.version);let Sn=At.currentProgram;oe===!0&&(Sn=xr(F,N,B));let Ji=!1,nn=!1,Gs=!1;const ye=Sn.getUniforms(),hn=At.uniforms;if(bt.useProgram(Sn.program)&&(Ji=!0,nn=!0,Gs=!0),F.id!==E&&(E=F.id,nn=!0),Ji||S!==T){bt.buffers.depth.getReversed()?(at.copy(T.projectionMatrix),Gd(at),Vd(at),ye.setValue(L,"projectionMatrix",at)):ye.setValue(L,"projectionMatrix",T.projectionMatrix),ye.setValue(L,"viewMatrix",T.matrixWorldInverse);const Qe=ye.map.cameraPosition;Qe!==void 0&&Qe.setValue(L,se.setFromMatrixPosition(T.matrixWorld)),Kt.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ye.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,nn=!0,Gs=!0)}if(B.isSkinnedMesh){ye.setOptional(L,B,"bindMatrix"),ye.setOptional(L,B,"bindMatrixInverse");const Xe=B.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ye.setValue(L,"boneTexture",Xe.boneTexture,b))}B.isBatchedMesh&&(ye.setOptional(L,B,"batchingTexture"),ye.setValue(L,"batchingTexture",B._matricesTexture,b),ye.setOptional(L,B,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",B._indirectTexture,b),ye.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",B._colorsTexture,b));const un=k.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Pt.update(B,k,Sn),(nn||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,ye.setValue(L,"receiveShadow",B.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(hn.envMap.value=vt,hn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),nn&&(ye.setValue(L,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&Iu(hn,Gs),Q&&F.fog===!0&&ct.refreshFogUniforms(hn,Q),ct.refreshMaterialUniforms(hn,F,G,Z,p.state.transmissionRenderTarget[T.id]),sa.upload(L,Vl(At),hn,b)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(sa.upload(L,Vl(At),hn,b),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ye.setValue(L,"center",B.center),ye.setValue(L,"modelViewMatrix",B.modelViewMatrix),ye.setValue(L,"normalMatrix",B.normalMatrix),ye.setValue(L,"modelMatrix",B.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Xe=F.uniformsGroups;for(let Qe=0,ba=Xe.length;Qe<ba;Qe++){const Ri=Xe[Qe];D.update(Ri,Sn),D.bind(Ri,Sn)}}return Sn}function Iu(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Pu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,N,k){Tt.get(T.texture).__webglTexture=N,Tt.get(T.depthTexture).__webglTexture=k;const F=Tt.get(T);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=k===void 0,F.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const k=Tt.get(T);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const Lu=L.createFramebuffer();this.setRenderTarget=function(T,N=0,k=0){I=T,A=N,C=k;let F=!0,B=null,Q=!1,lt=!1;if(T){const vt=Tt.get(T);if(vt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(L.FRAMEBUFFER,null),F=!1;else if(vt.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(vt.__hasExternalTextures)b.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const wt=T.depthTexture;if(vt.__boundDepthTexture!==wt){if(wt!==null&&Tt.has(wt)&&(T.width!==wt.image.width||T.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(lt=!0);const Nt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?B=Nt[N][k]:B=Nt[N],Q=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?B=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[k]:B=Nt,P.copy(T.viewport),H.copy(T.scissor),O=T.scissorTest}else P.copy(yt).multiplyScalar(G).floor(),H.copy(Et).multiplyScalar(G).floor(),O=zt;if(k!==0&&(B=Lu),bt.bindFramebuffer(L.FRAMEBUFFER,B)&&F&&bt.drawBuffers(T,B),bt.viewport(P),bt.scissor(H),bt.setScissorTest(O),Q){const vt=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,k)}else if(lt){const vt=Tt.get(T.texture),Lt=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.__webglTexture,k,Lt)}else if(T!==null&&k!==0){const vt=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,k)}E=-1},this.readRenderTargetPixels=function(T,N,k,F,B,Q,lt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){bt.bindFramebuffer(L.FRAMEBUFFER,pt);try{const vt=T.texture,Lt=vt.format,Nt=vt.type;if(!Kt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-F&&k>=0&&k<=T.height-B&&L.readPixels(N,k,F,B,Ft.convert(Lt),Ft.convert(Nt),Q)}finally{const vt=I!==null?Tt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(L.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(T,N,k,F,B,Q,lt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){const vt=T.texture,Lt=vt.format,Nt=vt.type;if(!Kt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-F&&k>=0&&k<=T.height-B){bt.bindFramebuffer(L.FRAMEBUFFER,pt);const wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),L.readPixels(N,k,F,B,Ft.convert(Lt),Ft.convert(Nt),0);const te=I!==null?Tt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(L.FRAMEBUFFER,te);const ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zd(L,ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(wt),L.deleteSync(ae),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,k=0){T.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const F=Math.pow(2,-k),B=Math.floor(T.image.width*F),Q=Math.floor(T.image.height*F),lt=N!==null?N.x:0,pt=N!==null?N.y:0;b.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,lt,pt,B,Q),bt.unbindTexture()};const Du=L.createFramebuffer(),Nu=L.createFramebuffer();this.copyTextureToTexture=function(T,N,k=null,F=null,B=0,Q=null){T.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1],N=arguments[2],Q=arguments[3]||0,k=null),Q===null&&(B!==0?(Oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=B,B=0):Q=0);let lt,pt,vt,Lt,Nt,wt,te,ae,Ae;const Te=T.isCompressedTexture?T.mipmaps[Q]:T.image;if(k!==null)lt=k.max.x-k.min.x,pt=k.max.y-k.min.y,vt=k.isBox3?k.max.z-k.min.z:1,Lt=k.min.x,Nt=k.min.y,wt=k.isBox3?k.min.z:0;else{const un=Math.pow(2,-B);lt=Math.floor(Te.width*un),pt=Math.floor(Te.height*un),T.isDataArrayTexture?vt=Te.depth:T.isData3DTexture?vt=Math.floor(Te.depth*un):vt=1,Lt=0,Nt=0,wt=0}F!==null?(te=F.x,ae=F.y,Ae=F.z):(te=0,ae=0,Ae=0);const ne=Ft.convert(N.format),At=Ft.convert(N.type);let ke;N.isData3DTexture?(b.setTexture3D(N,0),ke=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(b.setTexture2DArray(N,0),ke=L.TEXTURE_2D_ARRAY):(b.setTexture2D(N,0),ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const oe=L.getParameter(L.UNPACK_ROW_LENGTH),Sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ji=L.getParameter(L.UNPACK_SKIP_PIXELS),nn=L.getParameter(L.UNPACK_SKIP_ROWS),Gs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wt);const ye=T.isDataArrayTexture||T.isData3DTexture,hn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const un=Tt.get(T),Xe=Tt.get(N),Qe=Tt.get(un.__renderTarget),ba=Tt.get(Xe.__renderTarget);bt.bindFramebuffer(L.READ_FRAMEBUFFER,Qe.__webglFramebuffer),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let Ri=0;Ri<vt;Ri++)ye&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,B,wt+Ri),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(N).__webglTexture,Q,Ae+Ri)),L.blitFramebuffer(Lt,Nt,lt,pt,te,ae,lt,pt,L.DEPTH_BUFFER_BIT,L.NEAREST);bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||Tt.has(T)){const un=Tt.get(T),Xe=Tt.get(N);bt.bindFramebuffer(L.READ_FRAMEBUFFER,Du),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Nu);for(let Qe=0;Qe<vt;Qe++)ye?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,B,wt+Qe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,B),hn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,Q,Ae+Qe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,Q),B!==0?L.blitFramebuffer(Lt,Nt,lt,pt,te,ae,lt,pt,L.COLOR_BUFFER_BIT,L.NEAREST):hn?L.copyTexSubImage3D(ke,Q,te,ae,Ae+Qe,Lt,Nt,lt,pt):L.copyTexSubImage2D(ke,Q,te,ae,Lt,Nt,lt,pt);bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ke,Q,te,ae,Ae,lt,pt,vt,ne,At,Te.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,Q,te,ae,Ae,lt,pt,vt,ne,Te.data):L.texSubImage3D(ke,Q,te,ae,Ae,lt,pt,vt,ne,At,Te):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Q,te,ae,lt,pt,ne,At,Te.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Q,te,ae,Te.width,Te.height,ne,Te.data):L.texSubImage2D(L.TEXTURE_2D,Q,te,ae,lt,pt,ne,At,Te);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ji),L.pixelStorei(L.UNPACK_SKIP_ROWS,nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gs),Q===0&&N.generateMipmaps&&L.generateMipmap(ke),bt.unbindTexture()},this.copyTextureToTexture3D=function(T,N,k=null,F=null,B=0){return T.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,F=arguments[1]||null,T=arguments[2],N=arguments[3],B=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,k,F,B)},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,bt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const G_=`uniform float uTime;
uniform float uHeight;
uniform float uRadius;
uniform float uSpeed;

attribute float aPhase;
attribute float aSpeedScale;

varying float vAlpha;

void main() {
  vec3 pos = position;

  // Continuous downward loop with slight diagonal wind slant
  float fall = mod(uTime * uSpeed * aSpeedScale + aPhase * uHeight, uHeight);
  pos.y = uHeight - fall;
  pos.x += (uHeight - pos.y) * 0.08;
  pos.z += (uHeight - pos.y) * 0.04;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float dist = length(mvPosition.xyz);
  float distFade = smoothstep(42.0, 10.0, dist);
  float groundFade = smoothstep(0.0, 1.8, pos.y) * smoothstep(uHeight, uHeight - 3.0, pos.y);
  vAlpha = distFade * groundFade * 0.38;

  // Elongated rain streak point size scaled by perspective
  gl_PointSize = clamp(240.0 / max(dist, 1.0), 3.0, 18.0);
}
`,V_=`varying float vAlpha;

void main() {
  // Shape point sprite into a delicate slanted sumi-e ink-rain stroke
  vec2 uv = gl_PointCoord - 0.5;

  float angle = -0.12;
  float c = cos(angle);
  float s = sin(angle);
  vec2 r = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);

  float widthMask = smoothstep(0.068, 0.0, abs(r.x));
  float lengthMask = smoothstep(0.5, 0.05, abs(r.y));
  float streak = widthMask * lengthMask;

  if (streak < 0.02) discard;

  // Dark sumi-e ink-wash raindrop readable against bright rice-paper sky
  vec3 inkRainColor = vec3(0.12, 0.14, 0.18);
  gl_FragColor = vec4(inkRainColor, streak * vAlpha * 0.72);
}
`,W_=`uniform float uTime;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Gentle flowing river surface wave
  float wave = sin(pos.x * 0.45 + uTime * 2.1) * 0.05 + cos(pos.z * 0.6 - uTime * 1.6) * 0.04;
  pos.y += wave;

  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;

  vec4 mvPos = viewMatrix * worldPos;
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,X_=`uniform float uTime;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  // Flowing sumi-e ink-wash water streaks along X axis
  float flow1 = sin(vWorldPos.x * 0.55 - uTime * 2.4 + sin(vWorldPos.z * 0.7) * 1.4);
  float flow2 = cos(vWorldPos.x * 1.15 - uTime * 3.2 - vWorldPos.z * 0.9);
  float ripple = smoothstep(0.55, 0.96, (flow1 * 0.5 + flow2 * 0.5) * 0.5 + 0.5);

  // Sumi-e slate-teal ink water with pale rice-paper foam streaks
  vec3 deepInkWater = vec3(0.22, 0.30, 0.36);
  vec3 paleInkWash = vec3(0.46, 0.54, 0.58);
  vec3 foamWhite = vec3(0.92, 0.90, 0.85);

  vec3 col = mix(deepInkWater, paleInkWash, flow1 * 0.5 + 0.5);
  col = mix(col, foamWhite, ripple * 0.65);

  // Match FogExp2 so distant river melts into rice-paper mist
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 0.9);
}
`,q_=`uniform float uThickness;

varying float vFogDepth;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = length(mvPos.xyz);

  // Subtle brush-stroke organic variation + distance-scaled thickness
  float brushVar = 0.88 + 0.12 * sin(position.y * 16.0 + position.x * 11.0);
  float distScale = clamp(dist * 0.085, 0.72, 2.25);

  vec3 extruded = position + normalize(normal) * (uThickness * distScale * brushVar);
  vec4 finalMvPos = modelViewMatrix * vec4(extruded, 1.0);

  vFogDepth = -finalMvPos.z;
  gl_Position = projectionMatrix * finalMvPos;
}
`,Y_=`uniform vec3 uColor;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying float vFogDepth;

void main() {
  // Match Three.js FogExp2 so ink outlines melt naturally into distant mist
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  vec3 finalColor = mix(uColor, uFogColor, clamp(fogFactor, 0.0, 1.0));
  gl_FragColor = vec4(finalColor, 1.0);
}
`,_u=new Set;function K_({thickness:r=.018,color:t=329483,fogColor:e=1450030,fogDensity:n=.0145}={}){const i=new xn({vertexShader:q_,fragmentShader:Y_,uniforms:{uThickness:{value:r},uColor:{value:new ft(t)},uFogColor:{value:new ft(e)},uFogDensity:{value:n}},side:je,depthWrite:!0});return _u.add(i),i}function rh(r){if(!(!r||!r.fog))for(const t of _u)t.uniforms.uFogColor.value.copy(r.fog.color),t.uniforms.uFogDensity.value=r.fog.density}function ni(r,{thickness:t=.018,color:e=329483,skipPredicate:n=null}={}){const i=K_({thickness:t,color:e}),s=[];r.traverse(o=>{!o.isMesh||o.userData.isInkOutline||o.userData.skipInkOutline||o.material&&o.material.transparent||n&&n(o)||s.push(o)});const a=[];for(const o of s){const l=new z(o.geometry,i);l.userData.isInkOutline=!0,l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=o.frustumCulled,o.add(l),a.push(l)}return a}function j_(r,t){r.traverse(e=>{e.userData&&e.userData.isInkOutline&&(e.visible=t)})}const ah="inkblade_inventory_v1",il=5,$_=[null,{stones:1,ink:120},{stones:2,ink:220},{stones:3,ink:340},{stones:4,ink:480},{stones:5,ink:650}],gn={twinBlades:{id:"twinBlades",name:"TWIN INK BLADES",shortName:"TWIN BLADES",starter:!0,comboSteps:4,baseAtk:15,basePosture:20,dualTrail:!0,trailColor:14231086,desc:"Fast 4-hit agile dual slashes with +20% Ghoststep posture bonus.",source:"Starter Weapon"},odachi:{id:"odachi",name:"HEAVY ODACHI",shortName:"ODACHI",starter:!0,comboSteps:3,baseAtk:28,basePosture:42,dualTrail:!1,trailColor:14394171,desc:"Wide 3-hit sweeping arcs with crushing Sha-Chi posture break.",source:"Starter Weapon"},lotusSpear:{id:"lotusSpear",name:"CRIMSON LOTUS SPEAR",shortName:"LOTUS SPEAR",starter:!1,comboSteps:3,baseAtk:23,basePosture:32,dualTrail:!1,trailColor:15086907,desc:"Long-reach piercing thrusts & wide sweeps with extended range.",source:"Chest · Autumn Bamboo Gorge"},ironStaff:{id:"ironStaff",name:"MOUNTAIN IRON STAFF",shortName:"IRON STAFF",starter:!1,comboSteps:3,baseAtk:26,basePosture:48,dualTrail:!1,trailColor:12757080,desc:"Heavy blunt bo-staff whose finisher & heavy slam unleash radial ink shockwaves.",source:"Chest · Shan Shui Summit Ledge"},shadowSickles:{id:"shadowSickles",name:"SHADOW TWIN SICKLES",shortName:"SHADOW SICKLES",starter:!1,comboSteps:4,baseAtk:17,basePosture:24,dualTrail:!0,trailColor:4946175,desc:"Ultra-fast flanking dual-sickle flurry with +25% Perfect Dodge & Switch-Strike recovery.",source:"Chest · Shadow River Arch"}},Z_=Object.keys(gn),J_=[{id:"chest_shrine_grove",name:"Wayfarer Shrine Cache",x:10.5,z:26.5,reward:{stones:2,ink:180}},{id:"chest_bridge_arch",name:"Ink-Span Riverbank Chest",x:7.2,z:-2.2,reward:{stones:2,ink:220}},{id:"chest_bamboo_spear",name:"Autumn Bamboo Gorge Reliquary",x:56.5,z:20.5,reward:{weaponId:"lotusSpear",stones:1,ink:150}},{id:"chest_summit_staff",name:"Shan Shui Summit Ledge Chest",x:-57.5,z:-16.5,reward:{weaponId:"ironStaff",stones:1,ink:150}},{id:"chest_gorge_sickles",name:"Shadow River Arch Coffer",x:-48.5,z:34,reward:{weaponId:"shadowSickles",stones:1,ink:150}},{id:"chest_ruins_back",name:"Misty Paifang Sanctuary Chest",x:8,z:-62.5,reward:{stones:3,ink:320}},{id:"chest_east_bridge",name:"Autumn Crossing Overlook Chest",x:41.5,z:-26.5,reward:{stones:3,ink:280}}];class Q_{constructor(){this.state=this._load()}_defaultState(){return{unlockedWeapons:["twinBlades","odachi"],primarySlot:"twinBlades",secondarySlot:"odachi",activeSlotIndex:0,upgradeLevels:{twinBlades:0,odachi:0,lotusSpear:0,ironStaff:0,shadowSickles:0},forgingStones:1,spiritInk:100,openedChests:[]}}_load(){const t=this._defaultState();try{const e=localStorage.getItem(ah);if(!e)return t;const n=JSON.parse(e);return{unlockedWeapons:Array.isArray(n.unlockedWeapons)?n.unlockedWeapons:t.unlockedWeapons,primarySlot:gn[n.primarySlot]?n.primarySlot:t.primarySlot,secondarySlot:gn[n.secondarySlot]?n.secondarySlot:t.secondarySlot,activeSlotIndex:n.activeSlotIndex===1?1:0,upgradeLevels:{...t.upgradeLevels,...n.upgradeLevels||{}},forgingStones:typeof n.forgingStones=="number"?n.forgingStones:t.forgingStones,spiritInk:typeof n.spiritInk=="number"?n.spiritInk:t.spiritInk,openedChests:Array.isArray(n.openedChests)?n.openedChests:[]}}catch{return t}}exportState(){return{...this.state,unlockedWeapons:[...this.state.unlockedWeapons],upgradeLevels:{...this.state.upgradeLevels},openedChests:[...this.state.openedChests]}}loadState(t){const e=this._defaultState();!t||typeof t!="object"?this.state=e:this.state={unlockedWeapons:Array.isArray(t.unlockedWeapons)?[...t.unlockedWeapons]:e.unlockedWeapons,primarySlot:gn[t.primarySlot]?t.primarySlot:e.primarySlot,secondarySlot:gn[t.secondarySlot]?t.secondarySlot:e.secondarySlot,activeSlotIndex:t.activeSlotIndex===1?1:0,upgradeLevels:{...e.upgradeLevels,...t.upgradeLevels||{}},forgingStones:typeof t.forgingStones=="number"?t.forgingStones:e.forgingStones,spiritInk:typeof t.spiritInk=="number"?t.spiritInk:e.spiritInk,openedChests:Array.isArray(t.openedChests)?[...t.openedChests]:[]},this.save()}save(){try{localStorage.setItem(ah,JSON.stringify(this.state))}catch{}}getActiveWeaponId(){return this.state.activeSlotIndex===0?this.state.primarySlot:this.state.secondarySlot}toggleActiveSlot(){return this.state.activeSlotIndex=this.state.activeSlotIndex===0?1:0,this.save(),this.getActiveWeaponId()}isUnlocked(t){return this.state.unlockedWeapons.includes(t)}getUpgradeLevel(t){return this.state.upgradeLevels[t]||0}getDamageMultiplier(t){return 1+this.getUpgradeLevel(t)*.12}getPostureMultiplier(t){return 1+this.getUpgradeLevel(t)*.1}getNextUpgradeCost(t){const e=this.getUpgradeLevel(t);return e>=il?null:$_[e+1]}canUpgrade(t){if(!this.isUnlocked(t))return!1;const e=this.getNextUpgradeCost(t);return e?this.state.forgingStones>=e.stones&&this.state.spiritInk>=e.ink:!1}upgradeWeapon(t){if(!this.canUpgrade(t))return!1;const e=this.getNextUpgradeCost(t);return this.state.forgingStones-=e.stones,this.state.spiritInk-=e.ink,this.state.upgradeLevels[t]=this.getUpgradeLevel(t)+1,this.save(),!0}equipSlot(t,e){return this.isUnlocked(e)?(t===0?(this.state.secondarySlot===e&&(this.state.secondarySlot=this.state.primarySlot),this.state.primarySlot=e):(this.state.primarySlot===e&&(this.state.primarySlot=this.state.secondarySlot),this.state.secondarySlot=e),this.save(),!0):!1}isChestOpened(t){return this.state.openedChests.includes(t)}openChest(t){if(this.isChestOpened(t.id))return null;this.state.openedChests.push(t.id);const e=t.reward||{};let n=null;return e.weaponId&&!this.isUnlocked(e.weaponId)&&(this.state.unlockedWeapons.push(e.weaponId),n=gn[e.weaponId].name),e.stones&&(this.state.forgingStones+=e.stones),e.ink&&(this.state.spiritInk+=e.ink),this.save(),{weaponName:n,stones:e.stones||0,ink:e.ink||0}}awardBossKill(t){const e=t==="zenko"||t==="kurogane"?3:2,n=350;return this.state.forgingStones+=e,this.state.spiritInk+=n,this.save(),{stones:e,ink:n}}}const ra=260,qr=108,aa=7.2,Bs={x:4.8,z:19.5};function $i(r){return-12+Math.sin(r*.045)*9}const Xt={shrine:{x:0,z:22},bossArena:{x:0,z:-48,radius:14.5},mountainSummit:{x:-52,z:-12},bambooGrove:{x:50,z:14},shadowGorge:{x:-42,z:28,radius:14}},Us=[{name:"Ink-Span Bridge",x:0,zCenter:$i(0),halfWidth:3.1,halfLength:9.8,archHeight:2.15},{name:"Autumn Crossing Bridge",x:46,zCenter:$i(46),halfWidth:2.8,halfLength:9.8,archHeight:1.95}];function On(r,t,e){const n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}function tx(r,t){for(let e=0;e<Us.length;e++){const n=Us[e];if(Math.abs(r-n.x)<=n.halfWidth&&Math.abs(t-n.zCenter)<=n.halfLength){const i=(t-(n.zCenter-n.halfLength))/(n.halfLength*2);return Math.sin(Math.max(0,Math.min(1,i))*Math.PI)*n.archHeight+.08}}return null}function fn(r,t){const e=Math.hypot(r-Xt.shrine.x,t-Xt.shrine.z),n=Math.hypot(r-Xt.bossArena.x,t-Xt.bossArena.z),i=Math.hypot(r-Xt.bambooGrove.x,t-Xt.bambooGrove.z),s=Math.hypot(r-Xt.shadowGorge.x,t-Xt.shadowGorge.z),a=On(9.5,19,e)*On(14.5,24,n)*On(13.5,22,i)*On(13,21,s);let o=(Math.sin(r*.055)*Math.cos(t*.055)*1.15+Math.sin((r+t)*.032)*.85)*a;const l=Math.hypot(r- -52,t- -12),c=(1-On(10,32,l))*6.8,h=Math.hypot(r- -34,t-6),u=(1-On(6,22,h))*2.8;o+=Math.max(c,u);const d=Math.max(Math.abs(r),Math.abs(t));d>92&&(o+=On(92,128,d)*14);const f=$i(r),m=Math.abs(t-f);if(m<aa+4.5){const _=1-On(aa-1.5,aa+4.5,m);o=et.lerp(o,-2.25,_)}return o}function vn(r,t){const e=tx(r,t);return e!==null?e:fn(r,t)}function sl(r,t=.55){r.x=et.clamp(r.x,-qr+t,qr-t),r.z=et.clamp(r.z,-qr+t,qr-t);for(let s=0;s<Us.length;s++){const a=Us[s];if(Math.abs(ex(r.z,a.zCenter,a.halfLength-.25))===0&&Math.abs(r.x-a.x)<=a.halfWidth+1.4){const o=a.halfWidth-t-.12;r.x=et.clamp(r.x,a.x-o,a.x+o),r.y=vn(r.x,r.z);return}}const e=$i(r.x),n=r.z-e,i=aa-.35+t;Math.abs(n)<i&&(r.z=e+(n>=0?i:-i)),r.y=vn(r.x,r.z)}function ex(r,t,e){return Math.abs(r-t)<=e?0:1}function nx(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),n=1024/2,i=1024/2,s=e.createRadialGradient(n,i,40,n,i,1024*.5);s.addColorStop(0,"#ebe6dc"),s.addColorStop(.7,"#dfd9cc"),s.addColorStop(1,"#cfc8b9"),e.fillStyle=s,e.fillRect(0,0,1024,1024);for(let o=0;o<3;o++)e.strokeStyle=o===0?"rgba(14, 16, 22, 0.86)":"rgba(18, 20, 26, 0.32)",e.lineWidth=o===0?12:4+o*3,e.beginPath(),e.arc(n+(o-1)*2,i+(o-1)*1.5,462-o*4,.08,Math.PI*1.94),e.stroke();e.strokeStyle="rgba(206, 42, 48, 0.52)",e.lineWidth=2.6,e.beginPath(),e.arc(n,i,444,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(16, 18, 24, 0.52)",e.lineWidth=4,e.beginPath(),e.arc(n,i,128,0,Math.PI*2),e.stroke();const a=new wl(t);return a.colorSpace=we,a.anisotropy=8,a}function ix(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");for(let i=0;i<6;i++){const s=256*(.3+i*29%40/100),a=256*(.3+i*47%40/100),o=256*(.28+i%3*.08),l=e.createRadialGradient(s,a,4,s,a,o);l.addColorStop(0,"rgba(248, 245, 238, 0.34)"),l.addColorStop(.6,"rgba(235, 230, 220, 0.14)"),l.addColorStop(1,"rgba(235, 230, 220, 0)"),e.fillStyle=l,e.beginPath(),e.arc(s,a,o,0,Math.PI*2),e.fill()}const n=new wl(t);return n.colorSpace=we,n}class sx{constructor(t){this.scene=t,this.group=new St,this.lanternCores=[],this.bambooStalks=[],this.mistPlanes=[],this.chests=[],this.leafMesh=null,this.leafData=[],this.totalLeafCount=110,this._leafDummy=new ee,this.rainMaterial=null,this.rainGeometry=null,this.rainPoints=null,this.totalRainCount=2200,this.waterMaterial=null,this.targetPhase2=0,this.phase2Blend=0,this._fogColorP1=new ft(15131094),this._fogColorP2=new ft(14267820),this._sunColorP1=new ft(13908018),this._sunColorP2=new ft(10884636),this._keyColorP1=new ft(16775920),this._keyColorP2=new ft(16765636),this._hemiSkyP1=new ft(16776437),this._hemiSkyP2=new ft(15910330),this._setupAtmosphere(),this._buildTerrainMesh(),this._buildRiverWater(),this._buildArchedBridges(),this._buildWayfarerShrine(),this._buildBlacksmithNPC(),this._buildTreasureChests(),this._buildBossCourtyard(),this._buildMountainSummit(),this._buildBambooGroves(),this._buildShadowGorge(),this._buildPerimeterPeaks(),this._buildGroundMist(),this._buildMapleLeaves(),this._buildRain(),rh(this.scene),this.scene.add(this.group)}setPhase(t){this.targetPhase2=t>=2?1:0}setQuality(t){const e=t==="performance";this.rainGeometry&&this.rainGeometry.setDrawRange(0,e?900:this.totalRainCount),this.leafMesh&&(this.leafMesh.count=e?44:this.totalLeafCount),this.keyLight.castShadow=!e}reset(){this.targetPhase2=0,this.phase2Blend=0,this._applyPhaseAtmosphere(0)}_setupAtmosphere(){this.scene.background=this._fogColorP1.clone(),this.scene.fog=new Ml(15131094,.0082),this.hemiLight=new Ff(16776437,13090736,1.4),this.group.add(this.hemiLight),this.keyLight=new uu(16775920,1.45),this.keyLight.position.set(-22,42,-26),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.near=2,this.keyLight.shadow.camera.far=140;const t=32;this.keyLight.shadow.camera.left=-t,this.keyLight.shadow.camera.right=t,this.keyLight.shadow.camera.top=t,this.keyLight.shadow.camera.bottom=-t,this.keyLight.shadow.bias=-4e-4,this.keyLight.shadow.normalBias=.03,this.group.add(this.keyLight),this.group.add(this.keyLight.target);const e=new ma(14,40);this.sunMat=new ge({color:13908018,transparent:!0,opacity:.72,fog:!1});const n=new z(e,this.sunMat);n.position.set(-24,38,-145),n.lookAt(0,4,0),this.group.add(n)}_buildTerrainMesh(){const e=new Hn(ra,ra,128,128);e.rotateX(-Math.PI/2);const n=e.attributes.position,i=new Float32Array(n.count*3),s=new ft(14933456),a=new ft(12761769),o=new ft(10328204),l=new ft(12104614),c=new ft;for(let d=0;d<n.count;d++){const f=n.getX(d),m=n.getZ(d),_=fn(f,m);n.setY(d,_),c.copy(s);const g=Math.abs(f)<2.8&&m>-48&&m<26,p=Math.abs(m-18)<2.6&&f>-34&&f<52;(g||p)&&c.lerp(a,.72),_<-.25?c.lerp(o,On(-.25,-1.8,_)):_>2.2&&c.lerp(l,On(2.2,7.5,_)*.75),i[d*3]=c.r,i[d*3+1]=c.g,i[d*3+2]=c.b}e.setAttribute("color",new Ee(i,3)),e.computeVertexNormals();const h=new fe({vertexColors:!0,roughness:.92,metalness:.03}),u=new z(e,h);u.receiveShadow=!0,this.group.add(u)}_buildRiverWater(){const t=new Hn(ra,36,96,16);t.rotateX(-Math.PI/2);const e=t.attributes.position;for(let i=0;i<e.count;i++){const s=e.getX(i),a=e.getZ(i);e.setZ(i,a+$i(s))}t.computeVertexNormals(),this.waterMaterial=new xn({vertexShader:W_,fragmentShader:X_,uniforms:{uTime:{value:0},uFogColor:{value:this._fogColorP1.clone()},uFogDensity:{value:.0082}},transparent:!0,depthWrite:!1});const n=new z(t,this.waterMaterial);n.position.y=-.52,this.group.add(n)}_buildArchedBridges(){const t=new fe({color:2760989,roughness:.88,metalness:.05}),e=new fe({color:12067882,roughness:.65,metalness:.1});Us.forEach(n=>{const i=new St,s=18,a=n.halfLength*2,o=a/s;for(let l=0;l<s;l++){const c=(l+.5)/s,h=n.zCenter-n.halfLength+c*a,u=Math.sin(c*Math.PI)*n.archHeight,d=Math.min(1,(l+1)/s),f=Math.max(0,l/s),m=(Math.sin(d*Math.PI)-Math.sin(f*Math.PI))*n.archHeight/o,_=new z(new Ut(n.halfWidth*2,.22,o+.08),t);_.position.set(n.x,u-.04,h),_.rotation.x=-Math.atan(m),_.castShadow=!0,_.receiveShadow=!0,i.add(_),(l%3===0||l===s-1)&&[-1,1].forEach(g=>{const p=new z(new Ut(.16,1.15,.16),e);p.position.set(n.x+g*(n.halfWidth-.12),u+.55,h),p.castShadow=!0,i.add(p);const v=new z(new mn(.12,8,8),t);v.position.set(n.x+g*(n.halfWidth-.12),u+1.16,h),i.add(v)})}[-1,1].forEach(l=>{for(let c=0;c<s;c++){const h=c/s,u=(c+1)/s,d=n.zCenter-n.halfLength+h*a,f=n.zCenter-n.halfLength+u*a,m=Math.sin(h*Math.PI)*n.archHeight+.92,_=Math.sin(u*Math.PI)*n.archHeight+.92,g=new z(new Ut(.12,.1,Math.hypot(f-d,_-m)+.04),e);g.position.set(n.x+l*(n.halfWidth-.12),(m+_)*.5,(d+f)*.5),g.rotation.x=-Math.atan2(_-m,f-d),i.add(g)}}),ni(i,{thickness:.022}),this.group.add(i)})}_addCrimsonLantern(t,e){const n=fn(t,e),i=new fe({color:1316638,roughness:.88,metalness:.06}),s=new St;s.position.set(t,n,e);const a=new z(new de(.32,.42,.3,6),i);a.position.y=.15,a.castShadow=!0,s.add(a);const o=new z(new de(.11,.15,1.5,6),i);o.position.y=1.05,o.castShadow=!0,s.add(o);const l=new ge({color:15088178}),c=new z(new de(.24,.22,.52,8),l);c.position.y=2.08,c.userData.skipInkOutline=!0,s.add(c),this.lanternCores.push({material:l,phase:(t+e)*.27});const h=new z(new Be(.62,.36,6),i);h.position.y=2.52,h.castShadow=!0,s.add(h),ni(s,{thickness:.02}),this.group.add(s)}_addMapleTree(t,e,n=1){const i=fn(t,e),s=new St;s.position.set(t,i,e),s.scale.setScalar(n);const a=new fe({color:1578780,roughness:.92}),o=new fe({color:13183538,roughness:.85}),l=new z(new de(.16,.28,3.2,7),a);l.position.y=1.6,l.rotation.z=.08,l.castShadow=!0,s.add(l),[[.15,3.6,0,1.55],[-.85,3.1,.4,1.15],[.95,3.2,-.35,1.2]].forEach(([h,u,d,f])=>{const m=new z(new Rl(f,1),o);m.position.set(h,u,d),m.scale.set(1.25,.68,1.15),m.castShadow=!0,s.add(m)}),ni(s,{thickness:.025}),this.group.add(s)}_buildWayfarerShrine(){const{x:t,z:e}=Xt.shrine,n=new fe({color:1448224,roughness:.88}),i=new fe({color:12724270,roughness:.72}),s=new St;s.position.set(t-6.5,0,e+3.5),s.rotation.y=.45;const a=new z(new Ut(3.4,.45,2.6),n);a.position.y=.22,s.add(a),[[-1.3,-.9],[1.3,-.9],[-1.3,.9],[1.3,.9]].forEach(([l,c])=>{const h=new z(new de(.12,.14,2.6,8),i);h.position.set(l,1.7,c),h.castShadow=!0,s.add(h)});const o=new z(new Be(2.8,1.35,4),n);o.rotation.y=Math.PI/4,o.position.y=3.55,o.castShadow=!0,s.add(o),ni(s,{thickness:.022}),this.group.add(s),this._addCrimsonLantern(t-4.2,e-6),this._addCrimsonLantern(t+4.2,e-6),this._addCrimsonLantern(t+6.5,e+4),this._addMapleTree(t+8.5,e+6.5,1.15),this._addMapleTree(t-9.5,e-1.5,.95)}_buildBlacksmithNPC(){const t=Bs.x,e=Bs.z,n=fn(t,e),i=new fe({color:790036,roughness:.9}),s=new fe({color:14394171,roughness:.45,metalness:.4,emissive:4862472,emissiveIntensity:.3}),a=new St;a.position.set(t,n,e),a.rotation.y=-.65;const o=new z(new de(.11,.085,.62,8),i);o.position.y=1.18,o.castShadow=!0;const l=new z(new Ut(.26,.56,.14),s);l.position.set(0,.98,.06);const c=new z(new mn(.16,12,10),i);c.position.y=1.66;const h=new z(new Be(.46,.18,14),i);h.position.y=1.82;const u=new z(new de(.055,.045,.85,8),i);u.position.set(-.11,.42,0);const d=new z(new de(.055,.045,.85,8),i);d.position.set(.11,.42,0);const f=new z(new Ut(.76,.52,.42),i);f.position.set(.72,.26,.45),f.castShadow=!0;const m=new z(new mn(.16,10,8),new ge({color:16743214}));m.position.set(-.68,.58,.35),m.userData.skipInkOutline=!0;const _=new z(new de(.28,.2,.52,8),i);_.position.set(-.68,.26,.35),a.add(o,l,c,h,u,d,f,_,m),ni(a,{thickness:.016}),this.group.add(a)}_buildTreasureChests(){const t=new fe({color:1316639,roughness:.82}),e=new fe({color:14394171,roughness:.35,metalness:.65,emissive:5059592,emissiveIntensity:.35});for(const n of J_){const i=fn(n.x,n.z),s=new St;s.position.set(n.x,i,n.z),s.rotation.y=Math.atan2(-n.x,-n.z);const a=new z(new Ut(1.12,.56,.72),t);a.position.y=.28,a.castShadow=!0,a.receiveShadow=!0,s.add(a),[-.36,.36].forEach(f=>{const m=new z(new Ut(.08,.58,.75),e);m.position.set(f,.28,0),s.add(m)});const o=new z(new Ut(.16,.16,.06),e);o.position.set(0,.52,.37),s.add(o);const l=new St;l.position.set(0,.56,-.36);const c=new z(new Ut(1.14,.2,.74),t);c.position.set(0,.1,.36),c.castShadow=!0;const h=new z(new Ut(1.16,.05,.76),e);h.position.set(0,.02,.36),l.add(c,h),s.add(l);const u=new ge({color:15118910,transparent:!0,opacity:.38,depthWrite:!1}),d=new z(new de(.05,.28,4.6,8,1,!0),u);d.position.y=2.5,d.userData.skipInkOutline=!0,s.add(d),ni(s,{thickness:.018}),this.group.add(s),this.chests.push({def:n,root:s,lidPivot:l,beacon:d,beaconMat:u,opened:!1,lidAngle:0})}}syncChestsFromInventory(t){for(const e of this.chests){const n=t.isChestOpened(e.def.id);e.opened=n,e.lidAngle=n?-1.45:0,e.lidPivot.rotation.x=e.lidAngle,e.beacon.visible=!n}}markChestOpened(t){const e=this.chests.find(n=>n.def.id===t);e&&(e.opened=!0,e.beacon.visible=!1)}getNearestClosedChest(t,e=3.2){let n=null,i=e;for(const s of this.chests){if(s.opened)continue;const a=Math.hypot(t.x-s.def.x,t.z-s.def.z);a<i&&(i=a,n=s)}return n}_buildBossCourtyard(){const{x:t,z:e,radius:n}=Xt.bossArena,i=nx(),s=new z(new ma(n+.6,72),new fe({map:i,roughness:.88,metalness:.04}));s.rotation.x=-Math.PI/2,s.position.set(t,.03,e),s.receiveShadow=!0,this.group.add(s);for(let _=0;_<8;_++){const g=_/8*Math.PI*2+Math.PI/8;this._addCrimsonLantern(t+Math.cos(g)*(n+1.3),e+Math.sin(g)*(n+1.3))}const a=new fe({color:1316638,roughness:.92}),o=new St;o.position.set(t,0,e-19);const l=new de(.44,.56,10.6,10),c=new z(l,a);c.position.set(-5.2,5.3,0);const h=new z(l,a);h.position.set(5.2,5.3,0),o.add(c,h);const u=new z(new Ut(13.8,.68,.8),a);u.position.set(0,8.2,0);const d=new z(new Ut(16.8,.88,1.1),a);d.position.set(0,10.2,0),o.add(u,d);const f=new z(new Ut(2.9,.42,1.25),a);f.position.set(-8.7,10.65,0),f.rotation.z=-.24;const m=new z(new Ut(2.9,.42,1.25),a);m.position.set(8.7,10.65,0),m.rotation.z=.24,o.add(f,m),this.group.add(o)}_buildMountainSummit(){const{x:t,z:e}=Xt.mountainSummit,n=fn(t,e),i=new fe({color:12854828,roughness:.72}),s=new fe({color:1316638,roughness:.9}),a=new St;a.position.set(t,n,e),a.rotation.y=Math.PI*.35;const o=new z(new de(.24,.28,6.2,8),i);o.position.set(-2.4,3.1,0);const l=new z(new de(.24,.28,6.2,8),i);l.position.set(2.4,3.1,0);const c=new z(new Ut(6.6,.38,.42),i);c.position.set(0,5.1,0);const h=new z(new Ut(7.8,.48,.55),s);h.position.set(0,6.1,0),a.add(o,l,c,h),ni(a,{thickness:.025}),this.group.add(a),this._addCrimsonLantern(t+4.5,e+3.5),this._addMapleTree(t-5.5,e-4.2,1.25),this._addLandmarkRing(t,n+.06,e,11.5,2500914)}_addLandmarkRing(t,e,n,i,s=1579810){const a=new z(new qi(i-.22,i,56),new ge({color:s,transparent:!0,opacity:.58,side:Ue,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(t,e,n),this.group.add(a)}_buildShadowGorge(){const{x:t,z:e,radius:n}=Xt.shadowGorge,i=fn(t,e),s=new fe({color:1448226,roughness:.9});this._addLandmarkRing(t,i+.05,e,n-.5,2372694);for(let a=0;a<6;a++){const o=a/6*Math.PI*2+.3,l=t+Math.cos(o)*(n+1.2),c=e+Math.sin(o)*(n+1.2),h=fn(l,c),u=4.5+a%3*1.8,d=new z(new Ut(.95,u,.95),s);d.position.set(l,h+u*.5,c),d.rotation.y=o,d.castShadow=!0,this.group.add(d),ni(d,{thickness:.028})}this._addCrimsonLantern(t+9.5,e-6),this._addCrimsonLantern(t-9.5,e+6)}_buildBambooGroves(){const t=new fe({color:1711654,roughness:.88}),e=new ge({color:1580068,side:Ue});[[34,14],[48,22],[58,8],[52,-28],[32,-32],[-22,24],[-26,-34],[20,-48]].forEach(([i,s],a)=>{for(let o=0;o<5;o++){const l=o/5*Math.PI*2+a*.7,c=1.6+o%3*1.9,h=i+Math.cos(l)*c,u=s+Math.sin(l)*c,d=fn(h,u);if(d<-.2)continue;const f=6.5+(a*3+o*2)%5*1.4,m=new St;m.position.set(h,d,u);const _=new z(new de(.07,.11,f,6),t);_.position.y=f*.5,_.castShadow=!0,m.add(_);for(let g=2;g<=4;g++){const p=g/4.5*f;for(let v=0;v<2;v++){const y=new z(new Hn(.16,.7),e),x=g*2.1+v*Math.PI+o;y.position.set(Math.cos(x)*.25,p+.12,Math.sin(x)*.25),y.rotation.set(.65,x,.45),m.add(y)}}this.group.add(m),this.bambooStalks.push({pivot:m,phase:a*1.1+o*.7,baseLeanX:(Math.random()-.5)*.06,baseLeanZ:(Math.random()-.5)*.06})}}),this._addLandmarkRing(Xt.bambooGrove.x,fn(Xt.bambooGrove.x,Xt.bambooGrove.z)+.05,Xt.bambooGrove.z,13.2,10887208),this._addMapleTree(42,6,1.1),this._addMapleTree(55,18,1.25),this._addMapleTree(40,-28,1.05)}_buildPerimeterPeaks(){const t=new fe({color:3883084,roughness:.96}),e=new fe({color:7501698,roughness:.98});for(let n=0;n<28;n++){const i=n/28*Math.PI*2+.08,s=n%2===1,a=s?132+n%3*12:114+n%3*8,o=s?44+n%5*12:28+n%4*9,l=s?24+n%3*6:16+n%3*5,c=new z(new Be(l,o,5),s?e:t);c.position.set(Math.cos(i)*a,o*.42,Math.sin(i)*a),c.rotation.y=n*.85,this.group.add(c)}}_buildGroundMist(){const t=ix(),e=new Hn(24,24);[[0,-48],[-14,-40],[14,-42],[0,-12],[28,-14],[-28,-10],[44,10],[0,16]].forEach(([i,s],a)=>{const o=new ge({map:t,transparent:!0,opacity:.42,depthWrite:!1}),l=new z(e,o);l.rotation.x=-Math.PI/2;const c=Math.max(.1,fn(i,s))+.35;l.position.set(i,c,s),this.group.add(l),this.mistPlanes.push({mesh:l,mat:o,baseX:i,baseZ:s,speed:.16+a%4*.04,phase:a*1.37})})}_buildMapleLeaves(){const t=this.totalLeafCount,e=new Hn(.18,.26),n=new ge({color:16777215,side:Ue,transparent:!0,opacity:.92});this.leafMesh=new eu(e,n,t),this.leafMesh.frustumCulled=!1;const i=[new ft(14033964),new ft(15091250),new ft(12065316),new ft(1579552)];for(let s=0;s<t;s++)this.leafData.push({ox:(Math.random()-.5)*44,y:.6+Math.random()*12,oz:(Math.random()-.5)*44,vx:1.5+Math.random()*1.3,vy:-(.7+Math.random()*.75),vz:.55+Math.random()*.85,rx:Math.random()*Math.PI*2,ry:Math.random()*Math.PI*2,rz:Math.random()*Math.PI*2,spin:1.8+Math.random()*2.4,swayPhase:Math.random()*Math.PI*2,scale:.75+Math.random()*.65}),this.leafMesh.setColorAt(s,i[s%i.length]);this.leafMesh.instanceColor.needsUpdate=!0,this.group.add(this.leafMesh)}_buildRain(){const t=this.totalRainCount,e=24,n=30,i=new Float32Array(t*3),s=new Float32Array(t),a=new Float32Array(t);for(let o=0;o<t;o++){const l=Math.sqrt(Math.random())*n,c=Math.random()*Math.PI*2;i[o*3]=Math.cos(c)*l,i[o*3+1]=Math.random()*e,i[o*3+2]=Math.sin(c)*l,s[o]=Math.random(),a[o]=.8+Math.random()*.45}this.rainGeometry=new De,this.rainGeometry.setAttribute("position",new Ee(i,3)),this.rainGeometry.setAttribute("aPhase",new Ee(s,1)),this.rainGeometry.setAttribute("aSpeedScale",new Ee(a,1)),this.rainMaterial=new xn({vertexShader:G_,fragmentShader:V_,uniforms:{uTime:{value:0},uHeight:{value:e},uRadius:{value:n},uSpeed:{value:21}},transparent:!0,depthWrite:!1,blending:Xi}),this.rainPoints=new su(this.rainGeometry,this.rainMaterial),this.rainPoints.frustumCulled=!1,this.group.add(this.rainPoints)}_applyPhaseAtmosphere(t){this.scene.background.lerpColors(this._fogColorP1,this._fogColorP2,t),this.scene.fog.color.lerpColors(this._fogColorP1,this._fogColorP2,t),this.scene.fog.density=et.lerp(.0082,.0115,t),this.sunMat.color.lerpColors(this._sunColorP1,this._sunColorP2,t),this.sunMat.opacity=et.lerp(.72,.86,t),this.keyLight.color.lerpColors(this._keyColorP1,this._keyColorP2,t),this.hemiLight.color.lerpColors(this._hemiSkyP1,this._hemiSkyP2,t),this.waterMaterial&&(this.waterMaterial.uniforms.uFogColor.value.copy(this.scene.fog.color),this.waterMaterial.uniforms.uFogDensity.value=this.scene.fog.density),rh(this.scene),this.rainMaterial&&(this.rainMaterial.uniforms.uSpeed.value=et.lerp(21,28,t))}update(t,e=1/60,n=null){Math.abs(this.phase2Blend-this.targetPhase2)>.001&&(this.phase2Blend=et.lerp(this.phase2Blend,this.targetPhase2,1-Math.exp(-2.2*e)),this._applyPhaseAtmosphere(this.phase2Blend)),this.rainMaterial&&(this.rainMaterial.uniforms.uTime.value=t),this.waterMaterial&&(this.waterMaterial.uniforms.uTime.value=t);const i=n?n.x:0,s=n?n.z:0;this.rainPoints&&this.rainPoints.position.set(i,0,s),this.keyLight.position.set(i-22,42,s-26),this.keyLight.target.position.set(i,0,s);for(let o=0;o<this.lanternCores.length;o++){const l=this.lanternCores[o],c=.9+Math.sin(t*6.4+l.phase)*.1;l.material.color.setRGB(Math.min(1,.92*c),Math.min(1,.22*c),Math.min(1,.19*c))}for(let o=0;o<this.chests.length;o++){const l=this.chests[o];l.opened&&l.lidAngle>-1.44&&(l.lidAngle=et.lerp(l.lidAngle,-1.45,1-Math.exp(-8*e)),l.lidPivot.rotation.x=l.lidAngle),!l.opened&&l.beacon.visible&&(l.beaconMat.opacity=.26+.14*Math.sin(t*3.4+o),l.beacon.rotation.y+=e*.8)}const a=1+this.phase2Blend*.75;for(let o=0;o<this.bambooStalks.length;o++){const l=this.bambooStalks[o];l.pivot.rotation.z=l.baseLeanZ+Math.sin(t*1.8*a+l.phase)*.055*a,l.pivot.rotation.x=l.baseLeanX+Math.cos(t*1.4*a+l.phase)*.035*a}for(let o=0;o<this.mistPlanes.length;o++){const l=this.mistPlanes[o];l.mesh.position.x=l.baseX+Math.sin(t*l.speed+l.phase)*3.4,l.mesh.position.z=l.baseZ+Math.cos(t*l.speed*.8+l.phase)*2.6,l.mesh.rotation.z+=e*.025*(o%2===0?1:-1)}if(this.leafMesh){const o=this.leafMesh.count,l=1+this.phase2Blend*.55;for(let c=0;c<o;c++){const h=this.leafData[c];h.ox+=(h.vx*l+Math.sin(t*2.2+h.swayPhase)*.45)*e,h.y+=h.vy*e,h.oz+=(h.vz*l+Math.cos(t*1.9+h.swayPhase)*.35)*e,h.rx+=h.spin*e,h.ry+=h.spin*.75*e,h.rz+=h.spin*.5*e,(h.y<.1||h.ox>22||h.oz>22)&&(h.ox=-22+Math.random()*34,h.y=7+Math.random()*7,h.oz=-22+Math.random()*34),this._leafDummy.position.set(i+h.ox,h.y,s+h.oz),this._leafDummy.rotation.set(h.rx,h.ry,h.rz),this._leafDummy.scale.setScalar(h.scale),this._leafDummy.updateMatrix(),this.leafMesh.setMatrixAt(c,this._leafDummy.matrix)}this.leafMesh.instanceMatrix.needsUpdate=!0}}}function oh(r,t){if(t===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Zo||t===zh){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Zo)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class rx extends Fs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hx(e)}),this.register(function(e){return new ux(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new Mx(e)}),this.register(function(e){return new Sx(e)}),this.register(function(e){return new fx(e)}),this.register(function(e){return new px(e)}),this.register(function(e){return new mx(e)}),this.register(function(e){return new gx(e)}),this.register(function(e){return new cx(e)}),this.register(function(e){return new _x(e)}),this.register(function(e){return new dx(e)}),this.register(function(e){return new vx(e)}),this.register(function(e){return new xx(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new Ex(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=sr.extractUrlBase(t);a=sr.resolveURL(c,this.path)}else a=sr.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new cu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===xu){try{a[Wt.KHR_BINARY_GLTF]=new bx(t)}catch(u){i&&i(u);return}s=JSON.parse(a[Wt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ox(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Wt.KHR_MATERIALS_UNLIT:a[u]=new lx;break;case Wt.KHR_DRACO_MESH_COMPRESSION:a[u]=new wx(s,this.dracoLoader);break;case Wt.KHR_TEXTURE_TRANSFORM:a[u]=new Ax;break;case Wt.KHR_MESH_QUANTIZATION:a[u]=new Rx;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function ax(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ox{constructor(t){this.parser=t,this.name=Wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new ft(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Je);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new uu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hu(h),c.distance=u;break;case"spot":c=new zf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class lx{constructor(){this.name=Wt.KHR_MATERIALS_UNLIT}getMaterialType(){return ge}extendParams(t,e,n){const i=[];t.color=new ft(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Je),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,we))}return Promise.all(i)}}class cx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class hx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Dt(o,o)}return Promise.all(s)}}class ux{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class dx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class fx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new ft(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Je)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,we)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class px{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class mx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new ft().setRGB(o[0],o[1],o[2],Je),Promise.all(s)}}class gx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class _x{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new ft().setRGB(o[0],o[1],o[2],Je),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,we)),Promise.all(s)}}class xx{constructor(t){this.parser=t,this.name=Wt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class vx{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class yx{constructor(t){this.parser=t,this.name=Wt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class Mx{constructor(t){this.parser=t,this.name=Wt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Sx{constructor(t){this.parser=t,this.name=Wt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Tx{constructor(t){this.name=Wt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Ex{constructor(t){this.name=Wt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==pn.TRIANGLES&&c.mode!==pn.TRIANGLE_STRIP&&c.mode!==pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const _=new Ot,g=new R,p=new Nn,v=new R(1,1,1),y=new eu(m.geometry,m.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,_.compose(g,p,v));for(const x in l)if(x==="_COLOR_0"){const w=l[x];y.instanceColor=new Qo(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);ee.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const xu="glTF",Zs=12,lh={JSON:1313821514,BIN:5130562};class bx{constructor(t){this.name=Wt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==xu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Zs,s=new DataView(t,Zs);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===lh.JSON){const c=new Uint8Array(t,Zs+a,o);this.content=n.decode(c)}else if(l===lh.BIN){const c=Zs+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class wx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Wt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=rl[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=rl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ms[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},o,c,Je,d)})})}}class Ax{constructor(){this.name=Wt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Rx{constructor(){this.name=Wt.KHR_MESH_QUANTIZATION}}class vu extends mr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,m=t*c,_=m-c,g=-2*f+3*d,p=f-d,v=1-g,y=p-d+u;for(let x=0;x!==o;x++){const w=a[_+x+o],A=a[_+x+l]*h,C=a[m+x+o],I=a[m+x]*h;s[x]=v*w+y*A+g*C+p*I}return s}}const Cx=new Nn;class Ix extends vu{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Cx.fromArray(s).normalize().toArray(s),s}}const pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ch={9728:$e,9729:an,9984:Ih,9985:Jr,9986:Qs,9987:ri},hh={33071:Mi,33648:ca,10497:As},ro={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Px={CUBICSPLINE:void 0,LINEAR:cr,STEP:lr},ao={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),r.DefaultMaterial}function Bi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ii(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Dx(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Nx(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bx(r){let t;const e=r.extensions&&r.extensions[Wt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+oo(e.attributes):t=r.indices+":"+oo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+oo(r.targets[n]);return t}function oo(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function al(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ux(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const kx=new Ot;class Ox{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new ax,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Of(this.options.manager):this.textureLoader=new Wf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Bi(s,o,i),ii(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Wt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(sr.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=ro[i.type],o=Ms[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ee(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=ro[i.type],c=Ms[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=e.cache.get(v);y||(_=new c(o,p*f,i.count*f/h),y=new gf(_,f/h),e.cache.add(v,y)),g=new Sl(y,l,d%f/h,m)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),g=new Ee(_,l,m);if(i.sparse!==void 0){const p=ro.SCALAR,v=Ms[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new v(a[1],y,i.sparse.count*p),A=new c(a[2],x,i.sparse.count*l);o!==null&&(g=new Ee(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,I=w.length;C<I;C++){const E=w[C];if(g.setX(E,A[C*l]),l>=2&&g.setY(E,A[C*l+1]),l>=3&&g.setZ(E,A[C*l+2]),l>=4&&g.setW(E,A[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=ch[d.magFilter]||an,h.minFilter=ch[d.minFilter]||ri,h.wrapS=hh[d.wrapS]||As,h.wrapT=hh[d.wrapT]||As,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$e&&h.minFilter!==an,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(_){const g=new Ie(_);g.needsUpdate=!0,d(g)}),e.load(sr.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ii(u,a),u.userData.mimeType=a.mimeType||Ux(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Wt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Wt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Wt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new iu,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new nu,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return fe}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},c=[];if(l[Wt.KHR_MATERIALS_UNLIT]){const u=i[Wt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new ft(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Je),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,we)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Ue);const h=s.alphaMode||ao.OPAQUE;if(h===ao.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ao.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ge&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Dt(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==ge&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ge){const u=s.emissiveFactor;o.emissive=new ft().setRGB(u[0],u[1],u[2],Je)}return s.emissiveTexture!==void 0&&a!==ge&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,we)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),ii(u,s),e.associations.set(u,{materials:t}),s.extensions&&Bi(i,u,s),u})}createUniqueName(t){const e=le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return uh(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=Bx(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Wt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=uh(new De,c,e),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Lx(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=a[f];let p;const v=c[f];if(g.mode===pn.TRIANGLES||g.mode===pn.TRIANGLE_STRIP||g.mode===pn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new xf(_,v):new z(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===pn.TRIANGLE_STRIP?p.geometry=oh(p.geometry,zh):g.mode===pn.TRIANGLE_FAN&&(p.geometry=oh(p.geometry,Zo));else if(g.mode===pn.LINES)p=new Tf(_,v);else if(g.mode===pn.LINE_STRIP)p=new bl(_,v);else if(g.mode===pn.LINE_LOOP)p=new Ef(_,v);else if(g.mode===pn.POINTS)p=new su(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Nx(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),ii(p,s),g.extensions&&Bi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&Bi(i,u[0],s),u[0];const d=new St;s.extensions&&Bi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ke(et.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Il(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ii(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Ot;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Tl(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let v=0,y=d.length;v<y;v++){const x=d[v],w=f[v],A=m[v],C=_[v],I=g[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=n._createAnimationTracks(x,w,A,C,I);if(E)for(let S=0;S<E.length;S++)p.push(E[S])}return new el(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,kx)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Qh:c.length>1?h=new St:c.length===1?h=c[0]:h=new ee,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ii(h,s),s.extensions&&Bi(n,h,s),s.matrix!==void 0){const u=new Ot;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new St;n.name&&(s.name=i.createUniqueName(n.name)),ii(s,n),n.extensions&&Bi(e,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Gn||d instanceof Ie)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];gi[s.path]===gi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(gi[s.path]){case gi.weights:c=Ls;break;case gi.rotation:c=Ds;break;case gi.position:case gi.scale:c=Ns;break;default:switch(n.itemSize){case 1:c=Ls;break;case 2:case 3:default:c=Ns;break}break}const h=i.interpolation!==void 0?Px[i.interpolation]:cr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+gi[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=al(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ds?Ix:vu;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Fx(r,t,e){const n=t.attributes,i=new Bn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){const h=al(Ms[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new R,l=new R;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=al(Ms[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Wn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function uh(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=rl[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return Zt.workingColorSpace!==Je&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),ii(r,t),Fx(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Dx(r,t.targets,e):r})}const Hx={idle:["idle","stand","breath"],move:["run","walk","move","jog","strafe"],dodge:["dodge","roll","evade","dash"],light:["light","slash","combo","attack1","attack"],heavy:["heavy","cleave","smash","attack2","strong"],guard:["guard","block","parry","defend"],hitstun:["hit","impact","recoil","damage"],stagger:["stagger","kneel","stun","dizzy"],death:["death","die","defeat"]},zx=["mixamorigRightHand","mixamorig:RightHand","RightHand","hand_r","Hand_R","Bip01_R_Hand"];async function Gx(r){try{const t=await fetch(r,{method:"HEAD"});if(!t.ok)return!1;const e=(t.headers.get("content-type")||"").toLowerCase();return e.includes("text/html")?!1:e.includes("model/gltf-binary")||e.includes("application/octet-stream")||e===""}catch{return!1}}function Vx(r){let t=null;return r.traverse(e=>{if(t||!e.isBone&&!e.name)return;const n=e.name.toLowerCase();for(const i of zx)if(n===i.toLowerCase()||n.includes("righthand")){t=e;return}}),t}function Wx(r,t){const e={};if(!t||t.length===0)return e;for(const[n,i]of Object.entries(Hx)){const s=t.find(a=>{const o=(a.name||"").toLowerCase();return i.some(l=>o.includes(l))});if(s){const a=r.clipAction(s);["dodge","light","heavy","hitstun","death"].includes(n)&&(a.setLoop(Hh,1),a.clampWhenFinished=n==="death"),e[n]=a}}return!e.idle&&t.length>0&&(e.idle=r.clipAction(t[0])),e}async function Xx(r,t=1.82){const e=`./models/${r}.glb`;if(!await Gx(e))return null;const i=new rx;try{const s=await i.loadAsync(e),a=s.scene,o=new Bn().setFromObject(a),l=new R;if(o.getSize(l),l.y>.01){const _=t/l.y;a.scale.setScalar(_)}const c=new Bn().setFromObject(a);a.position.y-=c.min.y,a.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)});const h=new sp(a),u=Wx(h,s.animations),d=Vx(a);let f=null,m=null;return u.idle&&(u.idle.play(),f="idle",m=u.idle),{model:a,mixer:h,actions:u,rightHandBone:d,playState(_,g=.14){const p=u[_]?_:"idle";if(p===f||!u[p])return;const v=u[p];v.reset(),v.enabled=!0,v.play(),m&&m.crossFadeTo(v,g,!1),f=p,m=v},update(_){h.update(_)}}}catch{return null}}const rr={shadowRonin:{name:"Shadow Ronin",hpMult:1,postureMult:1,speedMult:1,dodgeCdMult:1,deflectPostureMult:1.25,heavyStaggerMult:1,recoveryMult:1},ironJuggernaut:{name:"Iron Juggernaut",hpMult:1.35,postureMult:1.35,speedMult:.94,dodgeCdMult:1.05,deflectPostureMult:1,heavyStaggerMult:1.2,recoveryMult:1},windDancer:{name:"Wind Dancer",hpMult:.95,postureMult:1,speedMult:1.2,dodgeCdMult:.7,deflectPostureMult:1,heavyStaggerMult:1,recoveryMult:1.3}},dh={crimson:{hex:14231086,eye:16726850},gold:{hex:14394171,eye:16762954},cobalt:{hex:2001151,eye:5420799},jade:{hex:2078836,eye:4581534},violet:{hex:10178047,eye:12748287}},fh={player:{ink:526605,inkSecondary:1250846,accent:14231086,eyeGlow:16726850,blade:1580068,guard:14231086,odachiGuard:14394171,iframeGlow:15085110,staggerColor:15085110,scale:1,shoulderHalfWidth:.23,bladeLength:1.18,maxHp:100,maxPosture:100},boss:{ink:460812,inkSecondary:1119003,accent:14394171,eyeGlow:16761925,blade:1382432,guard:14394171,iframeGlow:15118924,staggerColor:14261030,scale:1.18,shoulderHalfWidth:.29,bladeLength:1.68,maxHp:280,maxPosture:130}};function lo(r,t){let e=(t-r+Math.PI)%(Math.PI*2)-Math.PI;return e<-Math.PI&&(e+=Math.PI*2),e}function ps(r){const t=Math.max(0,Math.min(1,r));return 1-Math.pow(1-t,3)}function ph(r,t=8031398,e=.26){const n=new ft(t);r.onBeforeCompile=i=>{i.uniforms.uInkRimColor={value:n},i.uniforms.uInkRimStrength={value:e},i.fragmentShader=`uniform vec3 uInkRimColor;
uniform float uInkRimStrength;
`+i.fragmentShader.replace("#include <dithering_fragment>",`
        vec3 inkViewDir = normalize(vViewPosition);
        float inkRim = pow(1.0 - clamp(abs(dot(normalize(normal), inkViewDir)), 0.0, 1.0), 2.8);
        gl_FragColor.rgb += uInkRimColor * inkRim * uInkRimStrength;
        #include <dithering_fragment>
        `)}}function Ui(r,t=12){const e=r.map(([i,s])=>new Dt(i,s)),n=new Al(e,t);return n.computeVertexNormals(),n}const ki={pelvis:Ui([[.08,-.09],[.145,-.02],[.135,.06],[.105,.11]]),lowerSpine:Ui([[.102,0],[.092,.09],[.108,.2],[.128,.26]]),upperChest:Ui([[.122,0],[.165,.14],[.195,.28],[.175,.35],[.085,.4]]),upperArm:Ui([[.044,-.34],[.052,-.26],[.068,-.15],[.072,-.06],[.058,0]]),forearm:Ui([[.032,-.32],[.042,-.2],[.056,-.08],[.048,0]]),thigh:Ui([[.056,-.45],[.072,-.32],[.096,-.16],[.092,-.04],[.076,0]]),shin:Ui([[.036,-.45],[.044,-.34],[.072,-.18],[.064,-.06],[.054,0]])};function qx(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(10, 12, 16, 0.5)"),n.addColorStop(.55,"rgba(10, 12, 16, 0.2)"),n.addColorStop(1,"rgba(10, 12, 16, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new wl(t);return i.colorSpace=we,i}const Yx=qx();class yu{constructor({role:t="player",position:e=new R,bossConfig:n=null}={}){this.role=t,this.bossConfig=n,this.bossId=n?n.id:t==="boss"?"kurogane":null;const i=fh[t]||fh.player;this.palette=n?{...i,accent:n.accent,eyeGlow:n.eyeGlow,guard:n.accent,staggerColor:n.accent,scale:n.scale,shoulderHalfWidth:n.shoulderHalfWidth,maxHp:n.maxHp,maxPosture:n.maxPosture}:i,this.root=new St,this.root.position.copy(e),this.root.scale.setScalar(this.palette.scale),this.spawnPosition=e.clone(),this.weaponType=t==="player"?"twinBlades":n?n.weaponArchetype:"odachi",this.weaponUpgradeLevel=0,this.classId="shadowRonin",this.classModifiers={...rr.shadowRonin},this.progModifiers={bonusHp:0,bonusPosture:0,bonusPostureRegen:0,atkMult:1,postureBreakMult:1,dodgeCdMult:1,speedMult:1,agilityGraceSec:0,reflexBonusSec:0},this.phantomCritTimer=0,this.accentColorHex=this.palette.accent,this.maxHp=this.palette.maxHp,this.hp=this.maxHp,this.maxPosture=this.palette.maxPosture,this.posture=this.maxPosture,this.postureRegenDelay=0,this.postureRegenRate=t==="player"?14:11,this.phase=1,this.isTransitioning=!1,this.transitionTimer=0,this.transitionDuration=1.6,this.isStaggered=!1,this.staggerTimer=0,this.staggerDuration=2.5,this.isGuarding=!1,this.guardHoldTime=0,this.hitstunTimer=0,this.hitFlashTimer=0,this.deflectAnimTimer=0,this.heavyChargeProgress=0,this.isDead=!1,this.attack=null,this.velocity=new R,this.facingYaw=0,this._prevYaw=0,this._yawVel=0,this.walkSpeed=t==="player"?5.3:4.5,this.sprintSpeed=t==="player"?8.8:7.5,this.radius=t==="player"?.55:.65,this.isDodging=!1,this.dodgeTimer=0,this.dodgeDuration=.44,this.iframeDuration=.34,this.dodgeCooldown=0,this.dodgeSpeed=13,this.dodgeDir=new R(0,0,1),this.animTime=t==="boss"?1.7:0,this.gaitPhase=0,this.localMoveX=0,this.localMoveZ=0,this._iframeMaterials=[],this.scarfSegments=[],this.cloakPanels=[],this.ribbons=[],this.headgearGroups={},this.mantleGroups={},this.externalRig=null,this._buildRig(),this._tryAttachExternalRig()}_tryAttachExternalRig(){Xx(this.role,1.82).then(t=>{t&&(this.externalRig=t,this.body.visible=!1,this.root.add(t.model),t.rightHandBone&&(this.weapon.position.set(0,0,0),this.weapon.rotation.set(Math.PI*.5,0,0),t.rightHandBone.add(this.weapon)))})}reset(){this.root.position.copy(this.spawnPosition),this.hp=this.maxHp,this.posture=this.maxPosture,this.postureRegenDelay=0,this.phase=1,this.isTransitioning=!1,this.transitionTimer=0,this.isStaggered=!1,this.staggerTimer=0,this.isGuarding=!1,this.guardHoldTime=0,this.hitstunTimer=0,this.hitFlashTimer=0,this.deflectAnimTimer=0,this.isDead=!1,this.attack=null,this.isDodging=!1,this.dodgeTimer=0,this.dodgeCooldown=0,this.velocity.set(0,0,0),this.facingYaw=this.role==="player"?Math.PI:0,this._prevYaw=this.facingYaw,this._yawVel=0}_buildBladeMesh({length:t,width:e=.056,hiltLength:n=.3,guardColor:i,inkMat:s}){const a=new St,o=new z(new de(.022,.025,n,8),s);o.position.y=-n*.25,a.add(o);const l=new fe({color:i,roughness:.38,metalness:.45}),c=new z(new de(.072,.072,.026,10),l);c.position.y=n*.28,a.add(c);const h=n*.28+.02,u=new z(new Ut(.024,t,e),this.bladeMat);u.position.y=h+t*.5,u.castShadow=!0,u.userData.skipInkOutline=!0,a.add(u);const d=new z(new Be(e*.56,.18,4),this.bladeMat);d.position.y=h+t+.09,d.userData.skipInkOutline=!0,a.add(d);const f=new ee;f.position.set(0,h+.04,0),a.add(f);const m=new ee;return m.position.set(0,h+t+.16,0),a.add(m),{group:a,baseAnchor:f,tipAnchor:m}}_buildSpearMesh({accentMat:t,inkMat:e}){const n=new St,i=new z(new de(.022,.024,1.95,8),e);i.position.y=.72,i.castShadow=!0,n.add(i);const s=new z(new Be(.085,.24,8),t);s.position.y=1.62,s.rotation.x=Math.PI,n.add(s);const a=new z(new Be(.055,.42,4),this.bladeMat);a.position.y=1.92,a.castShadow=!0,a.userData.skipInkOutline=!0,n.add(a);const o=new ee;o.position.set(0,1.45,0),n.add(o);const l=new ee;return l.position.set(0,2.15,0),n.add(l),{group:n,baseAnchor:o,tipAnchor:l}}_buildStaffMesh({accentMat:t,inkMat:e}){const n=new St,i=new z(new de(.036,.036,2.15,8),e);i.position.y=.65,i.castShadow=!0,n.add(i);const s=new z(new de(.044,.044,.22,8),t);s.position.y=1.68,s.userData.skipInkOutline=!0;const a=new z(new de(.044,.044,.22,8),t);a.position.y=-.38,n.add(s,a);const o=new ee;o.position.set(0,.85,0),n.add(o);const l=new ee;return l.position.set(0,1.8,0),n.add(l),{group:n,baseAnchor:o,tipAnchor:l}}_buildSickleMesh({accentMat:t,inkMat:e}){const n=new St,i=new z(new de(.02,.024,.52,8),e);i.position.y=.16,i.castShadow=!0,n.add(i);const s=new z(new de(.032,.032,.06,8),t);s.position.y=.42,n.add(s);const a=new z(new Ut(.022,.06,.44),this.bladeMat);a.position.set(0,.44,.2),a.rotation.x=.22,a.userData.skipInkOutline=!0;const o=new z(new Be(.036,.22,4),this.bladeMat);o.position.set(0,.36,.44),o.rotation.x=Math.PI*.72,o.userData.skipInkOutline=!0,n.add(a,o);const l=new ee;l.position.set(0,.38,.05),n.add(l);const c=new ee;return c.position.set(0,.38,.52),n.add(c),{group:n,baseAnchor:l,tipAnchor:c}}_buildRig(){const t=this.palette,e=new fe({color:t.ink,roughness:.85,metalness:.08,emissive:0,emissiveIntensity:0});ph(e,9085114,.26);const n=new fe({color:t.inkSecondary,roughness:.88,metalness:.06,emissive:0,emissiveIntensity:0});ph(n,8097963,.2);const i=new fe({color:t.accent,roughness:.48,metalness:.18,emissive:t.accent,emissiveIntensity:.16});this.accentMat=i,this.bladeMat=new fe({color:t.blade,roughness:.25,metalness:.72,emissive:790036,emissiveIntensity:.12}),this._iframeMaterials.push(e,n);const s=new z(new Hn(1.55,1.55),new ge({map:Yx,transparent:!0,opacity:.85,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.02,s.userData.skipInkOutline=!0,this.root.add(s),this.body=new St,this.root.add(this.body),this.pelvis=new St,this.pelvis.position.y=.94,this.body.add(this.pelvis);const a=new z(ki.pelvis,e);a.scale.set(1.15,1,.85),a.castShadow=!0,this.pelvis.add(a);const o=new z(new de(.142,.15,.085,12),i);o.position.y=.04,o.scale.set(1.08,1,.82),o.castShadow=!0,this.pelvis.add(o),this.lowerSpine=new St,this.lowerSpine.position.y=.09,this.pelvis.add(this.lowerSpine);const l=new z(ki.lowerSpine,e);l.scale.set(1.1,1,.8),l.castShadow=!0,this.lowerSpine.add(l),this.upperChest=new St,this.upperChest.position.y=.24,this.lowerSpine.add(this.upperChest),this.torso=this.upperChest;const c=new z(ki.upperChest,e),h=this.role==="boss"?1.28:1.14;c.scale.set(h,1,.78),c.castShadow=!0,this.upperChest.add(c),[-1,1].forEach(p=>{const v=new z(new mn(.088,12,10),e);v.scale.set(1.12,.95,.95),v.position.set(p*t.shoulderHalfWidth,.31,0),v.castShadow=!0,this.upperChest.add(v)}),this.neck=new St,this.neck.position.y=.38,this.upperChest.add(this.neck);const u=new z(new de(.052,.064,.12,8),e);u.position.y=.05,this.neck.add(u),this.headGroup=new St,this.headGroup.position.y=.09,this.neck.add(this.headGroup);const d=new z(new mn(.16,16,14),e);d.scale.set(.92,1.06,.98),d.position.y=.14,d.castShadow=!0,this.headGroup.add(d);const f=new ge({color:t.eyeGlow});this.eyeMat=f;const m=new z(new Ut(.145,.025,.04),f);if(m.position.set(0,.15,.145),m.userData.skipInkOutline=!0,this.headGroup.add(m),this.role==="player"){const p=new St,v=new z(new Be(.56,.22,18),e);v.position.y=.29,v.castShadow=!0;const y=new z(new An(.54,.016,8,24),i);y.rotation.x=Math.PI/2,y.position.y=.19;const x=new z(new An(.24,.022,8,16),i);x.rotation.x=Math.PI/2,x.position.y=.25,p.add(v,y,x),this.headGroup.add(p),this.headgearGroups.strawHat=p;const w=new St,A=new z(new mn(.08,10,8),e);A.position.set(0,.33,-.04);const C=new z(new de(.012,.012,.3,6),i);C.rotation.z=Math.PI/2,C.position.set(0,.33,-.04);const I=new z(new An(.158,.018,8,16),i);I.rotation.x=Math.PI/2,I.position.y=.2,w.add(A,C,I),w.visible=!1,this.headGroup.add(w),this.headgearGroups.topknot=w;const E=new St,S=new z(new Ut(.22,.13,.14),i);S.position.set(0,.08,.12);const P=new z(new Be(.036,.18,5),i);P.position.set(-.1,.32,.07),P.rotation.set(.25,0,.32);const H=new z(new Be(.036,.18,5),i);H.position.set(.1,.32,.07),H.rotation.set(.25,0,-.32),E.add(S,P,H),E.visible=!1,this.headGroup.add(E),this.headgearGroups.oniMask=E;const O=new St,q=new z(new Be(.27,.42,10),n);q.position.set(0,.24,-.04),q.rotation.x=-.22;const K=new z(new An(.18,.02,8,16),i);K.position.set(0,.14,.08),O.add(q,K),O.visible=!1,this.headGroup.add(O),this.headgearGroups.hood=O;const W=new St,Z=new z(new An(.125,.036,8,14),i);Z.rotation.x=Math.PI/2,Z.position.y=.36,W.add(Z);let G=W;for(let yt=0;yt<4;yt++){const Et=new St;yt===0?Et.position.set(.03,.34,-.14):Et.position.set(0,-.25,0);const zt=.12-yt*.018,X=new z(new Ut(zt,.27,.022),i);X.position.y=-.135,X.castShadow=!0,Et.add(X),G.add(Et),this.scarfSegments.push(Et),G=Et}this.upperChest.add(W),this.mantleGroups.scarf=W;const st=new St;[-.19,.19].forEach(yt=>{const Et=new St;Et.position.set(yt,.34,-.11);const zt=new z(new Ut(.055,.88,.018),i);zt.position.y=-.44,zt.castShadow=!0,Et.add(zt),st.add(Et),this.ribbons.push(Et)}),st.visible=!1,this.upperChest.add(st),this.mantleGroups.ribbons=st;const ut=new St;[-.17,0,.17].forEach((yt,Et)=>{const zt=new St;zt.position.set(yt,.33,-.14);const X=Et===1?.98:.84,it=Et===1?.19:.13,gt=new z(new Ut(it,X,.022),n);if(gt.position.y=-X*.5,gt.castShadow=!0,zt.add(gt),Et===1){const at=new z(new Ut(it+.01,.08,.026),i);at.position.y=-X+.04,zt.add(at)}ut.add(zt),this.cloakPanels.push(zt)}),ut.visible=!1,this.upperChest.add(ut),this.mantleGroups.cape=ut}else if(this.bossId==="vermilion"){const p=new z(new An(.155,.022,8,16),i);p.rotation.x=Math.PI/2,p.position.y=.21,this.headGroup.add(p),[-.08,.08].forEach(v=>{const y=new St;y.position.set(v,.21,-.15);const x=new z(new Ut(.052,.98,.016),i);x.position.y=-.49,x.castShadow=!0,y.add(x),this.headGroup.add(y),this.ribbons.push(y)}),[-.14,.14].forEach(v=>{const y=new St;y.position.set(v,.04,-.11);const x=new z(new Ut(.08,.72,.02),i);x.position.y=-.36,y.add(x),this.pelvis.add(y),this.cloakPanels.push(y)})}else if(this.bossId==="zenko"){const p=new z(new Be(.62,.26,18),e);p.position.y=.3,p.castShadow=!0;const v=new z(new An(.6,.02,8,24),i);v.rotation.x=Math.PI/2,v.position.y=.18,this.headGroup.add(p,v);const y=new mn(.046,8,8);for(let A=0;A<10;A++){const C=A/10*Math.PI*2,I=new z(y,A%2===0?i:n);I.position.set(Math.cos(C)*.22,.33,Math.sin(C)*.16),this.upperChest.add(I)}const x=new St;x.position.set(0,.3,-.14);const w=new z(new Ut(.26,1.05,.025),n);w.position.y=-.52,x.add(w),this.upperChest.add(x),this.cloakPanels.push(x)}else if(this.bossId==="kageyama"){const p=new z(new Be(.28,.44,10),n);p.position.set(0,.24,-.04),p.rotation.x=-.22;const v=new z(new An(.18,.022,8,16),i);v.position.set(0,.14,.08),this.headGroup.add(p,v),[-.08,.08].forEach(y=>{const x=new St;x.position.set(y,.34,-.14);const w=new z(new Ut(.075,.92,.02),i);w.position.y=-.46,w.castShadow=!0,x.add(w),this.upperChest.add(x),this.ribbons.push(x)})}else{const p=new z(new An(.16,.024,8,18),i);p.rotation.x=Math.PI/2,p.position.y=.19,this.headGroup.add(p);const v=new z(new Be(.045,.16,4),i);v.position.set(0,.28,.13),v.rotation.x=.28,this.headGroup.add(v),[-.06,.06].forEach(y=>{const x=new St;x.position.set(y,.19,-.15);const w=new z(new Ut(.048,.85,.016),i);w.position.y=-.425,w.castShadow=!0,x.add(w),this.headGroup.add(x),this.ribbons.push(x)}),[-.2,0,.2].forEach((y,x)=>{const w=new St;w.position.set(y,.33,-.15);const A=x===1?1.08:.92,C=x===1?.21:.14,I=new z(new Ut(C,A,.024),n);if(I.position.y=-A*.5,I.castShadow=!0,w.add(I),x===1){const E=new z(new Ut(C+.01,.09,.028),i);E.position.y=-A+.045,w.add(E)}this.upperChest.add(w),this.cloakPanels.push(w)})}this.leftArm=this._createArm(-1,t.shoulderHalfWidth,e),this.rightArm=this._createArm(1,t.shoulderHalfWidth,e),this.upperChest.add(this.leftArm.shoulder,this.rightArm.shoulder),this.weapon=new St,this.weapon.position.set(0,-.04,.03),this.weapon.rotation.x=Math.PI*.44,this.rightArm.hand.add(this.weapon),this.offhandWeapon=new St,this.offhandWeapon.position.set(0,-.04,.03),this.offhandWeapon.rotation.x=Math.PI*.44,this.leftArm.hand.add(this.offhandWeapon),this.role==="player"?(this.twinRight=this._buildBladeMesh({length:.9,width:.046,hiltLength:.24,guardColor:t.guard,inkMat:e}),this.weapon.add(this.twinRight.group),this.twinLeft=this._buildBladeMesh({length:.86,width:.044,hiltLength:.24,guardColor:t.guard,inkMat:e}),this.offhandWeapon.add(this.twinLeft.group),this.odachi=this._buildBladeMesh({length:1.78,width:.072,hiltLength:.44,guardColor:t.odachiGuard,inkMat:e}),this.odachi.group.visible=!1,this.weapon.add(this.odachi.group),this.playerSpear=this._buildSpearMesh({accentMat:i,inkMat:e}),this.playerSpear.group.visible=!1,this.weapon.add(this.playerSpear.group),this.playerStaff=this._buildStaffMesh({accentMat:i,inkMat:e}),this.playerStaff.group.visible=!1,this.weapon.add(this.playerStaff.group),this.playerSickleR=this._buildSickleMesh({accentMat:i,inkMat:e}),this.playerSickleR.group.visible=!1,this.weapon.add(this.playerSickleR.group),this.playerSickleL=this._buildSickleMesh({accentMat:i,inkMat:e}),this.playerSickleL.group.visible=!1,this.offhandWeapon.add(this.playerSickleL.group),this.setWeapon("twinBlades",0)):this.weaponType==="spear"?(this.bossWeapon=this._buildSpearMesh({accentMat:i,inkMat:e}),this.weapon.add(this.bossWeapon.group),this.bladeBaseAnchor=this.bossWeapon.baseAnchor,this.bladeTipAnchor=this.bossWeapon.tipAnchor,this.offhandBaseAnchor=null,this.offhandTipAnchor=null):this.weaponType==="staff"?(this.bossWeapon=this._buildStaffMesh({accentMat:i,inkMat:e}),this.weapon.add(this.bossWeapon.group),this.bladeBaseAnchor=this.bossWeapon.baseAnchor,this.bladeTipAnchor=this.bossWeapon.tipAnchor,this.offhandBaseAnchor=null,this.offhandTipAnchor=null):this.weaponType==="sickles"?(this.bossWeapon=this._buildSickleMesh({accentMat:i,inkMat:e}),this.bossOffhand=this._buildSickleMesh({accentMat:i,inkMat:e}),this.weapon.add(this.bossWeapon.group),this.offhandWeapon.add(this.bossOffhand.group),this.bladeBaseAnchor=this.bossWeapon.baseAnchor,this.bladeTipAnchor=this.bossWeapon.tipAnchor,this.offhandBaseAnchor=this.bossOffhand.baseAnchor,this.offhandTipAnchor=this.bossOffhand.tipAnchor):(this.bossBlade=this._buildBladeMesh({length:t.bladeLength,width:.074,hiltLength:.42,guardColor:t.guard,inkMat:e}),this.weapon.add(this.bossBlade.group),this.bladeBaseAnchor=this.bossBlade.baseAnchor,this.bladeTipAnchor=this.bossBlade.tipAnchor,this.offhandBaseAnchor=null,this.offhandTipAnchor=null),this.leftLeg=this._createLeg(-1,e),this.rightLeg=this._createLeg(1,e),this.pelvis.add(this.leftLeg.hip,this.rightLeg.hip);const _=new qi(.56,.84,32);this._statusRingMat=new ge({color:t.iframeGlow,transparent:!0,opacity:0,side:Ue,depthWrite:!1}),this._statusRing=new z(_,this._statusRingMat),this._statusRing.rotation.x=-Math.PI/2,this._statusRing.position.y=.06,this.root.add(this._statusRing);const g=new va(.2,0);this._staggerCrestMat=new ge({color:15082540,transparent:!0,opacity:0,depthWrite:!1}),this._staggerCrest=new z(g,this._staggerCrestMat),this._staggerCrest.position.set(0,1.4,.25),this._staggerCrest.visible=!1,this.root.add(this._staggerCrest),ni(this.body,{thickness:.011})}_createArm(t,e,n){const i=new St;i.position.set(t*e,.31,0);const s=new z(ki.upperArm,n);s.castShadow=!0,i.add(s);const a=new St;a.position.y=-.34;const o=new z(new mn(.046,10,8),n);a.add(o);const l=new z(ki.forearm,n);l.castShadow=!0,a.add(l);const c=new St;c.position.y=-.32;const h=new z(new Ut(.062,.088,.072),n);return h.position.y=-.025,h.castShadow=!0,c.add(h),a.add(c),i.add(a),{shoulder:i,forearm:a,hand:c}}_createLeg(t,e){const n=new St;n.position.set(t*.125,-.04,0);const i=new z(ki.thigh,e);i.castShadow=!0,n.add(i);const s=new St;s.position.y=-.45;const a=new z(new mn(.056,10,8),e);s.add(a);const o=new z(ki.shin,e);o.castShadow=!0,s.add(o);const l=new St;l.position.y=-.45;const c=new z(new Ut(.092,.056,.22),e);return c.position.set(0,-.015,.055),c.castShadow=!0,l.add(c),s.add(l),n.add(s),{hip:n,shin:s,foot:l}}applyCustomization({classId:t="shadowRonin",headgear:e="strawHat",mantle:n="scarf",accent:i="crimson"}={}){if(this.role!=="player")return;const s=rr[t]||rr.shadowRonin;this.classId=t,this.classModifiers={...s},this._recalculateDerivedStats(!0);for(const[o,l]of Object.entries(this.headgearGroups))l.visible=o===e;for(const[o,l]of Object.entries(this.mantleGroups))l.visible=o===n;const a=dh[i]||dh.crimson;this.accentColorHex=a.hex,this.accentMat&&(this.accentMat.color.setHex(a.hex),this.accentMat.emissive.setHex(a.hex)),this.eyeMat&&this.eyeMat.color.setHex(a.eye)}applyProgression(t,e=!0){this.role!=="player"||!t||(this.progModifiers=t.getComputedModifiers(),this._recalculateDerivedStats(!e))}_recalculateDerivedStats(t=!1){if(this.role!=="player")return;const e=this.maxHp>0?this.hp/this.maxHp:1,n=this.maxPosture>0?this.posture/this.maxPosture:1,i=this.classModifiers,s=this.progModifiers;this.maxHp=Math.round(this.palette.maxHp*i.hpMult)+s.bonusHp,this.maxPosture=Math.round(this.palette.maxPosture*i.postureMult)+s.bonusPosture,this.postureRegenRate=14+s.bonusPostureRegen,this.walkSpeed=5.3*i.speedMult*s.speedMult,this.sprintSpeed=8.8*i.speedMult*s.speedMult,t?(this.hp=this.maxHp,this.posture=this.maxPosture):(this.hp=Math.min(this.maxHp,Math.max(1,Math.round(this.maxHp*e))),this.posture=Math.min(this.maxPosture,Math.round(this.maxPosture*n)))}setWeapon(t,e=this.weaponUpgradeLevel){return this.role!=="player"?this.weaponType:(this.weaponType=t||"twinBlades",this.weaponUpgradeLevel=e||0,this.twinRight.group.visible=!1,this.twinLeft.group.visible=!1,this.odachi.group.visible=!1,this.playerSpear.group.visible=!1,this.playerStaff.group.visible=!1,this.playerSickleR.group.visible=!1,this.playerSickleL.group.visible=!1,this.offhandBaseAnchor=null,this.offhandTipAnchor=null,this.weaponType==="odachi"?(this.odachi.group.visible=!0,this.bladeBaseAnchor=this.odachi.baseAnchor,this.bladeTipAnchor=this.odachi.tipAnchor):this.weaponType==="lotusSpear"?(this.playerSpear.group.visible=!0,this.bladeBaseAnchor=this.playerSpear.baseAnchor,this.bladeTipAnchor=this.playerSpear.tipAnchor):this.weaponType==="ironStaff"?(this.playerStaff.group.visible=!0,this.bladeBaseAnchor=this.playerStaff.baseAnchor,this.bladeTipAnchor=this.playerStaff.tipAnchor):this.weaponType==="shadowSickles"?(this.playerSickleR.group.visible=!0,this.playerSickleL.group.visible=!0,this.bladeBaseAnchor=this.playerSickleR.baseAnchor,this.bladeTipAnchor=this.playerSickleR.tipAnchor,this.offhandBaseAnchor=this.playerSickleL.baseAnchor,this.offhandTipAnchor=this.playerSickleL.tipAnchor):(this.weaponType="twinBlades",this.twinRight.group.visible=!0,this.twinLeft.group.visible=!0,this.bladeBaseAnchor=this.twinRight.baseAnchor,this.bladeTipAnchor=this.twinRight.tipAnchor,this.offhandBaseAnchor=this.twinLeft.baseAnchor,this.offhandTipAnchor=this.twinLeft.tipAnchor),this.weaponType)}toggleWeapon(){return this.setWeapon(this.weaponType==="twinBlades"?"odachi":"twinBlades")}get position(){return this.root.position}get isInvulnerable(){return this.isTransitioning||this.isDodging&&this.dodgeTimer<this.iframeDuration||this.attack&&this.attack.isExecution}getBladeBaseWorld(t=new R){return this.root.updateMatrixWorld(!0),this.bladeBaseAnchor.getWorldPosition(t)}getBladeTipWorld(t=new R){return this.root.updateMatrixWorld(!0),this.bladeTipAnchor.getWorldPosition(t)}hasOffhandBlade(){return!!(this.offhandBaseAnchor&&this.offhandTipAnchor)}getOffhandBladeBaseWorld(t=new R){return this.offhandBaseAnchor?(this.root.updateMatrixWorld(!0),this.offhandBaseAnchor.getWorldPosition(t)):t.copy(this.root.position)}getOffhandBladeTipWorld(t=new R){return this.offhandTipAnchor?(this.root.updateMatrixWorld(!0),this.offhandTipAnchor.getWorldPosition(t)):t.copy(this.root.position)}getCenterWorld(t=new R){return t.set(this.root.position.x,1.2*this.palette.scale,this.root.position.z)}startDodge(t){return this.isDodging||this.dodgeCooldown>0||this.isStaggered||this.hitstunTimer>0||this.isDead||this.attack&&this.attack.phase!=="recovery"?!1:(this.attack=null,this.isGuarding=!1,this.isDodging=!0,this.dodgeTimer=0,t&&t.lengthSq()>.001?this.dodgeDir.copy(t).setY(0).normalize():this.dodgeDir.set(Math.sin(this.facingYaw),0,Math.cos(this.facingYaw)).normalize(),this.facingYaw=Math.atan2(this.dodgeDir.x,this.dodgeDir.z),!0)}faceTarget(t,e,n=11){if(this.isDodging||this.isStaggered||this.isDead||this.attack&&this.attack.phase!=="windup")return;const i=t.x-this.root.position.x,s=t.z-this.root.position.z;if(i*i+s*s<1e-4)return;const a=Math.atan2(i,s),o=lo(this.facingYaw,a),l=1-Math.exp(-n*e);this.facingYaw+=o*l}update(t,{moveWorldDir:e=null,sprint:n=!1,lockTarget:i=null}={}){if(this.animTime+=t,this.dodgeCooldown>0&&(this.dodgeCooldown=Math.max(0,this.dodgeCooldown-t)),this.hitstunTimer>0&&(this.hitstunTimer=Math.max(0,this.hitstunTimer-t)),this.hitFlashTimer>0&&(this.hitFlashTimer=Math.max(0,this.hitFlashTimer-t)),this.deflectAnimTimer>0&&(this.deflectAnimTimer=Math.max(0,this.deflectAnimTimer-t)),this.phantomCritTimer>0&&(this.phantomCritTimer=Math.max(0,this.phantomCritTimer-t)),this.isStaggered?(this.staggerTimer-=t,this.staggerTimer<=0&&(this.isStaggered=!1,this.posture=this.maxPosture*.6)):this.isDead||(this.postureRegenDelay>0?this.postureRegenDelay=Math.max(0,this.postureRegenDelay-t):!this.isGuarding&&!this.attack&&this.posture<this.maxPosture&&(this.posture=Math.min(this.maxPosture,this.posture+this.postureRegenRate*t))),this.isDead||this.isStaggered||this.isTransitioning)this.velocity.lerp(new R,1-Math.exp(-12*t)),this.root.position.addScaledVector(this.velocity,t);else if(this.hitstunTimer>0)this.velocity.lerp(new R,1-Math.exp(-10*t)),this.root.position.addScaledVector(this.velocity,t);else if(this.isDodging){this.dodgeTimer+=t;const l=Math.min(1,this.dodgeTimer/this.dodgeDuration),c=Math.sin(l*Math.PI)*.7+(1-l)*.65;if(this.velocity.copy(this.dodgeDir).multiplyScalar(this.dodgeSpeed*c),this.root.position.addScaledVector(this.velocity,t),this.dodgeTimer>=this.dodgeDuration){this.isDodging=!1;const h=this.classModifiers?this.classModifiers.dodgeCdMult:1,u=this.progModifiers?this.progModifiers.dodgeCdMult:1;this.dodgeCooldown=.16*h*u}}else if(this.attack){const l=this.attack;let c=0;l.phase==="windup"&&l.timer>l.windup*.55?c=l.lungeSpeed*.55:l.phase==="active"&&(c=l.lungeSpeed);const h=Math.sin(this.facingYaw),u=Math.cos(this.facingYaw);this.velocity.set(h*c,0,u*c),this.root.position.addScaledVector(this.velocity,t)}else{const l=new R;if(e&&e.lengthSq()>.001){const u=this.isGuarding?this.walkSpeed*.45:n?this.sprintSpeed:this.walkSpeed;l.copy(e).setY(0).normalize().multiplyScalar(u)}const c=l.lengthSq()>.01?14:16,h=1-Math.exp(-c*t);this.velocity.lerp(l,h),this.root.position.addScaledVector(this.velocity,t)}if(i)this.faceTarget(i,t,this.role==="player"?12:7.5);else if(!this.isDodging&&!this.attack&&e&&e.lengthSq()>.01){const l=Math.atan2(e.x,e.z),c=lo(this.facingYaw,l);this.facingYaw+=c*(1-Math.exp(-10*t))}const s=lo(this._prevYaw,this.facingYaw);this._yawVel=et.lerp(this._yawVel,s/Math.max(.001,t),.35),this._prevYaw=this.facingYaw,this.root.rotation.y=this.facingYaw;const a=Math.sin(this.facingYaw),o=Math.cos(this.facingYaw);this.localMoveZ=this.velocity.x*a+this.velocity.z*o,this.localMoveX=this.velocity.x*o-this.velocity.z*a,this._updateAnimation(t,n),this._updateFlowingCloth(),this._updateExternalRig(t),this._updateStatusVisuals()}_updateFlowingCloth(){const t=Math.hypot(this.velocity.x,this.velocity.z),e=this.isDodging?.65:0,n=et.clamp(this._yawVel*.08+this.upperChest.rotation.y*.35,-.55,.55);for(let i=0;i<this.scarfSegments.length;i++){const s=this.scarfSegments[i],a=Math.sin(this.animTime*6.5-i*.85)*(.14+i*.05),o=Math.cos(this.animTime*4.5-i*.7)*.12,l=(i===0?.44:.15)+t*.08+e*.38;s.rotation.x=Math.min(1.4,l+a),s.rotation.z=o-this.localMoveX*.045-n*(.5+i*.2)}for(let i=0;i<this.cloakPanels.length;i++){const s=this.cloakPanels[i];s.rotation.x=.24+Math.sin(this.animTime*3.8+i*1.1)*.1+t*.058,s.rotation.z=(i-1)*.12+Math.cos(this.animTime*2.9+i)*.06-n*.4}for(let i=0;i<this.ribbons.length;i++)this.ribbons[i].rotation.x=.52+Math.sin(this.animTime*5.8+i*1.4)*.18+t*.065,this.ribbons[i].rotation.z=Math.cos(this.animTime*3.8+i*1.7)*.16-n*.55}_updateExternalRig(t){if(!this.externalRig)return;const e=Math.hypot(this.velocity.x,this.velocity.z);let n="idle";this.isDead?n="death":this.isStaggered?n="stagger":this.hitstunTimer>0?n="hitstun":this.isDodging?n="dodge":this.attack?n=this.attack.isHeavy?"heavy":"light":this.isGuarding?n="guard":e>.35&&(n="move"),this.externalRig.playState(n),this.externalRig.update(t)}_updateAnimation(t,e){const n=Math.hypot(this.velocity.x,this.velocity.z),i=Math.min(1,n/this.walkSpeed),s=e&&!this.isGuarding&&n>this.walkSpeed*.85?1:0,a=Math.sin(this.animTime*2.6),o=1-Math.exp(-16*t);if(this.role==="boss"&&this.phase>=2){const w=.65+.35*Math.sin(this.animTime*6.5);this.bladeMat.emissive.setHex(15221278),this.bladeMat.emissiveIntensity=w}else if(this.role==="player"&&this.heavyChargeProgress>.2)this.bladeMat.emissive.setHex(16761415),this.bladeMat.emissiveIntensity=.65+this.heavyChargeProgress*1.45;else if(this.role==="player"&&this.weaponUpgradeLevel>=5){const w=.65+.25*Math.sin(this.animTime*5.2);this.bladeMat.emissive.setHex(15774264),this.bladeMat.emissiveIntensity=w}else this.role==="player"&&this.weaponUpgradeLevel>=3?(this.bladeMat.emissive.setHex(13187627),this.bladeMat.emissiveIntensity=.38):(this.bladeMat.emissive.setHex(790036),this.bladeMat.emissiveIntensity=.12);if(this.offhandWeapon.rotation.set(Math.PI*.44,0,0),this.rightArm.hand.rotation.set(0,0,0),this.leftArm.hand.rotation.set(0,0,0),this.isTransitioning){const w=1-this.transitionTimer/Math.max(.01,this.transitionDuration);this.pelvis.rotation.set(0,0,0),w<.48?(this.body.position.y=et.lerp(this.body.position.y,-.34,o),this.lowerSpine.rotation.set(.32,0,0),this.upperChest.rotation.set(.28,0,0),this.neck.rotation.set(.25,0,0),this.rightArm.shoulder.rotation.set(-.6,0,-.4),this.leftArm.shoulder.rotation.set(-.6,0,.4)):(this.body.position.y=et.lerp(this.body.position.y,.08,o),this.lowerSpine.rotation.set(-.14,0,0),this.upperChest.rotation.set(-.22,0,0),this.neck.rotation.set(-.2,0,0),this.rightArm.shoulder.rotation.set(-2.7,0,-.35),this.rightArm.forearm.rotation.set(-.2,0,0),this.leftArm.shoulder.rotation.set(-1.95,0,.55),this.bladeMat.emissive.setHex(16730656),this.bladeMat.emissiveIntensity=2);return}if(this.isDead){this.body.position.y=et.lerp(this.body.position.y,-.78,o),this.body.rotation.x=et.lerp(this.body.rotation.x,1.38,o),this.upperChest.rotation.set(.2,0,0);return}if(this.isStaggered){this.body.position.y=et.lerp(this.body.position.y,-.36,o),this.body.rotation.x=et.lerp(this.body.rotation.x,.1,o),this.pelvis.position.y=.94,this.pelvis.rotation.set(0,.12,0),this.lowerSpine.rotation.set(.24,0,0),this.upperChest.rotation.set(.28+a*.04,.08,0),this.neck.rotation.set(.35,-.1,0),this.leftLeg.hip.rotation.set(-1.18,0,0),this.leftLeg.shin.rotation.x=1.65,this.leftLeg.foot.rotation.x=-.35,this.rightLeg.hip.rotation.set(.45,0,0),this.rightLeg.shin.rotation.x=1.28,this.rightLeg.foot.rotation.x=.45,this.rightArm.shoulder.rotation.set(.28,0,-.35),this.rightArm.forearm.rotation.set(-.2,0,0),this.leftArm.shoulder.rotation.set(-.4,0,.25),this.leftArm.forearm.rotation.set(-.7,0,0),this.weapon.rotation.set(Math.PI*.44,0,0);return}if(this.isDodging){const w=Math.min(1,this.dodgeTimer/this.dodgeDuration);this.body.position.y=Math.sin(w*Math.PI)*.16,this.body.rotation.x=w*Math.PI*2,this.pelvis.rotation.set(0,0,0),this.lowerSpine.rotation.set(.3,0,0),this.upperChest.rotation.set(.35,0,0),this.leftLeg.hip.rotation.set(-.95,0,0),this.leftLeg.shin.rotation.x=1.45,this.rightLeg.hip.rotation.set(-.72,0,0),this.rightLeg.shin.rotation.x=1.35,this.leftArm.shoulder.rotation.set(-.85,0,.22),this.rightArm.shoulder.rotation.set(-.65,0,-.22);return}if(this.body.rotation.x=et.lerp(this.body.rotation.x,0,o),this.body.rotation.y=et.lerp(this.body.rotation.y,0,o),this.body.position.y=et.lerp(this.body.position.y,0,o),this.hitstunTimer>0){this.pelvis.rotation.set(-.08,.15,0),this.lowerSpine.rotation.set(-.18,.1,-.08),this.upperChest.rotation.set(-.26,.16,-.12),this.neck.rotation.set(-.42,-.15,0),this.rightArm.shoulder.rotation.set(-.18,0,-.65),this.leftArm.shoulder.rotation.set(-.22,0,.65);return}if(this.attack){this._animateAttackPose(this.attack);return}if(this.deflectAnimTimer>0){const w=this.deflectAnimTimer/.22;this.pelvis.rotation.set(0,-.45,0),this.lowerSpine.rotation.set(.08,.22,0),this.upperChest.rotation.set(.1,.35+w*.35,0),this.neck.rotation.set(0,-.45,0),this.rightArm.shoulder.rotation.set(-1.35,.75+w*.45,.45),this.rightArm.forearm.rotation.set(-.55,0,.25),this.weapon.rotation.set(Math.PI*.28,0,.45),this.leftArm.shoulder.rotation.set(-.85,-.35,-.3);return}n>.15&&(this.gaitPhase+=t*(6.4+n*1.18));const l=Math.sin(this.gaitPhase)*i,c=Math.sin(this.gaitPhase+Math.PI)*i,h=Math.max(0,Math.cos(this.gaitPhase))*i,u=Math.max(0,-Math.cos(this.gaitPhase))*i,d=Math.abs(Math.cos(this.gaitPhase))*.062*i,f=1-Math.min(1,i*1.3),m=this.isGuarding?.84:.88+i*.04;this.pelvis.position.y=m+a*.015+d;const _=.08+this.localMoveZ/this.sprintSpeed*(.2+s*.22),g=-(this.localMoveX/this.sprintSpeed)*.18-et.clamp(this._yawVel*.035,-.18,.18),p=this.isGuarding?-.48:-.58*f;this.pelvis.rotation.y=et.lerp(this.pelvis.rotation.y,p,o),this.pelvis.rotation.x=et.lerp(this.pelvis.rotation.x,.05*f,o),this.pelvis.rotation.z=et.lerp(this.pelvis.rotation.z,g*.45,o);const v=-p*.65-l*.18;this.lowerSpine.rotation.x=et.lerp(this.lowerSpine.rotation.x,_*.5,o),this.lowerSpine.rotation.y=et.lerp(this.lowerSpine.rotation.y,v*.45,o),this.lowerSpine.rotation.z=et.lerp(this.lowerSpine.rotation.z,g*.6,o),this.upperChest.rotation.x=et.lerp(this.upperChest.rotation.x,_*.55+a*.025,o),this.upperChest.rotation.y=et.lerp(this.upperChest.rotation.y,v*.55,o),this.upperChest.rotation.z=et.lerp(this.upperChest.rotation.z,g*.35,o);const y=this.pelvis.rotation.y+this.lowerSpine.rotation.y+this.upperChest.rotation.y;this.neck.rotation.y=et.lerp(this.neck.rotation.y,-y*.9,o),this.neck.rotation.x=et.lerp(this.neck.rotation.x,-_*.65,o);const x=.62+s*.28;this.leftLeg.hip.rotation.x=-.34*f+l*x,this.leftLeg.hip.rotation.z=.14*f,this.leftLeg.shin.rotation.x=.46*f+Math.max(0,-l)*.72+h*.35,this.leftLeg.foot.rotation.x=-.1*f+Math.max(0,l)*.28,this.leftLeg.foot.rotation.y=.24*f,this.rightLeg.hip.rotation.x=.32*f+c*x,this.rightLeg.hip.rotation.z=-.14*f,this.rightLeg.shin.rotation.x=.38*f+Math.max(0,-c)*.72+u*.35,this.rightLeg.foot.rotation.x=.22*f+Math.max(0,c)*.28,this.rightLeg.foot.rotation.y=-.28*f,this.isGuarding?(this.rightArm.shoulder.rotation.set(-1.12,.42,.58),this.rightArm.forearm.rotation.set(-.98,0,.42),this.weapon.rotation.set(Math.PI*.18,0,.62),this.leftArm.shoulder.rotation.set(-.98,-.35,-.35),this.leftArm.forearm.rotation.set(-1.12,0,0),this.offhandWeapon.rotation.set(Math.PI*.22,0,-.58)):this.weaponType==="odachi"?(this.rightArm.shoulder.rotation.set(-.68+c*.2+a*.03,.28,-.12),this.rightArm.forearm.rotation.set(-.82+a*.03,0,0),this.weapon.rotation.set(Math.PI*.32,0,.16),this.leftArm.shoulder.rotation.set(-.74+l*.16,-.56,.36),this.leftArm.forearm.rotation.set(-.96,0,0)):this.weaponType==="lotusSpear"||this.weaponType==="spear"?(this.rightArm.shoulder.rotation.set(.18+c*.2,.12,-.25),this.rightArm.forearm.rotation.set(-1.05+a*.03,0,0),this.weapon.rotation.set(Math.PI*.48,0,.08),this.leftArm.shoulder.rotation.set(-.95+l*.16,-.42,.25),this.leftArm.forearm.rotation.set(-.55,0,0)):this.weaponType==="ironStaff"||this.weaponType==="staff"?(this.rightArm.shoulder.rotation.set(-.55+c*.18,.25,-.28),this.rightArm.forearm.rotation.set(-.92+a*.03,0,0),this.weapon.rotation.set(Math.PI*.28,0,.34),this.leftArm.shoulder.rotation.set(-.92+l*.18,-.45,.38),this.leftArm.forearm.rotation.set(-.88,0,0)):(this.rightArm.shoulder.rotation.set(-.42+c*.32+a*.03,.1,-.24),this.rightArm.forearm.rotation.set(-.62+a*.03,0,0),this.weapon.rotation.set(Math.PI*.44,0,0),this.leftArm.shoulder.rotation.set(-.36+l*.34-a*.03,-.1,.28),this.leftArm.forearm.rotation.set(-.68,0,0),this.offhandWeapon.rotation.set(Math.PI*.46,0,0))}_animateAttackPose(t){let e=0,n=0,i=0,s=0,a=0;if(t.phase==="windup"){const h=t.timer/Math.max(.01,t.windup),u=Math.sin(h*Math.PI*.5);if(e=-.35*u,n=-.5*u,i=-.62*u,s=-.38*u,a=-.22*u,t.flashType==="blue")this.bladeMat.emissive.setHex(39423),this.bladeMat.emissiveIntensity=1.4+h*1.6;else if(t.flashType==="red")this.bladeMat.emissive.setHex(16718372),this.bladeMat.emissiveIntensity=1.5+h*1.7;else{const d=this.role==="boss"?15116334:15085110;this.bladeMat.emissive.setHex(d),this.bladeMat.emissiveIntensity=.55+h*.9}}else if(t.phase==="active"){const h=(t.timer-t.windup)/Math.max(.01,t.activeEnd-t.windup);e=et.lerp(-.35,1,ps(Math.min(1,h*1.4))),n=et.lerp(-.5,1.08,ps(Math.min(1,h*1.18))),i=et.lerp(-.62,1.12,ps(Math.min(1,h*1.05))),s=et.lerp(-.32,.24,ps(h)),a=ps(h),t.flashType==="blue"?(this.bladeMat.emissive.setHex(39423),this.bladeMat.emissiveIntensity=1.8):t.flashType==="red"&&(this.bladeMat.emissive.setHex(16718372),this.bladeMat.emissiveIntensity=1.9)}else{const h=(t.timer-t.activeEnd)/Math.max(.01,t.duration-t.activeEnd),u=ps(h);e=et.lerp(1,.35,u),n=et.lerp(1.08,.32,u),i=et.lerp(1.12,.3,u),s=et.lerp(.24,0,u),a=et.lerp(1,.25,u)}const o=(e+.5)/1.5,l=(n+.6)/1.7,c=(i+.65)/1.8;this.pelvis.position.y=.88-Math.max(0,a)*.11,this.leftLeg.hip.rotation.set(-.32-a*.42,0,.14),this.leftLeg.shin.rotation.x=.44+Math.max(0,a)*.46,this.leftLeg.foot.rotation.x=-.14,this.rightLeg.hip.rotation.set(.28+a*.38,0,-.14),this.rightLeg.shin.rotation.x=.32+Math.max(0,-a)*.35,this.rightLeg.foot.rotation.x=.25+Math.max(0,a)*.25,t.style==="slashRightToLeft"?(this.pelvis.rotation.set(.08,et.lerp(-.65,.55,o),0),this.lowerSpine.rotation.set(.12,et.lerp(-.35,.42,l),0),this.upperChest.rotation.set(.16,et.lerp(-.45,.58,l),0),this.neck.rotation.set(-.14,-(this.pelvis.rotation.y+this.upperChest.rotation.y)*.7,0),this.rightArm.shoulder.rotation.set(-1.38,et.lerp(-1.15,1.32,c),-.55),this.rightArm.forearm.rotation.set(-.22,0,0),this.rightArm.hand.rotation.y=s,this.weapon.rotation.set(Math.PI*.48,0,-.35),this.leftArm.shoulder.rotation.set(et.lerp(-.5,.42,c),-.35,.55),this.leftArm.forearm.rotation.set(-.55,0,0)):t.style==="slashLeftToRight"?(this.pelvis.rotation.set(.08,et.lerp(.62,-.58,o),0),this.lowerSpine.rotation.set(.12,et.lerp(.35,-.4,l),0),this.upperChest.rotation.set(.16,et.lerp(.45,-.55,l),0),this.neck.rotation.set(-.14,-(this.pelvis.rotation.y+this.upperChest.rotation.y)*.7,0),this.rightArm.shoulder.rotation.set(-1.26,et.lerp(1.25,-1.12,c),.35),this.rightArm.forearm.rotation.set(-.24,0,0),this.rightArm.hand.rotation.y=-s,this.weapon.rotation.set(Math.PI*.48,0,.45),this.leftArm.shoulder.rotation.set(-1.2,et.lerp(-.95,1.15,c),.45),this.leftArm.forearm.rotation.set(-.25,0,0)):t.style==="twinCross"?(this.pelvis.rotation.set(.14,0,0),this.lowerSpine.rotation.set(.16,0,0),this.upperChest.rotation.set(.22,0,0),this.neck.rotation.set(-.22,0,0),this.rightArm.shoulder.rotation.set(-1.38,et.lerp(.95,-1.15,c),-.35),this.rightArm.forearm.rotation.set(-.18,0,0),this.leftArm.shoulder.rotation.set(-1.38,et.lerp(-.95,1.15,c),.35),this.leftArm.forearm.rotation.set(-.18,0,0),this.weapon.rotation.set(Math.PI*.48,0,.25),this.offhandWeapon.rotation.set(Math.PI*.48,0,-.25)):t.style==="spinFinisher"||t.style==="blueBrutal"?(this.body.rotation.y=Math.max(0,l)*Math.PI*2,this.pelvis.rotation.set(.12,.2,0),this.lowerSpine.rotation.set(.16,.15,0),this.upperChest.rotation.set(.22,.28,0),this.neck.rotation.set(-.15,-.25,0),this.rightArm.shoulder.rotation.set(-1.45,.4,-.98),this.rightArm.forearm.rotation.set(-.15,0,0),this.weapon.rotation.set(Math.PI*.5,0,-.2),this.leftArm.shoulder.rotation.set(-1.35,-.4,.98),this.leftArm.forearm.rotation.set(-.15,0,0)):t.style==="heavyCleave"||t.style==="redKiller"?(this.pelvis.rotation.set(et.lerp(-.14,.22,o),0,0),this.lowerSpine.rotation.set(et.lerp(-.18,.28,l),0,0),this.upperChest.rotation.set(et.lerp(-.24,.38,l),.12,0),this.neck.rotation.set(et.lerp(.18,-.26,l),0,0),this.rightArm.shoulder.rotation.set(et.lerp(-2.95,-.25,c),.1,-.15),this.rightArm.forearm.rotation.set(et.lerp(-.55,-.12,c),0,0),this.rightArm.hand.rotation.x=s,this.weapon.rotation.set(Math.PI*.46,0,0),this.leftArm.shoulder.rotation.set(et.lerp(-2.65,-.28,c),-.2,.15),this.leftArm.forearm.rotation.set(-.35,0,0)):t.style==="switchStrike"?(this.pelvis.rotation.set(.1,et.lerp(-.7,.72,o),0),this.lowerSpine.rotation.set(.14,et.lerp(-.35,.45,l),0),this.upperChest.rotation.set(.18,et.lerp(-.45,.55,l),0),this.rightArm.shoulder.rotation.set(-1.42,et.lerp(-1.25,1.4,c),-.4),this.rightArm.forearm.rotation.set(-.18,0,0),this.weapon.rotation.set(Math.PI*.5,0,-.2),this.leftArm.shoulder.rotation.set(-1.1,et.lerp(.8,-.8,c),.5)):t.style==="execution"&&(this.pelvis.rotation.set(.16,et.lerp(-.55,.5,o),0),this.lowerSpine.rotation.set(.18,et.lerp(-.25,.32,l),0),this.upperChest.rotation.set(.24,et.lerp(-.35,.45,l),0),this.neck.rotation.set(-.22,-(this.pelvis.rotation.y+this.upperChest.rotation.y)*.7,0),this.rightArm.shoulder.rotation.set(-1.52,et.lerp(-.35,.85,c),-.25),this.rightArm.forearm.rotation.set(et.lerp(-1.1,-.06,c),0,0),this.weapon.rotation.set(Math.PI*.52,0,0),this.leftArm.shoulder.rotation.set(-.65,-.35,.58))}_updateStatusVisuals(){if(this.hitFlashTimer>0)for(const t of this._iframeMaterials)t.emissive.setHex(14690352),t.emissiveIntensity=1;else if(this.attack&&this.attack.phase==="windup"&&this.attack.flashType==="blue"){const t=.65+.35*Math.sin(this.animTime*28);for(const e of this._iframeMaterials)e.emissive.setHex(35071),e.emissiveIntensity=.55*t;this._statusRingMat.color.setHex(39423),this._statusRingMat.opacity=.85*t,this._statusRing.scale.setScalar(1.35+t*.2),this._staggerCrest.visible=!1;return}else if(this.attack&&this.attack.phase==="windup"&&this.attack.flashType==="red"){const t=.65+.35*Math.sin(this.animTime*24);for(const e of this._iframeMaterials)e.emissive.setHex(16718372),e.emissiveIntensity=.6*t;this._statusRingMat.color.setHex(16718372),this._statusRingMat.opacity=.88*t,this._statusRing.scale.setScalar(1.4+t*.25),this._staggerCrest.visible=!1;return}else if(this.isInvulnerable&&this.isDodging){const t=this.dodgeTimer/this.dodgeDuration,e=Math.sin(t*Math.PI);for(const n of this._iframeMaterials)n.emissive.setHex(this.palette.iframeGlow),n.emissiveIntensity=.55+e*.65;this._statusRingMat.color.setHex(this.palette.iframeGlow),this._statusRingMat.opacity=e*.82,this._statusRing.scale.setScalar(.85+t*.75),this._staggerCrest.visible=!1;return}else if(this.isStaggered){const t=.5+.5*Math.sin(this.animTime*10);for(const e of this._iframeMaterials)e.emissive.setHex(this.palette.staggerColor),e.emissiveIntensity=.35+t*.45;this._statusRingMat.color.setHex(this.palette.staggerColor),this._statusRingMat.opacity=.6+t*.35,this._statusRing.scale.setScalar(1.25+t*.25),this._staggerCrest.visible=!0,this._staggerCrest.rotation.y=this.animTime*3.5,this._staggerCrest.position.y=1.45+Math.sin(this.animTime*6)*.08,this._staggerCrestMat.opacity=.8+t*.2;return}else for(const t of this._iframeMaterials)t.emissive.setHex(0),t.emissiveIntensity=0;this._statusRingMat.opacity=0,this._staggerCrest.visible=!1}clampToArena(t){const e=t-this.radius,n=this.root.position.x**2+this.root.position.z**2;if(n>e*e){const i=Math.sqrt(n);this.root.position.x=this.root.position.x/i*e,this.root.position.z=this.root.position.z/i*e}}resolveSeparation(t){const e=this.root.position.x-t.root.position.x,n=this.root.position.z-t.root.position.z,i=this.radius+t.radius+.35,s=e*e+n*n;if(s<i*i&&s>1e-5){const a=Math.sqrt(s),o=(i-a)*.5,l=e/a,c=n/a;this.root.position.x+=l*o,this.root.position.z+=c*o,t.root.position.x-=l*o,t.root.position.z-=c*o}}}const Kx=[{id:"kurogane",name:"KUROGANE, THE RAIN-FORGED",shortName:"KUROGANE",seal:"黒鉄",phase2Title:"PHASE II · ASHEN BLADE",phase2Sub:"CRIMSON INK AWAKENING",landmarkName:"Misty Courtyard Ruins",spawn:{x:0,z:-52},arenaCenter:{x:0,z:-48},arenaRadius:15,engageRadius:21,leashRadius:31,maxHp:280,maxPosture:130,scale:1.18,shoulderHalfWidth:.28,accent:14394171,eyeGlow:16761925,trailColor:14394171,phase2TrailColor:16732710,weaponArchetype:"odachi"},{id:"vermilion",name:"LADY VERMILION, LOTUS SPEARMAN",shortName:"LADY VERMILION",seal:"紅蓮",phase2Title:"PHASE II · CRIMSON LOTUS",phase2Sub:"PETALS OF THE WHIRLWIND",landmarkName:"Autumn Bamboo Crossing",spawn:{x:50,z:14},arenaCenter:{x:50,z:14},arenaRadius:14.5,engageRadius:20,leashRadius:30,maxHp:250,maxPosture:120,scale:1.07,shoulderHalfWidth:.22,accent:15086907,eyeGlow:16735844,trailColor:15086907,phase2TrailColor:16744512,weaponArchetype:"spear"},{id:"zenko",name:"MASTER ZENKŌ, MOUNTAIN HERMIT",shortName:"MASTER ZENKŌ",seal:"禅剛",phase2Title:"PHASE II · STONE LOTUS",phase2Sub:"UNSHAKABLE PEAK",landmarkName:"Shan Shui Mountain Summit",spawn:{x:-52,z:-12},arenaCenter:{x:-52,z:-12},arenaRadius:13.5,engageRadius:19,leashRadius:29,maxHp:320,maxPosture:150,scale:1.16,shoulderHalfWidth:.26,accent:12757080,eyeGlow:16769146,trailColor:12098638,phase2TrailColor:15235630,weaponArchetype:"staff"},{id:"kageyama",name:"KAGEYAMA, MIRAGE ASSASSIN",shortName:"KAGEYAMA",seal:"影山",phase2Title:"PHASE II · PHANTOM VEIL",phase2Sub:"BLADES OF THE SHADOW GORGE",landmarkName:"Shadow River Gorge",spawn:{x:-42,z:28},arenaCenter:{x:-42,z:28},arenaRadius:14,engageRadius:20,leashRadius:30,maxHp:240,maxPosture:115,scale:1.05,shoulderHalfWidth:.22,accent:4946175,eyeGlow:7387391,trailColor:4946175,phase2TrailColor:10178047,weaponArchetype:"sickles"}],ol=150,jx={vitality:{id:"vitality",name:"VITALITY",summary:"+25 Max HP · Faster shrine recovery"},spirit:{id:"spirit",name:"SPIRIT",summary:"+20 Max Sha-Chi · Faster posture regen"},might:{id:"might",name:"MIGHT",summary:"+4.5% Weapon ATK · +3.5% Posture Break"},agility:{id:"agility",name:"AGILITY",summary:"-3% Dodge CD · +Speed · +Parry/Dodge grace"}},er=[{id:"blade",name:"WAY OF THE BLADE",color:"#e6323a",nodes:[{id:"blade_keen",name:"Keen Edge",desc:"+12% Basic Attack combo speed and damage.",requires:null},{id:"blade_switch",name:"Flowing Switch",desc:"Mid-combo Switch-Strike deals +35% damage and triggers an instant ink-slash wave.",requires:"blade_keen"},{id:"blade_finisher",name:"Crimson Finisher",desc:"Final hit of any light or heavy combo restores 10% Max HP and deals +35% posture damage.",requires:"blade_switch"},{id:"blade_severance",name:"Sovereign Severance",desc:"Heavy attacks (F / Hold LMB) launch a forward crescent ink-blade energy wave.",requires:"blade_finisher"}]},{id:"ghost",name:"PHANTOM GHOSTSTEP",color:"#2ea2ff",nodes:[{id:"ghost_reflex",name:"Shadow Reflex",desc:"Widens Deflect and Perfect Dodge timing windows by +35ms.",requires:null},{id:"ghost_mirage",name:"Mirage Afterimage",desc:"Ghoststep and Perfect Dodge leave an exploding ink decoy that damages & staggers the attacker.",requires:"ghost_reflex"},{id:"ghost_siphon",name:"Spirit Siphon",desc:"Successful Deflects, Ghoststeps, and Perfect Dodges restore 8% HP and grant +25 Spirit Ink.",requires:"ghost_mirage"},{id:"ghost_execution",name:"Phantom Execution",desc:"Counter-attacks immediately after Ghoststep or Perfect Dodge deal guaranteed 1.6x critical damage.",requires:"ghost_siphon"}]},{id:"iron",name:"IRON POSTURE",color:"#e6b347",nodes:[{id:"iron_stance",name:"Unshakeable Stance",desc:"Reduces Sha-Chi posture damage taken while guarding (RMB) by 25%.",requires:null},{id:"iron_rebound",name:"Rebounding Steel",desc:"Timely Deflects deal +40% bonus posture damage to the boss Sha-Chi bar.",requires:"iron_stance"},{id:"iron_resilience",name:"Mountain Resilience",desc:"Grants poise (hyper-armor) during Heavy Attack windups so light hits do not interrupt your swing.",requires:"iron_rebound"},{id:"iron_earthshatter",name:"Earthshatter Counter",desc:"Breaking a boss Sha-Chi bar unleashes a golden shockwave and boosts Execution ([E]) damage by +30%.",requires:"iron_resilience"}]}],Mu={};er.forEach(r=>{r.nodes.forEach(t=>{Mu[t.id]={...t,branchId:r.id}})});function $x(r){return Math.round(120+(r-1)*85+Math.pow(r-1,1.35)*35)}class Zx{constructor({onLevelUp:t=null,onChange:e=null}={}){this.onLevelUp=t,this.onChange=e,this.state=this.createDefaultState()}createDefaultState(){return{level:1,xp:0,attributePoints:0,skillPoints:0,attributes:{vitality:0,spirit:0,might:0,agility:0},unlockedSkills:[],firstKillBossIds:[]}}exportState(){return{level:this.state.level,xp:this.state.xp,attributePoints:this.state.attributePoints,skillPoints:this.state.skillPoints,attributes:{...this.state.attributes},unlockedSkills:[...this.state.unlockedSkills],firstKillBossIds:[...this.state.firstKillBossIds]}}loadState(t){const e=this.createDefaultState();!t||typeof t!="object"?this.state=e:this.state={level:Math.max(1,Number(t.level)||1),xp:Math.max(0,Number(t.xp)||0),attributePoints:Math.max(0,Number(t.attributePoints)||0),skillPoints:Math.max(0,Number(t.skillPoints)||0),attributes:{vitality:Math.max(0,Number(t.attributes?.vitality)||0),spirit:Math.max(0,Number(t.attributes?.spirit)||0),might:Math.max(0,Number(t.attributes?.might)||0),agility:Math.max(0,Number(t.attributes?.agility)||0)},unlockedSkills:Array.isArray(t.unlockedSkills)?[...t.unlockedSkills]:[],firstKillBossIds:Array.isArray(t.firstKillBossIds)?[...t.firstKillBossIds]:[]},this._emitChange()}_emitChange(){this.onChange&&this.onChange(this.state)}getXpNeeded(){return $x(this.state.level)}getUnspentTotal(){return this.state.attributePoints+this.state.skillPoints}addXp(t){if(!t||t<=0)return!1;this.state.xp+=Math.round(t);let e=!1;for(;this.state.xp>=this.getXpNeeded();)this.state.xp-=this.getXpNeeded(),this.state.level+=1,this.state.attributePoints+=1,this.state.skillPoints+=1,e=!0;return this._emitChange(),e&&this.onLevelUp&&this.onLevelUp(this.state.level),e}awardBossDefeat(t){const e=!this.state.firstKillBossIds.includes(t);e&&(this.state.firstKillBossIds.push(t),this.state.skillPoints+=1);const n=e?220:120;return this.addXp(n),{xpGain:n,skillScroll:e}}spendAttribute(t){return this.state.attributePoints<=0||!(t in this.state.attributes)?!1:(this.state.attributePoints-=1,this.state.attributes[t]+=1,this._emitChange(),!0)}hasSkill(t){return this.state.unlockedSkills.includes(t)}canUnlockSkill(t){const e=Mu[t];return!(!e||this.hasSkill(t)||this.state.skillPoints<=0||e.requires&&!this.hasSkill(e.requires))}unlockSkill(t){return this.canUnlockSkill(t)?(this.state.skillPoints-=1,this.state.unlockedSkills.push(t),this._emitChange(),!0):!1}canRespec(t){const e=Object.values(this.state.attributes).reduce((i,s)=>i+s,0),n=this.state.unlockedSkills.length;return e+n===0?!1:!!(t&&t.state.spiritInk>=ol)}respec(t){if(!this.canRespec(t))return!1;t.state.spiritInk-=ol,t.save();const e=Object.values(this.state.attributes).reduce((i,s)=>i+s,0),n=this.state.unlockedSkills.length;return this.state.attributePoints+=e,this.state.skillPoints+=n,this.state.attributes={vitality:0,spirit:0,might:0,agility:0},this.state.unlockedSkills=[],this._emitChange(),!0}getComputedModifiers(){const t=this.state.attributes;return{bonusHp:t.vitality*25,bonusPosture:t.spirit*20,bonusPostureRegen:t.spirit*1.5,atkMult:1+t.might*.045,postureBreakMult:1+t.might*.035,dodgeCdMult:Math.max(.45,1-t.agility*.03),speedMult:1+t.agility*.018,agilityGraceSec:t.agility*.004,reflexBonusSec:this.hasSkill("ghost_reflex")?.035:0}}}const Jx="inkblade_save_slot_",mh="inkblade_active_slot",Qx="inkblade_character_v1",tv="inkblade_inventory_v1",ev="inkblade_slain_bosses_v1";class nv{constructor(){this.activeSlot=this._loadActiveSlotIndex(),this._migrateLegacyIntoSlot1()}_loadActiveSlotIndex(){try{const t=Number(localStorage.getItem(mh));return t>=1&&t<=3?t:1}catch{return 1}}_slotKey(t){return`${Jx}${t}`}_migrateLegacyIntoSlot1(){try{if(localStorage.getItem(this._slotKey(1)))return;const t=localStorage.getItem(Qx),e=localStorage.getItem(tv),n=localStorage.getItem(ev);if(!t&&!e&&!n)return;const i={version:1,slot:1,updatedAt:Date.now(),character:t?JSON.parse(t):null,inventory:e?JSON.parse(e):null,slainBossIds:n?JSON.parse(n):[],progression:null};localStorage.setItem(this._slotKey(1),JSON.stringify(i))}catch{}}setActiveSlot(t){if(!(t<1||t>3)){this.activeSlot=t;try{localStorage.setItem(mh,String(t))}catch{}}}readSlot(t){try{const e=localStorage.getItem(this._slotKey(t));return e?JSON.parse(e):null}catch{return null}}saveSlot(t,e){const n={version:1,slot:t,updatedAt:Date.now(),character:e.character||null,progression:e.progression||null,inventory:e.inventory||null,slainBossIds:Array.isArray(e.slainBossIds)?[...e.slainBossIds]:[]};try{localStorage.setItem(this._slotKey(t),JSON.stringify(n))}catch{}return n}saveActive(t){return this.saveSlot(this.activeSlot,t)}deleteSlot(t){try{localStorage.removeItem(this._slotKey(t))}catch{}}getSlotSummaries(){return[1,2,3].map(t=>{const e=this.readSlot(t);if(!e)return{slot:t,empty:!0,active:t===this.activeSlot};const n=e.character?.classId||"shadowRonin",i=(rr[n]||rr.shadowRonin).name,s=e.progression?.level||1,a=Array.isArray(e.slainBossIds)?e.slainBossIds.length:0,o=Array.isArray(e.inventory?.unlockedWeapons)?e.inventory.unlockedWeapons.length:2;return{slot:t,empty:!1,active:t===this.activeSlot,className:i,level:s,bossesSlain:a,weaponsCount:o,updatedAt:e.updatedAt||Date.now()}})}exportSlotJson(t){const e=this.readSlot(t)||{version:1,slot:t,updatedAt:Date.now(),character:null,progression:null,inventory:null,slainBossIds:[]},n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(n),s=document.createElement("a");s.href=i,s.download=`inkblade-slot-${t}.json`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(i)}importSlotJson(t,e){try{const n=JSON.parse(e);return!n||typeof n!="object"?!1:(this.saveSlot(t,n),!0)}catch{return!1}}}const iv=et.degToRad(-12),sv=et.degToRad(58);class rv{constructor(t){this.baseFov=46,this.camera=new Ke(this.baseFov,t,.1,240),this.isLockedOn=!1,this.targetFreeYaw=Math.PI,this.targetFreePitch=.26,this.freeYaw=Math.PI,this.freePitch=.26,this.lockNudgeX=0,this.lockNudgeY=0,this._orbitDir=new R(0,0,-1),this._currentPos=new R(0,4,28),this._currentLookAt=new R(0,1.5,20),this._tempToBoss=new R,this._tempRight=new R,this._tempDesiredPos=new R,this._tempDesiredLook=new R,this._shakeOffset=new R,this._up=new R(0,1,0),this.trauma=0,this.shakeTime=0,this.execZoomTimer=0,this.execZoomDuration=.65,this.creatorAngle=.35,this.initialized=!1}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}setLockedOn(t){if(this.isLockedOn!==t&&(this.isLockedOn=t,this.lockNudgeX=0,this.lockNudgeY=0,!t)){const e=Math.atan2(this._orbitDir.x,this._orbitDir.z);this.targetFreeYaw=e,this.freeYaw=e}}addOrbitDelta(t,e=0){if(this.isLockedOn){this.lockNudgeX=et.clamp(this.lockNudgeX+t*1.4,-.75,.75),this.lockNudgeY=et.clamp(this.lockNudgeY-e*1.1,-.45,.55);return}this.targetFreeYaw-=t,this.targetFreePitch=et.clamp(this.targetFreePitch+e,iv,sv)}addTrauma(t){this.trauma=Math.min(1,this.trauma+t)}triggerExecutionZoom(t=.72){this.execZoomDuration=t,this.execZoomTimer=t}getPlanarBasis(){const t=new R;this.camera.getWorldDirection(t),t.y=0,t.lengthSq()<1e-4?t.set(0,0,-1):t.normalize();const e=new R().crossVectors(t,this._up).normalize();return{forward:t,right:e}}_applyCameraTransform(t){this.shakeTime+=t,this.trauma>0&&(this.trauma=Math.max(0,this.trauma-t*2.2));const n=.34*(this.trauma*this.trauma);this._shakeOffset.set((Math.sin(this.shakeTime*57.3)+Math.cos(this.shakeTime*89.1))*.5*n,(Math.cos(this.shakeTime*64.7)+Math.sin(this.shakeTime*103.5))*.5*n,Math.sin(this.shakeTime*48.2)*.35*n);let i=this.baseFov;if(this.execZoomTimer>0){this.execZoomTimer=Math.max(0,this.execZoomTimer-t);const s=this.execZoomTimer/this.execZoomDuration,a=Math.sin(s*Math.PI);i=this.baseFov-a*11.5}Math.abs(this.camera.fov-i)>.02&&(this.camera.fov=et.lerp(this.camera.fov,i,1-Math.exp(-14*t)),this.camera.updateProjectionMatrix()),this.camera.position.copy(this._currentPos).add(this._shakeOffset),this.camera.lookAt(this._currentLookAt.x+this._shakeOffset.x*.45,this._currentLookAt.y+this._shakeOffset.y*.45,this._currentLookAt.z)}updateShakeOnly(t){this._applyCameraTransform(t)}updateCreatorPreview(t,e){this.creatorAngle+=t*.55;const n=3.6,i=new R(e.x+Math.sin(this.creatorAngle)*n,e.y+1.55,e.z+Math.cos(this.creatorAngle)*n),s=new R(Math.cos(this.creatorAngle),0,-Math.sin(this.creatorAngle)),a=new R(e.x+s.x*.65,e.y+1.18,e.z+s.z*.65);this._currentPos.lerp(i,1-Math.exp(-8*t)),this._currentLookAt.lerp(a,1-Math.exp(-8*t)),this.camera.position.copy(this._currentPos),this.camera.lookAt(this._currentLookAt)}update(t,e,n=null){if(this.isLockedOn&&n){const s=1-Math.exp(-4.5*t);this.lockNudgeX=et.lerp(this.lockNudgeX,0,s),this.lockNudgeY=et.lerp(this.lockNudgeY,0,s),this._tempToBoss.subVectors(n,e),this._tempToBoss.y=0;const a=this._tempToBoss.length();if(a>.05?this._tempToBoss.divideScalar(a):this._tempToBoss.copy(this._orbitDir),!this.initialized)this._orbitDir.copy(this._tempToBoss);else{const d=1-Math.exp(-5.5*t);this._orbitDir.lerp(this._tempToBoss,d).normalize()}this._tempRight.crossVectors(this._orbitDir,this._up).normalize();const o=this.execZoomTimer>0?1.15:0,l=et.clamp(5.4+a*.16-o,4.1,7.6),c=et.clamp(2.55+a*.07-o*.3,2.1,3.65),h=1.1+this.lockNudgeX;this._tempDesiredPos.copy(e).addScaledVector(this._orbitDir,-l).addScaledVector(this._tempRight,h),this._tempDesiredPos.y=e.y+c+this.lockNudgeY;const u=et.clamp(.58-a*.012,.42,.6);this._tempDesiredLook.lerpVectors(e,n,u),this._tempDesiredLook.y=Math.max(e.y,n.y)+1.38}else{const s=1-Math.exp(-16*t);this.freeYaw+=(this.targetFreeYaw-this.freeYaw)*s,this.freePitch+=(this.targetFreePitch-this.freePitch)*s;const a=6.6,o=Math.cos(this.freePitch)*a,l=Math.sin(this.freePitch)*a+1.65,c=Math.sin(this.freeYaw),h=Math.cos(this.freeYaw);this._orbitDir.set(c,0,h),this._tempDesiredPos.set(e.x-c*o,e.y+l,e.z-h*o),this._tempDesiredLook.set(e.x+c*1.4,e.y+1.5,e.z+h*1.4)}const i=vn(this._tempDesiredPos.x,this._tempDesiredPos.z)+1.2;if(this._tempDesiredPos.y<i&&(this._tempDesiredPos.y=i),!this.initialized)this._currentPos.copy(this._tempDesiredPos),this._currentLookAt.copy(this._tempDesiredLook),this.initialized=!0;else{const s=1-Math.exp(-8.5*t),a=1-Math.exp(-10.5*t);this._currentPos.lerp(this._tempDesiredPos,s),this._currentLookAt.lerp(this._tempDesiredLook,a)}this._applyCameraTransform(t)}}const Yr=.18,Kr=.2,jr=.22;class av{constructor({canvas:t=null,onToggleStats:e=null,onToggleMute:n=null,onReset:i=null,onTogglePause:s=null,onToggleLockOn:a=null,onInteract:o=null,onToggleArmory:l=null,onToggleSkillTree:c=null,onConfirm:h=null,onPointerLockChange:u=null,onCanvasClick:d=null,onGamepadConnected:f=null,onInputModeChange:m=null}={}){this.canvas=t,this.keys=new Set,this.dodgeBuffer=0,this.lightBuffer=0,this.heavyBuffer=0,this.weaponSwitchBuffer=0,this._wheelCooldown=0,this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1,this.rmbGuardHeld=!1,this.keyGuardHeld=!1,this.gamepadGuarding=!1,this.guardHoldTime=0,this.spaceHeld=!1,this.spaceHoldTime=0,this._gpRbHeld=!1,this._gpRbHoldTime=0,this._gpRbHeavyFired=!1,this._gpBHeld=!1,this._gpBHoldTime=0,this.inputMode="keyboard",this.gamepadAxes={x:0,y:0},this.cameraOrbitDelta={x:0,y:0},this._prevGpButtons={},this.onToggleStats=e,this.onToggleMute=n,this.onReset=i,this.onTogglePause=s,this.onToggleLockOn=a,this.onInteract=o,this.onToggleArmory=l,this.onToggleSkillTree=c,this.onConfirm=h,this.onPointerLockChange=u,this.onCanvasClick=d,this.onGamepadConnected=f,this.onInputModeChange=m,this._onKeyDown=this._onKeyDown.bind(this),this._onKeyUp=this._onKeyUp.bind(this),this._onMouseDown=this._onMouseDown.bind(this),this._onMouseMove=this._onMouseMove.bind(this),this._onMouseUp=this._onMouseUp.bind(this),this._onWheel=this._onWheel.bind(this),this._onContextMenu=this._onContextMenu.bind(this),this._onBlur=this._onBlur.bind(this),this._onGamepadConnected=this._onGamepadConnected.bind(this),this._onPointerLockChange=this._onPointerLockChange.bind(this),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("mousemove",this._onMouseMove),window.addEventListener("mouseup",this._onMouseUp),window.addEventListener("blur",this._onBlur),window.addEventListener("gamepadconnected",this._onGamepadConnected),document.addEventListener("pointerlockchange",this._onPointerLockChange);const _=this.canvas||window;_.addEventListener("mousedown",this._onMouseDown),_.addEventListener("wheel",this._onWheel,{passive:!0}),_.addEventListener("contextmenu",this._onContextMenu),window.addEventListener("contextmenu",this._onContextMenu)}_setInputMode(t){this.inputMode!==t&&(this.inputMode=t,this.onInputModeChange&&this.onInputModeChange(t))}_onGamepadConnected(){this._setInputMode("gamepad"),this.onGamepadConnected&&this.onGamepadConnected()}isPointerLocked(){return!!(this.canvas&&document.pointerLockElement===this.canvas)}lockPointer(){if(!(!this.canvas||!this.canvas.requestPointerLock)&&document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}unlockPointer(){if(!(!document.pointerLockElement||!document.exitPointerLock))try{document.exitPointerLock()}catch{}}_onPointerLockChange(){const t=this.isPointerLocked();t||(this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1,this.rmbGuardHeld=!1),this.onPointerLockChange&&this.onPointerLockChange(t)}_onKeyDown(t){this._setInputMode("keyboard");const e=t.code;e==="Escape"&&!t.repeat&&this.onTogglePause&&this.onTogglePause(),e==="Enter"&&!t.repeat&&this.onConfirm&&this.onConfirm(),e==="Space"&&!t.repeat&&(t.preventDefault(),this.spaceHeld=!0,this.spaceHoldTime=0,this.onConfirm&&this.onConfirm()),e==="KeyF"&&!t.repeat&&(this.heavyBuffer=.24),e==="KeyK"&&!t.repeat&&this.onToggleSkillTree&&this.onToggleSkillTree(),e==="KeyJ"&&!t.repeat&&(this.lightBuffer=.24),(e==="KeyQ"||e==="Digit1")&&!t.repeat&&(this.weaponSwitchBuffer=.22),e==="Tab"&&!t.repeat&&(t.preventDefault(),this.onToggleLockOn&&this.onToggleLockOn()),e==="KeyE"&&!t.repeat&&this.onInteract&&this.onInteract(),e==="KeyI"&&!t.repeat&&this.onToggleArmory&&this.onToggleArmory(),e==="KeyL"&&!t.repeat&&(this.keyGuardHeld=!0,this.guardHoldTime=0),e==="KeyP"&&!t.repeat&&this.onToggleStats&&this.onToggleStats(),e==="KeyM"&&!t.repeat&&this.onToggleMute&&this.onToggleMute(),e==="KeyR"&&!t.repeat&&this.onReset&&this.onReset(),this.keys.add(e)}_onKeyUp(t){const e=t.code;this.keys.delete(e),e==="Space"&&(this.spaceHeld&&this.spaceHoldTime<jr&&(this.dodgeBuffer=.18),this.spaceHeld=!1,this.spaceHoldTime=0),e==="KeyL"&&(this.keyGuardHeld=!1,this.isGuarding()||(this.guardHoldTime=0))}_onMouseDown(t){if(this._setInputMode("keyboard"),!(this.onCanvasClick&&this.onCanvasClick()))if(t.button===0){if(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")){this.heavyBuffer=.24;return}this.lmbHeld=!0,this.lmbHoldTime=0,this.lmbHeavyFired=!1}else t.button===1?(t.preventDefault(),this.onToggleLockOn&&this.onToggleLockOn()):t.button===2&&(t.preventDefault(),this.rmbGuardHeld=!0,this.guardHoldTime=0)}_onMouseMove(t){if(this.isPointerLocked()){const e=Math.max(-110,Math.min(110,t.movementX||0)),n=Math.max(-110,Math.min(110,t.movementY||0));this.cameraOrbitDelta.x+=e*.0026,this.cameraOrbitDelta.y+=n*.002;return}if(this.rmbGuardHeld){const e=Math.max(-80,Math.min(80,t.movementX||0)),n=Math.max(-80,Math.min(80,t.movementY||0));this.cameraOrbitDelta.x+=e*.0035,this.cameraOrbitDelta.y+=n*.0025}}_onMouseUp(t){t.button===0?(this.lmbHeld&&!this.lmbHeavyFired&&(this.lightBuffer=.24),this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1):t.button===2&&(this.rmbGuardHeld=!1,this.isGuarding()||(this.guardHoldTime=0))}_onWheel(t){this._setInputMode("keyboard"),Math.abs(t.deltaY)>4&&this._wheelCooldown<=0&&(this.weaponSwitchBuffer=.22,this._wheelCooldown=.22)}_onContextMenu(t){t.preventDefault()}_onBlur(){this.keys.clear(),this.clearBuffers(),this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1,this.rmbGuardHeld=!1,this.keyGuardHeld=!1,this.gamepadGuarding=!1,this.guardHoldTime=0,this.spaceHeld=!1,this.spaceHoldTime=0}_pollGamepad(t){if(!navigator.getGamepads)return;const e=navigator.getGamepads();let n=null;for(let m=0;m<e.length;m++)if(e[m]&&e[m].connected){n=e[m];break}if(!n){this.gamepadAxes.x=0,this.gamepadAxes.y=0,this.gamepadGuarding=!1,this._gpRbHeld=!1,this._gpBHeld=!1;return}const i=m=>{const _=n.buttons[m];return!!(_&&(_.pressed||_.value>.45))},s=m=>{const _=i(m),g=!!this._prevGpButtons[m];return this._prevGpButtons[m]=_,_&&!g?(this._setInputMode("gamepad"),!0):!1};let a=n.axes[0]||0,o=-(n.axes[1]||0);const l=Math.hypot(a,o);if(l<Yr)a=0,o=0;else{const m=(l-Yr)/(1-Yr);a=a/l*Math.min(1,m),o=o/l*Math.min(1,m),this._setInputMode("gamepad")}this.gamepadAxes.x=a,this.gamepadAxes.y=o,s(2)&&(this.lightBuffer=.24);const c=i(5);c&&!this._gpRbHeld?(this._setInputMode("gamepad"),this._gpRbHeld=!0,this._gpRbHoldTime=0,this._gpRbHeavyFired=!1):c&&this._gpRbHeld?(this._gpRbHoldTime+=t,!this._gpRbHeavyFired&&this._gpRbHoldTime>=Kr&&(this._gpRbHeavyFired=!0,this.heavyBuffer=.24)):!c&&this._gpRbHeld&&(this._gpRbHeavyFired||(this.lightBuffer=.24),this._gpRbHeld=!1,this._gpRbHoldTime=0,this._gpRbHeavyFired=!1),(s(7)||s(3))&&(this.heavyBuffer=.24);const h=i(4);h&&!this.gamepadGuarding&&(this._setInputMode("gamepad"),this.guardHoldTime=0),this.gamepadGuarding=h,s(0)&&(this.onConfirm&&this.onConfirm(),this.dodgeBuffer=.18);const u=i(1);u&&!this._gpBHeld?(this._setInputMode("gamepad"),this._gpBHeld=!0,this._gpBHoldTime=0):u&&this._gpBHeld?this._gpBHoldTime+=t:!u&&this._gpBHeld&&(this._gpBHoldTime<jr&&(this.dodgeBuffer=.18),this._gpBHeld=!1,this._gpBHoldTime=0),(s(14)||s(15)||s(6))&&(this.weaponSwitchBuffer=.22),s(9)&&this.onTogglePause&&this.onTogglePause(),s(11)&&this.onToggleLockOn&&this.onToggleLockOn();const d=n.axes[2]||0,f=n.axes[3]||0;Math.hypot(d,f)>Yr&&(this._setInputMode("gamepad"),this.cameraOrbitDelta.x+=d*.045,this.cameraOrbitDelta.y+=f*.025)}getHeavyChargeProgress(){return this.lmbHeld&&!this.lmbHeavyFired?Math.min(1,this.lmbHoldTime/Kr):this._gpRbHeld&&!this._gpRbHeavyFired?Math.min(1,this._gpRbHoldTime/Kr):0}consumeCameraOrbit(t){this.keys.has("KeyC")&&(this.cameraOrbitDelta.x-=t*1.9);const e={x:this.cameraOrbitDelta.x,y:this.cameraOrbitDelta.y};return this.cameraOrbitDelta.x=0,this.cameraOrbitDelta.y=0,e}getMoveAxes(){let t=this.gamepadAxes.x,e=this.gamepadAxes.y;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1);const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}isSprinting(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.spaceHeld&&this.spaceHoldTime>=jr||this._gpBHeld&&this._gpBHoldTime>=jr}isGuarding(){return this.rmbGuardHeld||this.keyGuardHeld||this.gamepadGuarding}consumeDodge(){return this.dodgeBuffer>0?(this.dodgeBuffer=0,!0):!1}consumeLightAttack(){return this.lightBuffer>0?(this.lightBuffer=0,!0):!1}consumeHeavyAttack(){return this.heavyBuffer>0?(this.heavyBuffer=0,!0):!1}consumeWeaponSwitch(){return this.weaponSwitchBuffer>0?(this.weaponSwitchBuffer=0,!0):!1}clearBuffers(){this.dodgeBuffer=0,this.lightBuffer=0,this.heavyBuffer=0,this.weaponSwitchBuffer=0}update(t){this._pollGamepad(t),this.lmbHeld&&(this.lmbHoldTime+=t,!this.lmbHeavyFired&&this.lmbHoldTime>=Kr&&(this.lmbHeavyFired=!0,this.heavyBuffer=.24)),this.spaceHeld&&(this.spaceHoldTime+=t),this.dodgeBuffer>0&&(this.dodgeBuffer=Math.max(0,this.dodgeBuffer-t)),this.lightBuffer>0&&(this.lightBuffer=Math.max(0,this.lightBuffer-t)),this.heavyBuffer>0&&(this.heavyBuffer=Math.max(0,this.heavyBuffer-t)),this.weaponSwitchBuffer>0&&(this.weaponSwitchBuffer=Math.max(0,this.weaponSwitchBuffer-t)),this._wheelCooldown>0&&(this._wheelCooldown=Math.max(0,this._wheelCooldown-t)),this.isGuarding()?this.guardHoldTime+=t:this.guardHoldTime=0}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("mousemove",this._onMouseMove),window.removeEventListener("mouseup",this._onMouseUp),window.removeEventListener("blur",this._onBlur),window.removeEventListener("gamepadconnected",this._onGamepadConnected),document.removeEventListener("pointerlockchange",this._onPointerLockChange),window.removeEventListener("contextmenu",this._onContextMenu);const t=this.canvas||window;t.removeEventListener("mousedown",this._onMouseDown),t.removeEventListener("wheel",this._onWheel),t.removeEventListener("contextmenu",this._onContextMenu)}}class ov{constructor(){this.ctx=null,this.masterGain=null,this.sfxGain=null,this.musicGain=null,this.rainGain=null,this.noiseBuffer=null,this.muted=!1,this.unlocked=!1,this.volumes={master:.78,sfx:.85,music:.7},this._musicTimer=null,this._musicStep=0,this._musicPhase=1,this._musicActive=!1,this._onFirstGesture=this._onFirstGesture.bind(this),window.addEventListener("pointerdown",this._onFirstGesture,{passive:!0}),window.addEventListener("keydown",this._onFirstGesture,{passive:!0})}_onFirstGesture(){this.unlock()}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:this.volumes.master,this.masterGain.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.volumes.sfx,this.sfxGain.connect(this.masterGain),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.volumes.music,this.musicGain.connect(this.masterGain),this.noiseBuffer=this._createNoiseBuffer(2),this._startAmbientRain(),this.unlocked=!0,window.removeEventListener("pointerdown",this._onFirstGesture),window.removeEventListener("keydown",this._onFirstGesture))}_createNoiseBuffer(t){const e=Math.floor(this.ctx.sampleRate*t),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;return n}_startAmbientRain(){if(!this.ctx||!this.noiseBuffer)return;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=1150,e.Q.value=.55;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=2600,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.085,t.connect(e),e.connect(n),n.connect(this.rainGain),this.rainGain.connect(this.musicGain),t.start()}setVolumes({master:t,sfx:e,music:n}={}){if(typeof t=="number"&&(this.volumes.master=t),typeof e=="number"&&(this.volumes.sfx=e),typeof n=="number"&&(this.volumes.music=n),this.ctx&&this.masterGain){const i=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.volumes.master,i,.02),this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.volumes.sfx,i,.02),this.musicGain&&this.musicGain.gain.setTargetAtTime(this.volumes.music,i,.02)}}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:this.volumes.master,this.ctx.currentTime,.02),this.muted}playWhoosh(t=!1){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=t?.28:.16,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=t?2.4:3.2,s.frequency.setValueAtTime(t?320:640,e),s.frequency.exponentialRampToValueAtTime(t?1280:2150,e+n*.45),s.frequency.exponentialRampToValueAtTime(t?220:420,e+n);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t?.34:.22,e+n*.28),a.gain.exponentialRampToValueAtTime(.001,e+n),i.connect(s),s.connect(a),a.connect(this.sfxGain),i.start(e,Math.random()*.8,n)}playSlashHit(t=!1){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(t?155:190,e),n.frequency.exponentialRampToValueAtTime(t?38:52,e+(t?.19:.12));const i=this.ctx.createGain();i.gain.setValueAtTime(t?.55:.38,e),i.gain.exponentialRampToValueAtTime(.001,e+(t?.21:.13)),n.connect(i),i.connect(this.sfxGain),n.start(e),n.stop(e+(t?.22:.14));const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(t?1600:2400,e),a.Q.value=1.4;const o=this.ctx.createGain();o.gain.setValueAtTime(t?.42:.28,e),o.gain.exponentialRampToValueAtTime(.001,e+(t?.14:.09)),s.connect(a),a.connect(o),o.connect(this.sfxGain),s.start(e,Math.random()*.8,.16)}playBlock(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime;[420,910,1480].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type=i===0?"square":"triangle",s.frequency.setValueAtTime(n*(.97+Math.random()*.06),t),s.frequency.exponentialRampToValueAtTime(n*.78,t+.11);const a=this.ctx.createGain();a.gain.setValueAtTime(.16/(i+1),t),a.gain.exponentialRampToValueAtTime(.001,t+.12);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=n,o.Q.value=3.5,s.connect(o),o.connect(a),a.connect(this.sfxGain),s.start(t),s.stop(t+.13)})}playDeflect(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=[{freq:1380,amp:.24,decay:.36},{freq:2490,amp:.2,decay:.44},{freq:3820,amp:.16,decay:.32},{freq:5340,amp:.1,decay:.22}],n=.96+Math.random()*.08;e.forEach(o=>{const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(o.freq*n,t);const c=this.ctx.createGain();c.gain.setValueAtTime(o.amp,t),c.gain.exponentialRampToValueAtTime(8e-4,t+o.decay),l.connect(c),c.connect(this.sfxGain),l.start(t),l.stop(t+o.decay+.02)});const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=4200,s.Q.value=2.8;const a=this.ctx.createGain();a.gain.setValueAtTime(.35,t),a.gain.exponentialRampToValueAtTime(.001,t+.07),i.connect(s),s.connect(a),a.connect(this.sfxGain),i.start(t,Math.random()*.8,.08)}playPostureBreak(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime;[{freq:92,amp:.45,decay:1.15,type:"sine"},{freq:148,amp:.28,decay:.95,type:"triangle"},{freq:274,amp:.18,decay:.72,type:"sine"},{freq:618,amp:.14,decay:.52,type:"sine"},{freq:1840,amp:.12,decay:.26,type:"triangle"}].forEach(a=>{const o=this.ctx.createOscillator();o.type=a.type,o.frequency.setValueAtTime(a.freq,t),o.frequency.exponentialRampToValueAtTime(a.freq*.94,t+a.decay);const l=this.ctx.createGain();l.gain.setValueAtTime(a.amp,t),l.gain.exponentialRampToValueAtTime(8e-4,t+a.decay),o.connect(l),l.connect(this.sfxGain),o.start(t),o.stop(t+a.decay+.04)});const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.value=1800;const s=this.ctx.createGain();s.gain.setValueAtTime(.32,t),s.gain.exponentialRampToValueAtTime(.001,t+.25),n.connect(i),i.connect(s),s.connect(this.sfxGain),n.start(t,Math.random()*.5,.28)}playExecution(){this.playSlashHit(!0),this.playDeflect(),this.playPostureBreak()}playBlueFlash(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime;[{freq:1760,amp:.22,decay:.45},{freq:2637,amp:.18,decay:.52},{freq:3520,amp:.14,decay:.38},{freq:5274,amp:.09,decay:.24}].forEach(n=>{const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(n.freq,t),i.frequency.exponentialRampToValueAtTime(n.freq*1.018,t+n.decay);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(n.amp,t+.015),s.gain.exponentialRampToValueAtTime(8e-4,t+n.decay),i.connect(s),s.connect(this.sfxGain),i.start(t),i.stop(t+n.decay+.02)})}playRedFlash(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime;[74,111,149].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type=i===0?"sawtooth":"triangle",s.frequency.setValueAtTime(n*1.05,t),s.frequency.exponentialRampToValueAtTime(n*.88,t+.58);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(220,t),a.frequency.exponentialRampToValueAtTime(680,t+.18),a.frequency.exponentialRampToValueAtTime(160,t+.58),a.Q.value=3.2;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.32/(i+1),t+.08),o.gain.exponentialRampToValueAtTime(.001,t+.62),s.connect(a),a.connect(o),o.connect(this.sfxGain),s.start(t),s.stop(t+.64)})}playGhoststep(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(135,t),e.frequency.exponentialRampToValueAtTime(34,t+.38);const n=this.ctx.createGain();n.gain.setValueAtTime(.58,t),n.gain.exponentialRampToValueAtTime(.001,t+.42),e.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.44);const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=2.6,s.frequency.setValueAtTime(3400,t),s.frequency.exponentialRampToValueAtTime(320,t+.34);const a=this.ctx.createGain();a.gain.setValueAtTime(.42,t),a.gain.exponentialRampToValueAtTime(.001,t+.36),i.connect(s),s.connect(a),a.connect(this.sfxGain),i.start(t,Math.random()*.5,.38);const o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(2093,t),o.frequency.exponentialRampToValueAtTime(1046,t+.32);const l=this.ctx.createGain();l.gain.setValueAtTime(.16,t),l.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(l),l.connect(this.sfxGain),o.start(t),o.stop(t+.36)}playPerfectDodge(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime;[{freq:1175,delay:0,decay:.32},{freq:1760,delay:.045,decay:.42}].forEach(n=>{const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(n.freq,t+n.delay);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t+n.delay),s.gain.linearRampToValueAtTime(.24,t+n.delay+.012),s.gain.exponentialRampToValueAtTime(8e-4,t+n.delay+n.decay),i.connect(s),s.connect(this.sfxGain),i.start(t+n.delay),i.stop(t+n.delay+n.decay+.02)})}playWeaponSwitch(){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.value=6,n.frequency.setValueAtTime(1600,t),n.frequency.exponentialRampToValueAtTime(5800,t+.14);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.32,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+.18),e.connect(n),n.connect(i),i.connect(this.sfxGain),e.start(t,Math.random()*.5,.2);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(2960,t+.02),s.frequency.exponentialRampToValueAtTime(2820,t+.24);const a=this.ctx.createGain();a.gain.setValueAtTime(.16,t+.02),a.gain.exponentialRampToValueAtTime(8e-4,t+.26),s.connect(a),a.connect(this.sfxGain),s.start(t+.02),s.stop(t+.28)}playPhaseTransition(){if(!this.unlocked||this.muted||!this.ctx)return;this.playPostureBreak();const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(55,t),e.frequency.exponentialRampToValueAtTime(110,t+.75),e.frequency.exponentialRampToValueAtTime(48,t+1.4);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(180,t),n.frequency.exponentialRampToValueAtTime(720,t+.75),n.frequency.exponentialRampToValueAtTime(140,t+1.4);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.28,t+.65),i.gain.exponentialRampToValueAtTime(.001,t+1.45),e.connect(n),n.connect(i),i.connect(this.sfxGain),e.start(t),e.stop(t+1.5)}startProceduralMusic(){if(this._musicActive=!0,this._musicTimer)return;const t=()=>{if(!this._musicActive)return;this.unlocked&&!this.muted&&this.ctx&&this.ctx.state==="running"&&this._playTaikoStep(this._musicStep),this._musicStep=(this._musicStep+1)%8;const e=this._musicPhase>=2?320:410;this._musicTimer=window.setTimeout(t,e)};t()}stopProceduralMusic(){this._musicActive=!1,this._musicTimer&&(window.clearTimeout(this._musicTimer),this._musicTimer=null)}setMusicPhase(t){this._musicPhase=t>=2?2:1}_playTaikoStep(t){const e=this.ctx.currentTime,n=t===0||this._musicPhase>=2&&t===4;if(n||(t===3||t===6)){const s=this.ctx.createOscillator();s.type="sine";const a=n?76:62;s.frequency.setValueAtTime(a*1.45,e),s.frequency.exponentialRampToValueAtTime(a*.62,e+.22);const o=this.ctx.createGain(),l=n?this._musicPhase>=2?.18:.13:.08;o.gain.setValueAtTime(l,e),o.gain.exponentialRampToValueAtTime(.001,e+.28),s.connect(o),o.connect(this.musicGain),s.start(e),s.stop(e+.3)}if(this._musicPhase>=2&&(t===2||t===7)){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(1180,e);const a=this.ctx.createGain();a.gain.setValueAtTime(.035,e),a.gain.exponentialRampToValueAtTime(8e-4,e+.045),s.connect(a),a.connect(this.musicGain),s.start(e),s.stop(e+.05)}}}const lv=`attribute float aAge;
attribute float aSide;

varying float vAge;
varying float vSide;

void main() {
  vAge = aAge;
  vSide = aSide;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,cv=`uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;
uniform float uIntensity;

varying float vAge;
varying float vSide;

void main() {
  // vAge: 0.0 at newest blade edge, 1.0 at oldest faded tail
  // vSide: 0.0 at blade base, 1.0 at blade tip
  float lifeFade = pow(clamp(1.0 - vAge, 0.0, 1.0), 1.45);

  // Sumi-e calligraphy brush bristle texture
  float brushNoise = 0.84 + 0.16 * sin(vSide * 28.0 + vAge * 14.0) * cos(vAge * 19.0);
  float widthFade = smoothstep(0.0, 0.24, vSide);

  // Deep wet-ink black core transitioning cleanly into vivid crimson/gold/blue/red edge
  float edgeGlow = smoothstep(0.56, 0.94, vSide);
  vec3 color = mix(uCoreColor, uEdgeColor, edgeGlow);

  float alpha = lifeFade * widthFade * brushNoise * uIntensity * 0.96;
  if (alpha < 0.015) discard;

  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.96));
}
`;class Sa{constructor(t,{edgeColor:e=15086136,maxSamples:n=28,lifetime:i=.22}={}){this.scene=t,this.maxSamples=n,this.lifetime=i,this.samples=[];const s=n*2;this.positions=new Float32Array(s*3),this.ages=new Float32Array(s),this.sides=new Float32Array(s);const a=[];for(let o=0;o<n-1;o++){const l=o*2,c=l+1,h=l+2,u=l+3;a.push(l,c,h,c,u,h)}this.geometry=new De,this.geometry.setAttribute("position",new Ee(this.positions,3)),this.geometry.setAttribute("aAge",new Ee(this.ages,1)),this.geometry.setAttribute("aSide",new Ee(this.sides,1)),this.geometry.setIndex(a),this.geometry.setDrawRange(0,0),this.material=new xn({vertexShader:lv,fragmentShader:cv,uniforms:{uCoreColor:{value:new ft(395018)},uEdgeColor:{value:new ft(e)},uIntensity:{value:1}},transparent:!0,depthWrite:!1,side:Ue}),this.mesh=new z(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.scene.add(this.mesh)}addSample(t,e){this.samples.unshift({base:t.clone(),tip:e.clone(),age:0}),this.samples.length>this.maxSamples&&this.samples.pop()}clear(){this.samples.length=0,this.geometry.setDrawRange(0,0)}update(t,{emitting:e=!1,baseWorld:n=null,tipWorld:i=null,intensity:s=1}={}){this.material.uniforms.uIntensity.value=s;for(let o=this.samples.length-1;o>=0;o--)this.samples[o].age+=t,this.samples[o].age>=this.lifetime&&this.samples.splice(o,1);e&&n&&i&&this.addSample(n,i);const a=this.samples.length;if(a<2){this.geometry.setDrawRange(0,0);return}for(let o=0;o<a;o++){const l=this.samples[o],c=Math.min(1,l.age/this.lifetime),h=o*2;this.positions[h*3]=l.base.x,this.positions[h*3+1]=l.base.y,this.positions[h*3+2]=l.base.z,this.ages[h]=c,this.sides[h]=0,this.positions[(h+1)*3]=l.tip.x,this.positions[(h+1)*3+1]=l.tip.y,this.positions[(h+1)*3+2]=l.tip.z,this.ages[h+1]=c,this.sides[h+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aAge.needsUpdate=!0,this.geometry.attributes.aSide.needsUpdate=!0,this.geometry.setDrawRange(0,(a-1)*6)}}const gh=200,hv=8;class uv{constructor(t){this.scene=t,this.particles=[],this.afterimages=[];const e=new Ut(.032,.032,.24),n=new va(.065,0);this.sparkMat=new ge({color:15113244,transparent:!0,opacity:1,depthWrite:!1}),this.inkDarkMat=new ge({color:526605,transparent:!0,opacity:.96,depthWrite:!1}),this.inkCrimsonMat=new ge({color:14229544,transparent:!0,opacity:.95,depthWrite:!1}),this.group=new St,this.scene.add(this.group);for(let a=0;a<gh;a++){const o=a<gh*.5,l=o?this.sparkMat.clone():a%3===0?this.inkCrimsonMat.clone():this.inkDarkMat.clone(),c=new z(o?e:n,l);c.visible=!1,this.group.add(c),this.particles.push({mesh:c,mat:l,kind:o?"spark":"ink",active:!1,vel:new R,age:0,life:.35,gravity:o?14:11,baseScale:1})}this.flashLight=new hu(16763755,0,12,2),this.scene.add(this.flashLight),this.flashTimer=0,this.flashDuration=.14,this.flashMaxIntensity=0;const i=new qi(.24,.42,36);this.ringMat=new ge({color:14261030,transparent:!0,opacity:0,side:Ue,depthWrite:!1}),this.ringMesh=new z(i,this.ringMat),this.ringMesh.visible=!1,this.scene.add(this.ringMesh),this.ringTimer=0,this.ringDuration=.28,this.ringMaxScale=5.5;const s=new qi(.6,3.55,32,1,-Math.PI*.42,Math.PI*.84);this.redArcMat=new ge({color:15080484,transparent:!0,opacity:0,side:Ue,depthWrite:!1}),this.redArcMesh=new z(s,this.redArcMat),this.redArcMesh.rotation.x=-Math.PI/2,this.redArcMesh.visible=!1,this.scene.add(this.redArcMesh),this.redArcTimer=0,this.redArcDuration=.55,this._buildAfterimagePool(),this._buildSlashWaves()}_buildSlashWaves(){this.slashWaves=[];const t=new qi(.95,1.55,24,1,-Math.PI*.36,Math.PI*.72);for(let e=0;e<4;e++){const n=new ge({color:14231086,transparent:!0,opacity:0,side:Ue,depthWrite:!1}),i=new z(t,n);i.rotation.x=-Math.PI/2,i.visible=!1,this.group.add(i),this.slashWaves.push({mesh:i,mat:n,active:!1,vel:new R,age:0,life:.42})}}spawnSlashWave(t,e,n=14231086){for(let i=0;i<this.slashWaves.length;i++){const s=this.slashWaves[i];if(!s.active){s.active=!0,s.age=0,s.life=.42;const a=Math.sin(e),o=Math.cos(e);s.mesh.position.set(t.x+a*.9,t.y+1.05,t.z+o*.9),s.mesh.rotation.set(-Math.PI/2,0,e-Math.PI/2),s.mesh.scale.setScalar(.95),s.vel.set(a*19,0,o*19),s.mat.color.setHex(n),s.mat.opacity=.92,s.mesh.visible=!0;return}}}_buildAfterimagePool(){const t=new de(.11,.08,.65,8),e=new mn(.16,10,8),n=new Be(.54,.22,14);for(let i=0;i<hv;i++){const s=new ge({color:34022,transparent:!0,opacity:0,depthWrite:!1}),a=new St,o=new z(t,s);o.position.y=1.2;const l=new z(e,s);l.position.y=1.72;const c=new z(n,s);c.position.y=1.88,a.add(o,l,c),a.visible=!1,this.group.add(a),this.afterimages.push({root:a,mat:s,active:!1,age:0,life:.55})}}_spawn(t,e,n,i,s=1,a=null){for(let o=0;o<this.particles.length;o++){const l=this.particles[o];if(!l.active&&l.kind===t){l.active=!0,l.age=0,l.life=i,l.baseScale=s,l.vel.copy(n),l.mesh.position.copy(e),l.mesh.scale.setScalar(s),l.mesh.visible=!0,l.mat.opacity=1,a!==null&&l.mat.color.setHex(a);return}}}_triggerFlash(t,e,n,i=.14){this.flashLight.position.copy(t),this.flashLight.color.setHex(e),this.flashMaxIntensity=n,this.flashDuration=i,this.flashTimer=i}_triggerRing(t,e,n=4.5,i=.26,s=!1){this.ringMesh.position.copy(t),this.ringMat.color.setHex(e),this.ringMesh.visible=!0,this.ringMesh.scale.setScalar(.4),s?this.ringMesh.rotation.set(-Math.PI/2,0,0):this.ringMesh.rotation.set(Math.random()*.35,Math.random()*Math.PI,0),this.ringMaxScale=n,this.ringDuration=i,this.ringTimer=i}spawnInkHit(t,e,n=!1){const i=n?26:16,s=e.clone().normalize(),a=new R;for(let o=0;o<i;o++){a.set(s.x+(Math.random()-.5)*1.4,.35+Math.random()*.95,s.z+(Math.random()-.5)*1.4),a.normalize().multiplyScalar((n?5.5:4)+Math.random()*4.5);const l=(n?1.15:.85)+Math.random()*.75,c=o%3===0?13707312:723984;this._spawn("ink",t,a,.28+Math.random()*.22,l,c)}this._triggerFlash(t,13117487,n?7.5:4.2,.11)}spawnSparks(t,e,n=!1,i=null){const s=n?34:16,a=e.clone().normalize(),o=new R;for(let c=0;c<s;c++){o.set(a.x*.5+(Math.random()-.5)*2.1,.2+Math.random()*1.35,a.z*.5+(Math.random()-.5)*2.1),o.normalize().multiplyScalar((n?7.5:4.8)+Math.random()*6.5);const h=n?.95+Math.random()*.75:.65+Math.random()*.45,u=i!==null?c%3===0?16777215:i:n?c%3===0?16777215:16764762:15119452;this._spawn("spark",t,o,.22+Math.random()*.2,h,u)}const l=i!==null?i:n?16769162:16757575;this._triggerFlash(t,l,n?13:6.5,n?.16:.1),n&&this._triggerRing(t,l,4.8,.24,!1)}spawnPostureBreak(t,e=15217208){const n=new R(0,1,0);this.spawnSparks(t,n,!0),this.spawnInkHit(t,n,!0),this._triggerFlash(t,e,16,.24),this._triggerRing(new R(t.x,.18,t.z),e,8.5,.38,!0)}spawnBlueFlashTell(t){this._triggerFlash(t,3716863,15,.36),this._triggerRing(t,5032447,6.4,.38,!1),this.spawnSparks(t,new R(0,1,0),!1,5426431)}spawnRedFlashTell(t,e,n=.56){this.redArcMesh.position.set(t.x,.08,t.z),this.redArcMesh.rotation.set(-Math.PI/2,0,e-Math.PI/2),this.redArcMesh.visible=!0,this.redArcDuration=n,this.redArcTimer=n,this._triggerFlash(new R(t.x,1.8,t.z),16721456,16,n*.85)}spawnAfterimages(t,e,n,i=4){let s=0;for(let a=0;a<this.afterimages.length&&s<i;a++){const o=this.afterimages[a];if(!o.active){const l=s/Math.max(1,i-1);o.active=!0,o.age=0,o.life=.45+l*.18,o.root.position.lerpVectors(t,e,l*.85),o.root.rotation.y=n,o.root.visible=!0,o.mat.color.setHex(s%2===0?3716863:1452349),o.mat.opacity=.72,s++}}this._triggerFlash(e.clone().setY(1.2),5032447,14,.25),this._triggerRing(e.clone().setY(.16),5032447,6.2,.34,!0)}spawnPerfectDodgeBurst(t){const e=t.clone().setY(1.1);this.spawnSparks(e,new R(0,1,0),!0,16766830),this._triggerRing(t.clone().setY(.14),16766830,5.8,.32,!0)}update(t){const e=new R;for(let n=0;n<this.particles.length;n++){const i=this.particles[n];if(!i.active)continue;if(i.age+=t,i.age>=i.life){i.active=!1,i.mesh.visible=!1;continue}i.vel.y-=i.gravity*t,i.vel.multiplyScalar(1-1.8*t),i.mesh.position.addScaledVector(i.vel,t),i.mesh.position.y<.03&&(i.mesh.position.y=.03,i.vel.y*=-.3,i.vel.x*=.6,i.vel.z*=.6);const s=i.age/i.life;if(i.mat.opacity=1-s,i.kind==="spark"){e.copy(i.mesh.position).add(i.vel),i.mesh.lookAt(e);const a=.6+i.vel.length()*.12;i.mesh.scale.set(i.baseScale*(1-s*.5),i.baseScale*(1-s*.5),i.baseScale*a)}else i.mesh.rotation.x+=t*7,i.mesh.rotation.y+=t*5,i.mesh.scale.setScalar(i.baseScale*(1-s*.65))}for(let n=0;n<this.afterimages.length;n++){const i=this.afterimages[n];if(!i.active)continue;if(i.age+=t,i.age>=i.life){i.active=!1,i.root.visible=!1;continue}const s=i.age/i.life;i.mat.opacity=(1-s)*.72,i.root.scale.setScalar(1+s*.08)}for(let n=0;n<this.slashWaves.length;n++){const i=this.slashWaves[n];if(!i.active)continue;if(i.age+=t,i.age>=i.life){i.active=!1,i.mesh.visible=!1;continue}i.mesh.position.addScaledVector(i.vel,t);const s=i.age/i.life;i.mesh.scale.setScalar(.95+s*1.1),i.mat.opacity=(1-s)*.9}if(this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-t);const n=this.flashTimer/this.flashDuration;this.flashLight.intensity=this.flashMaxIntensity*n*n}if(this.ringTimer>0){this.ringTimer=Math.max(0,this.ringTimer-t);const n=1-this.ringTimer/this.ringDuration,i=.4+n*this.ringMaxScale;this.ringMesh.scale.setScalar(i),this.ringMat.opacity=(1-n)*.88,this.ringTimer<=0&&(this.ringMesh.visible=!1)}if(this.redArcTimer>0){this.redArcTimer=Math.max(0,this.redArcTimer-t);const n=1-this.redArcTimer/this.redArcDuration,i=.55+.45*Math.sin(n*Math.PI*6);this.redArcMat.opacity=(1-n*.35)*i*.65,this.redArcMesh.scale.setScalar(.85+n*.22),this.redArcTimer<=0&&(this.redArcMesh.visible=!1)}}}const _h={kurogane:{p1:["bossNormal2_1","bossBlueBrutal1","bossNormal3_1","bossRedKiller"],p2:["bossP2Relentless1","bossP2Feint","bossNormal3_1","bossBlueBrutal1"],gapCloser:"bossDashSlash",engageRange:3.65},vermilion:{p1:["vermilionThrust1","vermilionBlue1","vermilionThrust1","vermilionRedDive"],p2:["vermilionP2Feint","vermilionBlue1","vermilionRedDive","vermilionThrust1"],gapCloser:"vermilionRedDive",engageRange:4.3},zenko:{p1:["zenkoSweep1","zenkoBlue1","zenkoSweep1","zenkoRedSlam"],p2:["zenkoP2Slam1","zenkoBlue1","zenkoSweep1","zenkoRedSlam"],gapCloser:"zenkoRedSlam",engageRange:3.85},kageyama:{p1:["kageSlash1","kageBlueCross","kageSlash1","kageRedHook"],p2:["kageP2Flank1","kageRedHook","kageBlueCross","kageSlash1"],gapCloser:"kageBlueCross",engageRange:3.55}};class dv{constructor({boss:t,player:e,onStartAttack:n,onMirageDash:i=null}){this.boss=t,this.player=e,this.onStartAttack=n,this.onMirageDash=i,this.state="stalk",this.attackCooldown=1.35,this.strafeDir=1,this.strafeSwitchTimer=1.8,this.retreatTimer=0,this.deckIndex=0,this._diff=new R,this._moveDir=new R}setBoss(t){this.boss=t,this.reset()}reset(){this.state="stalk",this.attackCooldown=1.25,this.strafeDir=1,this.strafeSwitchTimer=1.8,this.retreatTimer=0,this.deckIndex=0}_getDeckConfig(){const t=this.boss&&this.boss.bossId?this.boss.bossId:"kurogane";return _h[t]||_h.kurogane}_pickNextPattern(){const t=this._getDeckConfig(),e=this.boss.phase>=2?t.p2:t.p1,n=e[this.deckIndex%e.length];return this.deckIndex+=1,n}update(t){const e=this.boss,n=this.player;if(!e||e.isDead||e.isStaggered||e.isTransitioning||e.hitstunTimer>0||e.attack||n.isDead)return null;const i=e.phase>=2,s=this._getDeckConfig();this._diff.subVectors(n.position,e.position).setY(0);const a=this._diff.length();if(this.attackCooldown=Math.max(0,this.attackCooldown-t),this.strafeSwitchTimer-=t,this.strafeSwitchTimer<=0&&(this.strafeDir*=-1,this.strafeSwitchTimer=(i?1:1.5)+Math.random()*1,e.bossId==="kageyama"&&a<5.5&&a>1.8&&this.onMirageDash&&this.onMirageDash(e,this.strafeDir)),this.retreatTimer>0&&(this.retreatTimer-=t,a<4.8&&a>.01)){const u=e.bossId==="vermilion"?1.15:.75;return this._moveDir.copy(this._diff).normalize().negate().multiplyScalar(u),this._moveDir}if(this.attackCooldown<=0&&a>5.4&&a<11.5)return this.onStartAttack(e,s.gapCloser),this.attackCooldown=(i?.95:1.35)+Math.random()*.4,null;if(this.attackCooldown<=0&&a<=s.engageRange){const u=this._pickNextPattern();return this.onStartAttack(e,u),this.attackCooldown=(i?.9:1.45)+Math.random()*(i?.42:.55),e.bossId==="vermilion"&&Math.random()<.55?this.retreatTimer=.58:!i&&Math.random()<.3&&(this.retreatTimer=.45),null}if(a>s.engageRange){this.state="approach";const u=e.bossId==="kageyama"||e.bossId==="vermilion"?1.2:1.05;return this._moveDir.copy(this._diff).normalize().multiplyScalar(i?u*1.1:u),this._moveDir}this.state="stalk";const o=a>.01?this._diff.x/a:0,l=a>.01?this._diff.z/a:1,c=e.bossId==="vermilion"?3.4:2.6,h=a<c-.5?-.45:a>c+.5?.45:0;return this._moveDir.set(-l*this.strafeDir*(i?.92:.74)+o*h,0,o*this.strafeDir*(i?.92:.74)+l*h),this._moveDir.lengthSq()>.001?(this._moveDir.normalize().multiplyScalar(i?.92:.76),this._moveDir):null}}const fv=.21,pv=.26,mv=.28,gv={twin1:{name:"twin1",style:"slashRightToLeft",windup:.1,activeEnd:.2,duration:.36,hpDamage:11,postureDamage:15,range:2.55,lungeSpeed:6.2,hitstop:.04,trauma:.18,isHeavy:!1,isExecution:!1,flashType:null},twin2:{name:"twin2",style:"slashLeftToRight",windup:.09,activeEnd:.19,duration:.35,hpDamage:12,postureDamage:16,range:2.6,lungeSpeed:6.5,hitstop:.04,trauma:.2,isHeavy:!1,isExecution:!1,flashType:null},twin3:{name:"twin3",style:"twinCross",windup:.11,activeEnd:.23,duration:.4,hpDamage:16,postureDamage:22,range:2.7,lungeSpeed:7,hitstop:.05,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null},twin4:{name:"twin4",style:"spinFinisher",windup:.14,activeEnd:.29,duration:.5,hpDamage:22,postureDamage:28,range:2.85,lungeSpeed:8,hitstop:.065,trauma:.36,isHeavy:!1,isExecution:!1,flashType:null},twinHeavy:{name:"twinHeavy",style:"twinCross",windup:.22,activeEnd:.35,duration:.58,hpDamage:22,postureDamage:38,range:2.9,lungeSpeed:8.2,hitstop:.075,trauma:.4,isHeavy:!0,isExecution:!1,flashType:null},odachi1:{name:"odachi1",style:"slashRightToLeft",windup:.2,activeEnd:.34,duration:.58,hpDamage:22,postureDamage:32,range:3.35,lungeSpeed:5.8,hitstop:.055,trauma:.32,isHeavy:!1,isExecution:!1,flashType:null},odachi2:{name:"odachi2",style:"slashLeftToRight",windup:.19,activeEnd:.33,duration:.58,hpDamage:25,postureDamage:36,range:3.4,lungeSpeed:6.2,hitstop:.06,trauma:.36,isHeavy:!1,isExecution:!1,flashType:null},odachi3:{name:"odachi3",style:"heavyCleave",windup:.26,activeEnd:.41,duration:.72,hpDamage:32,postureDamage:46,range:3.55,lungeSpeed:7.4,hitstop:.085,trauma:.5,isHeavy:!0,isExecution:!1,flashType:null},odachiHeavy:{name:"odachiHeavy",style:"heavyCleave",windup:.34,activeEnd:.48,duration:.78,hpDamage:36,postureDamage:62,range:3.65,lungeSpeed:8,hitstop:.095,trauma:.56,isHeavy:!0,isExecution:!1,flashType:null},spear1:{name:"spear1",style:"execution",windup:.13,activeEnd:.25,duration:.44,hpDamage:18,postureDamage:24,range:3.95,lungeSpeed:7,hitstop:.045,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null},spear2:{name:"spear2",style:"slashLeftToRight",windup:.14,activeEnd:.27,duration:.46,hpDamage:20,postureDamage:28,range:4.05,lungeSpeed:6.4,hitstop:.05,trauma:.28,isHeavy:!1,isExecution:!1,flashType:null},spear3:{name:"spear3",style:"spinFinisher",windup:.17,activeEnd:.32,duration:.56,hpDamage:27,postureDamage:38,range:4.2,lungeSpeed:8.4,hitstop:.07,trauma:.4,isHeavy:!1,isExecution:!1,flashType:null},spearHeavy:{name:"spearHeavy",style:"execution",windup:.26,activeEnd:.4,duration:.68,hpDamage:33,postureDamage:52,range:4.45,lungeSpeed:10.5,hitstop:.085,trauma:.5,isHeavy:!0,isExecution:!1,flashType:null},staff1:{name:"staff1",style:"slashRightToLeft",windup:.17,activeEnd:.31,duration:.52,hpDamage:20,postureDamage:34,range:3.45,lungeSpeed:5.6,hitstop:.055,trauma:.3,isHeavy:!1,isExecution:!1,flashType:null},staff2:{name:"staff2",style:"slashLeftToRight",windup:.16,activeEnd:.3,duration:.52,hpDamage:22,postureDamage:38,range:3.55,lungeSpeed:6,hitstop:.06,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null},staff3:{name:"staff3",style:"heavyCleave",windup:.24,activeEnd:.4,duration:.68,hpDamage:30,postureDamage:54,range:4.15,lungeSpeed:7,hitstop:.09,trauma:.52,isHeavy:!0,isExecution:!1,shockwaveOnActive:!0,flashType:null},staffHeavy:{name:"staffHeavy",style:"heavyCleave",windup:.3,activeEnd:.45,duration:.74,hpDamage:34,postureDamage:66,range:4.35,lungeSpeed:7.4,hitstop:.1,trauma:.6,isHeavy:!0,isExecution:!1,shockwaveOnActive:!0,flashType:null},sickle1:{name:"sickle1",style:"slashRightToLeft",windup:.08,activeEnd:.17,duration:.31,hpDamage:12,postureDamage:17,range:2.65,lungeSpeed:6.8,hitstop:.035,trauma:.18,isHeavy:!1,isExecution:!1,flashType:null},sickle2:{name:"sickle2",style:"slashLeftToRight",windup:.08,activeEnd:.17,duration:.31,hpDamage:13,postureDamage:18,range:2.7,lungeSpeed:7.2,hitstop:.035,trauma:.2,isHeavy:!1,isExecution:!1,flashType:null},sickle3:{name:"sickle3",style:"twinCross",windup:.09,activeEnd:.2,duration:.36,hpDamage:17,postureDamage:24,range:2.85,lungeSpeed:7.8,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null},sickle4:{name:"sickle4",style:"spinFinisher",windup:.12,activeEnd:.25,duration:.45,hpDamage:24,postureDamage:32,range:3,lungeSpeed:8.8,hitstop:.06,trauma:.36,isHeavy:!1,isExecution:!1,flashType:null},sickleHeavy:{name:"sickleHeavy",style:"twinCross",windup:.19,activeEnd:.32,duration:.54,hpDamage:25,postureDamage:42,range:3.1,lungeSpeed:9,hitstop:.07,trauma:.42,isHeavy:!0,isExecution:!1,flashType:null},switchStrike:{name:"switchStrike",style:"switchStrike",windup:.09,activeEnd:.21,duration:.4,hpDamage:18,postureDamage:28,range:3.15,lungeSpeed:8.6,hitstop:.06,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null},execution:{name:"execution",style:"execution",windup:.18,activeEnd:.36,duration:.68,hpDamage:78,postureDamage:0,range:3.7,lungeSpeed:9.5,hitstop:.13,trauma:.78,isHeavy:!0,isExecution:!0,flashType:null},bossDashSlash:{name:"bossDashSlash",style:"slashRightToLeft",windup:.42,activeEnd:.58,duration:.94,hpDamage:18,postureDamage:24,range:3.5,lungeSpeed:13.8,hitstop:.055,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},bossNormal2_1:{name:"bossNormal2_1",style:"slashRightToLeft",windup:.42,activeEnd:.54,duration:.7,hpDamage:14,postureDamage:20,range:3.15,lungeSpeed:5.8,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossNormal2_2"},bossNormal2_2:{name:"bossNormal2_2",style:"slashLeftToRight",windup:.32,activeEnd:.45,duration:.86,hpDamage:18,postureDamage:26,range:3.25,lungeSpeed:6.6,hitstop:.055,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},bossNormal3_1:{name:"bossNormal3_1",style:"slashRightToLeft",windup:.38,activeEnd:.5,duration:.64,hpDamage:12,postureDamage:18,range:3.1,lungeSpeed:5.6,hitstop:.04,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossNormal3_2"},bossNormal3_2:{name:"bossNormal3_2",style:"slashLeftToRight",windup:.26,activeEnd:.38,duration:.54,hpDamage:14,postureDamage:20,range:3.15,lungeSpeed:6.2,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossNormal3_3"},bossNormal3_3:{name:"bossNormal3_3",style:"heavyCleave",windup:.36,activeEnd:.5,duration:.92,hpDamage:22,postureDamage:32,range:3.35,lungeSpeed:7.4,hitstop:.08,trauma:.44,isHeavy:!0,isExecution:!1,flashType:null,nextAttack:null},bossBlueBrutal1:{name:"bossBlueBrutal1",style:"blueBrutal",windup:.54,activeEnd:.7,duration:.84,hpDamage:20,postureDamage:34,range:3.55,lungeSpeed:10.2,hitstop:.06,trauma:.38,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:"bossBlueBrutal2"},bossBlueBrutal2:{name:"bossBlueBrutal2",style:"blueBrutal",windup:.22,activeEnd:.36,duration:.84,hpDamage:22,postureDamage:36,range:3.55,lungeSpeed:8.8,hitstop:.075,trauma:.44,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},bossRedKiller:{name:"bossRedKiller",style:"redKiller",windup:.62,activeEnd:.78,duration:1.18,hpDamage:36,postureDamage:65,range:3.75,lungeSpeed:8.6,hitstop:.1,trauma:.62,isHeavy:!0,isExecution:!1,flashType:"red",nextAttack:null},bossP2Relentless1:{name:"bossP2Relentless1",style:"slashRightToLeft",windup:.32,activeEnd:.42,duration:.52,hpDamage:12,postureDamage:18,range:3.15,lungeSpeed:6.4,hitstop:.035,trauma:.22,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossP2Relentless2"},bossP2Relentless2:{name:"bossP2Relentless2",style:"slashLeftToRight",windup:.22,activeEnd:.32,duration:.42,hpDamage:13,postureDamage:20,range:3.2,lungeSpeed:6.8,hitstop:.035,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossP2Relentless3"},bossP2Relentless3:{name:"bossP2Relentless3",style:"slashRightToLeft",windup:.22,activeEnd:.33,duration:.46,hpDamage:15,postureDamage:22,range:3.25,lungeSpeed:7.2,hitstop:.04,trauma:.28,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossP2BlueFinisher"},bossP2BlueFinisher:{name:"bossP2BlueFinisher",style:"blueBrutal",windup:.48,activeEnd:.64,duration:.92,hpDamage:24,postureDamage:40,range:3.65,lungeSpeed:10.8,hitstop:.08,trauma:.48,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},bossP2Feint:{name:"bossP2Feint",style:"slashLeftToRight",windup:.26,activeEnd:.28,duration:.32,hpDamage:0,postureDamage:0,range:0,lungeSpeed:4.5,hitstop:0,trauma:0,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossRedKiller"},vermilionThrust1:{name:"vermilionThrust1",style:"execution",windup:.34,activeEnd:.46,duration:.64,hpDamage:14,postureDamage:20,range:4.1,lungeSpeed:7.4,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"vermilionThrust2"},vermilionThrust2:{name:"vermilionThrust2",style:"slashLeftToRight",windup:.28,activeEnd:.4,duration:.74,hpDamage:16,postureDamage:24,range:4.15,lungeSpeed:6.8,hitstop:.05,trauma:.3,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},vermilionBlue1:{name:"vermilionBlue1",style:"blueBrutal",windup:.48,activeEnd:.62,duration:.74,hpDamage:18,postureDamage:30,range:4.35,lungeSpeed:10.6,hitstop:.055,trauma:.35,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:"vermilionBlue2"},vermilionBlue2:{name:"vermilionBlue2",style:"execution",windup:.2,activeEnd:.34,duration:.78,hpDamage:20,postureDamage:34,range:4.45,lungeSpeed:11.4,hitstop:.07,trauma:.42,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},vermilionRedDive:{name:"vermilionRedDive",style:"redKiller",windup:.58,activeEnd:.74,duration:1.12,hpDamage:34,postureDamage:62,range:4.65,lungeSpeed:13.2,hitstop:.095,trauma:.58,isHeavy:!0,isExecution:!1,flashType:"red",nextAttack:null},vermilionP2Feint:{name:"vermilionP2Feint",style:"slashRightToLeft",windup:.22,activeEnd:.24,duration:.28,hpDamage:0,postureDamage:0,range:0,lungeSpeed:5.5,hitstop:0,trauma:0,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"vermilionBlue1"},zenkoSweep1:{name:"zenkoSweep1",style:"slashRightToLeft",windup:.44,activeEnd:.58,duration:.8,hpDamage:18,postureDamage:28,range:3.7,lungeSpeed:5.2,hitstop:.055,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"zenkoSweep2"},zenkoSweep2:{name:"zenkoSweep2",style:"slashLeftToRight",windup:.36,activeEnd:.5,duration:.9,hpDamage:20,postureDamage:32,range:3.75,lungeSpeed:5.6,hitstop:.065,trauma:.38,isHeavy:!0,isExecution:!1,flashType:null,nextAttack:null},zenkoBlue1:{name:"zenkoBlue1",style:"slashRightToLeft",windup:.32,activeEnd:.42,duration:.52,hpDamage:12,postureDamage:20,range:3.6,lungeSpeed:5.8,hitstop:.04,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"zenkoBlue2"},zenkoBlue2:{name:"zenkoBlue2",style:"blueBrutal",windup:.46,activeEnd:.62,duration:.92,hpDamage:24,postureDamage:40,range:3.85,lungeSpeed:8.6,hitstop:.075,trauma:.46,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},zenkoRedSlam:{name:"zenkoRedSlam",style:"redKiller",windup:.68,activeEnd:.84,duration:1.28,hpDamage:40,postureDamage:72,range:4.35,lungeSpeed:6.2,hitstop:.11,trauma:.68,isHeavy:!0,isExecution:!1,flashType:"red",shockwaveOnActive:!0,nextAttack:null},zenkoP2Slam1:{name:"zenkoP2Slam1",style:"heavyCleave",windup:.46,activeEnd:.6,duration:.82,hpDamage:24,postureDamage:38,range:4.1,lungeSpeed:5.8,hitstop:.08,trauma:.5,isHeavy:!0,isExecution:!1,flashType:null,shockwaveOnActive:!0,nextAttack:"zenkoRedSlam"},kageSlash1:{name:"kageSlash1",style:"twinCross",windup:.3,activeEnd:.42,duration:.56,hpDamage:13,postureDamage:18,range:3.15,lungeSpeed:7.4,hitstop:.04,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"kageSlash2"},kageSlash2:{name:"kageSlash2",style:"slashLeftToRight",windup:.24,activeEnd:.36,duration:.64,hpDamage:15,postureDamage:22,range:3.2,lungeSpeed:7.8,hitstop:.045,trauma:.28,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},kageBlueCross:{name:"kageBlueCross",style:"blueBrutal",windup:.46,activeEnd:.62,duration:.88,hpDamage:22,postureDamage:36,range:3.7,lungeSpeed:12.2,hitstop:.07,trauma:.42,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},kageRedHook:{name:"kageRedHook",style:"redKiller",windup:.6,activeEnd:.76,duration:1.14,hpDamage:35,postureDamage:62,range:3.85,lungeSpeed:9.4,hitstop:.095,trauma:.58,isHeavy:!0,isExecution:!1,flashType:"red",nextAttack:null},kageP2Flank1:{name:"kageP2Flank1",style:"twinCross",windup:.24,activeEnd:.34,duration:.44,hpDamage:13,postureDamage:20,range:3.25,lungeSpeed:8.6,hitstop:.035,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"kageP2Flank2"},kageP2Flank2:{name:"kageP2Flank2",style:"slashRightToLeft",windup:.2,activeEnd:.3,duration:.42,hpDamage:14,postureDamage:22,range:3.3,lungeSpeed:8.8,hitstop:.035,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"kageBlueCross"}};class _v{constructor({player:t,boss:e,inventory:n=null,progression:i=null,audio:s,impactVfx:a,camera:o,onCallout:l=null,onWeaponChange:c=null,onSwitchStrike:h=null,onPhase2:u=null,onDuelEnd:d=null,onBossDefeated:f=null}){this.player=t,this.boss=e,this.inventory=n,this.progression=i,this.audio=s,this.impactVfx=a,this.camera=o,this.onCallout=l,this.onWeaponChange=c,this.onSwitchStrike=h,this.onPhase2=u,this.onDuelEnd=d,this.onBossDefeated=f,this.isOpenWorld=!0,this.hitstopTimer=0,this.slowMoTimer=0,this.slowMoScale=1,this.playerComboStep=0,this.comboResetTimer=0,this.duelEnded=!1,this._phase2BurstDone=!1,this.stats=this._createEmptyStats(),this.bossAI=new dv({boss:this.boss,player:this.player,onStartAttack:(m,_)=>this._startAttack(m,_),onMirageDash:(m,_)=>{const g=m.position.clone(),p=Math.cos(m.facingYaw)*_,v=-Math.sin(m.facingYaw)*_,y=g.clone().add(new R(p*3.2,0,v*3.2));sl(y,m.radius),this.impactVfx.spawnAfterimages(g,y,m.facingYaw,3),m.position.copy(y),this.audio.playWhoosh(!1)}}),this._tempDiff=new R,this._tempHitPos=new R}_createEmptyStats(){return{duelTime:0,deflects:0,ghoststeps:0,perfectDodges:0,switchStrikes:0,executions:0,damageTaken:0}}setActiveBoss(t){this.boss!==t&&(this.boss=t,this._phase2BurstDone=t?t.phase>=2:!1,this.bossAI.setBoss(t))}reset(){this.hitstopTimer=0,this.slowMoTimer=0,this.slowMoScale=1,this.playerComboStep=0,this.comboResetTimer=0,this.duelEnded=!1,this._phase2BurstDone=!1,this.stats=this._createEmptyStats(),this.bossAI.reset(),this.onWeaponChange&&this.onWeaponChange(this.player.weaponType)}triggerHitstop(t){this.hitstopTimer=Math.max(this.hitstopTimer,t)}triggerSlowMo(t,e){this.slowMoScale=t,this.slowMoTimer=Math.max(this.slowMoTimer,e)}tickTimeScale(t){return this.slowMoTimer>0?(this.slowMoTimer=Math.max(0,this.slowMoTimer-t),this.slowMoTimer<=0&&(this.slowMoScale=1),this.slowMoScale):1}_emitCallout(t,e="neutral"){this.onCallout&&this.onCallout(t,e)}_pushPlayerBackSafely(t=5.4,e=14.5){const n=new R().subVectors(this.player.position,this.boss.position).setY(0),i=n.length();if(i<t){const s=i>.01?n.divideScalar(i):new R(0,0,1);this.player.attack=null,this.player.velocity.addScaledVector(s,e),this.player.position.addScaledVector(s,Math.max(0,t-i)*.72)}}_checkPhase2Trigger(){const t=this.boss;t.phase>=2||t.isDead||t.isTransitioning||(t.hp<=t.maxHp*.5||this.stats.executions>=1)&&(t.phase=2,t.isTransitioning=!0,t.transitionTimer=t.transitionDuration,t.isStaggered=!1,t.staggerTimer=0,t.attack=null,t.hitstunTimer=0,t.posture=t.maxPosture,this._phase2BurstDone=!1,this._pushPlayerBackSafely(5.2,13),this.impactVfx.spawnPostureBreak(t.getCenterWorld(new R),14394171),this.audio.playPostureBreak(),this.camera.addTrauma(.55))}updatePhaseTransition(t){const e=this.boss;if(!e.isTransitioning)return;e.transitionTimer-=t;const n=e.transitionDuration-e.transitionTimer;!this._phase2BurstDone&&n>=.72&&(this._phase2BurstDone=!0,this._pushPlayerBackSafely(5.6,15),this.impactVfx.spawnPostureBreak(e.getCenterWorld(new R),16730660),this.audio.playPhaseTransition(),this.camera.addTrauma(.78),this.onPhase2&&this.onPhase2(e)),e.transitionTimer<=0&&(e.isTransitioning=!1,e.transitionTimer=0,this.bossAI.attackCooldown=.22)}_startAttack(t,e){const n=gv[e];if(!n)return!1;if(t.isGuarding=!1,t.attack={...n,timer:0,phase:"windup",hasHit:!1,whooshPlayed:!1,tellTriggered:!1},n.flashType==="blue"&&!t.attack.tellTriggered){t.attack.tellTriggered=!0;const i=t.getBladeTipWorld(new R);this.impactVfx.spawnBlueFlashTell(i),this.audio.playBlueFlash()}else n.flashType==="red"&&!t.attack.tellTriggered&&(t.attack.tellTriggered=!0,this.impactVfx.spawnRedFlashTell(t.position,t.facingYaw,n.windup),this.audio.playRedFlash());return!0}handlePlayerInput(t,e){const n=this.player,i=this.boss;if(this.duelEnded||(this.stats.duelTime+=e),n.isDead||n.isStaggered||n.hitstunTimer>0){n.isGuarding=!1;return}if(this.comboResetTimer>0&&(this.comboResetTimer=Math.max(0,this.comboResetTimer-e),this.comboResetTimer===0&&(this.playerComboStep=0)),t.consumeWeaponSwitch()){const d=!!(n.attack&&!n.attack.isExecution&&(n.attack.phase==="active"||n.attack.phase==="recovery")),f=this.inventory?this.inventory.toggleActiveSlot():n.weaponType==="twinBlades"?"odachi":"twinBlades",m=this.inventory?this.inventory.getUpgradeLevel(f):0;if(n.setWeapon(f,m),this.audio.playWeaponSwitch(),this.onWeaponChange&&this.onWeaponChange(f),d){const _=n.classModifiers?n.classModifiers.recoveryMult:1,g=f==="shadowSickles"?1.25:1;n.posture=Math.min(n.maxPosture,n.posture+n.maxPosture*.25*_*g),this.stats.switchStrikes+=1,this.playerComboStep=1,this.comboResetTimer=.95,this._startAttack(n,"switchStrike"),this.onSwitchStrike&&this.onSwitchStrike(),this._emitCallout("SWITCH-STRIKE","gold");return}}!n.isDodging&&!n.attack?(n.isGuarding=t.isGuarding(),n.guardHoldTime=t.guardHoldTime):n.isGuarding=!1;const s=!n.isDodging&&!n.attack,a=n.attack&&!n.attack.isExecution&&n.attack.phase==="recovery"&&n.attack.timer>=n.attack.activeEnd+.025;if(!s&&!a)return;const o=t.consumeLightAttack(),l=!o&&t.consumeHeavyAttack();if(!o&&!l)return;const c=n.position.distanceTo(i.position);if(i.isStaggered&&!i.isDead&&!i.isTransitioning&&c<=3.6){n.faceTarget(i.position,1,100),this._startAttack(n,"execution"),this.playerComboStep=0,this.camera.triggerExecutionZoom(.75),this._emitCallout("EXECUTION","crimson");return}const h={twinBlades:{prefix:"twin",steps:4,heavy:"twinHeavy"},odachi:{prefix:"odachi",steps:3,heavy:"odachiHeavy"},lotusSpear:{prefix:"spear",steps:3,heavy:"spearHeavy"},ironStaff:{prefix:"staff",steps:3,heavy:"staffHeavy"},shadowSickles:{prefix:"sickle",steps:4,heavy:"sickleHeavy"}},u=h[n.weaponType]||h.twinBlades;if(o){const d=this.playerComboStep%u.steps+1;this.playerComboStep=d,this.comboResetTimer=.95,this._startAttack(n,`${u.prefix}${d}`)}else l&&(this.playerComboStep=0,this.comboResetTimer=0,this._startAttack(n,u.heavy))}updateBossAI(t){return this.bossAI.update(t)}updateAttacks(t){this.updatePhaseTransition(t),this._tickFighterAttack(this.player,this.boss,t),this._tickFighterAttack(this.boss,this.player,t)}_hasSkill(t){return!!(this.progression&&this.progression.hasSkill(t))}_getGraceWindowBonus(){if(!this.progression)return 0;const t=this.progression.getComputedModifiers();return t.agilityGraceSec+t.reflexBonusSec}_firePlayerSlashWave(t,e,n,i,s=14231086){if(this.impactVfx.spawnSlashWave(t.position,t.facingYaw,s),!e||e.isDead||e.isTransitioning)return;const a=new R().subVectors(e.position,t.position).setY(0),o=a.length();if(o>8.8)return;const l=Math.sin(t.facingYaw),c=Math.cos(t.facingYaw);if((o>.01?(l*a.x+c*a.z)/o:1)<.55)return;const u=this.progression?this.progression.getComputedModifiers().atkMult:1,d=Math.round(n*u);e.hp=Math.max(0,e.hp-d),e.posture=Math.max(0,e.posture-i),e.hitFlashTimer=.12,this.impactVfx.spawnInkHit(e.getCenterWorld(new R),a.normalize(),!0),e.hp<=0?this._triggerDeath(e):e.posture<=0&&!e.isStaggered?this._triggerPostureBreak(e):e.role==="boss"&&this._checkPhase2Trigger()}_tickFighterAttack(t,e,n){const i=t.attack;if(!i)return;const s=t.role==="player"&&!i.isHeavy&&!i.isExecution&&this._hasSkill("blade_keen")?1.12:1;if(i.timer+=n*s,i.timer<i.windup)i.phase="windup";else if(i.timer<i.activeEnd)i.phase="active",i.whooshPlayed||(i.whooshPlayed=!0,this.audio.playWhoosh(i.isHeavy),i.shockwaveOnActive&&(this.impactVfx.spawnPostureBreak(t.position.clone().setY(.25),1580068),this.camera.addTrauma(.42)),t.role==="player"&&i.name==="switchStrike"&&this._hasSkill("blade_switch")?this._firePlayerSlashWave(t,e,16,16,15086138):t.role==="player"&&i.isHeavy&&!i.isExecution&&this._hasSkill("blade_severance")&&this._firePlayerSlashWave(t,e,24,22,15774264)),!i.hasHit&&i.range>0&&this._checkHit(t,e,i);else if(i.timer<i.duration)i.phase="recovery";else{const a=i.nextAttack;t.attack=null,a&&!t.isStaggered&&!t.isDead&&!t.isTransitioning&&!e.isDead&&this._startAttack(t,a)}}_triggerGhoststep(t,e,n){n.hasHit=!0,t.attack=null;const i=e.position.clone(),s=Math.sin(t.facingYaw),a=Math.cos(t.facingYaw),o=new R(t.position.x-s*2.15,0,t.position.z-a*2.15);sl(o,e.radius),this.impactVfx.spawnAfterimages(i,o,e.facingYaw,4),e.position.copy(o),e.facingYaw=Math.atan2(t.position.x-e.position.x,t.position.z-e.position.z),e.posture=Math.min(e.maxPosture,e.posture+18);const l=e.classModifiers?e.classModifiers.deflectPostureMult:1,c=e.weaponType==="twinBlades"?1.2:1;t.posture=Math.max(0,t.posture-Math.round(48*l*c)),t.postureRegenDelay=2.6,t.hitstunTimer=.95,this.progression&&this.progression.addXp(25),this._hasSkill("ghost_mirage")&&(t.hp=Math.max(1,t.hp-26),t.posture=Math.max(0,t.posture-24),this.impactVfx.spawnPostureBreak(i.clone().setY(1),3056383)),this._hasSkill("ghost_siphon")&&(e.hp=Math.min(e.maxHp,e.hp+Math.round(e.maxHp*.08)),this.inventory&&(this.inventory.state.spiritInk+=25,this.inventory.save())),this._hasSkill("ghost_execution")&&(e.phantomCritTimer=2.4),this.stats.ghoststeps+=1,this.triggerSlowMo(.22,.45),this.audio.playGhoststep(),this.camera.addTrauma(.55),this._emitCallout("GHOSTSTEP","blue"),t.posture<=0&&this._triggerPostureBreak(t)}_checkHit(t,e,n){if(e.isDead||e.isTransitioning)return;this._tempDiff.subVectors(e.position,t.position).setY(0);const i=this._tempDiff.length();if(i>n.range)return;const s=Math.sin(t.facingYaw),a=Math.cos(t.facingYaw),o=i>.001?this._tempDiff.x/i:s,l=i>.001?this._tempDiff.z/i:a;if(s*o+a*l<.2)return;n.hasHit=!0,this._tempHitPos.lerpVectors(t.getBladeTipWorld(new R),e.getCenterWorld(new R),.55);const h=new R(o,.25,l).normalize();if(e.isInvulnerable&&!n.isExecution){const y=mv+(e.role==="player"?this._getGraceWindowBonus():0);if(e.role==="player"&&n.flashType==="red"&&e.dodgeTimer<=y){const x=e.classModifiers?e.classModifiers.recoveryMult:1,w=e.weaponType==="shadowSickles"?1.25:1;e.posture=Math.min(e.maxPosture,e.posture+e.maxPosture*.35*x*w),this.stats.perfectDodges+=1,this.progression&&this.progression.addXp(20),this._hasSkill("ghost_mirage")&&!t.isDead&&(t.hp=Math.max(1,t.hp-26),t.posture=Math.max(0,t.posture-24),this.impactVfx.spawnPostureBreak(e.position.clone().setY(1),3056383)),this._hasSkill("ghost_siphon")&&(e.hp=Math.min(e.maxHp,e.hp+Math.round(e.maxHp*.08)),this.inventory&&(this.inventory.state.spiritInk+=25,this.inventory.save())),this._hasSkill("ghost_execution")&&(e.phantomCritTimer=2.4),this.triggerSlowMo(.3,.35),this.impactVfx.spawnPerfectDodgeBurst(e.position),this.audio.playPerfectDodge(),this.camera.addTrauma(.35),this._emitCallout("PERFECT DODGE","gold")}else e.role==="player"&&this._emitCallout("EVADE","neutral");return}if(e.isGuarding&&!n.isExecution){const y=e.role==="player"?this._getGraceWindowBonus():0;if(n.flashType==="red"){const C=Math.round(n.hpDamage*.85);e.hp=Math.max(0,e.hp-C),e.role==="player"&&(this.stats.damageTaken+=C),e.hitFlashTimer=.18,e.velocity.addScaledVector(h,6.2),this.impactVfx.spawnInkHit(this._tempHitPos,h,!0),this.audio.playSlashHit(!0),this._triggerPostureBreak(e),this._emitCallout("GUARD SHATTERED","crimson"),e.hp<=0&&this._triggerDeath(e);return}if(e.role==="player"&&n.flashType==="blue"&&e.guardHoldTime<=pv+y){this._triggerGhoststep(t,e,n);return}if(e.guardHoldTime<=fv+y){e.role==="player"&&(this.stats.deflects+=1,this.progression&&this.progression.addXp(8),this._hasSkill("ghost_siphon")&&(e.hp=Math.min(e.maxHp,e.hp+Math.round(e.maxHp*.08)),this.inventory&&(this.inventory.state.spiritInk+=25,this.inventory.save()))),e.deflectAnimTimer=.22;const C=e.classModifiers?e.classModifiers.deflectPostureMult:1,I=e.role==="player"&&this._hasSkill("iron_rebound")?1.4:1;e.posture=Math.min(e.maxPosture,e.posture+10),t.posture=Math.max(0,t.posture-Math.round((n.isHeavy?42:30)*C*I)),t.postureRegenDelay=2.2,this.impactVfx.spawnSparks(this._tempHitPos,h.clone().negate(),!0),this.audio.playDeflect(),this.triggerHitstop(.085),this.camera.addTrauma(.46),this._emitCallout("DEFLECT","gold"),t.posture<=0&&this._triggerPostureBreak(t);return}const w=Math.max(1,Math.round(n.hpDamage*.15)),A=e.role==="player"&&this._hasSkill("iron_stance")?.75:1;e.hp=Math.max(0,e.hp-w),e.role==="player"&&(this.stats.damageTaken+=w),e.posture=Math.max(0,e.posture-n.postureDamage*.85*A),e.postureRegenDelay=1.8,this.impactVfx.spawnSparks(this._tempHitPos,h,!1),this.audio.playBlock(),this.triggerHitstop(.045),this.camera.addTrauma(.22),e.posture<=0?this._triggerPostureBreak(e):e.hp<=0&&this._triggerDeath(e);return}const u=t.role==="player"&&this.inventory?this.inventory.getDamageMultiplier(t.weaponType):1,d=t.role==="player"&&this.inventory?this.inventory.getPostureMultiplier(t.weaponType):1,f=t.role==="player"&&this.progression?this.progression.getComputedModifiers().atkMult:1,m=t.role==="player"&&this.progression?this.progression.getComputedModifiers().postureBreakMult:1;let _=1,g=1,p=!1;t.role==="player"&&(!n.isHeavy&&!n.isExecution&&this._hasSkill("blade_keen")&&(_*=1.12),n.name==="switchStrike"&&this._hasSkill("blade_switch")&&(_*=1.35),n.isExecution&&this._hasSkill("iron_earthshatter")&&(_*=1.3),(n.isHeavy||["twin4","odachi3","spear3","staff3","sickle4"].includes(n.name))&&!n.isExecution&&this._hasSkill("blade_finisher")&&(g*=1.35,t.hp=Math.min(t.maxHp,t.hp+Math.round(t.maxHp*.1))),t.phantomCritTimer>0&&!n.isExecution&&(t.phantomCritTimer=0,_*=1.6,p=!0));const v=Math.round(n.hpDamage*u*f*_);if(e.hp=Math.max(0,e.hp-v),e.role==="player"&&(this.stats.damageTaken+=v),e.hitFlashTimer=.12,e.postureRegenDelay=2.1,p&&this._emitCallout("PHANTOM CRIT · 1.6×","blue"),n.isExecution)this.stats.executions+=1,e.isStaggered=!1,e.staggerTimer=0,e.posture=e.maxPosture,e.hitstunTimer=.45,e.velocity.addScaledVector(h,6.5),this.impactVfx.spawnPostureBreak(this._tempHitPos,15217208),this.audio.playExecution(),this.triggerHitstop(.13),this.camera.addTrauma(.8);else{const y=t.role==="player"&&(n.isHeavy||t.weaponType==="odachi"||t.weaponType==="ironStaff")&&t.classModifiers?t.classModifiers.heavyStaggerMult:1;e.posture=Math.max(0,e.posture-Math.round(n.postureDamage*y*d*m*g)),!(e.role==="player"&&this._hasSkill("iron_resilience")&&e.attack&&e.attack.isHeavy&&e.attack.phase==="windup"&&!n.isHeavy&&!n.flashType||e.role==="boss"&&e.attack&&(e.attack.isHeavy||e.attack.flashType!==null))&&!e.isStaggered&&(e.hitstunTimer=n.isHeavy?.28:.16,e.role==="player"&&(e.attack=null)),e.velocity.addScaledVector(h,n.isHeavy?4.5:2.6),this.impactVfx.spawnInkHit(this._tempHitPos,h,n.isHeavy),this.audio.playSlashHit(n.isHeavy),this.triggerHitstop(n.hitstop),this.camera.addTrauma(n.trauma),e.posture<=0&&!e.isStaggered&&e.hp>0&&this._triggerPostureBreak(e)}e.hp<=0?this._triggerDeath(e):e.role==="boss"&&this._checkPhase2Trigger()}_triggerPostureBreak(t){t.posture=0,t.isStaggered=!0,t.staggerTimer=t.staggerDuration,t.attack=null,t.isGuarding=!1,t.hitstunTimer=0;const e=t.getCenterWorld(new R);t.role==="boss"&&this._hasSkill("iron_earthshatter")&&(t.hp=Math.max(1,t.hp-24),this.impactVfx.spawnPostureBreak(e,16765517)),this.impactVfx.spawnPostureBreak(e,t.role==="boss"?16758853:15217208),this.audio.playPostureBreak(),this.triggerHitstop(.13),this.camera.addTrauma(.72),this._emitCallout(t.role==="boss"?"POSTURE BROKEN — EXECUTE":"GUARD BROKEN",t.role==="boss"?"gold":"crimson")}_triggerDeath(t){if(t.isDead)return;t.hp=0,t.isDead=!0,t.isStaggered=!1,t.attack=null,t.isGuarding=!1;const e=t.role==="boss";if(e&&(this.triggerSlowMo(.18,this.isOpenWorld?.9:1.2),this.audio.playExecution(),this.camera.addTrauma(.85),this.isOpenWorld&&this.onBossDefeated)){this.onBossDefeated(t,{...this.stats});return}this.duelEnded||(this.duelEnded=!0,this.onDuelEnd&&this.onDuelEnd(e?"victory":"defeat",{...this.stats}))}}function Su(r){const t=Math.floor(r/60),e=Math.floor(r%60),n=Math.floor(r*10%10);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${n}`}class xv{constructor(){this.bossHud=document.getElementById("boss-hud"),this.bossNameEl=document.getElementById("boss-name-label"),this.bossSealEl=document.getElementById("boss-seal-stamp"),this.bossHpFill=document.getElementById("boss-hp-fill"),this.bossHpTrail=document.getElementById("boss-hp-trail"),this.bossPostureFill=document.getElementById("boss-posture-fill"),this.bossPostureTrail=document.getElementById("boss-posture-trail"),this.bossStatus=document.getElementById("boss-status"),this.pip1=document.getElementById("boss-pip-1"),this.pip2=document.getElementById("boss-pip-2"),this.phaseBanner=document.getElementById("phase-banner"),this.phaseBannerTitle=document.getElementById("phase-banner-title"),this.phaseBannerSub=document.getElementById("phase-banner-sub"),this.playerHud=document.getElementById("player-hud"),this.playerHpFill=document.getElementById("player-hp-fill"),this.playerHpTrail=document.getElementById("player-hp-trail"),this.playerPostureFill=document.getElementById("player-posture-fill"),this.playerPostureTrail=document.getElementById("player-posture-trail"),this.playerStatus=document.getElementById("player-status"),this.levelBadgeEl=document.getElementById("player-level-badge"),this.xpFillEl=document.getElementById("player-xp-fill"),this.cultivateAlertEl=document.getElementById("cultivate-alert"),this.weaponBadge=document.getElementById("weapon-badge"),this.weaponName=document.getElementById("weapon-name"),this.timerEl=document.getElementById("duel-timer"),this.statDeflects=document.getElementById("counter-deflects"),this.statGhoststeps=document.getElementById("counter-ghoststeps"),this.statPerfectDodges=document.getElementById("counter-pdodges"),this.calloutEl=document.getElementById("combat-callout"),this._bossHpTrailPct=100,this._bossPostureTrailPct=100,this._playerHpTrailPct=100,this._playerPostureTrailPct=100,this._calloutTimer=0,this._phaseBannerTimer=0,this._switchFlashTimer=0}setVisible(t){[this.bossHud,this.playerHud,document.getElementById("style-tracker"),document.getElementById("controls-hint")].forEach(n=>{n&&n.classList.toggle("hud-hidden",!t)})}reset(){this._bossHpTrailPct=100,this._bossPostureTrailPct=100,this._playerHpTrailPct=100,this._playerPostureTrailPct=100,this._calloutTimer=0,this._phaseBannerTimer=0,this.calloutEl.classList.remove("visible"),this.phaseBanner.classList.remove("visible"),this.bossHud.classList.remove("phase-2"),this.setBossPhase(1)}setBossPhase(t){const e=t>=2;this.bossHud.classList.toggle("phase-2",e),this.pip1&&this.pip1.classList.add("active"),this.pip2&&this.pip2.classList.toggle("active",e)}setBossMeta(t){t&&(this.bossNameEl&&(this.bossNameEl.textContent=t.name),this.bossSealEl&&(this.bossSealEl.textContent=t.seal))}showPhase2Banner(t=null){this.setBossPhase(2),this.phaseBannerTitle&&(this.phaseBannerTitle.textContent=t&&t.phase2Title||"PHASE II · ASHEN BLADE"),this.phaseBannerSub&&(this.phaseBannerSub.textContent=t&&t.phase2Sub||"CRIMSON INK AWAKENING"),this.phaseBanner.classList.add("visible"),this._phaseBannerTimer=2.4}showBanner(t,e="",n=2.6){this.phaseBannerTitle&&(this.phaseBannerTitle.textContent=t),this.phaseBannerSub&&(this.phaseBannerSub.textContent=e),this.phaseBanner.classList.add("visible"),this._phaseBannerTimer=n}showCallout(t,e="neutral"){this.calloutEl.textContent=t,this.calloutEl.className=`combat-callout visible ${e}`,this._calloutTimer=1.2}updateProgression(t){if(!t)return;const e=t.state,n=Math.max(1,t.getXpNeeded()),i=Math.max(0,Math.min(100,e.xp/n*100));if(this.levelBadgeEl&&(this.levelBadgeEl.textContent=`LV. ${e.level}`),this.xpFillEl&&(this.xpFillEl.style.width=`${i}%`),this.cultivateAlertEl){const s=t.getUnspentTotal();this.cultivateAlertEl.classList.toggle("hidden",s<=0),s>0&&(this.cultivateAlertEl.textContent=`[K] CULTIVATE · ${s} PT${s>1?"S":""}`)}}updateWeapon(t,e=0){const n=gn[t]||gn.twinBlades,i=e>0?` +${e}`:"";this.weaponName.textContent=`${n.shortName}${i}`,this.weaponBadge.classList.toggle("odachi",t!=="twinBlades"||e>=3)}flashSwitchStrike(){this.weaponBadge.classList.remove("switch-flash"),this.weaponBadge.offsetWidth,this.weaponBadge.classList.add("switch-flash"),this._switchFlashTimer=.45}update(t,{player:e,boss:n,stats:i}){this._calloutTimer>0&&(this._calloutTimer-=t,this._calloutTimer<=0&&this.calloutEl.classList.remove("visible")),this._phaseBannerTimer>0&&(this._phaseBannerTimer-=t,this._phaseBannerTimer<=0&&this.phaseBanner.classList.remove("visible")),this._switchFlashTimer>0&&(this._switchFlashTimer-=t,this._switchFlashTimer<=0&&this.weaponBadge.classList.remove("switch-flash"));const s=1-Math.exp(-3.2*t),a=n.hp/n.maxHp*100,o=n.posture/n.maxPosture*100;this._bossHpTrailPct=a<this._bossHpTrailPct?this._bossHpTrailPct+(a-this._bossHpTrailPct)*s:a,this._bossPostureTrailPct=o<this._bossPostureTrailPct?this._bossPostureTrailPct+(o-this._bossPostureTrailPct)*s:o,this.bossHpFill.style.width=`${a}%`,this.bossHpTrail.style.width=`${this._bossHpTrailPct}%`,this.bossPostureFill.style.width=`${o}%`,this.bossPostureTrail.style.width=`${this._bossPostureTrailPct}%`,this.bossHud.classList.toggle("staggered",n.isStaggered),this.bossHud.classList.toggle("near-break",!n.isStaggered&&o>0&&o<=30),this.bossStatus.textContent=n.isDead?"VANQUISHED":n.isTransitioning?"ASHEN AWAKENING":n.isStaggered?"STAGGERED — EXECUTE":n.attack&&n.attack.flashType==="blue"?"BRUTAL MOVE":n.attack&&n.attack.flashType==="red"?"KILLER MOVE":n.phase>=2?"PHASE II":"PHASE I";const l=e.hp/e.maxHp*100,c=e.posture/e.maxPosture*100;this._playerHpTrailPct=l<this._playerHpTrailPct?this._playerHpTrailPct+(l-this._playerHpTrailPct)*s:l,this._playerPostureTrailPct=c<this._playerPostureTrailPct?this._playerPostureTrailPct+(c-this._playerPostureTrailPct)*s:c,this.playerHpFill.style.width=`${l}%`,this.playerHpTrail.style.width=`${this._playerHpTrailPct}%`,this.playerPostureFill.style.width=`${c}%`,this.playerPostureTrail.style.width=`${this._playerPostureTrailPct}%`,this.playerHud.classList.toggle("staggered",e.isStaggered),this.playerHud.classList.toggle("near-break",!e.isStaggered&&c>0&&c<=30),this.playerStatus.textContent=e.isStaggered?"GUARD BROKEN":e.isGuarding?"GUARDING":"SHA-CHI",i&&(this.timerEl.textContent=Su(i.duelTime),this.statDeflects.textContent=String(i.deflects),this.statGhoststeps.textContent=String(i.ghoststeps),this.statPerfectDodges.textContent=String(i.perfectDodges))}}function vv(r){let t=0;return t+=r.deflects*12,t+=r.ghoststeps*28,t+=r.perfectDodges*24,t+=r.switchStrikes*10,t+=r.executions*20,r.duelTime<65?t+=25:r.duelTime<100&&(t+=12),t-=Math.floor(r.damageTaken*.4),t>=75?"S":t>=45?"A":t>=20?"B":"C"}class yv{constructor({onRematch:t}){this.overlay=document.getElementById("end-screen-overlay"),this.titleEl=document.getElementById("end-title"),this.subtitleEl=document.getElementById("end-subtitle"),this.summaryCard=document.getElementById("end-summary-card"),this.timeEl=document.getElementById("summary-time"),this.deflectsEl=document.getElementById("summary-deflects"),this.ghoststepsEl=document.getElementById("summary-ghoststeps"),this.pdodgesEl=document.getElementById("summary-pdodges"),this.rankEl=document.getElementById("summary-rank"),this.actionBtn=document.getElementById("end-action-btn"),this._showDelayTimer=null,this.actionBtn&&t&&this.actionBtn.addEventListener("click",()=>t())}show(t,e){this.hide();const n=t==="victory",i=n?1150:450;n?document.body.classList.add("victory-vignette"):document.body.classList.add("defeated-fade"),this._showDelayTimer=window.setTimeout(()=>{if(this.overlay.classList.remove("hidden","victory","defeat"),this.overlay.classList.add("visible",n?"victory":"defeat"),n){this.titleEl.textContent="VICTORY",this.subtitleEl.textContent="KUROGANE, THE RAIN-FORGED · FELLED",this.summaryCard.classList.remove("hidden"),this.timeEl.textContent=Su(e.duelTime),this.deflectsEl.textContent=String(e.deflects),this.ghoststepsEl.textContent=String(e.ghoststeps),this.pdodgesEl.textContent=String(e.perfectDodges);const s=vv(e);this.rankEl.textContent=s,this.rankEl.className=`summary-rank rank-${s.toLowerCase()}`,this.actionBtn.textContent="REMATCH [R]"}else this.titleEl.textContent="DEFEATED",this.subtitleEl.textContent="THE RAIN CLAIMS ANOTHER BLADE",this.summaryCard.classList.add("hidden"),this.actionBtn.textContent="RISE AGAIN [R]"},i)}hide(){this._showDelayTimer&&(window.clearTimeout(this._showDelayTimer),this._showDelayTimer=null),document.body.classList.remove("defeated-fade","victory-vignette"),this.overlay.classList.remove("visible","victory","defeat"),this.overlay.classList.add("hidden")}}class Mv{constructor({onEnterDuel:t,onEnterSparring:e,onOpenCreator:n,saveManager:i=null,onSelectSlot:s=null,onDeleteSlot:a=null,onImportSlot:o=null}){this.overlay=document.getElementById("title-screen-overlay"),this.enterBtn=document.getElementById("title-enter-btn"),this.sparringBtn=document.getElementById("title-sparring-btn"),this.customizeBtn=document.getElementById("title-customize-btn"),this.controlsBtn=document.getElementById("title-controls-btn"),this.controlsPanel=document.getElementById("title-controls-panel"),this.slotsGrid=document.getElementById("save-slots-grid"),this.importInput=document.getElementById("save-import-input"),this.isVisible=!0,this.orbitAngle=.25,this._onEnterDuel=t,this.saveManager=i,this._onSelectSlot=s,this._onDeleteSlot=a,this._onImportSlot=o,this._pendingImportSlot=1,this.importInput&&this.importInput.addEventListener("change",l=>{const c=l.target.files&&l.target.files[0];if(!c)return;const h=new FileReader;h.onload=()=>{const u=String(h.result||"");this._onImportSlot&&this._onImportSlot(this._pendingImportSlot,u),this.renderSaveSlots()},h.readAsText(c),this.importInput.value=""}),this.enterBtn&&this.enterBtn.addEventListener("click",()=>this.triggerEnter()),this.sparringBtn&&e&&this.sparringBtn.addEventListener("click",()=>{this.hide(),e()}),this.customizeBtn&&n&&this.customizeBtn.addEventListener("click",()=>{this.hide(),n()}),this.controlsBtn&&this.controlsPanel&&this.controlsBtn.addEventListener("click",()=>{this.controlsPanel.classList.toggle("hidden")}),this.renderSaveSlots()}_formatTimestamp(t){try{const e=new Date(t);return e.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}catch{return""}}renderSaveSlots(){if(!this.slotsGrid||!this.saveManager)return;const t=this.saveManager.getSlotSummaries();this.slotsGrid.innerHTML="",t.forEach(e=>{const n=document.createElement("div");n.className=`save-slot-card${e.active?" active":""}${e.empty?" empty":""}`,e.empty?n.innerHTML=`
          <div class="slot-head">
            <span class="slot-num">SLOT ${e.slot}</span>
            <span class="slot-tag">${e.active?"ACTIVE":"EMPTY"}</span>
          </div>
          <div class="slot-empty-label">NEW JOURNEY</div>
          <div class="slot-actions">
            <button type="button" class="slot-act-btn" data-act="import">IMPORT</button>
          </div>
        `:n.innerHTML=`
          <div class="slot-head">
            <span class="slot-num">SLOT ${e.slot} · LV.${e.level}</span>
            <span class="slot-tag">${e.active?"ACTIVE":"SELECT"}</span>
          </div>
          <div class="slot-class">${e.className}</div>
          <div class="slot-meta">BOSSES ${e.bossesSlain}/4 · WEAPONS ${e.weaponsCount}/5</div>
          <div class="slot-time">${this._formatTimestamp(e.updatedAt)}</div>
          <div class="slot-actions">
            <button type="button" class="slot-act-btn" data-act="export">EXPORT</button>
            <button type="button" class="slot-act-btn" data-act="import">IMPORT</button>
            <button type="button" class="slot-act-btn danger" data-act="delete">DELETE</button>
          </div>
        `,n.addEventListener("click",()=>{this._onSelectSlot&&this._onSelectSlot(e.slot),this.renderSaveSlots()}),n.querySelectorAll(".slot-act-btn").forEach(i=>{i.addEventListener("click",s=>{s.stopPropagation();const a=i.getAttribute("data-act");a==="export"?this.saveManager.exportSlotJson(e.slot):a==="import"&&this.importInput?(this._pendingImportSlot=e.slot,this.importInput.click()):a==="delete"&&(this._onDeleteSlot&&this._onDeleteSlot(e.slot),this.renderSaveSlots())})}),this.slotsGrid.appendChild(n)})}show(){this.isVisible=!0,this.renderSaveSlots(),this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}hide(){this.isVisible=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden"))}triggerEnter(){this.isVisible&&(this.hide(),this._onEnterDuel&&this._onEnterDuel())}updateAmbientCamera(t,e,n={x:0,y:0,z:22}){if(!this.isVisible)return;this.orbitAngle+=t*.14;const i=12.5,s=n.y+4.4+Math.sin(this.orbitAngle*1.4)*.35;e.position.set(n.x+Math.sin(this.orbitAngle)*i,s,n.z+Math.cos(this.orbitAngle)*i),e.lookAt(n.x,n.y+1.55,n.z)}}const xh="inkblade_settings_v1",Js={master:.78,sfx:.85,music:.7,quality:"high",style:"sumie"};class Sv{constructor({onResume:t,onOpenSkillTree:e,onRestart:n,onReturnTitle:i,onSettingsChange:s}){this.overlay=document.getElementById("pause-overlay"),this.resumeBtn=document.getElementById("pause-resume-btn"),this.cultivateBtn=document.getElementById("pause-cultivate-btn"),this.restartBtn=document.getElementById("pause-restart-btn"),this.titleBtn=document.getElementById("pause-title-btn"),this.masterSlider=document.getElementById("slider-master"),this.sfxSlider=document.getElementById("slider-sfx"),this.musicSlider=document.getElementById("slider-music"),this.masterVal=document.getElementById("val-master"),this.sfxVal=document.getElementById("val-sfx"),this.musicVal=document.getElementById("val-music"),this.styleBtn=document.getElementById("toggle-style-btn"),this.qualityBtn=document.getElementById("toggle-quality-btn"),this.isPaused=!1,this.settings=this._loadSettings(),this._onSettingsChange=s,this._syncControlsFromSettings(),this.resumeBtn&&t&&this.resumeBtn.addEventListener("click",()=>t()),this.cultivateBtn&&e&&this.cultivateBtn.addEventListener("click",()=>e()),this.restartBtn&&n&&this.restartBtn.addEventListener("click",()=>n()),this.titleBtn&&i&&this.titleBtn.addEventListener("click",()=>i());const a=(o,l)=>{o&&o.addEventListener("input",()=>{this.settings[l]=Number(o.value)/100,this._syncControlsFromSettings(),this._saveAndEmit()})};a(this.masterSlider,"master"),a(this.sfxSlider,"sfx"),a(this.musicSlider,"music"),this.styleBtn&&this.styleBtn.addEventListener("click",()=>{this.settings.style=this.settings.style==="sumie"?"realism":"sumie",this._syncControlsFromSettings(),this._saveAndEmit()}),this.qualityBtn&&this.qualityBtn.addEventListener("click",()=>{this.settings.quality=this.settings.quality==="high"?"performance":"high",this._syncControlsFromSettings(),this._saveAndEmit()}),this._onSettingsChange&&this._onSettingsChange({...this.settings})}_loadSettings(){try{const t=localStorage.getItem(xh);if(!t)return{...Js};const e=JSON.parse(t);return{master:typeof e.master=="number"?e.master:Js.master,sfx:typeof e.sfx=="number"?e.sfx:Js.sfx,music:typeof e.music=="number"?e.music:Js.music,quality:e.quality==="performance"?"performance":"high",style:e.style==="realism"?"realism":"sumie"}}catch{return{...Js}}}_saveAndEmit(){try{localStorage.setItem(xh,JSON.stringify(this.settings))}catch{}this._onSettingsChange&&this._onSettingsChange({...this.settings})}_syncControlsFromSettings(){const t=Math.round(this.settings.master*100),e=Math.round(this.settings.sfx*100),n=Math.round(this.settings.music*100);this.masterSlider&&(this.masterSlider.value=String(t)),this.sfxSlider&&(this.sfxSlider.value=String(e)),this.musicSlider&&(this.musicSlider.value=String(n)),this.masterVal&&(this.masterVal.textContent=`${t}%`),this.sfxVal&&(this.sfxVal.textContent=`${e}%`),this.musicVal&&(this.musicVal.textContent=`${n}%`),this.styleBtn&&(this.styleBtn.textContent=this.settings.style==="sumie"?"SUMI-E INK":"MOONLIT REALISM",this.styleBtn.classList.toggle("perf",this.settings.style==="realism")),this.qualityBtn&&(this.qualityBtn.textContent=this.settings.quality==="high"?"HIGH":"PERFORMANCE",this.qualityBtn.classList.toggle("perf",this.settings.quality==="performance"))}open(){this.isPaused=!0,this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isPaused=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden"))}toggle(){return this.isPaused?this.close():this.open(),this.isPaused}}class Tv{constructor({inventory:t,onLoadoutChange:e,onUpgrade:n,onResetBosses:i,onClose:s}){this.inventory=t,this.onLoadoutChange=e,this.onUpgrade=n,this.onResetBosses=i,this.onClose=s,this.overlay=document.getElementById("blacksmith-overlay"),this.inkEl=document.getElementById("armory-ink"),this.stonesEl=document.getElementById("armory-stones"),this.listEl=document.getElementById("armory-weapon-list"),this.resetBossesBtn=document.getElementById("armory-reset-bosses-btn"),this.closeBtn=document.getElementById("armory-close-btn"),this.isOpen=!1,this.closeBtn&&this.closeBtn.addEventListener("click",()=>this.close()),this.resetBossesBtn&&this.onResetBosses&&this.resetBossesBtn.addEventListener("click",()=>{this.onResetBosses(),this.render()})}open(){this.isOpen=!0,this.render(),this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isOpen&&(this.isOpen=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden")),this.onClose&&this.onClose())}toggle(){return this.isOpen?this.close():this.open(),this.isOpen}render(){if(!this.listEl)return;const t=this.inventory.state;this.inkEl&&(this.inkEl.textContent=String(t.spiritInk)),this.stonesEl&&(this.stonesEl.textContent=String(t.forgingStones)),this.listEl.innerHTML="";for(const e of Z_){const n=gn[e],i=this.inventory.isUnlocked(e),s=this.inventory.getUpgradeLevel(e),a=t.primarySlot===e,o=t.secondarySlot===e,l=this.inventory.getNextUpgradeCost(e),c=this.inventory.canUpgrade(e),h=Math.round(n.baseAtk*this.inventory.getDamageMultiplier(e)),u=Math.round(n.basePosture*this.inventory.getPostureMultiplier(e)),d=Math.round(n.baseAtk*(1+Math.min(il,s+1)*.12)),f=Math.round(n.basePosture*(1+Math.min(il,s+1)*.1)),m=s>=5?"SOVEREIGN TRAIL (+5)":s>=3?"EVOLVED TRAIL (+3)":s===2?"NEXT: +3 EVOLVED TRAIL":s===4?"NEXT: +5 SOVEREIGN TRAIL":"STANDARD INK TRAIL",_=document.createElement("div");_.className=`armory-item${i?"":" locked"}${a||o?" equipped":""}`;const g=a?"SLOT I":o?"SLOT II":i?"":"LOCKED";if(_.innerHTML=`
        <div class="armory-item-head">
          <div>
            <span class="armory-wname">${n.name}${i&&s>0?` <span class="armory-plus">+${s}</span>`:""}</span>
            <span class="armory-tier">${i?m:n.source}</span>
          </div>
          ${g?`<span class="armory-slot-pill ${i?"":"locked-pill"}">${g}</span>`:""}
        </div>
        <div class="armory-desc">${n.desc}</div>
        <div class="armory-stats">
          <span>ATK: <b>${h}</b>${l&&i?` → <b class="stat-up">${d}</b>`:""}</span>
          <span>SHA-CHI: <b>${u}</b>${l&&i?` → <b class="stat-up">${f}</b>`:""}</span>
        </div>
      `,i){const p=document.createElement("div");p.className="armory-actions";const v=document.createElement("button");v.type="button",v.className=`armory-btn${a?" active":""}`,v.textContent=a?"SLOT I ✓":"EQUIP I",v.addEventListener("click",()=>{this.inventory.equipSlot(0,e),this.render(),this.onLoadoutChange&&this.onLoadoutChange()});const y=document.createElement("button");y.type="button",y.className=`armory-btn${o?" active":""}`,y.textContent=o?"SLOT II ✓":"EQUIP II",y.addEventListener("click",()=>{this.inventory.equipSlot(1,e),this.render(),this.onLoadoutChange&&this.onLoadoutChange()});const x=document.createElement("button");x.type="button",x.className=`armory-btn forge-btn${c?"":" disabled"}`,l?(x.textContent=`FORGE +${s+1} (${l.stones} Stone · ${l.ink} Ink)`,x.disabled=!c,x.addEventListener("click",()=>{this.inventory.upgradeWeapon(e)&&(this.render(),this.onUpgrade&&this.onUpgrade(e,this.inventory.getUpgradeLevel(e)))})):(x.textContent="MAX FORGED (+5)",x.disabled=!0),p.append(v,y,x),_.appendChild(p)}this.listEl.appendChild(_)}}}class Ev{constructor({progression:t,inventory:e,player:n,onChange:i=null,onClose:s=null}){this.progression=t,this.inventory=e,this.player=n,this.onChange=i,this.onClose=s,this.overlay=document.getElementById("skilltree-overlay"),this.levelLabel=document.getElementById("st-level-label"),this.xpLabel=document.getElementById("st-xp-label"),this.attrPtsEl=document.getElementById("st-attr-pts"),this.skillPtsEl=document.getElementById("st-skill-pts"),this.inkEl=document.getElementById("st-ink-count"),this.attrListEl=document.getElementById("st-attr-list"),this.branchesEl=document.getElementById("st-branches-grid"),this.detailTitleEl=document.getElementById("st-detail-title"),this.detailBranchEl=document.getElementById("st-detail-branch"),this.detailDescEl=document.getElementById("st-detail-desc"),this.detailStatusEl=document.getElementById("st-detail-status"),this.unlockBtn=document.getElementById("st-unlock-btn"),this.respecBtn=document.getElementById("st-respec-btn"),this.closeBtn=document.getElementById("st-close-btn"),this.isOpen=!1,this.selectedSkillId="blade_keen",this.closeBtn&&this.closeBtn.addEventListener("click",()=>this.close()),this.unlockBtn&&this.unlockBtn.addEventListener("click",()=>{this.selectedSkillId&&this.progression.unlockSkill(this.selectedSkillId)&&(this.render(),this.onChange&&this.onChange("skill"))}),this.respecBtn&&this.respecBtn.addEventListener("click",()=>{this.progression.respec(this.inventory)&&(this.render(),this.onChange&&this.onChange("respec"))})}open(){this.isOpen=!0,this.render(),this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isOpen&&(this.isOpen=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden")),this.onClose&&this.onClose())}toggle(){return this.isOpen?this.close():this.open(),this.isOpen}_getAttrPreview(t){const e=this.player.classConfig||{maxHp:210,maxPosture:130,dodgeCooldown:.48},n=this.progression.state.attributes;if(t==="vitality"){const a=Math.round(e.maxHp+n.vitality*25),o=Math.round(e.maxHp+(n.vitality+1)*25);return`HP ${a} → ${o}`}if(t==="spirit"){const a=Math.round(e.maxPosture+n.spirit*20),o=Math.round(e.maxPosture+(n.spirit+1)*20);return`SHA-CHI ${a} → ${o}`}if(t==="might"){const a=Math.round((1+n.might*.045)*100),o=Math.round((1+(n.might+1)*.045)*100);return`ATK ${a}% → ${o}%`}const i=Math.max(.2,e.dodgeCooldown*Math.max(.45,1-n.agility*.03)),s=Math.max(.2,e.dodgeCooldown*Math.max(.45,1-(n.agility+1)*.03));return`DODGE CD ${i.toFixed(2)}s → ${s.toFixed(2)}s`}_findSkillMeta(t){for(const e of er){const n=e.nodes.find(i=>i.id===t);if(n)return{branch:e,node:n}}return{branch:er[0],node:er[0].nodes[0]}}render(){const t=this.progression.state,e=this.progression.getXpNeeded();if(this.levelLabel&&(this.levelLabel.textContent=`LV. ${t.level}`),this.xpLabel&&(this.xpLabel.textContent=`XP ${t.xp} / ${e}`),this.attrPtsEl&&(this.attrPtsEl.textContent=String(t.attributePoints)),this.skillPtsEl&&(this.skillPtsEl.textContent=String(t.skillPoints)),this.inkEl&&(this.inkEl.textContent=String(this.inventory.state.spiritInk)),this.attrListEl&&(this.attrListEl.innerHTML="",Object.values(jx).forEach(n=>{const i=t.attributes[n.id]||0,s=t.attributePoints>0,a=document.createElement("div");a.className="st-attr-card",a.innerHTML=`
          <div class="st-attr-top">
            <div>
              <span class="st-attr-name">${n.name}</span>
              <span class="st-attr-val">${i}</span>
            </div>
            <button type="button" class="st-attr-plus" ${s?"":"disabled"}>+1</button>
          </div>
          <div class="st-attr-preview">${this._getAttrPreview(n.id)}</div>
          <div class="st-attr-sub">${n.summary}</div>
        `,a.querySelector(".st-attr-plus").addEventListener("click",()=>{this.progression.spendAttribute(n.id)&&(this.render(),this.onChange&&this.onChange("attribute"))}),this.attrListEl.appendChild(a)})),this.branchesEl&&(this.branchesEl.innerHTML="",er.forEach(n=>{const i=document.createElement("div");i.className=`st-branch st-branch-${n.id}`,i.style.setProperty("--branch-color",n.color);const s=document.createElement("div");s.className="st-branch-header",s.textContent=n.name,i.appendChild(s);const a=document.createElement("div");a.className="st-node-chain",n.nodes.forEach((o,l)=>{const c=this.progression.hasSkill(o.id),h=this.progression.canUnlockSkill(o.id),u=this.selectedSkillId===o.id;if(l>0){const f=this.progression.hasSkill(n.nodes[l-1].id),m=document.createElement("div");m.className=`st-connector-wrap${c?" lit":f?" ready":""}`,m.innerHTML=`
              <svg class="st-connector-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0 C10.8 8 13.2 16 12 24" fill="none" stroke-width="2.6" stroke-linecap="round"/>
              </svg>
            `,a.appendChild(m)}const d=document.createElement("button");d.type="button",d.className=`st-node${c?" unlocked":h?" available":" locked"}${u?" selected":""}`,d.innerHTML=`
            <span class="st-node-tier">TIER ${l+1}</span>
            <span class="st-node-name">${o.name}</span>
            <span class="st-node-badge">${c?"MASTERED":h?"UNLOCK":"SEALED"}</span>
          `,d.addEventListener("mouseenter",()=>{this.selectedSkillId=o.id,this._renderDetail()}),d.addEventListener("click",()=>{if(this.selectedSkillId=o.id,h&&this.progression.unlockSkill(o.id)){this.render(),this.onChange&&this.onChange("skill");return}this.render()}),a.appendChild(d)}),i.appendChild(a),this.branchesEl.appendChild(i)})),this.respecBtn){const n=this.progression.canRespec(this.inventory);this.respecBtn.disabled=!n,this.respecBtn.textContent=`RESPEC ALL · ${ol} SPIRIT INK`}this._renderDetail()}_renderDetail(){const{branch:t,node:e}=this._findSkillMeta(this.selectedSkillId),n=this.progression.hasSkill(e.id),i=this.progression.canUnlockSkill(e.id);if(this.detailTitleEl&&(this.detailTitleEl.textContent=e.name.toUpperCase()),this.detailBranchEl&&(this.detailBranchEl.textContent=t.name,this.detailBranchEl.style.color=t.color),this.detailDescEl&&(this.detailDescEl.textContent=e.desc),this.detailStatusEl)if(n)this.detailStatusEl.textContent="TECHNIQUE MASTERED";else if(i)this.detailStatusEl.textContent="READY TO LEARN · 1 SKILL POINT";else if(e.requires&&!this.progression.hasSkill(e.requires)){const s=this._findSkillMeta(e.requires);this.detailStatusEl.textContent=`REQUIRES: ${s.node.name.toUpperCase()}`}else this.detailStatusEl.textContent="NEED 1 SKILL POINT (LEVEL UP OR SLAY A NEW BOSS)";this.unlockBtn&&(this.unlockBtn.disabled=!i,this.unlockBtn.textContent=n?"MASTERED":"LEARN TECHNIQUE (1 PT)")}}const co="inkblade_character_v1",wn={classId:"shadowRonin",headgear:"strawHat",mantle:"scarf",accent:"crimson"},vh={shadowRonin:"Balanced HP & Sha-Chi · +25% Deflect & Ghoststep posture damage.",ironJuggernaut:"+35% Max HP & Sha-Chi Posture · +20% Heavy & Odachi stagger.",windDancer:"+20% Move Speed · -30% Dodge cooldown · +30% Perfect Dodge & Switch-Strike recovery."};class bv{constructor({onChange:t,onClose:e}){this.overlay=document.getElementById("creator-overlay"),this.doneBtn=document.getElementById("creator-done-btn"),this.classDescEl=document.getElementById("creator-class-desc"),this.isOpen=!1,this.config=this._load(),this._onChange=t,this._onClose=e,this._bindOptionGroup("classId","[data-class]"),this._bindOptionGroup("headgear","[data-headgear]"),this._bindOptionGroup("mantle","[data-mantle]"),this._bindOptionGroup("accent","[data-accent]"),this.doneBtn&&this.doneBtn.addEventListener("click",()=>this.close()),this._syncUI(),this._onChange&&this._onChange({...this.config})}_load(){try{const t=localStorage.getItem(co);if(!t)return{...wn};const e=JSON.parse(t);return{classId:e.classId||wn.classId,headgear:e.headgear||wn.headgear,mantle:e.mantle||wn.mantle,accent:e.accent||wn.accent}}catch{return{...wn}}}_saveAndEmit(){try{localStorage.setItem(co,JSON.stringify(this.config))}catch{}this._syncUI(),this._onChange&&this._onChange({...this.config})}_bindOptionGroup(t,e){if(!this.overlay)return;const n=this.overlay.querySelectorAll(e),i=e.slice(1,-1);n.forEach(s=>{s.addEventListener("click",()=>{const a=s.getAttribute(i);a&&(this.config[t]=a,this._saveAndEmit())})})}_syncUI(){if(!this.overlay)return;const t=(e,n)=>{this.overlay.querySelectorAll(`[${e}]`).forEach(i=>{i.classList.toggle("active",i.getAttribute(e)===n)})};t("data-class",this.config.classId),t("data-headgear",this.config.headgear),t("data-mantle",this.config.mantle),t("data-accent",this.config.accent),this.classDescEl&&(this.classDescEl.textContent=vh[this.config.classId]||vh.shadowRonin)}exportConfig(){return{...this.config}}loadConfig(t,e=!0){!t||typeof t!="object"?this.config={...wn}:this.config={classId:t.classId||wn.classId,headgear:t.headgear||wn.headgear,mantle:t.mantle||wn.mantle,accent:t.accent||wn.accent};try{localStorage.setItem(co,JSON.stringify(this.config))}catch{}this._syncUI(),e&&this._onChange&&this._onChange({...this.config})}open(){this.isOpen=!0,this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isOpen=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden")),this._onClose&&this._onClose()}}class wv{constructor(){this.wrap=document.getElementById("minimap-wrap"),this.canvas=document.getElementById("minimap-canvas"),this.zoneLabel=document.getElementById("minimap-zone"),this.ctx=this.canvas?this.canvas.getContext("2d"):null}setVisible(t){this.wrap&&this.wrap.classList.toggle("hud-hidden",!t)}_worldToMap(t,e,n){const i=n/(ra*.85);return{x:n*.5+t*i,y:n*.5+e*i}}_getCurrentZoneName(t,e){return Math.hypot(t-Xt.bossArena.x,e-Xt.bossArena.z)<21?"MISTY COURTYARD RUINS":Math.hypot(t-Xt.shrine.x,e-Xt.shrine.z)<16?"WAYFARER SHRINE":Math.hypot(t-Xt.mountainSummit.x,e-Xt.mountainSummit.z)<21?"SHAN SHUI SUMMIT":Math.hypot(t-Xt.bambooGrove.x,e-Xt.bambooGrove.z)<21?"AUTUMN BAMBOO CROSSING":Math.hypot(t-Xt.shadowGorge.x,e-Xt.shadowGorge.z)<20?"SHADOW RIVER GORGE":Math.abs(e-$i(t))<11?"INK-SPAN RIVER":"SUMI-E VALLEY"}update(t,e,n=[],i=[]){if(!this.ctx||!this.canvas)return;const s=this.ctx,a=this.canvas.width,o=a*.5;s.clearRect(0,0,a,a),s.save(),s.beginPath(),s.arc(o,o,o-2,0,Math.PI*2),s.clip(),s.fillStyle="#e7e1d4",s.fillRect(0,0,a,a),s.strokeStyle="rgba(54, 78, 94, 0.72)",s.lineWidth=9,s.beginPath();for(let h=-120;h<=120;h+=8){const u=this._worldToMap(h,$i(h),a);h===-120?s.moveTo(u.x,u.y):s.lineTo(u.x,u.y)}s.stroke(),s.strokeStyle="#9c2228",s.lineWidth=4,Us.forEach(h=>{const u=this._worldToMap(h.x,h.zCenter-h.halfLength,a),d=this._worldToMap(h.x,h.zCenter+h.halfLength,a);s.beginPath(),s.moveTo(u.x,u.y),s.lineTo(d.x,d.y),s.stroke()});const l=this._worldToMap(Xt.shrine.x,Xt.shrine.z,a);s.fillStyle="#c48f28",s.beginPath(),s.arc(l.x,l.y,4,0,Math.PI*2),s.fill();for(let h=0;h<i.length;h++){const u=i[h];if(u.opened)continue;const d=this._worldToMap(u.def.x,u.def.z,a);s.fillStyle="#e0a528",s.fillRect(d.x-2.5,d.y-2.5,5,5),s.strokeStyle="#14171e",s.lineWidth=.8,s.strokeRect(d.x-2.5,d.y-2.5,5,5)}for(let h=0;h<n.length;h++){const u=n[h],d=this._worldToMap(u.position.x,u.position.z,a);s.strokeStyle=u.isDead?"rgba(40, 44, 52, 0.25)":"rgba(18, 20, 26, 0.5)",s.lineWidth=1.2,s.beginPath(),s.arc(d.x,d.y,7,0,Math.PI*2),s.stroke(),u.isDead?(s.strokeStyle="rgba(80, 84, 92, 0.75)",s.lineWidth=1.6,s.beginPath(),s.moveTo(d.x-3,d.y-3),s.lineTo(d.x+3,d.y+3),s.moveTo(d.x+3,d.y-3),s.lineTo(d.x-3,d.y+3),s.stroke()):(s.fillStyle="#d9222a",s.save(),s.translate(d.x,d.y),s.rotate(Math.PI/4),s.fillRect(-3.5,-3.5,7,7),s.restore())}const c=this._worldToMap(t.x,t.z,a);s.save(),s.translate(c.x,c.y),s.rotate(-e+Math.PI),s.fillStyle="#0c0e14",s.beginPath(),s.moveTo(0,-6),s.lineTo(-4,4.5),s.lineTo(0,2.2),s.lineTo(4,4.5),s.closePath(),s.fill(),s.restore(),s.restore(),s.strokeStyle="#14171e",s.lineWidth=2.5,s.beginPath(),s.arc(o,o,o-2,0,Math.PI*2),s.stroke(),s.fillStyle="#c9262e",s.font="bold 9px sans-serif",s.textAlign="center",s.fillText("N",o,12),this.zoneLabel&&(this.zoneLabel.textContent=this._getCurrentZoneName(t.x,t.z))}}const yh="./media/boss-intro.mp4",Mh="./media/boss-theme.mp3";class Av{constructor({audioEngine:t}){this.audioEngine=t,this.hasIntroVideo=!1,this.hasThemeAudio=!1,this.themeEl=null,this.muted=!1,this.phase=1,this.musicMix=.55,this.isIntroActive=!1,this.isProceduralIntro=!1,this.introTimer=0,this.introDuration=3.6,this._onIntroComplete=null,this.videoOverlay=document.getElementById("intro-video-overlay"),this.videoEl=document.getElementById("intro-video"),this.titleOverlay=document.getElementById("intro-title-overlay"),this.skipBtn=document.getElementById("intro-skip-btn"),this._onSkipKey=this._onSkipKey.bind(this),this._onSkipClick=()=>this.skipIntro(),this._onVideoEnded=()=>this._finishIntro(),this.skipBtn&&this.skipBtn.addEventListener("click",this._onSkipClick),this.videoEl&&this.videoEl.addEventListener("ended",this._onVideoEnded)}async _probeAsset(t,e){try{const n=await fetch(t,{method:"HEAD"});if(!n.ok)return!1;const i=(n.headers.get("content-type")||"").toLowerCase();return i.startsWith(e)||i==="application/octet-stream"}catch{return!1}}async init(){const[t,e]=await Promise.all([this._probeAsset(yh,"video/"),this._probeAsset(Mh,"audio/")]);this.hasIntroVideo=t,this.hasThemeAudio=e,this.hasThemeAudio&&(this.themeEl=new Audio(Mh),this.themeEl.loop=!0,this.themeEl.volume=.42,this.themeEl.muted=this.muted)}startIntro(t){if(this._onIntroComplete=t,this.isIntroActive=!0,this.introTimer=0,window.addEventListener("keydown",this._onSkipKey),this.skipBtn&&this.skipBtn.classList.remove("hidden"),this.hasIntroVideo&&this.videoEl&&this.videoOverlay){this.isProceduralIntro=!1,this.videoEl.src=yh,this.videoEl.currentTime=0,this.videoEl.muted=!0,this.videoOverlay.classList.remove("hidden");const e=this.videoEl.play();e&&typeof e.catch=="function"&&e.catch(()=>{this.videoOverlay.classList.add("hidden"),this._startProceduralIntro()})}else this._startProceduralIntro()}_startProceduralIntro(){this.isProceduralIntro=!0,this.introTimer=0,this.titleOverlay&&(this.titleOverlay.classList.remove("hidden"),this.titleOverlay.classList.add("visible"))}_onSkipKey(t){this.isIntroActive&&(t.code==="Space"||t.code==="Escape")&&(t.preventDefault(),this.skipIntro())}skipIntro(){this.isIntroActive&&this._finishIntro()}_finishIntro(){if(this.isIntroActive&&(this.isIntroActive=!1,this.isProceduralIntro=!1,window.removeEventListener("keydown",this._onSkipKey),this.skipBtn&&this.skipBtn.classList.add("hidden"),this.videoOverlay&&this.videoOverlay.classList.add("hidden"),this.videoEl&&(this.videoEl.pause(),this.videoEl.currentTime=0),this.titleOverlay&&(this.titleOverlay.classList.remove("visible"),this.titleOverlay.classList.add("hidden")),this.startTheme(),this._onIntroComplete)){const t=this._onIntroComplete;this._onIntroComplete=null,t()}}updateProceduralIntro(t,e,n,i){if(!this.isIntroActive||!this.isProceduralIntro)return;this.introTimer+=t;const s=Math.min(1,this.introTimer/this.introDuration),a=s*s*(3-2*s),o=et.lerp(-Math.PI*.72,.14,a),l=et.lerp(9.8,11.4,a),c=et.lerp(4.4,3.1,a);e.position.set(Math.sin(o)*l,c,Math.cos(o)*l);const h=new R().lerpVectors(i,n,a*.45);h.y=et.lerp(1.65,1.38,a),e.lookAt(h),this.introTimer>=this.introDuration&&this._finishIntro()}startTheme(){if(this.hasThemeAudio&&this.themeEl){this.themeEl.muted=this.muted,this.themeEl.volume=this.phase>=2?.58:.42;const t=this.themeEl.play();t&&typeof t.catch=="function"&&t.catch(()=>{})}else this.audioEngine&&(this.audioEngine.setMusicPhase(this.phase),this.audioEngine.startProceduralMusic())}setPhase(t){this.phase=t>=2?2:1,this.hasThemeAudio&&this.themeEl?(this.themeEl.volume=this.phase>=2?.62:.42,this.themeEl.playbackRate=this.phase>=2?1.05:1):this.audioEngine&&this.audioEngine.setMusicPhase(this.phase)}setMusicMix(t){if(this.musicMix=Math.max(0,Math.min(1,t)),this.themeEl){const e=this.phase>=2?1.15:.85;this.themeEl.volume=Math.min(1,this.musicMix*e)}}setMuted(t){this.muted=t,this.themeEl&&(this.themeEl.muted=t)}}const Yi=1/60,Rv=.05,Tu="inkblade_slain_bosses_v1",Eu=document.getElementById("game-canvas"),Cv=document.getElementById("stats-overlay"),Iv=document.getElementById("stat-fps"),Pv=document.getElementById("stat-ms"),Lv=document.getElementById("stat-calls"),Dv=document.getElementById("stat-tris"),Sh=document.getElementById("controls-hint"),$r=document.getElementById("weapon-key"),ll=document.getElementById("toast-banner"),kn=document.getElementById("interact-prompt"),Th=document.getElementById("pointer-lock-pill"),zn=document.getElementById("dojo-selector"),en=new z_({canvas:Eu,antialias:!0,powerPreference:"high-performance"});en.setPixelRatio(Math.min(window.devicePixelRatio||1,2));en.setSize(window.innerWidth,window.innerHeight);en.shadowMap.enabled=!0;en.shadowMap.type=wh;en.toneMapping=Rh;en.toneMappingExposure=1.04;en.outputColorSpace=we;const Yn=new mf,Oe=new sx(Yn),Nv=new R(Xt.shrine.x,vn(Xt.shrine.x,Xt.shrine.z),Xt.shrine.z),nt=new yu({role:"player",position:Nv});nt.facingYaw=Math.PI;Yn.add(nt.root);function Bv(){try{const r=localStorage.getItem(Tu);return new Set(r?JSON.parse(r):[])}catch{return new Set}}function Ta(r){try{localStorage.setItem(Tu,JSON.stringify([...r]))}catch{}}const on=Bv(),Pn=Kx.map(r=>{const t=new R(r.spawn.x,vn(r.spawn.x,r.spawn.z),r.spawn.z),e=new yu({role:"boss",position:t,bossConfig:r});return e.facingYaw=0,on.has(r.id)&&(e.isDead=!0,e.hp=0,e.root.visible=!1),Yn.add(e.root),e});let Ln=Pn[0],$t=null,gr=!1;const _e=new rv(window.innerWidth/window.innerHeight);_e.update(Yi,nt.position,Ln.position);const Ve=new ov,ur=new uv(Yn),si=new nv,tn=new Q_;Oe.syncChestsFromInventory(tn);const Gt=new xv,Ss=new wv,Fe=new Av({audioEngine:Ve});Fe.init();let cl=!1;function Un(){cl&&(Ta(on),si.saveActive({character:wi.exportConfig(),progression:We.exportState(),inventory:tn.exportState(),slainBossIds:[...on]}))}const We=new Zx({onLevelUp:r=>{nt.applyProgression(We,!1),ur.spawnPerfectDodgeBurst(nt.position),Ve.playPerfectDodge(),Gt.showBanner("LEVEL UP · CULTIVATION ASCENDED",`LV. ${r} · +1 ATTR PT · +1 SKILL PT · PRESS [K]`,3),Un()},onChange:()=>{Gt.updateProgression(We)}}),dr=new Sa(Yn,{edgeColor:14231086,lifetime:.22}),Ts=new Sa(Yn,{edgeColor:14231086,lifetime:.2}),Vi=new Sa(Yn,{edgeColor:14394171,lifetime:.26}),Wi=new Sa(Yn,{edgeColor:4946175,lifetime:.24});let xe="title",bu="high",oa=0;function Ti(r){ll.textContent=r,ll.classList.add("visible"),oa=2.4}function Uv(r){r==="gamepad"?($r&&($r.textContent="D-Pad"),Sh.innerHTML="<span>L-Stick</span> Move &middot; <span>RB/X</span> Attack &middot; <span>RT/Y</span> Heavy &middot; <span>LB</span> Block/Deflect &middot; <span>B/A</span> Dodge &middot; <span>D-Pad</span> Switch &middot; <span>R3</span> Lock-On"):($r&&($r.textContent="Q"),Sh.innerHTML="<span>LMB</span> Basic Attack &middot; <span>F / Hold LMB</span> Heavy &middot; <span>RMB</span> Block / Deflect &middot; <span>Space</span> Dodge / Hold Sprint &middot; <span>Q / Wheel</span> Switch &middot; <span>K</span> Skills &middot; <span>I</span> Armory &middot; <span>MMB / Tab</span> Lock-On &middot; <span>E</span> Interact")}function fr(r){const t=tn.getUpgradeLevel(r);nt.setWeapon(r,t),Gt.updateWeapon(r,t);const e=gn[r]||gn.twinBlades;let n=r==="twinBlades"?nt.accentColorHex:e.trailColor;t>=5?n=16762941:t>=3&&(n=15751720),dr.material.uniforms.uEdgeColor.value.setHex(n),Ts.material.uniforms.uEdgeColor.value.setHex(n),dr.lifetime=t>=5?.3:t>=3?.26:.22,Ts.lifetime=t>=5?.28:.2,e.dualTrail||Ts.clear()}function wu(){on.clear(),Ta(on),Pn.forEach(r=>{r.root.visible=!0,r.reset(),r.position.y=vn(r.position.x,r.position.z)}),Ve.playPerfectDodge(),Gt.showCallout("ALL WORLD BOSSES REVIVED","gold"),Un()}const yn=new Tv({inventory:tn,onLoadoutChange:()=>{fr(tn.getActiveWeaponId()),Ve.playWeaponSwitch(),Un()},onUpgrade:(r,t)=>{Ve.playDeflect(),tn.getActiveWeaponId()===r&&fr(r),Gt.showCallout(`FORGED ${gn[r].shortName} +${t}`,"gold"),Un()},onResetBosses:()=>{wu()},onClose:()=>{Jt.clearBuffers(),xe==="playing"&&!Ce.isPaused&&!ln.isOpen&&!ie.duelEnded&&Jt.lockPointer(),Ze()}}),ln=new Ev({progression:We,inventory:tn,player:nt,onChange:r=>{nt.applyProgression(We,!0),Gt.updateProgression(We),Ve.playWeaponSwitch(),Un(),r==="respec"&&Gt.showCallout("CULTIVATION RESPEC COMPLETE","gold")},onClose:()=>{Jt.clearBuffers(),xe==="playing"&&!Ce.isPaused&&!yn.isOpen&&!ie.duelEnded&&Jt.lockPointer(),Ze()}});function kv(r){bu=r;const t=r==="performance";en.setPixelRatio(t?1:Math.min(window.devicePixelRatio||1,2)),en.shadowMap.enabled=!t,Oe.setQuality(r)}function Ze(){if(!Th)return;const r=xe==="playing"&&!Ce.isPaused&&!yn.isOpen&&!ln.isOpen&&!ie.duelEnded&&!Jt.isPointerLocked();Th.classList.toggle("hidden",!r)}function Nl(r){!r||r.isDead||($t=r,Ln=r,ie.setActiveBoss(r),Gt.setBossMeta(r.bossConfig),Gt.setBossPhase(r.phase),Gt.bossHud&&Gt.bossHud.classList.remove("hud-hidden"),_e.setLockedOn(!0),Oe.setPhase(r.phase),Fe.setPhase(r.phase))}function Ov(){if(!$t)return;const r=$t;$t=null,r.isDead||(r.reset(),r.position.y=vn(r.position.x,r.position.z)),_e.setLockedOn(!1),Oe.setPhase(1),Fe.setPhase(1),Gt.bossHud&&Gt.bossHud.classList.add("hud-hidden")}function Bl(r){const t=Pn.find(i=>i.bossId===r)||Pn[0];gr=!0,ie.isOpenWorld=!1,t.root.visible=!0,t.reset(),t.position.y=vn(t.position.x,t.position.z),nt.reset(),nt.applyCustomization(wi.config),nt.applyProgression(We,!1);const e=t.bossConfig.arenaCenter.x,n=t.bossConfig.arenaCenter.z+7.5;nt.position.set(e,vn(e,n),n),nt.facingYaw=Math.PI,ie.reset(),Vi.clear(),Wi.clear(),Nl(t),_e.initialized=!1,_e.update(Yi,nt.position,t.position),zn&&zn.querySelectorAll("[data-dojo-boss]").forEach(i=>{i.classList.toggle("active",i.getAttribute("data-dojo-boss")===r)}),Gt.showCallout(`SPARRING · ${t.bossConfig.shortName}`,"gold")}zn&&zn.querySelectorAll("[data-dojo-boss]").forEach(r=>{r.addEventListener("click",()=>{Bl(r.getAttribute("data-dojo-boss")),Jt.lockPointer()})});const wi=new bv({onChange:r=>{nt.applyCustomization(r),nt.applyProgression(We,!0),fr(tn.getActiveWeaponId()),Un()},onClose:()=>{Un(),xe="title",zs.show()}});function ar(){cl=!1;const r=si.readSlot(si.activeSlot);wi.loadConfig(r?r.character:null,!1),We.loadState(r?r.progression:null),tn.loadState(r?r.inventory:null),Oe.syncChestsFromInventory(tn),on.clear(),r&&Array.isArray(r.slainBossIds)&&r.slainBossIds.forEach(t=>on.add(t)),Ta(on),Pn.forEach(t=>{on.has(t.bossId)?(t.isDead=!0,t.hp=0,t.root.visible=!1):(t.root.visible=!0,t.reset(),t.position.y=vn(t.position.x,t.position.z))}),nt.applyCustomization(wi.config),nt.applyProgression(We,!1),fr(tn.getActiveWeaponId()),Gt.updateProgression(We),cl=!0}const zs=new Mv({saveManager:si,onSelectSlot:r=>{si.setActiveSlot(r),ar(),Ti(`ACTIVE SAVE · SLOT ${r}`)},onDeleteSlot:r=>{si.deleteSlot(r),si.activeSlot===r&&ar(),Ti(`CLEARED SAVE SLOT ${r}`)},onImportSlot:(r,t)=>{si.importSlotJson(r,t)?(si.setActiveSlot(r),ar(),Ti(`IMPORTED SAVE INTO SLOT ${r}`)):Ti("INVALID SAVE JSON FILE")},onEnterDuel:()=>{Ve.unlock(),Jt.clearBuffers(),Jt.lockPointer(),gr=!1,ie.isOpenWorld=!0,zn&&zn.classList.add("hidden"),xe="intro",Gt.setVisible(!1),Ss.setVisible(!1),Fe.startIntro(()=>{xe="playing",_e.setLockedOn(!1),_e.initialized=!1,_e.update(Yi,nt.position,Ln.position),Gt.setVisible(!0),Ss.setVisible(!0),Gt.bossHud&&Gt.bossHud.classList.add("hud-hidden"),Ze()})},onEnterSparring:()=>{Ve.unlock(),Jt.clearBuffers(),Jt.lockPointer(),xe="playing",Fe.startTheme(),Gt.setVisible(!0),Ss.setVisible(!0),zn&&zn.classList.remove("hidden"),Bl("kurogane"),Ze()},onOpenCreator:()=>{Jt.unlockPointer(),xe="creator",wi.open(),Ze()}}),Ul=new yv({onRematch:()=>kl()}),Ce=new Sv({onResume:()=>{Ce.close(),Jt.clearBuffers(),Jt.lockPointer(),Ze()},onOpenSkillTree:()=>{Ce.close(),ln.open(),Jt.unlockPointer(),Ze()},onRestart:()=>{Ce.close(),kl()},onReturnTitle:()=>{Ce.close(),Xv()},onSettingsChange:r=>{Ve.setVolumes({master:r.master,sfx:r.sfx,music:r.music}),Fe.setMusicMix(r.master*r.music),kv(r.quality),j_(Yn,r.style==="sumie")}}),ie=new _v({player:nt,boss:Ln,inventory:tn,progression:We,audio:Ve,impactVfx:ur,camera:_e,onCallout:(r,t)=>Gt.showCallout(r,t),onWeaponChange:fr,onSwitchStrike:()=>Gt.flashSwitchStrike(),onPhase2:r=>{Oe.setPhase(2),Fe.setPhase(2),Gt.showPhase2Banner(r.bossConfig)},onBossDefeated:r=>{on.add(r.bossId),Ta(on);const t=tn.awardBossKill(r.bossId),e=We.awardBossDefeat(r.bossId);$t=null,_e.setLockedOn(!1),Oe.setPhase(1),Fe.setPhase(1),Gt.bossHud&&Gt.bossHud.classList.add("hud-hidden");const n=Pn.filter(s=>!s.isDead).length,i=e.skillScroll?" · +1 SKILL SCROLL":"";Gt.showBanner("BOSS VANQUISHED",`+${e.xpGain} XP${i} · +${t.stones} STONES · +${t.ink} INK · ${n>0?`${n} LEFT`:"ALL FELLED"}`,3.4),Un()},onDuelEnd:(r,t)=>{Jt.unlockPointer(),Ul.show(r,t),Ze()}});let la=!1;function Fv(){la=!la,Cv.classList.toggle("hidden",!la)}function Hv(){Ve.unlock();const r=Ve.toggleMute();Fe.setMuted(r),xe==="playing"?Gt.showCallout(r?"AUDIO MUTED":"AUDIO ON","neutral"):Ti(r?"AUDIO MUTED":"AUDIO UNMUTED")}function Au(){if(xe!=="playing"||Ce.isPaused||ie.duelEnded)return;ln.isOpen&&ln.close(),yn.toggle()?Jt.unlockPointer():Jt.lockPointer(),Ze()}function zv(){if(xe!=="playing"||Ce.isPaused||ie.duelEnded)return;yn.isOpen&&yn.close(),ln.toggle()?Jt.unlockPointer():Jt.lockPointer(),Ze()}function Gv(){if(xe==="creator"){wi.close();return}if(ln.isOpen){ln.close();return}if(yn.isOpen){yn.close();return}if(xe!=="playing"||ie.duelEnded)return;Ce.toggle()?Jt.unlockPointer():Jt.lockPointer(),Ze()}function Vv(){if(!(xe!=="playing"||Ce.isPaused))if(_e.isLockedOn)_e.setLockedOn(!1),Ti("FREE EXPLORATION CAMERA");else{let r=null,t=30;for(const e of Pn){if(e.isDead||!e.root.visible)continue;const n=nt.position.distanceTo(e.position);n<t&&(t=n,r=e)}r&&(Nl(r),Ti(`LOCKED ON · ${r.bossConfig.shortName}`))}}function Wv(){if(xe!=="playing"||Ce.isPaused||yn.isOpen||ln.isOpen||ie.duelEnded)return;if($t&&$t.isStaggered&&!$t.isDead&&nt.position.distanceTo($t.position)<=3.6){Jt.lightBuffer=.24;return}const r=Oe.getNearestClosedChest(nt.position,3.2);if(r){const n=tn.openChest(r.def);if(n){Oe.markChestOpened(r.def.id),ur.spawnPerfectDodgeBurst(r.root.position),Ve.playPerfectDodge(),Ve.playWeaponSwitch();const i=[];n.weaponName&&i.push(`UNLOCKED ${n.weaponName}`),n.stones&&i.push(`+${n.stones} FORGING STONES`),n.ink&&i.push(`+${n.ink} SPIRIT INK`),i.push("+65 XP"),Gt.showBanner(n.weaponName?"WEAPON DISCOVERED":"TREASURE FOUND",i.join(" · "),3),We.addXp(65),Un()}return}if(Math.hypot(nt.position.x-Bs.x,nt.position.z-Bs.z)<3.4){Au();return}Math.hypot(nt.position.x-Xt.shrine.x,nt.position.z-Xt.shrine.z)<10.5&&(nt.hp=nt.maxHp,nt.posture=nt.maxPosture,on.size>0?wu():(Ve.playPerfectDodge(),Gt.showCallout("WAYFARER SHRINE · RESTORED & SAVED","gold"),Un()),ur.spawnPerfectDodgeBurst(nt.position))}function kl(){if(!(xe==="title"||xe==="creator")){if(Fe.isIntroActive&&Fe.skipIntro(),Ce.close(),Ul.hide(),gr){Bl(Ln?Ln.bossId:"kurogane"),Jt.lockPointer(),Ze();return}nt.reset(),nt.applyCustomization(wi.config),nt.applyProgression(We,!1),$t&&!$t.isDead&&($t.reset(),$t.position.y=vn($t.position.x,$t.position.z)),$t=null,ie.reset(),Oe.reset(),Fe.setPhase(1),Gt.reset(),Gt.setVisible(!0),Ss.setVisible(!0),Gt.bossHud&&Gt.bossHud.classList.add("hud-hidden"),dr.clear(),Ts.clear(),Vi.clear(),Wi.clear(),_e.setLockedOn(!1),_e.initialized=!1,xe="playing",_e.update(Yi,nt.position,Ln.position),Gt.showCallout("RETURNED TO SHRINE","neutral"),Jt.lockPointer(),Ze()}}function Xv(){Fe.isIntroActive&&Fe.skipIntro(),Un(),Ce.close(),yn.close(),ln.close(),Ul.hide(),Jt.unlockPointer(),gr=!1,zn&&zn.classList.add("hidden"),nt.reset(),nt.applyCustomization(wi.config),nt.applyProgression(We,!1),$t=null,ie.reset(),Oe.reset(),Ve.stopProceduralMusic(),Fe.setPhase(1),Gt.reset(),Gt.setVisible(!1),Ss.setVisible(!1),dr.clear(),Ts.clear(),Vi.clear(),Wi.clear(),_e.setLockedOn(!1),xe="title",zs.show(),Ze()}const Jt=new av({canvas:Eu,onToggleStats:Fv,onToggleMute:Hv,onReset:()=>{xe==="playing"&&!Ce.isPaused&&kl()},onTogglePause:Gv,onToggleLockOn:Vv,onInteract:Wv,onToggleArmory:Au,onToggleSkillTree:zv,onPointerLockChange:r=>{!r&&xe==="playing"&&!Ce.isPaused&&!yn.isOpen&&!ln.isOpen&&!ie.duelEnded&&Ce.open(),Ze()},onCanvasClick:()=>xe==="playing"&&!Ce.isPaused&&!yn.isOpen&&!ln.isOpen&&!ie.duelEnded&&!Jt.isPointerLocked()?(Jt.lockPointer(),!0):!1,onConfirm:()=>{xe==="title"&&zs.triggerEnter()},onGamepadConnected:()=>Ti("GAMEPAD CONNECTED"),onInputModeChange:Uv});function qv(){const r=window.innerWidth,t=window.innerHeight;en.setPixelRatio(bu==="performance"?1:Math.min(window.devicePixelRatio||1,2)),en.setSize(r,t),_e.resize(r/t)}window.addEventListener("resize",qv);"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const ms=new R,_i=new R,xi=new R;let vi=0,ho=0,Eh=performance.now(),uo=0,Zr=0,fo=16.67;function Yv(r){const t=r.bossConfig,e=t.arenaRadius-r.radius,n=r.position.x-t.arenaCenter.x,i=r.position.z-t.arenaCenter.z,s=n*n+i*i;if(s>e*e){const a=Math.sqrt(s);r.position.x=t.arenaCenter.x+n/a*e,r.position.z=t.arenaCenter.z+i/a*e}r.position.y=vn(r.position.x,r.position.z)}function Kv(r){if(Jt.update(r),oa>0&&(oa-=r,oa<=0&&ll.classList.remove("visible")),xe==="title"){vi+=r,nt.update(r,{lockTarget:null}),Pn.forEach(m=>{m.isDead||m.update(r,{lockTarget:null})}),Oe.update(vi,r,nt.position),zs.updateAmbientCamera(r,_e.camera,nt.position);return}if(xe==="creator"){vi+=r,nt.update(r,{lockTarget:null}),Oe.update(vi,r,nt.position),_e.updateCreatorPreview(r,nt.position);return}if(xe==="intro"||Fe.isIntroActive){vi+=r,nt.update(r,{lockTarget:null}),Oe.update(vi,r,nt.position),Fe.updateProceduralIntro(r,_e.camera,nt.position,Ln.position);return}if(Ce.isPaused||yn.isOpen||ln.isOpen)return;if(ie.hitstopTimer>0){ie.hitstopTimer=Math.max(0,ie.hitstopTimer-r),_e.updateShakeOnly(r),Gt.update(r,{player:nt,boss:Ln,stats:ie.stats});return}const t=ie.tickTimeScale(r),e=r*t;if(vi+=e,!gr&&!ie.duelEnded)if($t)$t.isDead||Math.hypot(nt.position.x-$t.bossConfig.arenaCenter.x,nt.position.z-$t.bossConfig.arenaCenter.z)>$t.bossConfig.leashRadius&&Ov();else for(const m of Pn){if(m.isDead)continue;if(Math.hypot(nt.position.x-m.bossConfig.arenaCenter.x,nt.position.z-m.bossConfig.arenaCenter.z)<=m.bossConfig.engageRadius){Nl(m),Gt.showCallout(m.bossConfig.name,"crimson");break}}if(kn){const m=Oe.getNearestClosedChest(nt.position,3.2),_=Math.hypot(nt.position.x-Bs.x,nt.position.z-Bs.z),g=Math.hypot(nt.position.x-Xt.shrine.x,nt.position.z-Xt.shrine.z);!!($t&&$t.isStaggered&&!$t.isDead&&nt.position.distanceTo($t.position)<=3.6)?(kn.textContent="[E] EXECUTION STRIKE",kn.classList.remove("hidden")):m&&!ie.duelEnded?(kn.textContent=`[E] OPEN CHEST · ${m.def.name.toUpperCase()}`,kn.classList.remove("hidden")):_<3.4&&!ie.duelEnded?(kn.textContent="[E] INK BLACKSMITH & ARMORY (OR PRESS I)",kn.classList.remove("hidden")):g<10.5&&!ie.duelEnded?(kn.textContent=on.size>0?"[E] REST & RESET BOSSES · [K] CULTIVATE":"[E] REST AT WAYFARER SHRINE · [K] CULTIVATE",kn.classList.remove("hidden")):kn.classList.add("hidden")}nt.heavyChargeProgress=Jt.getHeavyChargeProgress();const n=Jt.consumeCameraOrbit(r);(n.x!==0||n.y!==0)&&_e.addOrbitDelta(n.x,n.y);const i=Jt.getMoveAxes(),{forward:s,right:a}=_e.getPlanarBasis();ms.set(0,0,0).addScaledVector(s,i.y).addScaledVector(a,i.x),ms.lengthSq()>1e-4&&ms.normalize(),ie.duelEnded||(Jt.consumeDodge()&&nt.startDodge(ms.lengthSq()>.001?ms:null),ie.handlePlayerInput(Jt,e));const o=$t&&!$t.isDead&&!ie.duelEnded?ie.updateBossAI(e):null;nt.update(e,{moveWorldDir:ie.duelEnded?null:ms,sprint:!ie.duelEnded&&Jt.isSprinting(),lockTarget:_e.isLockedOn&&$t?$t.position:null});for(const m of Pn){if(!m.root.visible)continue;const _=m===$t&&!m.isDead;m.update(e,{moveWorldDir:_?o:null,sprint:!1,lockTarget:_?nt.position:null}),m.isDead||(nt.resolveSeparation(m),Yv(m))}ie.updateAttacks(e),sl(nt.position,nt.radius);const l=!!(nt.attack&&nt.attack.phase==="active");l&&(nt.getBladeBaseWorld(_i),nt.getBladeTipWorld(xi)),dr.update(e,{emitting:l,baseWorld:l?_i:null,tipWorld:l?xi:null,intensity:(nt.attack&&nt.attack.isHeavy?1.2:.98)*(nt.weaponUpgradeLevel>=5?1.35:nt.weaponUpgradeLevel>=3?1.15:1)});const c=l&&nt.hasOffhandBlade();c&&(nt.getOffhandBladeBaseWorld(_i),nt.getOffhandBladeTipWorld(xi)),Ts.update(e,{emitting:c,baseWorld:c?_i:null,tipWorld:c?xi:null,intensity:.92});const h=$t||Ln,u=!!(h&&h.attack&&h.attack.phase==="active");if(h&&h.attack&&h.attack.flashType==="blue")Vi.material.uniforms.uEdgeColor.value.setHex(39423),Wi.material.uniforms.uEdgeColor.value.setHex(39423);else if(h&&h.attack&&h.attack.flashType==="red")Vi.material.uniforms.uEdgeColor.value.setHex(16718372),Wi.material.uniforms.uEdgeColor.value.setHex(16718372);else if(h&&h.bossConfig){const m=h.phase>=2?h.bossConfig.phase2TrailColor:h.bossConfig.trailColor;Vi.material.uniforms.uEdgeColor.value.setHex(m),Wi.material.uniforms.uEdgeColor.value.setHex(m)}u&&(h.getBladeBaseWorld(_i),h.getBladeTipWorld(xi)),Vi.update(e,{emitting:u,baseWorld:u?_i:null,tipWorld:u?xi:null,intensity:h&&h.attack&&(h.attack.isHeavy||h.attack.flashType)?1.25:.95});const d=u&&h.hasOffhandBlade();d&&(h.getOffhandBladeBaseWorld(_i),h.getOffhandBladeTipWorld(xi)),Wi.update(e,{emitting:d,baseWorld:d?_i:null,tipWorld:d?xi:null,intensity:.95});const f=r*Math.max(t,.55);ur.update(f),_e.update(r,nt.position,$t?$t.position:null),Oe.update(vi,r,nt.position),Gt.update(r,{player:nt,boss:Ln,stats:ie.stats}),Ss.update(nt.position,nt.facingYaw,Pn,Oe.chests)}function jv(r){if(uo+=1,Zr+=r,fo=fo*.9+r*1e3*.1,Zr>=.25){const t=Math.round(uo/Zr);la&&(Iv.textContent=String(t),Pv.textContent=`${fo.toFixed(1)} ms`,Lv.textContent=String(en.info.render.calls),Dv.textContent=en.info.render.triangles.toLocaleString()),uo=0,Zr=0}}function Ru(r){ar(),zs.renderSaveSlots(),requestAnimationFrame(Ru);const t=Math.max(0,(r-Eh)/1e3);Eh=r;const e=Math.min(t,Rv);for(ho+=e;ho>=Yi;)Kv(Yi),ho-=Yi;en.render(Yn,_e.camera),jv(t)}ar();zs.renderSaveSlots();requestAnimationFrame(Ru);
