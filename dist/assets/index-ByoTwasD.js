(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const el="174",bu=0,Ul=1,wu=2,mh=1,gh=2,Kn=3,ti=0,Yt=1,Bt=2,gi=0,Fi=1,Bl=2,Fl=3,Ol=4,Au=5,Di=100,Ru=101,Cu=102,Pu=103,Iu=104,Lu=200,Du=201,Nu=202,Uu=203,ro=204,ao=205,Bu=206,Fu=207,Ou=208,ku=209,Hu=210,zu=211,Gu=212,Vu=213,Wu=214,oo=0,lo=1,co=2,_s=3,ho=4,uo=5,fo=6,po=7,_h=0,Xu=1,qu=2,_i=0,Yu=1,Ku=2,ju=3,xh=4,$u=5,Zu=6,Ju=7,kl="attached",Qu="detached",vh=300,xs=301,vs=302,mo=303,go=304,la=306,ys=1e3,pi=1001,Jr=1002,Kt=1003,yh=1004,qs=1005,nn=1006,zr=1007,Zn=1008,ni=1009,Mh=1010,Sh=1011,Zs=1012,tl=1013,ki=1014,Sn=1015,nr=1016,nl=1017,il=1018,Ms=1020,Th=35902,Eh=1021,bh=1022,un=1023,wh=1024,Ah=1025,ds=1026,Ss=1027,sl=1028,rl=1029,Rh=1030,al=1031,ol=1033,Gr=33776,Vr=33777,Wr=33778,Xr=33779,_o=35840,xo=35841,vo=35842,yo=35843,Mo=36196,So=37492,To=37496,Eo=37808,bo=37809,wo=37810,Ao=37811,Ro=37812,Co=37813,Po=37814,Io=37815,Lo=37816,Do=37817,No=37818,Uo=37819,Bo=37820,Fo=37821,qr=36492,Oo=36494,ko=36495,Ch=36283,Ho=36284,zo=36285,Go=36286,Ph=2200,ed=2201,td=2202,Js=2300,Qs=2301,xa=2302,cs=2400,hs=2401,Qr=2402,ll=2500,nd=2501,id=0,Ih=1,Vo=2,sd=3200,rd=3201,Lh=0,ad=1,fi="",wt="srgb",jt="srgb-linear",ea="linear",pt="srgb",Xi=7680,Hl=519,od=512,ld=513,cd=514,Dh=515,hd=516,ud=517,dd=518,fd=519,Wo=35044,zl="300 es",Jn=2e3,ta=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const Ks=Math.PI/180,Ts=180/Math.PI;function En(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Ge(r,e,t){return Math.max(e,Math.min(t,r))}function cl(r,e){return(r%e+e)%e}function pd(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function md(r,e,t){return r!==e?(t-r)/(e-r):0}function js(r,e,t){return(1-t)*r+t*e}function gd(r,e,t,n){return js(r,e,1-Math.exp(-t*n))}function _d(r,e=1){return e-Math.abs(cl(r,e*2)-e)}function xd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function vd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function yd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Md(r,e){return r+Math.random()*(e-r)}function Sd(r){return r*(.5-Math.random())}function Td(r){r!==void 0&&(Gl=r);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ed(r){return r*Ks}function bd(r){return r*Ts}function wd(r){return(r&r-1)===0&&r!==0}function Ad(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Rd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Cd(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const te={DEG2RAD:Ks,RAD2DEG:Ts,generateUUID:En,clamp:Ge,euclideanModulo:cl,mapLinear:pd,inverseLerp:md,lerp:js,damp:gd,pingpong:_d,smoothstep:xd,smootherstep:vd,randInt:yd,randFloat:Md,randFloatSpread:Sd,seededRandom:Td,degToRad:Ed,radToDeg:bd,isPowerOfTwo:wd,ceilPowerOfTwo:Ad,floorPowerOfTwo:Rd,setQuaternionFromProperEuler:Cd,normalize:ht,denormalize:yn};class De{constructor(e=0,t=0){De.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,n,i,s,a,o,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],S=i[4],x=i[7],A=i[2],w=i[5],C=i[8];return s[0]=a*_+o*v+l*A,s[3]=a*g+o*S+l*w,s[6]=a*p+o*x+l*C,s[1]=c*_+h*v+u*A,s[4]=c*g+h*S+u*w,s[7]=c*p+h*x+u*C,s[2]=d*_+f*v+m*A,s[5]=d*g+f*S+m*w,s[8]=d*p+f*x+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(va.makeScale(e,t)),this}rotate(e){return this.premultiply(va.makeRotation(-e)),this}translate(e,t){return this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const va=new Fe;function Nh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pd(){const r=er("canvas");return r.style.display="block",r}const Vl={};function Pi(r){r in Vl||(Vl[r]=!0,console.warn(r))}function Id(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Ld(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dd(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Wl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const r={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pt&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[jt]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),r}const $e=Nd();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function fs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let qi;class Ud{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qi===void 0&&(qi=er("canvas")),qi.width=e.width,qi.height=e.height;const n=qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bd=0;class hl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ya(i[a].image)):s.push(ya(i[a]))}else s=ya(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function ya(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ud.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class Ct extends Vi{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=pi,i=pi,s=nn,a=Zn,o=un,l=ni,c=Ct.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=En(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=vh;Ct.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,i=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(f+1)/2,A=(p+1)/2,w=(h+d)/4,C=(u+_)/4,P=(m+g)/4;return S>x&&S>A?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=w/n,s=C/n):x>A?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=P/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=C/s,i=P/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Od{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uh extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-o;const p=l*d+c*f+h*m+u*_,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),w=Math.atan2(A,p*v);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A}const x=o*v;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new R,ql=new bn;class wn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(s,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),cr.subVectors(this.max,Bs),Yi.subVectors(e.a,Bs),Ki.subVectors(e.b,Bs),ji.subVectors(e.c,Bs),ii.subVectors(Ki,Yi),si.subVectors(ji,Ki),Mi.subVectors(Yi,ji);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Mi.z,Mi.y,ii.z,0,-ii.x,si.z,0,-si.x,Mi.z,0,-Mi.x,-ii.y,ii.x,0,-si.y,si.x,0,-Mi.y,Mi.x,0];return!Sa(t,Yi,Ki,ji,cr)||(t=[1,0,0,0,1,0,0,0,1],!Sa(t,Yi,Ki,ji,cr))?!1:(hr.crossVectors(ii,si),t=[hr.x,hr.y,hr.z],Sa(t,Yi,Ki,ji,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gn=[new R,new R,new R,new R,new R,new R,new R,new R],gn=new R,lr=new wn,Yi=new R,Ki=new R,ji=new R,ii=new R,si=new R,Mi=new R,Bs=new R,cr=new R,hr=new R,Si=new R;function Sa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Si.fromArray(r,s);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Hd=new wn,Fs=new R,Ta=new R;class Fn{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);const t=Fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Ta)),this.expandByPoint(Fs.copy(e.center).sub(Ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new R,Ea=new R,ur=new R,ri=new R,ba=new R,dr=new R,wa=new R;class ca{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ea.copy(e).add(t).multiplyScalar(.5),ur.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Ea);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ur),o=ri.dot(this.direction),l=-ri.dot(ur),c=ri.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ea).addScaledVector(ur,d),f}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,s){ba.subVectors(t,e),dr.subVectors(n,e),wa.crossVectors(ba,dr);let a=this.direction.dot(wa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);const l=o*this.direction.dot(dr.crossVectors(ri,dr));if(l<0)return null;const c=o*this.direction.dot(ba.cross(ri));if(c<0||l+c>a)return null;const h=-o*ri.dot(wa);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,m,_,g){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,m,_,g)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/$i.setFromMatrixColumn(e,0).length(),s=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Gd)}lookAt(e,t,n){const i=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(n,en),ai.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(n,en)),ai.normalize(),fr.crossVectors(en,ai),i[0]=ai.x,i[4]=fr.x,i[8]=en.x,i[1]=ai.y,i[5]=fr.y,i[9]=en.y,i[2]=ai.z,i[6]=fr.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],S=n[7],x=n[11],A=n[15],w=i[0],C=i[4],P=i[8],E=i[12],M=i[1],I=i[5],H=i[9],O=i[13],q=i[2],K=i[6],W=i[10],Z=i[14],G=i[3],ie=i[7],ue=i[11],ye=i[15];return s[0]=a*w+o*M+l*q+c*G,s[4]=a*C+o*I+l*K+c*ie,s[8]=a*P+o*H+l*W+c*ue,s[12]=a*E+o*O+l*Z+c*ye,s[1]=h*w+u*M+d*q+f*G,s[5]=h*C+u*I+d*K+f*ie,s[9]=h*P+u*H+d*W+f*ue,s[13]=h*E+u*O+d*Z+f*ye,s[2]=m*w+_*M+g*q+p*G,s[6]=m*C+_*I+g*K+p*ie,s[10]=m*P+_*H+g*W+p*ue,s[14]=m*E+_*O+g*Z+p*ye,s[3]=v*w+S*M+x*q+A*G,s[7]=v*C+S*I+x*K+A*ie,s[11]=v*P+S*H+x*W+A*ue,s[15]=v*E+S*O+x*Z+A*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+t*l*f-t*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+g*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=u*g*c-_*d*c+_*l*f-o*g*f-u*l*p+o*d*p,S=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,x=h*_*c-m*u*c+m*o*f-a*_*f-h*o*p+a*u*p,A=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,w=t*v+n*S+i*x+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=v*C,e[1]=(_*d*s-u*g*s-_*i*f+n*g*f+u*i*p-n*d*p)*C,e[2]=(o*g*s-_*l*s+_*i*c-n*g*c-o*i*p+n*l*p)*C,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*C,e[4]=S*C,e[5]=(h*g*s-m*d*s+m*i*f-t*g*f-h*i*p+t*d*p)*C,e[6]=(m*l*s-a*g*s-m*i*c+t*g*c+a*i*p-t*l*p)*C,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*f+t*l*f)*C,e[8]=x*C,e[9]=(m*u*s-h*_*s-m*n*f+t*_*f+h*n*p-t*u*p)*C,e[10]=(a*_*s-m*o*s+m*n*c-t*_*c-a*n*p+t*o*p)*C,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*C,e[12]=A*C,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*g+t*u*g)*C,e[14]=(m*o*i-a*_*i-m*n*l+t*_*l+a*n*g-t*o*g)*C,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,m=s*u,_=a*h,g=a*u,p=o*u,v=l*c,S=l*h,x=l*u,A=n.x,w=n.y,C=n.z;return i[0]=(1-(_+p))*A,i[1]=(f+x)*A,i[2]=(m-S)*A,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(d+p))*w,i[6]=(g+v)*w,i[7]=0,i[8]=(m+S)*C,i[9]=(g-v)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=$i.set(i[0],i[1],i[2]).length();const a=$i.set(i[4],i[5],i[6]).length(),o=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],_n.copy(this);const c=1/s,h=1/a,u=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Jn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(o===Jn)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===ta)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Jn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,f=(n+i)*h;let m,_;if(o===Jn)m=(a+s)*u,_=-2*u;else if(o===ta)m=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $i=new R,_n=new Oe,zd=new R(0,0,0),Gd=new R(1,1,1),ai=new R,fr=new R,en=new R,Yl=new Oe,Kl=new bn;class Bn{constructor(e=0,t=0,n=0,i=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const jl=new R,Zi=new bn,Wn=new Oe,pr=new R,Os=new R,Wd=new R,Xd=new bn,$l=new R(1,0,0),Zl=new R(0,1,0),Jl=new R(0,0,1),Ql={type:"added"},qd={type:"removed"},Ji={type:"childadded",child:null},Aa={type:"childremoved",child:null};class et extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=et.DEFAULT_UP.clone();const e=new R,t=new Bn,n=new bn,i=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Fe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Zl,e)}rotateZ(e){return this.rotateOnAxis(Jl,e)}translateOnAxis(e,t){return jl.copy(e).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Zl,e)}translateZ(e){return this.translateOnAxis(Jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pr.copy(e):pr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Os,pr,this.up):Wn.lookAt(pr,Os,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}et.DEFAULT_UP=new R(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new R,Xn=new R,Ra=new R,qn=new R,Qi=new R,es=new R,ec=new R,Ca=new R,Pa=new R,Ia=new R,La=new it,Da=new it,Na=new it;class Mn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){xn.subVectors(i,t),Xn.subVectors(n,t),Ra.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(Xn),l=xn.dot(Ra),c=Xn.dot(Xn),h=Xn.dot(Ra),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return La.setScalar(0),Da.setScalar(0),Na.setScalar(0),La.fromBufferAttribute(e,t),Da.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(La,s.x),a.addScaledVector(Da,s.y),a.addScaledVector(Na,s.z),a}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),Xn.subVectors(e,t),xn.cross(Xn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),xn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Qi.subVectors(i,n),es.subVectors(s,n),Ca.subVectors(e,n);const l=Qi.dot(Ca),c=es.dot(Ca);if(l<=0&&c<=0)return t.copy(n);Pa.subVectors(e,i);const h=Qi.dot(Pa),u=es.dot(Pa);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Qi,a);Ia.subVectors(e,s);const f=Qi.dot(Ia),m=es.dot(Ia);if(m>=0&&f<=m)return t.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(es,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ec.subVectors(s,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(ec,o);const p=1/(g+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Ua(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=cl(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ua(a,s,e+1/3),this.g=Ua(a,s,e),this.b=Ua(a,s,e-1/3)}return $e.toWorkingColorSpace(this,i),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return $e.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Ge(Ht.r*255,0,255))*65536+Math.round(Ge(Ht.g*255,0,255))*256+Math.round(Ge(Ht.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,i=Ht.g,s=Ht.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=wt){$e.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,i=Ht.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(mr);const n=js(oi.h,mr.h,t),i=js(oi.s,mr.s,t),s=js(oi.l,mr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new fe;fe.NAMES=Fh;let Yd=0;class Nn extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Fi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xt extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new R,gr=new De;let Kd=0;class Et{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}}class Oh extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kh extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jd=0;const on=new Oe,Ba=new et,ts=new R,tn=new wn,ks=new wn,Dt=new R;class Lt extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nh(e)?kh:Oh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(tn.min,ks.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,ks.max),tn.expandByPoint(Dt)):(tn.expandByPoint(ks.min),tn.expandByPoint(ks.max))}tn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(e,c),Dt.add(ts)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new De,f=new De,m=new De,_=new R,g=new R;function p(P,E,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,E),m.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[P].add(_),o[E].add(_),o[M].add(_),l[P].add(g),l[E].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,E=v.length;P<E;++P){const M=v[P],I=M.start,H=M.count;for(let O=I,q=I+H;O<q;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new R,x=new R,A=new R,w=new R;function C(P){A.fromBufferAttribute(i,P),w.copy(A);const E=o[P];S.copy(E),S.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(w,E);const I=x.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,E=v.length;P<E;++P){const M=v[P],I=M.start,H=M.count;for(let O=I,q=I+H;O<q;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new Oe,Ti=new ca,_r=new Fn,nc=new R,xr=new R,vr=new R,yr=new R,Fa=new R,Mr=new R,ic=new R,Sr=new R;class z extends et{constructor(e=new Lt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Mr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Fa.fromBufferAttribute(u,e),a?Mr.addScaledVector(Fa,h):Mr.addScaledVector(Fa.sub(t),h))}t.add(Mr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),Ti.copy(e.ray).recast(e.near),!(_r.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(_r,nc)===null||Ti.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,A=S;x<A;x+=3){const w=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);i=Tr(this,p,e,n,c,h,u,w,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);i=Tr(this,a,e,n,c,h,u,v,S,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,A=S;x<A;x+=3){const w=x,C=x+1,P=x+2;i=Tr(this,p,e,n,c,h,u,w,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,S=g+1,x=g+2;i=Tr(this,a,e,n,c,h,u,v,S,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function $d(r,e,t,n,i,s,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ti,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Sr);return c<t.near||c>t.far?null:{distance:c,point:Sr.clone(),object:r}}function Tr(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,xr),r.getVertexPosition(l,vr),r.getVertexPosition(c,yr);const h=$d(r,e,t,n,xr,vr,yr,ic);if(h){const u=new R;Mn.getBarycoord(ic,xr,vr,yr,u),i&&(h.uv=Mn.getInterpolatedAttribute(i,o,l,c,u,new De)),s&&(h.uv1=Mn.getInterpolatedAttribute(s,o,l,c,u,new De)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};Mn.getNormal(xr,vr,yr,d.normal),h.face=d,h.barycoord=u}return h}class Be extends Lt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(_,g,p,v,S,x,A,w,C,P,E){const M=x/C,I=A/P,H=x/2,O=A/2,q=w/2,K=C+1,W=P+1;let Z=0,G=0;const ie=new R;for(let ue=0;ue<W;ue++){const ye=ue*I-O;for(let Ee=0;Ee<K;Ee++){const ze=Ee*M-H;ie[_]=ze*v,ie[g]=ye*S,ie[p]=q,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[g]=0,ie[p]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ee/C),u.push(1-ue/P),Z+=1}}for(let ue=0;ue<P;ue++)for(let ye=0;ye<C;ye++){const Ee=d+ye+K*ue,ze=d+ye+K*(ue+1),X=d+(ye+1)+K*(ue+1),ne=d+(ye+1)+K*ue;l.push(Ee,ze,ne),l.push(ze,X,ne),G+=6}o.addGroup(f,G,E),f+=G,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Be(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Es(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(r){const e={};for(let t=0;t<r.length;t++){const n=Es(r[t]);for(const i in n)e[i]=n[i]}return e}function Zd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Hh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Jd={clone:Es,merge:Xt};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zh extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new R,sc=new De,rc=new De;class qt extends zh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,sc,rc),t.subVectors(rc,sc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ns=-90,is=1;class tf extends et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt(ns,is,e,t);i.layers=this.layers,this.add(i);const s=new qt(ns,is,e,t);s.layers=this.layers,this.add(s);const a=new qt(ns,is,e,t);a.layers=this.layers,this.add(a);const o=new qt(ns,is,e,t);o.layers=this.layers,this.add(o);const l=new qt(ns,is,e,t);l.layers=this.layers,this.add(l);const c=new qt(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Gh extends Ct{constructor(e,t,n,i,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:xs,super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nf extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Be(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:gi});s.uniforms.tEquirect.value=t;const a=new z(i,s),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=nn),new tf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class Se extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sf={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ul{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(e),this.density=t}clone(){return new ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rf extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class af{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new R;class dl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new dl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ac=new R,oc=new it,lc=new it,of=new R,cc=new Oe,Er=new R,ka=new Fn,hc=new Oe,Ha=new ca;class lf extends z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kl,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Er),this.boundingBox.expandByPoint(Er)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Er),this.boundingSphere.expandByPoint(Er)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1&&(hc.copy(i).invert(),Ha.copy(e.ray).applyMatrix4(hc),!(this.boundingBox!==null&&Ha.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ha)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;oc.fromBufferAttribute(i.attributes.skinIndex,e),lc.fromBufferAttribute(i.attributes.skinWeight,e),ac.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=lc.getComponent(s);if(a!==0){const o=oc.getComponent(s);cc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(of.copy(ac).applyMatrix4(cc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vh extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wh extends Ct{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Kt,h=Kt,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uc=new Oe,cf=new Oe;class fl{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:cf;uc.multiplyMatrices(o,t[s]),uc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new fl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Wh(t,e,e,un,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Vh),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Xo extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new Oe,dc=new Oe,br=[],fc=new wn,hf=new Oe,Hs=new z,zs=new Fn;class Xh extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),fc.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(fc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),zs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ss),dc.multiplyMatrices(n,ss),Hs.matrixWorld=dc,Hs.raycast(e,br);for(let a=0,o=br.length;a<o;a++){const l=br[a];l.instanceId=s,l.object=this,t.push(l)}br.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wh(new Float32Array(i*this.count),i,this.count,sl,Sn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const za=new R,uf=new R,df=new Fe;class Ii{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=za.subVectors(n,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(za),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||df.getNormalMatrix(e),i=this.coplanarPoint(za).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new Fn,wr=new R;class pl{constructor(e=new Ii,t=new Ii,n=new Ii,i=new Ii,s=new Ii,a=new Ii){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],v=i[13],S=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,g-f,x-p).normalize(),n[1].setComponents(l+s,d+c,g+f,x+p).normalize(),n[2].setComponents(l+a,d+h,g+m,x+v).normalize(),n[3].setComponents(l-a,d-h,g-m,x-v).normalize(),n[4].setComponents(l-o,d-u,g-_,x-S).normalize(),t===Jn)n[5].setComponents(l+o,d+u,g+_,x+S).normalize();else if(t===ta)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(wr.x=i.normal.x>0?e.max.x:e.min.x,wr.y=i.normal.y>0?e.max.y:e.min.y,wr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qh extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new R,ia=new R,pc=new Oe,Gs=new ca,Ar=new Fn,Ga=new R,mc=new R;class ml extends et{constructor(e=new Lt,t=new qh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)na.fromBufferAttribute(t,i-1),ia.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=s,e.ray.intersectsSphere(Ar)===!1)return;pc.copy(i).invert(),Gs.copy(e.ray).applyMatrix4(pc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),v=h.getX(_+1),S=Rr(this,e,Gs,l,p,v,_);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Rr(this,e,Gs,l,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=Rr(this,e,Gs,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Rr(this,e,Gs,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rr(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(na.fromBufferAttribute(o,i),ia.fromBufferAttribute(o,s),t.distanceSqToSegment(na,ia,Ga,mc)>n)return;Ga.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ga);if(!(c<e.near||c>e.far))return{distance:c,point:mc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const gc=new R,_c=new R;class ff extends ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)gc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gc.distanceTo(_c);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pf extends ml{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Yh extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xc=new Oe,qo=new ca,Cr=new Fn,Pr=new R;class Kh extends et{constructor(e=new Lt,t=new Yh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=s,e.ray.intersectsSphere(Cr)===!1)return;xc.copy(i).invert(),qo.copy(e.ray).applyMatrix4(xc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);Pr.fromBufferAttribute(u,g),vc(Pr,g,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Pr.fromBufferAttribute(u,m),vc(Pr,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function vc(r,e,t,n,i,s,a){const o=qo.distanceSqToPoint(r);if(o<t){const l=new R;qo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class gl extends Ct{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jh extends Ct{constructor(e,t,n,i,s,a,o,l,c,h=ds){if(h!==ds&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=ki),n===void 0&&h===Ss&&(n=Ms),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class _l extends Lt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ge(i,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new De,f=new R,m=new R,_=new R;let g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=t;v++){const S=n+v*h*i,x=Math.sin(S),A=Math.cos(S);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);const C=l[3*w+0]*x,P=l[3*w+1],E=l[3*w+0]*A;c.push(C,P,E)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const x=S+v*e.length,A=x,w=x+e.length,C=x+e.length+1,P=x+1;s.push(A,w,P),s.push(C,P,w)}this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _l(e.points,e.segments,e.phiStart,e.phiLength)}}class sa extends Lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new R,h=new De;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ut extends Lt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function v(){const x=new R,A=new R;let w=0;const C=(t-e)/n;for(let P=0;P<=s;P++){const E=[],M=P/s,I=M*(t-e)+e;for(let H=0;H<=i;H++){const O=H/i,q=O*l+o,K=Math.sin(q),W=Math.cos(q);A.x=I*K,A.y=-M*n+g,A.z=I*W,u.push(A.x,A.y,A.z),x.set(K,C,W).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-M),E.push(m++)}_.push(E)}for(let P=0;P<i;P++)for(let E=0;E<s;E++){const M=_[E][P],I=_[E+1][P],H=_[E+1][P+1],O=_[E][P+1];(e>0||E!==0)&&(h.push(M,I,O),w+=3),(t>0||E!==s-1)&&(h.push(I,H,O),w+=3)}c.addGroup(p,w,0),p+=w}function S(x){const A=m,w=new De,C=new R;let P=0;const E=x===!0?e:t,M=x===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;const I=m;for(let H=0;H<=i;H++){const q=H/i*l+o,K=Math.cos(q),W=Math.sin(q);C.x=E*W,C.y=g*M,C.z=E*K,u.push(C.x,C.y,C.z),d.push(0,M,0),w.x=K*.5+.5,w.y=W*.5*M+.5,f.push(w.x,w.y),m++}for(let H=0;H<i;H++){const O=A+H,q=I+H;x===!0?h.push(q,q+1,O):h.push(q+1,q,O),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nt extends ut{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Nt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ha extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new R,x=new R,A=new R;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],x),f(t[w+2],A),l(S,x,A,v)}function l(v,S,x,A){const w=A+1,C=[];for(let P=0;P<=w;P++){C[P]=[];const E=v.clone().lerp(x,P/w),M=S.clone().lerp(x,P/w),I=w-P;for(let H=0;H<=I;H++)H===0&&P===w?C[P][H]=E:C[P][H]=E.clone().lerp(M,H/I)}for(let P=0;P<w;P++)for(let E=0;E<2*(w-P)-1;E++){const M=Math.floor(E/2);E%2===0?(d(C[P][M+1]),d(C[P+1][M]),d(C[P][M])):(d(C[P][M+1]),d(C[P+1][M+1]),d(C[P+1][M]))}}function c(v){const S=new R;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(v),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function h(){const v=new R;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];const x=g(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(x,1-A)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){const S=a[v+0],x=a[v+2],A=a[v+4],w=Math.max(S,x,A),C=Math.min(S,x,A);w>.9&&C<.1&&(S<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,S){const x=v*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){const v=new R,S=new R,x=new R,A=new R,w=new De,C=new De,P=new De;for(let E=0,M=0;E<s.length;E+=9,M+=6){v.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),w.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),A.copy(v).add(S).add(x).divideScalar(3);const I=g(A);_(w,M+0,v,I),_(C,M+2,S,I),_(P,M+4,x,I)}}function _(v,S,x,A){A<0&&v.x===1&&(a[S]=v.x-1),x.x===0&&x.z===0&&(a[S]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.vertices,e.indices,e.radius,e.details)}}class xl extends ha{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xl(e.radius,e.detail)}}class ua extends ha{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ua(e.radius,e.detail)}}class In extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*d-a;for(let S=0;S<c;S++){const x=S*u-s;m.push(x,-v,0),_.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const S=v+c*p,x=v+c*(p+1),A=v+1+c*(p+1),w=v+1+c*p;f.push(S,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.width,e.height,e.widthSegments,e.heightSegments)}}class bs extends Lt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new R,m=new De;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=s+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const v=p+g,S=v,x=v+n+1,A=v+n+2,w=v+1;o.push(S,x,w),o.push(x,A,w)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class hn extends Lt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],S=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(i+w*s)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(i+w*s)*Math.sin(a+S*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const S=h[p][v+1],x=h[p][v],A=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&f.push(S,x,w),(p!==n-1||l<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vn extends Lt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;a.push(_,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ft extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class On extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mf extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gf extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ir(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function _f(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function xf(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yc(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function $h(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class vf extends ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cs,endingEnd:cs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case hs:s=e,o=2*t-n;break;case Qr:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hs:a=e,l=2*n-t;break;case Qr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+v*a[c+A]+S*a[l+A]+x*a[u+A];return s}}class Zh extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}}class yf extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class kn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&_f(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xa,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Qs;class Is extends kn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Js;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Jh extends kn{}Jh.prototype.ValueTypeName="color";class ws extends kn{}ws.prototype.ValueTypeName="number";class Mf extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class As extends kn{InterpolantFactoryMethodLinear(e){return new Mf(this.times,this.values,this.getValueSize(),e)}}As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;class Ls extends kn{constructor(e,t,n){super(e,t,n)}}Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Js;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends kn{}Rs.prototype.ValueTypeName="vector";class Yo{constructor(e="",t=-1,n=[],i=ll){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tf(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(kn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=xf(l);l=yc(l,1,h),c=yc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new ws(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,_){if(f.length!==0){const g=[],p=[];$h(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){const S=d[m];g.push(S.time),p.push(S.morphTarget===_?1:0)}i.push(new ws(".morphTargetInfluence["+_+"]",g,p))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(Rs,f+".position",d,"pos",i),n(As,f+".quaternion",d,"rot",i),n(Rs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Sf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ws;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Jh;case"quaternion":return As;case"bool":case"boolean":return Is;case"string":return Ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Tf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Sf(r.type);if(r.times===void 0){const t=[],n=[];$h(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const mi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Ef{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const bf=new Ef;class Ds{constructor(e){this.manager=e!==void 0?e:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yn={};class wf extends Error{constructor(e,t){super(e),this.response=t}}class Qh extends Ds{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=mi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Yn[e]!==void 0){Yn[e].push({onLoad:t,onProgress:n,onError:i});return}Yn[e]=[],Yn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Yn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){v();function v(){u.read().then(({done:S,value:x})=>{if(S)p.close();else{_+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let w=0,C=h.length;w<C;w++){const P=h[w];P.onProgress&&P.onProgress(A)}p.enqueue(x),v()}},S=>{p.error(S)})}}});return new Response(g)}else throw new wf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{mi.add(e,c);const h=Yn[e];delete Yn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Yn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Yn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Af extends Ds{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=mi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=er("img");function l(){h(),mi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Rf extends Ds{constructor(e){super(e)}load(e,t,n,i){const s=new Ct,a=new Af(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class da extends et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Cf extends da{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Va=new Oe,Mc=new R,Sc=new R;class vl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Mc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mc),Sc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sc),t.updateMatrixWorld(),Va.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Pf extends vl{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class If extends da{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Tc=new Oe,Vs=new R,Wa=new R;class Lf extends vl{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),Wa.copy(n.position),Wa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wa),n.updateMatrixWorld(),i.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc)}}class eu extends da{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yl extends zh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Df extends vl{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tu extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new Df}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $s{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Nf extends Ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=mi.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),mi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});mi.add(e,l),s.manager.itemStart(e)}}class Uf extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Bf{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){bn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const a=this._workIndex*s;bn.multiplyQuaternionsFlat(e,a,e,t,e,n),bn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){const a=1-i;for(let o=0;o!==s;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const Ml="\\[\\]\\.:\\/",Ff=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Of="[^"+Ml.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",Sl),Hf=/(WCOD+)?/.source.replace("WCOD",Of),zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Vf=new RegExp("^"+kf+Hf+zf+Gf+"$"),Wf=["material","materials","bones","map"];class Xf{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ff,"")}static parseTrackName(e){const t=Vf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Wf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Xf;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qf{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,a=s.length,o=new Array(a),l={endingStart:cs,endingEnd:cs};for(let c=0;c!==a;++c){const h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ed,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case nd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ll:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const a=n===td;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===Ph){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=hs,i.endingEnd=hs):(e?i.endingStart=this.zeroSlopeAtStart?hs:cs:i.endingStart=Qr,t?i.endingEnd=this.zeroSlopeAtEnd?hs:cs:i.endingEnd=Qr)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}}const Yf=new Float32Array(1);class Kf extends Vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;m=new Bf(ot.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Zh(new Float32Array(2),new Float32Array(2),1,Yf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let a=typeof e=="string"?Yo.findByName(i,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ll),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new qf(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Yo.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Ec(r,e,t,n){const i=jf(n);switch(t){case Eh:return r*e;case wh:return r*e;case Ah:return r*e*2;case sl:return r*e/i.components*i.byteLength;case rl:return r*e/i.components*i.byteLength;case Rh:return r*e*2/i.components*i.byteLength;case al:return r*e*2/i.components*i.byteLength;case bh:return r*e*3/i.components*i.byteLength;case un:return r*e*4/i.components*i.byteLength;case ol:return r*e*4/i.components*i.byteLength;case Gr:case Vr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xo:case yo:return Math.max(r,16)*Math.max(e,8)/4;case _o:case vo:return Math.max(r,8)*Math.max(e,8)/2;case Mo:case So:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case To:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case wo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Po:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Io:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Do:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case No:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case qr:case Oo:case ko:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ch:case Ho:return Math.ceil(r/4)*Math.ceil(e/4)*8;case zo:case Go:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jf(r){switch(r){case ni:case Mh:return{byteLength:1,components:1};case Zs:case Sh:case nr:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case ki:case tl:case Sn:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:el}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=el);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nu(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $f(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,$p=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:ep,alphatest_fragment:tp,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:_p,color_pars_vertex:xp,color_vertex:vp,common:yp,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:bp,emissivemap_pars_fragment:wp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Vp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Bp,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:kp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:zp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Kp,lights_physical_pars_fragment:jp,lights_fragment_begin:$p,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:xm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Tm,opaque_fragment:Em,packing:bm,premultiplied_alpha_fragment:wm,project_vertex:Am,dithering_fragment:Rm,dithering_pars_fragment:Cm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Bm,skinning_pars_vertex:Fm,skinning_vertex:Om,skinnormal_vertex:km,specularmap_fragment:Hm,specularmap_pars_fragment:zm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Vm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Km,worldpos_vertex:jm,background_vert:$m,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:Tg,points_vert:Eg,points_frag:bg,shadow_vert:wg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},se={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Pn={basic:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new fe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Xt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Xt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new fe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Xt([se.points,se.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Xt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Xt([se.common,se.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Xt([se.sprite,se.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Xt([se.common,se.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Xt([se.lights,se.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Pn.physical={uniforms:Xt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Lr={r:0,b:0,g:0},bi=new Bn,Pg=new Oe;function Ig(r,e,t,n,i,s,a){const o=new fe(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function _(S){let x=!1;const A=m(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(S,x){const A=m(x);A&&(A.isCubeTexture||A.mapping===la)?(h===void 0&&(h=new z(new Be(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Es(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bi.copy(x.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(bi)),h.material.toneMapped=$e.getTransfer(A.colorSpace)!==pt,(u!==A||d!==A.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new z(new In(2,2),new fn({name:"BackgroundMaterial",uniforms:Es(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$e.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(Lr,Hh(r)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:g,dispose:v}}function Lg(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(M,I,H,O,q){let K=!1;const W=u(O,H,I);s!==W&&(s=W,c(s.object)),K=f(M,O,H,q),K&&m(M,O,H,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(M,I,H,O),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,I,H){const O=H.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let K=q[I.id];K===void 0&&(K={},q[I.id]=K);let W=K[O];return W===void 0&&(W=d(l()),K[O]=W),W}function d(M){const I=[],H=[],O=[];for(let q=0;q<t;q++)I[q]=0,H[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,I,H,O){const q=s.attributes,K=I.attributes;let W=0;const Z=H.getAttributes();for(const G in Z)if(Z[G].location>=0){const ue=q[G];let ye=K[G];if(ye===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function m(M,I,H,O){const q={},K=I.attributes;let W=0;const Z=H.getAttributes();for(const G in Z)if(Z[G].location>=0){let ue=K[G];ue===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));const ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),q[G]=ye,W++}s.attributes=q,s.attributesNum=W,s.index=O}function _(){const M=s.newAttributes;for(let I=0,H=M.length;I<H;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){const H=s.newAttributes,O=s.enabledAttributes,q=s.attributeDivisors;H[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),q[M]!==I&&(r.vertexAttribDivisor(M,I),q[M]=I)}function v(){const M=s.newAttributes,I=s.enabledAttributes;for(let H=0,O=I.length;H<O;H++)I[H]!==M[H]&&(r.disableVertexAttribArray(H),I[H]=0)}function S(M,I,H,O,q,K,W){W===!0?r.vertexAttribIPointer(M,I,H,q,K):r.vertexAttribPointer(M,I,H,O,q,K)}function x(M,I,H,O){_();const q=O.attributes,K=H.getAttributes(),W=I.defaultAttributeValues;for(const Z in K){const G=K[Z];if(G.location>=0){let ie=q[Z];if(ie===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const ue=ie.normalized,ye=ie.itemSize,Ee=e.get(ie);if(Ee===void 0)continue;const ze=Ee.buffer,X=Ee.type,ne=Ee.bytesPerElement,ge=X===r.INT||X===r.UNSIGNED_INT||ie.gpuType===tl;if(ie.isInterleavedBufferAttribute){const re=ie.data,Re=re.stride,nt=ie.offset;if(re.isInstancedInterleavedBuffer){for(let Pe=0;Pe<G.locationSize;Pe++)p(G.location+Pe,re.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)g(G.location+Pe);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let Pe=0;Pe<G.locationSize;Pe++)S(G.location+Pe,ye/G.locationSize,X,ue,Re*ne,(nt+ye/G.locationSize*Pe)*ne,ge)}else{if(ie.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)p(G.location+re,ie.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<G.locationSize;re++)g(G.location+re);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let re=0;re<G.locationSize;re++)S(G.location+re,ye/G.locationSize,X,ue,ye*ne,ye/G.locationSize*re*ne,ge)}}else if(W!==void 0){const ue=W[Z];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(G.location,ue);break;case 3:r.vertexAttrib3fv(G.location,ue);break;case 4:r.vertexAttrib4fv(G.location,ue);break;default:r.vertexAttrib1fv(G.location,ue)}}}}v()}function A(){P();for(const M in n){const I=n[M];for(const H in I){const O=I[H];for(const q in O)h(O[q].object),delete O[q];delete I[H]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const H in I){const O=I[H];for(const q in O)h(O[q].object),delete O[q];delete I[H]}delete n[M.id]}function C(M){for(const I in n){const H=n[I];if(H[M.id]===void 0)continue;const O=H[M.id];for(const q in O)h(O[q].object),delete O[q];delete H[M.id]}}function P(){E(),a=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Dg(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ng(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==un&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ni&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!P)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function Ug(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Ii,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const v=s?0:n,S=v*4;let x=p.clippingState||null;l.value=x,x=h(m,d,S,f);for(let A=0;A!==S;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,x=f;S!==_;++S,x+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Bg(r){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=xs:o===go&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mo||o===go)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nf(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const us=4,bc=[.125,.215,.35,.446,.526,.582],Ni=20,Xa=new yl,wc=new fe;let qa=null,Ya=0,Ka=0,ja=!1;const Li=(1+Math.sqrt(5))/2,rs=1/Li,Ac=[new R(-Li,rs,0),new R(Li,rs,0),new R(-rs,0,Li),new R(rs,0,Li),new R(0,Li,-rs),new R(0,Li,rs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Fg=new R;class Rc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Fg}=s;qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,Ya,Ka),this._renderer.xr.enabled=ja,e.scissorTest=!1,Dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:nr,format:un,colorSpace:jt,depthBuffer:!1},i=Cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=kg(s,e,t)}return i}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,i,s){const l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(wc),u.toneMapping=_i,u.autoClear=!1;const m=new xt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),_=new z(new Be,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(wc),g=!0);for(let v=0;v<6;v++){const S=v%3;S===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):S===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));const x=this._cubeSize;Dr(i,S*x,v>2?x:0,x,x),u.setRenderTarget(i),g&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===xs||e.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new z(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Dr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ac[(i-s-1)%Ac.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new z(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):Ni;g>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ni}`);const p=[];let v=0;for(let C=0;C<Ni;++C){const P=C/_,E=Math.exp(-P*P/2);p.push(E),C===0?v+=E:C<g&&(v+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;const x=this._sizeLods[i],A=3*x*(i>S-us?i-S+us:0),w=4*(this._cubeSize-x);Dr(t,A,w,3*x,2*x),l.setRenderTarget(t),l.render(u,Xa)}}function Og(r){const e=[],t=[],n=[];let i=r;const s=r-us+1+bc.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-us?l=bc[a-r+us-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*f),S=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,P=w>2?0:-1,E=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];v.set(E,_*m*w),S.set(d,g*m*w);const M=[w,w,w,w,w,w];x.set(M,p*m*w)}const A=new Lt;A.setAttribute("position",new Et(v,_)),A.setAttribute("uv",new Et(S,g)),A.setAttribute("faceIndex",new Et(x,p)),e.push(A),i>us&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cc(r,e,t){const n=new Hi(r,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function kg(r,e,t){const n=new Float32Array(Ni),i=new R(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Pc(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ic(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function Hg(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===mo||l===go,h=l===xs||l===vs;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Rc(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Rc(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function zg(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Gg(r,e,t,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let S=0,x=v.length;S<x;S+=3){const A=v[S+0],w=v[S+1],C=v[S+2];d.push(A,w,w,C,C,A)}}else if(m!==void 0){const v=m.array;_=m.version;for(let S=0,x=v.length/3-1;S<x;S+=3){const A=S+0,w=S+1,C=S+2;d.push(A,w,w,C,C,A)}}else return;const g=new(Nh(d)?kh:Oh)(d,1);g.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Vg(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wg(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Xg(r,e,t){const n=new WeakMap,i=new it;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let A=o.attributes.position.count*x,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*w*4*u),P=new Uh(C,A,w,u);P.type=Sn,P.needsUpdate=!0;const E=x*4;for(let I=0;I<u;I++){const H=p[I],O=v[I],q=S[I],K=A*w*4*I;for(let W=0;W<H.count;W++){const Z=W*E;m===!0&&(i.fromBufferAttribute(H,W),C[K+Z+0]=i.x,C[K+Z+1]=i.y,C[K+Z+2]=i.z,C[K+Z+3]=0),_===!0&&(i.fromBufferAttribute(O,W),C[K+Z+4]=i.x,C[K+Z+5]=i.y,C[K+Z+6]=i.z,C[K+Z+7]=0),g===!0&&(i.fromBufferAttribute(q,W),C[K+Z+8]=i.x,C[K+Z+9]=i.y,C[K+Z+10]=i.z,C[K+Z+11]=q.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new De(A,w)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function qg(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const iu=new Ct,Lc=new jh(1,1),su=new Uh,ru=new kd,au=new Gh,Dc=[],Nc=[],Uc=new Float32Array(16),Bc=new Float32Array(9),Fc=new Float32Array(4);function Ns(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Dc[i];if(s===void 0&&(s=new Float32Array(i),Dc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function fa(r,e){let t=Nc[e];t===void 0&&(t=new Int32Array(e),Nc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Yg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Kg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function jg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function $g(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function Zg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Fc.set(n),r.uniformMatrix2fv(this.addr,!1,Fc),It(t,n)}}function Jg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Bc.set(n),r.uniformMatrix3fv(this.addr,!1,Bc),It(t,n)}}function Qg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Uc.set(n),r.uniformMatrix4fv(this.addr,!1,Uc),It(t,n)}}function e0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function t0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function n0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function i0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function s0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function r0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function a0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function o0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function l0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Lc.compareFunction=Dh,s=Lc):s=iu,t.setTexture2D(e||s,i)}function c0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ru,i)}function h0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||au,i)}function u0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||su,i)}function d0(r){switch(r){case 5126:return Yg;case 35664:return Kg;case 35665:return jg;case 35666:return $g;case 35674:return Zg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function f0(r,e){r.uniform1fv(this.addr,e)}function p0(r,e){const t=Ns(e,this.size,2);r.uniform2fv(this.addr,t)}function m0(r,e){const t=Ns(e,this.size,3);r.uniform3fv(this.addr,t)}function g0(r,e){const t=Ns(e,this.size,4);r.uniform4fv(this.addr,t)}function _0(r,e){const t=Ns(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function x0(r,e){const t=Ns(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function v0(r,e){const t=Ns(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function y0(r,e){r.uniform1iv(this.addr,e)}function M0(r,e){r.uniform2iv(this.addr,e)}function S0(r,e){r.uniform3iv(this.addr,e)}function T0(r,e){r.uniform4iv(this.addr,e)}function E0(r,e){r.uniform1uiv(this.addr,e)}function b0(r,e){r.uniform2uiv(this.addr,e)}function w0(r,e){r.uniform3uiv(this.addr,e)}function A0(r,e){r.uniform4uiv(this.addr,e)}function R0(r,e,t){const n=this.cache,i=e.length,s=fa(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||iu,s[a])}function C0(r,e,t){const n=this.cache,i=e.length,s=fa(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ru,s[a])}function P0(r,e,t){const n=this.cache,i=e.length,s=fa(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||au,s[a])}function I0(r,e,t){const n=this.cache,i=e.length,s=fa(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||su,s[a])}function L0(r){switch(r){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return _0;case 35675:return x0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return T0;case 5125:return E0;case 36294:return b0;case 36295:return w0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return I0}}class D0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}}class N0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}}class U0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function Oc(r,e){r.seq.push(e),r.map[e.id]=e}function B0(r,e,t){const n=r.name,i=n.length;for($a.lastIndex=0;;){const s=$a.exec(n),a=$a.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Oc(t,c===void 0?new D0(o,r,e):new N0(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new U0(o),Oc(t,u)),t=u}}}class Yr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);B0(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function kc(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const F0=37297;let O0=0;function k0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Hc=new Fe;function H0(r){$e._getMatrix(Hc,$e.workingColorSpace,r);const e=`mat3( ${Hc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(r)){case ea:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function zc(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+k0(r.getShaderSource(e),a)}else return i}function z0(r,e){const t=H0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G0(r,e){let t;switch(e){case Yu:t="Linear";break;case Ku:t="Reinhard";break;case ju:t="Cineon";break;case xh:t="ACESFilmic";break;case Zu:t="AgX";break;case Ju:t="Neutral";break;case $u:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nr=new R;function V0(){$e.getLuminanceCoefficients(Nr);const r=Nr.x.toFixed(4),e=Nr.y.toFixed(4),t=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function X0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ys(r){return r!==""}function Gc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(r){return r.replace(Y0,j0)}const K0=new Map;function j0(r,e){let t=He[e];if(t===void 0){const n=K0.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ko(t)}const $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(r){return r.replace($0,Z0)}function Z0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xc(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function J0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===mh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function Q0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case xs:case vs:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e_(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function t_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case Xu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function n_(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function i_(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=J0(t),c=Q0(t),h=e_(t),u=t_(t),d=n_(t),f=W0(t),m=X0(s),_=i.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(g=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?He.tonemapping_pars_fragment:"",t.toneMapping!==_i?G0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,z0("linearToOutputTexel",t.outputColorSpace),V0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=Ko(a),a=Gc(a,t),a=Vc(a,t),o=Ko(o),o=Gc(o,t),o=Vc(o,t),a=Wc(a),o=Wc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=v+g+a,x=v+p+o,A=kc(i,i.VERTEX_SHADER,S),w=kc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,A),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(I){if(r.debug.checkShaderErrors){const H=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(A).trim(),q=i.getShaderInfoLog(w).trim();let K=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,A,w);else{const Z=zc(i,A,"vertex"),G=zc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+Z+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||q==="")&&(W=!1);W&&(I.diagnostics={runnable:K,programLog:H,vertexShader:{log:O,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(A),i.deleteShader(w),P=new Yr(i,_),E=q0(i,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,F0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let s_=0;class r_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new a_(e),t.set(e,n)),n}}class a_{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}}function o_(r,e,t,n,i,s,a){const o=new Bh,l=new r_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,M,I,H,O){const q=H.fog,K=O.geometry,W=E.isMeshStandardMaterial?H.environment:null,Z=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),G=Z&&Z.mapping===la?Z.image.height:null,ie=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=ue!==void 0?ue.length:0;let Ee=0;K.morphAttributes.position!==void 0&&(Ee=1),K.morphAttributes.normal!==void 0&&(Ee=2),K.morphAttributes.color!==void 0&&(Ee=3);let ze,X,ne,ge;if(ie){const ct=Pn[ie];ze=ct.vertexShader,X=ct.fragmentShader}else ze=E.vertexShader,X=E.fragmentShader,l.update(E),ne=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);const re=r.getRenderTarget(),Re=r.state.buffers.depth.getReversed(),nt=O.isInstancedMesh===!0,Pe=O.isBatchedMesh===!0,bt=!!E.map,Mt=!!E.matcap,Xe=!!Z,L=!!E.aoMap,sn=!!E.lightMap,qe=!!E.bumpMap,Ye=!!E.normalMap,be=!!E.displacementMap,_t=!!E.emissiveMap,Te=!!E.metalnessMap,b=!!E.roughnessMap,y=E.anisotropy>0,B=E.clearcoat>0,j=E.dispersion>0,J=E.iridescence>0,Y=E.sheen>0,Me=E.transmission>0,ce=y&&!!E.anisotropyMap,me=B&&!!E.clearcoatMap,Je=B&&!!E.clearcoatNormalMap,ee=B&&!!E.clearcoatRoughnessMap,_e=J&&!!E.iridescenceMap,Ce=J&&!!E.iridescenceThicknessMap,Ie=Y&&!!E.sheenColorMap,xe=Y&&!!E.sheenRoughnessMap,Ke=!!E.specularMap,ke=!!E.specularColorMap,mt=!!E.specularIntensityMap,D=Me&&!!E.transmissionMap,oe=Me&&!!E.thicknessMap,V=!!E.gradientMap,$=!!E.alphaMap,de=E.alphaTest>0,he=!!E.alphaHash,Ue=!!E.extensions;let St=_i;E.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(St=r.toneMapping);const Ot={shaderID:ie,shaderType:E.type,shaderName:E.name,vertexShader:ze,fragmentShader:X,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&O._colorsTexture!==null,instancing:nt,instancingColor:nt&&O.instanceColor!==null,instancingMorph:nt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?r.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:jt,alphaToCoverage:!!E.alphaToCoverage,map:bt,matcap:Mt,envMap:Xe,envMapMode:Xe&&Z.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:sn,bumpMap:qe,normalMap:Ye,displacementMap:d&&be,emissiveMap:_t,normalMapObjectSpace:Ye&&E.normalMapType===ad,normalMapTangentSpace:Ye&&E.normalMapType===Lh,metalnessMap:Te,roughnessMap:b,anisotropy:y,anisotropyMap:ce,clearcoat:B,clearcoatMap:me,clearcoatNormalMap:Je,clearcoatRoughnessMap:ee,dispersion:j,iridescence:J,iridescenceMap:_e,iridescenceThicknessMap:Ce,sheen:Y,sheenColorMap:Ie,sheenRoughnessMap:xe,specularMap:Ke,specularColorMap:ke,specularIntensityMap:mt,transmission:Me,transmissionMap:D,thicknessMap:oe,gradientMap:V,opaque:E.transparent===!1&&E.blending===Fi&&E.alphaToCoverage===!1,alphaMap:$,alphaTest:de,alphaHash:he,combine:E.combine,mapUv:bt&&_(E.map.channel),aoMapUv:L&&_(E.aoMap.channel),lightMapUv:sn&&_(E.lightMap.channel),bumpMapUv:qe&&_(E.bumpMap.channel),normalMapUv:Ye&&_(E.normalMap.channel),displacementMapUv:be&&_(E.displacementMap.channel),emissiveMapUv:_t&&_(E.emissiveMap.channel),metalnessMapUv:Te&&_(E.metalnessMap.channel),roughnessMapUv:b&&_(E.roughnessMap.channel),anisotropyMapUv:ce&&_(E.anisotropyMap.channel),clearcoatMapUv:me&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(E.sheenRoughnessMap.channel),specularMapUv:Ke&&_(E.specularMap.channel),specularColorMapUv:ke&&_(E.specularColorMap.channel),specularIntensityMapUv:mt&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:oe&&_(E.thicknessMap.channel),alphaMapUv:$&&_(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ye||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(bt||$),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:St,decodeVideoTexture:bt&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===pt,decodeVideoTextureEmissive:_t&&E.emissiveMap.isVideoTexture===!0&&$e.getTransfer(E.emissiveMap.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Bt,flipSided:E.side===Yt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&E.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)M.push(I),M.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(v(M,E),S(M,E),M.push(r.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function S(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const M=m[E.type];let I;if(M){const H=Pn[M];I=Jd.clone(H.uniforms)}else I=E.uniforms;return I}function A(E,M){let I;for(let H=0,O=h.length;H<O;H++){const q=h[H];if(q.cacheKey===M){I=q,++I.usedTimes;break}}return I===void 0&&(I=new i_(r,M,E,s),h.push(I)),I}function w(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:P}}function l_(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function c_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function qc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Yc(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,m,_,g){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||c_),n.length>1&&n.sort(d||qc),i.length>1&&i.sort(d||qc)}function h(){for(let u=e,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function h_(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Yc,r.set(n,[a])):i>=s.length?(a=new Yc,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function u_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new fe};break;case"SpotLight":t={position:new R,direction:new R,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function d_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let f_=0;function p_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function m_(r){const e=new u_,t=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Oe,a=new Oe;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,S=0,x=0,A=0,w=0,C=0;c.sort(p_);for(let E=0,M=c.length;E<M;E++){const I=c[E],H=I.color,O=I.intensity,q=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*O,u+=H.g*O,d+=H.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);C++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=W,f++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(H).multiplyScalar(O),W.distance=q,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;const Z=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Z.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=Z.matrix,I.castShadow){const G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=K,x++}_++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(H).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=W,g++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const Z=I.shadow,G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=W,m++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,P.directionalLength=f,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=C,n.version=f_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const S=c[p];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(S.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(S.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Kc(r){const e=new m_(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function g_(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new Kc(r),e.set(i,[o])):s>=a.length?(o=new Kc(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function v_(r,e,t){let n=new pl;const i=new De,s=new De,a=new it,o=new mf({depthPacking:rd}),l=new gf,c={},h=t.maxTextureSize,u={[ti]:Yt,[Yt]:ti,[Bt]:Bt},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:__,fragmentShader:x_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Lt;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new z(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let p=this.type;this.render=function(w,C,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const E=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),H=r.state;H.setBlending(gi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=p!==Kn&&this.type===Kn,q=p===Kn&&this.type!==Kn;for(let K=0,W=w.length;K<W;K++){const Z=w[K],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ie=G.getFrameExtents();if(i.multiply(ie),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,G.mapSize.y=s.y)),G.map===null||O===!0||q===!0){const ye=this.type!==Kn?{minFilter:Kt,magFilter:Kt}:{};G.map!==null&&G.map.dispose(),G.map=new Hi(i.x,i.y,ye),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ue=G.getViewportCount();for(let ye=0;ye<ue;ye++){const Ee=G.getViewport(ye);a.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),H.viewport(a),G.updateMatrices(Z,ye),n=G.getFrustum(),x(C,P,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&v(G,P),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(E,M,I)};function v(w,C){const P=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Hi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(C,null,P,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(C,null,P,f,_,null)}function S(w,C,P,E){let M=null;const I=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const H=M.uuid,O=C.uuid;let q=c[H];q===void 0&&(q={},c[H]=q);let K=q[O];K===void 0&&(K=M.clone(),q[O]=K,C.addEventListener("dispose",A)),M=K}if(M.visible=C.visible,M.wireframe=C.wireframe,E===Kn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=r.properties.get(M);H.light=P}return M}function x(w,C,P,E,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const O=e.update(w),q=w.material;if(Array.isArray(q)){const K=O.groups;for(let W=0,Z=K.length;W<Z;W++){const G=K[W],ie=q[G.materialIndex];if(ie&&ie.visible){const ue=S(w,ie,E,M);w.onBeforeShadow(r,w,C,P,O,ue,G),r.renderBufferDirect(P,null,O,ue,w,G),w.onAfterShadow(r,w,C,P,O,ue,G)}}}else if(q.visible){const K=S(w,q,E,M);w.onBeforeShadow(r,w,C,P,O,K,null),r.renderBufferDirect(P,null,O,K,w,null),w.onAfterShadow(r,w,C,P,O,K,null)}}const H=w.children;for(let O=0,q=H.length;O<q;O++)x(H[O],C,P,E,M)}function A(w){w.target.removeEventListener("dispose",A);for(const P in c){const E=c[P],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const y_={[oo]:lo,[co]:fo,[ho]:po,[_s]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:_s};function M_(r,e){function t(){let D=!1;const oe=new it;let V=null;const $=new it(0,0,0,0);return{setMask:function(de){V!==de&&!D&&(r.colorMask(de,de,de,de),V=de)},setLocked:function(de){D=de},setClear:function(de,he,Ue,St,Ot){Ot===!0&&(de*=St,he*=St,Ue*=St),oe.set(de,he,Ue,St),$.equals(oe)===!1&&(r.clearColor(de,he,Ue,St),$.copy(oe))},reset:function(){D=!1,V=null,$.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,V=null,$=null,de=null;return{setReversed:function(he){if(oe!==he){const Ue=e.get("EXT_clip_control");oe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);const St=de;de=null,this.setClear(St)}oe=he},getReversed:function(){return oe},setTest:function(he){he?re(r.DEPTH_TEST):Re(r.DEPTH_TEST)},setMask:function(he){V!==he&&!D&&(r.depthMask(he),V=he)},setFunc:function(he){if(oe&&(he=y_[he]),$!==he){switch(he){case oo:r.depthFunc(r.NEVER);break;case lo:r.depthFunc(r.ALWAYS);break;case co:r.depthFunc(r.LESS);break;case _s:r.depthFunc(r.LEQUAL);break;case ho:r.depthFunc(r.EQUAL);break;case uo:r.depthFunc(r.GEQUAL);break;case fo:r.depthFunc(r.GREATER);break;case po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$=he}},setLocked:function(he){D=he},setClear:function(he){de!==he&&(oe&&(he=1-he),r.clearDepth(he),de=he)},reset:function(){D=!1,V=null,$=null,de=null,oe=!1}}}function i(){let D=!1,oe=null,V=null,$=null,de=null,he=null,Ue=null,St=null,Ot=null;return{setTest:function(ct){D||(ct?re(r.STENCIL_TEST):Re(r.STENCIL_TEST))},setMask:function(ct){oe!==ct&&!D&&(r.stencilMask(ct),oe=ct)},setFunc:function(ct,pn,zn){(V!==ct||$!==pn||de!==zn)&&(r.stencilFunc(ct,pn,zn),V=ct,$=pn,de=zn)},setOp:function(ct,pn,zn){(he!==ct||Ue!==pn||St!==zn)&&(r.stencilOp(ct,pn,zn),he=ct,Ue=pn,St=zn)},setLocked:function(ct){D=ct},setClear:function(ct){Ot!==ct&&(r.clearStencil(ct),Ot=ct)},reset:function(){D=!1,oe=null,V=null,$=null,de=null,he=null,Ue=null,St=null,Ot=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,S=null,x=null,A=null,w=null,C=new fe(0,0,0),P=0,E=!1,M=null,I=null,H=null,O=null,q=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let ie=null,ue={};const ye=r.getParameter(r.SCISSOR_BOX),Ee=r.getParameter(r.VIEWPORT),ze=new it().fromArray(ye),X=new it().fromArray(Ee);function ne(D,oe,V,$){const de=new Uint8Array(4),he=r.createTexture();r.bindTexture(D,he),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ue=0;Ue<V;Ue++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(oe,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(oe+Ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return he}const ge={};ge[r.TEXTURE_2D]=ne(r.TEXTURE_2D,r.TEXTURE_2D,1),ge[r.TEXTURE_CUBE_MAP]=ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[r.TEXTURE_2D_ARRAY]=ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ge[r.TEXTURE_3D]=ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(r.DEPTH_TEST),a.setFunc(_s),qe(!1),Ye(Ul),re(r.CULL_FACE),L(gi);function re(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Re(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function nt(D,oe){return u[D]!==oe?(r.bindFramebuffer(D,oe),u[D]=oe,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=oe),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=oe),!0):!1}function Pe(D,oe){let V=f,$=!1;if(D){V=d.get(oe),V===void 0&&(V=[],d.set(oe,V));const de=D.textures;if(V.length!==de.length||V[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Ue=de.length;he<Ue;he++)V[he]=r.COLOR_ATTACHMENT0+he;V.length=de.length,$=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,$=!0);$&&r.drawBuffers(V)}function bt(D){return m!==D?(r.useProgram(D),m=D,!0):!1}const Mt={[Di]:r.FUNC_ADD,[Ru]:r.FUNC_SUBTRACT,[Cu]:r.FUNC_REVERSE_SUBTRACT};Mt[Pu]=r.MIN,Mt[Iu]=r.MAX;const Xe={[Lu]:r.ZERO,[Du]:r.ONE,[Nu]:r.SRC_COLOR,[ro]:r.SRC_ALPHA,[Hu]:r.SRC_ALPHA_SATURATE,[Ou]:r.DST_COLOR,[Bu]:r.DST_ALPHA,[Uu]:r.ONE_MINUS_SRC_COLOR,[ao]:r.ONE_MINUS_SRC_ALPHA,[ku]:r.ONE_MINUS_DST_COLOR,[Fu]:r.ONE_MINUS_DST_ALPHA,[zu]:r.CONSTANT_COLOR,[Gu]:r.ONE_MINUS_CONSTANT_COLOR,[Vu]:r.CONSTANT_ALPHA,[Wu]:r.ONE_MINUS_CONSTANT_ALPHA};function L(D,oe,V,$,de,he,Ue,St,Ot,ct){if(D===gi){_===!0&&(Re(r.BLEND),_=!1);return}if(_===!1&&(re(r.BLEND),_=!0),D!==Au){if(D!==g||ct!==E){if((p!==Di||x!==Di)&&(r.blendEquation(r.FUNC_ADD),p=Di,x=Di),ct)switch(D){case Fi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bl:r.blendFunc(r.ONE,r.ONE);break;case Fl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ol:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Fi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Fl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ol:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,S=null,A=null,w=null,C.set(0,0,0),P=0,g=D,E=ct}return}de=de||oe,he=he||V,Ue=Ue||$,(oe!==p||de!==x)&&(r.blendEquationSeparate(Mt[oe],Mt[de]),p=oe,x=de),(V!==v||$!==S||he!==A||Ue!==w)&&(r.blendFuncSeparate(Xe[V],Xe[$],Xe[he],Xe[Ue]),v=V,S=$,A=he,w=Ue),(St.equals(C)===!1||Ot!==P)&&(r.blendColor(St.r,St.g,St.b,Ot),C.copy(St),P=Ot),g=D,E=!1}function sn(D,oe){D.side===Bt?Re(r.CULL_FACE):re(r.CULL_FACE);let V=D.side===Yt;oe&&(V=!V),qe(V),D.blending===Fi&&D.transparent===!1?L(gi):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const $=D.stencilWrite;o.setTest($),$&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):Re(r.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){M!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),M=D)}function Ye(D){D!==bu?(re(r.CULL_FACE),D!==I&&(D===Ul?r.cullFace(r.BACK):D===wu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Re(r.CULL_FACE),I=D}function be(D){D!==H&&(W&&r.lineWidth(D),H=D)}function _t(D,oe,V){D?(re(r.POLYGON_OFFSET_FILL),(O!==oe||q!==V)&&(r.polygonOffset(oe,V),O=oe,q=V)):Re(r.POLYGON_OFFSET_FILL)}function Te(D){D?re(r.SCISSOR_TEST):Re(r.SCISSOR_TEST)}function b(D){D===void 0&&(D=r.TEXTURE0+K-1),ie!==D&&(r.activeTexture(D),ie=D)}function y(D,oe,V){V===void 0&&(ie===null?V=r.TEXTURE0+K-1:V=ie);let $=ue[V];$===void 0&&($={type:void 0,texture:void 0},ue[V]=$),($.type!==D||$.texture!==oe)&&(ie!==V&&(r.activeTexture(V),ie=V),r.bindTexture(D,oe||ge[D]),$.type=D,$.texture=oe)}function B(){const D=ue[ie];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{r.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{r.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{r.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{r.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{r.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{r.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Je(){try{r.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{r.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{r.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{r.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(D){ze.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),ze.copy(D))}function xe(D){X.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Ke(D,oe){let V=c.get(oe);V===void 0&&(V=new WeakMap,c.set(oe,V));let $=V.get(D);$===void 0&&($=r.getUniformBlockIndex(oe,D.name),V.set(D,$))}function ke(D,oe){const $=c.get(oe).get(D);l.get(oe)!==$&&(r.uniformBlockBinding(oe,$,D.__bindingPointIndex),l.set(oe,$))}function mt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ie=null,ue={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,S=null,x=null,A=null,w=null,C=new fe(0,0,0),P=0,E=!1,M=null,I=null,H=null,O=null,q=null,ze.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:Re,bindFramebuffer:nt,drawBuffers:Pe,useProgram:bt,setBlending:L,setMaterial:sn,setFlipSided:qe,setCullFace:Ye,setLineWidth:be,setPolygonOffset:_t,setScissorTest:Te,activeTexture:b,bindTexture:y,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:_e,texImage3D:Ce,updateUBOMapping:Ke,uniformBlockBinding:ke,texStorage2D:Je,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Ie,viewport:xe,reset:mt}}function S_(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,y){return f?new OffscreenCanvas(b,y):er("canvas")}function _(b,y,B){let j=1;const J=Te(b);if((J.width>B||J.height>B)&&(j=B/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Y=Math.floor(j*J.width),Me=Math.floor(j*J.height);u===void 0&&(u=m(Y,Me));const ce=y?m(Y,Me):u;return ce.width=Y,ce.height=Me,ce.getContext("2d").drawImage(b,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Me+")."),ce}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function g(b){return b.generateMipmaps}function p(b){r.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(b,y,B,j,J=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=y;if(y===r.RED&&(B===r.FLOAT&&(Y=r.R32F),B===r.HALF_FLOAT&&(Y=r.R16F),B===r.UNSIGNED_BYTE&&(Y=r.R8)),y===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.R8UI),B===r.UNSIGNED_SHORT&&(Y=r.R16UI),B===r.UNSIGNED_INT&&(Y=r.R32UI),B===r.BYTE&&(Y=r.R8I),B===r.SHORT&&(Y=r.R16I),B===r.INT&&(Y=r.R32I)),y===r.RG&&(B===r.FLOAT&&(Y=r.RG32F),B===r.HALF_FLOAT&&(Y=r.RG16F),B===r.UNSIGNED_BYTE&&(Y=r.RG8)),y===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RG8UI),B===r.UNSIGNED_SHORT&&(Y=r.RG16UI),B===r.UNSIGNED_INT&&(Y=r.RG32UI),B===r.BYTE&&(Y=r.RG8I),B===r.SHORT&&(Y=r.RG16I),B===r.INT&&(Y=r.RG32I)),y===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),B===r.UNSIGNED_INT&&(Y=r.RGB32UI),B===r.BYTE&&(Y=r.RGB8I),B===r.SHORT&&(Y=r.RGB16I),B===r.INT&&(Y=r.RGB32I)),y===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),B===r.UNSIGNED_INT&&(Y=r.RGBA32UI),B===r.BYTE&&(Y=r.RGBA8I),B===r.SHORT&&(Y=r.RGBA16I),B===r.INT&&(Y=r.RGBA32I)),y===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),y===r.RGBA){const Me=J?ea:$e.getTransfer(j);B===r.FLOAT&&(Y=r.RGBA32F),B===r.HALF_FLOAT&&(Y=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Y=Me===pt?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(b,y){let B;return b?y===null||y===ki||y===Ms?B=r.DEPTH24_STENCIL8:y===Sn?B=r.DEPTH32F_STENCIL8:y===Zs&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ki||y===Ms?B=r.DEPTH_COMPONENT24:y===Sn?B=r.DEPTH_COMPONENT32F:y===Zs&&(B=r.DEPTH_COMPONENT16),B}function A(b,y){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==Kt&&b.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function w(b){const y=b.target;y.removeEventListener("dispose",w),P(y),y.isVideoTexture&&h.delete(y)}function C(b){const y=b.target;y.removeEventListener("dispose",C),M(y)}function P(b){const y=n.get(b);if(y.__webglInit===void 0)return;const B=b.source,j=d.get(B);if(j){const J=j[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(b),Object.keys(j).length===0&&d.delete(B)}n.remove(b)}function E(b){const y=n.get(b);r.deleteTexture(y.__webglTexture);const B=b.source,j=d.get(B);delete j[y.__cacheKey],a.memory.textures--}function M(b){const y=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let J=0;J<y.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(y.__webglFramebuffer[j][J]);else r.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)r.deleteFramebuffer(y.__webglFramebuffer[j]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=b.textures;for(let j=0,J=B.length;j<J;j++){const Y=n.get(B[j]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(b)}let I=0;function H(){I=0}function O(){const b=I;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),I+=1,b}function q(b){const y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function K(b,y){const B=n.get(b);if(b.isVideoTexture&&be(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){const j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,b,y);return}}t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+y)}function W(b,y){const B=n.get(b);if(b.version>0&&B.__version!==b.version){X(B,b,y);return}t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+y)}function Z(b,y){const B=n.get(b);if(b.version>0&&B.__version!==b.version){X(B,b,y);return}t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+y)}function G(b,y){const B=n.get(b);if(b.version>0&&B.__version!==b.version){ne(B,b,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+y)}const ie={[ys]:r.REPEAT,[pi]:r.CLAMP_TO_EDGE,[Jr]:r.MIRRORED_REPEAT},ue={[Kt]:r.NEAREST,[yh]:r.NEAREST_MIPMAP_NEAREST,[qs]:r.NEAREST_MIPMAP_LINEAR,[nn]:r.LINEAR,[zr]:r.LINEAR_MIPMAP_NEAREST,[Zn]:r.LINEAR_MIPMAP_LINEAR},ye={[od]:r.NEVER,[fd]:r.ALWAYS,[ld]:r.LESS,[Dh]:r.LEQUAL,[cd]:r.EQUAL,[dd]:r.GEQUAL,[hd]:r.GREATER,[ud]:r.NOTEQUAL};function Ee(b,y){if(y.type===Sn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===nn||y.magFilter===zr||y.magFilter===qs||y.magFilter===Zn||y.minFilter===nn||y.minFilter===zr||y.minFilter===qs||y.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,ie[y.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,ie[y.wrapT]),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,ie[y.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,ue[y.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,ue[y.minFilter]),y.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Kt||y.minFilter!==qs&&y.minFilter!==Zn||y.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ze(b,y){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",w));const j=y.source;let J=d.get(j);J===void 0&&(J={},d.set(j,J));const Y=q(y);if(Y!==b.__cacheKey){J[Y]===void 0&&(J[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[Y].usedTimes++;const Me=J[b.__cacheKey];Me!==void 0&&(J[b.__cacheKey].usedTimes--,Me.usedTimes===0&&E(y)),b.__cacheKey=Y,b.__webglTexture=J[Y].texture}return B}function X(b,y,B){let j=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=r.TEXTURE_3D);const J=ze(b,y),Y=y.source;t.bindTexture(j,b.__webglTexture,r.TEXTURE0+B);const Me=n.get(Y);if(Y.version!==Me.__version||J===!0){t.activeTexture(r.TEXTURE0+B);const ce=$e.getPrimaries($e.workingColorSpace),me=y.colorSpace===fi?null:$e.getPrimaries(y.colorSpace),Je=y.colorSpace===fi||ce===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ee=_(y.image,!1,i.maxTextureSize);ee=_t(y,ee);const _e=s.convert(y.format,y.colorSpace),Ce=s.convert(y.type);let Ie=S(y.internalFormat,_e,Ce,y.colorSpace,y.isVideoTexture);Ee(j,y);let xe;const Ke=y.mipmaps,ke=y.isVideoTexture!==!0,mt=Me.__version===void 0||J===!0,D=Y.dataReady,oe=A(y,ee);if(y.isDepthTexture)Ie=x(y.format===Ss,y.type),mt&&(ke?t.texStorage2D(r.TEXTURE_2D,1,Ie,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,Ie,ee.width,ee.height,0,_e,Ce,null));else if(y.isDataTexture)if(Ke.length>0){ke&&mt&&t.texStorage2D(r.TEXTURE_2D,oe,Ie,Ke[0].width,Ke[0].height);for(let V=0,$=Ke.length;V<$;V++)xe=Ke[V],ke?D&&t.texSubImage2D(r.TEXTURE_2D,V,0,0,xe.width,xe.height,_e,Ce,xe.data):t.texImage2D(r.TEXTURE_2D,V,Ie,xe.width,xe.height,0,_e,Ce,xe.data);y.generateMipmaps=!1}else ke?(mt&&t.texStorage2D(r.TEXTURE_2D,oe,Ie,ee.width,ee.height),D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee.width,ee.height,_e,Ce,ee.data)):t.texImage2D(r.TEXTURE_2D,0,Ie,ee.width,ee.height,0,_e,Ce,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&mt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,Ie,Ke[0].width,Ke[0].height,ee.depth);for(let V=0,$=Ke.length;V<$;V++)if(xe=Ke[V],y.format!==un)if(_e!==null)if(ke){if(D)if(y.layerUpdates.size>0){const de=Ec(xe.width,xe.height,y.format,y.type);for(const he of y.layerUpdates){const Ue=xe.data.subarray(he*de/xe.data.BYTES_PER_ELEMENT,(he+1)*de/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,he,xe.width,xe.height,1,_e,Ue)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,xe.width,xe.height,ee.depth,_e,xe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,V,Ie,xe.width,xe.height,ee.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,xe.width,xe.height,ee.depth,_e,Ce,xe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,V,Ie,xe.width,xe.height,ee.depth,0,_e,Ce,xe.data)}else{ke&&mt&&t.texStorage2D(r.TEXTURE_2D,oe,Ie,Ke[0].width,Ke[0].height);for(let V=0,$=Ke.length;V<$;V++)xe=Ke[V],y.format!==un?_e!==null?ke?D&&t.compressedTexSubImage2D(r.TEXTURE_2D,V,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(r.TEXTURE_2D,V,Ie,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(r.TEXTURE_2D,V,0,0,xe.width,xe.height,_e,Ce,xe.data):t.texImage2D(r.TEXTURE_2D,V,Ie,xe.width,xe.height,0,_e,Ce,xe.data)}else if(y.isDataArrayTexture)if(ke){if(mt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,Ie,ee.width,ee.height,ee.depth),D)if(y.layerUpdates.size>0){const V=Ec(ee.width,ee.height,y.format,y.type);for(const $ of y.layerUpdates){const de=ee.data.subarray($*V/ee.data.BYTES_PER_ELEMENT,($+1)*V/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,_e,Ce,de)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Ce,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,ee.width,ee.height,ee.depth,0,_e,Ce,ee.data);else if(y.isData3DTexture)ke?(mt&&t.texStorage3D(r.TEXTURE_3D,oe,Ie,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Ce,ee.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,ee.width,ee.height,ee.depth,0,_e,Ce,ee.data);else if(y.isFramebufferTexture){if(mt)if(ke)t.texStorage2D(r.TEXTURE_2D,oe,Ie,ee.width,ee.height);else{let V=ee.width,$=ee.height;for(let de=0;de<oe;de++)t.texImage2D(r.TEXTURE_2D,de,Ie,V,$,0,_e,Ce,null),V>>=1,$>>=1}}else if(Ke.length>0){if(ke&&mt){const V=Te(Ke[0]);t.texStorage2D(r.TEXTURE_2D,oe,Ie,V.width,V.height)}for(let V=0,$=Ke.length;V<$;V++)xe=Ke[V],ke?D&&t.texSubImage2D(r.TEXTURE_2D,V,0,0,_e,Ce,xe):t.texImage2D(r.TEXTURE_2D,V,Ie,_e,Ce,xe);y.generateMipmaps=!1}else if(ke){if(mt){const V=Te(ee);t.texStorage2D(r.TEXTURE_2D,oe,Ie,V.width,V.height)}D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,Ce,ee)}else t.texImage2D(r.TEXTURE_2D,0,Ie,_e,Ce,ee);g(y)&&p(j),Me.__version=Y.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ne(b,y,B){if(y.image.length!==6)return;const j=ze(b,y),J=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+B);const Y=n.get(J);if(J.version!==Y.__version||j===!0){t.activeTexture(r.TEXTURE0+B);const Me=$e.getPrimaries($e.workingColorSpace),ce=y.colorSpace===fi?null:$e.getPrimaries(y.colorSpace),me=y.colorSpace===fi||Me===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Je=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,_e=[];for(let $=0;$<6;$++)!Je&&!ee?_e[$]=_(y.image[$],!0,i.maxCubemapSize):_e[$]=ee?y.image[$].image:y.image[$],_e[$]=_t(y,_e[$]);const Ce=_e[0],Ie=s.convert(y.format,y.colorSpace),xe=s.convert(y.type),Ke=S(y.internalFormat,Ie,xe,y.colorSpace),ke=y.isVideoTexture!==!0,mt=Y.__version===void 0||j===!0,D=J.dataReady;let oe=A(y,Ce);Ee(r.TEXTURE_CUBE_MAP,y);let V;if(Je){ke&&mt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Ke,Ce.width,Ce.height);for(let $=0;$<6;$++){V=_e[$].mipmaps;for(let de=0;de<V.length;de++){const he=V[de];y.format!==un?Ie!==null?ke?D&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,0,0,he.width,he.height,Ie,he.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,Ke,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,0,0,he.width,he.height,Ie,xe,he.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,Ke,he.width,he.height,0,Ie,xe,he.data)}}}else{if(V=y.mipmaps,ke&&mt){V.length>0&&oe++;const $=Te(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Ke,$.width,$.height)}for(let $=0;$<6;$++)if(ee){ke?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_e[$].width,_e[$].height,Ie,xe,_e[$].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ke,_e[$].width,_e[$].height,0,Ie,xe,_e[$].data);for(let de=0;de<V.length;de++){const Ue=V[de].image[$].image;ke?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,0,0,Ue.width,Ue.height,Ie,xe,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,Ke,Ue.width,Ue.height,0,Ie,xe,Ue.data)}}else{ke?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,xe,_e[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ke,Ie,xe,_e[$]);for(let de=0;de<V.length;de++){const he=V[de];ke?D&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,0,0,Ie,xe,he.image[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,Ke,Ie,xe,he.image[$])}}}g(y)&&p(r.TEXTURE_CUBE_MAP),Y.__version=J.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ge(b,y,B,j,J,Y){const Me=s.convert(B.format,B.colorSpace),ce=s.convert(B.type),me=S(B.internalFormat,Me,ce,B.colorSpace),Je=n.get(y),ee=n.get(B);if(ee.__renderTarget=y,!Je.__hasExternalTextures){const _e=Math.max(1,y.width>>Y),Ce=Math.max(1,y.height>>Y);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,me,_e,Ce,y.depth,0,Me,ce,null):t.texImage2D(J,Y,me,_e,Ce,0,Me,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),Ye(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,ee.__webglTexture,0,qe(y)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,ee.__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function re(b,y,B){if(r.bindRenderbuffer(r.RENDERBUFFER,b),y.depthBuffer){const j=y.depthTexture,J=j&&j.isDepthTexture?j.type:null,Y=x(y.stencilBuffer,J),Me=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=qe(y);Ye(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,Y,y.width,y.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,Y,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Y,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,b)}else{const j=y.textures;for(let J=0;J<j.length;J++){const Y=j[J],Me=s.convert(Y.format,Y.colorSpace),ce=s.convert(Y.type),me=S(Y.internalFormat,Me,ce,Y.colorSpace),Je=qe(y);B&&Ye(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je,me,y.width,y.height):Ye(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je,me,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,me,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Re(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const J=j.__webglTexture,Y=qe(y);if(y.depthTexture.format===ds)Ye(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(y.depthTexture.format===Ss)Ye(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function nt(b){const y=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=j}if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Re(y.__webglFramebuffer,b)}else if(B){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=r.createRenderbuffer(),re(y.__webglDepthbuffer[j],b,!1);else{const J=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),re(y.__webglDepthbuffer,b,!1);else{const j=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,J)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(b,y,B){const j=n.get(b);y!==void 0&&ge(j.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&nt(b)}function bt(b){const y=b.texture,B=n.get(b),j=n.get(y);b.addEventListener("dispose",C);const J=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Me=J.length>1;if(Me||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=y.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let me=0;me<y.mipmaps.length;me++)B.__webglFramebuffer[ce][me]=r.createFramebuffer()}else B.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)B.__webglFramebuffer[ce]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Me)for(let ce=0,me=J.length;ce<me;ce++){const Je=n.get(J[ce]);Je.__webglTexture===void 0&&(Je.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&Ye(b)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<J.length;ce++){const me=J[ce];B.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const Je=s.convert(me.format,me.colorSpace),ee=s.convert(me.type),_e=S(me.internalFormat,Je,ee,me.colorSpace,b.isXRRenderTarget===!0),Ce=qe(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,_e,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),re(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Ee(r.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ge(B.__webglFramebuffer[ce][me],b,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else ge(B.__webglFramebuffer[ce],b,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(y)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,me=J.length;ce<me;ce++){const Je=J[ce],ee=n.get(Je);t.bindTexture(r.TEXTURE_2D,ee.__webglTexture),Ee(r.TEXTURE_2D,Je),ge(B.__webglFramebuffer,b,Je,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,0),g(Je)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ce=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),Ee(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ge(B.__webglFramebuffer[me],b,y,r.COLOR_ATTACHMENT0,ce,me);else ge(B.__webglFramebuffer,b,y,r.COLOR_ATTACHMENT0,ce,0);g(y)&&p(ce),t.unbindTexture()}b.depthBuffer&&nt(b)}function Mt(b){const y=b.textures;for(let B=0,j=y.length;B<j;B++){const J=y[B];if(g(J)){const Y=v(b),Me=n.get(J).__webglTexture;t.bindTexture(Y,Me),p(Y),t.unbindTexture()}}}const Xe=[],L=[];function sn(b){if(b.samples>0){if(Ye(b)===!1){const y=b.textures,B=b.width,j=b.height;let J=r.COLOR_BUFFER_BIT;const Y=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=n.get(b),ce=y.length>1;if(ce)for(let me=0;me<y.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<y.length;me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const Je=n.get(y[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Je,0)}r.blitFramebuffer(0,0,B,j,0,0,B,j,J,r.NEAREST),l===!0&&(Xe.length=0,L.length=0,Xe.push(r.COLOR_ATTACHMENT0+me),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Xe.push(Y),L.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<y.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const Je=n.get(y[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,Je,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const y=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function qe(b){return Math.min(i.maxSamples,b.samples)}function Ye(b){const y=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function be(b){const y=a.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function _t(b,y){const B=b.colorSpace,j=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==jt&&B!==fi&&($e.getTransfer(B)===pt?(j!==un||J!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Te(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Pe,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ye}function T_(r,e){function t(n,i=fi){let s;const a=$e.getTransfer(i);if(n===ni)return r.UNSIGNED_BYTE;if(n===nl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===il)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return r.BYTE;if(n===Sh)return r.SHORT;if(n===Zs)return r.UNSIGNED_SHORT;if(n===tl)return r.INT;if(n===ki)return r.UNSIGNED_INT;if(n===Sn)return r.FLOAT;if(n===nr)return r.HALF_FLOAT;if(n===Eh)return r.ALPHA;if(n===bh)return r.RGB;if(n===un)return r.RGBA;if(n===wh)return r.LUMINANCE;if(n===Ah)return r.LUMINANCE_ALPHA;if(n===ds)return r.DEPTH_COMPONENT;if(n===Ss)return r.DEPTH_STENCIL;if(n===sl)return r.RED;if(n===rl)return r.RED_INTEGER;if(n===Rh)return r.RG;if(n===al)return r.RG_INTEGER;if(n===ol)return r.RGBA_INTEGER;if(n===Gr||n===Vr||n===Wr||n===Xr)if(a===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===vo||n===yo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===To)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Mo||n===So)return a===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===To)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eo||n===bo||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Bo||n===Fo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Eo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qr||n===Oo||n===ko)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qr)return a===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Ho||n===zo||n===Go)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`;class w_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ct,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fn({vertexShader:E_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A_ extends Vi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new w_,g=t.getContextAttributes();let p=null,v=null;const S=[],x=[],A=new De;let w=null;const C=new qt;C.viewport=new it;const P=new qt;P.viewport=new it;const E=[C,P],M=new Uf;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=S[X];return ne===void 0&&(ne=new Oa,S[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=S[X];return ne===void 0&&(ne=new Oa,S[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=S[X];return ne===void 0&&(ne=new Oa,S[X]=ne),ne.getHandSpace()};function O(X){const ne=x.indexOf(X.inputSource);if(ne===-1)return;const ge=S[ne];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",K);for(let X=0;X<S.length;X++){const ne=x[X];ne!==null&&(x[X]=null,S[X].disconnect(ne))}I=null,H=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",q),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,re=null,Re=null;g.depth&&(Re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=g.stencil?Ss:ds,re=g.stencil?Ms:ki);const nt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(nt),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Hi(d.textureWidth,d.textureHeight,{format:un,type:ni,depthTexture:new jh(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Hi(f.framebufferWidth,f.framebufferHeight,{format:un,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(X){for(let ne=0;ne<X.removed.length;ne++){const ge=X.removed[ne],re=x.indexOf(ge);re>=0&&(x[re]=null,S[re].disconnect(ge))}for(let ne=0;ne<X.added.length;ne++){const ge=X.added[ne];let re=x.indexOf(ge);if(re===-1){for(let nt=0;nt<S.length;nt++)if(nt>=x.length){x.push(ge),re=nt;break}else if(x[nt]===null){x[nt]=ge,re=nt;break}if(re===-1)break}const Re=S[re];Re&&Re.connect(ge)}}const W=new R,Z=new R;function G(X,ne,ge){W.setFromMatrixPosition(ne.matrixWorld),Z.setFromMatrixPosition(ge.matrixWorld);const re=W.distanceTo(Z),Re=ne.projectionMatrix.elements,nt=ge.projectionMatrix.elements,Pe=Re[14]/(Re[10]-1),bt=Re[14]/(Re[10]+1),Mt=(Re[9]+1)/Re[5],Xe=(Re[9]-1)/Re[5],L=(Re[8]-1)/Re[0],sn=(nt[8]+1)/nt[0],qe=Pe*L,Ye=Pe*sn,be=re/(-L+sn),_t=be*-L;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(_t),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Te=Pe+be,b=bt+be,y=qe-_t,B=Ye+(re-_t),j=Mt*bt/b*Te,J=Xe*bt/b*Te;X.projectionMatrix.makePerspective(y,B,j,J,Te,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ne=X.near,ge=X.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),M.near=P.near=C.near=ne,M.far=P.far=C.far=ge,(I!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,H=M.far),C.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;const re=X.parent,Re=M.cameras;ie(M,re);for(let nt=0;nt<Re.length;nt++)ie(Re[nt],re);Re.length===2?G(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),ue(X,M,re)};function ue(X,ne,ge){ge===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ts*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ye=null;function Ee(X,ne){if(h=ne.getViewerPose(c||a),m=ne,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let re=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Pe=0;Pe<ge.length;Pe++){const bt=ge[Pe];let Mt=null;if(f!==null)Mt=f.getViewport(bt);else{const L=u.getViewSubImage(d,bt);Mt=L.viewport,Pe===0&&(e.setRenderTargetTextures(v,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(v))}let Xe=E[Pe];Xe===void 0&&(Xe=new qt,Xe.layers.enable(Pe),Xe.viewport=new it,E[Pe]=Xe),Xe.matrix.fromArray(bt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(bt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Pe===0&&(M.matrix.copy(Xe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(Xe)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Pe=u.getDepthInformation(ge[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,i.renderState)}}for(let ge=0;ge<S.length;ge++){const re=x[ge],Re=S[ge];re!==null&&Re!==void 0&&Re.update(re,ne,c||a)}ye&&ye(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}const ze=new nu;ze.setAnimationLoop(Ee),this.setAnimationLoop=function(X){ye=X},this.dispose=function(){}}}const wi=new Bn,R_=new Oe;function C_(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),S=v.envMap,x=v.envMapRotation;S&&(g.envMap.value=S,wi.copy(x),wi.x*=-1,wi.y*=-1,wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),g.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(wi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function P_(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const x=S.program;n.uniformBlockBinding(v,x)}function c(v,S){let x=i[v.id];x===void 0&&(m(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",g));const A=S.program;n.updateUBOMapping(v,A);const w=e.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function h(v){const S=u();v.__bindingPointIndex=S;const x=r.createBuffer(),A=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,A,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const S=i[v.id],x=v.uniforms,A=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let w=0,C=x.length;w<C;w++){const P=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,M=P.length;E<M;E++){const I=P[E];if(f(I,w,E,A)===!0){const H=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let q=0;for(let K=0;K<O.length;K++){const W=O[K],Z=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,H+q,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,q),q+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,S,x,A){const w=v.value,C=S+"_"+x;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{const P=A[C];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[C]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function m(v){const S=v.uniforms;let x=0;const A=16;for(let C=0,P=S.length;C<P;C++){const E=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,I=E.length;M<I;M++){const H=E[M],O=Array.isArray(H.value)?H.value:[H.value];for(let q=0,K=O.length;q<K;q++){const W=O[q],Z=_(W),G=x%A,ie=G%Z.boundary,ue=G+ie;x+=ie,ue!==0&&A-ue<Z.storage&&(x+=A-ue),H.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=Z.storage}}}const w=x%A;return w>0&&(x+=A-w),v.__size=x,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){const S=v.target;S.removeEventListener("dispose",g);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class I_{constructor(e={}){const{canvas:t=Pd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=_i,this.toneMappingExposure=1;const x=this;let A=!1,w=0,C=0,P=null,E=-1,M=null;const I=new it,H=new it;let O=null;const q=new fe(0);let K=0,W=t.width,Z=t.height,G=1,ie=null,ue=null;const ye=new it(0,0,W,Z),Ee=new it(0,0,W,Z);let ze=!1;const X=new pl;let ne=!1,ge=!1;this.transmissionResolutionScale=1;const re=new Oe,Re=new Oe,nt=new R,Pe=new it,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Xe(){return P===null?G:1}let L=n;function sn(T,N){return t.getContext(T,N)}try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${el}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){const N="webgl2";if(L=sn(N,T),L===null)throw sn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let qe,Ye,be,_t,Te,b,y,B,j,J,Y,Me,ce,me,Je,ee,_e,Ce,Ie,xe,Ke,ke,mt,D;function oe(){qe=new zg(L),qe.init(),ke=new T_(L,qe),Ye=new Ng(L,qe,e,ke),be=new M_(L,qe),Ye.reverseDepthBuffer&&d&&be.buffers.depth.setReversed(!0),_t=new Wg(L),Te=new l_,b=new S_(L,qe,be,Te,Ye,ke,_t),y=new Bg(x),B=new Hg(x),j=new $f(L),mt=new Lg(L,j),J=new Gg(L,j,_t,mt),Y=new qg(L,J,j,_t),Ie=new Xg(L,Ye,b),ee=new Ug(Te),Me=new o_(x,y,B,qe,Ye,mt,ee),ce=new C_(x,Te),me=new h_,Je=new g_(qe),Ce=new Ig(x,y,B,be,Y,f,l),_e=new v_(x,Y,Ye),D=new P_(L,_t,Ye,be),xe=new Dg(L,qe,_t),Ke=new Vg(L,qe,_t),_t.programs=Me.programs,x.capabilities=Ye,x.extensions=qe,x.properties=Te,x.renderLists=me,x.shadowMap=_e,x.state=be,x.info=_t}oe();const V=new A_(x,L);this.xr=V,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(W,Z,!1))},this.getSize=function(T){return T.set(W,Z)},this.setSize=function(T,N,F=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,Z=N,t.width=Math.floor(T*G),t.height=Math.floor(N*G),F===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(T,N,F){W=T,Z=N,G=F,t.width=Math.floor(T*F),t.height=Math.floor(N*F),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ye)},this.setViewport=function(T,N,F,k){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,N,F,k),be.viewport(I.copy(ye).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,N,F,k){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,N,F,k),be.scissor(H.copy(Ee).multiplyScalar(G).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){be.setScissorTest(ze=T)},this.setOpaqueSort=function(T){ie=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,F=!0){let k=0;if(T){let U=!1;if(P!==null){const Q=P.texture.format;U=Q===ol||Q===al||Q===rl}if(U){const Q=P.texture.type,le=Q===ni||Q===ki||Q===Zs||Q===Ms||Q===nl||Q===il,pe=Ce.getClearColor(),ve=Ce.getClearAlpha(),Le=pe.r,Ne=pe.g,we=pe.b;le?(m[0]=Le,m[1]=Ne,m[2]=we,m[3]=ve,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Le,_[1]=Ne,_[2]=we,_[3]=ve,L.clearBufferiv(L.COLOR,0,_))}else k|=L.COLOR_BUFFER_BIT}N&&(k|=L.DEPTH_BUFFER_BIT),F&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ce.dispose(),me.dispose(),Je.dispose(),Te.dispose(),y.dispose(),B.dispose(),Y.dispose(),mt.dispose(),D.dispose(),Me.dispose(),V.dispose(),V.removeEventListener("sessionstart",Rl),V.removeEventListener("sessionend",Cl),vi.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=_t.autoReset,N=_e.enabled,F=_e.autoUpdate,k=_e.needsUpdate,U=_e.type;oe(),_t.autoReset=T,_e.enabled=N,_e.autoUpdate=F,_e.needsUpdate=k,_e.type=U}function he(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ue(T){const N=T.target;N.removeEventListener("dispose",Ue),St(N)}function St(T){Ot(T),Te.remove(T)}function Ot(T){const N=Te.get(T).programs;N!==void 0&&(N.forEach(function(F){Me.releaseProgram(F)}),T.isShaderMaterial&&Me.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,F,k,U,Q){N===null&&(N=bt);const le=U.isMesh&&U.matrixWorld.determinant()<0,pe=vu(T,N,F,k,U);be.setMaterial(k,le);let ve=F.index,Le=1;if(k.wireframe===!0){if(ve=J.getWireframeAttribute(F),ve===void 0)return;Le=2}const Ne=F.drawRange,we=F.attributes.position;let Qe=Ne.start*Le,st=(Ne.start+Ne.count)*Le;Q!==null&&(Qe=Math.max(Qe,Q.start*Le),st=Math.min(st,(Q.start+Q.count)*Le)),ve!==null?(Qe=Math.max(Qe,0),st=Math.min(st,ve.count)):we!=null&&(Qe=Math.max(Qe,0),st=Math.min(st,we.count));const At=st-Qe;if(At<0||At===1/0)return;mt.setup(U,k,pe,F,ve);let Tt,tt=xe;if(ve!==null&&(Tt=j.get(ve),tt=Ke,tt.setIndex(Tt)),U.isMesh)k.wireframe===!0?(be.setLineWidth(k.wireframeLinewidth*Xe()),tt.setMode(L.LINES)):tt.setMode(L.TRIANGLES);else if(U.isLine){let Ae=k.linewidth;Ae===void 0&&(Ae=1),be.setLineWidth(Ae*Xe()),U.isLineSegments?tt.setMode(L.LINES):U.isLineLoop?tt.setMode(L.LINE_LOOP):tt.setMode(L.LINE_STRIP)}else U.isPoints?tt.setMode(L.POINTS):U.isSprite&&tt.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))tt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ae=U._multiDrawStarts,Ut=U._multiDrawCounts,rt=U._multiDrawCount,mn=ve?j.get(ve).bytesPerElement:1,Wi=Te.get(k).currentProgram.getUniforms();for(let Qt=0;Qt<rt;Qt++)Wi.setValue(L,"_gl_DrawID",Qt),tt.render(Ae[Qt]/mn,Ut[Qt])}else if(U.isInstancedMesh)tt.renderInstances(Qe,At,U.count);else if(F.isInstancedBufferGeometry){const Ae=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Ut=Math.min(F.instanceCount,Ae);tt.renderInstances(Qe,At,Ut)}else tt.render(Qe,At)};function ct(T,N,F){T.transparent===!0&&T.side===Bt&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,or(T,N,F),T.side=ti,T.needsUpdate=!0,or(T,N,F),T.side=Bt):or(T,N,F)}this.compile=function(T,N,F=null){F===null&&(F=T),p=Je.get(F),p.init(N),S.push(p),F.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),T!==F&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const k=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Q=U.material;if(Q)if(Array.isArray(Q))for(let le=0;le<Q.length;le++){const pe=Q[le];ct(pe,F,U),k.add(pe)}else ct(Q,F,U),k.add(Q)}),p=S.pop(),k},this.compileAsync=function(T,N,F=null){const k=this.compile(T,N,F);return new Promise(U=>{function Q(){if(k.forEach(function(le){Te.get(le).currentProgram.isReady()&&k.delete(le)}),k.size===0){U(T);return}setTimeout(Q,10)}qe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let pn=null;function zn(T){pn&&pn(T)}function Rl(){vi.stop()}function Cl(){vi.start()}const vi=new nu;vi.setAnimationLoop(zn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(T){pn=T,V.setAnimationLoop(T),T===null?vi.stop():vi.start()},V.addEventListener("sessionstart",Rl),V.addEventListener("sessionend",Cl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(N),N=V.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,N,P),p=Je.get(T,S.length),p.init(N),S.push(p),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Re),ge=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,ge),g=me.get(T,v.length),g.init(),v.push(g),V.enabled===!0&&V.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&ga(Q,N,-1/0,x.sortObjects)}ga(T,N,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ie,ue),Mt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Mt&&Ce.addToRenderList(g,T),this.info.render.frame++,ne===!0&&ee.beginShadows();const F=p.state.shadowsArray;_e.render(F,T,N),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){const Q=N.cameras;if(U.length>0)for(let le=0,pe=Q.length;le<pe;le++){const ve=Q[le];Il(k,U,T,ve)}Mt&&Ce.render(T);for(let le=0,pe=Q.length;le<pe;le++){const ve=Q[le];Pl(g,T,ve,ve.viewport)}}else U.length>0&&Il(k,U,T,N),Mt&&Ce.render(T),Pl(g,T,N);P!==null&&C===0&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(x,T,N),mt.resetDefaultState(),E=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],ne===!0&&ee.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ga(T,N,F,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)F=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){k&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);const le=Y.update(T),pe=T.material;pe.visible&&g.push(T,le,pe,F,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){const le=Y.update(T),pe=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Pe.copy(le.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(pe)){const ve=le.groups;for(let Le=0,Ne=ve.length;Le<Ne;Le++){const we=ve[Le],Qe=pe[we.materialIndex];Qe&&Qe.visible&&g.push(T,le,Qe,F,Pe.z,we)}}else pe.visible&&g.push(T,le,pe,F,Pe.z,null)}}const Q=T.children;for(let le=0,pe=Q.length;le<pe;le++)ga(Q[le],N,F,k)}function Pl(T,N,F,k){const U=T.opaque,Q=T.transmissive,le=T.transparent;p.setupLightsView(F),ne===!0&&ee.setGlobalState(x.clippingPlanes,F),k&&be.viewport(I.copy(k)),U.length>0&&ar(U,N,F),Q.length>0&&ar(Q,N,F),le.length>0&&ar(le,N,F),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Il(T,N,F,k){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Hi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?nr:ni,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const Q=p.state.transmissionRenderTarget[k.id],le=k.viewport||I;Q.setSize(le.z*x.transmissionResolutionScale,le.w*x.transmissionResolutionScale);const pe=x.getRenderTarget();x.setRenderTarget(Q),x.getClearColor(q),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Mt&&Ce.render(F);const ve=x.toneMapping;x.toneMapping=_i;const Le=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),ne===!0&&ee.setGlobalState(x.clippingPlanes,k),ar(T,F,k),b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let we=0,Qe=N.length;we<Qe;we++){const st=N[we],At=st.object,Tt=st.geometry,tt=st.material,Ae=st.group;if(tt.side===Bt&&At.layers.test(k.layers)){const Ut=tt.side;tt.side=Yt,tt.needsUpdate=!0,Ll(At,F,k,Tt,tt,Ae),tt.side=Ut,tt.needsUpdate=!0,Ne=!0}}Ne===!0&&(b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q))}x.setRenderTarget(pe),x.setClearColor(q,K),Le!==void 0&&(k.viewport=Le),x.toneMapping=ve}function ar(T,N,F){const k=N.isScene===!0?N.overrideMaterial:null;for(let U=0,Q=T.length;U<Q;U++){const le=T[U],pe=le.object,ve=le.geometry,Le=k===null?le.material:k,Ne=le.group;pe.layers.test(F.layers)&&Ll(pe,N,F,ve,Le,Ne)}}function Ll(T,N,F,k,U,Q){T.onBeforeRender(x,N,F,k,U,Q),T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(x,N,F,k,T,Q),U.transparent===!0&&U.side===Bt&&U.forceSinglePass===!1?(U.side=Yt,U.needsUpdate=!0,x.renderBufferDirect(F,N,k,U,T,Q),U.side=ti,U.needsUpdate=!0,x.renderBufferDirect(F,N,k,U,T,Q),U.side=Bt):x.renderBufferDirect(F,N,k,U,T,Q),T.onAfterRender(x,N,F,k,U,Q)}function or(T,N,F){N.isScene!==!0&&(N=bt);const k=Te.get(T),U=p.state.lights,Q=p.state.shadowsArray,le=U.state.version,pe=Me.getParameters(T,U.state,Q,N,F),ve=Me.getProgramCacheKey(pe);let Le=k.programs;k.environment=T.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(T.isMeshStandardMaterial?B:y).get(T.envMap||k.environment),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Le===void 0&&(T.addEventListener("dispose",Ue),Le=new Map,k.programs=Le);let Ne=Le.get(ve);if(Ne!==void 0){if(k.currentProgram===Ne&&k.lightsStateVersion===le)return Nl(T,pe),Ne}else pe.uniforms=Me.getUniforms(T),T.onBeforeCompile(pe,x),Ne=Me.acquireProgram(pe,ve),Le.set(ve,Ne),k.uniforms=pe.uniforms;const we=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=ee.uniform),Nl(T,pe),k.needsLights=Mu(T),k.lightsStateVersion=le,k.needsLights&&(we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMap.value=U.state.directionalShadowMap,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotShadowMap.value=U.state.spotShadowMap,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMap.value=U.state.pointShadowMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=Ne,k.uniformsList=null,Ne}function Dl(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Nl(T,N){const F=Te.get(T);F.outputColorSpace=N.outputColorSpace,F.batching=N.batching,F.batchingColor=N.batchingColor,F.instancing=N.instancing,F.instancingColor=N.instancingColor,F.instancingMorph=N.instancingMorph,F.skinning=N.skinning,F.morphTargets=N.morphTargets,F.morphNormals=N.morphNormals,F.morphColors=N.morphColors,F.morphTargetsCount=N.morphTargetsCount,F.numClippingPlanes=N.numClippingPlanes,F.numIntersection=N.numClipIntersection,F.vertexAlphas=N.vertexAlphas,F.vertexTangents=N.vertexTangents,F.toneMapping=N.toneMapping}function vu(T,N,F,k,U){N.isScene!==!0&&(N=bt),b.resetTextureUnits();const Q=N.fog,le=k.isMeshStandardMaterial?N.environment:null,pe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:jt,ve=(k.isMeshStandardMaterial?B:y).get(k.envMap||le),Le=k.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ne=!!F.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!F.morphAttributes.position,Qe=!!F.morphAttributes.normal,st=!!F.morphAttributes.color;let At=_i;k.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=x.toneMapping);const Tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=Tt!==void 0?Tt.length:0,Ae=Te.get(k),Ut=p.state.lights;if(ne===!0&&(ge===!0||T!==M)){const Vt=T===M&&k.id===E;ee.setState(k,T,Vt)}let rt=!1;k.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Ut.state.version||Ae.outputColorSpace!==pe||U.isBatchedMesh&&Ae.batching===!1||!U.isBatchedMesh&&Ae.batching===!0||U.isBatchedMesh&&Ae.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ae.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ae.instancing===!1||!U.isInstancedMesh&&Ae.instancing===!0||U.isSkinnedMesh&&Ae.skinning===!1||!U.isSkinnedMesh&&Ae.skinning===!0||U.isInstancedMesh&&Ae.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ae.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ae.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ae.instancingMorph===!1&&U.morphTexture!==null||Ae.envMap!==ve||k.fog===!0&&Ae.fog!==Q||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Le||Ae.vertexTangents!==Ne||Ae.morphTargets!==we||Ae.morphNormals!==Qe||Ae.morphColors!==st||Ae.toneMapping!==At||Ae.morphTargetsCount!==tt)&&(rt=!0):(rt=!0,Ae.__version=k.version);let mn=Ae.currentProgram;rt===!0&&(mn=or(k,N,U));let Wi=!1,Qt=!1,Us=!1;const vt=mn.getUniforms(),rn=Ae.uniforms;if(be.useProgram(mn.program)&&(Wi=!0,Qt=!0,Us=!0),k.id!==E&&(E=k.id,Qt=!0),Wi||M!==T){be.buffers.depth.getReversed()?(re.copy(T.projectionMatrix),Ld(re),Dd(re),vt.setValue(L,"projectionMatrix",re)):vt.setValue(L,"projectionMatrix",T.projectionMatrix),vt.setValue(L,"viewMatrix",T.matrixWorldInverse);const $t=vt.map.cameraPosition;$t!==void 0&&$t.setValue(L,nt.setFromMatrixPosition(T.matrixWorld)),Ye.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&vt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Qt=!0,Us=!0)}if(U.isSkinnedMesh){vt.setOptional(L,U,"bindMatrix"),vt.setOptional(L,U,"bindMatrixInverse");const Vt=U.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(L,"boneTexture",Vt.boneTexture,b))}U.isBatchedMesh&&(vt.setOptional(L,U,"batchingTexture"),vt.setValue(L,"batchingTexture",U._matricesTexture,b),vt.setOptional(L,U,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",U._indirectTexture,b),vt.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",U._colorsTexture,b));const an=F.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Ie.update(U,F,mn),(Qt||Ae.receiveShadow!==U.receiveShadow)&&(Ae.receiveShadow=U.receiveShadow,vt.setValue(L,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(rn.envMap.value=ve,rn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(rn.envMapIntensity.value=N.environmentIntensity),Qt&&(vt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ae.needsLights&&yu(rn,Us),Q&&k.fog===!0&&ce.refreshFogUniforms(rn,Q),ce.refreshMaterialUniforms(rn,k,G,Z,p.state.transmissionRenderTarget[T.id]),Yr.upload(L,Dl(Ae),rn,b)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Yr.upload(L,Dl(Ae),rn,b),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&vt.setValue(L,"center",U.center),vt.setValue(L,"modelViewMatrix",U.modelViewMatrix),vt.setValue(L,"normalMatrix",U.normalMatrix),vt.setValue(L,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Vt=k.uniformsGroups;for(let $t=0,_a=Vt.length;$t<_a;$t++){const yi=Vt[$t];D.update(yi,mn),D.bind(yi,mn)}}return mn}function yu(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Mu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,N,F){Te.get(T.texture).__webglTexture=N,Te.get(T.depthTexture).__webglTexture=F;const k=Te.get(T);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=F===void 0,k.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const F=Te.get(T);F.__webglFramebuffer=N,F.__useDefaultFramebuffer=N===void 0};const Su=L.createFramebuffer();this.setRenderTarget=function(T,N=0,F=0){P=T,w=N,C=F;let k=!0,U=null,Q=!1,le=!1;if(T){const ve=Te.get(T);if(ve.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(L.FRAMEBUFFER,null),k=!1;else if(ve.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(ve.__hasExternalTextures)b.rebindTextures(T,Te.get(T.texture).__webglTexture,Te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const we=T.depthTexture;if(ve.__boundDepthTexture!==we){if(we!==null&&Te.has(we)&&(T.width!==we.image.width||T.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(le=!0);const Ne=Te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[N])?U=Ne[N][F]:U=Ne[N],Q=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?U=Te.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?U=Ne[F]:U=Ne,I.copy(T.viewport),H.copy(T.scissor),O=T.scissorTest}else I.copy(ye).multiplyScalar(G).floor(),H.copy(Ee).multiplyScalar(G).floor(),O=ze;if(F!==0&&(U=Su),be.bindFramebuffer(L.FRAMEBUFFER,U)&&k&&be.drawBuffers(T,U),be.viewport(I),be.scissor(H),be.setScissorTest(O),Q){const ve=Te.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,F)}else if(le){const ve=Te.get(T.texture),Le=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.__webglTexture,F,Le)}else if(T!==null&&F!==0){const ve=Te.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,F)}E=-1},this.readRenderTargetPixels=function(T,N,F,k,U,Q,le){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){be.bindFramebuffer(L.FRAMEBUFFER,pe);try{const ve=T.texture,Le=ve.format,Ne=ve.type;if(!Ye.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&F>=0&&F<=T.height-U&&L.readPixels(N,F,k,U,ke.convert(Le),ke.convert(Ne),Q)}finally{const ve=P!==null?Te.get(P).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(T,N,F,k,U,Q,le){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){const ve=T.texture,Le=ve.format,Ne=ve.type;if(!Ye.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-k&&F>=0&&F<=T.height-U){be.bindFramebuffer(L.FRAMEBUFFER,pe);const we=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,we),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),L.readPixels(N,F,k,U,ke.convert(Le),ke.convert(Ne),0);const Qe=P!==null?Te.get(P).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,Qe);const st=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Id(L,st,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,we),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(we),L.deleteSync(st),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,F=0){T.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const k=Math.pow(2,-F),U=Math.floor(T.image.width*k),Q=Math.floor(T.image.height*k),le=N!==null?N.x:0,pe=N!==null?N.y:0;b.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,F,0,0,le,pe,U,Q),be.unbindTexture()};const Tu=L.createFramebuffer(),Eu=L.createFramebuffer();this.copyTextureToTexture=function(T,N,F=null,k=null,U=0,Q=null){T.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1],N=arguments[2],Q=arguments[3]||0,F=null),Q===null&&(U!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=U,U=0):Q=0);let le,pe,ve,Le,Ne,we,Qe,st,At;const Tt=T.isCompressedTexture?T.mipmaps[Q]:T.image;if(F!==null)le=F.max.x-F.min.x,pe=F.max.y-F.min.y,ve=F.isBox3?F.max.z-F.min.z:1,Le=F.min.x,Ne=F.min.y,we=F.isBox3?F.min.z:0;else{const an=Math.pow(2,-U);le=Math.floor(Tt.width*an),pe=Math.floor(Tt.height*an),T.isDataArrayTexture?ve=Tt.depth:T.isData3DTexture?ve=Math.floor(Tt.depth*an):ve=1,Le=0,Ne=0,we=0}k!==null?(Qe=k.x,st=k.y,At=k.z):(Qe=0,st=0,At=0);const tt=ke.convert(N.format),Ae=ke.convert(N.type);let Ut;N.isData3DTexture?(b.setTexture3D(N,0),Ut=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(b.setTexture2DArray(N,0),Ut=L.TEXTURE_2D_ARRAY):(b.setTexture2D(N,0),Ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const rt=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Wi=L.getParameter(L.UNPACK_SKIP_PIXELS),Qt=L.getParameter(L.UNPACK_SKIP_ROWS),Us=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,we);const vt=T.isDataArrayTexture||T.isData3DTexture,rn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const an=Te.get(T),Vt=Te.get(N),$t=Te.get(an.__renderTarget),_a=Te.get(Vt.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,$t.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let yi=0;yi<ve;yi++)vt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(T).__webglTexture,U,we+yi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,Q,At+yi)),L.blitFramebuffer(Le,Ne,le,pe,Qe,st,le,pe,L.DEPTH_BUFFER_BIT,L.NEAREST);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||T.isRenderTargetTexture||Te.has(T)){const an=Te.get(T),Vt=Te.get(N);be.bindFramebuffer(L.READ_FRAMEBUFFER,Tu),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,Eu);for(let $t=0;$t<ve;$t++)vt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,U,we+$t):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,U),rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,Q,At+$t):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vt.__webglTexture,Q),U!==0?L.blitFramebuffer(Le,Ne,le,pe,Qe,st,le,pe,L.COLOR_BUFFER_BIT,L.NEAREST):rn?L.copyTexSubImage3D(Ut,Q,Qe,st,At+$t,Le,Ne,le,pe):L.copyTexSubImage2D(Ut,Q,Qe,st,Le,Ne,le,pe);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else rn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ut,Q,Qe,st,At,le,pe,ve,tt,Ae,Tt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,Q,Qe,st,At,le,pe,ve,tt,Tt.data):L.texSubImage3D(Ut,Q,Qe,st,At,le,pe,ve,tt,Ae,Tt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Q,Qe,st,le,pe,tt,Ae,Tt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Q,Qe,st,Tt.width,Tt.height,tt,Tt.data):L.texSubImage2D(L.TEXTURE_2D,Q,Qe,st,le,pe,tt,Ae,Tt);L.pixelStorei(L.UNPACK_ROW_LENGTH,rt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Us),Q===0&&N.generateMipmaps&&L.generateMipmap(Ut),be.unbindTexture()},this.copyTextureToTexture3D=function(T,N,F=null,k=null,U=0){return T.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,k=arguments[1]||null,T=arguments[2],N=arguments[3],U=arguments[4]||0),Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,F,k,U)},this.initRenderTarget=function(T){Te.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){w=0,C=0,P=null,be.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const L_=`uniform float uTime;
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
`,D_=`varying float vAlpha;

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
`,N_=`uniform float uTime;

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
`,U_=`uniform float uTime;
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
`,B_=`uniform float uThickness;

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
`,F_=`uniform vec3 uColor;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying float vFogDepth;

void main() {
  // Match Three.js FogExp2 so ink outlines melt naturally into distant mist
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  vec3 finalColor = mix(uColor, uFogColor, clamp(fogFactor, 0.0, 1.0));
  gl_FragColor = vec4(finalColor, 1.0);
}
`,ou=new Set;function O_({thickness:r=.018,color:e=329483,fogColor:t=1450030,fogDensity:n=.0145}={}){const i=new fn({vertexShader:B_,fragmentShader:F_,uniforms:{uThickness:{value:r},uColor:{value:new fe(e)},uFogColor:{value:new fe(t)},uFogDensity:{value:n}},side:Yt,depthWrite:!0});return ou.add(i),i}function jc(r){if(!(!r||!r.fog))for(const e of ou)e.uniforms.uFogColor.value.copy(r.fog.color),e.uniforms.uFogDensity.value=r.fog.density}function jn(r,{thickness:e=.018,color:t=329483,skipPredicate:n=null}={}){const i=O_({thickness:e,color:t}),s=[];r.traverse(o=>{!o.isMesh||o.userData.isInkOutline||o.userData.skipInkOutline||o.material&&o.material.transparent||n&&n(o)||s.push(o)});const a=[];for(const o of s){const l=new z(o.geometry,i);l.userData.isInkOutline=!0,l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=o.frustumCulled,o.add(l),a.push(l)}return a}function k_(r,e){r.traverse(t=>{t.userData&&t.userData.isInkOutline&&(t.visible=e)})}const $c="inkblade_inventory_v1",jo=5,H_=[null,{stones:1,ink:120},{stones:2,ink:220},{stones:3,ink:340},{stones:4,ink:480},{stones:5,ink:650}],Un={twinBlades:{id:"twinBlades",name:"TWIN INK BLADES",shortName:"TWIN BLADES",starter:!0,comboSteps:4,baseAtk:15,basePosture:20,dualTrail:!0,trailColor:14231086,desc:"Fast 4-hit agile dual slashes with +20% Ghoststep posture bonus.",source:"Starter Weapon"},odachi:{id:"odachi",name:"HEAVY ODACHI",shortName:"ODACHI",starter:!0,comboSteps:3,baseAtk:28,basePosture:42,dualTrail:!1,trailColor:14394171,desc:"Wide 3-hit sweeping arcs with crushing Sha-Chi posture break.",source:"Starter Weapon"},lotusSpear:{id:"lotusSpear",name:"CRIMSON LOTUS SPEAR",shortName:"LOTUS SPEAR",starter:!1,comboSteps:3,baseAtk:23,basePosture:32,dualTrail:!1,trailColor:15086907,desc:"Long-reach piercing thrusts & wide sweeps with extended range.",source:"Chest · Autumn Bamboo Gorge"},ironStaff:{id:"ironStaff",name:"MOUNTAIN IRON STAFF",shortName:"IRON STAFF",starter:!1,comboSteps:3,baseAtk:26,basePosture:48,dualTrail:!1,trailColor:12757080,desc:"Heavy blunt bo-staff whose finisher & heavy slam unleash radial ink shockwaves.",source:"Chest · Shan Shui Summit Ledge"},shadowSickles:{id:"shadowSickles",name:"SHADOW TWIN SICKLES",shortName:"SHADOW SICKLES",starter:!1,comboSteps:4,baseAtk:17,basePosture:24,dualTrail:!0,trailColor:4946175,desc:"Ultra-fast flanking dual-sickle flurry with +25% Perfect Dodge & Switch-Strike recovery.",source:"Chest · Shadow River Arch"}},z_=Object.keys(Un),G_=[{id:"chest_shrine_grove",name:"Wayfarer Shrine Cache",x:10.5,z:26.5,reward:{stones:2,ink:180}},{id:"chest_bridge_arch",name:"Ink-Span Riverbank Chest",x:7.2,z:-2.2,reward:{stones:2,ink:220}},{id:"chest_bamboo_spear",name:"Autumn Bamboo Gorge Reliquary",x:56.5,z:20.5,reward:{weaponId:"lotusSpear",stones:1,ink:150}},{id:"chest_summit_staff",name:"Shan Shui Summit Ledge Chest",x:-57.5,z:-16.5,reward:{weaponId:"ironStaff",stones:1,ink:150}},{id:"chest_gorge_sickles",name:"Shadow River Arch Coffer",x:-48.5,z:34,reward:{weaponId:"shadowSickles",stones:1,ink:150}},{id:"chest_ruins_back",name:"Misty Paifang Sanctuary Chest",x:8,z:-62.5,reward:{stones:3,ink:320}},{id:"chest_east_bridge",name:"Autumn Crossing Overlook Chest",x:41.5,z:-26.5,reward:{stones:3,ink:280}}];class V_{constructor(){this.state=this._load()}_defaultState(){return{unlockedWeapons:["twinBlades","odachi"],primarySlot:"twinBlades",secondarySlot:"odachi",activeSlotIndex:0,upgradeLevels:{twinBlades:0,odachi:0,lotusSpear:0,ironStaff:0,shadowSickles:0},forgingStones:1,spiritInk:100,openedChests:[]}}_load(){const e=this._defaultState();try{const t=localStorage.getItem($c);if(!t)return e;const n=JSON.parse(t);return{unlockedWeapons:Array.isArray(n.unlockedWeapons)?n.unlockedWeapons:e.unlockedWeapons,primarySlot:Un[n.primarySlot]?n.primarySlot:e.primarySlot,secondarySlot:Un[n.secondarySlot]?n.secondarySlot:e.secondarySlot,activeSlotIndex:n.activeSlotIndex===1?1:0,upgradeLevels:{...e.upgradeLevels,...n.upgradeLevels||{}},forgingStones:typeof n.forgingStones=="number"?n.forgingStones:e.forgingStones,spiritInk:typeof n.spiritInk=="number"?n.spiritInk:e.spiritInk,openedChests:Array.isArray(n.openedChests)?n.openedChests:[]}}catch{return e}}save(){try{localStorage.setItem($c,JSON.stringify(this.state))}catch{}}getActiveWeaponId(){return this.state.activeSlotIndex===0?this.state.primarySlot:this.state.secondarySlot}toggleActiveSlot(){return this.state.activeSlotIndex=this.state.activeSlotIndex===0?1:0,this.save(),this.getActiveWeaponId()}isUnlocked(e){return this.state.unlockedWeapons.includes(e)}getUpgradeLevel(e){return this.state.upgradeLevels[e]||0}getDamageMultiplier(e){return 1+this.getUpgradeLevel(e)*.12}getPostureMultiplier(e){return 1+this.getUpgradeLevel(e)*.1}getNextUpgradeCost(e){const t=this.getUpgradeLevel(e);return t>=jo?null:H_[t+1]}canUpgrade(e){if(!this.isUnlocked(e))return!1;const t=this.getNextUpgradeCost(e);return t?this.state.forgingStones>=t.stones&&this.state.spiritInk>=t.ink:!1}upgradeWeapon(e){if(!this.canUpgrade(e))return!1;const t=this.getNextUpgradeCost(e);return this.state.forgingStones-=t.stones,this.state.spiritInk-=t.ink,this.state.upgradeLevels[e]=this.getUpgradeLevel(e)+1,this.save(),!0}equipSlot(e,t){return this.isUnlocked(t)?(e===0?(this.state.secondarySlot===t&&(this.state.secondarySlot=this.state.primarySlot),this.state.primarySlot=t):(this.state.primarySlot===t&&(this.state.primarySlot=this.state.secondarySlot),this.state.secondarySlot=t),this.save(),!0):!1}isChestOpened(e){return this.state.openedChests.includes(e)}openChest(e){if(this.isChestOpened(e.id))return null;this.state.openedChests.push(e.id);const t=e.reward||{};let n=null;return t.weaponId&&!this.isUnlocked(t.weaponId)&&(this.state.unlockedWeapons.push(t.weaponId),n=Un[t.weaponId].name),t.stones&&(this.state.forgingStones+=t.stones),t.ink&&(this.state.spiritInk+=t.ink),this.save(),{weaponName:n,stones:t.stones||0,ink:t.ink||0}}awardBossKill(e){const t=e==="zenko"||e==="kurogane"?3:2,n=350;return this.state.forgingStones+=t,this.state.spiritInk+=n,this.save(),{stones:t,ink:n}}}const Kr=260,Ur=108,jr=7.2,Cs={x:4.8,z:19.5};function zi(r){return-12+Math.sin(r*.045)*9}const We={shrine:{x:0,z:22},bossArena:{x:0,z:-48,radius:14.5},mountainSummit:{x:-52,z:-12},bambooGrove:{x:50,z:14},shadowGorge:{x:-42,z:28,radius:14}},Ps=[{name:"Ink-Span Bridge",x:0,zCenter:zi(0),halfWidth:3.1,halfLength:9.8,archHeight:2.15},{name:"Autumn Crossing Bridge",x:46,zCenter:zi(46),halfWidth:2.8,halfLength:9.8,archHeight:1.95}];function Cn(r,e,t){const n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)}function W_(r,e){for(let t=0;t<Ps.length;t++){const n=Ps[t];if(Math.abs(r-n.x)<=n.halfWidth&&Math.abs(e-n.zCenter)<=n.halfLength){const i=(e-(n.zCenter-n.halfLength))/(n.halfLength*2);return Math.sin(Math.max(0,Math.min(1,i))*Math.PI)*n.archHeight+.08}}return null}function ln(r,e){const t=Math.hypot(r-We.shrine.x,e-We.shrine.z),n=Math.hypot(r-We.bossArena.x,e-We.bossArena.z),i=Math.hypot(r-We.bambooGrove.x,e-We.bambooGrove.z),s=Math.hypot(r-We.shadowGorge.x,e-We.shadowGorge.z),a=Cn(9.5,19,t)*Cn(14.5,24,n)*Cn(13.5,22,i)*Cn(13,21,s);let o=(Math.sin(r*.055)*Math.cos(e*.055)*1.15+Math.sin((r+e)*.032)*.85)*a;const l=Math.hypot(r- -52,e- -12),c=(1-Cn(10,32,l))*6.8,h=Math.hypot(r- -34,e-6),u=(1-Cn(6,22,h))*2.8;o+=Math.max(c,u);const d=Math.max(Math.abs(r),Math.abs(e));d>92&&(o+=Cn(92,128,d)*14);const f=zi(r),m=Math.abs(e-f);if(m<jr+4.5){const _=1-Cn(jr-1.5,jr+4.5,m);o=te.lerp(o,-2.25,_)}return o}function An(r,e){const t=W_(r,e);return t!==null?t:ln(r,e)}function $o(r,e=.55){r.x=te.clamp(r.x,-Ur+e,Ur-e),r.z=te.clamp(r.z,-Ur+e,Ur-e);for(let s=0;s<Ps.length;s++){const a=Ps[s];if(Math.abs(X_(r.z,a.zCenter,a.halfLength-.25))===0&&Math.abs(r.x-a.x)<=a.halfWidth+1.4){const o=a.halfWidth-e-.12;r.x=te.clamp(r.x,a.x-o,a.x+o),r.y=An(r.x,r.z);return}}const t=zi(r.x),n=r.z-t,i=jr-.35+e;Math.abs(n)<i&&(r.z=t+(n>=0?i:-i)),r.y=An(r.x,r.z)}function X_(r,e,t){return Math.abs(r-e)<=t?0:1}function q_(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d"),n=1024/2,i=1024/2,s=t.createRadialGradient(n,i,40,n,i,1024*.5);s.addColorStop(0,"#ebe6dc"),s.addColorStop(.7,"#dfd9cc"),s.addColorStop(1,"#cfc8b9"),t.fillStyle=s,t.fillRect(0,0,1024,1024);for(let o=0;o<3;o++)t.strokeStyle=o===0?"rgba(14, 16, 22, 0.86)":"rgba(18, 20, 26, 0.32)",t.lineWidth=o===0?12:4+o*3,t.beginPath(),t.arc(n+(o-1)*2,i+(o-1)*1.5,462-o*4,.08,Math.PI*1.94),t.stroke();t.strokeStyle="rgba(206, 42, 48, 0.52)",t.lineWidth=2.6,t.beginPath(),t.arc(n,i,444,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(16, 18, 24, 0.52)",t.lineWidth=4,t.beginPath(),t.arc(n,i,128,0,Math.PI*2),t.stroke();const a=new gl(e);return a.colorSpace=wt,a.anisotropy=8,a}function Y_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");for(let i=0;i<6;i++){const s=256*(.3+i*29%40/100),a=256*(.3+i*47%40/100),o=256*(.28+i%3*.08),l=t.createRadialGradient(s,a,4,s,a,o);l.addColorStop(0,"rgba(248, 245, 238, 0.34)"),l.addColorStop(.6,"rgba(235, 230, 220, 0.14)"),l.addColorStop(1,"rgba(235, 230, 220, 0)"),t.fillStyle=l,t.beginPath(),t.arc(s,a,o,0,Math.PI*2),t.fill()}const n=new gl(e);return n.colorSpace=wt,n}class K_{constructor(e){this.scene=e,this.group=new Se,this.lanternCores=[],this.bambooStalks=[],this.mistPlanes=[],this.chests=[],this.leafMesh=null,this.leafData=[],this.totalLeafCount=110,this._leafDummy=new et,this.rainMaterial=null,this.rainGeometry=null,this.rainPoints=null,this.totalRainCount=2200,this.waterMaterial=null,this.targetPhase2=0,this.phase2Blend=0,this._fogColorP1=new fe(15131094),this._fogColorP2=new fe(14267820),this._sunColorP1=new fe(13908018),this._sunColorP2=new fe(10884636),this._keyColorP1=new fe(16775920),this._keyColorP2=new fe(16765636),this._hemiSkyP1=new fe(16776437),this._hemiSkyP2=new fe(15910330),this._setupAtmosphere(),this._buildTerrainMesh(),this._buildRiverWater(),this._buildArchedBridges(),this._buildWayfarerShrine(),this._buildBlacksmithNPC(),this._buildTreasureChests(),this._buildBossCourtyard(),this._buildMountainSummit(),this._buildBambooGroves(),this._buildShadowGorge(),this._buildPerimeterPeaks(),this._buildGroundMist(),this._buildMapleLeaves(),this._buildRain(),jc(this.scene),this.scene.add(this.group)}setPhase(e){this.targetPhase2=e>=2?1:0}setQuality(e){const t=e==="performance";this.rainGeometry&&this.rainGeometry.setDrawRange(0,t?900:this.totalRainCount),this.leafMesh&&(this.leafMesh.count=t?44:this.totalLeafCount),this.keyLight.castShadow=!t}reset(){this.targetPhase2=0,this.phase2Blend=0,this._applyPhaseAtmosphere(0)}_setupAtmosphere(){this.scene.background=this._fogColorP1.clone(),this.scene.fog=new ul(15131094,.0082),this.hemiLight=new Cf(16776437,13090736,1.4),this.group.add(this.hemiLight),this.keyLight=new tu(16775920,1.45),this.keyLight.position.set(-22,42,-26),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.near=2,this.keyLight.shadow.camera.far=140;const e=32;this.keyLight.shadow.camera.left=-e,this.keyLight.shadow.camera.right=e,this.keyLight.shadow.camera.top=e,this.keyLight.shadow.camera.bottom=-e,this.keyLight.shadow.bias=-4e-4,this.keyLight.shadow.normalBias=.03,this.group.add(this.keyLight),this.group.add(this.keyLight.target);const t=new sa(14,40);this.sunMat=new xt({color:13908018,transparent:!0,opacity:.72,fog:!1});const n=new z(t,this.sunMat);n.position.set(-24,38,-145),n.lookAt(0,4,0),this.group.add(n)}_buildTerrainMesh(){const t=new In(Kr,Kr,128,128);t.rotateX(-Math.PI/2);const n=t.attributes.position,i=new Float32Array(n.count*3),s=new fe(14933456),a=new fe(12761769),o=new fe(10328204),l=new fe(12104614),c=new fe;for(let d=0;d<n.count;d++){const f=n.getX(d),m=n.getZ(d),_=ln(f,m);n.setY(d,_),c.copy(s);const g=Math.abs(f)<2.8&&m>-48&&m<26,p=Math.abs(m-18)<2.6&&f>-34&&f<52;(g||p)&&c.lerp(a,.72),_<-.25?c.lerp(o,Cn(-.25,-1.8,_)):_>2.2&&c.lerp(l,Cn(2.2,7.5,_)*.75),i[d*3]=c.r,i[d*3+1]=c.g,i[d*3+2]=c.b}t.setAttribute("color",new Et(i,3)),t.computeVertexNormals();const h=new ft({vertexColors:!0,roughness:.92,metalness:.03}),u=new z(t,h);u.receiveShadow=!0,this.group.add(u)}_buildRiverWater(){const e=new In(Kr,36,96,16);e.rotateX(-Math.PI/2);const t=e.attributes.position;for(let i=0;i<t.count;i++){const s=t.getX(i),a=t.getZ(i);t.setZ(i,a+zi(s))}e.computeVertexNormals(),this.waterMaterial=new fn({vertexShader:N_,fragmentShader:U_,uniforms:{uTime:{value:0},uFogColor:{value:this._fogColorP1.clone()},uFogDensity:{value:.0082}},transparent:!0,depthWrite:!1});const n=new z(e,this.waterMaterial);n.position.y=-.52,this.group.add(n)}_buildArchedBridges(){const e=new ft({color:2760989,roughness:.88,metalness:.05}),t=new ft({color:12067882,roughness:.65,metalness:.1});Ps.forEach(n=>{const i=new Se,s=18,a=n.halfLength*2,o=a/s;for(let l=0;l<s;l++){const c=(l+.5)/s,h=n.zCenter-n.halfLength+c*a,u=Math.sin(c*Math.PI)*n.archHeight,d=Math.min(1,(l+1)/s),f=Math.max(0,l/s),m=(Math.sin(d*Math.PI)-Math.sin(f*Math.PI))*n.archHeight/o,_=new z(new Be(n.halfWidth*2,.22,o+.08),e);_.position.set(n.x,u-.04,h),_.rotation.x=-Math.atan(m),_.castShadow=!0,_.receiveShadow=!0,i.add(_),(l%3===0||l===s-1)&&[-1,1].forEach(g=>{const p=new z(new Be(.16,1.15,.16),t);p.position.set(n.x+g*(n.halfWidth-.12),u+.55,h),p.castShadow=!0,i.add(p);const v=new z(new hn(.12,8,8),e);v.position.set(n.x+g*(n.halfWidth-.12),u+1.16,h),i.add(v)})}[-1,1].forEach(l=>{for(let c=0;c<s;c++){const h=c/s,u=(c+1)/s,d=n.zCenter-n.halfLength+h*a,f=n.zCenter-n.halfLength+u*a,m=Math.sin(h*Math.PI)*n.archHeight+.92,_=Math.sin(u*Math.PI)*n.archHeight+.92,g=new z(new Be(.12,.1,Math.hypot(f-d,_-m)+.04),t);g.position.set(n.x+l*(n.halfWidth-.12),(m+_)*.5,(d+f)*.5),g.rotation.x=-Math.atan2(_-m,f-d),i.add(g)}}),jn(i,{thickness:.022}),this.group.add(i)})}_addCrimsonLantern(e,t){const n=ln(e,t),i=new ft({color:1316638,roughness:.88,metalness:.06}),s=new Se;s.position.set(e,n,t);const a=new z(new ut(.32,.42,.3,6),i);a.position.y=.15,a.castShadow=!0,s.add(a);const o=new z(new ut(.11,.15,1.5,6),i);o.position.y=1.05,o.castShadow=!0,s.add(o);const l=new xt({color:15088178}),c=new z(new ut(.24,.22,.52,8),l);c.position.y=2.08,c.userData.skipInkOutline=!0,s.add(c),this.lanternCores.push({material:l,phase:(e+t)*.27});const h=new z(new Nt(.62,.36,6),i);h.position.y=2.52,h.castShadow=!0,s.add(h),jn(s,{thickness:.02}),this.group.add(s)}_addMapleTree(e,t,n=1){const i=ln(e,t),s=new Se;s.position.set(e,i,t),s.scale.setScalar(n);const a=new ft({color:1578780,roughness:.92}),o=new ft({color:13183538,roughness:.85}),l=new z(new ut(.16,.28,3.2,7),a);l.position.y=1.6,l.rotation.z=.08,l.castShadow=!0,s.add(l),[[.15,3.6,0,1.55],[-.85,3.1,.4,1.15],[.95,3.2,-.35,1.2]].forEach(([h,u,d,f])=>{const m=new z(new xl(f,1),o);m.position.set(h,u,d),m.scale.set(1.25,.68,1.15),m.castShadow=!0,s.add(m)}),jn(s,{thickness:.025}),this.group.add(s)}_buildWayfarerShrine(){const{x:e,z:t}=We.shrine,n=new ft({color:1448224,roughness:.88}),i=new ft({color:12724270,roughness:.72}),s=new Se;s.position.set(e-6.5,0,t+3.5),s.rotation.y=.45;const a=new z(new Be(3.4,.45,2.6),n);a.position.y=.22,s.add(a),[[-1.3,-.9],[1.3,-.9],[-1.3,.9],[1.3,.9]].forEach(([l,c])=>{const h=new z(new ut(.12,.14,2.6,8),i);h.position.set(l,1.7,c),h.castShadow=!0,s.add(h)});const o=new z(new Nt(2.8,1.35,4),n);o.rotation.y=Math.PI/4,o.position.y=3.55,o.castShadow=!0,s.add(o),jn(s,{thickness:.022}),this.group.add(s),this._addCrimsonLantern(e-4.2,t-6),this._addCrimsonLantern(e+4.2,t-6),this._addCrimsonLantern(e+6.5,t+4),this._addMapleTree(e+8.5,t+6.5,1.15),this._addMapleTree(e-9.5,t-1.5,.95)}_buildBlacksmithNPC(){const e=Cs.x,t=Cs.z,n=ln(e,t),i=new ft({color:790036,roughness:.9}),s=new ft({color:14394171,roughness:.45,metalness:.4,emissive:4862472,emissiveIntensity:.3}),a=new Se;a.position.set(e,n,t),a.rotation.y=-.65;const o=new z(new ut(.11,.085,.62,8),i);o.position.y=1.18,o.castShadow=!0;const l=new z(new Be(.26,.56,.14),s);l.position.set(0,.98,.06);const c=new z(new hn(.16,12,10),i);c.position.y=1.66;const h=new z(new Nt(.46,.18,14),i);h.position.y=1.82;const u=new z(new ut(.055,.045,.85,8),i);u.position.set(-.11,.42,0);const d=new z(new ut(.055,.045,.85,8),i);d.position.set(.11,.42,0);const f=new z(new Be(.76,.52,.42),i);f.position.set(.72,.26,.45),f.castShadow=!0;const m=new z(new hn(.16,10,8),new xt({color:16743214}));m.position.set(-.68,.58,.35),m.userData.skipInkOutline=!0;const _=new z(new ut(.28,.2,.52,8),i);_.position.set(-.68,.26,.35),a.add(o,l,c,h,u,d,f,_,m),jn(a,{thickness:.016}),this.group.add(a)}_buildTreasureChests(){const e=new ft({color:1316639,roughness:.82}),t=new ft({color:14394171,roughness:.35,metalness:.65,emissive:5059592,emissiveIntensity:.35});for(const n of G_){const i=ln(n.x,n.z),s=new Se;s.position.set(n.x,i,n.z),s.rotation.y=Math.atan2(-n.x,-n.z);const a=new z(new Be(1.12,.56,.72),e);a.position.y=.28,a.castShadow=!0,a.receiveShadow=!0,s.add(a),[-.36,.36].forEach(f=>{const m=new z(new Be(.08,.58,.75),t);m.position.set(f,.28,0),s.add(m)});const o=new z(new Be(.16,.16,.06),t);o.position.set(0,.52,.37),s.add(o);const l=new Se;l.position.set(0,.56,-.36);const c=new z(new Be(1.14,.2,.74),e);c.position.set(0,.1,.36),c.castShadow=!0;const h=new z(new Be(1.16,.05,.76),t);h.position.set(0,.02,.36),l.add(c,h),s.add(l);const u=new xt({color:15118910,transparent:!0,opacity:.38,depthWrite:!1}),d=new z(new ut(.05,.28,4.6,8,1,!0),u);d.position.y=2.5,d.userData.skipInkOutline=!0,s.add(d),jn(s,{thickness:.018}),this.group.add(s),this.chests.push({def:n,root:s,lidPivot:l,beacon:d,beaconMat:u,opened:!1,lidAngle:0})}}syncChestsFromInventory(e){for(const t of this.chests){const n=e.isChestOpened(t.def.id);t.opened=n,t.lidAngle=n?-1.45:0,t.lidPivot.rotation.x=t.lidAngle,t.beacon.visible=!n}}markChestOpened(e){const t=this.chests.find(n=>n.def.id===e);t&&(t.opened=!0,t.beacon.visible=!1)}getNearestClosedChest(e,t=3.2){let n=null,i=t;for(const s of this.chests){if(s.opened)continue;const a=Math.hypot(e.x-s.def.x,e.z-s.def.z);a<i&&(i=a,n=s)}return n}_buildBossCourtyard(){const{x:e,z:t,radius:n}=We.bossArena,i=q_(),s=new z(new sa(n+.6,72),new ft({map:i,roughness:.88,metalness:.04}));s.rotation.x=-Math.PI/2,s.position.set(e,.03,t),s.receiveShadow=!0,this.group.add(s);for(let _=0;_<8;_++){const g=_/8*Math.PI*2+Math.PI/8;this._addCrimsonLantern(e+Math.cos(g)*(n+1.3),t+Math.sin(g)*(n+1.3))}const a=new ft({color:1316638,roughness:.92}),o=new Se;o.position.set(e,0,t-19);const l=new ut(.44,.56,10.6,10),c=new z(l,a);c.position.set(-5.2,5.3,0);const h=new z(l,a);h.position.set(5.2,5.3,0),o.add(c,h);const u=new z(new Be(13.8,.68,.8),a);u.position.set(0,8.2,0);const d=new z(new Be(16.8,.88,1.1),a);d.position.set(0,10.2,0),o.add(u,d);const f=new z(new Be(2.9,.42,1.25),a);f.position.set(-8.7,10.65,0),f.rotation.z=-.24;const m=new z(new Be(2.9,.42,1.25),a);m.position.set(8.7,10.65,0),m.rotation.z=.24,o.add(f,m),this.group.add(o)}_buildMountainSummit(){const{x:e,z:t}=We.mountainSummit,n=ln(e,t),i=new ft({color:12854828,roughness:.72}),s=new ft({color:1316638,roughness:.9}),a=new Se;a.position.set(e,n,t),a.rotation.y=Math.PI*.35;const o=new z(new ut(.24,.28,6.2,8),i);o.position.set(-2.4,3.1,0);const l=new z(new ut(.24,.28,6.2,8),i);l.position.set(2.4,3.1,0);const c=new z(new Be(6.6,.38,.42),i);c.position.set(0,5.1,0);const h=new z(new Be(7.8,.48,.55),s);h.position.set(0,6.1,0),a.add(o,l,c,h),jn(a,{thickness:.025}),this.group.add(a),this._addCrimsonLantern(e+4.5,t+3.5),this._addMapleTree(e-5.5,t-4.2,1.25),this._addLandmarkRing(e,n+.06,t,11.5,2500914)}_addLandmarkRing(e,t,n,i,s=1579810){const a=new z(new bs(i-.22,i,56),new xt({color:s,transparent:!0,opacity:.58,side:Bt,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e,t,n),this.group.add(a)}_buildShadowGorge(){const{x:e,z:t,radius:n}=We.shadowGorge,i=ln(e,t),s=new ft({color:1448226,roughness:.9});this._addLandmarkRing(e,i+.05,t,n-.5,2372694);for(let a=0;a<6;a++){const o=a/6*Math.PI*2+.3,l=e+Math.cos(o)*(n+1.2),c=t+Math.sin(o)*(n+1.2),h=ln(l,c),u=4.5+a%3*1.8,d=new z(new Be(.95,u,.95),s);d.position.set(l,h+u*.5,c),d.rotation.y=o,d.castShadow=!0,this.group.add(d),jn(d,{thickness:.028})}this._addCrimsonLantern(e+9.5,t-6),this._addCrimsonLantern(e-9.5,t+6)}_buildBambooGroves(){const e=new ft({color:1711654,roughness:.88}),t=new xt({color:1580068,side:Bt});[[34,14],[48,22],[58,8],[52,-28],[32,-32],[-22,24],[-26,-34],[20,-48]].forEach(([i,s],a)=>{for(let o=0;o<5;o++){const l=o/5*Math.PI*2+a*.7,c=1.6+o%3*1.9,h=i+Math.cos(l)*c,u=s+Math.sin(l)*c,d=ln(h,u);if(d<-.2)continue;const f=6.5+(a*3+o*2)%5*1.4,m=new Se;m.position.set(h,d,u);const _=new z(new ut(.07,.11,f,6),e);_.position.y=f*.5,_.castShadow=!0,m.add(_);for(let g=2;g<=4;g++){const p=g/4.5*f;for(let v=0;v<2;v++){const S=new z(new In(.16,.7),t),x=g*2.1+v*Math.PI+o;S.position.set(Math.cos(x)*.25,p+.12,Math.sin(x)*.25),S.rotation.set(.65,x,.45),m.add(S)}}this.group.add(m),this.bambooStalks.push({pivot:m,phase:a*1.1+o*.7,baseLeanX:(Math.random()-.5)*.06,baseLeanZ:(Math.random()-.5)*.06})}}),this._addLandmarkRing(We.bambooGrove.x,ln(We.bambooGrove.x,We.bambooGrove.z)+.05,We.bambooGrove.z,13.2,10887208),this._addMapleTree(42,6,1.1),this._addMapleTree(55,18,1.25),this._addMapleTree(40,-28,1.05)}_buildPerimeterPeaks(){const e=new ft({color:3883084,roughness:.96}),t=new ft({color:7501698,roughness:.98});for(let n=0;n<28;n++){const i=n/28*Math.PI*2+.08,s=n%2===1,a=s?132+n%3*12:114+n%3*8,o=s?44+n%5*12:28+n%4*9,l=s?24+n%3*6:16+n%3*5,c=new z(new Nt(l,o,5),s?t:e);c.position.set(Math.cos(i)*a,o*.42,Math.sin(i)*a),c.rotation.y=n*.85,this.group.add(c)}}_buildGroundMist(){const e=Y_(),t=new In(24,24);[[0,-48],[-14,-40],[14,-42],[0,-12],[28,-14],[-28,-10],[44,10],[0,16]].forEach(([i,s],a)=>{const o=new xt({map:e,transparent:!0,opacity:.42,depthWrite:!1}),l=new z(t,o);l.rotation.x=-Math.PI/2;const c=Math.max(.1,ln(i,s))+.35;l.position.set(i,c,s),this.group.add(l),this.mistPlanes.push({mesh:l,mat:o,baseX:i,baseZ:s,speed:.16+a%4*.04,phase:a*1.37})})}_buildMapleLeaves(){const e=this.totalLeafCount,t=new In(.18,.26),n=new xt({color:16777215,side:Bt,transparent:!0,opacity:.92});this.leafMesh=new Xh(t,n,e),this.leafMesh.frustumCulled=!1;const i=[new fe(14033964),new fe(15091250),new fe(12065316),new fe(1579552)];for(let s=0;s<e;s++)this.leafData.push({ox:(Math.random()-.5)*44,y:.6+Math.random()*12,oz:(Math.random()-.5)*44,vx:1.5+Math.random()*1.3,vy:-(.7+Math.random()*.75),vz:.55+Math.random()*.85,rx:Math.random()*Math.PI*2,ry:Math.random()*Math.PI*2,rz:Math.random()*Math.PI*2,spin:1.8+Math.random()*2.4,swayPhase:Math.random()*Math.PI*2,scale:.75+Math.random()*.65}),this.leafMesh.setColorAt(s,i[s%i.length]);this.leafMesh.instanceColor.needsUpdate=!0,this.group.add(this.leafMesh)}_buildRain(){const e=this.totalRainCount,t=24,n=30,i=new Float32Array(e*3),s=new Float32Array(e),a=new Float32Array(e);for(let o=0;o<e;o++){const l=Math.sqrt(Math.random())*n,c=Math.random()*Math.PI*2;i[o*3]=Math.cos(c)*l,i[o*3+1]=Math.random()*t,i[o*3+2]=Math.sin(c)*l,s[o]=Math.random(),a[o]=.8+Math.random()*.45}this.rainGeometry=new Lt,this.rainGeometry.setAttribute("position",new Et(i,3)),this.rainGeometry.setAttribute("aPhase",new Et(s,1)),this.rainGeometry.setAttribute("aSpeedScale",new Et(a,1)),this.rainMaterial=new fn({vertexShader:L_,fragmentShader:D_,uniforms:{uTime:{value:0},uHeight:{value:t},uRadius:{value:n},uSpeed:{value:21}},transparent:!0,depthWrite:!1,blending:Fi}),this.rainPoints=new Kh(this.rainGeometry,this.rainMaterial),this.rainPoints.frustumCulled=!1,this.group.add(this.rainPoints)}_applyPhaseAtmosphere(e){this.scene.background.lerpColors(this._fogColorP1,this._fogColorP2,e),this.scene.fog.color.lerpColors(this._fogColorP1,this._fogColorP2,e),this.scene.fog.density=te.lerp(.0082,.0115,e),this.sunMat.color.lerpColors(this._sunColorP1,this._sunColorP2,e),this.sunMat.opacity=te.lerp(.72,.86,e),this.keyLight.color.lerpColors(this._keyColorP1,this._keyColorP2,e),this.hemiLight.color.lerpColors(this._hemiSkyP1,this._hemiSkyP2,e),this.waterMaterial&&(this.waterMaterial.uniforms.uFogColor.value.copy(this.scene.fog.color),this.waterMaterial.uniforms.uFogDensity.value=this.scene.fog.density),jc(this.scene),this.rainMaterial&&(this.rainMaterial.uniforms.uSpeed.value=te.lerp(21,28,e))}update(e,t=1/60,n=null){Math.abs(this.phase2Blend-this.targetPhase2)>.001&&(this.phase2Blend=te.lerp(this.phase2Blend,this.targetPhase2,1-Math.exp(-2.2*t)),this._applyPhaseAtmosphere(this.phase2Blend)),this.rainMaterial&&(this.rainMaterial.uniforms.uTime.value=e),this.waterMaterial&&(this.waterMaterial.uniforms.uTime.value=e);const i=n?n.x:0,s=n?n.z:0;this.rainPoints&&this.rainPoints.position.set(i,0,s),this.keyLight.position.set(i-22,42,s-26),this.keyLight.target.position.set(i,0,s);for(let o=0;o<this.lanternCores.length;o++){const l=this.lanternCores[o],c=.9+Math.sin(e*6.4+l.phase)*.1;l.material.color.setRGB(Math.min(1,.92*c),Math.min(1,.22*c),Math.min(1,.19*c))}for(let o=0;o<this.chests.length;o++){const l=this.chests[o];l.opened&&l.lidAngle>-1.44&&(l.lidAngle=te.lerp(l.lidAngle,-1.45,1-Math.exp(-8*t)),l.lidPivot.rotation.x=l.lidAngle),!l.opened&&l.beacon.visible&&(l.beaconMat.opacity=.26+.14*Math.sin(e*3.4+o),l.beacon.rotation.y+=t*.8)}const a=1+this.phase2Blend*.75;for(let o=0;o<this.bambooStalks.length;o++){const l=this.bambooStalks[o];l.pivot.rotation.z=l.baseLeanZ+Math.sin(e*1.8*a+l.phase)*.055*a,l.pivot.rotation.x=l.baseLeanX+Math.cos(e*1.4*a+l.phase)*.035*a}for(let o=0;o<this.mistPlanes.length;o++){const l=this.mistPlanes[o];l.mesh.position.x=l.baseX+Math.sin(e*l.speed+l.phase)*3.4,l.mesh.position.z=l.baseZ+Math.cos(e*l.speed*.8+l.phase)*2.6,l.mesh.rotation.z+=t*.025*(o%2===0?1:-1)}if(this.leafMesh){const o=this.leafMesh.count,l=1+this.phase2Blend*.55;for(let c=0;c<o;c++){const h=this.leafData[c];h.ox+=(h.vx*l+Math.sin(e*2.2+h.swayPhase)*.45)*t,h.y+=h.vy*t,h.oz+=(h.vz*l+Math.cos(e*1.9+h.swayPhase)*.35)*t,h.rx+=h.spin*t,h.ry+=h.spin*.75*t,h.rz+=h.spin*.5*t,(h.y<.1||h.ox>22||h.oz>22)&&(h.ox=-22+Math.random()*34,h.y=7+Math.random()*7,h.oz=-22+Math.random()*34),this._leafDummy.position.set(i+h.ox,h.y,s+h.oz),this._leafDummy.rotation.set(h.rx,h.ry,h.rz),this._leafDummy.scale.setScalar(h.scale),this._leafDummy.updateMatrix(),this.leafMesh.setMatrixAt(c,this._leafDummy.matrix)}this.leafMesh.instanceMatrix.needsUpdate=!0}}}function Zc(r,e){if(e===id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Vo||e===Ih){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Vo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class j_ extends Ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ex(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new Q_(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new Z_(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new px(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=$s.extractUrlBase(e);a=$s.resolveURL(c,this.path)}else a=$s.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Qh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===lu){try{a[Ve.KHR_BINARY_GLTF]=new mx(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Rx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ve.KHR_MATERIALS_UNLIT:a[u]=new J_;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[u]=new gx(s,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[u]=new _x;break;case Ve.KHR_MESH_QUANTIZATION:a[u]=new xx;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function $_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Z_{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],jt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new tu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new eu(h),c.distance=u;break;case"spot":c=new If(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$n(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class J_{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){const i=[];e.color=new fe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],jt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,wt))}return Promise.all(i)}}class Q_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class ex{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(o,o)}return Promise.all(s)}}class tx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class nx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class ix{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],jt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class sx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class rx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(o[0],o[1],o[2],jt),Promise.all(s)}}class ax{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class ox{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(o[0],o[1],o[2],jt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(s)}}class lx{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class cx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class hx{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class ux{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class dx{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class fx{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class px{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==cn.TRIANGLES&&c.mode!==cn.TRIANGLE_STRIP&&c.mode!==cn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const _=new Oe,g=new R,p=new bn,v=new R(1,1,1),S=new Xh(m.geometry,m.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),S.setMatrixAt(x,_.compose(g,p,v));for(const x in l)if(x==="_COLOR_0"){const A=l[x];S.instanceColor=new Xo(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);et.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const lu="glTF",Ws=12,Jc={JSON:1313821514,BIN:5130562};class mx{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ws),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ws,s=new DataView(e,Ws);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Jc.JSON){const c=new Uint8Array(e,Ws+a,o);this.content=n.decode(c)}else if(l===Jc.BIN){const c=Ws+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class gx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Zo[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Zo[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=ps[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},o,c,jt,d)})})}}class _x{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class xx{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}}class cu extends ir{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,v=1-g,S=p-d+u;for(let x=0;x!==o;x++){const A=a[_+x+o],w=a[_+x+l]*h,C=a[m+x+o],P=a[m+x]*h;s[x]=v*A+S*w+g*C+p*P}return s}}const vx=new bn;class yx extends cu{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return vx.fromArray(s).normalize().toArray(s),s}}const cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qc={9728:Kt,9729:nn,9984:yh,9985:zr,9986:qs,9987:Zn},eh={33071:pi,33648:Jr,10497:ys},Za={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mx={CUBICSPLINE:void 0,LINEAR:Qs,STEP:Js},Ja={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),r.DefaultMaterial}function Ai(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tx(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Ex(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bx(r){let e;const t=r.extensions&&r.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qa(t.attributes):e=r.indices+":"+Qa(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Qa(r.targets[n]);return e}function Qa(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Jo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ax=new Oe;class Rx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Rf(this.options.manager):this.textureLoader=new Nf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ai(s,o,i),$n(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load($s.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Za[i.type],o=ps[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Et(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Za[i.type],c=ps[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=t.cache.get(v);S||(_=new c(o,p*f,i.count*f/h),S=new af(_,f/h),t.cache.add(v,S)),g=new dl(S,l,d%f/h,m)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),g=new Et(_,l,m);if(i.sparse!==void 0){const p=Za.SCALAR,v=ps[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new v(a[1],S,i.sparse.count*p),w=new c(a[2],x,i.sparse.count*l);o!==null&&(g=new Et(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,P=A.length;C<P;C++){const E=A[C];if(g.setX(E,w[C*l]),l>=2&&g.setY(E,w[C*l+1]),l>=3&&g.setZ(E,w[C*l+2]),l>=4&&g.setW(E,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Qc[d.magFilter]||nn,h.minFilter=Qc[d.minFilter]||Zn,h.wrapS=eh[d.wrapS]||ys,h.wrapT=eh[d.wrapT]||ys,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==nn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Ct(_);g.needsUpdate=!0,d(g)}),t.load($s.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),$n(u,a),u.userData.mimeType=a.mimeType||wx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ve.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Yh,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new qh,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ft}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[Ve.KHR_MATERIALS_UNLIT]){const u=i[Ve.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new fe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],jt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,wt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Bt);const h=s.alphaMode||Ja.OPAQUE;if(h===Ja.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ja.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==xt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new De(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==xt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==xt){const u=s.emissiveFactor;o.emissive=new fe().setRGB(u[0],u[1],u[2],jt)}return s.emissiveTexture!==void 0&&a!==xt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,wt)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),$n(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ai(i,u,s),u})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return th(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=bx(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=th(new Lt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Sx(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=a[f];let p;const v=c[f];if(g.mode===cn.TRIANGLES||g.mode===cn.TRIANGLE_STRIP||g.mode===cn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new lf(_,v):new z(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===cn.TRIANGLE_STRIP?p.geometry=Zc(p.geometry,Ih):g.mode===cn.TRIANGLE_FAN&&(p.geometry=Zc(p.geometry,Vo));else if(g.mode===cn.LINES)p=new ff(_,v);else if(g.mode===cn.LINE_STRIP)p=new ml(_,v);else if(g.mode===cn.LINE_LOOP)p=new pf(_,v);else if(g.mode===cn.POINTS)p=new Kh(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ex(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),$n(p,s),g.extensions&&Ai(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ai(i,u[0],s),u[0];const d=new Se;s.extensions&&Ai(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(te.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Oe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let v=0,S=d.length;v<S;v++){const x=d[v],A=f[v],w=m[v],C=_[v],P=g[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const E=n._createAnimationTracks(x,A,w,C,P);if(E)for(let M=0;M<E.length;M++)p.push(E[M])}return new Yo(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ax)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Vh:c.length>1?h=new Se:c.length===1?h=c[0]:h=new et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),$n(h,s),s.extensions&&Ai(n,h,s),s.matrix!==void 0){const u=new Oe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Se;n.name&&(s.name=i.createUniqueName(n.name)),$n(s,n),n.extensions&&Ai(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Nn||d instanceof Ct)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,l=[];ci[s.path]===ci.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ci[s.path]){case ci.weights:c=ws;break;case ci.rotation:c=As;break;case ci.position:case ci.scale:c=Rs;break;default:switch(n.itemSize){case 1:c=ws;break;case 2:case 3:default:c=Rs;break}break}const h=i.interpolation!==void 0?Mx[i.interpolation]:Qs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+ci[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jo(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof As?yx:cu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Cx(r,e,t){const n=e.attributes,i=new wn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){const h=Jo(ps[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new R,l=new R;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=Jo(ps[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Fn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function th(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Zo[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return $e.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),$n(r,e),Cx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Tx(r,e.targets,t):r})}const Px={idle:["idle","stand","breath"],move:["run","walk","move","jog","strafe"],dodge:["dodge","roll","evade","dash"],light:["light","slash","combo","attack1","attack"],heavy:["heavy","cleave","smash","attack2","strong"],guard:["guard","block","parry","defend"],hitstun:["hit","impact","recoil","damage"],stagger:["stagger","kneel","stun","dizzy"],death:["death","die","defeat"]},Ix=["mixamorigRightHand","mixamorig:RightHand","RightHand","hand_r","Hand_R","Bip01_R_Hand"];async function Lx(r){try{const e=await fetch(r,{method:"HEAD"});if(!e.ok)return!1;const t=(e.headers.get("content-type")||"").toLowerCase();return t.includes("text/html")?!1:t.includes("model/gltf-binary")||t.includes("application/octet-stream")||t===""}catch{return!1}}function Dx(r){let e=null;return r.traverse(t=>{if(e||!t.isBone&&!t.name)return;const n=t.name.toLowerCase();for(const i of Ix)if(n===i.toLowerCase()||n.includes("righthand")){e=t;return}}),e}function Nx(r,e){const t={};if(!e||e.length===0)return t;for(const[n,i]of Object.entries(Px)){const s=e.find(a=>{const o=(a.name||"").toLowerCase();return i.some(l=>o.includes(l))});if(s){const a=r.clipAction(s);["dodge","light","heavy","hitstun","death"].includes(n)&&(a.setLoop(Ph,1),a.clampWhenFinished=n==="death"),t[n]=a}}return!t.idle&&e.length>0&&(t.idle=r.clipAction(e[0])),t}async function Ux(r,e=1.82){const t=`./models/${r}.glb`;if(!await Lx(t))return null;const i=new j_;try{const s=await i.loadAsync(t),a=s.scene,o=new wn().setFromObject(a),l=new R;if(o.getSize(l),l.y>.01){const _=e/l.y;a.scale.setScalar(_)}const c=new wn().setFromObject(a);a.position.y-=c.min.y,a.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)});const h=new Kf(a),u=Nx(h,s.animations),d=Dx(a);let f=null,m=null;return u.idle&&(u.idle.play(),f="idle",m=u.idle),{model:a,mixer:h,actions:u,rightHandBone:d,playState(_,g=.14){const p=u[_]?_:"idle";if(p===f||!u[p])return;const v=u[p];v.reset(),v.enabled=!0,v.play(),m&&m.crossFadeTo(v,g,!1),f=p,m=v},update(_){h.update(_)}}}catch{return null}}const eo={shadowRonin:{name:"Shadow Ronin",hpMult:1,postureMult:1,speedMult:1,dodgeCdMult:1,deflectPostureMult:1.25,heavyStaggerMult:1,recoveryMult:1},ironJuggernaut:{name:"Iron Juggernaut",hpMult:1.35,postureMult:1.35,speedMult:.94,dodgeCdMult:1.05,deflectPostureMult:1,heavyStaggerMult:1.2,recoveryMult:1},windDancer:{name:"Wind Dancer",hpMult:.95,postureMult:1,speedMult:1.2,dodgeCdMult:.7,deflectPostureMult:1,heavyStaggerMult:1,recoveryMult:1.3}},nh={crimson:{hex:14231086,eye:16726850},gold:{hex:14394171,eye:16762954},cobalt:{hex:2001151,eye:5420799},jade:{hex:2078836,eye:4581534},violet:{hex:10178047,eye:12748287}},ih={player:{ink:526605,inkSecondary:1250846,accent:14231086,eyeGlow:16726850,blade:1580068,guard:14231086,odachiGuard:14394171,iframeGlow:15085110,staggerColor:15085110,scale:1,shoulderHalfWidth:.23,bladeLength:1.18,maxHp:100,maxPosture:100},boss:{ink:460812,inkSecondary:1119003,accent:14394171,eyeGlow:16761925,blade:1382432,guard:14394171,iframeGlow:15118924,staggerColor:14261030,scale:1.18,shoulderHalfWidth:.29,bladeLength:1.68,maxHp:280,maxPosture:130}};function to(r,e){let t=(e-r+Math.PI)%(Math.PI*2)-Math.PI;return t<-Math.PI&&(t+=Math.PI*2),t}function as(r){const e=Math.max(0,Math.min(1,r));return 1-Math.pow(1-e,3)}function sh(r,e=8031398,t=.26){const n=new fe(e);r.onBeforeCompile=i=>{i.uniforms.uInkRimColor={value:n},i.uniforms.uInkRimStrength={value:t},i.fragmentShader=`uniform vec3 uInkRimColor;
uniform float uInkRimStrength;
`+i.fragmentShader.replace("#include <dithering_fragment>",`
        vec3 inkViewDir = normalize(vViewPosition);
        float inkRim = pow(1.0 - clamp(abs(dot(normalize(normal), inkViewDir)), 0.0, 1.0), 2.8);
        gl_FragColor.rgb += uInkRimColor * inkRim * uInkRimStrength;
        #include <dithering_fragment>
        `)}}function Ri(r,e=12){const t=r.map(([i,s])=>new De(i,s)),n=new _l(t,e);return n.computeVertexNormals(),n}const Ci={pelvis:Ri([[.08,-.09],[.145,-.02],[.135,.06],[.105,.11]]),lowerSpine:Ri([[.102,0],[.092,.09],[.108,.2],[.128,.26]]),upperChest:Ri([[.122,0],[.165,.14],[.195,.28],[.175,.35],[.085,.4]]),upperArm:Ri([[.044,-.34],[.052,-.26],[.068,-.15],[.072,-.06],[.058,0]]),forearm:Ri([[.032,-.32],[.042,-.2],[.056,-.08],[.048,0]]),thigh:Ri([[.056,-.45],[.072,-.32],[.096,-.16],[.092,-.04],[.076,0]]),shin:Ri([[.036,-.45],[.044,-.34],[.072,-.18],[.064,-.06],[.054,0]])};function Bx(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(10, 12, 16, 0.5)"),n.addColorStop(.55,"rgba(10, 12, 16, 0.2)"),n.addColorStop(1,"rgba(10, 12, 16, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new gl(e);return i.colorSpace=wt,i}const Fx=Bx();class hu{constructor({role:e="player",position:t=new R,bossConfig:n=null}={}){this.role=e,this.bossConfig=n,this.bossId=n?n.id:e==="boss"?"kurogane":null;const i=ih[e]||ih.player;this.palette=n?{...i,accent:n.accent,eyeGlow:n.eyeGlow,guard:n.accent,staggerColor:n.accent,scale:n.scale,shoulderHalfWidth:n.shoulderHalfWidth,maxHp:n.maxHp,maxPosture:n.maxPosture}:i,this.root=new Se,this.root.position.copy(t),this.root.scale.setScalar(this.palette.scale),this.spawnPosition=t.clone(),this.weaponType=e==="player"?"twinBlades":n?n.weaponArchetype:"odachi",this.weaponUpgradeLevel=0,this.classId="shadowRonin",this.classModifiers={...eo.shadowRonin},this.accentColorHex=this.palette.accent,this.maxHp=this.palette.maxHp,this.hp=this.maxHp,this.maxPosture=this.palette.maxPosture,this.posture=this.maxPosture,this.postureRegenDelay=0,this.postureRegenRate=e==="player"?14:11,this.phase=1,this.isTransitioning=!1,this.transitionTimer=0,this.transitionDuration=1.6,this.isStaggered=!1,this.staggerTimer=0,this.staggerDuration=2.5,this.isGuarding=!1,this.guardHoldTime=0,this.hitstunTimer=0,this.hitFlashTimer=0,this.deflectAnimTimer=0,this.heavyChargeProgress=0,this.isDead=!1,this.attack=null,this.velocity=new R,this.facingYaw=0,this._prevYaw=0,this._yawVel=0,this.walkSpeed=e==="player"?5.3:4.5,this.sprintSpeed=e==="player"?8.8:7.5,this.radius=e==="player"?.55:.65,this.isDodging=!1,this.dodgeTimer=0,this.dodgeDuration=.44,this.iframeDuration=.34,this.dodgeCooldown=0,this.dodgeSpeed=13,this.dodgeDir=new R(0,0,1),this.animTime=e==="boss"?1.7:0,this.gaitPhase=0,this.localMoveX=0,this.localMoveZ=0,this._iframeMaterials=[],this.scarfSegments=[],this.cloakPanels=[],this.ribbons=[],this.headgearGroups={},this.mantleGroups={},this.externalRig=null,this._buildRig(),this._tryAttachExternalRig()}_tryAttachExternalRig(){Ux(this.role,1.82).then(e=>{e&&(this.externalRig=e,this.body.visible=!1,this.root.add(e.model),e.rightHandBone&&(this.weapon.position.set(0,0,0),this.weapon.rotation.set(Math.PI*.5,0,0),e.rightHandBone.add(this.weapon)))})}reset(){this.root.position.copy(this.spawnPosition),this.hp=this.maxHp,this.posture=this.maxPosture,this.postureRegenDelay=0,this.phase=1,this.isTransitioning=!1,this.transitionTimer=0,this.isStaggered=!1,this.staggerTimer=0,this.isGuarding=!1,this.guardHoldTime=0,this.hitstunTimer=0,this.hitFlashTimer=0,this.deflectAnimTimer=0,this.isDead=!1,this.attack=null,this.isDodging=!1,this.dodgeTimer=0,this.dodgeCooldown=0,this.velocity.set(0,0,0),this.facingYaw=this.role==="player"?Math.PI:0,this._prevYaw=this.facingYaw,this._yawVel=0}_buildBladeMesh({length:e,width:t=.056,hiltLength:n=.3,guardColor:i,inkMat:s}){const a=new Se,o=new z(new ut(.022,.025,n,8),s);o.position.y=-n*.25,a.add(o);const l=new ft({color:i,roughness:.38,metalness:.45}),c=new z(new ut(.072,.072,.026,10),l);c.position.y=n*.28,a.add(c);const h=n*.28+.02,u=new z(new Be(.024,e,t),this.bladeMat);u.position.y=h+e*.5,u.castShadow=!0,u.userData.skipInkOutline=!0,a.add(u);const d=new z(new Nt(t*.56,.18,4),this.bladeMat);d.position.y=h+e+.09,d.userData.skipInkOutline=!0,a.add(d);const f=new et;f.position.set(0,h+.04,0),a.add(f);const m=new et;return m.position.set(0,h+e+.16,0),a.add(m),{group:a,baseAnchor:f,tipAnchor:m}}_buildSpearMesh({accentMat:e,inkMat:t}){const n=new Se,i=new z(new ut(.022,.024,1.95,8),t);i.position.y=.72,i.castShadow=!0,n.add(i);const s=new z(new Nt(.085,.24,8),e);s.position.y=1.62,s.rotation.x=Math.PI,n.add(s);const a=new z(new Nt(.055,.42,4),this.bladeMat);a.position.y=1.92,a.castShadow=!0,a.userData.skipInkOutline=!0,n.add(a);const o=new et;o.position.set(0,1.45,0),n.add(o);const l=new et;return l.position.set(0,2.15,0),n.add(l),{group:n,baseAnchor:o,tipAnchor:l}}_buildStaffMesh({accentMat:e,inkMat:t}){const n=new Se,i=new z(new ut(.036,.036,2.15,8),t);i.position.y=.65,i.castShadow=!0,n.add(i);const s=new z(new ut(.044,.044,.22,8),e);s.position.y=1.68,s.userData.skipInkOutline=!0;const a=new z(new ut(.044,.044,.22,8),e);a.position.y=-.38,n.add(s,a);const o=new et;o.position.set(0,.85,0),n.add(o);const l=new et;return l.position.set(0,1.8,0),n.add(l),{group:n,baseAnchor:o,tipAnchor:l}}_buildSickleMesh({accentMat:e,inkMat:t}){const n=new Se,i=new z(new ut(.02,.024,.52,8),t);i.position.y=.16,i.castShadow=!0,n.add(i);const s=new z(new ut(.032,.032,.06,8),e);s.position.y=.42,n.add(s);const a=new z(new Be(.022,.06,.44),this.bladeMat);a.position.set(0,.44,.2),a.rotation.x=.22,a.userData.skipInkOutline=!0;const o=new z(new Nt(.036,.22,4),this.bladeMat);o.position.set(0,.36,.44),o.rotation.x=Math.PI*.72,o.userData.skipInkOutline=!0,n.add(a,o);const l=new et;l.position.set(0,.38,.05),n.add(l);const c=new et;return c.position.set(0,.38,.52),n.add(c),{group:n,baseAnchor:l,tipAnchor:c}}_buildRig(){const e=this.palette,t=new ft({color:e.ink,roughness:.85,metalness:.08,emissive:0,emissiveIntensity:0});sh(t,9085114,.26);const n=new ft({color:e.inkSecondary,roughness:.88,metalness:.06,emissive:0,emissiveIntensity:0});sh(n,8097963,.2);const i=new ft({color:e.accent,roughness:.48,metalness:.18,emissive:e.accent,emissiveIntensity:.16});this.accentMat=i,this.bladeMat=new ft({color:e.blade,roughness:.25,metalness:.72,emissive:790036,emissiveIntensity:.12}),this._iframeMaterials.push(t,n);const s=new z(new In(1.55,1.55),new xt({map:Fx,transparent:!0,opacity:.85,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.02,s.userData.skipInkOutline=!0,this.root.add(s),this.body=new Se,this.root.add(this.body),this.pelvis=new Se,this.pelvis.position.y=.94,this.body.add(this.pelvis);const a=new z(Ci.pelvis,t);a.scale.set(1.15,1,.85),a.castShadow=!0,this.pelvis.add(a);const o=new z(new ut(.142,.15,.085,12),i);o.position.y=.04,o.scale.set(1.08,1,.82),o.castShadow=!0,this.pelvis.add(o),this.lowerSpine=new Se,this.lowerSpine.position.y=.09,this.pelvis.add(this.lowerSpine);const l=new z(Ci.lowerSpine,t);l.scale.set(1.1,1,.8),l.castShadow=!0,this.lowerSpine.add(l),this.upperChest=new Se,this.upperChest.position.y=.24,this.lowerSpine.add(this.upperChest),this.torso=this.upperChest;const c=new z(Ci.upperChest,t),h=this.role==="boss"?1.28:1.14;c.scale.set(h,1,.78),c.castShadow=!0,this.upperChest.add(c),[-1,1].forEach(p=>{const v=new z(new hn(.088,12,10),t);v.scale.set(1.12,.95,.95),v.position.set(p*e.shoulderHalfWidth,.31,0),v.castShadow=!0,this.upperChest.add(v)}),this.neck=new Se,this.neck.position.y=.38,this.upperChest.add(this.neck);const u=new z(new ut(.052,.064,.12,8),t);u.position.y=.05,this.neck.add(u),this.headGroup=new Se,this.headGroup.position.y=.09,this.neck.add(this.headGroup);const d=new z(new hn(.16,16,14),t);d.scale.set(.92,1.06,.98),d.position.y=.14,d.castShadow=!0,this.headGroup.add(d);const f=new xt({color:e.eyeGlow});this.eyeMat=f;const m=new z(new Be(.145,.025,.04),f);if(m.position.set(0,.15,.145),m.userData.skipInkOutline=!0,this.headGroup.add(m),this.role==="player"){const p=new Se,v=new z(new Nt(.56,.22,18),t);v.position.y=.29,v.castShadow=!0;const S=new z(new vn(.54,.016,8,24),i);S.rotation.x=Math.PI/2,S.position.y=.19;const x=new z(new vn(.24,.022,8,16),i);x.rotation.x=Math.PI/2,x.position.y=.25,p.add(v,S,x),this.headGroup.add(p),this.headgearGroups.strawHat=p;const A=new Se,w=new z(new hn(.08,10,8),t);w.position.set(0,.33,-.04);const C=new z(new ut(.012,.012,.3,6),i);C.rotation.z=Math.PI/2,C.position.set(0,.33,-.04);const P=new z(new vn(.158,.018,8,16),i);P.rotation.x=Math.PI/2,P.position.y=.2,A.add(w,C,P),A.visible=!1,this.headGroup.add(A),this.headgearGroups.topknot=A;const E=new Se,M=new z(new Be(.22,.13,.14),i);M.position.set(0,.08,.12);const I=new z(new Nt(.036,.18,5),i);I.position.set(-.1,.32,.07),I.rotation.set(.25,0,.32);const H=new z(new Nt(.036,.18,5),i);H.position.set(.1,.32,.07),H.rotation.set(.25,0,-.32),E.add(M,I,H),E.visible=!1,this.headGroup.add(E),this.headgearGroups.oniMask=E;const O=new Se,q=new z(new Nt(.27,.42,10),n);q.position.set(0,.24,-.04),q.rotation.x=-.22;const K=new z(new vn(.18,.02,8,16),i);K.position.set(0,.14,.08),O.add(q,K),O.visible=!1,this.headGroup.add(O),this.headgearGroups.hood=O;const W=new Se,Z=new z(new vn(.125,.036,8,14),i);Z.rotation.x=Math.PI/2,Z.position.y=.36,W.add(Z);let G=W;for(let ye=0;ye<4;ye++){const Ee=new Se;ye===0?Ee.position.set(.03,.34,-.14):Ee.position.set(0,-.25,0);const ze=.12-ye*.018,X=new z(new Be(ze,.27,.022),i);X.position.y=-.135,X.castShadow=!0,Ee.add(X),G.add(Ee),this.scarfSegments.push(Ee),G=Ee}this.upperChest.add(W),this.mantleGroups.scarf=W;const ie=new Se;[-.19,.19].forEach(ye=>{const Ee=new Se;Ee.position.set(ye,.34,-.11);const ze=new z(new Be(.055,.88,.018),i);ze.position.y=-.44,ze.castShadow=!0,Ee.add(ze),ie.add(Ee),this.ribbons.push(Ee)}),ie.visible=!1,this.upperChest.add(ie),this.mantleGroups.ribbons=ie;const ue=new Se;[-.17,0,.17].forEach((ye,Ee)=>{const ze=new Se;ze.position.set(ye,.33,-.14);const X=Ee===1?.98:.84,ne=Ee===1?.19:.13,ge=new z(new Be(ne,X,.022),n);if(ge.position.y=-X*.5,ge.castShadow=!0,ze.add(ge),Ee===1){const re=new z(new Be(ne+.01,.08,.026),i);re.position.y=-X+.04,ze.add(re)}ue.add(ze),this.cloakPanels.push(ze)}),ue.visible=!1,this.upperChest.add(ue),this.mantleGroups.cape=ue}else if(this.bossId==="vermilion"){const p=new z(new vn(.155,.022,8,16),i);p.rotation.x=Math.PI/2,p.position.y=.21,this.headGroup.add(p),[-.08,.08].forEach(v=>{const S=new Se;S.position.set(v,.21,-.15);const x=new z(new Be(.052,.98,.016),i);x.position.y=-.49,x.castShadow=!0,S.add(x),this.headGroup.add(S),this.ribbons.push(S)}),[-.14,.14].forEach(v=>{const S=new Se;S.position.set(v,.04,-.11);const x=new z(new Be(.08,.72,.02),i);x.position.y=-.36,S.add(x),this.pelvis.add(S),this.cloakPanels.push(S)})}else if(this.bossId==="zenko"){const p=new z(new Nt(.62,.26,18),t);p.position.y=.3,p.castShadow=!0;const v=new z(new vn(.6,.02,8,24),i);v.rotation.x=Math.PI/2,v.position.y=.18,this.headGroup.add(p,v);const S=new hn(.046,8,8);for(let w=0;w<10;w++){const C=w/10*Math.PI*2,P=new z(S,w%2===0?i:n);P.position.set(Math.cos(C)*.22,.33,Math.sin(C)*.16),this.upperChest.add(P)}const x=new Se;x.position.set(0,.3,-.14);const A=new z(new Be(.26,1.05,.025),n);A.position.y=-.52,x.add(A),this.upperChest.add(x),this.cloakPanels.push(x)}else if(this.bossId==="kageyama"){const p=new z(new Nt(.28,.44,10),n);p.position.set(0,.24,-.04),p.rotation.x=-.22;const v=new z(new vn(.18,.022,8,16),i);v.position.set(0,.14,.08),this.headGroup.add(p,v),[-.08,.08].forEach(S=>{const x=new Se;x.position.set(S,.34,-.14);const A=new z(new Be(.075,.92,.02),i);A.position.y=-.46,A.castShadow=!0,x.add(A),this.upperChest.add(x),this.ribbons.push(x)})}else{const p=new z(new vn(.16,.024,8,18),i);p.rotation.x=Math.PI/2,p.position.y=.19,this.headGroup.add(p);const v=new z(new Nt(.045,.16,4),i);v.position.set(0,.28,.13),v.rotation.x=.28,this.headGroup.add(v),[-.06,.06].forEach(S=>{const x=new Se;x.position.set(S,.19,-.15);const A=new z(new Be(.048,.85,.016),i);A.position.y=-.425,A.castShadow=!0,x.add(A),this.headGroup.add(x),this.ribbons.push(x)}),[-.2,0,.2].forEach((S,x)=>{const A=new Se;A.position.set(S,.33,-.15);const w=x===1?1.08:.92,C=x===1?.21:.14,P=new z(new Be(C,w,.024),n);if(P.position.y=-w*.5,P.castShadow=!0,A.add(P),x===1){const E=new z(new Be(C+.01,.09,.028),i);E.position.y=-w+.045,A.add(E)}this.upperChest.add(A),this.cloakPanels.push(A)})}this.leftArm=this._createArm(-1,e.shoulderHalfWidth,t),this.rightArm=this._createArm(1,e.shoulderHalfWidth,t),this.upperChest.add(this.leftArm.shoulder,this.rightArm.shoulder),this.weapon=new Se,this.weapon.position.set(0,-.04,.03),this.weapon.rotation.x=Math.PI*.44,this.rightArm.hand.add(this.weapon),this.offhandWeapon=new Se,this.offhandWeapon.position.set(0,-.04,.03),this.offhandWeapon.rotation.x=Math.PI*.44,this.leftArm.hand.add(this.offhandWeapon),this.role==="player"?(this.twinRight=this._buildBladeMesh({length:.9,width:.046,hiltLength:.24,guardColor:e.guard,inkMat:t}),this.weapon.add(this.twinRight.group),this.twinLeft=this._buildBladeMesh({length:.86,width:.044,hiltLength:.24,guardColor:e.guard,inkMat:t}),this.offhandWeapon.add(this.twinLeft.group),this.odachi=this._buildBladeMesh({length:1.78,width:.072,hiltLength:.44,guardColor:e.odachiGuard,inkMat:t}),this.odachi.group.visible=!1,this.weapon.add(this.odachi.group),this.playerSpear=this._buildSpearMesh({accentMat:i,inkMat:t}),this.playerSpear.group.visible=!1,this.weapon.add(this.playerSpear.group),this.playerStaff=this._buildStaffMesh({accentMat:i,inkMat:t}),this.playerStaff.group.visible=!1,this.weapon.add(this.playerStaff.group),this.playerSickleR=this._buildSickleMesh({accentMat:i,inkMat:t}),this.playerSickleR.group.visible=!1,this.weapon.add(this.playerSickleR.group),this.playerSickleL=this._buildSickleMesh({accentMat:i,inkMat:t}),this.playerSickleL.group.visible=!1,this.offhandWeapon.add(this.playerSickleL.group),this.setWeapon("twinBlades",0)):this.weaponType==="spear"?(this.bossWeapon=this._buildSpearMesh({accentMat:i,inkMat:t}),this.weapon.add(this.bossWeapon.group),this.bladeBaseAnchor=this.bossWeapon.baseAnchor,this.bladeTipAnchor=this.bossWeapon.tipAnchor,this.offhandBaseAnchor=null,this.offhandTipAnchor=null):this.weaponType==="staff"?(this.bossWeapon=this._buildStaffMesh({accentMat:i,inkMat:t}),this.weapon.add(this.bossWeapon.group),this.bladeBaseAnchor=this.bossWeapon.baseAnchor,this.bladeTipAnchor=this.bossWeapon.tipAnchor,this.offhandBaseAnchor=null,this.offhandTipAnchor=null):this.weaponType==="sickles"?(this.bossWeapon=this._buildSickleMesh({accentMat:i,inkMat:t}),this.bossOffhand=this._buildSickleMesh({accentMat:i,inkMat:t}),this.weapon.add(this.bossWeapon.group),this.offhandWeapon.add(this.bossOffhand.group),this.bladeBaseAnchor=this.bossWeapon.baseAnchor,this.bladeTipAnchor=this.bossWeapon.tipAnchor,this.offhandBaseAnchor=this.bossOffhand.baseAnchor,this.offhandTipAnchor=this.bossOffhand.tipAnchor):(this.bossBlade=this._buildBladeMesh({length:e.bladeLength,width:.074,hiltLength:.42,guardColor:e.guard,inkMat:t}),this.weapon.add(this.bossBlade.group),this.bladeBaseAnchor=this.bossBlade.baseAnchor,this.bladeTipAnchor=this.bossBlade.tipAnchor,this.offhandBaseAnchor=null,this.offhandTipAnchor=null),this.leftLeg=this._createLeg(-1,t),this.rightLeg=this._createLeg(1,t),this.pelvis.add(this.leftLeg.hip,this.rightLeg.hip);const _=new bs(.56,.84,32);this._statusRingMat=new xt({color:e.iframeGlow,transparent:!0,opacity:0,side:Bt,depthWrite:!1}),this._statusRing=new z(_,this._statusRingMat),this._statusRing.rotation.x=-Math.PI/2,this._statusRing.position.y=.06,this.root.add(this._statusRing);const g=new ua(.2,0);this._staggerCrestMat=new xt({color:15082540,transparent:!0,opacity:0,depthWrite:!1}),this._staggerCrest=new z(g,this._staggerCrestMat),this._staggerCrest.position.set(0,1.4,.25),this._staggerCrest.visible=!1,this.root.add(this._staggerCrest),jn(this.body,{thickness:.011})}_createArm(e,t,n){const i=new Se;i.position.set(e*t,.31,0);const s=new z(Ci.upperArm,n);s.castShadow=!0,i.add(s);const a=new Se;a.position.y=-.34;const o=new z(new hn(.046,10,8),n);a.add(o);const l=new z(Ci.forearm,n);l.castShadow=!0,a.add(l);const c=new Se;c.position.y=-.32;const h=new z(new Be(.062,.088,.072),n);return h.position.y=-.025,h.castShadow=!0,c.add(h),a.add(c),i.add(a),{shoulder:i,forearm:a,hand:c}}_createLeg(e,t){const n=new Se;n.position.set(e*.125,-.04,0);const i=new z(Ci.thigh,t);i.castShadow=!0,n.add(i);const s=new Se;s.position.y=-.45;const a=new z(new hn(.056,10,8),t);s.add(a);const o=new z(Ci.shin,t);o.castShadow=!0,s.add(o);const l=new Se;l.position.y=-.45;const c=new z(new Be(.092,.056,.22),t);return c.position.set(0,-.015,.055),c.castShadow=!0,l.add(c),s.add(l),n.add(s),{hip:n,shin:s,foot:l}}applyCustomization({classId:e="shadowRonin",headgear:t="strawHat",mantle:n="scarf",accent:i="crimson"}={}){if(this.role!=="player")return;const s=eo[e]||eo.shadowRonin;this.classId=e,this.classModifiers={...s},this.maxHp=Math.round(this.palette.maxHp*s.hpMult),this.hp=this.maxHp,this.maxPosture=Math.round(this.palette.maxPosture*s.postureMult),this.posture=this.maxPosture,this.walkSpeed=5.3*s.speedMult,this.sprintSpeed=8.8*s.speedMult;for(const[o,l]of Object.entries(this.headgearGroups))l.visible=o===t;for(const[o,l]of Object.entries(this.mantleGroups))l.visible=o===n;const a=nh[i]||nh.crimson;this.accentColorHex=a.hex,this.accentMat&&(this.accentMat.color.setHex(a.hex),this.accentMat.emissive.setHex(a.hex)),this.eyeMat&&this.eyeMat.color.setHex(a.eye)}setWeapon(e,t=this.weaponUpgradeLevel){return this.role!=="player"?this.weaponType:(this.weaponType=e||"twinBlades",this.weaponUpgradeLevel=t||0,this.twinRight.group.visible=!1,this.twinLeft.group.visible=!1,this.odachi.group.visible=!1,this.playerSpear.group.visible=!1,this.playerStaff.group.visible=!1,this.playerSickleR.group.visible=!1,this.playerSickleL.group.visible=!1,this.offhandBaseAnchor=null,this.offhandTipAnchor=null,this.weaponType==="odachi"?(this.odachi.group.visible=!0,this.bladeBaseAnchor=this.odachi.baseAnchor,this.bladeTipAnchor=this.odachi.tipAnchor):this.weaponType==="lotusSpear"?(this.playerSpear.group.visible=!0,this.bladeBaseAnchor=this.playerSpear.baseAnchor,this.bladeTipAnchor=this.playerSpear.tipAnchor):this.weaponType==="ironStaff"?(this.playerStaff.group.visible=!0,this.bladeBaseAnchor=this.playerStaff.baseAnchor,this.bladeTipAnchor=this.playerStaff.tipAnchor):this.weaponType==="shadowSickles"?(this.playerSickleR.group.visible=!0,this.playerSickleL.group.visible=!0,this.bladeBaseAnchor=this.playerSickleR.baseAnchor,this.bladeTipAnchor=this.playerSickleR.tipAnchor,this.offhandBaseAnchor=this.playerSickleL.baseAnchor,this.offhandTipAnchor=this.playerSickleL.tipAnchor):(this.weaponType="twinBlades",this.twinRight.group.visible=!0,this.twinLeft.group.visible=!0,this.bladeBaseAnchor=this.twinRight.baseAnchor,this.bladeTipAnchor=this.twinRight.tipAnchor,this.offhandBaseAnchor=this.twinLeft.baseAnchor,this.offhandTipAnchor=this.twinLeft.tipAnchor),this.weaponType)}toggleWeapon(){return this.setWeapon(this.weaponType==="twinBlades"?"odachi":"twinBlades")}get position(){return this.root.position}get isInvulnerable(){return this.isTransitioning||this.isDodging&&this.dodgeTimer<this.iframeDuration||this.attack&&this.attack.isExecution}getBladeBaseWorld(e=new R){return this.root.updateMatrixWorld(!0),this.bladeBaseAnchor.getWorldPosition(e)}getBladeTipWorld(e=new R){return this.root.updateMatrixWorld(!0),this.bladeTipAnchor.getWorldPosition(e)}hasOffhandBlade(){return!!(this.offhandBaseAnchor&&this.offhandTipAnchor)}getOffhandBladeBaseWorld(e=new R){return this.offhandBaseAnchor?(this.root.updateMatrixWorld(!0),this.offhandBaseAnchor.getWorldPosition(e)):e.copy(this.root.position)}getOffhandBladeTipWorld(e=new R){return this.offhandTipAnchor?(this.root.updateMatrixWorld(!0),this.offhandTipAnchor.getWorldPosition(e)):e.copy(this.root.position)}getCenterWorld(e=new R){return e.set(this.root.position.x,1.2*this.palette.scale,this.root.position.z)}startDodge(e){return this.isDodging||this.dodgeCooldown>0||this.isStaggered||this.hitstunTimer>0||this.isDead||this.attack&&this.attack.phase!=="recovery"?!1:(this.attack=null,this.isGuarding=!1,this.isDodging=!0,this.dodgeTimer=0,e&&e.lengthSq()>.001?this.dodgeDir.copy(e).setY(0).normalize():this.dodgeDir.set(Math.sin(this.facingYaw),0,Math.cos(this.facingYaw)).normalize(),this.facingYaw=Math.atan2(this.dodgeDir.x,this.dodgeDir.z),!0)}faceTarget(e,t,n=11){if(this.isDodging||this.isStaggered||this.isDead||this.attack&&this.attack.phase!=="windup")return;const i=e.x-this.root.position.x,s=e.z-this.root.position.z;if(i*i+s*s<1e-4)return;const a=Math.atan2(i,s),o=to(this.facingYaw,a),l=1-Math.exp(-n*t);this.facingYaw+=o*l}update(e,{moveWorldDir:t=null,sprint:n=!1,lockTarget:i=null}={}){if(this.animTime+=e,this.dodgeCooldown>0&&(this.dodgeCooldown=Math.max(0,this.dodgeCooldown-e)),this.hitstunTimer>0&&(this.hitstunTimer=Math.max(0,this.hitstunTimer-e)),this.hitFlashTimer>0&&(this.hitFlashTimer=Math.max(0,this.hitFlashTimer-e)),this.deflectAnimTimer>0&&(this.deflectAnimTimer=Math.max(0,this.deflectAnimTimer-e)),this.isStaggered?(this.staggerTimer-=e,this.staggerTimer<=0&&(this.isStaggered=!1,this.posture=this.maxPosture*.6)):this.isDead||(this.postureRegenDelay>0?this.postureRegenDelay=Math.max(0,this.postureRegenDelay-e):!this.isGuarding&&!this.attack&&this.posture<this.maxPosture&&(this.posture=Math.min(this.maxPosture,this.posture+this.postureRegenRate*e))),this.isDead||this.isStaggered||this.isTransitioning)this.velocity.lerp(new R,1-Math.exp(-12*e)),this.root.position.addScaledVector(this.velocity,e);else if(this.hitstunTimer>0)this.velocity.lerp(new R,1-Math.exp(-10*e)),this.root.position.addScaledVector(this.velocity,e);else if(this.isDodging){this.dodgeTimer+=e;const l=Math.min(1,this.dodgeTimer/this.dodgeDuration),c=Math.sin(l*Math.PI)*.7+(1-l)*.65;this.velocity.copy(this.dodgeDir).multiplyScalar(this.dodgeSpeed*c),this.root.position.addScaledVector(this.velocity,e),this.dodgeTimer>=this.dodgeDuration&&(this.isDodging=!1,this.dodgeCooldown=.16*(this.classModifiers?this.classModifiers.dodgeCdMult:1))}else if(this.attack){const l=this.attack;let c=0;l.phase==="windup"&&l.timer>l.windup*.55?c=l.lungeSpeed*.55:l.phase==="active"&&(c=l.lungeSpeed);const h=Math.sin(this.facingYaw),u=Math.cos(this.facingYaw);this.velocity.set(h*c,0,u*c),this.root.position.addScaledVector(this.velocity,e)}else{const l=new R;if(t&&t.lengthSq()>.001){const u=this.isGuarding?this.walkSpeed*.45:n?this.sprintSpeed:this.walkSpeed;l.copy(t).setY(0).normalize().multiplyScalar(u)}const c=l.lengthSq()>.01?14:16,h=1-Math.exp(-c*e);this.velocity.lerp(l,h),this.root.position.addScaledVector(this.velocity,e)}if(i)this.faceTarget(i,e,this.role==="player"?12:7.5);else if(!this.isDodging&&!this.attack&&t&&t.lengthSq()>.01){const l=Math.atan2(t.x,t.z),c=to(this.facingYaw,l);this.facingYaw+=c*(1-Math.exp(-10*e))}const s=to(this._prevYaw,this.facingYaw);this._yawVel=te.lerp(this._yawVel,s/Math.max(.001,e),.35),this._prevYaw=this.facingYaw,this.root.rotation.y=this.facingYaw;const a=Math.sin(this.facingYaw),o=Math.cos(this.facingYaw);this.localMoveZ=this.velocity.x*a+this.velocity.z*o,this.localMoveX=this.velocity.x*o-this.velocity.z*a,this._updateAnimation(e,n),this._updateFlowingCloth(),this._updateExternalRig(e),this._updateStatusVisuals()}_updateFlowingCloth(){const e=Math.hypot(this.velocity.x,this.velocity.z),t=this.isDodging?.65:0,n=te.clamp(this._yawVel*.08+this.upperChest.rotation.y*.35,-.55,.55);for(let i=0;i<this.scarfSegments.length;i++){const s=this.scarfSegments[i],a=Math.sin(this.animTime*6.5-i*.85)*(.14+i*.05),o=Math.cos(this.animTime*4.5-i*.7)*.12,l=(i===0?.44:.15)+e*.08+t*.38;s.rotation.x=Math.min(1.4,l+a),s.rotation.z=o-this.localMoveX*.045-n*(.5+i*.2)}for(let i=0;i<this.cloakPanels.length;i++){const s=this.cloakPanels[i];s.rotation.x=.24+Math.sin(this.animTime*3.8+i*1.1)*.1+e*.058,s.rotation.z=(i-1)*.12+Math.cos(this.animTime*2.9+i)*.06-n*.4}for(let i=0;i<this.ribbons.length;i++)this.ribbons[i].rotation.x=.52+Math.sin(this.animTime*5.8+i*1.4)*.18+e*.065,this.ribbons[i].rotation.z=Math.cos(this.animTime*3.8+i*1.7)*.16-n*.55}_updateExternalRig(e){if(!this.externalRig)return;const t=Math.hypot(this.velocity.x,this.velocity.z);let n="idle";this.isDead?n="death":this.isStaggered?n="stagger":this.hitstunTimer>0?n="hitstun":this.isDodging?n="dodge":this.attack?n=this.attack.isHeavy?"heavy":"light":this.isGuarding?n="guard":t>.35&&(n="move"),this.externalRig.playState(n),this.externalRig.update(e)}_updateAnimation(e,t){const n=Math.hypot(this.velocity.x,this.velocity.z),i=Math.min(1,n/this.walkSpeed),s=t&&!this.isGuarding&&n>this.walkSpeed*.85?1:0,a=Math.sin(this.animTime*2.6),o=1-Math.exp(-16*e);if(this.role==="boss"&&this.phase>=2){const A=.65+.35*Math.sin(this.animTime*6.5);this.bladeMat.emissive.setHex(15221278),this.bladeMat.emissiveIntensity=A}else if(this.role==="player"&&this.heavyChargeProgress>.2)this.bladeMat.emissive.setHex(16761415),this.bladeMat.emissiveIntensity=.65+this.heavyChargeProgress*1.45;else if(this.role==="player"&&this.weaponUpgradeLevel>=5){const A=.65+.25*Math.sin(this.animTime*5.2);this.bladeMat.emissive.setHex(15774264),this.bladeMat.emissiveIntensity=A}else this.role==="player"&&this.weaponUpgradeLevel>=3?(this.bladeMat.emissive.setHex(13187627),this.bladeMat.emissiveIntensity=.38):(this.bladeMat.emissive.setHex(790036),this.bladeMat.emissiveIntensity=.12);if(this.offhandWeapon.rotation.set(Math.PI*.44,0,0),this.rightArm.hand.rotation.set(0,0,0),this.leftArm.hand.rotation.set(0,0,0),this.isTransitioning){const A=1-this.transitionTimer/Math.max(.01,this.transitionDuration);this.pelvis.rotation.set(0,0,0),A<.48?(this.body.position.y=te.lerp(this.body.position.y,-.34,o),this.lowerSpine.rotation.set(.32,0,0),this.upperChest.rotation.set(.28,0,0),this.neck.rotation.set(.25,0,0),this.rightArm.shoulder.rotation.set(-.6,0,-.4),this.leftArm.shoulder.rotation.set(-.6,0,.4)):(this.body.position.y=te.lerp(this.body.position.y,.08,o),this.lowerSpine.rotation.set(-.14,0,0),this.upperChest.rotation.set(-.22,0,0),this.neck.rotation.set(-.2,0,0),this.rightArm.shoulder.rotation.set(-2.7,0,-.35),this.rightArm.forearm.rotation.set(-.2,0,0),this.leftArm.shoulder.rotation.set(-1.95,0,.55),this.bladeMat.emissive.setHex(16730656),this.bladeMat.emissiveIntensity=2);return}if(this.isDead){this.body.position.y=te.lerp(this.body.position.y,-.78,o),this.body.rotation.x=te.lerp(this.body.rotation.x,1.38,o),this.upperChest.rotation.set(.2,0,0);return}if(this.isStaggered){this.body.position.y=te.lerp(this.body.position.y,-.36,o),this.body.rotation.x=te.lerp(this.body.rotation.x,.1,o),this.pelvis.position.y=.94,this.pelvis.rotation.set(0,.12,0),this.lowerSpine.rotation.set(.24,0,0),this.upperChest.rotation.set(.28+a*.04,.08,0),this.neck.rotation.set(.35,-.1,0),this.leftLeg.hip.rotation.set(-1.18,0,0),this.leftLeg.shin.rotation.x=1.65,this.leftLeg.foot.rotation.x=-.35,this.rightLeg.hip.rotation.set(.45,0,0),this.rightLeg.shin.rotation.x=1.28,this.rightLeg.foot.rotation.x=.45,this.rightArm.shoulder.rotation.set(.28,0,-.35),this.rightArm.forearm.rotation.set(-.2,0,0),this.leftArm.shoulder.rotation.set(-.4,0,.25),this.leftArm.forearm.rotation.set(-.7,0,0),this.weapon.rotation.set(Math.PI*.44,0,0);return}if(this.isDodging){const A=Math.min(1,this.dodgeTimer/this.dodgeDuration);this.body.position.y=Math.sin(A*Math.PI)*.16,this.body.rotation.x=A*Math.PI*2,this.pelvis.rotation.set(0,0,0),this.lowerSpine.rotation.set(.3,0,0),this.upperChest.rotation.set(.35,0,0),this.leftLeg.hip.rotation.set(-.95,0,0),this.leftLeg.shin.rotation.x=1.45,this.rightLeg.hip.rotation.set(-.72,0,0),this.rightLeg.shin.rotation.x=1.35,this.leftArm.shoulder.rotation.set(-.85,0,.22),this.rightArm.shoulder.rotation.set(-.65,0,-.22);return}if(this.body.rotation.x=te.lerp(this.body.rotation.x,0,o),this.body.rotation.y=te.lerp(this.body.rotation.y,0,o),this.body.position.y=te.lerp(this.body.position.y,0,o),this.hitstunTimer>0){this.pelvis.rotation.set(-.08,.15,0),this.lowerSpine.rotation.set(-.18,.1,-.08),this.upperChest.rotation.set(-.26,.16,-.12),this.neck.rotation.set(-.42,-.15,0),this.rightArm.shoulder.rotation.set(-.18,0,-.65),this.leftArm.shoulder.rotation.set(-.22,0,.65);return}if(this.attack){this._animateAttackPose(this.attack);return}if(this.deflectAnimTimer>0){const A=this.deflectAnimTimer/.22;this.pelvis.rotation.set(0,-.45,0),this.lowerSpine.rotation.set(.08,.22,0),this.upperChest.rotation.set(.1,.35+A*.35,0),this.neck.rotation.set(0,-.45,0),this.rightArm.shoulder.rotation.set(-1.35,.75+A*.45,.45),this.rightArm.forearm.rotation.set(-.55,0,.25),this.weapon.rotation.set(Math.PI*.28,0,.45),this.leftArm.shoulder.rotation.set(-.85,-.35,-.3);return}n>.15&&(this.gaitPhase+=e*(6.4+n*1.18));const l=Math.sin(this.gaitPhase)*i,c=Math.sin(this.gaitPhase+Math.PI)*i,h=Math.max(0,Math.cos(this.gaitPhase))*i,u=Math.max(0,-Math.cos(this.gaitPhase))*i,d=Math.abs(Math.cos(this.gaitPhase))*.062*i,f=1-Math.min(1,i*1.3),m=this.isGuarding?.84:.88+i*.04;this.pelvis.position.y=m+a*.015+d;const _=.08+this.localMoveZ/this.sprintSpeed*(.2+s*.22),g=-(this.localMoveX/this.sprintSpeed)*.18-te.clamp(this._yawVel*.035,-.18,.18),p=this.isGuarding?-.48:-.58*f;this.pelvis.rotation.y=te.lerp(this.pelvis.rotation.y,p,o),this.pelvis.rotation.x=te.lerp(this.pelvis.rotation.x,.05*f,o),this.pelvis.rotation.z=te.lerp(this.pelvis.rotation.z,g*.45,o);const v=-p*.65-l*.18;this.lowerSpine.rotation.x=te.lerp(this.lowerSpine.rotation.x,_*.5,o),this.lowerSpine.rotation.y=te.lerp(this.lowerSpine.rotation.y,v*.45,o),this.lowerSpine.rotation.z=te.lerp(this.lowerSpine.rotation.z,g*.6,o),this.upperChest.rotation.x=te.lerp(this.upperChest.rotation.x,_*.55+a*.025,o),this.upperChest.rotation.y=te.lerp(this.upperChest.rotation.y,v*.55,o),this.upperChest.rotation.z=te.lerp(this.upperChest.rotation.z,g*.35,o);const S=this.pelvis.rotation.y+this.lowerSpine.rotation.y+this.upperChest.rotation.y;this.neck.rotation.y=te.lerp(this.neck.rotation.y,-S*.9,o),this.neck.rotation.x=te.lerp(this.neck.rotation.x,-_*.65,o);const x=.62+s*.28;this.leftLeg.hip.rotation.x=-.34*f+l*x,this.leftLeg.hip.rotation.z=.14*f,this.leftLeg.shin.rotation.x=.46*f+Math.max(0,-l)*.72+h*.35,this.leftLeg.foot.rotation.x=-.1*f+Math.max(0,l)*.28,this.leftLeg.foot.rotation.y=.24*f,this.rightLeg.hip.rotation.x=.32*f+c*x,this.rightLeg.hip.rotation.z=-.14*f,this.rightLeg.shin.rotation.x=.38*f+Math.max(0,-c)*.72+u*.35,this.rightLeg.foot.rotation.x=.22*f+Math.max(0,c)*.28,this.rightLeg.foot.rotation.y=-.28*f,this.isGuarding?(this.rightArm.shoulder.rotation.set(-1.12,.42,.58),this.rightArm.forearm.rotation.set(-.98,0,.42),this.weapon.rotation.set(Math.PI*.18,0,.62),this.leftArm.shoulder.rotation.set(-.98,-.35,-.35),this.leftArm.forearm.rotation.set(-1.12,0,0),this.offhandWeapon.rotation.set(Math.PI*.22,0,-.58)):this.weaponType==="odachi"?(this.rightArm.shoulder.rotation.set(-.68+c*.2+a*.03,.28,-.12),this.rightArm.forearm.rotation.set(-.82+a*.03,0,0),this.weapon.rotation.set(Math.PI*.32,0,.16),this.leftArm.shoulder.rotation.set(-.74+l*.16,-.56,.36),this.leftArm.forearm.rotation.set(-.96,0,0)):this.weaponType==="lotusSpear"||this.weaponType==="spear"?(this.rightArm.shoulder.rotation.set(.18+c*.2,.12,-.25),this.rightArm.forearm.rotation.set(-1.05+a*.03,0,0),this.weapon.rotation.set(Math.PI*.48,0,.08),this.leftArm.shoulder.rotation.set(-.95+l*.16,-.42,.25),this.leftArm.forearm.rotation.set(-.55,0,0)):this.weaponType==="ironStaff"||this.weaponType==="staff"?(this.rightArm.shoulder.rotation.set(-.55+c*.18,.25,-.28),this.rightArm.forearm.rotation.set(-.92+a*.03,0,0),this.weapon.rotation.set(Math.PI*.28,0,.34),this.leftArm.shoulder.rotation.set(-.92+l*.18,-.45,.38),this.leftArm.forearm.rotation.set(-.88,0,0)):(this.rightArm.shoulder.rotation.set(-.42+c*.32+a*.03,.1,-.24),this.rightArm.forearm.rotation.set(-.62+a*.03,0,0),this.weapon.rotation.set(Math.PI*.44,0,0),this.leftArm.shoulder.rotation.set(-.36+l*.34-a*.03,-.1,.28),this.leftArm.forearm.rotation.set(-.68,0,0),this.offhandWeapon.rotation.set(Math.PI*.46,0,0))}_animateAttackPose(e){let t=0,n=0,i=0,s=0,a=0;if(e.phase==="windup"){const h=e.timer/Math.max(.01,e.windup),u=Math.sin(h*Math.PI*.5);if(t=-.35*u,n=-.5*u,i=-.62*u,s=-.38*u,a=-.22*u,e.flashType==="blue")this.bladeMat.emissive.setHex(39423),this.bladeMat.emissiveIntensity=1.4+h*1.6;else if(e.flashType==="red")this.bladeMat.emissive.setHex(16718372),this.bladeMat.emissiveIntensity=1.5+h*1.7;else{const d=this.role==="boss"?15116334:15085110;this.bladeMat.emissive.setHex(d),this.bladeMat.emissiveIntensity=.55+h*.9}}else if(e.phase==="active"){const h=(e.timer-e.windup)/Math.max(.01,e.activeEnd-e.windup);t=te.lerp(-.35,1,as(Math.min(1,h*1.4))),n=te.lerp(-.5,1.08,as(Math.min(1,h*1.18))),i=te.lerp(-.62,1.12,as(Math.min(1,h*1.05))),s=te.lerp(-.32,.24,as(h)),a=as(h),e.flashType==="blue"?(this.bladeMat.emissive.setHex(39423),this.bladeMat.emissiveIntensity=1.8):e.flashType==="red"&&(this.bladeMat.emissive.setHex(16718372),this.bladeMat.emissiveIntensity=1.9)}else{const h=(e.timer-e.activeEnd)/Math.max(.01,e.duration-e.activeEnd),u=as(h);t=te.lerp(1,.35,u),n=te.lerp(1.08,.32,u),i=te.lerp(1.12,.3,u),s=te.lerp(.24,0,u),a=te.lerp(1,.25,u)}const o=(t+.5)/1.5,l=(n+.6)/1.7,c=(i+.65)/1.8;this.pelvis.position.y=.88-Math.max(0,a)*.11,this.leftLeg.hip.rotation.set(-.32-a*.42,0,.14),this.leftLeg.shin.rotation.x=.44+Math.max(0,a)*.46,this.leftLeg.foot.rotation.x=-.14,this.rightLeg.hip.rotation.set(.28+a*.38,0,-.14),this.rightLeg.shin.rotation.x=.32+Math.max(0,-a)*.35,this.rightLeg.foot.rotation.x=.25+Math.max(0,a)*.25,e.style==="slashRightToLeft"?(this.pelvis.rotation.set(.08,te.lerp(-.65,.55,o),0),this.lowerSpine.rotation.set(.12,te.lerp(-.35,.42,l),0),this.upperChest.rotation.set(.16,te.lerp(-.45,.58,l),0),this.neck.rotation.set(-.14,-(this.pelvis.rotation.y+this.upperChest.rotation.y)*.7,0),this.rightArm.shoulder.rotation.set(-1.38,te.lerp(-1.15,1.32,c),-.55),this.rightArm.forearm.rotation.set(-.22,0,0),this.rightArm.hand.rotation.y=s,this.weapon.rotation.set(Math.PI*.48,0,-.35),this.leftArm.shoulder.rotation.set(te.lerp(-.5,.42,c),-.35,.55),this.leftArm.forearm.rotation.set(-.55,0,0)):e.style==="slashLeftToRight"?(this.pelvis.rotation.set(.08,te.lerp(.62,-.58,o),0),this.lowerSpine.rotation.set(.12,te.lerp(.35,-.4,l),0),this.upperChest.rotation.set(.16,te.lerp(.45,-.55,l),0),this.neck.rotation.set(-.14,-(this.pelvis.rotation.y+this.upperChest.rotation.y)*.7,0),this.rightArm.shoulder.rotation.set(-1.26,te.lerp(1.25,-1.12,c),.35),this.rightArm.forearm.rotation.set(-.24,0,0),this.rightArm.hand.rotation.y=-s,this.weapon.rotation.set(Math.PI*.48,0,.45),this.leftArm.shoulder.rotation.set(-1.2,te.lerp(-.95,1.15,c),.45),this.leftArm.forearm.rotation.set(-.25,0,0)):e.style==="twinCross"?(this.pelvis.rotation.set(.14,0,0),this.lowerSpine.rotation.set(.16,0,0),this.upperChest.rotation.set(.22,0,0),this.neck.rotation.set(-.22,0,0),this.rightArm.shoulder.rotation.set(-1.38,te.lerp(.95,-1.15,c),-.35),this.rightArm.forearm.rotation.set(-.18,0,0),this.leftArm.shoulder.rotation.set(-1.38,te.lerp(-.95,1.15,c),.35),this.leftArm.forearm.rotation.set(-.18,0,0),this.weapon.rotation.set(Math.PI*.48,0,.25),this.offhandWeapon.rotation.set(Math.PI*.48,0,-.25)):e.style==="spinFinisher"||e.style==="blueBrutal"?(this.body.rotation.y=Math.max(0,l)*Math.PI*2,this.pelvis.rotation.set(.12,.2,0),this.lowerSpine.rotation.set(.16,.15,0),this.upperChest.rotation.set(.22,.28,0),this.neck.rotation.set(-.15,-.25,0),this.rightArm.shoulder.rotation.set(-1.45,.4,-.98),this.rightArm.forearm.rotation.set(-.15,0,0),this.weapon.rotation.set(Math.PI*.5,0,-.2),this.leftArm.shoulder.rotation.set(-1.35,-.4,.98),this.leftArm.forearm.rotation.set(-.15,0,0)):e.style==="heavyCleave"||e.style==="redKiller"?(this.pelvis.rotation.set(te.lerp(-.14,.22,o),0,0),this.lowerSpine.rotation.set(te.lerp(-.18,.28,l),0,0),this.upperChest.rotation.set(te.lerp(-.24,.38,l),.12,0),this.neck.rotation.set(te.lerp(.18,-.26,l),0,0),this.rightArm.shoulder.rotation.set(te.lerp(-2.95,-.25,c),.1,-.15),this.rightArm.forearm.rotation.set(te.lerp(-.55,-.12,c),0,0),this.rightArm.hand.rotation.x=s,this.weapon.rotation.set(Math.PI*.46,0,0),this.leftArm.shoulder.rotation.set(te.lerp(-2.65,-.28,c),-.2,.15),this.leftArm.forearm.rotation.set(-.35,0,0)):e.style==="switchStrike"?(this.pelvis.rotation.set(.1,te.lerp(-.7,.72,o),0),this.lowerSpine.rotation.set(.14,te.lerp(-.35,.45,l),0),this.upperChest.rotation.set(.18,te.lerp(-.45,.55,l),0),this.rightArm.shoulder.rotation.set(-1.42,te.lerp(-1.25,1.4,c),-.4),this.rightArm.forearm.rotation.set(-.18,0,0),this.weapon.rotation.set(Math.PI*.5,0,-.2),this.leftArm.shoulder.rotation.set(-1.1,te.lerp(.8,-.8,c),.5)):e.style==="execution"&&(this.pelvis.rotation.set(.16,te.lerp(-.55,.5,o),0),this.lowerSpine.rotation.set(.18,te.lerp(-.25,.32,l),0),this.upperChest.rotation.set(.24,te.lerp(-.35,.45,l),0),this.neck.rotation.set(-.22,-(this.pelvis.rotation.y+this.upperChest.rotation.y)*.7,0),this.rightArm.shoulder.rotation.set(-1.52,te.lerp(-.35,.85,c),-.25),this.rightArm.forearm.rotation.set(te.lerp(-1.1,-.06,c),0,0),this.weapon.rotation.set(Math.PI*.52,0,0),this.leftArm.shoulder.rotation.set(-.65,-.35,.58))}_updateStatusVisuals(){if(this.hitFlashTimer>0)for(const e of this._iframeMaterials)e.emissive.setHex(14690352),e.emissiveIntensity=1;else if(this.attack&&this.attack.phase==="windup"&&this.attack.flashType==="blue"){const e=.65+.35*Math.sin(this.animTime*28);for(const t of this._iframeMaterials)t.emissive.setHex(35071),t.emissiveIntensity=.55*e;this._statusRingMat.color.setHex(39423),this._statusRingMat.opacity=.85*e,this._statusRing.scale.setScalar(1.35+e*.2),this._staggerCrest.visible=!1;return}else if(this.attack&&this.attack.phase==="windup"&&this.attack.flashType==="red"){const e=.65+.35*Math.sin(this.animTime*24);for(const t of this._iframeMaterials)t.emissive.setHex(16718372),t.emissiveIntensity=.6*e;this._statusRingMat.color.setHex(16718372),this._statusRingMat.opacity=.88*e,this._statusRing.scale.setScalar(1.4+e*.25),this._staggerCrest.visible=!1;return}else if(this.isInvulnerable&&this.isDodging){const e=this.dodgeTimer/this.dodgeDuration,t=Math.sin(e*Math.PI);for(const n of this._iframeMaterials)n.emissive.setHex(this.palette.iframeGlow),n.emissiveIntensity=.55+t*.65;this._statusRingMat.color.setHex(this.palette.iframeGlow),this._statusRingMat.opacity=t*.82,this._statusRing.scale.setScalar(.85+e*.75),this._staggerCrest.visible=!1;return}else if(this.isStaggered){const e=.5+.5*Math.sin(this.animTime*10);for(const t of this._iframeMaterials)t.emissive.setHex(this.palette.staggerColor),t.emissiveIntensity=.35+e*.45;this._statusRingMat.color.setHex(this.palette.staggerColor),this._statusRingMat.opacity=.6+e*.35,this._statusRing.scale.setScalar(1.25+e*.25),this._staggerCrest.visible=!0,this._staggerCrest.rotation.y=this.animTime*3.5,this._staggerCrest.position.y=1.45+Math.sin(this.animTime*6)*.08,this._staggerCrestMat.opacity=.8+e*.2;return}else for(const e of this._iframeMaterials)e.emissive.setHex(0),e.emissiveIntensity=0;this._statusRingMat.opacity=0,this._staggerCrest.visible=!1}clampToArena(e){const t=e-this.radius,n=this.root.position.x**2+this.root.position.z**2;if(n>t*t){const i=Math.sqrt(n);this.root.position.x=this.root.position.x/i*t,this.root.position.z=this.root.position.z/i*t}}resolveSeparation(e){const t=this.root.position.x-e.root.position.x,n=this.root.position.z-e.root.position.z,i=this.radius+e.radius+.35,s=t*t+n*n;if(s<i*i&&s>1e-5){const a=Math.sqrt(s),o=(i-a)*.5,l=t/a,c=n/a;this.root.position.x+=l*o,this.root.position.z+=c*o,e.root.position.x-=l*o,e.root.position.z-=c*o}}}const Ox=[{id:"kurogane",name:"KUROGANE, THE RAIN-FORGED",shortName:"KUROGANE",seal:"黒鉄",phase2Title:"PHASE II · ASHEN BLADE",phase2Sub:"CRIMSON INK AWAKENING",landmarkName:"Misty Courtyard Ruins",spawn:{x:0,z:-52},arenaCenter:{x:0,z:-48},arenaRadius:15,engageRadius:21,leashRadius:31,maxHp:280,maxPosture:130,scale:1.18,shoulderHalfWidth:.28,accent:14394171,eyeGlow:16761925,trailColor:14394171,phase2TrailColor:16732710,weaponArchetype:"odachi"},{id:"vermilion",name:"LADY VERMILION, LOTUS SPEARMAN",shortName:"LADY VERMILION",seal:"紅蓮",phase2Title:"PHASE II · CRIMSON LOTUS",phase2Sub:"PETALS OF THE WHIRLWIND",landmarkName:"Autumn Bamboo Crossing",spawn:{x:50,z:14},arenaCenter:{x:50,z:14},arenaRadius:14.5,engageRadius:20,leashRadius:30,maxHp:250,maxPosture:120,scale:1.07,shoulderHalfWidth:.22,accent:15086907,eyeGlow:16735844,trailColor:15086907,phase2TrailColor:16744512,weaponArchetype:"spear"},{id:"zenko",name:"MASTER ZENKŌ, MOUNTAIN HERMIT",shortName:"MASTER ZENKŌ",seal:"禅剛",phase2Title:"PHASE II · STONE LOTUS",phase2Sub:"UNSHAKABLE PEAK",landmarkName:"Shan Shui Mountain Summit",spawn:{x:-52,z:-12},arenaCenter:{x:-52,z:-12},arenaRadius:13.5,engageRadius:19,leashRadius:29,maxHp:320,maxPosture:150,scale:1.16,shoulderHalfWidth:.26,accent:12757080,eyeGlow:16769146,trailColor:12098638,phase2TrailColor:15235630,weaponArchetype:"staff"},{id:"kageyama",name:"KAGEYAMA, MIRAGE ASSASSIN",shortName:"KAGEYAMA",seal:"影山",phase2Title:"PHASE II · PHANTOM VEIL",phase2Sub:"BLADES OF THE SHADOW GORGE",landmarkName:"Shadow River Gorge",spawn:{x:-42,z:28},arenaCenter:{x:-42,z:28},arenaRadius:14,engageRadius:20,leashRadius:30,maxHp:240,maxPosture:115,scale:1.05,shoulderHalfWidth:.22,accent:4946175,eyeGlow:7387391,trailColor:4946175,phase2TrailColor:10178047,weaponArchetype:"sickles"}],kx=te.degToRad(-12),Hx=te.degToRad(58);class zx{constructor(e){this.baseFov=46,this.camera=new qt(this.baseFov,e,.1,240),this.isLockedOn=!1,this.targetFreeYaw=Math.PI,this.targetFreePitch=.26,this.freeYaw=Math.PI,this.freePitch=.26,this.lockNudgeX=0,this.lockNudgeY=0,this._orbitDir=new R(0,0,-1),this._currentPos=new R(0,4,28),this._currentLookAt=new R(0,1.5,20),this._tempToBoss=new R,this._tempRight=new R,this._tempDesiredPos=new R,this._tempDesiredLook=new R,this._shakeOffset=new R,this._up=new R(0,1,0),this.trauma=0,this.shakeTime=0,this.execZoomTimer=0,this.execZoomDuration=.65,this.creatorAngle=.35,this.initialized=!1}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}setLockedOn(e){if(this.isLockedOn!==e&&(this.isLockedOn=e,this.lockNudgeX=0,this.lockNudgeY=0,!e)){const t=Math.atan2(this._orbitDir.x,this._orbitDir.z);this.targetFreeYaw=t,this.freeYaw=t}}addOrbitDelta(e,t=0){if(this.isLockedOn){this.lockNudgeX=te.clamp(this.lockNudgeX+e*1.4,-.75,.75),this.lockNudgeY=te.clamp(this.lockNudgeY-t*1.1,-.45,.55);return}this.targetFreeYaw-=e,this.targetFreePitch=te.clamp(this.targetFreePitch+t,kx,Hx)}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}triggerExecutionZoom(e=.72){this.execZoomDuration=e,this.execZoomTimer=e}getPlanarBasis(){const e=new R;this.camera.getWorldDirection(e),e.y=0,e.lengthSq()<1e-4?e.set(0,0,-1):e.normalize();const t=new R().crossVectors(e,this._up).normalize();return{forward:e,right:t}}_applyCameraTransform(e){this.shakeTime+=e,this.trauma>0&&(this.trauma=Math.max(0,this.trauma-e*2.2));const n=.34*(this.trauma*this.trauma);this._shakeOffset.set((Math.sin(this.shakeTime*57.3)+Math.cos(this.shakeTime*89.1))*.5*n,(Math.cos(this.shakeTime*64.7)+Math.sin(this.shakeTime*103.5))*.5*n,Math.sin(this.shakeTime*48.2)*.35*n);let i=this.baseFov;if(this.execZoomTimer>0){this.execZoomTimer=Math.max(0,this.execZoomTimer-e);const s=this.execZoomTimer/this.execZoomDuration,a=Math.sin(s*Math.PI);i=this.baseFov-a*11.5}Math.abs(this.camera.fov-i)>.02&&(this.camera.fov=te.lerp(this.camera.fov,i,1-Math.exp(-14*e)),this.camera.updateProjectionMatrix()),this.camera.position.copy(this._currentPos).add(this._shakeOffset),this.camera.lookAt(this._currentLookAt.x+this._shakeOffset.x*.45,this._currentLookAt.y+this._shakeOffset.y*.45,this._currentLookAt.z)}updateShakeOnly(e){this._applyCameraTransform(e)}updateCreatorPreview(e,t){this.creatorAngle+=e*.55;const n=3.6,i=new R(t.x+Math.sin(this.creatorAngle)*n,t.y+1.55,t.z+Math.cos(this.creatorAngle)*n),s=new R(Math.cos(this.creatorAngle),0,-Math.sin(this.creatorAngle)),a=new R(t.x+s.x*.65,t.y+1.18,t.z+s.z*.65);this._currentPos.lerp(i,1-Math.exp(-8*e)),this._currentLookAt.lerp(a,1-Math.exp(-8*e)),this.camera.position.copy(this._currentPos),this.camera.lookAt(this._currentLookAt)}update(e,t,n=null){if(this.isLockedOn&&n){const s=1-Math.exp(-4.5*e);this.lockNudgeX=te.lerp(this.lockNudgeX,0,s),this.lockNudgeY=te.lerp(this.lockNudgeY,0,s),this._tempToBoss.subVectors(n,t),this._tempToBoss.y=0;const a=this._tempToBoss.length();if(a>.05?this._tempToBoss.divideScalar(a):this._tempToBoss.copy(this._orbitDir),!this.initialized)this._orbitDir.copy(this._tempToBoss);else{const d=1-Math.exp(-5.5*e);this._orbitDir.lerp(this._tempToBoss,d).normalize()}this._tempRight.crossVectors(this._orbitDir,this._up).normalize();const o=this.execZoomTimer>0?1.15:0,l=te.clamp(5.4+a*.16-o,4.1,7.6),c=te.clamp(2.55+a*.07-o*.3,2.1,3.65),h=1.1+this.lockNudgeX;this._tempDesiredPos.copy(t).addScaledVector(this._orbitDir,-l).addScaledVector(this._tempRight,h),this._tempDesiredPos.y=t.y+c+this.lockNudgeY;const u=te.clamp(.58-a*.012,.42,.6);this._tempDesiredLook.lerpVectors(t,n,u),this._tempDesiredLook.y=Math.max(t.y,n.y)+1.38}else{const s=1-Math.exp(-16*e);this.freeYaw+=(this.targetFreeYaw-this.freeYaw)*s,this.freePitch+=(this.targetFreePitch-this.freePitch)*s;const a=6.6,o=Math.cos(this.freePitch)*a,l=Math.sin(this.freePitch)*a+1.65,c=Math.sin(this.freeYaw),h=Math.cos(this.freeYaw);this._orbitDir.set(c,0,h),this._tempDesiredPos.set(t.x-c*o,t.y+l,t.z-h*o),this._tempDesiredLook.set(t.x+c*1.4,t.y+1.5,t.z+h*1.4)}const i=An(this._tempDesiredPos.x,this._tempDesiredPos.z)+1.2;if(this._tempDesiredPos.y<i&&(this._tempDesiredPos.y=i),!this.initialized)this._currentPos.copy(this._tempDesiredPos),this._currentLookAt.copy(this._tempDesiredLook),this.initialized=!0;else{const s=1-Math.exp(-8.5*e),a=1-Math.exp(-10.5*e);this._currentPos.lerp(this._tempDesiredPos,s),this._currentLookAt.lerp(this._tempDesiredLook,a)}this._applyCameraTransform(e)}}const Br=.18,Fr=.2,Or=.22;class Gx{constructor({canvas:e=null,onToggleStats:t=null,onToggleMute:n=null,onReset:i=null,onTogglePause:s=null,onToggleLockOn:a=null,onInteract:o=null,onToggleArmory:l=null,onConfirm:c=null,onPointerLockChange:h=null,onCanvasClick:u=null,onGamepadConnected:d=null,onInputModeChange:f=null}={}){this.canvas=e,this.keys=new Set,this.dodgeBuffer=0,this.lightBuffer=0,this.heavyBuffer=0,this.weaponSwitchBuffer=0,this._wheelCooldown=0,this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1,this.rmbGuardHeld=!1,this.keyGuardHeld=!1,this.gamepadGuarding=!1,this.guardHoldTime=0,this.spaceHeld=!1,this.spaceHoldTime=0,this._gpRbHeld=!1,this._gpRbHoldTime=0,this._gpRbHeavyFired=!1,this._gpBHeld=!1,this._gpBHoldTime=0,this.inputMode="keyboard",this.gamepadAxes={x:0,y:0},this.cameraOrbitDelta={x:0,y:0},this._prevGpButtons={},this.onToggleStats=t,this.onToggleMute=n,this.onReset=i,this.onTogglePause=s,this.onToggleLockOn=a,this.onInteract=o,this.onToggleArmory=l,this.onConfirm=c,this.onPointerLockChange=h,this.onCanvasClick=u,this.onGamepadConnected=d,this.onInputModeChange=f,this._onKeyDown=this._onKeyDown.bind(this),this._onKeyUp=this._onKeyUp.bind(this),this._onMouseDown=this._onMouseDown.bind(this),this._onMouseMove=this._onMouseMove.bind(this),this._onMouseUp=this._onMouseUp.bind(this),this._onWheel=this._onWheel.bind(this),this._onContextMenu=this._onContextMenu.bind(this),this._onBlur=this._onBlur.bind(this),this._onGamepadConnected=this._onGamepadConnected.bind(this),this._onPointerLockChange=this._onPointerLockChange.bind(this),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("mousemove",this._onMouseMove),window.addEventListener("mouseup",this._onMouseUp),window.addEventListener("blur",this._onBlur),window.addEventListener("gamepadconnected",this._onGamepadConnected),document.addEventListener("pointerlockchange",this._onPointerLockChange);const m=this.canvas||window;m.addEventListener("mousedown",this._onMouseDown),m.addEventListener("wheel",this._onWheel,{passive:!0}),m.addEventListener("contextmenu",this._onContextMenu),window.addEventListener("contextmenu",this._onContextMenu)}_setInputMode(e){this.inputMode!==e&&(this.inputMode=e,this.onInputModeChange&&this.onInputModeChange(e))}_onGamepadConnected(){this._setInputMode("gamepad"),this.onGamepadConnected&&this.onGamepadConnected()}isPointerLocked(){return!!(this.canvas&&document.pointerLockElement===this.canvas)}lockPointer(){if(!(!this.canvas||!this.canvas.requestPointerLock)&&document.pointerLockElement!==this.canvas)try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}unlockPointer(){if(!(!document.pointerLockElement||!document.exitPointerLock))try{document.exitPointerLock()}catch{}}_onPointerLockChange(){const e=this.isPointerLocked();e||(this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1,this.rmbGuardHeld=!1),this.onPointerLockChange&&this.onPointerLockChange(e)}_onKeyDown(e){this._setInputMode("keyboard");const t=e.code;t==="Escape"&&!e.repeat&&this.onTogglePause&&this.onTogglePause(),t==="Enter"&&!e.repeat&&this.onConfirm&&this.onConfirm(),t==="Space"&&!e.repeat&&(e.preventDefault(),this.spaceHeld=!0,this.spaceHoldTime=0,this.onConfirm&&this.onConfirm()),(t==="KeyF"||t==="KeyK")&&!e.repeat&&(this.heavyBuffer=.24),t==="KeyJ"&&!e.repeat&&(this.lightBuffer=.24),(t==="KeyQ"||t==="Digit1")&&!e.repeat&&(this.weaponSwitchBuffer=.22),t==="Tab"&&!e.repeat&&(e.preventDefault(),this.onToggleLockOn&&this.onToggleLockOn()),t==="KeyE"&&!e.repeat&&this.onInteract&&this.onInteract(),t==="KeyI"&&!e.repeat&&this.onToggleArmory&&this.onToggleArmory(),t==="KeyL"&&!e.repeat&&(this.keyGuardHeld=!0,this.guardHoldTime=0),t==="KeyP"&&!e.repeat&&this.onToggleStats&&this.onToggleStats(),t==="KeyM"&&!e.repeat&&this.onToggleMute&&this.onToggleMute(),t==="KeyR"&&!e.repeat&&this.onReset&&this.onReset(),this.keys.add(t)}_onKeyUp(e){const t=e.code;this.keys.delete(t),t==="Space"&&(this.spaceHeld&&this.spaceHoldTime<Or&&(this.dodgeBuffer=.18),this.spaceHeld=!1,this.spaceHoldTime=0),t==="KeyL"&&(this.keyGuardHeld=!1,this.isGuarding()||(this.guardHoldTime=0))}_onMouseDown(e){if(this._setInputMode("keyboard"),!(this.onCanvasClick&&this.onCanvasClick()))if(e.button===0){if(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")){this.heavyBuffer=.24;return}this.lmbHeld=!0,this.lmbHoldTime=0,this.lmbHeavyFired=!1}else e.button===1?(e.preventDefault(),this.onToggleLockOn&&this.onToggleLockOn()):e.button===2&&(e.preventDefault(),this.rmbGuardHeld=!0,this.guardHoldTime=0)}_onMouseMove(e){if(this.isPointerLocked()){const t=Math.max(-110,Math.min(110,e.movementX||0)),n=Math.max(-110,Math.min(110,e.movementY||0));this.cameraOrbitDelta.x+=t*.0026,this.cameraOrbitDelta.y+=n*.002;return}if(this.rmbGuardHeld){const t=Math.max(-80,Math.min(80,e.movementX||0)),n=Math.max(-80,Math.min(80,e.movementY||0));this.cameraOrbitDelta.x+=t*.0035,this.cameraOrbitDelta.y+=n*.0025}}_onMouseUp(e){e.button===0?(this.lmbHeld&&!this.lmbHeavyFired&&(this.lightBuffer=.24),this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1):e.button===2&&(this.rmbGuardHeld=!1,this.isGuarding()||(this.guardHoldTime=0))}_onWheel(e){this._setInputMode("keyboard"),Math.abs(e.deltaY)>4&&this._wheelCooldown<=0&&(this.weaponSwitchBuffer=.22,this._wheelCooldown=.22)}_onContextMenu(e){e.preventDefault()}_onBlur(){this.keys.clear(),this.clearBuffers(),this.lmbHeld=!1,this.lmbHoldTime=0,this.lmbHeavyFired=!1,this.rmbGuardHeld=!1,this.keyGuardHeld=!1,this.gamepadGuarding=!1,this.guardHoldTime=0,this.spaceHeld=!1,this.spaceHoldTime=0}_pollGamepad(e){if(!navigator.getGamepads)return;const t=navigator.getGamepads();let n=null;for(let m=0;m<t.length;m++)if(t[m]&&t[m].connected){n=t[m];break}if(!n){this.gamepadAxes.x=0,this.gamepadAxes.y=0,this.gamepadGuarding=!1,this._gpRbHeld=!1,this._gpBHeld=!1;return}const i=m=>{const _=n.buttons[m];return!!(_&&(_.pressed||_.value>.45))},s=m=>{const _=i(m),g=!!this._prevGpButtons[m];return this._prevGpButtons[m]=_,_&&!g?(this._setInputMode("gamepad"),!0):!1};let a=n.axes[0]||0,o=-(n.axes[1]||0);const l=Math.hypot(a,o);if(l<Br)a=0,o=0;else{const m=(l-Br)/(1-Br);a=a/l*Math.min(1,m),o=o/l*Math.min(1,m),this._setInputMode("gamepad")}this.gamepadAxes.x=a,this.gamepadAxes.y=o,s(2)&&(this.lightBuffer=.24);const c=i(5);c&&!this._gpRbHeld?(this._setInputMode("gamepad"),this._gpRbHeld=!0,this._gpRbHoldTime=0,this._gpRbHeavyFired=!1):c&&this._gpRbHeld?(this._gpRbHoldTime+=e,!this._gpRbHeavyFired&&this._gpRbHoldTime>=Fr&&(this._gpRbHeavyFired=!0,this.heavyBuffer=.24)):!c&&this._gpRbHeld&&(this._gpRbHeavyFired||(this.lightBuffer=.24),this._gpRbHeld=!1,this._gpRbHoldTime=0,this._gpRbHeavyFired=!1),(s(7)||s(3))&&(this.heavyBuffer=.24);const h=i(4);h&&!this.gamepadGuarding&&(this._setInputMode("gamepad"),this.guardHoldTime=0),this.gamepadGuarding=h,s(0)&&(this.onConfirm&&this.onConfirm(),this.dodgeBuffer=.18);const u=i(1);u&&!this._gpBHeld?(this._setInputMode("gamepad"),this._gpBHeld=!0,this._gpBHoldTime=0):u&&this._gpBHeld?this._gpBHoldTime+=e:!u&&this._gpBHeld&&(this._gpBHoldTime<Or&&(this.dodgeBuffer=.18),this._gpBHeld=!1,this._gpBHoldTime=0),(s(14)||s(15)||s(6))&&(this.weaponSwitchBuffer=.22),s(9)&&this.onTogglePause&&this.onTogglePause(),s(11)&&this.onToggleLockOn&&this.onToggleLockOn();const d=n.axes[2]||0,f=n.axes[3]||0;Math.hypot(d,f)>Br&&(this._setInputMode("gamepad"),this.cameraOrbitDelta.x+=d*.045,this.cameraOrbitDelta.y+=f*.025)}getHeavyChargeProgress(){return this.lmbHeld&&!this.lmbHeavyFired?Math.min(1,this.lmbHoldTime/Fr):this._gpRbHeld&&!this._gpRbHeavyFired?Math.min(1,this._gpRbHoldTime/Fr):0}consumeCameraOrbit(e){this.keys.has("KeyC")&&(this.cameraOrbitDelta.x-=e*1.9);const t={x:this.cameraOrbitDelta.x,y:this.cameraOrbitDelta.y};return this.cameraOrbitDelta.x=0,this.cameraOrbitDelta.y=0,t}getMoveAxes(){let e=this.gamepadAxes.x,t=this.gamepadAxes.y;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1);const n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,y:t}}isSprinting(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.spaceHeld&&this.spaceHoldTime>=Or||this._gpBHeld&&this._gpBHoldTime>=Or}isGuarding(){return this.rmbGuardHeld||this.keyGuardHeld||this.gamepadGuarding}consumeDodge(){return this.dodgeBuffer>0?(this.dodgeBuffer=0,!0):!1}consumeLightAttack(){return this.lightBuffer>0?(this.lightBuffer=0,!0):!1}consumeHeavyAttack(){return this.heavyBuffer>0?(this.heavyBuffer=0,!0):!1}consumeWeaponSwitch(){return this.weaponSwitchBuffer>0?(this.weaponSwitchBuffer=0,!0):!1}clearBuffers(){this.dodgeBuffer=0,this.lightBuffer=0,this.heavyBuffer=0,this.weaponSwitchBuffer=0}update(e){this._pollGamepad(e),this.lmbHeld&&(this.lmbHoldTime+=e,!this.lmbHeavyFired&&this.lmbHoldTime>=Fr&&(this.lmbHeavyFired=!0,this.heavyBuffer=.24)),this.spaceHeld&&(this.spaceHoldTime+=e),this.dodgeBuffer>0&&(this.dodgeBuffer=Math.max(0,this.dodgeBuffer-e)),this.lightBuffer>0&&(this.lightBuffer=Math.max(0,this.lightBuffer-e)),this.heavyBuffer>0&&(this.heavyBuffer=Math.max(0,this.heavyBuffer-e)),this.weaponSwitchBuffer>0&&(this.weaponSwitchBuffer=Math.max(0,this.weaponSwitchBuffer-e)),this._wheelCooldown>0&&(this._wheelCooldown=Math.max(0,this._wheelCooldown-e)),this.isGuarding()?this.guardHoldTime+=e:this.guardHoldTime=0}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("mousemove",this._onMouseMove),window.removeEventListener("mouseup",this._onMouseUp),window.removeEventListener("blur",this._onBlur),window.removeEventListener("gamepadconnected",this._onGamepadConnected),document.removeEventListener("pointerlockchange",this._onPointerLockChange),window.removeEventListener("contextmenu",this._onContextMenu);const e=this.canvas||window;e.removeEventListener("mousedown",this._onMouseDown),e.removeEventListener("wheel",this._onWheel),e.removeEventListener("contextmenu",this._onContextMenu)}}class Vx{constructor(){this.ctx=null,this.masterGain=null,this.sfxGain=null,this.musicGain=null,this.rainGain=null,this.noiseBuffer=null,this.muted=!1,this.unlocked=!1,this.volumes={master:.78,sfx:.85,music:.7},this._musicTimer=null,this._musicStep=0,this._musicPhase=1,this._musicActive=!1,this._onFirstGesture=this._onFirstGesture.bind(this),window.addEventListener("pointerdown",this._onFirstGesture,{passive:!0}),window.addEventListener("keydown",this._onFirstGesture,{passive:!0})}_onFirstGesture(){this.unlock()}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:this.volumes.master,this.masterGain.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.volumes.sfx,this.sfxGain.connect(this.masterGain),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.volumes.music,this.musicGain.connect(this.masterGain),this.noiseBuffer=this._createNoiseBuffer(2),this._startAmbientRain(),this.unlocked=!0,window.removeEventListener("pointerdown",this._onFirstGesture),window.removeEventListener("keydown",this._onFirstGesture))}_createNoiseBuffer(e){const t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;return n}_startAmbientRain(){if(!this.ctx||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=1150,t.Q.value=.55;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=2600,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.085,e.connect(t),t.connect(n),n.connect(this.rainGain),this.rainGain.connect(this.musicGain),e.start()}setVolumes({master:e,sfx:t,music:n}={}){if(typeof e=="number"&&(this.volumes.master=e),typeof t=="number"&&(this.volumes.sfx=t),typeof n=="number"&&(this.volumes.music=n),this.ctx&&this.masterGain){const i=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.volumes.master,i,.02),this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.volumes.sfx,i,.02),this.musicGain&&this.musicGain.gain.setTargetAtTime(this.volumes.music,i,.02)}}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:this.volumes.master,this.ctx.currentTime,.02),this.muted}playWhoosh(e=!1){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,n=e?.28:.16,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=e?2.4:3.2,s.frequency.setValueAtTime(e?320:640,t),s.frequency.exponentialRampToValueAtTime(e?1280:2150,t+n*.45),s.frequency.exponentialRampToValueAtTime(e?220:420,t+n);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(e?.34:.22,t+n*.28),a.gain.exponentialRampToValueAtTime(.001,t+n),i.connect(s),s.connect(a),a.connect(this.sfxGain),i.start(t,Math.random()*.8,n)}playSlashHit(e=!1){if(!this.unlocked||this.muted||!this.ctx)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(e?155:190,t),n.frequency.exponentialRampToValueAtTime(e?38:52,t+(e?.19:.12));const i=this.ctx.createGain();i.gain.setValueAtTime(e?.55:.38,t),i.gain.exponentialRampToValueAtTime(.001,t+(e?.21:.13)),n.connect(i),i.connect(this.sfxGain),n.start(t),n.stop(t+(e?.22:.14));const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(e?1600:2400,t),a.Q.value=1.4;const o=this.ctx.createGain();o.gain.setValueAtTime(e?.42:.28,t),o.gain.exponentialRampToValueAtTime(.001,t+(e?.14:.09)),s.connect(a),a.connect(o),o.connect(this.sfxGain),s.start(t,Math.random()*.8,.16)}playBlock(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime;[420,910,1480].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type=i===0?"square":"triangle",s.frequency.setValueAtTime(n*(.97+Math.random()*.06),e),s.frequency.exponentialRampToValueAtTime(n*.78,e+.11);const a=this.ctx.createGain();a.gain.setValueAtTime(.16/(i+1),e),a.gain.exponentialRampToValueAtTime(.001,e+.12);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=n,o.Q.value=3.5,s.connect(o),o.connect(a),a.connect(this.sfxGain),s.start(e),s.stop(e+.13)})}playDeflect(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime,t=[{freq:1380,amp:.24,decay:.36},{freq:2490,amp:.2,decay:.44},{freq:3820,amp:.16,decay:.32},{freq:5340,amp:.1,decay:.22}],n=.96+Math.random()*.08;t.forEach(o=>{const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(o.freq*n,e);const c=this.ctx.createGain();c.gain.setValueAtTime(o.amp,e),c.gain.exponentialRampToValueAtTime(8e-4,e+o.decay),l.connect(c),c.connect(this.sfxGain),l.start(e),l.stop(e+o.decay+.02)});const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=4200,s.Q.value=2.8;const a=this.ctx.createGain();a.gain.setValueAtTime(.35,e),a.gain.exponentialRampToValueAtTime(.001,e+.07),i.connect(s),s.connect(a),a.connect(this.sfxGain),i.start(e,Math.random()*.8,.08)}playPostureBreak(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime;[{freq:92,amp:.45,decay:1.15,type:"sine"},{freq:148,amp:.28,decay:.95,type:"triangle"},{freq:274,amp:.18,decay:.72,type:"sine"},{freq:618,amp:.14,decay:.52,type:"sine"},{freq:1840,amp:.12,decay:.26,type:"triangle"}].forEach(a=>{const o=this.ctx.createOscillator();o.type=a.type,o.frequency.setValueAtTime(a.freq,e),o.frequency.exponentialRampToValueAtTime(a.freq*.94,e+a.decay);const l=this.ctx.createGain();l.gain.setValueAtTime(a.amp,e),l.gain.exponentialRampToValueAtTime(8e-4,e+a.decay),o.connect(l),l.connect(this.sfxGain),o.start(e),o.stop(e+a.decay+.04)});const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.value=1800;const s=this.ctx.createGain();s.gain.setValueAtTime(.32,e),s.gain.exponentialRampToValueAtTime(.001,e+.25),n.connect(i),i.connect(s),s.connect(this.sfxGain),n.start(e,Math.random()*.5,.28)}playExecution(){this.playSlashHit(!0),this.playDeflect(),this.playPostureBreak()}playBlueFlash(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime;[{freq:1760,amp:.22,decay:.45},{freq:2637,amp:.18,decay:.52},{freq:3520,amp:.14,decay:.38},{freq:5274,amp:.09,decay:.24}].forEach(n=>{const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(n.freq,e),i.frequency.exponentialRampToValueAtTime(n.freq*1.018,e+n.decay);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(n.amp,e+.015),s.gain.exponentialRampToValueAtTime(8e-4,e+n.decay),i.connect(s),s.connect(this.sfxGain),i.start(e),i.stop(e+n.decay+.02)})}playRedFlash(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime;[74,111,149].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type=i===0?"sawtooth":"triangle",s.frequency.setValueAtTime(n*1.05,e),s.frequency.exponentialRampToValueAtTime(n*.88,e+.58);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(220,e),a.frequency.exponentialRampToValueAtTime(680,e+.18),a.frequency.exponentialRampToValueAtTime(160,e+.58),a.Q.value=3.2;const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(.32/(i+1),e+.08),o.gain.exponentialRampToValueAtTime(.001,e+.62),s.connect(a),a.connect(o),o.connect(this.sfxGain),s.start(e),s.stop(e+.64)})}playGhoststep(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(135,e),t.frequency.exponentialRampToValueAtTime(34,e+.38);const n=this.ctx.createGain();n.gain.setValueAtTime(.58,e),n.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.44);const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=2.6,s.frequency.setValueAtTime(3400,e),s.frequency.exponentialRampToValueAtTime(320,e+.34);const a=this.ctx.createGain();a.gain.setValueAtTime(.42,e),a.gain.exponentialRampToValueAtTime(.001,e+.36),i.connect(s),s.connect(a),a.connect(this.sfxGain),i.start(e,Math.random()*.5,.38);const o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(2093,e),o.frequency.exponentialRampToValueAtTime(1046,e+.32);const l=this.ctx.createGain();l.gain.setValueAtTime(.16,e),l.gain.exponentialRampToValueAtTime(.001,e+.34),o.connect(l),l.connect(this.sfxGain),o.start(e),o.stop(e+.36)}playPerfectDodge(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime;[{freq:1175,delay:0,decay:.32},{freq:1760,delay:.045,decay:.42}].forEach(n=>{const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(n.freq,e+n.delay);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,e+n.delay),s.gain.linearRampToValueAtTime(.24,e+n.delay+.012),s.gain.exponentialRampToValueAtTime(8e-4,e+n.delay+n.decay),i.connect(s),s.connect(this.sfxGain),i.start(e+n.delay),i.stop(e+n.delay+n.decay+.02)})}playWeaponSwitch(){if(!this.unlocked||this.muted||!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.value=6,n.frequency.setValueAtTime(1600,e),n.frequency.exponentialRampToValueAtTime(5800,e+.14);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.32,e+.03),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e,Math.random()*.5,.2);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(2960,e+.02),s.frequency.exponentialRampToValueAtTime(2820,e+.24);const a=this.ctx.createGain();a.gain.setValueAtTime(.16,e+.02),a.gain.exponentialRampToValueAtTime(8e-4,e+.26),s.connect(a),a.connect(this.sfxGain),s.start(e+.02),s.stop(e+.28)}playPhaseTransition(){if(!this.unlocked||this.muted||!this.ctx)return;this.playPostureBreak();const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(55,e),t.frequency.exponentialRampToValueAtTime(110,e+.75),t.frequency.exponentialRampToValueAtTime(48,e+1.4);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(180,e),n.frequency.exponentialRampToValueAtTime(720,e+.75),n.frequency.exponentialRampToValueAtTime(140,e+1.4);const i=this.ctx.createGain();i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.28,e+.65),i.gain.exponentialRampToValueAtTime(.001,e+1.45),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+1.5)}startProceduralMusic(){if(this._musicActive=!0,this._musicTimer)return;const e=()=>{if(!this._musicActive)return;this.unlocked&&!this.muted&&this.ctx&&this.ctx.state==="running"&&this._playTaikoStep(this._musicStep),this._musicStep=(this._musicStep+1)%8;const t=this._musicPhase>=2?320:410;this._musicTimer=window.setTimeout(e,t)};e()}stopProceduralMusic(){this._musicActive=!1,this._musicTimer&&(window.clearTimeout(this._musicTimer),this._musicTimer=null)}setMusicPhase(e){this._musicPhase=e>=2?2:1}_playTaikoStep(e){const t=this.ctx.currentTime,n=e===0||this._musicPhase>=2&&e===4;if(n||(e===3||e===6)){const s=this.ctx.createOscillator();s.type="sine";const a=n?76:62;s.frequency.setValueAtTime(a*1.45,t),s.frequency.exponentialRampToValueAtTime(a*.62,t+.22);const o=this.ctx.createGain(),l=n?this._musicPhase>=2?.18:.13:.08;o.gain.setValueAtTime(l,t),o.gain.exponentialRampToValueAtTime(.001,t+.28),s.connect(o),o.connect(this.musicGain),s.start(t),s.stop(t+.3)}if(this._musicPhase>=2&&(e===2||e===7)){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(1180,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.035,t),a.gain.exponentialRampToValueAtTime(8e-4,t+.045),s.connect(a),a.connect(this.musicGain),s.start(t),s.stop(t+.05)}}}const Wx=`attribute float aAge;
attribute float aSide;

varying float vAge;
varying float vSide;

void main() {
  vAge = aAge;
  vSide = aSide;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Xx=`uniform vec3 uCoreColor;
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
`;class pa{constructor(e,{edgeColor:t=15086136,maxSamples:n=28,lifetime:i=.22}={}){this.scene=e,this.maxSamples=n,this.lifetime=i,this.samples=[];const s=n*2;this.positions=new Float32Array(s*3),this.ages=new Float32Array(s),this.sides=new Float32Array(s);const a=[];for(let o=0;o<n-1;o++){const l=o*2,c=l+1,h=l+2,u=l+3;a.push(l,c,h,c,u,h)}this.geometry=new Lt,this.geometry.setAttribute("position",new Et(this.positions,3)),this.geometry.setAttribute("aAge",new Et(this.ages,1)),this.geometry.setAttribute("aSide",new Et(this.sides,1)),this.geometry.setIndex(a),this.geometry.setDrawRange(0,0),this.material=new fn({vertexShader:Wx,fragmentShader:Xx,uniforms:{uCoreColor:{value:new fe(395018)},uEdgeColor:{value:new fe(t)},uIntensity:{value:1}},transparent:!0,depthWrite:!1,side:Bt}),this.mesh=new z(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.scene.add(this.mesh)}addSample(e,t){this.samples.unshift({base:e.clone(),tip:t.clone(),age:0}),this.samples.length>this.maxSamples&&this.samples.pop()}clear(){this.samples.length=0,this.geometry.setDrawRange(0,0)}update(e,{emitting:t=!1,baseWorld:n=null,tipWorld:i=null,intensity:s=1}={}){this.material.uniforms.uIntensity.value=s;for(let o=this.samples.length-1;o>=0;o--)this.samples[o].age+=e,this.samples[o].age>=this.lifetime&&this.samples.splice(o,1);t&&n&&i&&this.addSample(n,i);const a=this.samples.length;if(a<2){this.geometry.setDrawRange(0,0);return}for(let o=0;o<a;o++){const l=this.samples[o],c=Math.min(1,l.age/this.lifetime),h=o*2;this.positions[h*3]=l.base.x,this.positions[h*3+1]=l.base.y,this.positions[h*3+2]=l.base.z,this.ages[h]=c,this.sides[h]=0,this.positions[(h+1)*3]=l.tip.x,this.positions[(h+1)*3+1]=l.tip.y,this.positions[(h+1)*3+2]=l.tip.z,this.ages[h+1]=c,this.sides[h+1]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aAge.needsUpdate=!0,this.geometry.attributes.aSide.needsUpdate=!0,this.geometry.setDrawRange(0,(a-1)*6)}}const rh=200,qx=8;class Yx{constructor(e){this.scene=e,this.particles=[],this.afterimages=[];const t=new Be(.032,.032,.24),n=new ua(.065,0);this.sparkMat=new xt({color:15113244,transparent:!0,opacity:1,depthWrite:!1}),this.inkDarkMat=new xt({color:526605,transparent:!0,opacity:.96,depthWrite:!1}),this.inkCrimsonMat=new xt({color:14229544,transparent:!0,opacity:.95,depthWrite:!1}),this.group=new Se,this.scene.add(this.group);for(let a=0;a<rh;a++){const o=a<rh*.5,l=o?this.sparkMat.clone():a%3===0?this.inkCrimsonMat.clone():this.inkDarkMat.clone(),c=new z(o?t:n,l);c.visible=!1,this.group.add(c),this.particles.push({mesh:c,mat:l,kind:o?"spark":"ink",active:!1,vel:new R,age:0,life:.35,gravity:o?14:11,baseScale:1})}this.flashLight=new eu(16763755,0,12,2),this.scene.add(this.flashLight),this.flashTimer=0,this.flashDuration=.14,this.flashMaxIntensity=0;const i=new bs(.24,.42,36);this.ringMat=new xt({color:14261030,transparent:!0,opacity:0,side:Bt,depthWrite:!1}),this.ringMesh=new z(i,this.ringMat),this.ringMesh.visible=!1,this.scene.add(this.ringMesh),this.ringTimer=0,this.ringDuration=.28,this.ringMaxScale=5.5;const s=new bs(.6,3.55,32,1,-Math.PI*.42,Math.PI*.84);this.redArcMat=new xt({color:15080484,transparent:!0,opacity:0,side:Bt,depthWrite:!1}),this.redArcMesh=new z(s,this.redArcMat),this.redArcMesh.rotation.x=-Math.PI/2,this.redArcMesh.visible=!1,this.scene.add(this.redArcMesh),this.redArcTimer=0,this.redArcDuration=.55,this._buildAfterimagePool()}_buildAfterimagePool(){const e=new ut(.11,.08,.65,8),t=new hn(.16,10,8),n=new Nt(.54,.22,14);for(let i=0;i<qx;i++){const s=new xt({color:34022,transparent:!0,opacity:0,depthWrite:!1}),a=new Se,o=new z(e,s);o.position.y=1.2;const l=new z(t,s);l.position.y=1.72;const c=new z(n,s);c.position.y=1.88,a.add(o,l,c),a.visible=!1,this.group.add(a),this.afterimages.push({root:a,mat:s,active:!1,age:0,life:.55})}}_spawn(e,t,n,i,s=1,a=null){for(let o=0;o<this.particles.length;o++){const l=this.particles[o];if(!l.active&&l.kind===e){l.active=!0,l.age=0,l.life=i,l.baseScale=s,l.vel.copy(n),l.mesh.position.copy(t),l.mesh.scale.setScalar(s),l.mesh.visible=!0,l.mat.opacity=1,a!==null&&l.mat.color.setHex(a);return}}}_triggerFlash(e,t,n,i=.14){this.flashLight.position.copy(e),this.flashLight.color.setHex(t),this.flashMaxIntensity=n,this.flashDuration=i,this.flashTimer=i}_triggerRing(e,t,n=4.5,i=.26,s=!1){this.ringMesh.position.copy(e),this.ringMat.color.setHex(t),this.ringMesh.visible=!0,this.ringMesh.scale.setScalar(.4),s?this.ringMesh.rotation.set(-Math.PI/2,0,0):this.ringMesh.rotation.set(Math.random()*.35,Math.random()*Math.PI,0),this.ringMaxScale=n,this.ringDuration=i,this.ringTimer=i}spawnInkHit(e,t,n=!1){const i=n?26:16,s=t.clone().normalize(),a=new R;for(let o=0;o<i;o++){a.set(s.x+(Math.random()-.5)*1.4,.35+Math.random()*.95,s.z+(Math.random()-.5)*1.4),a.normalize().multiplyScalar((n?5.5:4)+Math.random()*4.5);const l=(n?1.15:.85)+Math.random()*.75,c=o%3===0?13707312:723984;this._spawn("ink",e,a,.28+Math.random()*.22,l,c)}this._triggerFlash(e,13117487,n?7.5:4.2,.11)}spawnSparks(e,t,n=!1,i=null){const s=n?34:16,a=t.clone().normalize(),o=new R;for(let c=0;c<s;c++){o.set(a.x*.5+(Math.random()-.5)*2.1,.2+Math.random()*1.35,a.z*.5+(Math.random()-.5)*2.1),o.normalize().multiplyScalar((n?7.5:4.8)+Math.random()*6.5);const h=n?.95+Math.random()*.75:.65+Math.random()*.45,u=i!==null?c%3===0?16777215:i:n?c%3===0?16777215:16764762:15119452;this._spawn("spark",e,o,.22+Math.random()*.2,h,u)}const l=i!==null?i:n?16769162:16757575;this._triggerFlash(e,l,n?13:6.5,n?.16:.1),n&&this._triggerRing(e,l,4.8,.24,!1)}spawnPostureBreak(e,t=15217208){const n=new R(0,1,0);this.spawnSparks(e,n,!0),this.spawnInkHit(e,n,!0),this._triggerFlash(e,t,16,.24),this._triggerRing(new R(e.x,.18,e.z),t,8.5,.38,!0)}spawnBlueFlashTell(e){this._triggerFlash(e,3716863,15,.36),this._triggerRing(e,5032447,6.4,.38,!1),this.spawnSparks(e,new R(0,1,0),!1,5426431)}spawnRedFlashTell(e,t,n=.56){this.redArcMesh.position.set(e.x,.08,e.z),this.redArcMesh.rotation.set(-Math.PI/2,0,t-Math.PI/2),this.redArcMesh.visible=!0,this.redArcDuration=n,this.redArcTimer=n,this._triggerFlash(new R(e.x,1.8,e.z),16721456,16,n*.85)}spawnAfterimages(e,t,n,i=4){let s=0;for(let a=0;a<this.afterimages.length&&s<i;a++){const o=this.afterimages[a];if(!o.active){const l=s/Math.max(1,i-1);o.active=!0,o.age=0,o.life=.45+l*.18,o.root.position.lerpVectors(e,t,l*.85),o.root.rotation.y=n,o.root.visible=!0,o.mat.color.setHex(s%2===0?3716863:1452349),o.mat.opacity=.72,s++}}this._triggerFlash(t.clone().setY(1.2),5032447,14,.25),this._triggerRing(t.clone().setY(.16),5032447,6.2,.34,!0)}spawnPerfectDodgeBurst(e){const t=e.clone().setY(1.1);this.spawnSparks(t,new R(0,1,0),!0,16766830),this._triggerRing(e.clone().setY(.14),16766830,5.8,.32,!0)}update(e){const t=new R;for(let n=0;n<this.particles.length;n++){const i=this.particles[n];if(!i.active)continue;if(i.age+=e,i.age>=i.life){i.active=!1,i.mesh.visible=!1;continue}i.vel.y-=i.gravity*e,i.vel.multiplyScalar(1-1.8*e),i.mesh.position.addScaledVector(i.vel,e),i.mesh.position.y<.03&&(i.mesh.position.y=.03,i.vel.y*=-.3,i.vel.x*=.6,i.vel.z*=.6);const s=i.age/i.life;if(i.mat.opacity=1-s,i.kind==="spark"){t.copy(i.mesh.position).add(i.vel),i.mesh.lookAt(t);const a=.6+i.vel.length()*.12;i.mesh.scale.set(i.baseScale*(1-s*.5),i.baseScale*(1-s*.5),i.baseScale*a)}else i.mesh.rotation.x+=e*7,i.mesh.rotation.y+=e*5,i.mesh.scale.setScalar(i.baseScale*(1-s*.65))}for(let n=0;n<this.afterimages.length;n++){const i=this.afterimages[n];if(!i.active)continue;if(i.age+=e,i.age>=i.life){i.active=!1,i.root.visible=!1;continue}const s=i.age/i.life;i.mat.opacity=(1-s)*.72,i.root.scale.setScalar(1+s*.08)}if(this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-e);const n=this.flashTimer/this.flashDuration;this.flashLight.intensity=this.flashMaxIntensity*n*n}if(this.ringTimer>0){this.ringTimer=Math.max(0,this.ringTimer-e);const n=1-this.ringTimer/this.ringDuration,i=.4+n*this.ringMaxScale;this.ringMesh.scale.setScalar(i),this.ringMat.opacity=(1-n)*.88,this.ringTimer<=0&&(this.ringMesh.visible=!1)}if(this.redArcTimer>0){this.redArcTimer=Math.max(0,this.redArcTimer-e);const n=1-this.redArcTimer/this.redArcDuration,i=.55+.45*Math.sin(n*Math.PI*6);this.redArcMat.opacity=(1-n*.35)*i*.65,this.redArcMesh.scale.setScalar(.85+n*.22),this.redArcTimer<=0&&(this.redArcMesh.visible=!1)}}}const ah={kurogane:{p1:["bossNormal2_1","bossBlueBrutal1","bossNormal3_1","bossRedKiller"],p2:["bossP2Relentless1","bossP2Feint","bossNormal3_1","bossBlueBrutal1"],gapCloser:"bossDashSlash",engageRange:3.65},vermilion:{p1:["vermilionThrust1","vermilionBlue1","vermilionThrust1","vermilionRedDive"],p2:["vermilionP2Feint","vermilionBlue1","vermilionRedDive","vermilionThrust1"],gapCloser:"vermilionRedDive",engageRange:4.3},zenko:{p1:["zenkoSweep1","zenkoBlue1","zenkoSweep1","zenkoRedSlam"],p2:["zenkoP2Slam1","zenkoBlue1","zenkoSweep1","zenkoRedSlam"],gapCloser:"zenkoRedSlam",engageRange:3.85},kageyama:{p1:["kageSlash1","kageBlueCross","kageSlash1","kageRedHook"],p2:["kageP2Flank1","kageRedHook","kageBlueCross","kageSlash1"],gapCloser:"kageBlueCross",engageRange:3.55}};class Kx{constructor({boss:e,player:t,onStartAttack:n,onMirageDash:i=null}){this.boss=e,this.player=t,this.onStartAttack=n,this.onMirageDash=i,this.state="stalk",this.attackCooldown=1.35,this.strafeDir=1,this.strafeSwitchTimer=1.8,this.retreatTimer=0,this.deckIndex=0,this._diff=new R,this._moveDir=new R}setBoss(e){this.boss=e,this.reset()}reset(){this.state="stalk",this.attackCooldown=1.25,this.strafeDir=1,this.strafeSwitchTimer=1.8,this.retreatTimer=0,this.deckIndex=0}_getDeckConfig(){const e=this.boss&&this.boss.bossId?this.boss.bossId:"kurogane";return ah[e]||ah.kurogane}_pickNextPattern(){const e=this._getDeckConfig(),t=this.boss.phase>=2?e.p2:e.p1,n=t[this.deckIndex%t.length];return this.deckIndex+=1,n}update(e){const t=this.boss,n=this.player;if(!t||t.isDead||t.isStaggered||t.isTransitioning||t.hitstunTimer>0||t.attack||n.isDead)return null;const i=t.phase>=2,s=this._getDeckConfig();this._diff.subVectors(n.position,t.position).setY(0);const a=this._diff.length();if(this.attackCooldown=Math.max(0,this.attackCooldown-e),this.strafeSwitchTimer-=e,this.strafeSwitchTimer<=0&&(this.strafeDir*=-1,this.strafeSwitchTimer=(i?1:1.5)+Math.random()*1,t.bossId==="kageyama"&&a<5.5&&a>1.8&&this.onMirageDash&&this.onMirageDash(t,this.strafeDir)),this.retreatTimer>0&&(this.retreatTimer-=e,a<4.8&&a>.01)){const u=t.bossId==="vermilion"?1.15:.75;return this._moveDir.copy(this._diff).normalize().negate().multiplyScalar(u),this._moveDir}if(this.attackCooldown<=0&&a>5.4&&a<11.5)return this.onStartAttack(t,s.gapCloser),this.attackCooldown=(i?.95:1.35)+Math.random()*.4,null;if(this.attackCooldown<=0&&a<=s.engageRange){const u=this._pickNextPattern();return this.onStartAttack(t,u),this.attackCooldown=(i?.9:1.45)+Math.random()*(i?.42:.55),t.bossId==="vermilion"&&Math.random()<.55?this.retreatTimer=.58:!i&&Math.random()<.3&&(this.retreatTimer=.45),null}if(a>s.engageRange){this.state="approach";const u=t.bossId==="kageyama"||t.bossId==="vermilion"?1.2:1.05;return this._moveDir.copy(this._diff).normalize().multiplyScalar(i?u*1.1:u),this._moveDir}this.state="stalk";const o=a>.01?this._diff.x/a:0,l=a>.01?this._diff.z/a:1,c=t.bossId==="vermilion"?3.4:2.6,h=a<c-.5?-.45:a>c+.5?.45:0;return this._moveDir.set(-l*this.strafeDir*(i?.92:.74)+o*h,0,o*this.strafeDir*(i?.92:.74)+l*h),this._moveDir.lengthSq()>.001?(this._moveDir.normalize().multiplyScalar(i?.92:.76),this._moveDir):null}}const jx=.21,$x=.26,Zx=.28,Jx={twin1:{name:"twin1",style:"slashRightToLeft",windup:.1,activeEnd:.2,duration:.36,hpDamage:11,postureDamage:15,range:2.55,lungeSpeed:6.2,hitstop:.04,trauma:.18,isHeavy:!1,isExecution:!1,flashType:null},twin2:{name:"twin2",style:"slashLeftToRight",windup:.09,activeEnd:.19,duration:.35,hpDamage:12,postureDamage:16,range:2.6,lungeSpeed:6.5,hitstop:.04,trauma:.2,isHeavy:!1,isExecution:!1,flashType:null},twin3:{name:"twin3",style:"twinCross",windup:.11,activeEnd:.23,duration:.4,hpDamage:16,postureDamage:22,range:2.7,lungeSpeed:7,hitstop:.05,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null},twin4:{name:"twin4",style:"spinFinisher",windup:.14,activeEnd:.29,duration:.5,hpDamage:22,postureDamage:28,range:2.85,lungeSpeed:8,hitstop:.065,trauma:.36,isHeavy:!1,isExecution:!1,flashType:null},twinHeavy:{name:"twinHeavy",style:"twinCross",windup:.22,activeEnd:.35,duration:.58,hpDamage:22,postureDamage:38,range:2.9,lungeSpeed:8.2,hitstop:.075,trauma:.4,isHeavy:!0,isExecution:!1,flashType:null},odachi1:{name:"odachi1",style:"slashRightToLeft",windup:.2,activeEnd:.34,duration:.58,hpDamage:22,postureDamage:32,range:3.35,lungeSpeed:5.8,hitstop:.055,trauma:.32,isHeavy:!1,isExecution:!1,flashType:null},odachi2:{name:"odachi2",style:"slashLeftToRight",windup:.19,activeEnd:.33,duration:.58,hpDamage:25,postureDamage:36,range:3.4,lungeSpeed:6.2,hitstop:.06,trauma:.36,isHeavy:!1,isExecution:!1,flashType:null},odachi3:{name:"odachi3",style:"heavyCleave",windup:.26,activeEnd:.41,duration:.72,hpDamage:32,postureDamage:46,range:3.55,lungeSpeed:7.4,hitstop:.085,trauma:.5,isHeavy:!0,isExecution:!1,flashType:null},odachiHeavy:{name:"odachiHeavy",style:"heavyCleave",windup:.34,activeEnd:.48,duration:.78,hpDamage:36,postureDamage:62,range:3.65,lungeSpeed:8,hitstop:.095,trauma:.56,isHeavy:!0,isExecution:!1,flashType:null},spear1:{name:"spear1",style:"execution",windup:.13,activeEnd:.25,duration:.44,hpDamage:18,postureDamage:24,range:3.95,lungeSpeed:7,hitstop:.045,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null},spear2:{name:"spear2",style:"slashLeftToRight",windup:.14,activeEnd:.27,duration:.46,hpDamage:20,postureDamage:28,range:4.05,lungeSpeed:6.4,hitstop:.05,trauma:.28,isHeavy:!1,isExecution:!1,flashType:null},spear3:{name:"spear3",style:"spinFinisher",windup:.17,activeEnd:.32,duration:.56,hpDamage:27,postureDamage:38,range:4.2,lungeSpeed:8.4,hitstop:.07,trauma:.4,isHeavy:!1,isExecution:!1,flashType:null},spearHeavy:{name:"spearHeavy",style:"execution",windup:.26,activeEnd:.4,duration:.68,hpDamage:33,postureDamage:52,range:4.45,lungeSpeed:10.5,hitstop:.085,trauma:.5,isHeavy:!0,isExecution:!1,flashType:null},staff1:{name:"staff1",style:"slashRightToLeft",windup:.17,activeEnd:.31,duration:.52,hpDamage:20,postureDamage:34,range:3.45,lungeSpeed:5.6,hitstop:.055,trauma:.3,isHeavy:!1,isExecution:!1,flashType:null},staff2:{name:"staff2",style:"slashLeftToRight",windup:.16,activeEnd:.3,duration:.52,hpDamage:22,postureDamage:38,range:3.55,lungeSpeed:6,hitstop:.06,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null},staff3:{name:"staff3",style:"heavyCleave",windup:.24,activeEnd:.4,duration:.68,hpDamage:30,postureDamage:54,range:4.15,lungeSpeed:7,hitstop:.09,trauma:.52,isHeavy:!0,isExecution:!1,shockwaveOnActive:!0,flashType:null},staffHeavy:{name:"staffHeavy",style:"heavyCleave",windup:.3,activeEnd:.45,duration:.74,hpDamage:34,postureDamage:66,range:4.35,lungeSpeed:7.4,hitstop:.1,trauma:.6,isHeavy:!0,isExecution:!1,shockwaveOnActive:!0,flashType:null},sickle1:{name:"sickle1",style:"slashRightToLeft",windup:.08,activeEnd:.17,duration:.31,hpDamage:12,postureDamage:17,range:2.65,lungeSpeed:6.8,hitstop:.035,trauma:.18,isHeavy:!1,isExecution:!1,flashType:null},sickle2:{name:"sickle2",style:"slashLeftToRight",windup:.08,activeEnd:.17,duration:.31,hpDamage:13,postureDamage:18,range:2.7,lungeSpeed:7.2,hitstop:.035,trauma:.2,isHeavy:!1,isExecution:!1,flashType:null},sickle3:{name:"sickle3",style:"twinCross",windup:.09,activeEnd:.2,duration:.36,hpDamage:17,postureDamage:24,range:2.85,lungeSpeed:7.8,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null},sickle4:{name:"sickle4",style:"spinFinisher",windup:.12,activeEnd:.25,duration:.45,hpDamage:24,postureDamage:32,range:3,lungeSpeed:8.8,hitstop:.06,trauma:.36,isHeavy:!1,isExecution:!1,flashType:null},sickleHeavy:{name:"sickleHeavy",style:"twinCross",windup:.19,activeEnd:.32,duration:.54,hpDamage:25,postureDamage:42,range:3.1,lungeSpeed:9,hitstop:.07,trauma:.42,isHeavy:!0,isExecution:!1,flashType:null},switchStrike:{name:"switchStrike",style:"switchStrike",windup:.09,activeEnd:.21,duration:.4,hpDamage:18,postureDamage:28,range:3.15,lungeSpeed:8.6,hitstop:.06,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null},execution:{name:"execution",style:"execution",windup:.18,activeEnd:.36,duration:.68,hpDamage:78,postureDamage:0,range:3.7,lungeSpeed:9.5,hitstop:.13,trauma:.78,isHeavy:!0,isExecution:!0,flashType:null},bossDashSlash:{name:"bossDashSlash",style:"slashRightToLeft",windup:.42,activeEnd:.58,duration:.94,hpDamage:18,postureDamage:24,range:3.5,lungeSpeed:13.8,hitstop:.055,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},bossNormal2_1:{name:"bossNormal2_1",style:"slashRightToLeft",windup:.42,activeEnd:.54,duration:.7,hpDamage:14,postureDamage:20,range:3.15,lungeSpeed:5.8,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossNormal2_2"},bossNormal2_2:{name:"bossNormal2_2",style:"slashLeftToRight",windup:.32,activeEnd:.45,duration:.86,hpDamage:18,postureDamage:26,range:3.25,lungeSpeed:6.6,hitstop:.055,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},bossNormal3_1:{name:"bossNormal3_1",style:"slashRightToLeft",windup:.38,activeEnd:.5,duration:.64,hpDamage:12,postureDamage:18,range:3.1,lungeSpeed:5.6,hitstop:.04,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossNormal3_2"},bossNormal3_2:{name:"bossNormal3_2",style:"slashLeftToRight",windup:.26,activeEnd:.38,duration:.54,hpDamage:14,postureDamage:20,range:3.15,lungeSpeed:6.2,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossNormal3_3"},bossNormal3_3:{name:"bossNormal3_3",style:"heavyCleave",windup:.36,activeEnd:.5,duration:.92,hpDamage:22,postureDamage:32,range:3.35,lungeSpeed:7.4,hitstop:.08,trauma:.44,isHeavy:!0,isExecution:!1,flashType:null,nextAttack:null},bossBlueBrutal1:{name:"bossBlueBrutal1",style:"blueBrutal",windup:.54,activeEnd:.7,duration:.84,hpDamage:20,postureDamage:34,range:3.55,lungeSpeed:10.2,hitstop:.06,trauma:.38,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:"bossBlueBrutal2"},bossBlueBrutal2:{name:"bossBlueBrutal2",style:"blueBrutal",windup:.22,activeEnd:.36,duration:.84,hpDamage:22,postureDamage:36,range:3.55,lungeSpeed:8.8,hitstop:.075,trauma:.44,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},bossRedKiller:{name:"bossRedKiller",style:"redKiller",windup:.62,activeEnd:.78,duration:1.18,hpDamage:36,postureDamage:65,range:3.75,lungeSpeed:8.6,hitstop:.1,trauma:.62,isHeavy:!0,isExecution:!1,flashType:"red",nextAttack:null},bossP2Relentless1:{name:"bossP2Relentless1",style:"slashRightToLeft",windup:.32,activeEnd:.42,duration:.52,hpDamage:12,postureDamage:18,range:3.15,lungeSpeed:6.4,hitstop:.035,trauma:.22,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossP2Relentless2"},bossP2Relentless2:{name:"bossP2Relentless2",style:"slashLeftToRight",windup:.22,activeEnd:.32,duration:.42,hpDamage:13,postureDamage:20,range:3.2,lungeSpeed:6.8,hitstop:.035,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossP2Relentless3"},bossP2Relentless3:{name:"bossP2Relentless3",style:"slashRightToLeft",windup:.22,activeEnd:.33,duration:.46,hpDamage:15,postureDamage:22,range:3.25,lungeSpeed:7.2,hitstop:.04,trauma:.28,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossP2BlueFinisher"},bossP2BlueFinisher:{name:"bossP2BlueFinisher",style:"blueBrutal",windup:.48,activeEnd:.64,duration:.92,hpDamage:24,postureDamage:40,range:3.65,lungeSpeed:10.8,hitstop:.08,trauma:.48,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},bossP2Feint:{name:"bossP2Feint",style:"slashLeftToRight",windup:.26,activeEnd:.28,duration:.32,hpDamage:0,postureDamage:0,range:0,lungeSpeed:4.5,hitstop:0,trauma:0,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"bossRedKiller"},vermilionThrust1:{name:"vermilionThrust1",style:"execution",windup:.34,activeEnd:.46,duration:.64,hpDamage:14,postureDamage:20,range:4.1,lungeSpeed:7.4,hitstop:.045,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"vermilionThrust2"},vermilionThrust2:{name:"vermilionThrust2",style:"slashLeftToRight",windup:.28,activeEnd:.4,duration:.74,hpDamage:16,postureDamage:24,range:4.15,lungeSpeed:6.8,hitstop:.05,trauma:.3,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},vermilionBlue1:{name:"vermilionBlue1",style:"blueBrutal",windup:.48,activeEnd:.62,duration:.74,hpDamage:18,postureDamage:30,range:4.35,lungeSpeed:10.6,hitstop:.055,trauma:.35,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:"vermilionBlue2"},vermilionBlue2:{name:"vermilionBlue2",style:"execution",windup:.2,activeEnd:.34,duration:.78,hpDamage:20,postureDamage:34,range:4.45,lungeSpeed:11.4,hitstop:.07,trauma:.42,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},vermilionRedDive:{name:"vermilionRedDive",style:"redKiller",windup:.58,activeEnd:.74,duration:1.12,hpDamage:34,postureDamage:62,range:4.65,lungeSpeed:13.2,hitstop:.095,trauma:.58,isHeavy:!0,isExecution:!1,flashType:"red",nextAttack:null},vermilionP2Feint:{name:"vermilionP2Feint",style:"slashRightToLeft",windup:.22,activeEnd:.24,duration:.28,hpDamage:0,postureDamage:0,range:0,lungeSpeed:5.5,hitstop:0,trauma:0,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"vermilionBlue1"},zenkoSweep1:{name:"zenkoSweep1",style:"slashRightToLeft",windup:.44,activeEnd:.58,duration:.8,hpDamage:18,postureDamage:28,range:3.7,lungeSpeed:5.2,hitstop:.055,trauma:.34,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"zenkoSweep2"},zenkoSweep2:{name:"zenkoSweep2",style:"slashLeftToRight",windup:.36,activeEnd:.5,duration:.9,hpDamage:20,postureDamage:32,range:3.75,lungeSpeed:5.6,hitstop:.065,trauma:.38,isHeavy:!0,isExecution:!1,flashType:null,nextAttack:null},zenkoBlue1:{name:"zenkoBlue1",style:"slashRightToLeft",windup:.32,activeEnd:.42,duration:.52,hpDamage:12,postureDamage:20,range:3.6,lungeSpeed:5.8,hitstop:.04,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"zenkoBlue2"},zenkoBlue2:{name:"zenkoBlue2",style:"blueBrutal",windup:.46,activeEnd:.62,duration:.92,hpDamage:24,postureDamage:40,range:3.85,lungeSpeed:8.6,hitstop:.075,trauma:.46,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},zenkoRedSlam:{name:"zenkoRedSlam",style:"redKiller",windup:.68,activeEnd:.84,duration:1.28,hpDamage:40,postureDamage:72,range:4.35,lungeSpeed:6.2,hitstop:.11,trauma:.68,isHeavy:!0,isExecution:!1,flashType:"red",shockwaveOnActive:!0,nextAttack:null},zenkoP2Slam1:{name:"zenkoP2Slam1",style:"heavyCleave",windup:.46,activeEnd:.6,duration:.82,hpDamage:24,postureDamage:38,range:4.1,lungeSpeed:5.8,hitstop:.08,trauma:.5,isHeavy:!0,isExecution:!1,flashType:null,shockwaveOnActive:!0,nextAttack:"zenkoRedSlam"},kageSlash1:{name:"kageSlash1",style:"twinCross",windup:.3,activeEnd:.42,duration:.56,hpDamage:13,postureDamage:18,range:3.15,lungeSpeed:7.4,hitstop:.04,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"kageSlash2"},kageSlash2:{name:"kageSlash2",style:"slashLeftToRight",windup:.24,activeEnd:.36,duration:.64,hpDamage:15,postureDamage:22,range:3.2,lungeSpeed:7.8,hitstop:.045,trauma:.28,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:null},kageBlueCross:{name:"kageBlueCross",style:"blueBrutal",windup:.46,activeEnd:.62,duration:.88,hpDamage:22,postureDamage:36,range:3.7,lungeSpeed:12.2,hitstop:.07,trauma:.42,isHeavy:!0,isExecution:!1,flashType:"blue",nextAttack:null},kageRedHook:{name:"kageRedHook",style:"redKiller",windup:.6,activeEnd:.76,duration:1.14,hpDamage:35,postureDamage:62,range:3.85,lungeSpeed:9.4,hitstop:.095,trauma:.58,isHeavy:!0,isExecution:!1,flashType:"red",nextAttack:null},kageP2Flank1:{name:"kageP2Flank1",style:"twinCross",windup:.24,activeEnd:.34,duration:.44,hpDamage:13,postureDamage:20,range:3.25,lungeSpeed:8.6,hitstop:.035,trauma:.24,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"kageP2Flank2"},kageP2Flank2:{name:"kageP2Flank2",style:"slashRightToLeft",windup:.2,activeEnd:.3,duration:.42,hpDamage:14,postureDamage:22,range:3.3,lungeSpeed:8.8,hitstop:.035,trauma:.26,isHeavy:!1,isExecution:!1,flashType:null,nextAttack:"kageBlueCross"}};class Qx{constructor({player:e,boss:t,inventory:n=null,audio:i,impactVfx:s,camera:a,onCallout:o=null,onWeaponChange:l=null,onSwitchStrike:c=null,onPhase2:h=null,onDuelEnd:u=null,onBossDefeated:d=null}){this.player=e,this.boss=t,this.inventory=n,this.audio=i,this.impactVfx=s,this.camera=a,this.onCallout=o,this.onWeaponChange=l,this.onSwitchStrike=c,this.onPhase2=h,this.onDuelEnd=u,this.onBossDefeated=d,this.isOpenWorld=!0,this.hitstopTimer=0,this.slowMoTimer=0,this.slowMoScale=1,this.playerComboStep=0,this.comboResetTimer=0,this.duelEnded=!1,this._phase2BurstDone=!1,this.stats=this._createEmptyStats(),this.bossAI=new Kx({boss:this.boss,player:this.player,onStartAttack:(f,m)=>this._startAttack(f,m),onMirageDash:(f,m)=>{const _=f.position.clone(),g=Math.cos(f.facingYaw)*m,p=-Math.sin(f.facingYaw)*m,v=_.clone().add(new R(g*3.2,0,p*3.2));$o(v,f.radius),this.impactVfx.spawnAfterimages(_,v,f.facingYaw,3),f.position.copy(v),this.audio.playWhoosh(!1)}}),this._tempDiff=new R,this._tempHitPos=new R}_createEmptyStats(){return{duelTime:0,deflects:0,ghoststeps:0,perfectDodges:0,switchStrikes:0,executions:0,damageTaken:0}}setActiveBoss(e){this.boss!==e&&(this.boss=e,this._phase2BurstDone=e?e.phase>=2:!1,this.bossAI.setBoss(e))}reset(){this.hitstopTimer=0,this.slowMoTimer=0,this.slowMoScale=1,this.playerComboStep=0,this.comboResetTimer=0,this.duelEnded=!1,this._phase2BurstDone=!1,this.stats=this._createEmptyStats(),this.bossAI.reset(),this.onWeaponChange&&this.onWeaponChange(this.player.weaponType)}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}triggerSlowMo(e,t){this.slowMoScale=e,this.slowMoTimer=Math.max(this.slowMoTimer,t)}tickTimeScale(e){return this.slowMoTimer>0?(this.slowMoTimer=Math.max(0,this.slowMoTimer-e),this.slowMoTimer<=0&&(this.slowMoScale=1),this.slowMoScale):1}_emitCallout(e,t="neutral"){this.onCallout&&this.onCallout(e,t)}_pushPlayerBackSafely(e=5.4,t=14.5){const n=new R().subVectors(this.player.position,this.boss.position).setY(0),i=n.length();if(i<e){const s=i>.01?n.divideScalar(i):new R(0,0,1);this.player.attack=null,this.player.velocity.addScaledVector(s,t),this.player.position.addScaledVector(s,Math.max(0,e-i)*.72)}}_checkPhase2Trigger(){const e=this.boss;e.phase>=2||e.isDead||e.isTransitioning||(e.hp<=e.maxHp*.5||this.stats.executions>=1)&&(e.phase=2,e.isTransitioning=!0,e.transitionTimer=e.transitionDuration,e.isStaggered=!1,e.staggerTimer=0,e.attack=null,e.hitstunTimer=0,e.posture=e.maxPosture,this._phase2BurstDone=!1,this._pushPlayerBackSafely(5.2,13),this.impactVfx.spawnPostureBreak(e.getCenterWorld(new R),14394171),this.audio.playPostureBreak(),this.camera.addTrauma(.55))}updatePhaseTransition(e){const t=this.boss;if(!t.isTransitioning)return;t.transitionTimer-=e;const n=t.transitionDuration-t.transitionTimer;!this._phase2BurstDone&&n>=.72&&(this._phase2BurstDone=!0,this._pushPlayerBackSafely(5.6,15),this.impactVfx.spawnPostureBreak(t.getCenterWorld(new R),16730660),this.audio.playPhaseTransition(),this.camera.addTrauma(.78),this.onPhase2&&this.onPhase2(t)),t.transitionTimer<=0&&(t.isTransitioning=!1,t.transitionTimer=0,this.bossAI.attackCooldown=.22)}_startAttack(e,t){const n=Jx[t];if(!n)return!1;if(e.isGuarding=!1,e.attack={...n,timer:0,phase:"windup",hasHit:!1,whooshPlayed:!1,tellTriggered:!1},n.flashType==="blue"&&!e.attack.tellTriggered){e.attack.tellTriggered=!0;const i=e.getBladeTipWorld(new R);this.impactVfx.spawnBlueFlashTell(i),this.audio.playBlueFlash()}else n.flashType==="red"&&!e.attack.tellTriggered&&(e.attack.tellTriggered=!0,this.impactVfx.spawnRedFlashTell(e.position,e.facingYaw,n.windup),this.audio.playRedFlash());return!0}handlePlayerInput(e,t){const n=this.player,i=this.boss;if(this.duelEnded||(this.stats.duelTime+=t),n.isDead||n.isStaggered||n.hitstunTimer>0){n.isGuarding=!1;return}if(this.comboResetTimer>0&&(this.comboResetTimer=Math.max(0,this.comboResetTimer-t),this.comboResetTimer===0&&(this.playerComboStep=0)),e.consumeWeaponSwitch()){const d=!!(n.attack&&!n.attack.isExecution&&(n.attack.phase==="active"||n.attack.phase==="recovery")),f=this.inventory?this.inventory.toggleActiveSlot():n.weaponType==="twinBlades"?"odachi":"twinBlades",m=this.inventory?this.inventory.getUpgradeLevel(f):0;if(n.setWeapon(f,m),this.audio.playWeaponSwitch(),this.onWeaponChange&&this.onWeaponChange(f),d){const _=n.classModifiers?n.classModifiers.recoveryMult:1,g=f==="shadowSickles"?1.25:1;n.posture=Math.min(n.maxPosture,n.posture+n.maxPosture*.25*_*g),this.stats.switchStrikes+=1,this.playerComboStep=1,this.comboResetTimer=.95,this._startAttack(n,"switchStrike"),this.onSwitchStrike&&this.onSwitchStrike(),this._emitCallout("SWITCH-STRIKE","gold");return}}!n.isDodging&&!n.attack?(n.isGuarding=e.isGuarding(),n.guardHoldTime=e.guardHoldTime):n.isGuarding=!1;const s=!n.isDodging&&!n.attack,a=n.attack&&!n.attack.isExecution&&n.attack.phase==="recovery"&&n.attack.timer>=n.attack.activeEnd+.025;if(!s&&!a)return;const o=e.consumeLightAttack(),l=!o&&e.consumeHeavyAttack();if(!o&&!l)return;const c=n.position.distanceTo(i.position);if(i.isStaggered&&!i.isDead&&!i.isTransitioning&&c<=3.6){n.faceTarget(i.position,1,100),this._startAttack(n,"execution"),this.playerComboStep=0,this.camera.triggerExecutionZoom(.75),this._emitCallout("EXECUTION","crimson");return}const h={twinBlades:{prefix:"twin",steps:4,heavy:"twinHeavy"},odachi:{prefix:"odachi",steps:3,heavy:"odachiHeavy"},lotusSpear:{prefix:"spear",steps:3,heavy:"spearHeavy"},ironStaff:{prefix:"staff",steps:3,heavy:"staffHeavy"},shadowSickles:{prefix:"sickle",steps:4,heavy:"sickleHeavy"}},u=h[n.weaponType]||h.twinBlades;if(o){const d=this.playerComboStep%u.steps+1;this.playerComboStep=d,this.comboResetTimer=.95,this._startAttack(n,`${u.prefix}${d}`)}else l&&(this.playerComboStep=0,this.comboResetTimer=0,this._startAttack(n,u.heavy))}updateBossAI(e){return this.bossAI.update(e)}updateAttacks(e){this.updatePhaseTransition(e),this._tickFighterAttack(this.player,this.boss,e),this._tickFighterAttack(this.boss,this.player,e)}_tickFighterAttack(e,t,n){const i=e.attack;if(i)if(i.timer+=n,i.timer<i.windup)i.phase="windup";else if(i.timer<i.activeEnd)i.phase="active",i.whooshPlayed||(i.whooshPlayed=!0,this.audio.playWhoosh(i.isHeavy),i.shockwaveOnActive&&(this.impactVfx.spawnPostureBreak(e.position.clone().setY(.25),1580068),this.camera.addTrauma(.42))),!i.hasHit&&i.range>0&&this._checkHit(e,t,i);else if(i.timer<i.duration)i.phase="recovery";else{const s=i.nextAttack;e.attack=null,s&&!e.isStaggered&&!e.isDead&&!e.isTransitioning&&!t.isDead&&this._startAttack(e,s)}}_triggerGhoststep(e,t,n){n.hasHit=!0,e.attack=null;const i=t.position.clone(),s=Math.sin(e.facingYaw),a=Math.cos(e.facingYaw),o=new R(e.position.x-s*2.15,0,e.position.z-a*2.15);$o(o,t.radius),this.impactVfx.spawnAfterimages(i,o,t.facingYaw,4),t.position.copy(o),t.facingYaw=Math.atan2(e.position.x-t.position.x,e.position.z-t.position.z),t.posture=Math.min(t.maxPosture,t.posture+18);const l=t.classModifiers?t.classModifiers.deflectPostureMult:1,c=t.weaponType==="twinBlades"?1.2:1;e.posture=Math.max(0,e.posture-Math.round(48*l*c)),e.postureRegenDelay=2.6,e.hitstunTimer=.95,this.stats.ghoststeps+=1,this.triggerSlowMo(.22,.45),this.audio.playGhoststep(),this.camera.addTrauma(.55),this._emitCallout("GHOSTSTEP","blue"),e.posture<=0&&this._triggerPostureBreak(e)}_checkHit(e,t,n){if(t.isDead||t.isTransitioning)return;this._tempDiff.subVectors(t.position,e.position).setY(0);const i=this._tempDiff.length();if(i>n.range)return;const s=Math.sin(e.facingYaw),a=Math.cos(e.facingYaw),o=i>.001?this._tempDiff.x/i:s,l=i>.001?this._tempDiff.z/i:a;if(s*o+a*l<.2)return;n.hasHit=!0,this._tempHitPos.lerpVectors(e.getBladeTipWorld(new R),t.getCenterWorld(new R),.55);const h=new R(o,.25,l).normalize();if(t.isInvulnerable&&!n.isExecution){if(t.role==="player"&&n.flashType==="red"&&t.dodgeTimer<=Zx){const m=t.classModifiers?t.classModifiers.recoveryMult:1,_=t.weaponType==="shadowSickles"?1.25:1;t.posture=Math.min(t.maxPosture,t.posture+t.maxPosture*.35*m*_),this.stats.perfectDodges+=1,this.triggerSlowMo(.3,.35),this.impactVfx.spawnPerfectDodgeBurst(t.position),this.audio.playPerfectDodge(),this.camera.addTrauma(.35),this._emitCallout("PERFECT DODGE","gold")}else t.role==="player"&&this._emitCallout("EVADE","neutral");return}if(t.isGuarding&&!n.isExecution){if(n.flashType==="red"){const g=Math.round(n.hpDamage*.85);t.hp=Math.max(0,t.hp-g),t.role==="player"&&(this.stats.damageTaken+=g),t.hitFlashTimer=.18,t.velocity.addScaledVector(h,6.2),this.impactVfx.spawnInkHit(this._tempHitPos,h,!0),this.audio.playSlashHit(!0),this._triggerPostureBreak(t),this._emitCallout("GUARD SHATTERED","crimson"),t.hp<=0&&this._triggerDeath(t);return}if(t.role==="player"&&n.flashType==="blue"&&t.guardHoldTime<=$x){this._triggerGhoststep(e,t,n);return}if(t.guardHoldTime<=jx){t.role==="player"&&(this.stats.deflects+=1),t.deflectAnimTimer=.22;const g=t.classModifiers?t.classModifiers.deflectPostureMult:1;t.posture=Math.min(t.maxPosture,t.posture+10),e.posture=Math.max(0,e.posture-Math.round((n.isHeavy?42:30)*g)),e.postureRegenDelay=2.2,this.impactVfx.spawnSparks(this._tempHitPos,h.clone().negate(),!0),this.audio.playDeflect(),this.triggerHitstop(.085),this.camera.addTrauma(.46),this._emitCallout("DEFLECT","gold"),e.posture<=0&&this._triggerPostureBreak(e);return}const _=Math.max(1,Math.round(n.hpDamage*.15));t.hp=Math.max(0,t.hp-_),t.role==="player"&&(this.stats.damageTaken+=_),t.posture=Math.max(0,t.posture-n.postureDamage*.85),t.postureRegenDelay=1.8,this.impactVfx.spawnSparks(this._tempHitPos,h,!1),this.audio.playBlock(),this.triggerHitstop(.045),this.camera.addTrauma(.22),t.posture<=0?this._triggerPostureBreak(t):t.hp<=0&&this._triggerDeath(t);return}const u=e.role==="player"&&this.inventory?this.inventory.getDamageMultiplier(e.weaponType):1,d=e.role==="player"&&this.inventory?this.inventory.getPostureMultiplier(e.weaponType):1,f=Math.round(n.hpDamage*u);if(t.hp=Math.max(0,t.hp-f),t.role==="player"&&(this.stats.damageTaken+=f),t.hitFlashTimer=.12,t.postureRegenDelay=2.1,n.isExecution)this.stats.executions+=1,t.isStaggered=!1,t.staggerTimer=0,t.posture=t.maxPosture,t.hitstunTimer=.45,t.velocity.addScaledVector(h,6.5),this.impactVfx.spawnPostureBreak(this._tempHitPos,15217208),this.audio.playExecution(),this.triggerHitstop(.13),this.camera.addTrauma(.8);else{const m=e.role==="player"&&(n.isHeavy||e.weaponType==="odachi"||e.weaponType==="ironStaff")&&e.classModifiers?e.classModifiers.heavyStaggerMult:1;t.posture=Math.max(0,t.posture-Math.round(n.postureDamage*m*d)),!(t.role==="boss"&&t.attack&&(t.attack.isHeavy||t.attack.flashType!==null))&&!t.isStaggered&&(t.hitstunTimer=n.isHeavy?.28:.16,t.role==="player"&&(t.attack=null)),t.velocity.addScaledVector(h,n.isHeavy?4.5:2.6),this.impactVfx.spawnInkHit(this._tempHitPos,h,n.isHeavy),this.audio.playSlashHit(n.isHeavy),this.triggerHitstop(n.hitstop),this.camera.addTrauma(n.trauma),t.posture<=0&&!t.isStaggered&&t.hp>0&&this._triggerPostureBreak(t)}t.hp<=0?this._triggerDeath(t):t.role==="boss"&&this._checkPhase2Trigger()}_triggerPostureBreak(e){e.posture=0,e.isStaggered=!0,e.staggerTimer=e.staggerDuration,e.attack=null,e.isGuarding=!1,e.hitstunTimer=0;const t=e.getCenterWorld(new R);this.impactVfx.spawnPostureBreak(t,e.role==="boss"?16758853:15217208),this.audio.playPostureBreak(),this.triggerHitstop(.13),this.camera.addTrauma(.72),this._emitCallout(e.role==="boss"?"POSTURE BROKEN — EXECUTE":"GUARD BROKEN",e.role==="boss"?"gold":"crimson")}_triggerDeath(e){if(e.isDead)return;e.hp=0,e.isDead=!0,e.isStaggered=!1,e.attack=null,e.isGuarding=!1;const t=e.role==="boss";if(t&&(this.triggerSlowMo(.18,this.isOpenWorld?.9:1.2),this.audio.playExecution(),this.camera.addTrauma(.85),this.isOpenWorld&&this.onBossDefeated)){this.onBossDefeated(e,{...this.stats});return}this.duelEnded||(this.duelEnded=!0,this.onDuelEnd&&this.onDuelEnd(t?"victory":"defeat",{...this.stats}))}}function uu(r){const e=Math.floor(r/60),t=Math.floor(r%60),n=Math.floor(r*10%10);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}.${n}`}class ev{constructor(){this.bossHud=document.getElementById("boss-hud"),this.bossNameEl=document.getElementById("boss-name-label"),this.bossSealEl=document.getElementById("boss-seal-stamp"),this.bossHpFill=document.getElementById("boss-hp-fill"),this.bossHpTrail=document.getElementById("boss-hp-trail"),this.bossPostureFill=document.getElementById("boss-posture-fill"),this.bossPostureTrail=document.getElementById("boss-posture-trail"),this.bossStatus=document.getElementById("boss-status"),this.pip1=document.getElementById("boss-pip-1"),this.pip2=document.getElementById("boss-pip-2"),this.phaseBanner=document.getElementById("phase-banner"),this.phaseBannerTitle=document.getElementById("phase-banner-title"),this.phaseBannerSub=document.getElementById("phase-banner-sub"),this.playerHud=document.getElementById("player-hud"),this.playerHpFill=document.getElementById("player-hp-fill"),this.playerHpTrail=document.getElementById("player-hp-trail"),this.playerPostureFill=document.getElementById("player-posture-fill"),this.playerPostureTrail=document.getElementById("player-posture-trail"),this.playerStatus=document.getElementById("player-status"),this.weaponBadge=document.getElementById("weapon-badge"),this.weaponName=document.getElementById("weapon-name"),this.timerEl=document.getElementById("duel-timer"),this.statDeflects=document.getElementById("counter-deflects"),this.statGhoststeps=document.getElementById("counter-ghoststeps"),this.statPerfectDodges=document.getElementById("counter-pdodges"),this.calloutEl=document.getElementById("combat-callout"),this._bossHpTrailPct=100,this._bossPostureTrailPct=100,this._playerHpTrailPct=100,this._playerPostureTrailPct=100,this._calloutTimer=0,this._phaseBannerTimer=0,this._switchFlashTimer=0}setVisible(e){[this.bossHud,this.playerHud,document.getElementById("style-tracker"),document.getElementById("controls-hint")].forEach(n=>{n&&n.classList.toggle("hud-hidden",!e)})}reset(){this._bossHpTrailPct=100,this._bossPostureTrailPct=100,this._playerHpTrailPct=100,this._playerPostureTrailPct=100,this._calloutTimer=0,this._phaseBannerTimer=0,this.calloutEl.classList.remove("visible"),this.phaseBanner.classList.remove("visible"),this.bossHud.classList.remove("phase-2"),this.setBossPhase(1)}setBossPhase(e){const t=e>=2;this.bossHud.classList.toggle("phase-2",t),this.pip1&&this.pip1.classList.add("active"),this.pip2&&this.pip2.classList.toggle("active",t)}setBossMeta(e){e&&(this.bossNameEl&&(this.bossNameEl.textContent=e.name),this.bossSealEl&&(this.bossSealEl.textContent=e.seal))}showPhase2Banner(e=null){this.setBossPhase(2),this.phaseBannerTitle&&(this.phaseBannerTitle.textContent=e&&e.phase2Title||"PHASE II · ASHEN BLADE"),this.phaseBannerSub&&(this.phaseBannerSub.textContent=e&&e.phase2Sub||"CRIMSON INK AWAKENING"),this.phaseBanner.classList.add("visible"),this._phaseBannerTimer=2.4}showBanner(e,t="",n=2.6){this.phaseBannerTitle&&(this.phaseBannerTitle.textContent=e),this.phaseBannerSub&&(this.phaseBannerSub.textContent=t),this.phaseBanner.classList.add("visible"),this._phaseBannerTimer=n}showCallout(e,t="neutral"){this.calloutEl.textContent=e,this.calloutEl.className=`combat-callout visible ${t}`,this._calloutTimer=1.2}updateWeapon(e,t=0){const n=Un[e]||Un.twinBlades,i=t>0?` +${t}`:"";this.weaponName.textContent=`${n.shortName}${i}`,this.weaponBadge.classList.toggle("odachi",e!=="twinBlades"||t>=3)}flashSwitchStrike(){this.weaponBadge.classList.remove("switch-flash"),this.weaponBadge.offsetWidth,this.weaponBadge.classList.add("switch-flash"),this._switchFlashTimer=.45}update(e,{player:t,boss:n,stats:i}){this._calloutTimer>0&&(this._calloutTimer-=e,this._calloutTimer<=0&&this.calloutEl.classList.remove("visible")),this._phaseBannerTimer>0&&(this._phaseBannerTimer-=e,this._phaseBannerTimer<=0&&this.phaseBanner.classList.remove("visible")),this._switchFlashTimer>0&&(this._switchFlashTimer-=e,this._switchFlashTimer<=0&&this.weaponBadge.classList.remove("switch-flash"));const s=1-Math.exp(-3.2*e),a=n.hp/n.maxHp*100,o=n.posture/n.maxPosture*100;this._bossHpTrailPct=a<this._bossHpTrailPct?this._bossHpTrailPct+(a-this._bossHpTrailPct)*s:a,this._bossPostureTrailPct=o<this._bossPostureTrailPct?this._bossPostureTrailPct+(o-this._bossPostureTrailPct)*s:o,this.bossHpFill.style.width=`${a}%`,this.bossHpTrail.style.width=`${this._bossHpTrailPct}%`,this.bossPostureFill.style.width=`${o}%`,this.bossPostureTrail.style.width=`${this._bossPostureTrailPct}%`,this.bossHud.classList.toggle("staggered",n.isStaggered),this.bossHud.classList.toggle("near-break",!n.isStaggered&&o>0&&o<=30),this.bossStatus.textContent=n.isDead?"VANQUISHED":n.isTransitioning?"ASHEN AWAKENING":n.isStaggered?"STAGGERED — EXECUTE":n.attack&&n.attack.flashType==="blue"?"BRUTAL MOVE":n.attack&&n.attack.flashType==="red"?"KILLER MOVE":n.phase>=2?"PHASE II":"PHASE I";const l=t.hp/t.maxHp*100,c=t.posture/t.maxPosture*100;this._playerHpTrailPct=l<this._playerHpTrailPct?this._playerHpTrailPct+(l-this._playerHpTrailPct)*s:l,this._playerPostureTrailPct=c<this._playerPostureTrailPct?this._playerPostureTrailPct+(c-this._playerPostureTrailPct)*s:c,this.playerHpFill.style.width=`${l}%`,this.playerHpTrail.style.width=`${this._playerHpTrailPct}%`,this.playerPostureFill.style.width=`${c}%`,this.playerPostureTrail.style.width=`${this._playerPostureTrailPct}%`,this.playerHud.classList.toggle("staggered",t.isStaggered),this.playerHud.classList.toggle("near-break",!t.isStaggered&&c>0&&c<=30),this.playerStatus.textContent=t.isStaggered?"GUARD BROKEN":t.isGuarding?"GUARDING":"SHA-CHI",i&&(this.timerEl.textContent=uu(i.duelTime),this.statDeflects.textContent=String(i.deflects),this.statGhoststeps.textContent=String(i.ghoststeps),this.statPerfectDodges.textContent=String(i.perfectDodges))}}function tv(r){let e=0;return e+=r.deflects*12,e+=r.ghoststeps*28,e+=r.perfectDodges*24,e+=r.switchStrikes*10,e+=r.executions*20,r.duelTime<65?e+=25:r.duelTime<100&&(e+=12),e-=Math.floor(r.damageTaken*.4),e>=75?"S":e>=45?"A":e>=20?"B":"C"}class nv{constructor({onRematch:e}){this.overlay=document.getElementById("end-screen-overlay"),this.titleEl=document.getElementById("end-title"),this.subtitleEl=document.getElementById("end-subtitle"),this.summaryCard=document.getElementById("end-summary-card"),this.timeEl=document.getElementById("summary-time"),this.deflectsEl=document.getElementById("summary-deflects"),this.ghoststepsEl=document.getElementById("summary-ghoststeps"),this.pdodgesEl=document.getElementById("summary-pdodges"),this.rankEl=document.getElementById("summary-rank"),this.actionBtn=document.getElementById("end-action-btn"),this._showDelayTimer=null,this.actionBtn&&e&&this.actionBtn.addEventListener("click",()=>e())}show(e,t){this.hide();const n=e==="victory",i=n?1150:450;n?document.body.classList.add("victory-vignette"):document.body.classList.add("defeated-fade"),this._showDelayTimer=window.setTimeout(()=>{if(this.overlay.classList.remove("hidden","victory","defeat"),this.overlay.classList.add("visible",n?"victory":"defeat"),n){this.titleEl.textContent="VICTORY",this.subtitleEl.textContent="KUROGANE, THE RAIN-FORGED · FELLED",this.summaryCard.classList.remove("hidden"),this.timeEl.textContent=uu(t.duelTime),this.deflectsEl.textContent=String(t.deflects),this.ghoststepsEl.textContent=String(t.ghoststeps),this.pdodgesEl.textContent=String(t.perfectDodges);const s=tv(t);this.rankEl.textContent=s,this.rankEl.className=`summary-rank rank-${s.toLowerCase()}`,this.actionBtn.textContent="REMATCH [R]"}else this.titleEl.textContent="DEFEATED",this.subtitleEl.textContent="THE RAIN CLAIMS ANOTHER BLADE",this.summaryCard.classList.add("hidden"),this.actionBtn.textContent="RISE AGAIN [R]"},i)}hide(){this._showDelayTimer&&(window.clearTimeout(this._showDelayTimer),this._showDelayTimer=null),document.body.classList.remove("defeated-fade","victory-vignette"),this.overlay.classList.remove("visible","victory","defeat"),this.overlay.classList.add("hidden")}}class iv{constructor({onEnterDuel:e,onEnterSparring:t,onOpenCreator:n}){this.overlay=document.getElementById("title-screen-overlay"),this.enterBtn=document.getElementById("title-enter-btn"),this.sparringBtn=document.getElementById("title-sparring-btn"),this.customizeBtn=document.getElementById("title-customize-btn"),this.controlsBtn=document.getElementById("title-controls-btn"),this.controlsPanel=document.getElementById("title-controls-panel"),this.isVisible=!0,this.orbitAngle=.25,this._onEnterDuel=e,this.enterBtn&&this.enterBtn.addEventListener("click",()=>this.triggerEnter()),this.sparringBtn&&t&&this.sparringBtn.addEventListener("click",()=>{this.hide(),t()}),this.customizeBtn&&n&&this.customizeBtn.addEventListener("click",()=>{this.hide(),n()}),this.controlsBtn&&this.controlsPanel&&this.controlsBtn.addEventListener("click",()=>{this.controlsPanel.classList.toggle("hidden")})}show(){this.isVisible=!0,this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}hide(){this.isVisible=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden"))}triggerEnter(){this.isVisible&&(this.hide(),this._onEnterDuel&&this._onEnterDuel())}updateAmbientCamera(e,t,n={x:0,y:0,z:22}){if(!this.isVisible)return;this.orbitAngle+=e*.14;const i=12.5,s=n.y+4.4+Math.sin(this.orbitAngle*1.4)*.35;t.position.set(n.x+Math.sin(this.orbitAngle)*i,s,n.z+Math.cos(this.orbitAngle)*i),t.lookAt(n.x,n.y+1.55,n.z)}}const oh="inkblade_settings_v1",Xs={master:.78,sfx:.85,music:.7,quality:"high",style:"sumie"};class sv{constructor({onResume:e,onRestart:t,onReturnTitle:n,onSettingsChange:i}){this.overlay=document.getElementById("pause-overlay"),this.resumeBtn=document.getElementById("pause-resume-btn"),this.restartBtn=document.getElementById("pause-restart-btn"),this.titleBtn=document.getElementById("pause-title-btn"),this.masterSlider=document.getElementById("slider-master"),this.sfxSlider=document.getElementById("slider-sfx"),this.musicSlider=document.getElementById("slider-music"),this.masterVal=document.getElementById("val-master"),this.sfxVal=document.getElementById("val-sfx"),this.musicVal=document.getElementById("val-music"),this.styleBtn=document.getElementById("toggle-style-btn"),this.qualityBtn=document.getElementById("toggle-quality-btn"),this.isPaused=!1,this.settings=this._loadSettings(),this._onSettingsChange=i,this._syncControlsFromSettings(),this.resumeBtn&&e&&this.resumeBtn.addEventListener("click",()=>e()),this.restartBtn&&t&&this.restartBtn.addEventListener("click",()=>t()),this.titleBtn&&n&&this.titleBtn.addEventListener("click",()=>n());const s=(a,o)=>{a&&a.addEventListener("input",()=>{this.settings[o]=Number(a.value)/100,this._syncControlsFromSettings(),this._saveAndEmit()})};s(this.masterSlider,"master"),s(this.sfxSlider,"sfx"),s(this.musicSlider,"music"),this.styleBtn&&this.styleBtn.addEventListener("click",()=>{this.settings.style=this.settings.style==="sumie"?"realism":"sumie",this._syncControlsFromSettings(),this._saveAndEmit()}),this.qualityBtn&&this.qualityBtn.addEventListener("click",()=>{this.settings.quality=this.settings.quality==="high"?"performance":"high",this._syncControlsFromSettings(),this._saveAndEmit()}),this._onSettingsChange&&this._onSettingsChange({...this.settings})}_loadSettings(){try{const e=localStorage.getItem(oh);if(!e)return{...Xs};const t=JSON.parse(e);return{master:typeof t.master=="number"?t.master:Xs.master,sfx:typeof t.sfx=="number"?t.sfx:Xs.sfx,music:typeof t.music=="number"?t.music:Xs.music,quality:t.quality==="performance"?"performance":"high",style:t.style==="realism"?"realism":"sumie"}}catch{return{...Xs}}}_saveAndEmit(){try{localStorage.setItem(oh,JSON.stringify(this.settings))}catch{}this._onSettingsChange&&this._onSettingsChange({...this.settings})}_syncControlsFromSettings(){const e=Math.round(this.settings.master*100),t=Math.round(this.settings.sfx*100),n=Math.round(this.settings.music*100);this.masterSlider&&(this.masterSlider.value=String(e)),this.sfxSlider&&(this.sfxSlider.value=String(t)),this.musicSlider&&(this.musicSlider.value=String(n)),this.masterVal&&(this.masterVal.textContent=`${e}%`),this.sfxVal&&(this.sfxVal.textContent=`${t}%`),this.musicVal&&(this.musicVal.textContent=`${n}%`),this.styleBtn&&(this.styleBtn.textContent=this.settings.style==="sumie"?"SUMI-E INK":"MOONLIT REALISM",this.styleBtn.classList.toggle("perf",this.settings.style==="realism")),this.qualityBtn&&(this.qualityBtn.textContent=this.settings.quality==="high"?"HIGH":"PERFORMANCE",this.qualityBtn.classList.toggle("perf",this.settings.quality==="performance"))}open(){this.isPaused=!0,this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isPaused=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden"))}toggle(){return this.isPaused?this.close():this.open(),this.isPaused}}class rv{constructor({inventory:e,onLoadoutChange:t,onUpgrade:n,onResetBosses:i,onClose:s}){this.inventory=e,this.onLoadoutChange=t,this.onUpgrade=n,this.onResetBosses=i,this.onClose=s,this.overlay=document.getElementById("blacksmith-overlay"),this.inkEl=document.getElementById("armory-ink"),this.stonesEl=document.getElementById("armory-stones"),this.listEl=document.getElementById("armory-weapon-list"),this.resetBossesBtn=document.getElementById("armory-reset-bosses-btn"),this.closeBtn=document.getElementById("armory-close-btn"),this.isOpen=!1,this.closeBtn&&this.closeBtn.addEventListener("click",()=>this.close()),this.resetBossesBtn&&this.onResetBosses&&this.resetBossesBtn.addEventListener("click",()=>{this.onResetBosses(),this.render()})}open(){this.isOpen=!0,this.render(),this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isOpen&&(this.isOpen=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden")),this.onClose&&this.onClose())}toggle(){return this.isOpen?this.close():this.open(),this.isOpen}render(){if(!this.listEl)return;const e=this.inventory.state;this.inkEl&&(this.inkEl.textContent=String(e.spiritInk)),this.stonesEl&&(this.stonesEl.textContent=String(e.forgingStones)),this.listEl.innerHTML="";for(const t of z_){const n=Un[t],i=this.inventory.isUnlocked(t),s=this.inventory.getUpgradeLevel(t),a=e.primarySlot===t,o=e.secondarySlot===t,l=this.inventory.getNextUpgradeCost(t),c=this.inventory.canUpgrade(t),h=Math.round(n.baseAtk*this.inventory.getDamageMultiplier(t)),u=Math.round(n.basePosture*this.inventory.getPostureMultiplier(t)),d=Math.round(n.baseAtk*(1+Math.min(jo,s+1)*.12)),f=Math.round(n.basePosture*(1+Math.min(jo,s+1)*.1)),m=s>=5?"SOVEREIGN TRAIL (+5)":s>=3?"EVOLVED TRAIL (+3)":s===2?"NEXT: +3 EVOLVED TRAIL":s===4?"NEXT: +5 SOVEREIGN TRAIL":"STANDARD INK TRAIL",_=document.createElement("div");_.className=`armory-item${i?"":" locked"}${a||o?" equipped":""}`;const g=a?"SLOT I":o?"SLOT II":i?"":"LOCKED";if(_.innerHTML=`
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
      `,i){const p=document.createElement("div");p.className="armory-actions";const v=document.createElement("button");v.type="button",v.className=`armory-btn${a?" active":""}`,v.textContent=a?"SLOT I ✓":"EQUIP I",v.addEventListener("click",()=>{this.inventory.equipSlot(0,t),this.render(),this.onLoadoutChange&&this.onLoadoutChange()});const S=document.createElement("button");S.type="button",S.className=`armory-btn${o?" active":""}`,S.textContent=o?"SLOT II ✓":"EQUIP II",S.addEventListener("click",()=>{this.inventory.equipSlot(1,t),this.render(),this.onLoadoutChange&&this.onLoadoutChange()});const x=document.createElement("button");x.type="button",x.className=`armory-btn forge-btn${c?"":" disabled"}`,l?(x.textContent=`FORGE +${s+1} (${l.stones} Stone · ${l.ink} Ink)`,x.disabled=!c,x.addEventListener("click",()=>{this.inventory.upgradeWeapon(t)&&(this.render(),this.onUpgrade&&this.onUpgrade(t,this.inventory.getUpgradeLevel(t)))})):(x.textContent="MAX FORGED (+5)",x.disabled=!0),p.append(v,S,x),_.appendChild(p)}this.listEl.appendChild(_)}}}const lh="inkblade_character_v1",os={classId:"shadowRonin",headgear:"strawHat",mantle:"scarf",accent:"crimson"},ch={shadowRonin:"Balanced HP & Sha-Chi · +25% Deflect & Ghoststep posture damage.",ironJuggernaut:"+35% Max HP & Sha-Chi Posture · +20% Heavy & Odachi stagger.",windDancer:"+20% Move Speed · -30% Dodge cooldown · +30% Perfect Dodge & Switch-Strike recovery."};class av{constructor({onChange:e,onClose:t}){this.overlay=document.getElementById("creator-overlay"),this.doneBtn=document.getElementById("creator-done-btn"),this.classDescEl=document.getElementById("creator-class-desc"),this.isOpen=!1,this.config=this._load(),this._onChange=e,this._onClose=t,this._bindOptionGroup("classId","[data-class]"),this._bindOptionGroup("headgear","[data-headgear]"),this._bindOptionGroup("mantle","[data-mantle]"),this._bindOptionGroup("accent","[data-accent]"),this.doneBtn&&this.doneBtn.addEventListener("click",()=>this.close()),this._syncUI(),this._onChange&&this._onChange({...this.config})}_load(){try{const e=localStorage.getItem(lh);if(!e)return{...os};const t=JSON.parse(e);return{classId:t.classId||os.classId,headgear:t.headgear||os.headgear,mantle:t.mantle||os.mantle,accent:t.accent||os.accent}}catch{return{...os}}}_saveAndEmit(){try{localStorage.setItem(lh,JSON.stringify(this.config))}catch{}this._syncUI(),this._onChange&&this._onChange({...this.config})}_bindOptionGroup(e,t){if(!this.overlay)return;const n=this.overlay.querySelectorAll(t),i=t.slice(1,-1);n.forEach(s=>{s.addEventListener("click",()=>{const a=s.getAttribute(i);a&&(this.config[e]=a,this._saveAndEmit())})})}_syncUI(){if(!this.overlay)return;const e=(t,n)=>{this.overlay.querySelectorAll(`[${t}]`).forEach(i=>{i.classList.toggle("active",i.getAttribute(t)===n)})};e("data-class",this.config.classId),e("data-headgear",this.config.headgear),e("data-mantle",this.config.mantle),e("data-accent",this.config.accent),this.classDescEl&&(this.classDescEl.textContent=ch[this.config.classId]||ch.shadowRonin)}open(){this.isOpen=!0,this.overlay&&(this.overlay.classList.remove("hidden"),this.overlay.classList.add("visible"))}close(){this.isOpen=!1,this.overlay&&(this.overlay.classList.remove("visible"),this.overlay.classList.add("hidden")),this._onClose&&this._onClose()}}class ov{constructor(){this.wrap=document.getElementById("minimap-wrap"),this.canvas=document.getElementById("minimap-canvas"),this.zoneLabel=document.getElementById("minimap-zone"),this.ctx=this.canvas?this.canvas.getContext("2d"):null}setVisible(e){this.wrap&&this.wrap.classList.toggle("hud-hidden",!e)}_worldToMap(e,t,n){const i=n/(Kr*.85);return{x:n*.5+e*i,y:n*.5+t*i}}_getCurrentZoneName(e,t){return Math.hypot(e-We.bossArena.x,t-We.bossArena.z)<21?"MISTY COURTYARD RUINS":Math.hypot(e-We.shrine.x,t-We.shrine.z)<16?"WAYFARER SHRINE":Math.hypot(e-We.mountainSummit.x,t-We.mountainSummit.z)<21?"SHAN SHUI SUMMIT":Math.hypot(e-We.bambooGrove.x,t-We.bambooGrove.z)<21?"AUTUMN BAMBOO CROSSING":Math.hypot(e-We.shadowGorge.x,t-We.shadowGorge.z)<20?"SHADOW RIVER GORGE":Math.abs(t-zi(e))<11?"INK-SPAN RIVER":"SUMI-E VALLEY"}update(e,t,n=[],i=[]){if(!this.ctx||!this.canvas)return;const s=this.ctx,a=this.canvas.width,o=a*.5;s.clearRect(0,0,a,a),s.save(),s.beginPath(),s.arc(o,o,o-2,0,Math.PI*2),s.clip(),s.fillStyle="#e7e1d4",s.fillRect(0,0,a,a),s.strokeStyle="rgba(54, 78, 94, 0.72)",s.lineWidth=9,s.beginPath();for(let h=-120;h<=120;h+=8){const u=this._worldToMap(h,zi(h),a);h===-120?s.moveTo(u.x,u.y):s.lineTo(u.x,u.y)}s.stroke(),s.strokeStyle="#9c2228",s.lineWidth=4,Ps.forEach(h=>{const u=this._worldToMap(h.x,h.zCenter-h.halfLength,a),d=this._worldToMap(h.x,h.zCenter+h.halfLength,a);s.beginPath(),s.moveTo(u.x,u.y),s.lineTo(d.x,d.y),s.stroke()});const l=this._worldToMap(We.shrine.x,We.shrine.z,a);s.fillStyle="#c48f28",s.beginPath(),s.arc(l.x,l.y,4,0,Math.PI*2),s.fill();for(let h=0;h<i.length;h++){const u=i[h];if(u.opened)continue;const d=this._worldToMap(u.def.x,u.def.z,a);s.fillStyle="#e0a528",s.fillRect(d.x-2.5,d.y-2.5,5,5),s.strokeStyle="#14171e",s.lineWidth=.8,s.strokeRect(d.x-2.5,d.y-2.5,5,5)}for(let h=0;h<n.length;h++){const u=n[h],d=this._worldToMap(u.position.x,u.position.z,a);s.strokeStyle=u.isDead?"rgba(40, 44, 52, 0.25)":"rgba(18, 20, 26, 0.5)",s.lineWidth=1.2,s.beginPath(),s.arc(d.x,d.y,7,0,Math.PI*2),s.stroke(),u.isDead?(s.strokeStyle="rgba(80, 84, 92, 0.75)",s.lineWidth=1.6,s.beginPath(),s.moveTo(d.x-3,d.y-3),s.lineTo(d.x+3,d.y+3),s.moveTo(d.x+3,d.y-3),s.lineTo(d.x-3,d.y+3),s.stroke()):(s.fillStyle="#d9222a",s.save(),s.translate(d.x,d.y),s.rotate(Math.PI/4),s.fillRect(-3.5,-3.5,7,7),s.restore())}const c=this._worldToMap(e.x,e.z,a);s.save(),s.translate(c.x,c.y),s.rotate(-t+Math.PI),s.fillStyle="#0c0e14",s.beginPath(),s.moveTo(0,-6),s.lineTo(-4,4.5),s.lineTo(0,2.2),s.lineTo(4,4.5),s.closePath(),s.fill(),s.restore(),s.restore(),s.strokeStyle="#14171e",s.lineWidth=2.5,s.beginPath(),s.arc(o,o,o-2,0,Math.PI*2),s.stroke(),s.fillStyle="#c9262e",s.font="bold 9px sans-serif",s.textAlign="center",s.fillText("N",o,12),this.zoneLabel&&(this.zoneLabel.textContent=this._getCurrentZoneName(e.x,e.z))}}const hh="./media/boss-intro.mp4",uh="./media/boss-theme.mp3";class lv{constructor({audioEngine:e}){this.audioEngine=e,this.hasIntroVideo=!1,this.hasThemeAudio=!1,this.themeEl=null,this.muted=!1,this.phase=1,this.musicMix=.55,this.isIntroActive=!1,this.isProceduralIntro=!1,this.introTimer=0,this.introDuration=3.6,this._onIntroComplete=null,this.videoOverlay=document.getElementById("intro-video-overlay"),this.videoEl=document.getElementById("intro-video"),this.titleOverlay=document.getElementById("intro-title-overlay"),this.skipBtn=document.getElementById("intro-skip-btn"),this._onSkipKey=this._onSkipKey.bind(this),this._onSkipClick=()=>this.skipIntro(),this._onVideoEnded=()=>this._finishIntro(),this.skipBtn&&this.skipBtn.addEventListener("click",this._onSkipClick),this.videoEl&&this.videoEl.addEventListener("ended",this._onVideoEnded)}async _probeAsset(e,t){try{const n=await fetch(e,{method:"HEAD"});if(!n.ok)return!1;const i=(n.headers.get("content-type")||"").toLowerCase();return i.startsWith(t)||i==="application/octet-stream"}catch{return!1}}async init(){const[e,t]=await Promise.all([this._probeAsset(hh,"video/"),this._probeAsset(uh,"audio/")]);this.hasIntroVideo=e,this.hasThemeAudio=t,this.hasThemeAudio&&(this.themeEl=new Audio(uh),this.themeEl.loop=!0,this.themeEl.volume=.42,this.themeEl.muted=this.muted)}startIntro(e){if(this._onIntroComplete=e,this.isIntroActive=!0,this.introTimer=0,window.addEventListener("keydown",this._onSkipKey),this.skipBtn&&this.skipBtn.classList.remove("hidden"),this.hasIntroVideo&&this.videoEl&&this.videoOverlay){this.isProceduralIntro=!1,this.videoEl.src=hh,this.videoEl.currentTime=0,this.videoEl.muted=!0,this.videoOverlay.classList.remove("hidden");const t=this.videoEl.play();t&&typeof t.catch=="function"&&t.catch(()=>{this.videoOverlay.classList.add("hidden"),this._startProceduralIntro()})}else this._startProceduralIntro()}_startProceduralIntro(){this.isProceduralIntro=!0,this.introTimer=0,this.titleOverlay&&(this.titleOverlay.classList.remove("hidden"),this.titleOverlay.classList.add("visible"))}_onSkipKey(e){this.isIntroActive&&(e.code==="Space"||e.code==="Escape")&&(e.preventDefault(),this.skipIntro())}skipIntro(){this.isIntroActive&&this._finishIntro()}_finishIntro(){if(this.isIntroActive&&(this.isIntroActive=!1,this.isProceduralIntro=!1,window.removeEventListener("keydown",this._onSkipKey),this.skipBtn&&this.skipBtn.classList.add("hidden"),this.videoOverlay&&this.videoOverlay.classList.add("hidden"),this.videoEl&&(this.videoEl.pause(),this.videoEl.currentTime=0),this.titleOverlay&&(this.titleOverlay.classList.remove("visible"),this.titleOverlay.classList.add("hidden")),this.startTheme(),this._onIntroComplete)){const e=this._onIntroComplete;this._onIntroComplete=null,e()}}updateProceduralIntro(e,t,n,i){if(!this.isIntroActive||!this.isProceduralIntro)return;this.introTimer+=e;const s=Math.min(1,this.introTimer/this.introDuration),a=s*s*(3-2*s),o=te.lerp(-Math.PI*.72,.14,a),l=te.lerp(9.8,11.4,a),c=te.lerp(4.4,3.1,a);t.position.set(Math.sin(o)*l,c,Math.cos(o)*l);const h=new R().lerpVectors(i,n,a*.45);h.y=te.lerp(1.65,1.38,a),t.lookAt(h),this.introTimer>=this.introDuration&&this._finishIntro()}startTheme(){if(this.hasThemeAudio&&this.themeEl){this.themeEl.muted=this.muted,this.themeEl.volume=this.phase>=2?.58:.42;const e=this.themeEl.play();e&&typeof e.catch=="function"&&e.catch(()=>{})}else this.audioEngine&&(this.audioEngine.setMusicPhase(this.phase),this.audioEngine.startProceduralMusic())}setPhase(e){this.phase=e>=2?2:1,this.hasThemeAudio&&this.themeEl?(this.themeEl.volume=this.phase>=2?.62:.42,this.themeEl.playbackRate=this.phase>=2?1.05:1):this.audioEngine&&this.audioEngine.setMusicPhase(this.phase)}setMusicMix(e){if(this.musicMix=Math.max(0,Math.min(1,e)),this.themeEl){const t=this.phase>=2?1.15:.85;this.themeEl.volume=Math.min(1,this.musicMix*t)}}setMuted(e){this.muted=e,this.themeEl&&(this.themeEl.muted=e)}}const Oi=1/60,cv=.05,du="inkblade_slain_bosses_v1",fu=document.getElementById("game-canvas"),hv=document.getElementById("stats-overlay"),uv=document.getElementById("stat-fps"),dv=document.getElementById("stat-ms"),fv=document.getElementById("stat-calls"),pv=document.getElementById("stat-tris"),dh=document.getElementById("controls-hint"),kr=document.getElementById("weapon-key"),Qo=document.getElementById("toast-banner"),Rn=document.getElementById("interact-prompt"),fh=document.getElementById("pointer-lock-pill"),Ln=document.getElementById("dojo-selector"),Jt=new I_({canvas:fu,antialias:!0,powerPreference:"high-performance"});Jt.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Jt.setSize(window.innerWidth,window.innerHeight);Jt.shadowMap.enabled=!0;Jt.shadowMap.type=gh;Jt.toneMapping=xh;Jt.toneMappingExposure=1.04;Jt.outputColorSpace=wt;const Hn=new rf,zt=new K_(Hn),mv=new R(We.shrine.x,An(We.shrine.x,We.shrine.z),We.shrine.z),ae=new hu({role:"player",position:mv});ae.facingYaw=Math.PI;Hn.add(ae.root);function gv(){try{const r=localStorage.getItem(du);return new Set(r?JSON.parse(r):[])}catch{return new Set}}function pu(r){try{localStorage.setItem(du,JSON.stringify([...r]))}catch{}}const Gi=gv(),Dn=Ox.map(r=>{const e=new R(r.spawn.x,An(r.spawn.x,r.spawn.z),r.spawn.z),t=new hu({role:"boss",position:e,bossConfig:r});return t.facingYaw=0,Gi.has(r.id)&&(t.isDead=!0,t.hp=0,t.root.visible=!1),Hn.add(t.root),t});let Tn=Dn[0],je=null,sr=!1;const gt=new zx(window.innerWidth/window.innerHeight);gt.update(Oi,ae.position,Tn.position);const Zt=new Vx,ra=new Yx(Hn),ei=new V_;zt.syncChestsFromInventory(ei);const Ze=new ev,ms=new ov,Ft=new lv({audioEngine:Zt});Ft.init();const tr=new pa(Hn,{edgeColor:14231086,lifetime:.22}),gs=new pa(Hn,{edgeColor:14231086,lifetime:.2}),Ui=new pa(Hn,{edgeColor:14394171,lifetime:.26}),Bi=new pa(Hn,{edgeColor:4946175,lifetime:.24});let yt="title",mu="high",$r=0;function aa(r){Qo.textContent=r,Qo.classList.add("visible"),$r=2.4}function _v(r){r==="gamepad"?(kr&&(kr.textContent="D-Pad"),dh.innerHTML="<span>L-Stick</span> Move &middot; <span>RB/X</span> Attack &middot; <span>RT/Y</span> Heavy &middot; <span>LB</span> Block/Deflect &middot; <span>B/A</span> Dodge &middot; <span>D-Pad</span> Switch &middot; <span>R3</span> Lock-On"):(kr&&(kr.textContent="Q"),dh.innerHTML="<span>LMB</span> Basic Attack &middot; <span>F / Hold LMB</span> Heavy &middot; <span>RMB</span> Block / Deflect &middot; <span>Space</span> Dodge / Hold Sprint &middot; <span>Q / Wheel</span> Switch &middot; <span>MMB / Tab</span> Lock-On &middot; <span>E</span> Interact")}function oa(r){const e=ei.getUpgradeLevel(r);ae.setWeapon(r,e),Ze.updateWeapon(r,e);const t=Un[r]||Un.twinBlades;let n=r==="twinBlades"?ae.accentColorHex:t.trailColor;e>=5?n=16762941:e>=3&&(n=15751720),tr.material.uniforms.uEdgeColor.value.setHex(n),gs.material.uniforms.uEdgeColor.value.setHex(n),tr.lifetime=e>=5?.3:e>=3?.26:.22,gs.lifetime=e>=5?.28:.2,t.dualTrail||gs.clear()}function gu(){Gi.clear(),pu(Gi),Dn.forEach(r=>{r.root.visible=!0,r.reset(),r.position.y=An(r.position.x,r.position.z)}),Zt.playPerfectDodge(),Ze.showCallout("ALL WORLD BOSSES REVIVED","gold")}const xi=new rv({inventory:ei,onLoadoutChange:()=>{oa(ei.getActiveWeaponId()),Zt.playWeaponSwitch()},onUpgrade:(r,e)=>{Zt.playDeflect(),ei.getActiveWeaponId()===r&&oa(r),Ze.showCallout(`FORGED ${Un[r].shortName} +${e}`,"gold")},onResetBosses:()=>{gu()},onClose:()=>{dt.clearBuffers(),yt==="playing"&&!Gt.isPaused&&!at.duelEnded&&dt.lockPointer(),dn()}});function xv(r){mu=r;const e=r==="performance";Jt.setPixelRatio(e?1:Math.min(window.devicePixelRatio||1,2)),Jt.shadowMap.enabled=!e,zt.setQuality(r)}function dn(){if(!fh)return;const r=yt==="playing"&&!Gt.isPaused&&!xi.isOpen&&!at.duelEnded&&!dt.isPointerLocked();fh.classList.toggle("hidden",!r)}function El(r){!r||r.isDead||(je=r,Tn=r,at.setActiveBoss(r),Ze.setBossMeta(r.bossConfig),Ze.setBossPhase(r.phase),Ze.bossHud&&Ze.bossHud.classList.remove("hud-hidden"),gt.setLockedOn(!0),zt.setPhase(r.phase),Ft.setPhase(r.phase))}function vv(){if(!je)return;const r=je;je=null,r.isDead||(r.reset(),r.position.y=An(r.position.x,r.position.z)),gt.setLockedOn(!1),zt.setPhase(1),Ft.setPhase(1),Ze.bossHud&&Ze.bossHud.classList.add("hud-hidden")}function bl(r){const e=Dn.find(i=>i.bossId===r)||Dn[0];sr=!0,at.isOpenWorld=!1,e.root.visible=!0,e.reset(),e.position.y=An(e.position.x,e.position.z),ae.reset(),ae.applyCustomization(rr.config);const t=e.bossConfig.arenaCenter.x,n=e.bossConfig.arenaCenter.z+7.5;ae.position.set(t,An(t,n),n),ae.facingYaw=Math.PI,at.reset(),Ui.clear(),Bi.clear(),El(e),gt.initialized=!1,gt.update(Oi,ae.position,e.position),Ln&&Ln.querySelectorAll("[data-dojo-boss]").forEach(i=>{i.classList.toggle("active",i.getAttribute("data-dojo-boss")===r)}),Ze.showCallout(`SPARRING · ${e.bossConfig.shortName}`,"gold")}Ln&&Ln.querySelectorAll("[data-dojo-boss]").forEach(r=>{r.addEventListener("click",()=>{bl(r.getAttribute("data-dojo-boss")),dt.lockPointer()})});const rr=new av({onChange:r=>{ae.applyCustomization(r),oa(ei.getActiveWeaponId())},onClose:()=>{yt="title",ma.show()}}),ma=new iv({onEnterDuel:()=>{Zt.unlock(),dt.clearBuffers(),dt.lockPointer(),sr=!1,at.isOpenWorld=!0,Ln&&Ln.classList.add("hidden"),yt="intro",Ze.setVisible(!1),ms.setVisible(!1),Ft.startIntro(()=>{yt="playing",gt.setLockedOn(!1),gt.initialized=!1,gt.update(Oi,ae.position,Tn.position),Ze.setVisible(!0),ms.setVisible(!0),Ze.bossHud&&Ze.bossHud.classList.add("hud-hidden"),dn()})},onEnterSparring:()=>{Zt.unlock(),dt.clearBuffers(),dt.lockPointer(),yt="playing",Ft.startTheme(),Ze.setVisible(!0),ms.setVisible(!0),Ln&&Ln.classList.remove("hidden"),bl("kurogane"),dn()},onOpenCreator:()=>{dt.unlockPointer(),yt="creator",rr.open(),dn()}}),wl=new nv({onRematch:()=>Al()}),Gt=new sv({onResume:()=>{Gt.close(),dt.clearBuffers(),dt.lockPointer(),dn()},onRestart:()=>{Gt.close(),Al()},onReturnTitle:()=>{Gt.close(),bv()},onSettingsChange:r=>{Zt.setVolumes({master:r.master,sfx:r.sfx,music:r.music}),Ft.setMusicMix(r.master*r.music),xv(r.quality),k_(Hn,r.style==="sumie")}}),at=new Qx({player:ae,boss:Tn,inventory:ei,audio:Zt,impactVfx:ra,camera:gt,onCallout:(r,e)=>Ze.showCallout(r,e),onWeaponChange:oa,onSwitchStrike:()=>Ze.flashSwitchStrike(),onPhase2:r=>{zt.setPhase(2),Ft.setPhase(2),Ze.showPhase2Banner(r.bossConfig)},onBossDefeated:r=>{Gi.add(r.bossId),pu(Gi);const e=ei.awardBossKill(r.bossId);je=null,gt.setLockedOn(!1),zt.setPhase(1),Ft.setPhase(1),Ze.bossHud&&Ze.bossHud.classList.add("hud-hidden");const t=Dn.filter(n=>!n.isDead).length;Ze.showBanner("BOSS VANQUISHED",`+${e.stones} STONES · +${e.ink} SPIRIT INK · ${t>0?`${t} REMAINING`:"ALL BOSSES FELLED"}`,3.2)},onDuelEnd:(r,e)=>{dt.unlockPointer(),wl.show(r,e),dn()}});let Zr=!1;function yv(){Zr=!Zr,hv.classList.toggle("hidden",!Zr)}function Mv(){Zt.unlock();const r=Zt.toggleMute();Ft.setMuted(r),yt==="playing"?Ze.showCallout(r?"AUDIO MUTED":"AUDIO ON","neutral"):aa(r?"AUDIO MUTED":"AUDIO UNMUTED")}function _u(){if(yt!=="playing"||Gt.isPaused||at.duelEnded)return;xi.toggle()?dt.unlockPointer():dt.lockPointer(),dn()}function Sv(){if(yt==="creator"){rr.close();return}if(xi.isOpen){xi.close();return}if(yt!=="playing"||at.duelEnded)return;Gt.toggle()?dt.unlockPointer():dt.lockPointer(),dn()}function Tv(){if(!(yt!=="playing"||Gt.isPaused))if(gt.isLockedOn)gt.setLockedOn(!1),aa("FREE EXPLORATION CAMERA");else{let r=null,e=30;for(const t of Dn){if(t.isDead||!t.root.visible)continue;const n=ae.position.distanceTo(t.position);n<e&&(e=n,r=t)}r&&(El(r),aa(`LOCKED ON · ${r.bossConfig.shortName}`))}}function Ev(){if(yt!=="playing"||Gt.isPaused||xi.isOpen||at.duelEnded)return;if(je&&je.isStaggered&&!je.isDead&&ae.position.distanceTo(je.position)<=3.6){dt.lightBuffer=.24;return}const r=zt.getNearestClosedChest(ae.position,3.2);if(r){const n=ei.openChest(r.def);if(n){zt.markChestOpened(r.def.id),ra.spawnPerfectDodgeBurst(r.root.position),Zt.playPerfectDodge(),Zt.playWeaponSwitch();const i=[];n.weaponName&&i.push(`UNLOCKED ${n.weaponName}`),n.stones&&i.push(`+${n.stones} FORGING STONES`),n.ink&&i.push(`+${n.ink} SPIRIT INK`),Ze.showBanner(n.weaponName?"WEAPON DISCOVERED":"TREASURE FOUND",i.join(" · "),3)}return}if(Math.hypot(ae.position.x-Cs.x,ae.position.z-Cs.z)<3.4){_u();return}Math.hypot(ae.position.x-We.shrine.x,ae.position.z-We.shrine.z)<10.5&&(ae.hp=ae.maxHp,ae.posture=ae.maxPosture,Gi.size>0?gu():(Zt.playPerfectDodge(),Ze.showCallout("WAYFARER SHRINE · RESTORED","gold")),ra.spawnPerfectDodgeBurst(ae.position))}function Al(){if(!(yt==="title"||yt==="creator")){if(Ft.isIntroActive&&Ft.skipIntro(),Gt.close(),wl.hide(),sr){bl(Tn?Tn.bossId:"kurogane"),dt.lockPointer(),dn();return}ae.reset(),ae.applyCustomization(rr.config),je&&!je.isDead&&(je.reset(),je.position.y=An(je.position.x,je.position.z)),je=null,at.reset(),zt.reset(),Ft.setPhase(1),Ze.reset(),Ze.setVisible(!0),ms.setVisible(!0),Ze.bossHud&&Ze.bossHud.classList.add("hud-hidden"),tr.clear(),gs.clear(),Ui.clear(),Bi.clear(),gt.setLockedOn(!1),gt.initialized=!1,yt="playing",gt.update(Oi,ae.position,Tn.position),Ze.showCallout("RETURNED TO SHRINE","neutral"),dt.lockPointer(),dn()}}function bv(){Ft.isIntroActive&&Ft.skipIntro(),Gt.close(),wl.hide(),dt.unlockPointer(),sr=!1,Ln&&Ln.classList.add("hidden"),ae.reset(),ae.applyCustomization(rr.config),je=null,at.reset(),zt.reset(),Zt.stopProceduralMusic(),Ft.setPhase(1),Ze.reset(),Ze.setVisible(!1),ms.setVisible(!1),tr.clear(),gs.clear(),Ui.clear(),Bi.clear(),gt.setLockedOn(!1),yt="title",ma.show(),dn()}const dt=new Gx({canvas:fu,onToggleStats:yv,onToggleMute:Mv,onReset:()=>{yt==="playing"&&!Gt.isPaused&&Al()},onTogglePause:Sv,onToggleLockOn:Tv,onInteract:Ev,onToggleArmory:_u,onPointerLockChange:r=>{!r&&yt==="playing"&&!Gt.isPaused&&!xi.isOpen&&!at.duelEnded&&Gt.open(),dn()},onCanvasClick:()=>yt==="playing"&&!Gt.isPaused&&!xi.isOpen&&!at.duelEnded&&!dt.isPointerLocked()?(dt.lockPointer(),!0):!1,onConfirm:()=>{yt==="title"&&ma.triggerEnter()},onGamepadConnected:()=>aa("GAMEPAD CONNECTED"),onInputModeChange:_v});function wv(){const r=window.innerWidth,e=window.innerHeight;Jt.setPixelRatio(mu==="performance"?1:Math.min(window.devicePixelRatio||1,2)),Jt.setSize(r,e),gt.resize(r/e)}window.addEventListener("resize",wv);"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const ls=new R,hi=new R,ui=new R;let di=0,no=0,ph=performance.now(),io=0,Hr=0,so=16.67;function Av(r){const e=r.bossConfig,t=e.arenaRadius-r.radius,n=r.position.x-e.arenaCenter.x,i=r.position.z-e.arenaCenter.z,s=n*n+i*i;if(s>t*t){const a=Math.sqrt(s);r.position.x=e.arenaCenter.x+n/a*t,r.position.z=e.arenaCenter.z+i/a*t}r.position.y=An(r.position.x,r.position.z)}function Rv(r){if(dt.update(r),$r>0&&($r-=r,$r<=0&&Qo.classList.remove("visible")),yt==="title"){di+=r,ae.update(r,{lockTarget:null}),Dn.forEach(m=>{m.isDead||m.update(r,{lockTarget:null})}),zt.update(di,r,ae.position),ma.updateAmbientCamera(r,gt.camera,ae.position);return}if(yt==="creator"){di+=r,ae.update(r,{lockTarget:null}),zt.update(di,r,ae.position),gt.updateCreatorPreview(r,ae.position);return}if(yt==="intro"||Ft.isIntroActive){di+=r,ae.update(r,{lockTarget:null}),zt.update(di,r,ae.position),Ft.updateProceduralIntro(r,gt.camera,ae.position,Tn.position);return}if(Gt.isPaused||xi.isOpen)return;if(at.hitstopTimer>0){at.hitstopTimer=Math.max(0,at.hitstopTimer-r),gt.updateShakeOnly(r),Ze.update(r,{player:ae,boss:Tn,stats:at.stats});return}const e=at.tickTimeScale(r),t=r*e;if(di+=t,!sr&&!at.duelEnded)if(je)je.isDead||Math.hypot(ae.position.x-je.bossConfig.arenaCenter.x,ae.position.z-je.bossConfig.arenaCenter.z)>je.bossConfig.leashRadius&&vv();else for(const m of Dn){if(m.isDead)continue;if(Math.hypot(ae.position.x-m.bossConfig.arenaCenter.x,ae.position.z-m.bossConfig.arenaCenter.z)<=m.bossConfig.engageRadius){El(m),Ze.showCallout(m.bossConfig.name,"crimson");break}}if(Rn){const m=zt.getNearestClosedChest(ae.position,3.2),_=Math.hypot(ae.position.x-Cs.x,ae.position.z-Cs.z),g=Math.hypot(ae.position.x-We.shrine.x,ae.position.z-We.shrine.z);!!(je&&je.isStaggered&&!je.isDead&&ae.position.distanceTo(je.position)<=3.6)?(Rn.textContent="[E] EXECUTION STRIKE",Rn.classList.remove("hidden")):m&&!at.duelEnded?(Rn.textContent=`[E] OPEN CHEST · ${m.def.name.toUpperCase()}`,Rn.classList.remove("hidden")):_<3.4&&!at.duelEnded?(Rn.textContent="[E] INK BLACKSMITH & ARMORY (OR PRESS I)",Rn.classList.remove("hidden")):g<10.5&&!at.duelEnded?(Rn.textContent=Gi.size>0?"[E] REST & RESET WORLD BOSSES":"[E] REST AT WAYFARER SHRINE",Rn.classList.remove("hidden")):Rn.classList.add("hidden")}ae.heavyChargeProgress=dt.getHeavyChargeProgress();const n=dt.consumeCameraOrbit(r);(n.x!==0||n.y!==0)&&gt.addOrbitDelta(n.x,n.y);const i=dt.getMoveAxes(),{forward:s,right:a}=gt.getPlanarBasis();ls.set(0,0,0).addScaledVector(s,i.y).addScaledVector(a,i.x),ls.lengthSq()>1e-4&&ls.normalize(),at.duelEnded||(dt.consumeDodge()&&ae.startDodge(ls.lengthSq()>.001?ls:null),at.handlePlayerInput(dt,t));const o=je&&!je.isDead&&!at.duelEnded?at.updateBossAI(t):null;ae.update(t,{moveWorldDir:at.duelEnded?null:ls,sprint:!at.duelEnded&&dt.isSprinting(),lockTarget:gt.isLockedOn&&je?je.position:null});for(const m of Dn){if(!m.root.visible)continue;const _=m===je&&!m.isDead;m.update(t,{moveWorldDir:_?o:null,sprint:!1,lockTarget:_?ae.position:null}),m.isDead||(ae.resolveSeparation(m),Av(m))}at.updateAttacks(t),$o(ae.position,ae.radius);const l=!!(ae.attack&&ae.attack.phase==="active");l&&(ae.getBladeBaseWorld(hi),ae.getBladeTipWorld(ui)),tr.update(t,{emitting:l,baseWorld:l?hi:null,tipWorld:l?ui:null,intensity:(ae.attack&&ae.attack.isHeavy?1.2:.98)*(ae.weaponUpgradeLevel>=5?1.35:ae.weaponUpgradeLevel>=3?1.15:1)});const c=l&&ae.hasOffhandBlade();c&&(ae.getOffhandBladeBaseWorld(hi),ae.getOffhandBladeTipWorld(ui)),gs.update(t,{emitting:c,baseWorld:c?hi:null,tipWorld:c?ui:null,intensity:.92});const h=je||Tn,u=!!(h&&h.attack&&h.attack.phase==="active");if(h&&h.attack&&h.attack.flashType==="blue")Ui.material.uniforms.uEdgeColor.value.setHex(39423),Bi.material.uniforms.uEdgeColor.value.setHex(39423);else if(h&&h.attack&&h.attack.flashType==="red")Ui.material.uniforms.uEdgeColor.value.setHex(16718372),Bi.material.uniforms.uEdgeColor.value.setHex(16718372);else if(h&&h.bossConfig){const m=h.phase>=2?h.bossConfig.phase2TrailColor:h.bossConfig.trailColor;Ui.material.uniforms.uEdgeColor.value.setHex(m),Bi.material.uniforms.uEdgeColor.value.setHex(m)}u&&(h.getBladeBaseWorld(hi),h.getBladeTipWorld(ui)),Ui.update(t,{emitting:u,baseWorld:u?hi:null,tipWorld:u?ui:null,intensity:h&&h.attack&&(h.attack.isHeavy||h.attack.flashType)?1.25:.95});const d=u&&h.hasOffhandBlade();d&&(h.getOffhandBladeBaseWorld(hi),h.getOffhandBladeTipWorld(ui)),Bi.update(t,{emitting:d,baseWorld:d?hi:null,tipWorld:d?ui:null,intensity:.95});const f=r*Math.max(e,.55);ra.update(f),gt.update(r,ae.position,je?je.position:null),zt.update(di,r,ae.position),Ze.update(r,{player:ae,boss:Tn,stats:at.stats}),ms.update(ae.position,ae.facingYaw,Dn,zt.chests)}function Cv(r){if(io+=1,Hr+=r,so=so*.9+r*1e3*.1,Hr>=.25){const e=Math.round(io/Hr);Zr&&(uv.textContent=String(e),dv.textContent=`${so.toFixed(1)} ms`,fv.textContent=String(Jt.info.render.calls),pv.textContent=Jt.info.render.triangles.toLocaleString()),io=0,Hr=0}}function xu(r){requestAnimationFrame(xu);const e=Math.max(0,(r-ph)/1e3);ph=r;const t=Math.min(e,cv);for(no+=t;no>=Oi;)Rv(Oi),no-=Oi;Jt.render(Hn,gt.camera),Cv(e)}requestAnimationFrame(xu);
