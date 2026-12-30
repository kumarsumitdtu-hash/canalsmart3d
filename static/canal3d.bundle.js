(()=>{var Fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hv=0,vm=1,uv=2;var Og=1,Kf=2,vi=3,ns=0,qe=1,Ce=2,ts=0,Ir=1,Mm=2,bm=3,Sm=4,fv=5,ws=100,dv=101,pv=102,mv=103,gv=104,xv=200,yv=201,_v=202,vv=203,Tu=204,Au=205,Mv=206,bv=207,Sv=208,Ev=209,wv=210,Tv=211,Av=212,Rv=213,Cv=214,Ru=0,Cu=1,Pu=2,Ur=3,Iu=4,Du=5,Lu=6,Nu=7,Bg=0,Pv=1,Iv=2,es=0,Dv=1,Lv=2,Nv=3,Uv=4,Fv=5,Ov=6,Bv=7;var zg=300,Fr=301,Or=302,Uu=303,Fu=304,dc=306,Ei=1e3,Rs=1001,Ou=1002,mn=1003,zv=1004;var sl=1005;var pn=1006,Yh=1007;var Mi=1008;var wi=1009,Vg=1010,kg=1011,na=1012,Jf=1013,Cs=1014,ti=1015,Di=1016,jf=1017,Qf=1018,Br=1020,Hg=35902,Gg=1021,Wg=1022,zn=1023,Xg=1024,qg=1025,Dr=1026,zr=1027,td=1028,ed=1029,Yg=1030,nd=1031;var id=1033,Nl=33776,Ul=33777,Fl=33778,Ol=33779,Bu=35840,zu=35841,Vu=35842,ku=35843,Hu=36196,Gu=37492,Wu=37496,Xu=37808,qu=37809,Yu=37810,$u=37811,Zu=37812,Ku=37813,Ju=37814,ju=37815,Qu=37816,tf=37817,ef=37818,nf=37819,sf=37820,rf=37821,Bl=36492,of=36494,af=36495,$g=36283,lf=36284,cf=36285,hf=36286;var zl=2300,uf=2301,$h=2302,Em=2400,wm=2401,Tm=2402;var Vv=3200,sd=3201;var Zg=0,kv=1,Qi="",Be="srgb",Yr="srgb-linear",pc="linear",re="srgb";var dr=7680;var Am=519,Hv=512,Gv=513,Wv=514,Kg=515,Xv=516,qv=517,Yv=518,$v=519,Rm=35044;var Cm="300 es",bi=2e3,Vl=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pm=1234567,Ko=Math.PI/180,ia=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function rd(n,t){return(n%t+t)%t}function Zv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kv(n,t,e){return n!==t?(e-n)/(t-n):0}function Jo(n,t,e){return(1-e)*n+e*t}function Jv(n,t,e,i){return Jo(n,t,1-Math.exp(-e*i))}function jv(n,t=1){return t-Math.abs(rd(n,t*2)-t)}function Qv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function tM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function eM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function nM(n,t){return n+Math.random()*(t-n)}function iM(n){return n*(.5-Math.random())}function sM(n){n!==void 0&&(Pm=n);let t=Pm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rM(n){return n*Ko}function oM(n){return n*ia}function aM(n){return(n&n-1)===0&&n!==0}function lM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jg={DEG2RAD:Ko,RAD2DEG:ia,generateUUID:Bs,clamp:Ie,euclideanModulo:rd,mapLinear:Zv,inverseLerp:Kv,lerp:Jo,damp:Jv,pingpong:jv,smoothstep:Qv,smootherstep:tM,randInt:eM,randFloat:nM,randFloatSpread:iM,seededRandom:sM,degToRad:rM,radToDeg:oM,isPowerOfTwo:aM,ceilPowerOfTwo:lM,floorPowerOfTwo:cM,setQuaternionFromProperEuler:hM,normalize:$e,denormalize:Rr},dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],b=s[1],v=s[4],y=s[7],C=s[2],T=s[5],w=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*p+a*v+l*T,r[6]=o*m+a*y+l*w,r[1]=c*x+h*b+u*C,r[4]=c*p+h*v+u*T,r[7]=c*m+h*y+u*w,r[2]=f*x+d*b+g*C,r[5]=f*p+d*v+g*T,r[8]=f*m+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zh.makeScale(t,e)),this}rotate(t){return this.premultiply(Zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zh=new qt;function jg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uM(){let n=sa("canvas");return n.style.display="block",n}var Im={};function $o(n){n in Im||(Im[n]=!0,console.warn(n))}function fM(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function dM(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pM(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(n.r=Si(n.r),n.g=Si(n.g),n.b=Si(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(n.r=Lr(n.r),n.g=Lr(n.g),n.b=Lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Qi?pc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Dm=[.64,.33,.3,.6,.15,.06],Lm=[.2126,.7152,.0722],Nm=[.3127,.329],Um=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fm=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Yr]:{primaries:Dm,whitePoint:Nm,transfer:pc,toXYZ:Um,fromXYZ:Fm,luminanceCoefficients:Lm,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Dm,whitePoint:Nm,transfer:re,toXYZ:Um,fromXYZ:Fm,luminanceCoefficients:Lm,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var pr,ff=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pr===void 0&&(pr=sa("canvas")),pr.width=t.width,pr.height=t.height;let i=pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mM=0,kl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kh(s[o].image)):r.push(Kh(s[o]))}else r=Kh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ff.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gM=0,Je=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Rs,s=Rs,r=pn,o=Mi,a=zn,l=wi,c=n.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=Bs(),this.name="",this.source=new kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case Ou:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case Ou:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=zg;Je.DEFAULT_ANISOTROPY=1;var le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,C=(m+1)/2,T=(h+f)/4,w=(u+x)/4,R=(g+p)/4;return v>y&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=w/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=R/r),this.set(i,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},df=class extends Ti{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new kl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends df{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hl=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pf=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,m*b);p=Math.sin(p*T)/C,a=Math.sin(a*T)/C}let y=a*b;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Om.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Om.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new D,Om=new Vn,Ai=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ko),ol.subVectors(this.max,ko),mr.subVectors(t.a,ko),gr.subVectors(t.b,ko),xr.subVectors(t.c,ko),Yi.subVectors(gr,mr),$i.subVectors(xr,gr),ys.subVectors(mr,xr);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ys.z,ys.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ys.z,0,-ys.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ys.y,ys.x,0];return!jh(e,mr,gr,xr,ol)||(e=[1,0,0,0,1,0,0,0,1],!jh(e,mr,gr,xr,ol))?!1:(al.crossVectors(Yi,$i),e=[al.x,al.y,al.z],jh(e,mr,gr,xr,ol))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mi=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,rl=new Ai,mr=new D,gr=new D,xr=new D,Yi=new D,$i=new D,ys=new D,ko=new D,ol=new D,al=new D,_s=new D;function jh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_s.fromArray(n,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xM=new Ai,Ho=new D,Qh=new D,Ri=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);let e=Ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Qh)),this.expandByPoint(Ho.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new D,tu=new D,ll=new D,Zi=new D,eu=new D,cl=new D,nu=new D,is=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){tu.copy(t).add(e).multiplyScalar(.5),ll.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ll),a=Zi.dot(this.direction),l=-Zi.dot(ll),c=Zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tu).addScaledVector(ll,f),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){eu.subVectors(e,t),cl.subVectors(i,t),nu.crossVectors(eu,cl);let o=this.direction.dot(nu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let l=a*this.direction.dot(cl.crossVectors(Zi,cl));if(l<0)return null;let c=a*this.direction.dot(eu.cross(Zi));if(c<0||l+c>o)return null;let h=-a*Zi.dot(nu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yM,t,_M)}lookAt(t,e,i){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ki.crossVectors(i,un),Ki.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ki.crossVectors(i,un)),Ki.normalize(),hl.crossVectors(un,Ki),s[0]=Ki.x,s[4]=hl.x,s[8]=un.x,s[1]=Ki.y,s[5]=hl.y,s[9]=un.y,s[2]=Ki.z,s[6]=hl.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],b=i[3],v=i[7],y=i[11],C=i[15],T=s[0],w=s[4],R=s[8],S=s[12],_=s[1],P=s[5],U=s[9],N=s[13],k=s[2],K=s[6],F=s[10],Y=s[14],z=s[3],H=s[7],rt=s[11],at=s[15];return r[0]=o*T+a*_+l*k+c*z,r[4]=o*w+a*P+l*K+c*H,r[8]=o*R+a*U+l*F+c*rt,r[12]=o*S+a*N+l*Y+c*at,r[1]=h*T+u*_+f*k+d*z,r[5]=h*w+u*P+f*K+d*H,r[9]=h*R+u*U+f*F+d*rt,r[13]=h*S+u*N+f*Y+d*at,r[2]=g*T+x*_+p*k+m*z,r[6]=g*w+x*P+p*K+m*H,r[10]=g*R+x*U+p*F+m*rt,r[14]=g*S+x*N+p*Y+m*at,r[3]=b*T+v*_+y*k+C*z,r[7]=b*w+v*P+y*K+C*H,r[11]=b*R+v*U+y*F+C*rt,r[15]=b*S+v*N+y*Y+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],b=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,v=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,C=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,T=e*b+i*v+s*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=b*w,t[1]=(x*f*r-u*p*r-x*s*d+i*p*d+u*s*m-i*f*m)*w,t[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*m+i*l*m)*w,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*w,t[4]=v*w,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*w,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=y*w,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*m-e*u*m)*w,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=C*w,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*p+e*u*p)*w,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,b=l*c,v=l*h,y=l*u,C=i.x,T=i.y,w=i.z;return s[0]=(1-(x+m))*C,s[1]=(d+y)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+m))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(g+v)*w,s[9]=(p-b)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=bi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(a===bi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vl)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,g,x;if(a===bi)g=(o+r)*u,x=-2*u;else if(a===Vl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},yr=new D,On=new ne,yM=new D(0,0,0),_M=new D(1,1,1),Ki=new D,hl=new D,un=new D,Bm=new ne,zm=new Vn,ei=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zm.setFromEuler(this),this.setFromQuaternion(zm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vM=0,Vm=new D,_r=new Vn,xi=new ne,ul=new D,Go=new D,MM=new D,bM=new Vn,km=new D(1,0,0),Hm=new D(0,1,0),Gm=new D(0,0,1),Wm={type:"added"},SM={type:"removed"},vr={type:"childadded",child:null},iu={type:"childremoved",child:null},we=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ei,i=new Vn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new qt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(km,t)}rotateY(t){return this.rotateOnAxis(Hm,t)}rotateZ(t){return this.rotateOnAxis(Gm,t)}translateOnAxis(t,e){return Vm.copy(t).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(km,t)}translateY(t){return this.translateOnAxis(Hm,t)}translateZ(t){return this.translateOnAxis(Gm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ul.copy(t):ul.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Go,ul,this.up):xi.lookAt(ul,Go,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(xi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wm),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(SM),iu.child=t,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wm),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,MM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,bM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new D(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new D,yi=new D,su=new D,_i=new D,Mr=new D,br=new D,Xm=new D,ru=new D,ou=new D,au=new D,lu=new le,cu=new le,hu=new le,Ts=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),yi.subVectors(i,e),su.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(yi),l=Bn.dot(su),c=yi.dot(yi),h=yi.dot(su),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(t,e),cu.fromBufferAttribute(t,i),hu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lu,r.x),o.addScaledVector(cu,r.y),o.addScaledVector(hu,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),yi.subVectors(t,e),Bn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Bn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),br.subVectors(r,i),ru.subVectors(t,i);let l=Mr.dot(ru),c=br.dot(ru);if(l<=0&&c<=0)return e.copy(i);ou.subVectors(t,s);let h=Mr.dot(ou),u=br.dot(ou);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Mr,o);au.subVectors(t,r);let d=Mr.dot(au),g=br.dot(au);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(br,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Xm.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Xm,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Mr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},fl={h:0,s:0,l:0};function uu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=rd(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=uu(o,r,t+1/3),this.g=uu(o,r,t),this.b=uu(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=Qg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Kt.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ie(Xe.r*255,0,255))*65536+Math.round(Ie(Xe.g*255,0,255))*256+Math.round(Ie(Xe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Be){Kt.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(fl);let i=Jo(Ji.h,fl.h,e),s=Jo(Ji.s,fl.s,e),r=Jo(Ji.l,fl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Vt;Vt.NAMES=Qg;var EM=0,Ci=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=Bs(),this.name="",this.blending=Ir,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Au,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tu&&(i.blendSrc=this.blendSrc),this.blendDst!==Au&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Am&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new D,dl=new dt,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rm,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dl.fromBufferAttribute(this,e),dl.applyMatrix3(t),this.setXY(e,dl.x,dl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rm&&(t.usage=this.usage),t}};var Gl=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wl=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},wM=0,wn=new ne,fu=new we,Sr=new D,fn=new Ai,Wo=new Ai,Oe=new D,ce=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jg(t)?Wl:Gl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return fu.lookAt(t),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(fn.min,Wo.min),fn.expandByPoint(Oe),Oe.addVectors(fn.max,Wo.max),fn.expandByPoint(Oe)):(fn.expandByPoint(Wo.min),fn.expandByPoint(Wo.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(t,c),Oe.add(Sr)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,u=new D,f=new dt,d=new dt,g=new dt,x=new D,p=new D;function m(R,S,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[S].add(x),a[_].add(x),l[R].add(p),l[S].add(p),l[_].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,S=b.length;R<S;++R){let _=b[R],P=_.start,U=_.count;for(let N=P,k=P+U;N<k;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,y=new D,C=new D,T=new D;function w(R){C.fromBufferAttribute(s,R),T.copy(C);let S=a[R];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(T,S);let P=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,S=b.length;R<S;++R){let _=b[R],P=_.start,U=_.count;for(let N=P,k=P+U;N<k;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qm=new ne,vs=new is,pl=new Ri,Ym=new D,ml=new D,gl=new D,xl=new D,du=new D,yl=new D,$m=new D,_l=new D,ue=class extends we{constructor(t=new ce,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(du.fromBufferAttribute(u,t),o?yl.addScaledVector(du,h):yl.addScaledVector(du.sub(e),h))}e.add(yl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(pl.containsPoint(vs.origin)===!1&&(vs.intersectSphere(pl,Ym)===null||vs.origin.distanceToSquared(Ym)>(t.far-t.near)**2))&&(qm.copy(r).invert(),vs.copy(t.ray).applyMatrix4(qm),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=b,C=v;y<C;y+=3){let T=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);s=vl(this,m,t,i,c,h,u,T,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let b=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=vl(this,o,t,i,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=b,C=v;y<C;y+=3){let T=y,w=y+1,R=y+2;s=vl(this,m,t,i,c,h,u,T,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let b=p,v=p+1,y=p+2;s=vl(this,o,t,i,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function TM(n,t,e,i,s,r,o,a){let l;if(t.side===qe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;_l.copy(a),_l.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_l);return c<e.near||c>e.far?null:{distance:c,point:_l.clone(),object:n}}function vl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ml),n.getVertexPosition(l,gl),n.getVertexPosition(c,xl);let h=TM(n,t,e,i,ml,gl,xl,$m);if(h){let u=new D;Ts.getBarycoord($m,ml,gl,xl,u),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ts.getNormal(ml,gl,xl,f.normal),h.face=f,h.barycoord=u}return h}var Ps=class n extends ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(x,p,m,b,v,y,C,T,w,R,S){let _=y/w,P=C/R,U=y/2,N=C/2,k=T/2,K=w+1,F=R+1,Y=0,z=0,H=new D;for(let rt=0;rt<F;rt++){let at=rt*P-N;for(let Tt=0;Tt<K;Tt++){let Dt=Tt*_-U;H[x]=Dt*b,H[p]=at*v,H[m]=k,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(Tt/w),u.push(1-rt/R),Y+=1}}for(let rt=0;rt<R;rt++)for(let at=0;at<w;at++){let Tt=f+at+K*rt,Dt=f+at+K*(rt+1),Z=f+(at+1)+K*(rt+1),tt=f+(at+1)+K*rt;l.push(Tt,Dt,tt),l.push(Dt,Z,tt),z+=6}a.addGroup(d,z,S),d+=z,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function AM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function t0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var RM={clone:Vr,merge:Ze},CM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CM,this.fragmentShader=PM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=AM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xl=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new D,Zm=new dt,Km=new dt,Ve=class extends Xl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Zm,Km),e.subVectors(Km,Zm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Er=-90,wr=1,mf=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Er,wr,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Er,wr,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Er,wr,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Er,wr,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Er,wr,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Er,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ql=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gf=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ql(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:ts});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=pn),new mf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pu=new D,IM=new D,DM=new qt,dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pu.subVectors(i,e).cross(IM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||DM.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new Ri,Ml=new D,oa=class{constructor(t=new dn,e=new dn,i=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],b=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,p-d,y-m).normalize(),i[1].setComponents(l+r,f+c,p+d,y+m).normalize(),i[2].setComponents(l+o,f+h,p+g,y+b).normalize(),i[3].setComponents(l-o,f-h,p-g,y-b).normalize(),i[4].setComponents(l-a,f-u,p-x,y-v).normalize(),e===bi)i[5].setComponents(l+a,f+u,p+x,y+v).normalize();else if(e===Vl)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function e0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function LM(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tn=class n extends ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let b=m*f-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-b,0),x.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let v=b+c*m,y=b+c*(m+1),C=b+1+c*(m+1),T=b+1+c*m;d.push(v,y,T),d.push(y,C,T)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UM=`#ifdef USE_ALPHAHASH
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
#endif`,FM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VM=`#ifdef USE_AOMAP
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
#endif`,kM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HM=`#ifdef USE_BATCHING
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
#endif`,GM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,YM=`#ifdef USE_IRIDESCENCE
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
#endif`,$M=`#ifdef USE_BUMPMAP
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
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ib=`#define PI 3.141592653589793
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
} // validated`,sb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rb=`vec3 transformedNormal = objectNormal;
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
#endif`,ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fb=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,xb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mb=`#ifdef USE_GRADIENTMAP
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
}`,bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wb=`uniform bool receiveShadow;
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
#endif`,Tb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ib=`PhysicalMaterial material;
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
#endif`,Db=`struct PhysicalMaterial {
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
}`,Lb=`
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
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gb=`#if defined( USE_POINTS_UV )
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
#endif`,Wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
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
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,MS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bS=`#ifdef USE_SKINNING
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
#endif`,SS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ES=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NS=`uniform sampler2D t2D;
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`#include <common>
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
}`,VS=`#if DEPTH_PACKING == 3200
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
}`,kS=`#define DISTANCE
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
}`,HS=`#define DISTANCE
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`uniform float scale;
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
}`,qS=`uniform vec3 diffuse;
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
}`,YS=`#include <common>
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
}`,$S=`uniform vec3 diffuse;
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
}`,ZS=`#define LAMBERT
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
}`,KS=`#define LAMBERT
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
}`,JS=`#define MATCAP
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
}`,jS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,tE=`#define NORMAL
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
}`,eE=`#define PHONG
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
}`,nE=`#define PHONG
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
}`,iE=`#define STANDARD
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
}`,sE=`#define STANDARD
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
}`,rE=`#define TOON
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
}`,oE=`#define TOON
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
}`,aE=`uniform float size;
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
}`,lE=`uniform vec3 diffuse;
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
}`,cE=`#include <common>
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
}`,hE=`uniform vec3 color;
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
}`,uE=`uniform float rotation;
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
}`,fE=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:NM,alphahash_pars_fragment:UM,alphamap_fragment:FM,alphamap_pars_fragment:OM,alphatest_fragment:BM,alphatest_pars_fragment:zM,aomap_fragment:VM,aomap_pars_fragment:kM,batching_pars_vertex:HM,batching_vertex:GM,begin_vertex:WM,beginnormal_vertex:XM,bsdfs:qM,iridescence_fragment:YM,bumpmap_pars_fragment:$M,clipping_planes_fragment:ZM,clipping_planes_pars_fragment:KM,clipping_planes_pars_vertex:JM,clipping_planes_vertex:jM,color_fragment:QM,color_pars_fragment:tb,color_pars_vertex:eb,color_vertex:nb,common:ib,cube_uv_reflection_fragment:sb,defaultnormal_vertex:rb,displacementmap_pars_vertex:ob,displacementmap_vertex:ab,emissivemap_fragment:lb,emissivemap_pars_fragment:cb,colorspace_fragment:hb,colorspace_pars_fragment:ub,envmap_fragment:fb,envmap_common_pars_fragment:db,envmap_pars_fragment:pb,envmap_pars_vertex:mb,envmap_physical_pars_fragment:Tb,envmap_vertex:gb,fog_vertex:xb,fog_pars_vertex:yb,fog_fragment:_b,fog_pars_fragment:vb,gradientmap_pars_fragment:Mb,lightmap_pars_fragment:bb,lights_lambert_fragment:Sb,lights_lambert_pars_fragment:Eb,lights_pars_begin:wb,lights_toon_fragment:Ab,lights_toon_pars_fragment:Rb,lights_phong_fragment:Cb,lights_phong_pars_fragment:Pb,lights_physical_fragment:Ib,lights_physical_pars_fragment:Db,lights_fragment_begin:Lb,lights_fragment_maps:Nb,lights_fragment_end:Ub,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:Ob,logdepthbuf_pars_vertex:Bb,logdepthbuf_vertex:zb,map_fragment:Vb,map_pars_fragment:kb,map_particle_fragment:Hb,map_particle_pars_fragment:Gb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:Xb,morphinstance_vertex:qb,morphcolor_vertex:Yb,morphnormal_vertex:$b,morphtarget_pars_vertex:Zb,morphtarget_vertex:Kb,normal_fragment_begin:Jb,normal_fragment_maps:jb,normal_pars_fragment:Qb,normal_pars_vertex:tS,normal_vertex:eS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:sS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:oS,opaque_fragment:aS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:hS,dithering_fragment:uS,dithering_pars_fragment:fS,roughnessmap_fragment:dS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:xS,shadowmask_pars_fragment:yS,skinbase_vertex:_S,skinning_pars_vertex:vS,skinning_vertex:MS,skinnormal_vertex:bS,specularmap_fragment:SS,specularmap_pars_fragment:ES,tonemapping_fragment:wS,tonemapping_pars_fragment:TS,transmission_fragment:AS,transmission_pars_fragment:RS,uv_pars_fragment:CS,uv_pars_vertex:PS,uv_vertex:IS,worldpos_vertex:DS,background_vert:LS,background_frag:NS,backgroundCube_vert:US,backgroundCube_frag:FS,cube_vert:OS,cube_frag:BS,depth_vert:zS,depth_frag:VS,distanceRGBA_vert:kS,distanceRGBA_frag:HS,equirect_vert:GS,equirect_frag:WS,linedashed_vert:XS,linedashed_frag:qS,meshbasic_vert:YS,meshbasic_frag:$S,meshlambert_vert:ZS,meshlambert_frag:KS,meshmatcap_vert:JS,meshmatcap_frag:jS,meshnormal_vert:QS,meshnormal_frag:tE,meshphong_vert:eE,meshphong_frag:nE,meshphysical_vert:iE,meshphysical_frag:sE,meshtoon_vert:rE,meshtoon_frag:oE,points_vert:aE,points_frag:lE,shadow_vert:cE,shadow_frag:hE,sprite_vert:uE,sprite_frag:fE},xt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Qn={basic:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ze([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ze([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ze([xt.points,xt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ze([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ze([xt.common,xt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ze([xt.sprite,xt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ze([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ze([xt.lights,xt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Qn.physical={uniforms:Ze([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var bl={r:0,b:0,g:0},bs=new ei,dE=new ne;function pE(n,t,e,i,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,y=g(b);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===dc)?(h===void 0&&(h=new ue(new Ps(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Vr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(v.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dE.makeRotationFromEuler(bs)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==re,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new Tn(2,2),new on({name:"BackgroundMaterial",uniforms:Vr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,v){b.getRGB(bl,t0(n)),i.buffers.color.setClear(bl.r,bl.g,bl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:p}}function mE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,P,U,N,k){let K=!1,F=u(N,U,P);r!==F&&(r=F,c(r.object)),K=d(_,N,U,k),K&&g(_,N,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(_,P,U,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,P,U){let N=U.wireframe===!0,k=i[_.id];k===void 0&&(k={},i[_.id]=k);let K=k[P.id];K===void 0&&(K={},k[P.id]=K);let F=K[N];return F===void 0&&(F=f(l()),K[N]=F),F}function f(_){let P=[],U=[],N=[];for(let k=0;k<e;k++)P[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:N,object:_,attributes:{},index:null}}function d(_,P,U,N){let k=r.attributes,K=P.attributes,F=0,Y=U.getAttributes();for(let z in Y)if(Y[z].location>=0){let rt=k[z],at=K[z];if(at===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),rt===void 0||rt.attribute!==at||at&&rt.data!==at.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(_,P,U,N){let k={},K=P.attributes,F=0,Y=U.getAttributes();for(let z in Y)if(Y[z].location>=0){let rt=K[z];rt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));let at={};at.attribute=rt,rt&&rt.data&&(at.data=rt.data),k[z]=at,F++}r.attributes=k,r.attributesNum=F,r.index=N}function x(){let _=r.newAttributes;for(let P=0,U=_.length;P<U;P++)_[P]=0}function p(_){m(_,0)}function m(_,P){let U=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;U[_]=1,N[_]===0&&(n.enableVertexAttribArray(_),N[_]=1),k[_]!==P&&(n.vertexAttribDivisor(_,P),k[_]=P)}function b(){let _=r.newAttributes,P=r.enabledAttributes;for(let U=0,N=P.length;U<N;U++)P[U]!==_[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function v(_,P,U,N,k,K,F){F===!0?n.vertexAttribIPointer(_,P,U,k,K):n.vertexAttribPointer(_,P,U,N,k,K)}function y(_,P,U,N){x();let k=N.attributes,K=U.getAttributes(),F=P.defaultAttributeValues;for(let Y in K){let z=K[Y];if(z.location>=0){let H=k[Y];if(H===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(H=_.instanceColor)),H!==void 0){let rt=H.normalized,at=H.itemSize,Tt=t.get(H);if(Tt===void 0)continue;let Dt=Tt.buffer,Z=Tt.type,tt=Tt.bytesPerElement,X=Z===n.INT||Z===n.UNSIGNED_INT||H.gpuType===Jf;if(H.isInterleavedBufferAttribute){let G=H.data,Q=G.stride,et=H.offset;if(G.isInstancedInterleavedBuffer){for(let pt=0;pt<z.locationSize;pt++)m(z.location+pt,G.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pt=0;pt<z.locationSize;pt++)p(z.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let pt=0;pt<z.locationSize;pt++)v(z.location+pt,at/z.locationSize,Z,rt,Q*tt,(et+at/z.locationSize*pt)*tt,X)}else{if(H.isInstancedBufferAttribute){for(let G=0;G<z.locationSize;G++)m(z.location+G,H.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let G=0;G<z.locationSize;G++)p(z.location+G);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let G=0;G<z.locationSize;G++)v(z.location+G,at/z.locationSize,Z,rt,at*tt,at/z.locationSize*G*tt,X)}}else if(F!==void 0){let rt=F[Y];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(z.location,rt);break;case 3:n.vertexAttrib3fv(z.location,rt);break;case 4:n.vertexAttrib4fv(z.location,rt);break;default:n.vertexAttrib1fv(z.location,rt)}}}}b()}function C(){R();for(let _ in i){let P=i[_];for(let U in P){let N=P[U];for(let k in N)h(N[k].object),delete N[k];delete P[U]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let P=i[_.id];for(let U in P){let N=P[U];for(let k in N)h(N[k].object),delete N[k];delete P[U]}delete i[_.id]}function w(_){for(let P in i){let U=i[P];if(U[_.id]===void 0)continue;let N=U[_.id];for(let k in N)h(N[k].object),delete N[k];delete U[_.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function gE(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==zn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==wi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!R)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function yE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new dn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:i,v=b*4,y=m.clippingState||null;l.value=y,y=h(g,f,v,d);for(let C=0;C!==v;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function _E(n){let t=new WeakMap;function e(o,a){return a===Uu?o.mapping=Fr:a===Fu&&(o.mapping=Or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uu||a===Fu)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var kr=class extends Xl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cr=4,Jm=[.125,.215,.35,.446,.526,.582],As=20,mu=new kr,jm=new Vt,gu=null,xu=0,yu=0,_u=!1,Es=(1+Math.sqrt(5))/2,Tr=1/Es,Qm=[new D(-Es,Tr,0),new D(Es,Tr,0),new D(-Tr,0,Es),new D(Tr,0,Es),new D(0,Es,-Tr),new D(0,Es,Tr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gu,xu,yu),this._renderer.xr.enabled=_u,t.scissorTest=!1,Sl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fr||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Di,format:zn,colorSpace:Yr,depthBuffer:!1},s=tg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tg(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vE(r)),this._blurMaterial=ME(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,mu)}_sceneToCubeUV(t,e,i,s){let a=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(jm),h.toneMapping=es,h.autoClear=!1;let d=new kn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ue(new Ps,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(jm),x=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Sl(s,b*v,m>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fr||t.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Sl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,mu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qm[(s-r-1)%Qm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):As;p>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${As}`);let m=[],b=0;for(let w=0;w<As;++w){let R=w/x,S=Math.exp(-R*R/2);m.push(S),w===0?b+=S:w<p&&(b+=2*S)}for(let w=0;w<m.length;w++)m[w]=m[w]/b;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],C=3*y*(s>v-Cr?s-v+Cr:0),T=4*(this._cubeSize-y);Sl(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(u,mu)}};function vE(n){let t=[],e=[],i=[],s=n,r=n-Cr+1+Jm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Cr?l=Jm[o-n+Cr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,b=new Float32Array(x*g*d),v=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,R=T>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];b.set(S,x*g*T),v.set(f,p*g*T);let _=[T,T,T,T,T,T];y.set(_,m*g*T)}let C=new ce;C.setAttribute("position",new De(b,x)),C.setAttribute("uv",new De(v,p)),C.setAttribute("faceIndex",new De(y,m)),t.push(C),s>Cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tg(n,t,e){let i=new rn(n,t,e);return i.texture.mapping=dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ME(n,t,e){let i=new Float32Array(As),s=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:od(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function eg(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:od(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function ng(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function od(){return`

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
	`}function bE(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uu||l===Fu,h=l===Fr||l===Or;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hr(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Hr(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function SE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function EE(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let v=0,y=b.length;v<y;v+=3){let C=b[v+0],T=b[v+1],w=b[v+2];f.push(C,T,T,w,w,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let C=v+0,T=v+1,w=v+2;f.push(C,T,T,w,w,C)}}else return;let p=new(jg(f)?Wl:Gl)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,i,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let m=0;for(let b=0;b<g;b++)m+=d[b]*x[b];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function TE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function AE(n,t,e){let i=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*C*4*u),w=new Hl(T,y,C,u);w.type=ti,w.needsUpdate=!0;let R=v*4;for(let _=0;_<u;_++){let P=p[_],U=m[_],N=b[_],k=y*C*4*_;for(let K=0;K<P.count;K++){let F=K*R;d===!0&&(s.fromBufferAttribute(P,K),T[k+F+0]=s.x,T[k+F+1]=s.y,T[k+F+2]=s.z,T[k+F+3]=0),g===!0&&(s.fromBufferAttribute(U,K),T[k+F+4]=s.x,T[k+F+5]=s.y,T[k+F+6]=s.z,T[k+F+7]=0),x===!0&&(s.fromBufferAttribute(N,K),T[k+F+8]=s.x,T[k+F+9]=s.y,T[k+F+10]=s.z,T[k+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new dt(y,C)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function RE(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yl=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h=Dr){if(h!==Dr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Dr&&(i=Cs),i===void 0&&h===zr&&(i=Br),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},n0=new Je,ig=new Yl(1,1),i0=new Hl,s0=new pf,r0=new ql,sg=[],rg=[],og=new Float32Array(16),ag=new Float32Array(9),lg=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sg[s];if(r===void 0&&(r=new Float32Array(s),sg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mc(n,t){let e=rg[t];e===void 0&&(e=new Int32Array(t),rg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function CE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function PE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function IE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function DE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function LE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;lg.set(i),n.uniformMatrix2fv(this.addr,!1,lg),Ne(e,i)}}function NE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;ag.set(i),n.uniformMatrix3fv(this.addr,!1,ag),Ne(e,i)}}function UE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;og.set(i),n.uniformMatrix4fv(this.addr,!1,og),Ne(e,i)}}function FE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function OE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function BE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function zE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function VE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function HE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function GE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function WE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ig.compareFunction=Kg,r=ig):r=n0,e.setTexture2D(t||r,s)}function XE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||s0,s)}function qE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||r0,s)}function YE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||i0,s)}function $E(n){switch(n){case 5126:return CE;case 35664:return PE;case 35665:return IE;case 35666:return DE;case 35674:return LE;case 35675:return NE;case 35676:return UE;case 5124:case 35670:return FE;case 35667:case 35671:return OE;case 35668:case 35672:return BE;case 35669:case 35673:return zE;case 5125:return VE;case 36294:return kE;case 36295:return HE;case 36296:return GE;case 35678:case 36198:case 36298:case 36306:case 35682:return WE;case 35679:case 36299:case 36307:return XE;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return YE}}function ZE(n,t){n.uniform1fv(this.addr,t)}function KE(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function JE(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function jE(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function QE(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function t1(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function e1(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function n1(n,t){n.uniform1iv(this.addr,t)}function i1(n,t){n.uniform2iv(this.addr,t)}function s1(n,t){n.uniform3iv(this.addr,t)}function r1(n,t){n.uniform4iv(this.addr,t)}function o1(n,t){n.uniform1uiv(this.addr,t)}function a1(n,t){n.uniform2uiv(this.addr,t)}function l1(n,t){n.uniform3uiv(this.addr,t)}function c1(n,t){n.uniform4uiv(this.addr,t)}function h1(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||n0,r[o])}function u1(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||s0,r[o])}function f1(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r0,r[o])}function d1(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||i0,r[o])}function p1(n){switch(n){case 5126:return ZE;case 35664:return KE;case 35665:return JE;case 35666:return jE;case 35674:return QE;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}var xf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$E(e.type)}},yf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p1(e.type)}},_f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vu=/(\w+)(\])?(\[|\.)?/g;function cg(n,t){n.seq.push(t),n.map[t.id]=t}function m1(n,t,e){let i=n.name,s=i.length;for(vu.lastIndex=0;;){let r=vu.exec(i),o=vu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cg(e,c===void 0?new xf(a,n,t):new yf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new _f(a),cg(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);m1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function hg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var g1=37297,x1=0;function y1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ug=new qt;function _1(n){Kt._getMatrix(ug,Kt.workingColorSpace,n);let t=`mat3( ${ug.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case pc:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y1(n.getShaderSource(t),o)}else return s}function v1(n,t){let e=_1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M1(n,t){let e;switch(t){case Dv:e="Linear";break;case Lv:e="Reinhard";break;case Nv:e="Cineon";break;case Uv:e="ACESFilmic";break;case Ov:e="AgX";break;case Bv:e="Neutral";break;case Fv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new D;function b1(){Kt.getLuminanceCoefficients(El);let n=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function E1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function w1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Zo(n){return n!==""}function dg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(n){return n.replace(T1,R1)}var A1=new Map;function R1(n,t){let e=Gt[t];if(e===void 0){let i=A1.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vf(e)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(n){return n.replace(C1,P1)}function P1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function I1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Og?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function D1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fr:case Or:t="ENVMAP_TYPE_CUBE";break;case dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Or:t="ENVMAP_MODE_REFRACTION";break}return t}function N1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bg:t="ENVMAP_BLENDING_MULTIPLY";break;case Pv:t="ENVMAP_BLENDING_MIX";break;case Iv:t="ENVMAP_BLENDING_ADD";break}return t}function U1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function F1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=I1(e),c=D1(e),h=L1(e),u=N1(e),f=U1(e),d=S1(e),g=E1(r),x=s.createProgram(),p,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(p=[gg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[gg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Gt.tonemapping_pars_fragment:"",e.toneMapping!==es?M1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),b1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=vf(o),o=dg(o,e),o=pg(o,e),a=vf(a),a=dg(a,e),a=pg(a,e),o=mg(o),a=mg(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=b+p+o,y=b+m+a,C=hg(s,s.VERTEX_SHADER,v),T=hg(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(T).trim(),K=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,T);else{let Y=fg(s,C,"vertex"),z=fg(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+Y+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||k==="")&&(F=!1);F&&(P.diagnostics={runnable:K,programLog:U,vertexShader:{log:N,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(C),s.deleteShader(T),R=new Nr(s,x),S=w1(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,g1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var O1=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bf(t),e.set(t,i)),i}},bf=class{constructor(t){this.id=O1++,this.code=t,this.usedTimes=0}};function B1(n,t,e,i,s,r,o){let a=new ra,l=new Mf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,_,P,U,N){let k=U.fog,K=N.geometry,F=S.isMeshStandardMaterial?U.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),z=Y&&Y.mapping===dc?Y.image.height:null,H=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,at=rt!==void 0?rt.length:0,Tt=0;K.morphAttributes.position!==void 0&&(Tt=1),K.morphAttributes.normal!==void 0&&(Tt=2),K.morphAttributes.color!==void 0&&(Tt=3);let Dt,Z,tt,X;if(H){let se=Qn[H];Dt=se.vertexShader,Z=se.fragmentShader}else Dt=S.vertexShader,Z=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let G=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),et=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,gt=!!S.map,Lt=!!S.matcap,Ht=!!Y,I=!!S.aoMap,Bt=!!S.lightMap,At=!!S.bumpMap,Nt=!!S.normalMap,_t=!!S.displacementMap,Yt=!!S.emissiveMap,wt=!!S.metalnessMap,A=!!S.roughnessMap,M=S.anisotropy>0,V=S.clearcoat>0,j=S.dispersion>0,it=S.iridescence>0,nt=S.sheen>0,Rt=S.transmission>0,ht=M&&!!S.anisotropyMap,bt=V&&!!S.clearcoatMap,Zt=V&&!!S.clearcoatNormalMap,$=V&&!!S.clearcoatRoughnessMap,st=it&&!!S.iridescenceMap,mt=it&&!!S.iridescenceThicknessMap,yt=nt&&!!S.sheenColorMap,ut=nt&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Ot=!!S.specularColorMap,$t=!!S.specularIntensityMap,L=Rt&&!!S.transmissionMap,ft=Rt&&!!S.thicknessMap,J=!!S.gradientMap,ot=!!S.alphaMap,St=S.alphaTest>0,vt=!!S.alphaHash,Wt=!!S.extensions,ve=es;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ve=n.toneMapping);let Ge={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:Z,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:et,instancingColor:et&&N.instanceColor!==null,instancingMorph:et&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Yr,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:Lt,envMap:Ht,envMapMode:Ht&&Y.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:Bt,bumpMap:At,normalMap:Nt,displacementMap:f&&_t,emissiveMap:Yt,normalMapObjectSpace:Nt&&S.normalMapType===kv,normalMapTangentSpace:Nt&&S.normalMapType===Zg,metalnessMap:wt,roughnessMap:A,anisotropy:M,anisotropyMap:ht,clearcoat:V,clearcoatMap:bt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:$,dispersion:j,iridescence:it,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:nt,sheenColorMap:yt,sheenRoughnessMap:ut,specularMap:zt,specularColorMap:Ot,specularIntensityMap:$t,transmission:Rt,transmissionMap:L,thicknessMap:ft,gradientMap:J,opaque:S.transparent===!1&&S.blending===Ir&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:St,alphaHash:vt,combine:S.combine,mapUv:gt&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:At&&x(S.bumpMap.channel),normalMapUv:Nt&&x(S.normalMap.channel),displacementMapUv:_t&&x(S.displacementMap.channel),emissiveMapUv:Yt&&x(S.emissiveMap.channel),metalnessMapUv:wt&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:ht&&x(S.anisotropyMap.channel),clearcoatMapUv:bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(S.sheenRoughnessMap.channel),specularMapUv:zt&&x(S.specularMap.channel),specularColorMapUv:Ot&&x(S.specularColorMap.channel),specularIntensityMapUv:$t&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ft&&x(S.thicknessMap.channel),alphaMapUv:ot&&x(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Nt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!K.attributes.uv&&(gt||ot),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Q,skinning:N.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Tt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:Yt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ce,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(_,S),v(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let _=g[S.type],P;if(_){let U=Qn[_];P=RM.clone(U.uniforms)}else P=S.uniforms;return P}function C(S,_){let P;for(let U=0,N=h.length;U<N;U++){let k=h[U];if(k.cacheKey===_){P=k,++P.usedTimes;break}}return P===void 0&&(P=new F1(n,_,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:R}}function z1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function V1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||V1),i.length>1&&i.sort(f||xg),s.length>1&&s.sort(f||xg)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function k1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yg,n.set(i,[o])):s>=r.length?(o=new yg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function H1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function G1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var W1=0;function X1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q1(n){let t=new H1,e=G1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ne,o=new ne;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,b=0,v=0,y=0,C=0,T=0,w=0;c.sort(X1);for(let S=0,_=c.length;S<_;S++){let P=c[S],U=P.color,N=P.intensity,k=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],N);w++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,z=e.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=F,d++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(U).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[x]=F;let Y=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,Y.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=Y.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=K,y++}x++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(U).multiplyScalar(N),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=F,p++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let Y=P.shadow,z=e.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=F,g++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(N),F.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[m]=F,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=w,i.version=W1++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function _g(n){let t=new q1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _g(n),t.set(s,[a])):r>=o.length?(a=new _g(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var aa=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sf=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function K1(n,t,e){let i=new oa,s=new dt,r=new dt,o=new le,a=new aa({depthPacking:sd}),l=new Sf,c={},h=e.maxTextureSize,u={[ns]:qe,[qe]:ns,[Ce]:Ce},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:$1,fragmentShader:Z1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Og;let m=this.type;this.render=function(T,w,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),_=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ts),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=m!==vi&&this.type===vi,k=m===vi&&this.type!==vi;for(let K=0,F=T.length;K<F;K++){let Y=T[K],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();if(s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y)),z.map===null||N===!0||k===!0){let at=this.type!==vi?{minFilter:mn,magFilter:mn}:{};z.map!==null&&z.map.dispose(),z.map=new rn(s.x,s.y,at),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let rt=z.getViewportCount();for(let at=0;at<rt;at++){let Tt=z.getViewport(at);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),U.viewport(o),z.updateMatrices(Y,at),i=z.getFrustum(),y(w,R,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===vi&&b(z,R),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,_,P)};function b(T,w){let R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new rn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(w,null,R,d,x,null)}function v(T,w,R,S){let _=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)_=P;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=_.uuid,N=w.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let K=k[N];K===void 0&&(K=_.clone(),k[N]=K,w.addEventListener("dispose",C)),_=K}if(_.visible=w.visible,_.wireframe=w.wireframe,S===vi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=n.properties.get(_);U.light=R}return _}function y(T,w,R,S,_){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===vi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let N=t.update(T),k=T.material;if(Array.isArray(k)){let K=N.groups;for(let F=0,Y=K.length;F<Y;F++){let z=K[F],H=k[z.materialIndex];if(H&&H.visible){let rt=v(T,H,S,_);T.onBeforeShadow(n,T,w,R,N,rt,z),n.renderBufferDirect(R,null,N,rt,T,z),T.onAfterShadow(n,T,w,R,N,rt,z)}}}else if(k.visible){let K=v(T,k,S,_);T.onBeforeShadow(n,T,w,R,N,K,null),n.renderBufferDirect(R,null,N,K,T,null),T.onAfterShadow(n,T,w,R,N,K,null)}}let U=T.children;for(let N=0,k=U.length;N<k;N++)y(U[N],w,R,S,_)}function C(T){T.target.removeEventListener("dispose",C);for(let R in c){let S=c[R],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var J1={[Ru]:Cu,[Pu]:Lu,[Iu]:Nu,[Ur]:Du,[Cu]:Ru,[Lu]:Pu,[Nu]:Iu,[Du]:Ur};function j1(n,t){function e(){let L=!1,ft=new le,J=null,ot=new le(0,0,0,0);return{setMask:function(St){J!==St&&!L&&(n.colorMask(St,St,St,St),J=St)},setLocked:function(St){L=St},setClear:function(St,vt,Wt,ve,Ge){Ge===!0&&(St*=ve,vt*=ve,Wt*=ve),ft.set(St,vt,Wt,ve),ot.equals(ft)===!1&&(n.clearColor(St,vt,Wt,ve),ot.copy(ft))},reset:function(){L=!1,J=null,ot.set(-1,0,0,0)}}}function i(){let L=!1,ft=!1,J=null,ot=null,St=null;return{setReversed:function(vt){if(ft!==vt){let Wt=t.get("EXT_clip_control");ft?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let ve=St;St=null,this.setClear(ve)}ft=vt},getReversed:function(){return ft},setTest:function(vt){vt?G(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(vt){J!==vt&&!L&&(n.depthMask(vt),J=vt)},setFunc:function(vt){if(ft&&(vt=J1[vt]),ot!==vt){switch(vt){case Ru:n.depthFunc(n.NEVER);break;case Cu:n.depthFunc(n.ALWAYS);break;case Pu:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Iu:n.depthFunc(n.EQUAL);break;case Du:n.depthFunc(n.GEQUAL);break;case Lu:n.depthFunc(n.GREATER);break;case Nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=vt}},setLocked:function(vt){L=vt},setClear:function(vt){St!==vt&&(ft&&(vt=1-vt),n.clearDepth(vt),St=vt)},reset:function(){L=!1,J=null,ot=null,St=null,ft=!1}}}function s(){let L=!1,ft=null,J=null,ot=null,St=null,vt=null,Wt=null,ve=null,Ge=null;return{setTest:function(se){L||(se?G(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(se){ft!==se&&!L&&(n.stencilMask(se),ft=se)},setFunc:function(se,Nn,di){(J!==se||ot!==Nn||St!==di)&&(n.stencilFunc(se,Nn,di),J=se,ot=Nn,St=di)},setOp:function(se,Nn,di){(vt!==se||Wt!==Nn||ve!==di)&&(n.stencilOp(se,Nn,di),vt=se,Wt=Nn,ve=di)},setLocked:function(se){L=se},setClear:function(se){Ge!==se&&(n.clearStencil(se),Ge=se)},reset:function(){L=!1,ft=null,J=null,ot=null,St=null,vt=null,Wt=null,ve=null,Ge=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,b=null,v=null,y=null,C=null,T=null,w=new Vt(0,0,0),R=0,S=!1,_=null,P=null,U=null,N=null,k=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=Y>=2);let H=null,rt={},at=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Dt=new le().fromArray(at),Z=new le().fromArray(Tt);function tt(L,ft,J,ot){let St=new Uint8Array(4),vt=n.createTexture();n.bindTexture(L,vt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<J;Wt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(ft+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return vt}let X={};X[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(Ur),At(!1),Nt(vm),G(n.CULL_FACE),I(ts);function G(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Q(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function et(L,ft){return u[L]!==ft?(n.bindFramebuffer(L,ft),u[L]=ft,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function pt(L,ft){let J=d,ot=!1;if(L){J=f.get(ft),J===void 0&&(J=[],f.set(ft,J));let St=L.textures;if(J.length!==St.length||J[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Wt=St.length;vt<Wt;vt++)J[vt]=n.COLOR_ATTACHMENT0+vt;J.length=St.length,ot=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ot=!0);ot&&n.drawBuffers(J)}function gt(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let Lt={[ws]:n.FUNC_ADD,[dv]:n.FUNC_SUBTRACT,[pv]:n.FUNC_REVERSE_SUBTRACT};Lt[mv]=n.MIN,Lt[gv]=n.MAX;let Ht={[xv]:n.ZERO,[yv]:n.ONE,[_v]:n.SRC_COLOR,[Tu]:n.SRC_ALPHA,[wv]:n.SRC_ALPHA_SATURATE,[Sv]:n.DST_COLOR,[Mv]:n.DST_ALPHA,[vv]:n.ONE_MINUS_SRC_COLOR,[Au]:n.ONE_MINUS_SRC_ALPHA,[Ev]:n.ONE_MINUS_DST_COLOR,[bv]:n.ONE_MINUS_DST_ALPHA,[Tv]:n.CONSTANT_COLOR,[Av]:n.ONE_MINUS_CONSTANT_COLOR,[Rv]:n.CONSTANT_ALPHA,[Cv]:n.ONE_MINUS_CONSTANT_ALPHA};function I(L,ft,J,ot,St,vt,Wt,ve,Ge,se){if(L===ts){x===!0&&(Q(n.BLEND),x=!1);return}if(x===!1&&(G(n.BLEND),x=!0),L!==fv){if(L!==p||se!==S){if((m!==ws||y!==ws)&&(n.blendEquation(n.FUNC_ADD),m=ws,y=ws),se)switch(L){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mm:n.blendFunc(n.ONE,n.ONE);break;case bm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sm:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mm:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sm:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,v=null,C=null,T=null,w.set(0,0,0),R=0,p=L,S=se}return}St=St||ft,vt=vt||J,Wt=Wt||ot,(ft!==m||St!==y)&&(n.blendEquationSeparate(Lt[ft],Lt[St]),m=ft,y=St),(J!==b||ot!==v||vt!==C||Wt!==T)&&(n.blendFuncSeparate(Ht[J],Ht[ot],Ht[vt],Ht[Wt]),b=J,v=ot,C=vt,T=Wt),(ve.equals(w)===!1||Ge!==R)&&(n.blendColor(ve.r,ve.g,ve.b,Ge),w.copy(ve),R=Ge),p=L,S=!1}function Bt(L,ft){L.side===Ce?Q(n.CULL_FACE):G(n.CULL_FACE);let J=L.side===qe;ft&&(J=!J),At(J),L.blending===Ir&&L.transparent===!1?I(ts):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;a.setTest(ot),ot&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(L){_!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),_=L)}function Nt(L){L!==hv?(G(n.CULL_FACE),L!==P&&(L===vm?n.cullFace(n.BACK):L===uv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),P=L}function _t(L){L!==U&&(F&&n.lineWidth(L),U=L)}function Yt(L,ft,J){L?(G(n.POLYGON_OFFSET_FILL),(N!==ft||k!==J)&&(n.polygonOffset(ft,J),N=ft,k=J)):Q(n.POLYGON_OFFSET_FILL)}function wt(L){L?G(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function A(L){L===void 0&&(L=n.TEXTURE0+K-1),H!==L&&(n.activeTexture(L),H=L)}function M(L,ft,J){J===void 0&&(H===null?J=n.TEXTURE0+K-1:J=H);let ot=rt[J];ot===void 0&&(ot={type:void 0,texture:void 0},rt[J]=ot),(ot.type!==L||ot.texture!==ft)&&(H!==J&&(n.activeTexture(J),H=J),n.bindTexture(L,ft||X[L]),ot.type=L,ot.texture=ft)}function V(){let L=rt[H];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(L){Dt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Dt.copy(L))}function ut(L){Z.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function zt(L,ft){let J=c.get(ft);J===void 0&&(J=new WeakMap,c.set(ft,J));let ot=J.get(L);ot===void 0&&(ot=n.getUniformBlockIndex(ft,L.name),J.set(L,ot))}function Ot(L,ft){let ot=c.get(ft).get(L);l.get(ft)!==ot&&(n.uniformBlockBinding(ft,ot,L.__bindingPointIndex),l.set(ft,ot))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,rt={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,b=null,v=null,y=null,C=null,T=null,w=new Vt(0,0,0),R=0,S=!1,_=null,P=null,U=null,N=null,k=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:Q,bindFramebuffer:et,drawBuffers:pt,useProgram:gt,setBlending:I,setMaterial:Bt,setFlipSided:At,setCullFace:Nt,setLineWidth:_t,setPolygonOffset:Yt,setScissorTest:wt,activeTexture:A,bindTexture:M,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:st,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Ot,texStorage2D:Zt,texStorage3D:$,texSubImage2D:nt,texSubImage3D:Rt,compressedTexSubImage2D:ht,compressedTexSubImage3D:bt,scissor:yt,viewport:ut,reset:$t}}function vg(n,t,e,i){let s=Q1(i);switch(e){case Gg:return n*t;case Xg:return n*t;case qg:return n*t*2;case td:return n*t/s.components*s.byteLength;case ed:return n*t/s.components*s.byteLength;case Yg:return n*t*2/s.components*s.byteLength;case nd:return n*t*2/s.components*s.byteLength;case Wg:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case id:return n*t*4/s.components*s.byteLength;case Nl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:case ku:return Math.max(n,16)*Math.max(t,8)/4;case Bu:case Vu:return Math.max(n,8)*Math.max(t,8)/2;case Hu:case Gu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $u:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ju:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ef:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bl:case of:case af:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $g:case lf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cf:case hf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q1(n){switch(n){case wi:case Vg:return{byteLength:1,components:1};case na:case kg:case Di:return{byteLength:2,components:1};case jf:case Qf:return{byteLength:2,components:4};case Cs:case Jf:case ti:return{byteLength:4,components:1};case Hg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function tw(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):sa("canvas")}function x(A,M,V){let j=1,it=wt(A);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let nt=Math.floor(j*it.width),Rt=Math.floor(j*it.height);u===void 0&&(u=g(nt,Rt));let ht=M?g(nt,Rt):u;return ht.width=nt,ht.height=Rt,ht.getContext("2d").drawImage(A,0,0,nt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+nt+"x"+Rt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,M,V,j,it=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let nt=M;if(M===n.RED&&(V===n.FLOAT&&(nt=n.R32F),V===n.HALF_FLOAT&&(nt=n.R16F),V===n.UNSIGNED_BYTE&&(nt=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.R8UI),V===n.UNSIGNED_SHORT&&(nt=n.R16UI),V===n.UNSIGNED_INT&&(nt=n.R32UI),V===n.BYTE&&(nt=n.R8I),V===n.SHORT&&(nt=n.R16I),V===n.INT&&(nt=n.R32I)),M===n.RG&&(V===n.FLOAT&&(nt=n.RG32F),V===n.HALF_FLOAT&&(nt=n.RG16F),V===n.UNSIGNED_BYTE&&(nt=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.RG8UI),V===n.UNSIGNED_SHORT&&(nt=n.RG16UI),V===n.UNSIGNED_INT&&(nt=n.RG32UI),V===n.BYTE&&(nt=n.RG8I),V===n.SHORT&&(nt=n.RG16I),V===n.INT&&(nt=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),V===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),V===n.UNSIGNED_INT&&(nt=n.RGB32UI),V===n.BYTE&&(nt=n.RGB8I),V===n.SHORT&&(nt=n.RGB16I),V===n.INT&&(nt=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),V===n.UNSIGNED_INT&&(nt=n.RGBA32UI),V===n.BYTE&&(nt=n.RGBA8I),V===n.SHORT&&(nt=n.RGBA16I),V===n.INT&&(nt=n.RGBA32I)),M===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),M===n.RGBA){let Rt=it?pc:Kt.getTransfer(j);V===n.FLOAT&&(nt=n.RGBA32F),V===n.HALF_FLOAT&&(nt=n.RGBA16F),V===n.UNSIGNED_BYTE&&(nt=Rt===re?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(A,M){let V;return A?M===null||M===Cs||M===Br?V=n.DEPTH24_STENCIL8:M===ti?V=n.DEPTH32F_STENCIL8:M===na&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Cs||M===Br?V=n.DEPTH_COMPONENT24:M===ti?V=n.DEPTH_COMPONENT32F:M===na&&(V=n.DEPTH_COMPONENT16),V}function C(A,M){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&h.delete(M)}function w(A){let M=A.target;M.removeEventListener("dispose",w),_(M)}function R(A){let M=i.get(A);if(M.__webglInit===void 0)return;let V=A.source,j=f.get(V);if(j){let it=j[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(A),Object.keys(j).length===0&&f.delete(V)}i.remove(A)}function S(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let V=A.source,j=f.get(V);delete j[M.__cacheKey],o.memory.textures--}function _(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let it=0;it<M.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(M.__webglFramebuffer[j][it]);else n.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)n.deleteFramebuffer(M.__webglFramebuffer[j]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=A.textures;for(let j=0,it=V.length;j<it;j++){let nt=i.get(V[j]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(A)}let P=0;function U(){P=0}function N(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function k(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function K(A,M){let V=i.get(A);if(A.isVideoTexture&&_t(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,A,M);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function F(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function Y(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,M);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function z(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){tt(V,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let H={[Ei]:n.REPEAT,[Rs]:n.CLAMP_TO_EDGE,[Ou]:n.MIRRORED_REPEAT},rt={[mn]:n.NEAREST,[zv]:n.NEAREST_MIPMAP_NEAREST,[sl]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Yh]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},at={[Hv]:n.NEVER,[$v]:n.ALWAYS,[Gv]:n.LESS,[Kg]:n.LEQUAL,[Wv]:n.EQUAL,[Yv]:n.GEQUAL,[Xv]:n.GREATER,[qv]:n.NOTEQUAL};function Tt(A,M){if(M.type===ti&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===pn||M.magFilter===Yh||M.magFilter===sl||M.magFilter===Mi||M.minFilter===pn||M.minFilter===Yh||M.minFilter===sl||M.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,H[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,H[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,H[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,rt[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,rt[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==sl&&M.minFilter!==Mi||M.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Dt(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let j=M.source,it=f.get(j);it===void 0&&(it={},f.set(j,it));let nt=k(M);if(nt!==A.__cacheKey){it[nt]===void 0&&(it[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[nt].usedTimes++;let Rt=it[A.__cacheKey];Rt!==void 0&&(it[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(M)),A.__cacheKey=nt,A.__webglTexture=it[nt].texture}return V}function Z(A,M,V){let j=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=n.TEXTURE_3D);let it=Dt(A,M),nt=M.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+V);let Rt=i.get(nt);if(nt.version!==Rt.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let ht=Kt.getPrimaries(Kt.workingColorSpace),bt=M.colorSpace===Qi?null:Kt.getPrimaries(M.colorSpace),Zt=M.colorSpace===Qi||ht===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let $=x(M.image,!1,s.maxTextureSize);$=Yt(M,$);let st=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),yt=v(M.internalFormat,st,mt,M.colorSpace,M.isVideoTexture);Tt(j,M);let ut,zt=M.mipmaps,Ot=M.isVideoTexture!==!0,$t=Rt.__version===void 0||it===!0,L=nt.dataReady,ft=C(M,$);if(M.isDepthTexture)yt=y(M.format===zr,M.type),$t&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,yt,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,yt,$.width,$.height,0,st,mt,null));else if(M.isDataTexture)if(zt.length>0){Ot&&$t&&e.texStorage2D(n.TEXTURE_2D,ft,yt,zt[0].width,zt[0].height);for(let J=0,ot=zt.length;J<ot;J++)ut=zt[J],Ot?L&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ut.width,ut.height,st,mt,ut.data):e.texImage2D(n.TEXTURE_2D,J,yt,ut.width,ut.height,0,st,mt,ut.data);M.generateMipmaps=!1}else Ot?($t&&e.texStorage2D(n.TEXTURE_2D,ft,yt,$.width,$.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,st,mt,$.data)):e.texImage2D(n.TEXTURE_2D,0,yt,$.width,$.height,0,st,mt,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ot&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,yt,zt[0].width,zt[0].height,$.depth);for(let J=0,ot=zt.length;J<ot;J++)if(ut=zt[J],M.format!==zn)if(st!==null)if(Ot){if(L)if(M.layerUpdates.size>0){let St=vg(ut.width,ut.height,M.format,M.type);for(let vt of M.layerUpdates){let Wt=ut.data.subarray(vt*St/ut.data.BYTES_PER_ELEMENT,(vt+1)*St/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,vt,ut.width,ut.height,1,st,Wt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ut.width,ut.height,$.depth,st,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,yt,ut.width,ut.height,$.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ut.width,ut.height,$.depth,st,mt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,yt,ut.width,ut.height,$.depth,0,st,mt,ut.data)}else{Ot&&$t&&e.texStorage2D(n.TEXTURE_2D,ft,yt,zt[0].width,zt[0].height);for(let J=0,ot=zt.length;J<ot;J++)ut=zt[J],M.format!==zn?st!==null?Ot?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ut.width,ut.height,st,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,J,yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ut.width,ut.height,st,mt,ut.data):e.texImage2D(n.TEXTURE_2D,J,yt,ut.width,ut.height,0,st,mt,ut.data)}else if(M.isDataArrayTexture)if(Ot){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,yt,$.width,$.height,$.depth),L)if(M.layerUpdates.size>0){let J=vg($.width,$.height,M.format,M.type);for(let ot of M.layerUpdates){let St=$.data.subarray(ot*J/$.data.BYTES_PER_ELEMENT,(ot+1)*J/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,$.width,$.height,1,st,mt,St)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,st,mt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,yt,$.width,$.height,$.depth,0,st,mt,$.data);else if(M.isData3DTexture)Ot?($t&&e.texStorage3D(n.TEXTURE_3D,ft,yt,$.width,$.height,$.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,st,mt,$.data)):e.texImage3D(n.TEXTURE_3D,0,yt,$.width,$.height,$.depth,0,st,mt,$.data);else if(M.isFramebufferTexture){if($t)if(Ot)e.texStorage2D(n.TEXTURE_2D,ft,yt,$.width,$.height);else{let J=$.width,ot=$.height;for(let St=0;St<ft;St++)e.texImage2D(n.TEXTURE_2D,St,yt,J,ot,0,st,mt,null),J>>=1,ot>>=1}}else if(zt.length>0){if(Ot&&$t){let J=wt(zt[0]);e.texStorage2D(n.TEXTURE_2D,ft,yt,J.width,J.height)}for(let J=0,ot=zt.length;J<ot;J++)ut=zt[J],Ot?L&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,st,mt,ut):e.texImage2D(n.TEXTURE_2D,J,yt,st,mt,ut);M.generateMipmaps=!1}else if(Ot){if($t){let J=wt($);e.texStorage2D(n.TEXTURE_2D,ft,yt,J.width,J.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st,mt,$)}else e.texImage2D(n.TEXTURE_2D,0,yt,st,mt,$);p(M)&&m(j),Rt.__version=nt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function tt(A,M,V){if(M.image.length!==6)return;let j=Dt(A,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let nt=i.get(it);if(it.version!==nt.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Rt=Kt.getPrimaries(Kt.workingColorSpace),ht=M.colorSpace===Qi?null:Kt.getPrimaries(M.colorSpace),bt=M.colorSpace===Qi||Rt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Zt=M.isCompressedTexture||M.image[0].isCompressedTexture,$=M.image[0]&&M.image[0].isDataTexture,st=[];for(let ot=0;ot<6;ot++)!Zt&&!$?st[ot]=x(M.image[ot],!0,s.maxCubemapSize):st[ot]=$?M.image[ot].image:M.image[ot],st[ot]=Yt(M,st[ot]);let mt=st[0],yt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),zt=v(M.internalFormat,yt,ut,M.colorSpace),Ot=M.isVideoTexture!==!0,$t=nt.__version===void 0||j===!0,L=it.dataReady,ft=C(M,mt);Tt(n.TEXTURE_CUBE_MAP,M);let J;if(Zt){Ot&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,zt,mt.width,mt.height);for(let ot=0;ot<6;ot++){J=st[ot].mipmaps;for(let St=0;St<J.length;St++){let vt=J[St];M.format!==zn?yt!==null?Ot?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,zt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,0,0,vt.width,vt.height,yt,ut,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,zt,vt.width,vt.height,0,yt,ut,vt.data)}}}else{if(J=M.mipmaps,Ot&&$t){J.length>0&&ft++;let ot=wt(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,zt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if($){Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,st[ot].width,st[ot].height,yt,ut,st[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,st[ot].width,st[ot].height,0,yt,ut,st[ot].data);for(let St=0;St<J.length;St++){let Wt=J[St].image[ot].image;Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,0,0,Wt.width,Wt.height,yt,ut,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,zt,Wt.width,Wt.height,0,yt,ut,Wt.data)}}else{Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,yt,ut,st[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,yt,ut,st[ot]);for(let St=0;St<J.length;St++){let vt=J[St];Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,0,0,yt,ut,vt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,zt,yt,ut,vt.image[ot])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),nt.__version=it.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function X(A,M,V,j,it,nt){let Rt=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),bt=v(V.internalFormat,Rt,ht,V.colorSpace),Zt=i.get(M),$=i.get(V);if($.__renderTarget=M,!Zt.__hasExternalTextures){let st=Math.max(1,M.width>>nt),mt=Math.max(1,M.height>>nt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,nt,bt,st,mt,M.depth,0,Rt,ht,null):e.texImage2D(it,nt,bt,st,mt,0,Rt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Nt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,$.__webglTexture,0,At(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,$.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(A,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let j=M.depthTexture,it=j&&j.isDepthTexture?j.type:null,nt=y(M.stencilBuffer,it),Rt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=At(M);Nt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,nt,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,nt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,nt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,A)}else{let j=M.textures;for(let it=0;it<j.length;it++){let nt=j[it],Rt=r.convert(nt.format,nt.colorSpace),ht=r.convert(nt.type),bt=v(nt.internalFormat,Rt,ht,nt.colorSpace),Zt=At(M);V&&Nt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,bt,M.width,M.height):Nt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,bt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,bt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let it=j.__webglTexture,nt=At(M);if(M.depthTexture.format===Dr)Nt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(M.depthTexture.format===zr)Nt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function et(A){let M=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Q(M.__webglFramebuffer,A)}else if(V){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=n.createRenderbuffer(),G(M.__webglDepthbuffer[j],A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),G(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(A,M,V){let j=i.get(A);M!==void 0&&X(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&et(A)}function gt(A){let M=A.texture,V=i.get(A),j=i.get(M);A.addEventListener("dispose",w);let it=A.textures,nt=A.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=M.version,o.memory.textures++),nt){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let bt=0;bt<M.mipmaps.length;bt++)V.__webglFramebuffer[ht][bt]=n.createFramebuffer()}else V.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)V.__webglFramebuffer[ht]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ht=0,bt=it.length;ht<bt;ht++){let Zt=i.get(it[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Nt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){let bt=it[ht];V.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let Zt=r.convert(bt.format,bt.colorSpace),$=r.convert(bt.type),st=v(bt.internalFormat,Zt,$,bt.colorSpace,A.isXRRenderTarget===!0),mt=At(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,st,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),G(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)X(V.__webglFramebuffer[ht][bt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt);else X(V.__webglFramebuffer[ht],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(M)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ht=0,bt=it.length;ht<bt;ht++){let Zt=it[ht],$=i.get(Zt);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),Tt(n.TEXTURE_2D,Zt),X(V.__webglFramebuffer,A,Zt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),p(Zt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),Tt(ht,M),M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)X(V.__webglFramebuffer[bt],A,M,n.COLOR_ATTACHMENT0,ht,bt);else X(V.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ht,0);p(M)&&m(ht),e.unbindTexture()}A.depthBuffer&&et(A)}function Lt(A){let M=A.textures;for(let V=0,j=M.length;V<j;V++){let it=M[V];if(p(it)){let nt=b(A),Rt=i.get(it).__webglTexture;e.bindTexture(nt,Rt),m(nt),e.unbindTexture()}}}let Ht=[],I=[];function Bt(A){if(A.samples>0){if(Nt(A)===!1){let M=A.textures,V=A.width,j=A.height,it=n.COLOR_BUFFER_BIT,nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(A),ht=M.length>1;if(ht)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Zt=i.get(M[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),l===!0&&(Ht.length=0,I.length=0,Ht.push(n.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ht.push(nt),I.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Zt=i.get(M[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function At(A){return Math.min(s.maxSamples,A.samples)}function Nt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _t(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Yt(A,M){let V=A.colorSpace,j=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Yr&&V!==Qi&&(Kt.getTransfer(V)===re?(j!==zn||it!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=pt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=X,this.useMultisampledRTT=Nt}function ew(n,t){function e(i,s=Qi){let r,o=Kt.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===jf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vg)return n.BYTE;if(i===kg)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Jf)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===Gg)return n.ALPHA;if(i===Wg)return n.RGB;if(i===zn)return n.RGBA;if(i===Xg)return n.LUMINANCE;if(i===qg)return n.LUMINANCE_ALPHA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===td)return n.RED;if(i===ed)return n.RED_INTEGER;if(i===Yg)return n.RG;if(i===nd)return n.RG_INTEGER;if(i===id)return n.RGBA_INTEGER;if(i===Nl||i===Ul||i===Fl||i===Ol)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bu||i===zu||i===Vu||i===ku)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hu||i===Gu||i===Wu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hu||i===Gu)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wu)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xu||i===qu||i===Yu||i===$u||i===Zu||i===Ku||i===Ju||i===ju||i===Qu||i===tf||i===ef||i===nf||i===sf||i===rf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xu)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qu)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yu)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$u)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ku)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ju)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qu)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tf)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ef)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nf)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sf)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rf)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===of||i===af)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===of)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===af)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$g||i===lf||i===cf||i===hf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ef=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},nw={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},iw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sw=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new on({vertexShader:iw,fragmentShader:sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new wf,p=e.getContextAttributes(),m=null,b=null,v=[],y=[],C=new dt,T=null,w=new Ve;w.viewport=new le;let R=new Ve;R.viewport=new le;let S=[w,R],_=new Ef,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=v[Z];return tt===void 0&&(tt=new jo,v[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=v[Z];return tt===void 0&&(tt=new jo,v[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=v[Z];return tt===void 0&&(tt=new jo,v[Z]=tt),tt.getHandSpace()};function N(Z){let tt=y.indexOf(Z.inputSource);if(tt===-1)return;let X=v[tt];X!==void 0&&(X.update(Z.inputSource,Z.frame,c||o),X.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<v.length;Z++){let tt=y[Z];tt!==null&&(y[Z]=null,v[Z].disconnect(tt))}P=null,U=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,b=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new rn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,X=null,G=null;p.depth&&(G=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?zr:Dr,X=p.stencil?Br:Cs);let Q={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Q),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new rn(f.textureWidth,f.textureHeight,{format:zn,type:wi,depthTexture:new Yl(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(Z){for(let tt=0;tt<Z.removed.length;tt++){let X=Z.removed[tt],G=y.indexOf(X);G>=0&&(y[G]=null,v[G].disconnect(X))}for(let tt=0;tt<Z.added.length;tt++){let X=Z.added[tt],G=y.indexOf(X);if(G===-1){for(let et=0;et<v.length;et++)if(et>=y.length){y.push(X),G=et;break}else if(y[et]===null){y[et]=X,G=et;break}if(G===-1)break}let Q=v[G];Q&&Q.connect(X)}}let F=new D,Y=new D;function z(Z,tt,X){F.setFromMatrixPosition(tt.matrixWorld),Y.setFromMatrixPosition(X.matrixWorld);let G=F.distanceTo(Y),Q=tt.projectionMatrix.elements,et=X.projectionMatrix.elements,pt=Q[14]/(Q[10]-1),gt=Q[14]/(Q[10]+1),Lt=(Q[9]+1)/Q[5],Ht=(Q[9]-1)/Q[5],I=(Q[8]-1)/Q[0],Bt=(et[8]+1)/et[0],At=pt*I,Nt=pt*Bt,_t=G/(-I+Bt),Yt=_t*-I;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(_t),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Q[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let wt=pt+_t,A=gt+_t,M=At-Yt,V=Nt+(G-Yt),j=Lt*gt/A*wt,it=Ht*gt/A*wt;Z.projectionMatrix.makePerspective(M,V,j,it,wt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function H(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let tt=Z.near,X=Z.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(X=x.depthFar)),_.near=R.near=w.near=tt,_.far=R.far=w.far=X,(P!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,U=_.far),w.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,_.layers.mask=w.layers.mask|R.layers.mask;let G=Z.parent,Q=_.cameras;H(_,G);for(let et=0;et<Q.length;et++)H(Q[et],G);Q.length===2?z(_,w,R):_.projectionMatrix.copy(w.projectionMatrix),rt(Z,_,G)};function rt(Z,tt,X){X===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(X.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ia*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let at=null;function Tt(Z,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let X=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let G=!1;X.length!==_.cameras.length&&(_.cameras.length=0,G=!0);for(let et=0;et<X.length;et++){let pt=X[et],gt=null;if(d!==null)gt=d.getViewport(pt);else{let Ht=u.getViewSubImage(f,pt);gt=Ht.viewport,et===0&&(t.setRenderTargetTextures(b,Ht.colorTexture,f.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(b))}let Lt=S[et];Lt===void 0&&(Lt=new Ve,Lt.layers.enable(et),Lt.viewport=new le,S[et]=Lt),Lt.matrix.fromArray(pt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(pt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(gt.x,gt.y,gt.width,gt.height),et===0&&(_.matrix.copy(Lt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),G===!0&&_.cameras.push(Lt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let et=u.getDepthInformation(X[0]);et&&et.isValid&&et.texture&&x.init(t,et,s.renderState)}}for(let X=0;X<v.length;X++){let G=y[X],Q=v[X];G!==null&&Q!==void 0&&Q.update(G,tt,c||o)}at&&at(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Dt=new e0;Dt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},Ss=new ei,rw=new ne;function ow(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,t0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),v=b.envMap,y=b.envMapRotation;v&&(p.envMap.value=v,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),p.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(Ss)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aw(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",p));let C=v.program;i.updateUBOMapping(b,C);let T=t.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function h(b){let v=u();b.__bindingPointIndex=v;let y=n.createBuffer(),C=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],y=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,w=y.length;T<w;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,_=R.length;S<_;S++){let P=R[S];if(d(P,T,S,C)===!0){let U=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],k=0;for(let K=0;K<N.length;K++){let F=N[K],Y=x(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,U+k,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,y,C){let T=b.value,w=v+"_"+y;if(C[w]===void 0)return typeof T=="number"||typeof T=="boolean"?C[w]=T:C[w]=T.clone(),!0;{let R=C[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){let v=b.uniforms,y=0,C=16;for(let w=0,R=v.length;w<R;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,P=S.length;_<P;_++){let U=S[_],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,K=N.length;k<K;k++){let F=N[k],Y=x(F),z=y%C,H=z%Y.boundary,rt=z+H;y+=H,rt!==0&&C-rt<Y.storage&&(y+=C-rt),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Y.storage}}}let T=y%C;return T>0&&(y+=C-T),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function p(b){let v=b.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var $l=class{constructor(t={}){let{canvas:e=uM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=es,this.toneMappingExposure=1;let y=this,C=!1,T=0,w=0,R=null,S=-1,_=null,P=new le,U=new le,N=null,k=new Vt(0),K=0,F=e.width,Y=e.height,z=1,H=null,rt=null,at=new le(0,0,F,Y),Tt=new le(0,0,F,Y),Dt=!1,Z=new oa,tt=!1,X=!1,G=new ne,Q=new ne,et=new D,pt=new le,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Ht(){return R===null?z:1}let I=i;function Bt(E,O){return e.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",vt,!1),I===null){let O="webgl2";if(I=Bt(O,E),I===null)throw Bt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let At,Nt,_t,Yt,wt,A,M,V,j,it,nt,Rt,ht,bt,Zt,$,st,mt,yt,ut,zt,Ot,$t,L;function ft(){At=new SE(I),At.init(),Ot=new ew(I,At),Nt=new xE(I,At,t,Ot),_t=new j1(I,At),Nt.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Yt=new TE(I),wt=new z1,A=new tw(I,At,_t,wt,Nt,Ot,Yt),M=new _E(y),V=new bE(y),j=new LM(I),$t=new mE(I,j),it=new EE(I,j,Yt,$t),nt=new RE(I,it,j,Yt),yt=new AE(I,Nt,A),$=new yE(wt),Rt=new B1(y,M,V,At,Nt,$t,$),ht=new ow(y,wt),bt=new k1,Zt=new Y1(At),mt=new pE(y,M,V,_t,nt,d,l),st=new K1(y,nt,Nt),L=new aw(I,Yt,Nt,_t),ut=new gE(I,At,Yt),zt=new wE(I,At,Yt),Yt.programs=Rt.programs,y.capabilities=Nt,y.extensions=At,y.properties=wt,y.renderLists=bt,y.shadowMap=st,y.state=_t,y.info=Yt}ft();let J=new Tf(y,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=At.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=At.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(F,Y,!1))},this.getSize=function(E){return E.set(F,Y)},this.setSize=function(E,O,W=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,Y=O,e.width=Math.floor(E*z),e.height=Math.floor(O*z),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(F*z,Y*z).floor()},this.setDrawingBufferSize=function(E,O,W){F=E,Y=O,z=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,O,W,q){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,O,W,q),_t.viewport(P.copy(at).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Tt)},this.setScissor=function(E,O,W,q){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,O,W,q),_t.scissor(U.copy(Tt).multiplyScalar(z).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(E){_t.setScissorTest(Dt=E)},this.setOpaqueSort=function(E){H=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(E=!0,O=!0,W=!0){let q=0;if(E){let B=!1;if(R!==null){let lt=R.texture.format;B=lt===id||lt===nd||lt===ed}if(B){let lt=R.texture.type,Mt=lt===wi||lt===Cs||lt===na||lt===Br||lt===jf||lt===Qf,Ct=mt.getClearColor(),Pt=mt.getClearAlpha(),kt=Ct.r,Xt=Ct.g,It=Ct.b;Mt?(g[0]=kt,g[1]=Xt,g[2]=It,g[3]=Pt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=kt,x[1]=Xt,x[2]=It,x[3]=Pt,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}O&&(q|=I.DEPTH_BUFFER_BIT),W&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),Zt.dispose(),wt.dispose(),M.dispose(),V.dispose(),nt.dispose(),$t.dispose(),L.dispose(),Rt.dispose(),J.dispose(),J.removeEventListener("sessionstart",fm),J.removeEventListener("sessionend",dm),xs.stop()};function ot(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=Yt.autoReset,O=st.enabled,W=st.autoUpdate,q=st.needsUpdate,B=st.type;ft(),Yt.autoReset=E,st.enabled=O,st.autoUpdate=W,st.needsUpdate=q,st.type=B}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){let O=E.target;O.removeEventListener("dispose",Wt),ve(O)}function ve(E){Ge(E),wt.remove(E)}function Ge(E){let O=wt.get(E).programs;O!==void 0&&(O.forEach(function(W){Rt.releaseProgram(W)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,q,B,lt){O===null&&(O=gt);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,Ct=av(E,O,W,q,B);_t.setMaterial(q,Mt);let Pt=W.index,kt=1;if(q.wireframe===!0){if(Pt=it.getWireframeAttribute(W),Pt===void 0)return;kt=2}let Xt=W.drawRange,It=W.attributes.position,Jt=Xt.start*kt,he=(Xt.start+Xt.count)*kt;lt!==null&&(Jt=Math.max(Jt,lt.start*kt),he=Math.min(he,(lt.start+lt.count)*kt)),Pt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,Pt.count)):It!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,It.count));let fe=he-Jt;if(fe<0||fe===1/0)return;$t.setup(B,q,Ct,W,Pt);let sn,te=ut;if(Pt!==null&&(sn=j.get(Pt),te=zt,te.setIndex(sn)),B.isMesh)q.wireframe===!0?(_t.setLineWidth(q.wireframeLinewidth*Ht()),te.setMode(I.LINES)):te.setMode(I.TRIANGLES);else if(B.isLine){let Ut=q.linewidth;Ut===void 0&&(Ut=1),_t.setLineWidth(Ut*Ht()),B.isLineSegments?te.setMode(I.LINES):B.isLineLoop?te.setMode(I.LINE_LOOP):te.setMode(I.LINE_STRIP)}else B.isPoints?te.setMode(I.POINTS):B.isSprite&&te.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ut=B._multiDrawStarts,pi=B._multiDrawCounts,ee=B._multiDrawCount,Un=Pt?j.get(Pt).bytesPerElement:1,fr=wt.get(q).currentProgram.getUniforms();for(let hn=0;hn<ee;hn++)fr.setValue(I,"_gl_DrawID",hn),te.render(Ut[hn]/Un,pi[hn])}else if(B.isInstancedMesh)te.renderInstances(Jt,fe,B.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,pi=Math.min(W.instanceCount,Ut);te.renderInstances(Jt,fe,pi)}else te.render(Jt,fe)};function se(E,O,W){E.transparent===!0&&E.side===Ce&&E.forceSinglePass===!1?(E.side=qe,E.needsUpdate=!0,il(E,O,W),E.side=ns,E.needsUpdate=!0,il(E,O,W),E.side=Ce):il(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),m=Zt.get(W),m.init(O),v.push(m),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let q=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let Ct=lt[Mt];se(Ct,W,B),q.add(Ct)}else se(lt,W,B),q.add(lt)}),v.pop(),m=null,q},this.compileAsync=function(E,O,W=null){let q=this.compile(E,O,W);return new Promise(B=>{function lt(){if(q.forEach(function(Mt){wt.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){B(E);return}setTimeout(lt,10)}At.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Nn=null;function di(E){Nn&&Nn(E)}function fm(){xs.stop()}function dm(){xs.start()}let xs=new e0;xs.setAnimationLoop(di),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(E){Nn=E,J.setAnimationLoop(E),E===null?xs.stop():xs.start()},J.addEventListener("sessionstart",fm),J.addEventListener("sessionend",dm),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,R),m=Zt.get(E,v.length),m.init(O),v.push(m),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(Q),X=this.localClippingEnabled,tt=$.init(this.clippingPlanes,X),p=bt.get(E,b.length),p.init(),b.push(p),J.enabled===!0&&J.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&qh(lt,O,-1/0,y.sortObjects)}qh(E,O,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(H,rt),Lt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Lt&&mt.addToRenderList(p,E),this.info.render.frame++,tt===!0&&$.beginShadows();let W=m.state.shadowsArray;st.render(W,E,O),tt===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,B=p.transmissive;if(m.setupLights(),O.isArrayCamera){let lt=O.cameras;if(B.length>0)for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++){let Pt=lt[Mt];mm(q,B,E,Pt)}Lt&&mt.render(E);for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++){let Pt=lt[Mt];pm(p,E,Pt,Pt.viewport)}}else B.length>0&&mm(q,B,E,O),Lt&&mt.render(E),pm(p,E,O);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,O),$t.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(m=v[v.length-1],tt===!0&&$.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function qh(E,O,W,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){q&&pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);let Mt=nt.update(E),Ct=E.material;Ct.visible&&p.push(E,Mt,Ct,W,pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let Mt=nt.update(E),Ct=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),pt.copy(Mt.boundingSphere.center)),pt.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(Ct)){let Pt=Mt.groups;for(let kt=0,Xt=Pt.length;kt<Xt;kt++){let It=Pt[kt],Jt=Ct[It.materialIndex];Jt&&Jt.visible&&p.push(E,Mt,Jt,W,pt.z,It)}}else Ct.visible&&p.push(E,Mt,Ct,W,pt.z,null)}}let lt=E.children;for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++)qh(lt[Mt],O,W,q)}function pm(E,O,W,q){let B=E.opaque,lt=E.transmissive,Mt=E.transparent;m.setupLightsView(W),tt===!0&&$.setGlobalState(y.clippingPlanes,W),q&&_t.viewport(P.copy(q)),B.length>0&&nl(B,O,W),lt.length>0&&nl(lt,O,W),Mt.length>0&&nl(Mt,O,W),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function mm(E,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new rn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Di:wi,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let lt=m.state.transmissionRenderTarget[q.id],Mt=q.viewport||P;lt.setSize(Mt.z,Mt.w);let Ct=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(k),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Lt&&mt.render(W);let Pt=y.toneMapping;y.toneMapping=es;let kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),tt===!0&&$.setGlobalState(y.clippingPlanes,q),nl(E,W,q),A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt),At.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let It=0,Jt=O.length;It<Jt;It++){let he=O[It],fe=he.object,sn=he.geometry,te=he.material,Ut=he.group;if(te.side===Ce&&fe.layers.test(q.layers)){let pi=te.side;te.side=qe,te.needsUpdate=!0,gm(fe,W,q,sn,te,Ut),te.side=pi,te.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt))}y.setRenderTarget(Ct),y.setClearColor(k,K),kt!==void 0&&(q.viewport=kt),y.toneMapping=Pt}function nl(E,O,W){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,lt=E.length;B<lt;B++){let Mt=E[B],Ct=Mt.object,Pt=Mt.geometry,kt=q===null?Mt.material:q,Xt=Mt.group;Ct.layers.test(W.layers)&&gm(Ct,O,W,Pt,kt,Xt)}}function gm(E,O,W,q,B,lt){E.onBeforeRender(y,O,W,q,B,lt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,O,W,q,E,lt),B.transparent===!0&&B.side===Ce&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,y.renderBufferDirect(W,O,q,B,E,lt),B.side=ns,B.needsUpdate=!0,y.renderBufferDirect(W,O,q,B,E,lt),B.side=Ce):y.renderBufferDirect(W,O,q,B,E,lt),E.onAfterRender(y,O,W,q,B,lt)}function il(E,O,W){O.isScene!==!0&&(O=gt);let q=wt.get(E),B=m.state.lights,lt=m.state.shadowsArray,Mt=B.state.version,Ct=Rt.getParameters(E,B.state,lt,O,W),Pt=Rt.getProgramCacheKey(Ct),kt=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?V:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Wt),kt=new Map,q.programs=kt);let Xt=kt.get(Pt);if(Xt!==void 0){if(q.currentProgram===Xt&&q.lightsStateVersion===Mt)return ym(E,Ct),Xt}else Ct.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Ct,y),Xt=Rt.acquireProgram(Ct,Pt),kt.set(Pt,Xt),q.uniforms=Ct.uniforms;let It=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=$.uniform),ym(E,Ct),q.needsLights=cv(E),q.lightsStateVersion=Mt,q.needsLights&&(It.ambientLightColor.value=B.state.ambient,It.lightProbe.value=B.state.probe,It.directionalLights.value=B.state.directional,It.directionalLightShadows.value=B.state.directionalShadow,It.spotLights.value=B.state.spot,It.spotLightShadows.value=B.state.spotShadow,It.rectAreaLights.value=B.state.rectArea,It.ltc_1.value=B.state.rectAreaLTC1,It.ltc_2.value=B.state.rectAreaLTC2,It.pointLights.value=B.state.point,It.pointLightShadows.value=B.state.pointShadow,It.hemisphereLights.value=B.state.hemi,It.directionalShadowMap.value=B.state.directionalShadowMap,It.directionalShadowMatrix.value=B.state.directionalShadowMatrix,It.spotShadowMap.value=B.state.spotShadowMap,It.spotLightMatrix.value=B.state.spotLightMatrix,It.spotLightMap.value=B.state.spotLightMap,It.pointShadowMap.value=B.state.pointShadowMap,It.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Xt,q.uniformsList=null,Xt}function xm(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Nr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ym(E,O){let W=wt.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function av(E,O,W,q,B){O.isScene!==!0&&(O=gt),A.resetTextureUnits();let lt=O.fog,Mt=q.isMeshStandardMaterial?O.environment:null,Ct=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yr,Pt=(q.isMeshStandardMaterial?V:M).get(q.envMap||Mt),kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,he=!!W.morphAttributes.color,fe=es;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(fe=y.toneMapping);let sn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=sn!==void 0?sn.length:0,Ut=wt.get(q),pi=m.state.lights;if(tt===!0&&(X===!0||E!==_)){let En=E===_&&q.id===S;$.setState(q,E,En)}let ee=!1;q.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==pi.state.version||Ut.outputColorSpace!==Ct||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==Pt||q.fog===!0&&Ut.fog!==lt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==$.numPlanes||Ut.numIntersection!==$.numIntersection)||Ut.vertexAlphas!==kt||Ut.vertexTangents!==Xt||Ut.morphTargets!==It||Ut.morphNormals!==Jt||Ut.morphColors!==he||Ut.toneMapping!==fe||Ut.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ut.__version=q.version);let Un=Ut.currentProgram;ee===!0&&(Un=il(q,O,B));let fr=!1,hn=!1,zo=!1,de=Un.getUniforms(),jn=Ut.uniforms;if(_t.useProgram(Un.program)&&(fr=!0,hn=!0,zo=!0),q.id!==S&&(S=q.id,hn=!0),fr||_!==E){_t.buffers.depth.getReversed()?(G.copy(E.projectionMatrix),dM(G),pM(G),de.setValue(I,"projectionMatrix",G)):de.setValue(I,"projectionMatrix",E.projectionMatrix),de.setValue(I,"viewMatrix",E.matrixWorldInverse);let Xi=de.map.cameraPosition;Xi!==void 0&&Xi.setValue(I,et.setFromMatrixPosition(E.matrixWorld)),Nt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&de.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,hn=!0,zo=!0)}if(B.isSkinnedMesh){de.setOptional(I,B,"bindMatrix"),de.setOptional(I,B,"bindMatrixInverse");let En=B.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),de.setValue(I,"boneTexture",En.boneTexture,A))}B.isBatchedMesh&&(de.setOptional(I,B,"batchingTexture"),de.setValue(I,"batchingTexture",B._matricesTexture,A),de.setOptional(I,B,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",B._indirectTexture,A),de.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",B._colorsTexture,A));let Vo=W.morphAttributes;if((Vo.position!==void 0||Vo.normal!==void 0||Vo.color!==void 0)&&yt.update(B,W,Un),(hn||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,de.setValue(I,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(jn.envMap.value=Pt,jn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(jn.envMapIntensity.value=O.environmentIntensity),hn&&(de.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&lv(jn,zo),lt&&q.fog===!0&&ht.refreshFogUniforms(jn,lt),ht.refreshMaterialUniforms(jn,q,z,Y,m.state.transmissionRenderTarget[E.id]),Nr.upload(I,xm(Ut),jn,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Nr.upload(I,xm(Ut),jn,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&de.setValue(I,"center",B.center),de.setValue(I,"modelViewMatrix",B.modelViewMatrix),de.setValue(I,"normalMatrix",B.normalMatrix),de.setValue(I,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let En=q.uniformsGroups;for(let Xi=0,qi=En.length;Xi<qi;Xi++){let _m=En[Xi];L.update(_m,Un),L.bind(_m,Un)}}return Un}function lv(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function cv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,O,W){wt.get(E.texture).__webglTexture=O,wt.get(E.depthTexture).__webglTexture=W;let q=wt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let W=wt.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,W=0){R=E,T=O,w=W;let q=!0,B=null,lt=!1,Mt=!1;if(E){let Pt=wt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Pt.__hasExternalTextures)A.rebindTextures(E,wt.get(E.texture).__webglTexture,wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&wt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Mt=!0);let Xt=wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?B=Xt[O][W]:B=Xt[O],lt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?B=wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?B=Xt[W]:B=Xt,P.copy(E.viewport),U.copy(E.scissor),N=E.scissorTest}else P.copy(at).multiplyScalar(z).floor(),U.copy(Tt).multiplyScalar(z).floor(),N=Dt;if(_t.bindFramebuffer(I.FRAMEBUFFER,B)&&q&&_t.drawBuffers(E,B),_t.viewport(P),_t.scissor(U),_t.setScissorTest(N),lt){let Pt=wt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,W)}else if(Mt){let Pt=wt.get(E.texture),kt=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,W||0,kt)}S=-1},this.readRenderTargetPixels=function(E,O,W,q,B,lt,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){_t.bindFramebuffer(I.FRAMEBUFFER,Ct);try{let Pt=E.texture,kt=Pt.format,Xt=Pt.type;if(!Nt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&W>=0&&W<=E.height-B&&I.readPixels(O,W,q,B,Ot.convert(kt),Ot.convert(Xt),lt)}finally{let Pt=R!==null?wt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,q,B,lt,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){let Pt=E.texture,kt=Pt.format,Xt=Pt.type;if(!Nt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-q&&W>=0&&W<=E.height-B){_t.bindFramebuffer(I.FRAMEBUFFER,Ct);let It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),I.readPixels(O,W,q,B,Ot.convert(kt),Ot.convert(Xt),0);let Jt=R!==null?wt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(I.FRAMEBUFFER,Jt);let he=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await fM(I,he,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer(It),I.deleteSync(he),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,W=0){E.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-W),B=Math.floor(E.image.width*q),lt=Math.floor(E.image.height*q),Mt=O!==null?O.x:0,Ct=O!==null?O.y:0;A.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Mt,Ct,B,lt),_t.unbindTexture()},this.copyTextureToTexture=function(E,O,W=null,q=null,B=0){E.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let lt,Mt,Ct,Pt,kt,Xt,It,Jt,he,fe=E.isCompressedTexture?E.mipmaps[B]:E.image;W!==null?(lt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Ct=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,kt=W.min.y,Xt=W.isBox3?W.min.z:0):(lt=fe.width,Mt=fe.height,Ct=fe.depth||1,Pt=0,kt=0,Xt=0),q!==null?(It=q.x,Jt=q.y,he=q.z):(It=0,Jt=0,he=0);let sn=Ot.convert(O.format),te=Ot.convert(O.type),Ut;O.isData3DTexture?(A.setTexture3D(O,0),Ut=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(A.setTexture2DArray(O,0),Ut=I.TEXTURE_2D_ARRAY):(A.setTexture2D(O,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let pi=I.getParameter(I.UNPACK_ROW_LENGTH),ee=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Un=I.getParameter(I.UNPACK_SKIP_PIXELS),fr=I.getParameter(I.UNPACK_SKIP_ROWS),hn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xt);let zo=E.isDataArrayTexture||E.isData3DTexture,de=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let jn=wt.get(E),Vo=wt.get(O),En=wt.get(jn.__renderTarget),Xi=wt.get(Vo.__renderTarget);_t.bindFramebuffer(I.READ_FRAMEBUFFER,En.__webglFramebuffer),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<Ct;qi++)zo&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(E).__webglTexture,B,Xt+qi),E.isDepthTexture?(de&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(O).__webglTexture,B,he+qi),I.blitFramebuffer(Pt,kt,lt,Mt,It,Jt,lt,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):de?I.copyTexSubImage3D(Ut,B,It,Jt,he+qi,Pt,kt,lt,Mt):I.copyTexSubImage2D(Ut,B,It,Jt,he+qi,Pt,kt,lt,Mt);_t.bindFramebuffer(I.READ_FRAMEBUFFER,null),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ut,B,It,Jt,he,lt,Mt,Ct,sn,te,fe.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,B,It,Jt,he,lt,Mt,Ct,sn,fe.data):I.texSubImage3D(Ut,B,It,Jt,he,lt,Mt,Ct,sn,te,fe):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,B,It,Jt,lt,Mt,sn,te,fe.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,B,It,Jt,fe.width,fe.height,sn,fe.data):I.texSubImage2D(I.TEXTURE_2D,B,It,Jt,lt,Mt,sn,te,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,pi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ee),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Un),I.pixelStorei(I.UNPACK_SKIP_ROWS,fr),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hn),B===0&&O.generateMipmaps&&I.generateMipmap(Ut),_t.unbindTexture()},this.copyTextureToTexture3D=function(E,O,W=null,q=null,B=0){return E.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,E=arguments[2],O=arguments[3],B=arguments[4]||0),$o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,W,q,B)},this.initRenderTarget=function(E){wt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,_t.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}},Zl=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ss=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var la=class extends Je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=mn,h=mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new ne,Mg=new ne,wl=[],bg=new Ai,lw=new ne,Xo=new ue,qo=new Ri,Pi=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lw)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),bg.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(bg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),qo.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),t.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Mg.multiplyMatrices(i,Ar),Xo.matrixWorld=Mg,Xo.raycast(t,wl);for(let o=0,a=wl.length;o<a;o++){let l=wl[o];l.instanceId=r,l.object=this,e.push(l)}wl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(s*this.count),s,this.count,td,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gr=class extends Ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Kl=new D,Jl=new D,Sg=new ne,Yo=new is,Tl=new Ri,Mu=new D,Eg=new D,jl=class extends we{constructor(t=new ce,e=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Kl.fromBufferAttribute(e,s-1),Jl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(Jl);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Sg.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(Sg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),b=h.getX(x+1),v=Al(this,t,Yo,l,m,b);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Al(this,t,Yo,l,x,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=Al(this,t,Yo,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Al(this,t,Yo,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Al(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Kl.fromBufferAttribute(o,s),Jl.fromBufferAttribute(o,r),e.distanceSqToSegment(Kl,Jl,Mu,Eg)>i)return;Mu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Mu);if(!(l<t.near||l>t.far))return{distance:l,point:Eg.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ca=class extends Ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wg=new ne,Af=new is,Rl=new Ri,Cl=new D,Ql=class extends we{constructor(t=new ce,e=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,t.ray.intersectsSphere(Rl)===!1)return;wg.copy(s).invert(),Af.copy(t.ray).applyMatrix4(wg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Cl.fromBufferAttribute(u,p),Tg(Cl,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Cl.fromBufferAttribute(u,g),Tg(Cl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tg(n,t,e,i,s,r,o){let a=Af.distanceSqToPoint(n);if(a<e){let l=new D;Af.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends Je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new ne;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ha=class extends An{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rf=class extends ha{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Pl=new D,bu=new ad,Su=new ad,Eu=new ad,Cf=class extends An{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Pl.subVectors(s[0],s[1]).add(s[0]),c=Pl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),bu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),Su.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),Eu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Su.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Eu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(bu.calc(l),Su.calc(l),Eu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ag(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function cw(n,t){let e=1-n;return e*e*t}function hw(n,t){return 2*(1-n)*n*t}function uw(n,t){return n*n*t}function Qo(n,t,e,i){return cw(n,t)+hw(n,e)+uw(n,i)}function fw(n,t){let e=1-n;return e*e*e*t}function dw(n,t){let e=1-n;return 3*e*e*n*t}function pw(n,t){return 3*(1-n)*n*n*t}function mw(n,t){return n*n*n*t}function ta(n,t,e,i,s){return fw(n,t)+dw(n,e)+pw(n,i)+mw(n,s)}var tc=class extends An{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pf=class extends An{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends An{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},If=class extends An{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends An{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Df=class extends An{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Ag(a,l.x,c.x,h.x,u.x),Ag(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Rg=Object.freeze({__proto__:null,ArcCurve:Rf,CatmullRomCurve3:Cf,CubicBezierCurve:tc,CubicBezierCurve3:Pf,EllipseCurve:ha,LineCurve:ec,LineCurve3:If,QuadraticBezierCurve:nc,QuadraticBezierCurve3:Df,SplineCurve:ic}),Lf=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rg[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rg[s.type]().fromJSON(s))}return this}},sc=class extends Lf{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ec(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new nc(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new tc(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ic(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ha(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var rc=class n extends ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=i/2,m=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function b(){let y=new D,C=new D,T=0,w=(e-t)/i;for(let R=0;R<=r;R++){let S=[],_=R/r,P=_*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,k=N*l+a,K=Math.sin(k),F=Math.cos(k);C.x=P*K,C.y=-_*i+p,C.z=P*F,u.push(C.x,C.y,C.z),y.set(K,w,F).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-_),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let _=x[S][R],P=x[S+1][R],U=x[S+1][R+1],N=x[S][R+1];(t>0||S!==0)&&(h.push(_,P,N),T+=3),(e>0||S!==r-1)&&(h.push(P,U,N),T+=3)}c.addGroup(m,T,0),m+=T}function v(y){let C=g,T=new dt,w=new D,R=0,S=y===!0?t:e,_=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*_,0),f.push(0,_,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let k=U/s*l+a,K=Math.cos(k),F=Math.sin(k);w.x=S*F,w.y=p*_,w.z=S*K,u.push(w.x,w.y,w.z),f.push(0,_,0),T.x=K*.5+.5,T.y=F*.5*_+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){let N=C+U,k=P+U;y===!0?h.push(k,k+1,N):h.push(k+1,k,N),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ua=class extends sc{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new sc().fromJSON(s))}return this}},gw={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=o0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=Mw(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return fa(r,o,e,a,l,d,0),o}};function o0(n,t,e,i,s){let r,o;if(s===Dw(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Cg(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Cg(r,n[r],n[r+1],o);return o&&gc(o,o.next)&&(pa(o),o=o.next),o}function Ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gc(e,e.next)||ye(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Tw(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?yw(n,i,s,r):xw(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),pa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=_w(Ls(n),t,e),fa(n,t,e,i,s,r,2)):o===2&&vw(n,t,e,i,s,r):fa(Ls(n),t,e,i,s,r,1);break}}}function xw(n){let t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Pr(s,a,r,l,o,c,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yw(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Nf(d,g,t,e,i),b=Nf(x,p,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=m&&y&&y.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Pr(a,h,l,u,c,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Pr(a,h,l,u,c,f,y.x,y.y)&&ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Pr(a,h,l,u,c,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Pr(a,h,l,u,c,f,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _w(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!gc(s,r)&&a0(s,i,i.next,r)&&da(s,r)&&da(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),pa(i),pa(i.next),i=n=r),i=i.next}while(i!==n);return Ls(i)}function vw(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cw(o,a)){let l=l0(o,a);o=Ls(o,o.next),l=Ls(l,l.next),fa(o,t,e,i,s,r,0),fa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Mw(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=o0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Rw(c));for(s.sort(bw),r=0;r<s.length;r++)e=Sw(s[r],e);return e}function bw(n,t){return n.x-t.x}function Sw(n,t){let e=Ew(n,t);if(!e)return t;let i=l0(e,n);return Ls(i,i.next),Ls(e,e.next)}function Ew(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Pr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),da(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ww(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ww(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function Tw(n,t,e,i){let s=n;do s.z===0&&(s.z=Nf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Aw(s)}function Aw(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Nf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Rw(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Cw(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Pw(n,t)&&(da(n,t)&&da(t,n)&&Iw(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||gc(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gc(n,t){return n.x===t.x&&n.y===t.y}function a0(n,t,e,i){let s=Dl(ye(n,t,e)),r=Dl(ye(n,t,i)),o=Dl(ye(e,i,n)),a=Dl(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Il(n,e,t)||r===0&&Il(n,i,t)||o===0&&Il(e,n,i)||a===0&&Il(e,t,i))}function Il(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Dl(n){return n>0?1:n<0?-1:0}function Pw(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&a0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function da(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function Iw(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function l0(n,t){let e=new Uf(n.i,n.x,n.y),i=new Uf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cg(n,t,e,i){let s=new Uf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dw(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ea=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Pg(t),Ig(i,t);let o=t.length;e.forEach(Pg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ig(i,e[l]);let a=gw.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ig(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var oc=class n extends ce{constructor(t=new ua([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;ea.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let b=g[p];ea.isClockWise(b)===!0&&(g[p]=b.reverse())}let x=ea.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let b=g[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,m=x.length;p<m;p++){let b=x[p],v=b[0]+u,y=b[1]+u,C=b[2]+u;i.push(v,y,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lw(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Lw(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Wr=class n extends ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let b=[],v=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+y,1-v),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let v=h[m][b+1],y=h[m][b],C=h[m+1][b],T=h[m+1][b+1];(m!==0||o>0)&&d.push(v,y,T),(m!==i-1||l<Math.PI)&&d.push(y,C,T)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zg,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ac=class extends Rn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var lc=class extends Gr{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ll(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nw(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ff=class extends Xr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Em,endingEnd:Em}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wm:r=t,a=2*e-i;break;case Tm:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wm:o=t,l=2*i-e;break;case Tm:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,b=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+b*o[c+C]+v*o[l+C]+y*o[u+C];return r}},Of=class extends Xr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Bf=class extends Xr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ll(e,this.TimeBufferType),this.values=Ll(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ll(t.times,Array),values:Ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ff(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zl:e=this.InterpolantFactoryMethodDiscrete;break;case uf:e=this.InterpolantFactoryMethodLinear;break;case $h:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zl;case this.InterpolantFactoryMethodLinear:return uf;case this.InterpolantFactoryMethodSmooth:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Nw(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$h,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=uf;var Ns=class extends Hn{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=zl;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var zf=class extends Hn{};zf.prototype.ValueTypeName="color";var Vf=class extends Hn{};Vf.prototype.ValueTypeName="number";var kf=class extends Xr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},cc=class extends Hn{InterpolantFactoryMethodLinear(t){return new kf(this.times,this.values,this.getValueSize(),t)}};cc.prototype.ValueTypeName="quaternion";cc.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Hn{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=zl;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Hf=class extends Hn{};Hf.prototype.ValueTypeName="vector";var Dg={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Gf=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Uw=new Gf,ma=class{constructor(t){this.manager=t!==void 0?t:Uw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wf=class extends ma{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Dg.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=sa("img");function l(){h(),Dg.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var qr=class extends ma{constructor(t){super(t)}load(t,e,i,s){let r=new Je,o=new Wf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Xf=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var wu=new ne,Lg=new D,Ng=new D,qf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Lg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lg),Ng.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ng),e.updateMatrixWorld(),wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yf=class extends qf{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hc=class extends Xf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ld="\\[\\]\\.:\\/",Fw=new RegExp("["+ld+"]","g"),cd="[^"+ld+"]",Ow="[^"+ld.replace("\\.","")+"]",Bw=/((?:WC+[\/:])*)/.source.replace("WC",cd),zw=/(WCOD+)?/.source.replace("WCOD",Ow),Vw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),kw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),Hw=new RegExp("^"+Bw+zw+Vw+kw+"$"),Gw=["material","materials","bones","map"],$f=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fw,"")}static parseTrackName(t){let e=Hw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=$f;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yC=new Float32Array(1);var Ug=new ne,uc=class{constructor(t,e,i=0,s=1/0){this.ray=new is(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ug.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ug),this}intersectObject(t,e=!0,i=[]){return Zf(t,this,i,e),i.sort(Fg),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zf(t[s],this,i,e);return i.sort(Fg),i}};function Fg(n,t){return n.distance-t.distance}function Zf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zf(r[o],t,e,!0)}}var Ii=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fc=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var c0={type:"change"},fd={type:"start"},u0={type:"end"},xc=new is,h0=new dn,Ww=Math.cos(70*Jg.DEG2RAD),Ue=new D,an=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ud=1e-6,yc=class extends fc{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fs.ROTATE,MIDDLE:Fs.DOLLY,RIGHT:Fs.PAN},this.touches={ONE:Os.ROTATE,TWO:Os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vn,this._lastTargetPosition=new D,this._quat=new Vn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ii,this._sphericalDelta=new Ii,this._scale=1,this._panOffset=new D,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new D,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qw.bind(this),this._onPointerDown=Xw.bind(this),this._onPointerUp=Yw.bind(this),this._onContextMenu=tT.bind(this),this._onMouseWheel=Kw.bind(this),this._onKeyDown=Jw.bind(this),this._onTouchStart=jw.bind(this),this._onTouchMove=Qw.bind(this),this._onMouseDown=$w.bind(this),this._onMouseMove=Zw.bind(this),this._interceptControlDown=eT.bind(this),this._interceptControlUp=nT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(c0),this.update(),this.state=oe.NONE}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=an:i>Math.PI&&(i-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ue.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<Ww?this.object.lookAt(this.target):(h0.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(h0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ud||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ud||this._lastTargetPosition.distanceToSquared(this.target)>ud?(this.dispatchEvent(c0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Xw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function qw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Yw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(u0),this.state=oe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $w(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=oe.DOLLY;break;case Fs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=oe.ROTATE}break;case Fs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(fd)}function Zw(n){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Kw(n){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(n.preventDefault(),this.dispatchEvent(fd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(u0))}function Jw(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function jw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Os.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=oe.TOUCH_ROTATE;break;case Os.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=oe.TOUCH_DOLLY_PAN;break;case Os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(fd)}function Qw(n){switch(this._trackPointer(n),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=oe.NONE}}function tT(n){this.enabled!==!1&&n.preventDefault()}function eT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ni(n,t,e){if(n<=t[0])return e[0];let i=t.length;if(n>=t[i-1])return e[i-1];let s=0,r=i-1;for(;r-s>1;){let o=s+r>>1;t[o]<=n?s=o:r=o}return e[s]+(e[r]-e[s])*(n-t[s])/(t[r]-t[s])}var _c=n=>[n.rows[0].n,n.rows[n.rows.length-1].n],f0=(n,t)=>{let[e,i]=_c(t);return n>=e&&n<=i};function d0(n,t){if(n<t.range[0])return"Smoother than any earth canal in IS 7112 Table 3.";if(n>t.range[1])return"Rougher than dense weeds as high as the flow in IS 7112 Table 3.";let e=s=>Math.abs(Math.log(n/s.n)),i=t.rows.reduce((s,r)=>e(r)<e(s)?r:s);return`Nearest in IS 7112 Table 3, row ${i.row}: ${i.name[0].toLowerCase()}${i.name.slice(1)} (n = ${i.n.toFixed(3)}).`}function p0(n){let t=a=>ni(a,n.secY,n.secX);function e(a,l){if(a<=l)return{A:0,P:0,R:0};let c=240,h=(a-l)/c,u=0,f=0,d=t(l),g=2*d;for(let p=1;p<=c;p++){let m=t(l+p*h);u+=(d+m)*h,f+=Math.hypot(m-d,h),d=m}let x=2*f+g;return{A:u,P:x,R:u/x}}let i=(a,l,c)=>{let{A:h,R:u}=e(a,l);return h<=0?0:h/c*Math.pow(u,2/3)*Math.sqrt(n.S)};function s(a,l,c){let h=l+1e-4,u=n.secY[n.secY.length-1]-.01;if(i(u,l,c)<a)return 1/0;for(let f=0;f<40;f++){let d=.5*(h+u);i(d,l,c)>a?u=d:h=d}return .5*(h+u)}function r(a,l,c,h=null){let u=(h||n.n)*(1+l/100),f=n.D+n.freeboard,d=i(n.D,a,u),g=s(c,a,u),x=Number.isFinite(g)?e(g,a):{A:NaN,P:NaN,R:NaN},p=c/x.A;return{silt:a,n:u,Q:c,capacity:d,capacityPct:100*d/n.Q,wl:g,bank:f,V:p,R:x.R,freeboardLeft:f-g,overtopping:g>f,v0ratio:n.m?p/(.55*n.m*Math.pow(g-a,.64)):null}}function o(a){return a>0?e(a,0).A*1e3:0}return{half:t,props:e,discharge:i,normalDepth:s,state:r,siltVolumePerKm:o}}var m0=(n,t)=>100*n.discharge(t.D+t.freeboard,0,t.n)/t.Q;function g0(n,t,e){let i=n.silt?"Remove silt":n.n>t.n?"Clear the weeds":"Raise the bank";if(n.overtopping)return["bad",`Water is over the bank. ${i} or release less water.`];let s=n.v0ratio!==null&&n.v0ratio<.9,r=n.v0ratio!==null&&n.v0ratio>1.1,o=s?"slower than Kennedy\u2019s critical velocity, so more silt will settle.":r?"faster than Kennedy\u2019s critical velocity, so the bed tends to scour.":"",a=o&&` It is also ${o}`;return n.freeboardLeft<.5*t.freeboard?["warn",`Water is above the design level. Less than half the freeboard is left.${a}`]:n.wl>t.D+.01?["high",`Water is above the design level and is using the freeboard.${a}`]:o?["warn",o[0].toUpperCase()+o.slice(1)]:n.capacityPct<e?["warn",`Capacity is below ${e}% of design.`]:["ok","The canal carries this flow inside its design section."]}var vc=class{constructor(t){this.stop=()=>{for(let i of this.animations)i.stop()};let e=new Set;for(let i of t)i&&e.add(i.grouped||i);this.animations=[...e]}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}attachTimeline(t){let e=this.animations.map(i=>i.attachTimeline(t));return()=>{e.forEach((i,s)=>{i&&i(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(t){for(let e of this.animations)e.time=t}get speed(){return this.getAll("speed")}set speed(t){for(let e of this.animations)e.speed=t}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return x0(this.animations,"duration")}get iterationDuration(){return x0(this.animations,"iterationDuration")}play(){for(let t of this.animations)t.play()}pause(){for(let t of this.animations)t.pause()}cancel(){for(let t of this.animations)t.cancel()}complete(){for(let t of this.animations)t.complete()}};function x0(n,t){let e=0;for(let i=0;i<n.length;i++){let s=n[i][t];s!==null&&s>e&&(e=s)}return e}var Zr=class extends vc{then(t,e){return this.finished.finally(t).then(()=>{})}};function dd(n,t){n.indexOf(t)===-1&&n.push(t)}function Li(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var gn=(n,t,e)=>e>t?t:e<n?n:e;var ke={};var ga=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var zs=n=>typeof n=="object"&&n!==null;var xa=n=>/^0[^.\s]+$/u.test(n);function pd(n){let t;return()=>(t===void 0&&(t=n()),t)}var Ni=n=>n;var ya=(...n)=>n.reduce((t,e)=>i=>e(t(i)));var Vs=(n,t,e)=>{let i=t-n;return i?(e-n)/i:1};var Kr=class{constructor(){this.subscriptions=[]}add(t){return dd(this.subscriptions,t),()=>this.remove(t)}remove(t){Li(this.subscriptions,t)}notify(t,e,i){let s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](t,e,i);else for(let r=0;r<s;r++){let o=this.subscriptions[r];o&&o(t,e,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var Te=n=>n*1e3,xn=n=>n/1e3;var _a=(n,t)=>t?n*(1e3/t):0;var y0=(n,t,e)=>{let i=t-n;return((e-n)%i+i)%i+n};var md=(n,t,e)=>n*(3*(1-n)*((1-n)*t+n*e)+n*n);function rs(n,t,e,i){return n===t&&e===i?Ni:s=>{let r=0,o=1,a=s;for(let l=0;;l++){a>=r&&a<=o||(a=(r+o)/2);let c=md(a,n,e)-s;if(c*c<1e-28||l===40)break;c>0?o=a:r=a,a-=c*1e-7/(md(a+1e-7,n,e)-s-c)}return md(a,t,i)}}var Mc=n=>t=>t<=.5?n(2*t)/2:(2-n(2*(1-t)))/2;var ks=n=>t=>1-n(1-t);var gd=rs(.33,1.53,.69,.99),va=ks(gd),_0=Mc(va);var v0=n=>n>=1?1:(n*=2)<1?.5*va(n):.5*(2-Math.pow(2,-10*(n-1)));var bc=n=>1-Math.sin(Math.acos(n)),M0=ks(bc),b0=Mc(bc);var xd=rs(.42,0,1,1),yd=rs(0,0,.58,1),Jr=rs(.42,0,.58,1);var Ui=n=>Array.isArray(n)&&typeof n[0]!="number";function Ma(n,t){return Ui(n)?n[y0(0,n.length,t)]:n}var Hs=n=>Array.isArray(n)&&typeof n[0]=="number";var iT={linear:Ni,easeIn:xd,easeInOut:Jr,easeOut:yd,circIn:bc,circInOut:b0,circOut:M0,backIn:va,backInOut:_0,backOut:gd,anticipate:v0},sT=n=>typeof n=="string",Gn=n=>{if(Hs(n)){typeof process<"u";let[t,e,i,s]=n;return rs(t,e,i,s)}else if(sT(n))return typeof process<"u",iT[n];return n};var He={delta:0,timestamp:0,isProcessing:!1};var Sc;function rT(){Sc=void 0}var jt={now:()=>(Sc===void 0&&jt.set(He.isProcessing||ke.useManualTiming?He.timestamp:performance.now()),Sc),set:n=>{Sc=n,queueMicrotask(rT)}};var oT=5;function aT(n,t,e){let i=Math.max(t-oT,0);return _a(e-n(i),t-i)}function S0(n,t,e=0){return t<=0?e:n.velocity?n.velocity(t):aT(i=>n.next(i).value,t,n.next(t).value)}var Gs=n=>n.startsWith("--");function Ws(n,t,e){Gs(t)?n.style.setProperty(t,e):n.style[t]=e}var E0=(n,t,e)=>n.animate(t,e),w0=(n,t,e)=>new Animation(new KeyframeEffect(n,t,e));function jr(n,{repeat:t,repeatType:e="loop"},i,s=1){let r,o,a=0;for(let h=0;h<n.length;h++){let u=n[h];u!==null&&(a++||(r=u),o=u)}let c=s<0||t&&e!=="loop"&&t%2===1?0:a-1;return!c||i===void 0?c?o:r:i}var Xs=(n,t,e=10)=>{let i="",s=Math.max(Math.round(t/e),2);for(let r=0;r<s;r++)i+=Math.round(n(r/(s-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function Qr(n,t=50,e=2e4,i){let s=0,r=n.next(s);for(i?.push(r.value);!r.done&&s<e;)s+=t,r=n.next(s),i?.push(r.value);return s>=e?1/0:s}function qs(n,t=100,e){let{keyframes:i,velocity:s}=n,r=i&&i[i.length-1]-i[0],o=e({...n,velocity:s&&r?s*t/r:s,keyframes:[0,t]}),a=Math.min(Qr(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/t,duration:xn(a)}}var T0=100,A0=10,lT=1,cT=800,P0=.3,hT=.3,uT=.01,fT=2,dT=.005,pT=.5,mT=.01,gT=10,R0=.05,I0=n=>n<0?1/Math.max(1+n,R0):Math.max(1-n,R0);function D0(n,t){if(!(n>1))return 1;let e=Math.sqrt(n*n-1),i=n-e,s=n+e,r=2*e*Math.exp(-t)*(1+t);return L0(o=>s*Math.exp(-i*o)-i*Math.exp(-s*o)-r,o=>Math.exp(-s*o)-Math.exp(-i*o),t)/t}function bd(n,t){return n*Math.sqrt(1-t*t)}var xT=12;function L0(n,t,e){let i=e;for(let s=1;s<xT;s++)i=i-n(i)/t(i);return i}var vd=.001;function yT({duration:n=cT,bounce:t=P0}){let e,i,s=I0(t);n=gn(mT,gT,xn(n)),s<1?(e=c=>{let h=c*s,u=h*n,f=bd(c,s),d=Math.exp(-u);return vd-h/f*d},i=c=>{let u=c*s*n,f=s*s*c*c*n,d=Math.exp(-u),g=bd(c*c,s);return(-e(c)+vd>0?-1:1)*-f*d/g}):(e=c=>{let h=Math.exp(-c*n),u=c*n+1;return-vd+h*u},i=c=>{let h=Math.exp(-c*n),u=-c*(n*n);return h*u});let r=5/n,o=L0(e,i,r),a=o*D0(s,o*n),l=a*a;return{stiffness:l,damping:s*2*Math.sqrt(l),duration:Te(n)}}var Sd=(n,t)=>(t?n>=0:n>0)&&n<1/0;function Md(n,t){if(Sd(n,t))return n}function N0(n){let t=Md(n.stiffness),e=Md(n.damping,!0),i=Md(n.mass),s={...n,stiffness:t??T0,damping:e??A0,mass:i??lT,isResolvedFromDuration:!1,isTimeDefined:(t??e??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(s.isTimeDefined){if(n.visualDuration){let r=I0(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*D0(r,2*Math.PI/1.2);s.stiffness=o*o,s.damping=2*r*Math.sqrt(s.stiffness)}else Object.assign(s,yT(s)),s.isResolvedFromDuration=!0;(!Sd(s.stiffness)||!Sd(s.damping,!0))&&(s.stiffness=T0,s.damping=A0)}return s}function C0(n=hT,t=P0){let e=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:t}:n,i=e.keyframes[0],s=e.keyframes[e.keyframes.length-1],r={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:h,isTimeDefined:u}=N0(e),f=w=>h?0:-xn(w),d=a/(2*Math.sqrt(o*l)),g=xn(Math.sqrt(o/l)),x=d*g,p={target:s,delta:s-i,velocity:f(e.velocity)||0,restSpeed:0,restDelta:0},m=()=>{let w=Math.abs(p.delta)<5;p.restSpeed=e.restSpeed||(w?uT:fT),p.restDelta=e.restDelta||(w?dT:pT)};m();let b,v,y;if(d<1){let w=bd(g,d),R={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};y=()=>{R.A=(p.velocity+x*p.delta)/w,R.sinC=x*R.A+p.delta*w,R.cosC=x*p.delta-R.A*w};let S=_=>{_!==R.t&&(R.t=_,R.env=Math.exp(-x*_),R.sin=Math.sin(w*_),R.cos=Math.cos(w*_))};b=_=>(S(_),p.target-R.env*(R.A*R.sin+p.delta*R.cos)),v=_=>(S(_),R.env*(R.sinC*R.sin+R.cosC*R.cos))}else if(d===1){let w={C:0};y=()=>{w.C=p.velocity+g*p.delta},b=R=>p.target-Math.exp(-g*R)*(p.delta+w.C*R),v=R=>Math.exp(-g*R)*(g*w.C*R-p.velocity)}else{let w=g*Math.sqrt(d*d-1),R=x-w,S=x+w,_=w<1||u?1/0:300/w,P=(N,k)=>Math.exp(k>_?(x-N)*_-x*k:-N*k),U={S:0,F:0};y=()=>{let N=(p.velocity+x*p.delta)/w;U.S=(p.delta+N)/2,U.F=(p.delta-N)/2},b=N=>p.target-U.S*P(R,N)-U.F*P(S,N),v=N=>R*U.S*P(R,N)+S*U.F*P(S,N)}y();let C=h&&c||null,T={calculatedDuration:C,retarget:(w,R)=>{p.target=w[w.length-1],p.delta=p.target-w[0],p.velocity=f(R),e.restSpeed&&e.restDelta||m(),T.calculatedDuration=C,r.done=!1,y()},velocity:w=>Te(v(w)),next:w=>{let R=b(w);if(h)r.done=w>=c;else{let S=Te(v(w));r.done=Math.abs(S)<=p.restSpeed&&Math.abs(p.target-R)<=p.restDelta}return r.value=r.done?p.target:R,r},toString:()=>{let w=Math.min(Qr(T),2e4),R=Xs(S=>T.next(w*S).value,w,30);return w+"ms "+R}};return T}var Cn=Object.assign(C0,{applyToOptions:n=>{let t=qs(n,100,C0);return n.ease=t.ease,n.duration=Te(t.duration),n.type="keyframes",n}});function Ys({keyframes:n,velocity:t=0,power:e=.8,timeConstant:i=325,bounceDamping:s=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:h}){let u=n[0],f={done:!1,value:u},d=w=>w<a||w>l,g=w=>a===void 0?l:l===void 0||Math.abs(a-w)<Math.abs(l-w)?a:l,x=e*t,p=u+x,m=o?o(p):p;m!==p&&(x=m-u);let b=w=>-x*Math.exp(-w/i),v=w=>{let R=b(w);f.done=Math.abs(R)<=c,f.value=f.done?m:w?m+R:u},y,C,T=w=>{d(f.value)&&(y=w,C=Cn({keyframes:[f.value,g(f.value)],velocity:-b(w)/i*1e3,damping:s,stiffness:r,restDelta:c,restSpeed:h}))};return T(0),{calculatedDuration:null,next:w=>{let R=!1;return!C&&y===void 0&&(R=!0,v(w),T(w)),y!==void 0&&w>=y?C.next(w-y):(!R&&v(w),f)}}}var Ec=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function U0(n){let t=new Set,e=new Set,i=!1,s=!1,r,o=new Set,a;function l(h){o.has(h)&&(e.add(h),n());try{(r=h)(a)}catch(u){queueMicrotask(()=>{throw u})}}let c={schedule:(h,u=!1,f=!1)=>{let d=f&&i,g=d?t:e;return u&&o.add(h),d&&h!==r&&g.delete(h),g.add(h),h},cancel:h=>{e.delete(h),o.delete(h)},process:h=>{if(a=h,i){s=!0;return}i=!0;let u=t;t=e,e=u,t.forEach(l),t.clear(),r=void 0,i=!1,s&&(s=!1,c.process(h))}};return c}var _T=40;function F0(n,t,e={delta:0,timestamp:0,isProcessing:!1}){let i=!1,s=!0,r=()=>i=!0,o={},a={};for(let v of Ec){let y=o[v]=U0(r);a[v]=(C,T=!1,w=!1)=>(i||m(),y.schedule(C,T,w))}let{setup:l,read:c,resolveKeyframes:h,preUpdate:u,update:f,preRender:d,render:g,postRender:x}=o,p=()=>{let v=ke.useManualTiming,y=v?e.timestamp:performance.now();i=!1,v||(e.delta=s?1e3/60:Math.max(Math.min(y-e.timestamp,_T),1)),e.timestamp=y,e.isProcessing=!0,l.process(e),c.process(e),h.process(e),u.process(e),f.process(e),d.process(e),g.process(e),x.process(e),e.isProcessing=!1,i&&t&&(s=!1,n(p))},m=()=>{i=!0,s=!0,e.isProcessing||n(p)};return{schedule:a,cancel:v=>{for(let y=0;y<Ec.length;y++)o[Ec[y]].cancel(v)},state:e,steps:o}}var O0=F0(typeof requestAnimationFrame<"u"?requestAnimationFrame:Ni,!0,He),pe=O0.schedule,ii=O0.cancel;var B0=n=>{let t=({timestamp:e})=>n(e);return{start:(e=!0)=>pe.update(t,e),stop:()=>ii(t),now:()=>He.isProcessing?He.timestamp:jt.now()}};var si=n=>Math.round(n*1e5)/1e5;var vT=n=>t=>typeof t=="string"&&t.startsWith(n);var MT=vT("var(--"),to=n=>MT(n)?bT.test(n.split("/*")[0].trim()):!1,bT=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function wc(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var Ed=n=>typeof n=="number",Tc={test:Ed,parse:parseFloat,transform:n=>n},Fi={test:Ed,parse:parseFloat,transform:n=>gn(0,1,n)},ba={test:Ed,parse:parseFloat,transform:n=>n,default:1};var Ac=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var z0=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var eo=(n,t)=>e=>!!(typeof e=="string"&&z0.test(e)&&e.startsWith(n)||t&&e!=null&&Object.prototype.hasOwnProperty.call(e,t)),Rc=(n,t,e)=>i=>{if(typeof i!="string")return i;let[s,r,o,a]=i.match(Ac);return{[n]:parseFloat(s),[t]:parseFloat(r),[e]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var wd={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(gn(0,255,n))},Td=({red:n,green:t,blue:e,alpha:i=1})=>"rgba("+wd.transform(n)+", "+wd.transform(t)+", "+wd.transform(e)+", "+si(Fi.transform(i))+")",os={test:eo("rgb","red"),parse:Rc("red","green","blue"),transform:Td};var Cc=(n,t,e)=>{let i=n.substring(1+t*e,1+(t+1)*e);return e>1?i:i+i};function ST(n){let t=n.length>5?2:1,e=Cc(n,3,t);return{red:parseInt(Cc(n,0,t),16),green:parseInt(Cc(n,1,t),16),blue:parseInt(Cc(n,2,t),16),alpha:e?parseInt(e,16)/255:1}}var Sa={test:eo("#"),parse:ST,transform:Td};var Ea=n=>({test:t=>typeof t=="string"&&t.endsWith(n)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${n}`}),Wn=Ea("deg"),as=Ea("%"),Et=Ea("px"),V0=Ea("vh"),k0=Ea("vw"),Ad={...as,parse:n=>as.parse(n)/100,transform:n=>as.transform(n*100)};var ls={test:eo("hsl","hue"),parse:Rc("hue","saturation","lightness"),transform:({hue:n,saturation:t,lightness:e,alpha:i=1})=>"hsla("+Math.round(n)+", "+as.transform(si(t))+", "+as.transform(si(e))+", "+si(Fi.transform(i))+")"};var Xn={test:n=>os.test(n)||Sa.test(n)||ls.test(n),parse:n=>os.test(n)?os.parse(n):ls.test(n)?ls.parse(n):Sa.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?os.transform(n):ls.transform(n),getAnimatableNone:n=>{let t=Xn.parse(n);return t.alpha=0,Xn.transform(t)}};var ET=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,wT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function TT(n){return isNaN(n)&&typeof n=="string"&&Rd(n)}var G0="number",W0="color",AT="var",RT="var(",H0="${}",CT=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Rd(n){let t=n.toString();return ET.test(t)||wT.test(t)}function no(n){let t=n.toString(),e=[],i={color:[],number:[],var:[]},s=[],r=0,a=t.replace(CT,l=>(Xn.test(l)?(i.color.push(r),s.push(W0),e.push(Xn.parse(l))):l.startsWith(RT)?(i.var.push(r),s.push(AT),e.push(l)):(i.number.push(r),s.push(G0),e.push(parseFloat(l))),++r,H0)).split(H0);return{values:e,split:a,indexes:i,types:s}}function PT(n){return no(n).values}function Pc({split:n,types:t}){let e=n.length;return i=>{let s="";for(let r=0;r<e;r++)if(s+=n[r],i[r]!==void 0){let o=t[r];o===G0?s+=si(i[r]):o===W0?s+=Xn.transform(i[r]):s+=i[r]}return s}}function IT(n){return Pc(no(n))}var DT=(n,t)=>typeof n=="number"?t?.trim().endsWith("/")?n:0:Xn.test(n)?Xn.getAnimatableNone(n):n;function LT(n){let t=no(n);return Pc(t)(t.values.map((i,s)=>DT(i,t.split[s])))}var yn={test:TT,parse:PT,createTransformer:IT,getAnimatableNone:LT};function Cd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*(2/3-e)*6:n}function X0({hue:n,saturation:t,lightness:e,alpha:i}){n/=360,t/=100,e/=100;let s=0,r=0,o=0;if(!t)s=r=o=e;else{let a=e<.5?e*(1+t):e+t-e*t,l=2*e-a;s=Cd(l,a,n+1/3),r=Cd(l,a,n),o=Cd(l,a,n-1/3)}return{red:Math.round(s*255),green:Math.round(r*255),blue:Math.round(o*255),alpha:i}}function io(n,t){return e=>e>0?t:n}var qn=(n,t,e)=>n+(t-n)*e,Pd=(n,t)=>e=>qn(n,t,e);var Id=(n,t,e)=>{let i=n*n,s=e*(t*t-i)+i;return s<0?0:Math.sqrt(s)},NT=[Sa,os,ls],UT=n=>NT.find(t=>t.test(n));function q0(n){let t=UT(n);if(!t)return!1;let e=t.parse(n);return t===ls&&(e=X0(e)),e}var Dd=(n,t)=>{let e=q0(n),i=q0(t);if(!e||!i)return io(n,t);let s={...e};return r=>(s.red=Id(e.red,i.red,r),s.green=Id(e.green,i.green,r),s.blue=Id(e.blue,i.blue,r),s.alpha=qn(e.alpha,i.alpha,r),os.transform(s))};var Ic=new Set(["none","hidden"]);function Y0(n,t){return Ic.has(n)?e=>e<=0?n:t:e=>e>=1?t:n}function Dc(n){return typeof n=="number"?Pd:typeof n=="string"?to(n)?io:Xn.test(n)?Dd:BT:Array.isArray(n)?$0:typeof n=="object"?Xn.test(n)?Dd:FT:io}function $0(n,t){let e=[...n],i=e.length,s=n.map((r,o)=>Dc(r)(r,t[o]));return r=>{for(let o=0;o<i;o++)e[o]=s[o](r);return e}}function FT(n,t){let e={...n,...t},i={};for(let s in e)n[s]!==void 0&&t[s]!==void 0&&(i[s]=Dc(n[s])(n[s],t[s]));return s=>{for(let r in i)e[r]=i[r](s);return e}}function OT(n,t){let e=[],i={color:0,var:0,number:0};for(let s=0;s<t.values.length;s++){let r=t.types[s],o=n.indexes[r][i[r]],a=n.values[o]??0;e[s]=a,i[r]++}return e}var BT=(n,t)=>{let e=no(n),i=no(t);return e.indexes.var.length===i.indexes.var.length&&e.indexes.color.length===i.indexes.color.length&&e.indexes.number.length>=i.indexes.number.length?Ic.has(n)&&!i.values.length||Ic.has(t)&&!e.values.length?Y0(n,t):ya($0(OT(e,i),i.values),Pc(i)):io(n,t)};var Z0=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function zT(n,t){let e=Z0.exec(n);if(!e)return;let i=Z0.exec(t);if(!i||e[2]!==i[2])return;let s=e[2],r=parseFloat(e[1]),o=parseFloat(i[1]);return a=>si(qn(r,o,a))+s}function so(n,t,e){if(typeof n=="number"&&typeof t=="number"&&typeof e=="number")return qn(n,t,e);if(typeof n=="string"&&typeof t=="string"){let s=zT(n,t);if(s)return s}return Dc(n)(n,t)}function VT(n,t,e){let i=[],s=ke.mix||so,r=n.length-1;for(let o=0;o<r;o++){let a=e?.(n[o],n[o+1])||s(n[o],n[o+1]);if(t){let l=Array.isArray(t)?t[o]||Ni:t;a=ya(l,a)}i.push(a)}return i}function K0(n,t,{clamp:e=!0,ease:i,mixer:s}={}){let r=n.length;if(r===1)return()=>t[0];if(r===2&&t[0]===t[1])return()=>t[1];let o=n[0]===n[1];n[0]>n[r-1]&&(n=[...n].reverse(),t=[...t].reverse());let a=VT(t,i,s),l=a.length,c=h=>{if(o&&h<n[0])return t[0];let u=0;if(l>1)for(;u<n.length-2&&!(h<n[u+1]);u++);let f=Vs(n[u],n[u+1],h);return a[u](f)};return e?h=>c(gn(n[0],n[r-1],h)):c}function $s(n){let t=[0],e=n.length-1;for(let i=1;i<=e;i++)t.push(i/e);return t}function J0(n,t){return n.map(e=>e*t)}function kT(n,t){return n.map(()=>t||Jr).splice(0,n.length-1)}function Pn(n){return HT(n,so,K0)}function HT({duration:n=300,keyframes:t,times:e,ease:i="easeInOut",mixer:s},r,o){let a=typeof t[0]=="number"?void 0:s,l=Ui(i)?i.map(Gn):Gn(i)||Jr,c={done:!1,value:t[0]},h=o?-1:0;if(o&&!a){for(let g=1;g<t.length;g++)if(t[g]!==t[g-1]){if(h>=0){h=-2;break}h=g-1}}let u=e&&e.length===t.length?e:$s(t);if(h>=0||!o){let g=u[h]*n,x=u[h+1]*n,p=t[h],m=t[h+1],b=Array.isArray(l)?l[h]:l,v=(ke.mix||r)(p,m),y=t.length-2;return{calculatedDuration:n,next:C=>(c.value=h&&C<g?v(0):h<y&&(C>=x||!n)?typeof m=="number"?m:v(1):v(b(C>=x||!n?1:C<=g?0:(C-g)/(x-g))),c.done=C>=n,c)}}let f=J0(u,n),d=o(f,t,{ease:Array.isArray(l)?l:kT(t,l),mixer:a});return{calculatedDuration:n,next:g=>(c.value=d(g),c.done=g>=n,c)}}var GT={decay:Ys,inertia:Ys,spring:Cn};function Lc(n,t){let{type:e}=n;typeof e=="string"&&(n.type=e==="tween"||e==="keyframes"?t:GT[e])}function Zs(n,t){let{options:e}=n;Lc(e,Pn);let{type:i,repeat:s=0,repeatDelay:r=0,repeatType:o,velocity:a=0}=e,{keyframes:l}=e,c=i||Pn;if(t&&c===Pn&&o!=="mirror"){j0(n,e.duration??300,s,r),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,c!==Pn&&typeof l[0]!="number"){let u=e.mixer?.(l[0],l[1])||so(l[0],l[1]);n.mixKeyframes=f=>u(f/100),l=[0,100]}let h=c(l===e.keyframes?e:{...e,keyframes:l});o==="mirror"&&(n.mirroredGenerator=c({...e,keyframes:[...l].reverse(),velocity:-a})),h.calculatedDuration===null&&(h.calculatedDuration=Qr(h)),j0(n,h.calculatedDuration,s,r),n.generator=h}function j0(n,t,e,i){n.calculatedDuration=t,n.resolvedDuration=t+i,n.totalDuration=n.resolvedDuration*(e+1)-i}function Ld(n,t,e){let{generator:i,totalDuration:s,mixKeyframes:r,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:l,repeat:c,repeatType:h,repeatDelay:u}=n.options;if(e){let x=n.delayState||(n.delayState={done:!1,value:void 0});return x.value=l[0],x}let f=t,d=i;if(c){let x=Math.min(t,s)/a,p=Math.floor(x),m=x%1;!m&&x>=1&&(m=1),m===1&&p--,p=Math.min(p,c+1),p%2&&(h==="reverse"?(m=1-m,u&&(m-=u/a)):h==="mirror"&&(d=o)),f=gn(0,1,m)*a}let g=d.next(f);return r&&(g.value=r(g.value)),g}var WT=40,Nc=(n,t)=>t-n>WT&&!ke.useManualTiming?t:n;function XT(n,t){return{kind:n,animation:t,timestamp:jt.now(),frameTimestamp:He.timestamp,frameIsProcessing:He.isProcessing}}function Q0(n,t,e){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...XT("animation-start",n),options:e?{...t,...e}:t})}catch{}}var Ks=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(t=>{this._resolve=t}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(t,e){return this.finished.then(t,e)}};var ro=new WeakMap,Uc={};var wa=new Set,qT=0,Pa=(n,t)=>{t?wa.add(n):wa.delete(n),qT=wa.size},YT=6,Ta=new Map,Oi=new Map,tx=n=>n.size>=YT,ix=()=>tx(Oi)||tx(Ta);var Oc=new Set,js=1e3/60,Aa=js,Bc=0,zc=0,Js=0,Ra=0,Fc=0,Ud=0,Ca=0,Nd,$T=()=>Ra=performance.now(),Fd=4,sx=()=>{let n=performance.now();if(!Js||n-Ra>500)return Ca=0;Ud+=Math.max(n-Ca-Fd-1,0),Ca=n,setTimeout(sx,Fd)},Vc={computer:2e3,touch:100,max:500},ex,rx=()=>typeof matchMedia<"u"&&(ex||(ex=matchMedia("(pointer:coarse)"))).matches,Od=n=>Math.max(Oi.size,Ta.size)>n,ox=()=>Od(rx()?Vc.touch:Vc.computer),nx=n=>Aa>js*n&&Bc>(Od(Vc.max)&&rx()?Od(Vc.max*2)?1/0:js:Math.max(js,zc)/4),Hc=!1,kc=0,Bd=0,zd=30,ZT=n=>n.schedule(!0),Vd=n=>{Hc=n,kc=12,Bd=0,n?(Oc.forEach(ZT),Oc.clear()):wa.forEach(ax)},KT=()=>{let{timestamp:n}=He;if(Js&&n-Js<500&&(Aa+=(Math.min(n-Js,100)-Aa)*.1,Bc+=(Math.max(Ud-Fc,0)-Bc)*.1,zc+=(Fc-zc)*.1,js=Math.max(4,Math.min(js,Aa))),Js=n,Ud=0,Fc=(Ra=performance.now())-n,!Nd&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let t=new MessageChannel;Nd=t.port2,t.port1.onmessage=()=>{Fc+=performance.now()-Ra,requestAnimationFrame($T)}}Ca||(Ca=Ra,setTimeout(sx,Fd)),Nd?.postMessage(0),!(kc&&--kc)&&(Hc?nx(1.1)?Bd=0:++Bd>=zd&&(zd*=2,Vd(!1)):nx(1.25)?Vd(!0):wa.forEach(ax))},Ia=n=>!!(Uc.mark=kd)&&ix()&&!Hc&&ox()&&!!Oc.add(n),ax=n=>n.isScrolling||Ia(n)&&n.demote(!0),oo=n=>Oc.delete(n),lx=()=>{Ta=Oi,Oi=new Map,Ta.forEach((n,t)=>n?.animation?.state==="running"&&Oi.set(t,n)),ix()&&ox()?KT():(Vd(!0),Hc=!1,kc=Js=Bc=zc=0,Aa=js=1e3/60,zd=30),Ta.size?pe.postRender(lx):Js=0},kd=(n,t)=>{if(Oi.has(n)){t&&Oi.set(n,t);return}Oi.size||pe.postRender(lx),Oi.set(n,t)};var Da=class extends Ks{constructor(t,e,i,s,r){super(),this.parent=t,this.options=e,this.value=i,this.plan=s,this.onDone=r,this.name=e.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>JT(this)}update(t){this.value.set(t),this.plan.transition.onUpdate?.(t)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),Zs(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&hx(this))}at(t){return(this.scrollTimeline&&this.group?.scrollTime(this))??mx(this.parent,this,jT(this.parent,t))}sampleAt(t,e){return this.sampleTime(this.at(t),e)}sampleTime(t,e,i){this.generator||Zs(this);let{options:s,totalDuration:r}=this;return t-=s.delay||0,!i&&t>=r&&s.type!==Ys?jr(s.keyframes,s,e?void 0:s.finalKeyframe):Ld(this,Math.max(t,0),t<0).value}isAccelerated(){let{group:t}=this;return t&&!t.isJS&&this.canAccelerate&&!this.isDone&&t.tracks.has(this)}demote(){let{parent:t}=this;this.native&&(xx(t,this),this.generator||Zs(this),t.state==="running"&&t.driver?.start())}schedule(){let{parent:t,pooled:e}=this;if(!(this.native||this.isDone||this.isStopped||t.isStopped||t.isCancelled||t.unfollow||!e))try{let i=fx(this,...e);i.playbackRate=t.playbackSpeed,La(t,i)}catch{}}sync(){dx(this,t=>this.sampleAt(t,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(jt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(t){this.parent.speed=t}complete(){this.isDone||(this.update(this.options.type===Ys?this.sampleAt(jt.now()):Gd(this)),Hd(this))}};function hx(n){Wd(n.parent,jt.now());let t=n.group=n.composition.join(n);t.isJS||t.schedule(!1)}function Hd(n){let{parent:t,group:e}=n;n.isDone||t.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&oo(n),n.plan.transition.onComplete?.(),e&&!e.isFinishing&&e.release(n),(n.native||e)&&yx(t)}function Gd(n){let{options:t}=n;return jr(t.keyframes,t,t.finalKeyframe,n.parent.playbackSpeed)}function JT(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),_x(n),tA(n.parent,n))}var Wc={},ao=class extends Ks{constructor(t){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:t},this.stop=()=>this.stopAnimation()}updateTime(t){this.currentTime=this.holdTime??Math.round(t-this.startTime)*this.playbackSpeed}add(t,e,i,s){let r=new Da(this,t,e,i,s);return this.tracks.push(r),this.numPending++,r}onTrackReady(t,e=t){Q0(e,t.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:s,options:r}=t;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=s+(r.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){Xd(this),this.options.autoplay===!1?qd(this):co(this,!1,!0),cs(this,t=>La(this,t))}pool(t,e,i){if(t.name==="transform"&&!i[0].pseudoElement&&(t.pooled=[e,i],Ia(t)))return t.init();t.resolver=void 0;let s=QT(t,i),r;s&&Yn?.[0]===this&&Yn[1]===e&&Yn[2]===s?(Yn[4][t.name]=t.options.keyframes,r=Yn[3],Gc.set(r,(Gc.get(r)||1)+1),r.effect.setKeyframes(Yn[4]),ri(t.native=r,t)):(r=fx(t,e,i),s&&r.effect.setKeyframes&&(Yn||queueMicrotask(()=>Yn=void 0),Yn=[this,e,s,r,ux]));let{duration:o,iterations:a}=i[0];t.calculatedDuration=t.resolvedDuration=o,t.totalDuration=o*a,t.isReady=!0,this.onTrackReady(t),La(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(t){if(this.startTime===null)return;Wd(this,t);let{playbackSpeed:e,holdTime:i,totalDuration:s,tracks:r}=this;e&&(this.startTime=Math.min(this.startTime,e>0?t:t-s/e)),this.updateTime(t);let o=this.currentTime,a=e>=0,l=i===null,c=this.state==="finished"&&l,h=this.state==="running"&&l,u=gx(this),f=this.numPending,d=0,g=!1;for(let x=0;x<r.length;x++){let p=r[x];if(p.isDone||p.isStopped||!p.isReady)continue;let{options:m}=p,b=m.delay||0,v=p.totalDuration,y=mx(this,p,o,u)-(a?b:-b),C=a?y<0:y>v,T=c?v:Math.max(y,0);if(g||(g=!0,this.currentTime=T),p.native||!c&&!this.isCancelling&&p.isAccelerated()){f++,d++;continue}if(C&&!c&&p.value.get?.()===m.keyframes[0]&&!p.plan.transition.onUpdate&&!p.value.passiveEffect){f++;continue}p.generator||Zs(p);let w=Ld(p,T,C),{value:R}=w,S=!C&&(a?p.calculatedDuration<1/0?T>=v:w.done:T<=0),_=c||h&&S;_&&m.type!==Ys&&(R=Gd(p)),p.update(R),_?Hd(p):f++}this.numOut&&(this.tracks=r.filter(x=>!x.isStopped),this.numOut=0),this.isOffloaded=f>0&&f===d,!f&&(h||c)&&this.finish()}finish(){lo(this,"finished"),yx(this)}stopAnimation(){for(let t of this.tracks)t.isStopped||vx(this,t);this.isStopped=!0,Yd(this),this.state!=="idle"&&(lo(this),Xc(this,"onStop")),$d(this)}};function jT(n,t){return n.holdTime??Math.round((t-n.startTime)*n.playbackSpeed*1e4)/1e4}function Xc(n,t){for(let e of n.tracks)e.isStopped||e.options[t]?.()}var Yn,ux,QT=({name:n,plan:t,options:{delay:e,times:i,keyframes:s}},[r,o])=>n!=="transform"&&n!=="opacity"||r.pseudoElement||o||i?"":[r.duration,r.easing,r.iterations,r.direction,e,s.length,t.base.allowFlatten]+"",Gc=new WeakMap;function fx(n,t,[e,i]){let{name:s,keyframes:r,times:o,delay:a}=n.options,l=ux={[s]:r};o&&(l.offset=o),i&&(l.easing=i);let c=E0(t,l,{...e,delay:a});return ri(n.native=c,n),c}function La(n,t){if(n.isCancelled)return t.cancel();n.startTime!==null&&(n.state==="paused"?(t.pause(),t.currentTime=n.holdTime??0):(t.startTime=Wd(n,jt.now()),n.holdTime===null||(t.currentTime=n.holdTime)))}function Wd(n,t){return n.startTime===n.pendingStartTime&&(n.startTime=Nc(n.startTime,t)),n.pendingStartTime=void 0,n.startTime}function cs(n,t,e){for(let i of n.tracks){let{native:s}=i;s&&!i.isStopped&&(e||!i.isScrolling)&&t(s,i)}}function dx(n,t){let e=jt.now(),{state:i,playbackSpeed:s}=n.parent,r=t(e);return n.value.setWithVelocity(i==="running"&&s?t(e-10):r,r,10),r}var px=(n,t)=>n.sampleTime(n.at(t),!1,!0);function mx(n,{calculatedDuration:t,options:e},i,s=gx(n)){return s?i*(t+(e.delay||0))/s:i}function gx(n){return n.unfollow&&Te(n.iterationDuration)}function xx(n,t){let e=t.native,i=t.options.pseudoElement;t.native=void 0,ri(e,t,!1),Yn?.[3]===e&&(Yn=void 0);let s=(Gc.get(e)||1)-1,r=s>0;if(r&&Gc.set(e,s),r&&e.effect.setKeyframes(e.effect.getKeyframes().map(({[t.name]:o,...a})=>a)),!t.isDone&&n.startTime!==null){let o=dx(t,a=>px(t,a));i||Mx(t,o)}i||r||e.cancel()}function yx(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,lo(n,"finished")),n.isInterrupted||n.notifyFinished())}function Xd(n){let{driver:t=B0,startTime:e}=n.options;n.driver||(n.driver=t(s=>{n.tick(s),n.isOffloaded&&n.driver?.stop()})),Xc(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=e??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function qd(n){n.state="paused",n.updateTime(jt.now()),n.holdTime=n.currentTime}function co(n,t,e){for(let i of n.tracks){let{group:s}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(e?hx(i):s&&!s.isJS&&s.schedule(!1,t))}}function _x(n){let{value:t}=n;t.animation===n&&(t.animation=void 0)}function Yd(n){n.tracks.forEach(_x)}function $d(n){for(let t of n.tracks)t.group?.release(t)}function lo(n,t="idle"){n.state=t,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function vx(n,t){if(t.pooled&&oo(t),t.native)xx(n,t);else if(t.isAccelerated())t.sync();else{let e=jt.now();t.isReady&&!t.isDone&&n.startTime!==null&&t.value.updatedAt!==e&&(t.value.updatedAt=e,t.update(px(t,e)))}}function tA(n,t){vx(n,t),t.group?.release(t),t.isReady||n.numPending--,t.isDone&&(t.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&lo(n)}function eA(){let n=this.tracks;if(ri(this),!n[0].options.pseudoElement){for(let t of n){let e=Gd(t);t.update(e),Mx(t,e)}this.cancel()}n.forEach(t=>t.isStopped||Hd(t))}var Mx=(n,t)=>{let e=n.value.owner.current;e&&Ws(e,n.name,t)};function ri(n,t,e=!0){let i=n.tracks||[];for(let s of t?[t]:i)s.pooled&&Pa(s,!!t&&e);i=t?i.filter(s=>s!==t).concat(e?t:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?eA:null}var bx={};function qc(n,t){let e=pd(n);return()=>bx[t]??e()}var Sx=qc(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var Qs=n=>n*180/Math.PI,Zd=n=>{let t=Qs(Math.atan2(n[1],n[0]));return Kd(t)},nA={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Zd,rotateZ:Zd,skewX:n=>Qs(Math.atan(n[1])),skewY:n=>Qs(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Kd=n=>(n=n%360,n<0&&(n+=360),n),Ex=Zd,wx=n=>Math.hypot(n[0],n[1]),Tx=n=>Math.hypot(n[4],n[5]),iA={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:wx,scaleY:Tx,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(wx(n)+Tx(n))/2,rotateX:n=>Kd(Qs(Math.atan2(n[6],n[5]))),rotateY:n=>Kd(Qs(Math.atan2(-n[2],n[0]))),rotateZ:Ex,rotate:Ex,skewX:n=>Qs(Math.atan(n[4])),skewY:n=>Qs(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Yc(n){return n.includes("scale")?1:0}function $c(n,t){if(!n||n==="none")return Yc(t);let e=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!e)return Yc(t);let i=(e[1]?iA:nA)[t],s=e[2].split(",").map(r=>parseFloat(r));return typeof i=="function"?i(s):s[i]}var Jd=!1,jd,Qd;function Ax(n){Jd=!0;try{n()}finally{Jd=!1,jd=Qd=void 0}}var Rx=(n,t)=>((!Jd||n!==jd)&&(jd=n,Qd=getComputedStyle(n).transform||"none"),$c(Qd,t));var sA=new Set(["brightness","contrast","saturate","opacity"]);function rA(n){let[t,e]=n.slice(0,-1).split("(");if(t==="drop-shadow")return n;let[i]=e.match(Ac)||[];if(!i)return n;let s=e.replace(i,""),r=sA.has(t)?1:0;return i!==e&&(r*=100),t+"("+r+s+")"}var oA=/\b([a-z-]*)\(.*?\)/gu,Cx=Object.assign({},yn,{getAnimatableNone:n=>{let t=n.match(oA);return t?t.map(rA).join(" "):n}});var Px=Object.assign({},yn,{getAnimatableNone:n=>{let t=yn.parse(n);return yn.createTransformer(n)(t.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var Ix,Dx,tp;function Zc(n,t){return n===Ix&&t===Dx||(tp=(n==="filter"||n==="WebkitFilter"?Cx:n==="mask"||n==="WebkitMask"?Px:yn).getAnimatableNone(t),Ix=n,Dx=t),tp}function Kc(n){for(let t=1;t<n.length;t++)n[t]??(n[t]=n[t-1])}var _n=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],je=new Set([..._n,"pathRotation"]);var ep=n=>n===Tc||n===Et,aA=new Set(["x","y","z"]),lA=_n.filter(n=>!aA.has(n));function Fx(n){let t=[];return lA.forEach(e=>{let i=n.getValue(e);if(i!==void 0){let s=i.get(),r=Yc(e);if(s===r)return;t.push([e,s]),i.set(r)}}),t}var Ox=new Set(["bottom","right"]);function Lx(n,t,e,i,s,r){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:l}=t()[e],c=l-a;return r==="border-box"?c:c-parseFloat(i)-parseFloat(s)}var Nx=({transform:n})=>$c(n,"x"),Ux=({transform:n})=>$c(n,"y"),Jc={width:({width:n,paddingLeft:t="0",paddingRight:e="0",boxSizing:i},s)=>Lx(n,s,"x",t,e,i),height:({height:n,paddingTop:t="0",paddingBottom:e="0",boxSizing:i},s)=>Lx(n,s,"y",t,e,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},t)=>{let{y:e}=t();return parseFloat(n)+(e.max-e.min)},right:({left:n},t)=>{let{x:e}=t();return parseFloat(n)+(e.max-e.min)},x:Nx,y:Ux,translateX:Nx,translateY:Ux};var tr=new Set,np=!1,ip=!1,sp=!1;function Bx(){if(ip){let n=[],t=new Set,e=new Set;tr.forEach(s=>{s.needsMeasurement&&(n.push(s),t.add(s.element),Ox.has(s.name)&&e.add(s.element))});let i=new Map;e.forEach(s=>{let r=Fx(s);r.length&&(i.set(s,r),s.render())}),n.forEach(s=>s.measureInitialState()),t.forEach(s=>{s.render();let r=i.get(s);r&&r.forEach(([o,a])=>{s.getValue(o)?.set(a)})}),n.forEach(s=>s.measureEndState()),n.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}ip=!1,np=!1,tr.forEach(n=>n.complete(sp)),tr.clear()}function zx(){Ax(()=>tr.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(ip=!0)}))}function uo(){sp=!0,zx(),Bx(),sp=!1}function cA(n,t,e){if(typeof n=="string"){if(ga(n)||xa(n))return parseFloat(n);if(!yn.test(n)&&yn.test(e))return Zc(t,e)}return n??void 0}function hA(n,t,e,i){n.setCurrent(t),i&&e?.latestValues&&(e.latestValues[i]=t)}var ho=class{constructor(t,e,i,s,r,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=e,this.name=i,this.motionValue=s,this.element=r,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(tr.add(this),np||(np=!0,pe.read(zx),pe.resolveKeyframes(Bx))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:t,name:e,element:i,motionValue:s}=this;if(t[0]===null){let r=s?.get(),o=t[t.length-1];if(r!==void 0)t[0]=r;else if(i&&e){let a=cA(i.readValue(e,o),e,o);a!==void 0&&(t[0]=a)}if(t[0]===void 0&&(t[0]=o),s&&r===void 0){let a=t[0];t.some(l=>l!==null&&l!==a)?hA(s,a,i,e):s.set(a)}}Kc(t)}measureInitialState(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),tr.delete(this)}cancel(){this.state==="scheduled"&&(tr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function uA(n,t){n.numPending&&uo();let e=t.timeline&&Sx(),i=!1;for(let s of n.tracks){let{options:r}=s;if(s.isStopped)continue;e&&s.schedule();let{native:o}=s;s.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(r.type="keyframes",r.ease="linear",r.duration=s.plan.base.duration,s.isReady&&Zs(s))),o&&e&&(ri(o),s.isScrolling=!0,o.timeline=t.timeline,t.onAttach?.(o)),s.composition&&(e&&s.canAccelerate?s.scrollTimeline=t:s.observe(),s.group?.schedule(!0)),!s.isScrolling&&!s.scrollTimeline&&(i=!0)}return i&&n.follow(t),()=>n.unfollow?.()}var rp=()=>{Wc.attach=uA};var hs=(n,t)=>t&&typeof n=="number"?t.transform(n):n;var op={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var jc={rotate:Wn,pathRotation:Wn,rotateX:Wn,rotateY:Wn,rotateZ:Wn,scale:ba,scaleX:ba,scaleY:ba,scaleZ:ba,skew:Wn,skewX:Wn,skewY:Wn,distance:Et,translateX:Et,translateY:Et,translateZ:Et,x:Et,y:Et,z:Et,perspective:Et,transformPerspective:Et,opacity:Fi,originX:Ad,originY:Ad,originZ:Et};var oi=Object.assign({borderWidth:Et,borderTopWidth:Et,borderRightWidth:Et,borderBottomWidth:Et,borderLeftWidth:Et,borderRadius:Et,borderTopLeftRadius:Et,borderTopRightRadius:Et,borderBottomRightRadius:Et,borderBottomLeftRadius:Et,width:Et,maxWidth:Et,height:Et,maxHeight:Et,top:Et,right:Et,bottom:Et,left:Et,inset:Et,insetBlock:Et,insetBlockStart:Et,insetBlockEnd:Et,insetInline:Et,insetInlineStart:Et,insetInlineEnd:Et,padding:Et,paddingTop:Et,paddingRight:Et,paddingBottom:Et,paddingLeft:Et,paddingBlock:Et,paddingBlockStart:Et,paddingBlockEnd:Et,paddingInline:Et,paddingInlineStart:Et,paddingInlineEnd:Et,margin:Et,marginTop:Et,marginRight:Et,marginBottom:Et,marginLeft:Et,marginBlock:Et,marginBlockStart:Et,marginBlockEnd:Et,marginInline:Et,marginInlineStart:Et,marginInlineEnd:Et,fontSize:Et,backgroundPositionX:Et,backgroundPositionY:Et},jc,{zIndex:op,fillOpacity:Fi,strokeOpacity:Fi,numOctaves:op});var fA={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Vx={},Qc=(n,t,e=hs(t,jc[n]))=>(Vx[n]||(Vx[n]=(fA[n]||n)+"("))+e+")",ap=(n,t)=>(typeof t=="number"?t:parseFloat(t))===(n.startsWith("scale")?1:0);function th(n,t,e,i=_n){let s="";for(let o=0;o<i.length;o++){let a=i[o],l=n[a];if(l===void 0)continue;let c=e&&(t[a]=hs(l,oi[a]));ap(a,l)||(s+=(s&&" ")+Qc(a,l,c||void 0))}let r=n.pathRotation;return r&&(s+=(s&&" ")+Qc("rotate",r)),e?e(t,s):s||"none"}var Bi=([n,t,e,i])=>`cubic-bezier(${n}, ${t}, ${e}, ${i})`;var Na={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Bi([0,.65,.55,1]),circOut:Bi([.55,0,1,.45]),backIn:Bi([.31,.01,.66,-.59]),backOut:Bi([.33,1.53,.69,.99])};var us=new Set(["opacity","clipPath","filter","transform"]);var dA=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,kx=n=>n.some(t=>typeof t=="string"&&dA.test(t));var Hx=({mixer:n,keyframes:t})=>n&&typeof t[0]!="number"&&t.some((e,i)=>i&&n(t[i-1],e));var pA=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),lp=()=>!ke.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function cp(n,t){let{onUpdate:e,transformTemplate:i}=n.motionValue.owner.getProps();return!e&&!n.hasOnUpdate&&(!t||!i)&&n.type!=="inertia"&&!Hx(n)}function Gx(n){let{motionValue:t,name:e,repeatDelay:i,repeatType:s,damping:r,keyframes:o}=n,a=!!(e&&us.has(e));if(!a&&!(e&&pA.has(e)))return!1;let l=t?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:lp()&&(a||kx(o))&&!i&&s!=="mirror"&&r!==0&&cp(n,e==="transform")}var fo=qc(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var gp={},mp=50,hp=new Map,mA=(n,t,e)=>{n=Math.ceil(n);let i=hp.get(n);if(!i){let s=i=new Set;hp.set(n,i),setTimeout(()=>{hp.delete(n),s.forEach(r=>r())},n-t)}return i.add(e),()=>i.delete(e)},Wx=16,gA=100,Xx=new WeakMap,xA=(n,t)=>{let e=Xx.get(n);return e?.[0]!==t&&Xx.set(n,e=[t,Xs(n,t+1,1)]),e[1]},yA=(n,t)=>{if(Hs(n))return Bi(n);let e=typeof n=="string"&&Na[n];return e&&e[0]!=="c"?e:xA(Gn(n),t)},qx=(n,t)=>n-t,Yx=n=>n.motionValue.owner,$x=n=>ro.get(n),up=({state:n})=>n==="idle"||n==="finished",$n=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),fp=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,er=(n,t)=>{let e=n.getValue(t);return e?e.get():n.latestValues?.[t]},dp=n=>{let t="";for(let e in n)t+=Qc(e,n[e])+" ";return t||"none"},_A={canAccelerate:vA,join:EA},Zx=(n,t,e)=>(n!=="pathRotation"&&je.has(n)||e&&n!=="transform"&&us.has(n))&&t.owner?.current instanceof HTMLElement&&lp()&&fo()?_A:void 0;function vA(n){let t=Yx(n);return(er(t,"transform")||"none")==="none"&&!er(t,"pathRotation")&&!t.projection?.isProjecting()&&cp(n,!0)}function MA(n,t){let{startTime:e,calculatedDuration:i,resolvedDuration:s,totalDuration:r,options:o}=n,{speed:a}=n,{keyframes:l,repeat:c,repeatType:h,repeatDelay:u,type:f,delay:d}=o,g=gn(2,mp,Math.ceil(i/10)),{ease:x,times:p}=o,m=p||$s(l),b;if(!(s<1/0)||!a||h==="mirror"||t&&c||m.length!==l.length||m[0]||m[m.length-1]!==1||m.some((S,_)=>_&&S<=m[_-1]))return;if(f===Pn)x??(x="easeInOut"),b=m.slice(1).map((S,_)=>yA(Ui(x)?x[_]||"linear":x,g));else{let S=parseFloat(l[0]),_=parseFloat(l[1])-S;if(!(Math.abs(_)>0))return;m=[0,1],b=[Xs(P=>(parseFloat(n.sampleTime(d+P*i,!0))-S)/_,g+1,1)]}let v=l,y=e+d/a,C=c?s:r,T=c+1,w=h==="reverse",R=()=>{m.unshift(0),v=[v[0],...v],b.unshift("linear")};if(t){if(d){let S=r/(d+r);m=m.map(_=>1-S+_*S),R()}y=C=0,T=a=1}else if(c&&u){let S=i/s,_=w?(1-S)/2:0;m=[...m.map(P=>_+P*S),1],v=[...v,v[v.length-1]],b.push("linear"),w&&(R(),y-=_*s/a),T-=1-S-_}return[y,C,T,c&&w?"alternate":"normal",a,m,v,b]}var po,bA=(n,t)=>n.length===t.length&&n.every((e,i)=>e===t[i]),Ua,pp=100,SA=n=>{Ua||queueMicrotask(()=>{let t=Ua;Ua=void 0,t.forEach(e=>e())}),(Ua||(Ua=[])).push(n)};function EA(n){let t=Yx(n.options),e=$x(t.current)||wA(t);return e.tracks.add(n),e}function wA(n){let t=n.current,e=new Set,i={},s=[],r=[],o=new Set,a=new Map,l,c=()=>Dt(!0),h=X=>{clearTimeout(l),X===void 0||(l=setTimeout(c,X))},u,f,d,g=0,x=0,p=!1,m=!1,b,v=!1,y=!1,C=!1,T=!1,w=!1,R=-1/0,S=X=>{for(let G of e)if(G.name===X)return!0},_=()=>{let X={},G;for(let Q of _n){let et=er(n,Q);et!==void 0&&(G=X[Q]=et)}o.forEach(Q=>{let et=er(n,Q);et!==void 0&&Ws(t,Q,et)}),G!==void 0&&Ws(t,"transform",th(X,{}))},P=(X=!0)=>{X&&_(),clearTimeout(l),b?.(),u=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=d=void 0,tt.isScrolling=!1,Pa(tt,!1))},U=X=>{let G={};i={},r=[];for(let Q of e){let{name:et}=Q;G[et]=Q,je.has(et)||(r.push(et),o.add(et),$n(Q)&&(i[et]=Q.sampleAt(X)))}return s=_n.filter(Q=>{let et=G[Q];if(et&&!$n(et))return!0;let pt=i[Q]=et?et.sampleAt(X):er(n,Q);return pt!==void 0&&!ap(Q,pt)}),G},N=()=>{let X=s.length?{transform:[]}:{};for(let G of r)X[G]=[];return X},k=(X,G)=>{let Q=w0(t,X,G);return Q.oncancel=()=>f===Q&&Z(),f||Pa(tt,!0),f=Q},K=(X,G)=>{let Q={},et,pt=!1,gt=[],Lt=s.concat(r),Ht={};for(let $ of Lt){let st=X[$];if(!st||$n(st))continue;let mt=MA(st,G);if(!mt)return;Q[$]=mt;let{curve:yt}=st.options;yt&&!(Ht[yt]?.[1]>=mt[1])&&(Ht[yt]=mt)}for(let $ in Q){let st=Q[$],mt=Ht[X[$].options.curve];if(mt&&(st[1]=mt[1],st[7]=mt[7]),et){if(st[2]!==et[2]||st[3]!==et[3]||st[4]!==et[4])return;pt||(pt=Math.abs(st[0]-et[0])>1||Math.abs(st[1]-et[1])>1)}et||(et=st)}if(!et)return null;let{0:I,1:Bt,2:At,3:Nt,4:_t}=et,Yt=Object.values(Q);if(pt){if(At!==1||!(_t>0))return;I=Math.min(...Yt.map(st=>st[0])),Bt=Math.max(...Yt.map(([st,mt])=>(st-I)*_t+mt));let $=I;for(let[st,mt]of[...Yt].sort((yt,ut)=>yt[0]-ut[0])){if(st>$+1)return;$=Math.max($,st+mt/_t)}for(let st of Yt){let mt=(st[0]-I)*_t;st[5]=st[5].map(yt=>(mt+yt*st[1])/Bt)}}for(let $ of Yt)for(let st of $[5])gt.includes(st)||gt.push(st);if(gt.sort(qx),Yt.every($=>$[5].length===gt.length)){let $=[],st=N(),mt=!0;for(let yt=0;yt<gt.length;yt++){let ut={},zt;for(let Ot of Lt){let $t=Q[Ot],L=$t?$t[6][yt]:i[Ot];$t&&L!==$t[6][yt+1]&&(zt&&zt!==$t[7][yt]&&(mt=!1),zt=$t[7][yt]),st[Ot]?st[Ot].push(L):ut[Ot]=L}st.transform?.push(dp(ut)),yt<gt.length-1&&$.push(zt||"linear")}if(mt)return[I,Bt,At,Nt,_t,gt,st,$]}let wt=At===1&&!G,A=$=>I+$*Bt/_t,M=($,st)=>{let mt=$.length-1,yt=$.indexOf(st);return yt>=0||st>$[mt]?yt>=0?yt:mt:$.findIndex(ut=>ut>st)-1},V=($,st)=>st>=0&&st<$.length-1&&$[st]!==$[st+1],j=gt.slice(1).map(($,st)=>{let mt="linear",yt,ut=!0;for(let zt in Q){let{5:Ot,6:$t,7:L}=Q[zt],ft=M(Ot,gt[st]);if(!V($t,ft))continue;let J=L[ft];((Ot[ft]!==gt[st]||Ot[ft+1]!==$)&&(G||J!=="linear")||yt&&yt!==J)&&(ut=!1),mt=yt=J}if(ut)return mt}),it=0;if(j.forEach(($,st)=>$===void 0&&(it+=gt[st+1]-gt[st])),it&&!wt)return;let nt=Math.max(2*Wx*_t/Bt,2*it/mp),Rt=[],ht=[],bt=N(),Zt=($,st,mt)=>{let yt={};for(let ut of Lt){let zt=i[ut];if(Q[ut]){let{5:Ot,6:$t}=Q[ut],L=M(Ot,gt[st]);if(zt=$t[Math.max(L,0)],V($t,L)&&(mt||Ot[L]!==$)){let ft=zt;if(zt=X[ut].sampleAt(A($)),typeof zt!=typeof ft)return!0}}bt[ut]?bt[ut].push(zt):yt[ut]=zt}bt.transform?.push(dp(yt)),Rt.push($)};for(let $=0;$<gt.length;$++){if(Zt(gt[$],$))return;if($<j.length){let st=j[$];if(st===void 0){for(let mt=gt[$]+nt;mt<gt[$+1]-nt/2;mt+=nt)if(ht.push("linear"),Zt(mt,$,!0))return}ht.push(st||"linear")}}return v=pt,[I,Bt,At,Nt,_t,Rt,bt,ht]},F=(X,G)=>{let Q=[G,s+"",r+""];for(let gt of s.concat(r)){let Lt=X[gt];if(Lt&&!$n(Lt)){let{delay:Ht,velocity:I,times:Bt,keyframes:At}=Lt.options;Q.push(Lt.plan,Lt.startTime,Lt.speed,Ht,I,Bt+"",At.length,...At)}else Q.push(i[gt])}let et;if(po&&bA(po[0],Q))[,et,v]=po;else{if(et=K(X),!et)return et;po||pe.postRender(()=>po=void 0),po=[Q,et,v]}let pt=[...et];return pt[6]={...et[6]},pt},Y=(X,G)=>{let Q=1/0,et=[],pt=[];for(let Bt of e){if(Bt.speed<0)return;$n(Bt)||(pt.push(Bt),Q=Math.min(Q,fp(Bt)))}if(!(Q<1/0))return;let gt=Q-G,Lt=Math.max(Wx,gt/mp);for(let Bt=G;Bt<Q;Bt+=Lt)et.push(Bt);et.push(Q);for(let Bt of pt){let{startTime:At,speed:Nt,resolvedDuration:_t,options:Yt}=Bt,{delay:wt,repeat:A,repeatType:M}=Yt;if(!A||M!=="loop")continue;let V=At+wt/Nt,j=_t/Nt;for(let it=V+j*Math.ceil((G-V)/j);it<Q;it+=j)it>G&&et.push(it,it+.01)}et.sort(qx);let Ht=(Bt,At)=>{let Nt=X[Bt];return Nt&&!$n(Nt)?Nt.sampleAt(At):i[Bt]},I=N();for(let Bt of et){let At={};for(let Nt of s)At[Nt]=Ht(Nt,Bt);I.transform?.push(dp(At));for(let Nt of r)I[Nt].push(Ht(Nt,Bt))}return[G,gt,1,"normal",1,et.map(Bt=>(Bt-G)/gt),I]},z=X=>{C=!1,a.clear();for(let A of e)a.set(A,[A.at(X),A.speed,$n(A)]);let G=U(X);v=!1;let Q=F(G,X);if(Q===void 0&&(Q=Y(G,X)),P(!1),Q===null)return _(),!0;if(!Q)return;let[et,pt,gt,Lt,Ht,I,Bt,At]=Q,Nt=0;if(gt===1&&Ht>0){let A=Object.values(Bt),M=it=>A.map(nt=>nt[it])+"",V=0,j=I.length-1;for(;V<j&&M(V+1)===M(V);)V++;for(;j>V&&M(j-1)===M(j);)j--;if(V<j){let it=I[V],nt=I[j]-it;et+=it*pt/Ht,Nt=(1-I[j])*pt,pt*=nt,I=I.slice(V,j+1).map(ht=>(ht-it)/nt);for(let ht in Bt)Bt[ht]=Bt[ht].slice(V,j+1);At&&(At=At.slice(V,j));let Rt=Math.floor((et-pp)/pp)*pp-X;if(Rt>0)return e.forEach(ht=>ht.sync()),h(u=Rt),!0}}let _t=null,Yt=!1;for(let A in Bt){let M=Bt[A];M.some(V=>V!==M[0])?(_t||(_t={}))[A]=M:Yt=!0}Yt&&_(),_t&&I.length>2&&(_t.offset=I,At?.some(A=>A!=="linear")&&(_t.easing=At)),g=et-X,x=pt*gt+Nt;let wt=k(_t,{duration:pt,iterations:gt,direction:Lt,endDelay:Nt,easing:I.length>2?"linear":At?.[0]||"linear",fill:"both"});return Ht!==1&&(wt.playbackRate=Ht),wt.startTime=jt.now()+g,gt<1/0&&(wt.onfinish=c),!0},H=X=>{a.clear();let G=K(U(jt.now()),!0);if(P(!1),!G)return G===null?_():Z(!0);let Q=G[6];Q.offset=G[5],Q.easing=G[7];let et=k(Q,{duration:1e3,fill:"both"});et.timeline=X.timeline,X.onAttach?X.onAttach(et):et.play(),d=et,tt.isScrolling=!0,oo(tt)},rt=()=>e.size?!1:(T=!0,oo(tt),$x(t)===tt&&ro.delete(t),tt.isJS||P(),!0),at=()=>{let X=jt.now();if(tt.isJS||(tt.isFinishing=!0,e.forEach(gt=>{if(gt.state!=="running"||gt.scrollTimeline)return;let{speed:Lt}=gt;(Lt>0?fp(gt)<=X+1:Lt<0&&gt.at(X)<=1)&&(gt.complete(),i[gt.name]=er(n,gt.name),a.has(gt)||(p=!0))}),tt.isFinishing=!1),m=!1,T||(e.forEach(gt=>up(gt)&&e.delete(gt)),rt()))return;let G=!1;for(let gt of e){let{scrollTimeline:Lt}=gt;if(!gt.canAccelerate||G!==!1&&Lt!==G)return Z(!0);G=Lt}if(!G&&Ia(tt))return Z(!0);tt.isJS&&(tt.isJS=!1,p=!0);let Q=p,et=w,pt=y&&f;if(p=w=y=!1,G)return H(G);if(C||(C=!!pt),!pt&&(Q||C||!gp.retime?.(e,a,f,u,g,x,h,X,et))){if(et){if(X-R<gA)return Z();R=X}if(!z(X))return Z(!0)}else if(u!==void 0&&!et)return;Tt(X),e.forEach(gt=>$n(gt)&&gt.sync())},Tt=X=>{if(b?.(),!f||!v)return;let G=1/0,Q=0;for(let et of e){if($n(et)||et.speed<=0)continue;let pt=fp(et);pt>X+1&&(G=Math.min(G,pt)),Q=Math.max(Q,pt)}G<Q-1&&(b=mA(G,X,()=>{let et=m;Dt(!1),y=!et}))},Dt=(X,G)=>{T||(y=!1,p||(p=X),w||(w=!!G),m||(m=!0,He.isProcessing?pe.render(at,!1,!0):SA(at)))},Z=X=>{if(!(tt.isJS||T))return e.forEach(G=>{G.isAccelerated()&&G.sync(),X||(G.canAccelerate=!1)}),tt.isJS=!0,a.clear(),P(),e.forEach(G=>up(G)||G.parent.js?.start()),e.forEach(G=>G.scrollTimeline&&G.observe()),!0},tt={tracks:e,isJS:!1,isFinishing:!1,schedule:Dt,demote:Z,scrollTime(X){let G=!tt.isJS&&d?.effect?.getComputedTiming().progress;return typeof G=="number"?G*X.iterationDuration*1e3:void 0},release(X){up(X)&&e.delete(X),rt()||Dt(!0)},check(){if(!tt.isJS){for(let X in i)if(er(n,X)!==i[X]&&!S(X))return Dt(!0,!0)}}};return ro.set(t,tt),tt}var Kx=(n,t,e,i,s,r,o,a,l)=>{let c,h=0,u;for(let d of n){u=d;let g=t.get(d);if(!g)return!1;let[x,p,m]=g,b=d.at(a),v=$n(d);if(m){if(v&&(b===x||!e))continue;return!1}let y=(b-x)/p,C=v?0:d.speed/p;if(c===void 0)c=y,h=C;else if(Math.abs(y-c)>1||C!==h)return!1}if(i!==void 0){if(c===void 0||l&&h)return!1;if(o(),h<0)o(u.at(a)/-u.speed+16);else if(h){let d=(i-c)/h;if(d<1)return!1;o(d)}return!0}if(c===void 0||!e)return!0;let f=c-s;return f<0&&(l||s<=0)||f>=r?!1:(h?e.updatePlaybackRate&&e.playState==="running"&&Math.abs(Number(e.currentTime)-f)<20?e.playbackRate!==h&&e.updatePlaybackRate(h):(e.playbackRate!==h&&(e.playbackRate=h),e.startTime=a-f/h):(e.startTime=null,e.currentTime=f),!0)};function ty(n){for(let t of n.tracks)t.isDone&&(t.isDone=!1,n.numDone--,t.updateFinished())}function Jx(n,t,e){ty(n),n.state==="finished"&&n.updateFinished(),n.currentTime=t;let{driver:i,playbackSpeed:s}=n;i?(n.startTime===null||n.holdTime!==null||!s?n.holdTime=t:n.startTime=i.now()-t/s,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=t,n.tick(t)),cs(n,(r,o)=>{ri(r,o),r.currentTime=t,n.holdTime===null&&r.play()}),e&&co(n,!0)}var TA={get duration(){return this.numPending&&uo(),xn(this.calculatedDuration)},get iterationDuration(){this.numPending&&uo();let n=0;for(let{calculatedDuration:t,options:e}of this.tracks)n=Math.max(n,t+(e.delay||0));return xn(n)},play(){this.isStopped||(this.state==="finished"&&ty(this),this.isCancelled=!1,Xd(this),cs(this,(n,t)=>{ri(n,t),n.play()}),co(this,!1,!0))},pause(){qd(this),cs(this,n=>La(this,n)),co(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),cs(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),lo(this),Xc(this,"onCancel"),Yd(this),this.isCancelling=!1,cs(this,n=>{ri(n),n.cancel()},!0),$d(this)},get time(){return this.isOffloaded&&this.tick(jt.now()),xn(this.currentTime)},set time(n){Jx(this,Te(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let t=this.playbackSpeed!==n&&this.driver;t&&this.updateTime(jt.now()),this.playbackSpeed=n,t&&Jx(this,this.currentTime),cs(this,e=>e.playbackRate=n),co(this)},attachTimeline(n){return Wc.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},AA={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||uo(),xn(this.calculatedDuration)},get iterationDuration(){return this.duration+xn(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},jx=(n,t)=>{let e=Object.getOwnPropertyDescriptors(t);for(let i in e)e[i].enumerable=!1;Object.defineProperties(n,e)},Qx,nr=()=>{Qx||(Qx=!0,jx(ao.prototype,TA),jx(Da.prototype,AA),gp.retime=Kx)};function xp(n,t){if(n)return typeof n=="function"?fo()?Xs(n,t):"ease-out":Hs(n)?Bi(n):Array.isArray(n)?n.map(e=>xp(e,t)||Na.easeOut):Na[n]}function ir(n){return typeof n=="function"&&"applyToOptions"in n}var ey=30,ny=n=>!isNaN(parseFloat(n)),iy={current:void 0},eh=class{constructor(t,e={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(t),this.owner=e.owner}setCurrent(t){this.current=t,this.updatedAt=jt.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=ny(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,e){var i;return t==="change"?(this.addChangeSubscriber(e),()=>this.removeChangeSubscriber(e)):((i=this.events||(this.events={}))[t]||(i[t]=new Kr)).add(e)}addChangeSubscriber(t){var e;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=t;else{let s=(e=this.events||(this.events={})).change||(e.change=new Kr);this.changeSubscriber&&(s.add(this.changeSubscriber),this.changeSubscriber=void 0),s.add(t)}}removeChangeSubscriber(t){this.changeSubscriber===t?this.changeSubscriber=void 0:this.events?.change?.remove(t),this.stopIfUnobserved()}stopIfUnobserved(){pe.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let t in this.events)this.events[t].clear()}attach(t,e){this.passiveEffect=t,this.stopPassiveEffect=e}set(t){this.passiveEffect?this.passiveEffect(t,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=e=>this.updateAndNotify(e))):this.updateAndNotify(t)}setWithVelocity(t,e,i){this.set(e),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-i}jump(t,e=!0){e&&(this.updatedAt=jt.now(),this.stop()),this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:t,changeSubscriber:e}=this;e?e(t):this.events?.change?.notify(t)}addDependent(t){(this.dependents||(this.dependents=new Set)).add(t)}removeDependent(t){this.dependents?.delete(t)}updateAndNotify(t){let e=jt.now(),i=this.prev=this.current;if(this.updatedAt!==e&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=t,this.updatedAt=e,this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=ny(t)),t!==i&&(this.dirty(),this.dependents))for(let s of this.dependents)s.dirty()}get(){iy.current?.push(this);let t=this.animation?.liveValue?.();return t===void 0?this.current:t}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let t=jt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>ey)return 0;let e=Math.min(this.updatedAt-this.prevUpdatedAt,ey),{current:i,prevFrameValue:s}=this;return _a(typeof i=="number"&&typeof s=="number"?i-s:parseFloat(i)-parseFloat(s),e)}start(t){return new Promise(e=>this.run(t,e))}run(t,e){this.stop(),this.hasAnimated=!0;let i=!1,s;s=t(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===s&&(this.animation=void 0),e?.()}),i||(this.animation=s),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Zn(n,t){return new eh(n,t)}var yp=(n,t)=>t==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(yn.test(n)||n==="0")&&!n.startsWith("url("));function RA(n){let t=n[0];if(n.length===1)return!0;for(let e=0;e<n.length;e++)if(n[e]!==t)return!0}function sy(n,t,e,i){let s=n[0];if(s===null)return!1;if(t==="display"||t==="visibility")return!0;let r=n[n.length-1],o=yp(s,t),a=yp(r,t);return!o||!a?!1:RA(n)||(e==="spring"||ir(e))&&i}var CA={type:"spring",stiffness:500,damping:25,restSpeed:10},PA=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),IA={type:"keyframes",duration:.8},DA={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},ry=(n,{keyframes:t})=>t.length>2?IA:je.has(n)?n.startsWith("scale")?PA(t[1]):CA:DA;function oy(n,t){if(n?.inherit&&t){let{inherit:e,...i}=n;return{...t,...i}}return n}function ay(n,t){let e=n?.[t]??n?.default??n;return e!==n?oy(e,n):e}var LA=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function ly(n){for(let t in n)if(!LA.has(t))return!0;return!1}function _p(n){n.duration=0,n.type="keyframes"}function cy(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function NA(n,t){if(n===t)return!0;let e=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!UA(n[i],t[i]))return!1;e++}for(let i in t)e--;return e===0}var UA=(n,t)=>n===t||Array.isArray(n)&&Array.isArray(t)&&n.length===t.length&&n.every((e,i)=>e===t[i]);function FA(n,t,e,i){let s={ease:"easeOut",...t,name:n,element:i,hasOnUpdate:!!t.onUpdate};s.onUpdate=s.onComplete=s.velocity=void 0,ly(t)||Object.assign(s,ry(n,{keyframes:e})),s.duration&&(s.duration=Te(s.duration)),s.repeatDelay&&(s.repeatDelay=Te(s.repeatDelay));let r=s.type===!1||s.duration===0&&!s.repeatDelay,o=!!(ke.instantAnimations||ke.skipAnimations||i?.shouldSkipAnimations||t.skipAnimations);return(r||o)&&_p(s),s.allowFlatten=!t.type&&!t.ease,cy(s),{transition:t,base:s,isInstant:r,isSkipped:o,isLong:e.length>2,target:e[1]}}function OA(n){if(!("ease"in n)){let{ease:t}=n.base;n.ease=Ui(t)?t:Gn(t)}return n.ease}function BA(n,t,e,i,s){let r=n.plans||(n.plans={}),o=r[t];return(!o||!NA(o.transition,e)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==s?.shouldSkipAnimations)&&(o=r[t]=FA(t,e,i,s)),o}function hy(n,t){let{type:e,repeat:i=0,repeatType:s,pseudoElement:r}=n,{duration:o=300}=n;if(ir(e))fo()&&({duration:o,ease:t}=e.applyToOptions({...n}));else if(e!==Pn)return!1;let a=xp(t==="anticipate"||t==="backInOut"||t==="circInOut"?Gn(t):t,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal",pseudoElement:r},l?a:void 0]}function zA(n,t){let e=[...n];if(e[0]===null){let i=t.get();e[0]=i??e[e.length-1],i===void 0&&t.set(e[0])}return Kc(e),e}function VA(n,t){let{keyframes:e}=n,i=Math.abs(parseFloat(e[1])-parseFloat(e[0]))||100,s=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",r=s+i;if(!t[r]){let o=qs(n,i,Cn);t[r]={ease:o.ease,duration:Te(o.duration),type:Pn,curve:s}}Object.assign(n,t[r])}function kA(n,t,e,i,s){let{options:r}=n,o=(l,c)=>{let{name:h,type:u,velocity:f,delay:d}=r,g=sy(l,h,u,f);if(g||((ke.instantAnimations||!d)&&n.update(jr(l,r,c)),l[0]=l[l.length-1],_p(r),r.repeat=0),r.finalKeyframe=c,r.keyframes=l,s&&g&&VA(r,s),g&&!n.composition&&Gx(r)){Lc(r,Pn);let{plan:x}=n,p=r.type===Pn?x.waapi??(x.waapi=hy(r,x.base.ease)):hy(r,x.base.ease);if(n.isStopped||t.isStopped)return;if(p)try{return t.pool(n,e.owner.current,p)}catch{}}n.init()},a=i&&(i.KeyframeResolver||ho);if(a){let l=new a(r.keyframes,o,r.name,e,i);n.resolver=l,l.scheduleResolve()}else o(zA(r.keyframes,e))}var nh=(n,t,e,i,s={},r,o,a,l)=>c=>{let h=n||{},u=ay(s,t)||{},f=Array.isArray(i)?i:[null,i],d=BA(h,t,u,f,o),{base:g}=d,x=d.isSkipped?0:-((s.elapsed||0)-Te(u.delay||s.delay||0));if(g.from!==void 0&&(f[0]=g.from),(d.isSkipped||d.isInstant&&!x)&&!l&&e.get()!==void 0){let S=jr(f,u);if(S!==void 0){pe.update(()=>{e.set(S),u.onUpdate?.(S),c(),u.onComplete?.()});return}}let p="velocity"in u?u.velocity:e.getVelocity(),m=r?.(t,e,a),b=h.animation||(h.animation=new ao(g.driver)),v=b.options;g.autoplay===!1&&(v.autoplay=!1),v.startTime??(v.startTime=g.startTime);let y=l||g.isSync?void 0:o,C={...g,element:y,ease:m?g.ease:OA(d),keyframes:f,times:u.times,delay:x,velocity:p,motionValue:e},{type:T}=C,w=m&&(T==="spring"||T===Cn)&&!p&&(h.springs||(h.springs={})),R=b.add(C,e,d,c);return R.composition=m,kA(R,b,e,y,w),n||b.start(),R};var HA=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function GA(n){let t=HA.exec(n);if(!t)return[,];let[,e,i,s]=t;return[`--${e??i}`,s]}function vp(n,t,e=1){let[i,s]=GA(n);if(!i)return;let r=window.getComputedStyle(t).getPropertyValue(i);if(r){let o=r.trim();return ga(o)?parseFloat(o):o}return to(s)?vp(s,t,e+1):s}var ih=new Set(["width","height","top","left","right","bottom",..._n]);var Kn=n=>!!(n&&n.getVelocity);var uy={test:n=>n==="auto",parse:n=>n};var fy=n=>t=>t.test(n);var WA=[Tc,Et,as,Wn,k0,V0,uy],Mp=n=>WA.find(fy(n));function dy(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||xa(n):!0}var XA=new Set(["auto","none","0"]);function py(n,t,e){let i=0,s;for(;i<n.length&&!s;){let r=n[i];typeof r=="string"&&!XA.has(r)&&Rd(r)&&(s=n[i]),i++}if(s&&e)for(let r of t)n[r]!==s&&(n[r]=Zc(e,s))}var sh=class extends ho{constructor(t,e,i,s,r){super(t,e,i,s,r,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:t,element:e,motionValue:i}=this,s=t[0]??i?.get();if(!e?.current||s===void 0)return!1;for(let r=0;r<t.length;r++)if(wc(r?t[r]:s))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:t,element:e,name:i}=this;if(!e?.current)return;super.readKeyframes();for(let h=0;h<t.length;h++){let u=t[h];if(typeof u=="string"&&(u=u.trim(),to(u))){let f=vp(u,e.current);f!==void 0&&(t[h]=f),h===t.length-1&&(this.finalKeyframe=u)}}if(this.resolveNoneKeyframes(),!ih.has(i)||t.length!==2)return;let[s,r]=t;if(typeof s=="number"&&typeof r=="number")return;let o=Mp(s),a=Mp(r),l=wc(s),c=wc(r);if(l!==c&&Jc[i]){this.needsMeasurement=!0;return}if(o!==a)if(ep(o)&&ep(a))for(let h=0;h<t.length;h++){let u=t[h];typeof u=="string"&&(t[h]=parseFloat(u))}else Jc[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:t,name:e}=this,i=[];for(let s=0;s<t.length;s++)(t[s]===null||dy(t[s]))&&i.push(s);i.length&&py(t,i,e)}measure(){let{element:t,name:e}=this;return Jc[e](window.getComputedStyle(t.current),()=>t.measureViewportBox())}measureInitialState(){let{element:t,unresolvedKeyframes:e,name:i}=this;if(!t?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),e[0]=this.measuredOrigin;let s=e[e.length-1];s!==void 0&&this.motionValue?.jump(s,!1)}measureEndState(){let{element:t,unresolvedKeyframes:e}=this;if(!t?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=e.length-1,s=e[i];e[i]=this.measure(),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.resolveNoneKeyframes()}};function bp(n,t){let e=n[n.length-1];for(let i=1;i<=t;i++){let s=Vs(0,t,i);n.push(qn(e,1,s))}}var Sp=[];function Ep(n){rh(n),Sp.unshift(n)}function rh(n){Li(Sp,n)}function wp(n){return Sp.find(t=>t.test(n))}function oh(n,t,e={},i,s){nr();let r=[],{velocity:o,path:a}=e,l=s||{},c=e.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(t={...t},a.animateValues(n,t,e,0,r));let h=!1,u=i?.current instanceof HTMLElement;if(u)for(let d in t)h||(h=je.has(d));for(let d in t){if(d==="transition"||d==="transitionEnd")continue;let g=t[d];if(g===void 0)continue;let x=n(d),p=x.get();if(p!==void 0&&!x.isAnimating()&&!Array.isArray(g)&&g===p&&!o){pe.update(()=>x.set(g));continue}x.run(nh(l,d,x,g,c&&ih.has(d)?{type:!1}:e,Zx,i,h)),x.animation&&r.push(x.animation),u&&!(je.has(d)||us.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&kd(i.current,x)}s||l.animation?.start();let{transitionEnd:f}=t;if(f){let d=()=>pe.update(()=>{for(let g in f)n(g).set(f[g])});r.length?Promise.all(r).then(d):d()}return r}function my(n,t,e,i,s){return oh(r=>{let o=n.getValue(r);if(!o){let a=t[r],l=qA(a)??n.readValue(r,a);o=n.getValue(r,l)}return o},t,e,i,s)}var Tp=(n,t,e,i,s,r)=>my(n.node(t),e,i,s,r);function qA(n){let t=Array.isArray(n)?n[0]:void 0;return t===null?void 0:t}var mo=new WeakMap;function ah(n){return zs(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function Fa(n){return zs(n)&&"ownerSVGElement"in n}var Qe={};function Ap(n){return Qe.current?.add(n),n}var Oa=n=>Qe.current?Qe.current.bind(n):n;function Ba(n,t,e){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=t?t.current:Qe.current?.root||document,s=e?.[n]??i.querySelectorAll(n);return s?Array.from(s):[]}return Array.from(n).filter(i=>i!=null)}var gy=()=>({min:0,max:0}),xy=()=>({x:gy(),y:gy()});var YA={},yy=new Map;function $A(n){let t=yy.get(n);if(!t){let e={nodes:[],flush:()=>{let{nodes:i}=e;e.nodes=[];for(let s=0;s<i.length;s++)i[s].flush();e.nodes.length&&n(e.flush)}};yy.set(n,t=e)}return t}var lh=class{constructor(t=pe.render,e){this.step=t,this.isSync=e,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=$A(t)}set(t,e,i){this.unbind(t);let{latestValues:s,isSync:r,onChange:o}=this,a={render:i,value:e,onChange:void 0};if(this.bindings[t]=a,e){this.values.set(t,e);let l=e.get();l!==void 0&&(s[t]=l,i&&!this.isSilent&&this.schedule(i)),e.addChangeSubscriber(a.onChange=c=>{r&&He.isProcessing?i?.(c):(s[t]=c,o?.call(this,t),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[t]===a&&(this.unbind(t),this.values.delete(t))}}unbind(t){let e=this.bindings[t];if(!e)return;let{render:i}=e;if(this.stop(e),i)if(i.shared)this.schedule(i);else{let{pending:s}=this;for(let r=0;r<this.numPending;r++)s[r]===i&&(s[r]=s[--this.numPending])}this.bindings[t]=void 0}stop({value:t,onChange:e,stop:i}){e&&t.removeChangeSubscriber(e),i?.()}bindValue(t,e){this.bind?this.bind(this.current,this,t,e):this.set(t,e)}addValue(t,e){if(e===this.values.get(t))return;if(this.current)return this.bindValue(t,e);this.unbind(t),this.values.set(t,e);let i=e.get();i!==void 0&&(this.latestValues[t]=i)}removeValue(t){this.unbind(t),this.values.delete(t),delete this.latestValues[t]}getValue(t,e){let i=this.values.get(t);return!i&&e!==void 0&&(i=Zn(e??this.getDefaultValue?.(t),{owner:this}),this.addValue(t,i)),i}readValue(t,e){return this.latestValues[t]??(this.current&&this.read?.(this.current,t,e))}queue(t){let{pending:e,numPending:i}=this;for(let s=0;s<i;s++)if(e[s]===t)return;e[this.numPending++]=t}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:t}=this;t.nodes.length||this.step(t.flush,!1,!0),t.nodes.push(this)}schedule(t){this.requestFlush(),this.queue(t)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:t,numPending:e}=this;this.numPending=0;for(let i=0;i<e;i++)t[i]()}queueAll(t){let{bindings:e,latestValues:i}=this;for(let s in e){let r=e[s]?.render;r&&i[s]!==void 0&&(!t||t(s))&&this.queue(r)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return xy()}getProps(){return YA}};function go(n,{step:t,sync:e,nodes:i,...s}={}){let r=new WeakMap,o=c=>{let h=i?.get(c);return h?.bind===n?h:r.get(c)},a=c=>{let h=o(c);return h||(h=new lh(t,e),h.current=c,h.bind=n,h.read=s.read,(i&&!i.has(c)?i:r).set(c,h)),h};return Object.assign((c,h)=>{let u=a(c),f=[];for(let d in h)f.push(n(c,u,d,h[d]));return()=>{for(let d of f)d()}},s,{get:(c,h)=>o(c)?.getValue(h),flush:c=>o(c)?.flush(),state:o,node:a})}var hh=(n,t,e)=>{let i=n.shared||(n.shared={});return i[t]||(i[t]=Object.assign(e(),{shared:!0}))},ZA=/^(c[xy]|r[xy]?)$/,ch=(n,t)=>hs(n.latestValues[t],oi[t]||(ZA.test(t)?Et:void 0)),KA={},JA=(n,t,e)=>{let i=hh(t,"transform",()=>{let o=[],a=f=>t.values?.get(f)?.isAnimating(),l=t.scheduleRender?void 0:o,{style:c}=n,h=n.ownerSVGElement!==void 0&&n.tagName!=="svg",u=()=>{ro.get(n)?.check();let{latestValues:f}=t;if(f.transform)return;let{transformTemplate:d}=t.getProps(),g=th(f,d?{}:KA,d,l),x=g==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=x?"translateX(0px)":g,x&&t.schedule?.(u),h&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=f.transformBox||t.getProps().style?.transformBox||"fill-box"))};return Object.assign(u,{keys:o})}),{keys:s}=i,r=e?_n.indexOf(e):-1;if(r>=0&&!s.includes(e)){let o=s.length;for(;o&&_n.indexOf(s[o-1])>r;)o--;s.splice(o,0,e)}return i},Rp=(n,t,e)=>je.has(e)?JA(n,t,e):e.startsWith("origin")?hh(t,"origin",()=>()=>{n.style.transformOrigin=`${ch(t,"originX")??"50%"} ${ch(t,"originY")??"50%"} ${ch(t,"originZ")??0}`}):jA(n,t,e),jA=(n,t,e)=>{let i=us.has(e);return()=>{if(!i){let s=t.values?.get(e);s?.isAnimating()&&Uc.mark?.(n,s)}Ws(n,e,ch(t,e))}},QA=(n,t,e,i)=>t.set(e,i,Rp(n,t,e)),_y=n=>ah(n)||Fa(n),uh=(n,t)=>{if(je.has(t))return Rx(n,t);let e=getComputedStyle(n),i=Gs(t)?e.getPropertyValue(t):e[t];return typeof i=="string"&&i.trim()||0},Cp=go(QA,{nodes:mo});function za(n){return n.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}var vy=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function tR(n,t){if(!(t in n))return!1;let e=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),t)||Object.getOwnPropertyDescriptor(n,t);return e&&typeof e.set=="function"}var Pp=(n,{latestValues:t},e,i=e)=>{let s=tR(n,i);!s&&(i.startsWith("data")||i.startsWith("aria"))&&(i=za(i));let r=oi[e]||oi[i];return s?()=>{n[i]=hs(t[e],oi[e])}:()=>{let o=hs(t[e],r);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var eR=n=>je.has(n)||n.startsWith("origin")||Gs(n),nR=(n,t,e)=>{let{latestValues:i}=t;return e.startsWith("path")&&!je.has(e)?e==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:hh(t,"dash",()=>()=>{let{pathLength:s=1,pathSpacing:r}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${s} ${r??1-Number(s)}`)}):e.startsWith("attr")?Pp(n,t,e,by(e)):e==="d"?()=>{let s=i.d?.replace(/path\(|["')]/g,"");s===void 0?n.removeAttribute(e):n.setAttribute(e,s)}:(eR(e)||e in n.style&&!(e==="offset"&&n.tagName==="stop")?Rp:Pp)(n,t,e)},iR=(n,t,e,i)=>t.set(e,i,nR(n,t,e)),My=(n,t)=>je.has(t)?oi[t]?.default||0:Gs(t)||vy.includes(t)?uh(n,t)||n.getAttribute(za(t))||0:(t=by(t),n.getAttribute(za(t))??n.getAttribute(t)??void 0),Ip=go(iR,{nodes:mo});function by(n){return n.replace(/^attr([A-Z])/,(t,e)=>e.toLowerCase())}function Sy({top:n,left:t,right:e,bottom:i}){return{x:{min:t,max:e},y:{min:n,max:i}}}function Ey(n,t){if(!t)return n;let e=t({x:n.left,y:n.top}),i=t({x:n.right,y:n.bottom});return{top:e.y,left:e.x,bottom:i.y,right:i.x}}function wy(n,t){return Sy(Ey(n.getBoundingClientRect(),t))}var sR=()=>(Object.assign(Cp,{test:_y,read:uh}),Object.assign(Ip,{test:Fa,read:My}),[Cp,Ip]),rR=sR();function oR(){return wy(this.current)}function Ty(n){let t=rR[Fa(n)?1:0],e=mo.get(n)||t.node(n);return e.KeyframeResolver||(e.KeyframeResolver=sh,e.measureViewportBox=oR,e.read||(e.read=t.read)),e}function Dp(n,t,e,i=Ty(n),s){return Qe.current?.track(n),oh(r=>i.getValue(r,null),t,e,i,s)}var Lp=go((n,t,e,i)=>t.set(e,i,(s=i.get())=>{n[e]=s}),{test:n=>zs(n),read:(n,t)=>{let e=n[t];return typeof e=="string"||typeof e=="number"?e:void 0},sync:!0});var Va=n=>typeof n=="number"?n:parseFloat(n);var ka=new Set,Ay=({timestamp:n})=>{ka.forEach(t=>t.tick(n))},fh=class extends Ks{constructor(t){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.factory=t.type,this.generator=this.factory(t);let{driver:e}=t;e&&(this.driver=e(i=>this.tick(i))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(ka.size||pe.update(Ay,!0),ka.add(this))}setTarget(t,e){this.nextTarget=t,this.nextVelocity=e,this.hasNextTarget=!0}retarget(t,e){let{options:i,generator:s}=this;i.keyframes=t,i.velocity=e,this.startTime=this.now(),this.currentTime=0,s.retarget?s.retarget(t,e):this.generator=this.factory(i)}tick(t){let{options:e,hasNextTarget:i}=this,{delay:s=0,onUpdate:r,onPlay:o}=e;this.started||(this.startTime=Nc(this.startTime,t));let a=Math.round(t-this.startTime)-s,l=this.currentTime=Math.max(0,a),c=this.generator.next(l),h=a<0?e.keyframes[0]:c.value;if(i){this.hasNextTarget=!1;let{keyframes:u}=e;u[0]=h,u[1]=this.nextTarget,this.retarget(u,this.nextVelocity??this.getGeneratorVelocity())}(i||!this.started)&&(this.started=!0,o?.()),this.state==="running"&&(r?.(h),c.done&&a>=0&&!i&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",e.onComplete?.()))}getGeneratorVelocity(){return S0(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():jt.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(ka.delete(this),ka.size||ii(Ay))}};var dh=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;var Ry={x:!1,y:!1};function xo(){return Ry.x||Ry.y}function ph(n,t){let e=Ba(n),i=new AbortController,s={passive:!0,...t,signal:i.signal},r=Ap(()=>i.abort());return[e,s,r]}function aR(n){return!(n.pointerType==="touch"||xo())}function Ha(n,t,e={}){t=Oa(t);let[i,s,r]=ph(n,e);return i.forEach(o=>{let a=!1,l=!1,c,h=()=>{o.removeEventListener("pointerleave",g)},u=p=>{c&&(c(p),c=void 0),h()},f=p=>{a=!1,window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f),l&&(l=!1,u(p))},d=()=>{a=!0,window.addEventListener("pointerup",f,s),window.addEventListener("pointercancel",f,s)},g=p=>{if(p.pointerType!=="touch"){if(a){l=!0;return}u(p)}},x=p=>{if(!aR(p))return;l=!1;let m=t(o,p);typeof m=="function"&&(c=m,o.addEventListener("pointerleave",g,s))};o.addEventListener("pointerenter",x,s),o.addEventListener("pointerdown",d,s)}),r}var Np=(n,t)=>t?n===t?!0:Np(n,t.parentElement):!1;var lR=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Cy(n){return lR.has(n.tagName)||n.isContentEditable===!0}var Ga=new WeakSet;function Py(n){return t=>{t.key==="Enter"&&n(t)}}function Up(n,t){n.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}var Iy=(n,t)=>{let e=!1,i=Py(()=>{e||Ga.has(n)||(e=!0,Up(n,"down"))}),s=Py(()=>{e&&(e=!1,Up(n,"up"))});n.addEventListener("keydown",i,t),n.addEventListener("keyup",s,t),n.addEventListener("blur",()=>{n.removeEventListener("keydown",i),n.removeEventListener("keyup",s),e&&Up(n,"cancel")},{...t,once:!0})};function cR(n){return dh(n)&&!xo()}var Dy=new WeakSet,hR=100,uR=8,Ly=(n,t,e)=>Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY)>e,Ny=n=>n.preventDefault();function Fp(n,t,e={}){t=Oa(t);let[i,s,r]=ph(n,e),o=new WeakMap,a=l=>{let c=l.currentTarget;if(!cR(l)||Dy.has(l))return;e.stopPropagation&&Dy.add(l);let{count:h=1,countTimeout:u=.3,hold:f=0,repeat:d}=e,g=jt.now(),x=Te(f),p=Te(u),m=o.get(c);m?.expire(Ly(m.event,l,hR))?m=void 0:m&&(ii(m.expire),o.delete(c));let b=m?m.count+1:1,v=b>=h,y=v&&(f||d),C=!f,T=0,w;if(Ga.add(c),m)w=m.handlers;else{let z=t(c,l);w=typeof z=="function"?{onComplete:z}:z||{}}v&&C&&w.onActive?.();let R=Te(d),S=x||R,_=g+S,P=!0,U=()=>{if(s.signal.aborted)return ii(U);let z=Math.min(1-(_-jt.now())/S,1);P&&z<1&&(z=0),P=!1,w.onHold?.(z),!(z<1)&&(C?w.onRepeat?.(++T):(C=!0,w.onActive?.()),d?(P=!0,_+=S=R):ii(U))},N={...s,capture:!0},k=(z,H)=>{if(dh(z))if(window.removeEventListener("pointerup",K,N),window.removeEventListener("pointercancel",F,N),window.removeEventListener("pointermove",Y,N),c.removeEventListener("contextmenu",Ny),ii(U),Ga.delete(c),xo()&&(H=!1),H&&!v){let rt=jt.now(),at=Tt=>{let Dt=s.signal.aborted;if(Dt||Tt===!0||jt.now()-rt>p)return ii(at),o.delete(c),Dt||w.onComplete?.(z,{success:!1}),!0};o.set(c,{count:b,event:l,handlers:w,expire:at}),pe.update(at,!0)}else w.onComplete?.(z,{success:H&&C})},K=z=>{k(z,c===window||c===document||e.useGlobalTarget||Np(c,z.target))},F=z=>{k(z,!1)},Y=z=>{dh(z)&&((d||!C)&&Ly(l,z,uR)||h>1&&xo())&&F(z)};window.addEventListener("pointerup",K,N),window.addEventListener("pointercancel",F,N),(y||h>1)&&window.addEventListener("pointermove",Y,N),y&&(pe.update(U,!0),c.addEventListener("contextmenu",Ny,{...s,passive:!1}))};return i.forEach(l=>{(e.useGlobalTarget?window:l).addEventListener("pointerdown",a,s),ah(l)&&(l.addEventListener("focus",()=>Iy(l,s),s),!Cy(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),r}function Op(n=.1,{startDelay:t=0,from:e=0,ease:i,grid:s}={}){let r={};return(o,a)=>{let l=r[a];if(!l){let[u,f]=s||[1/0,1],d=Math.min(u,a)-1,g=Math.max(f,Math.ceil(a/u))-1,x=typeof e=="number",p=e==="first"?0:e==="last"?1:.5,m=x?e%u:d*p,b=x?Math.floor(e/u):g*p;l=r[a]=[];for(let v=0;v<a;v++){let y=v%u,C=Math.floor(v/u),T=Math.min(y,d-y),w=Math.min(C,g-C);if(e==="random"){let R=Math.random()*(v+1)|0;l[v]=l[R],l[R]=v}else l[v]=e==="edges"?Math.min(d?T:w,g?w:T):Math.hypot(y-m,C-b)}l.push(s?Math.max(...l):a)}let c=n*l[o],h=n*l[a];return i&&h&&(c=Gn(i)(c/h)*h),t+c}}function Fy(n,t,e){let i=n.get(),s=null,r,o=typeof i=="string"?i.replace(/[\d.-]+(?:e[-+]?\d+)?/gi,""):void 0,a=h=>r(o?h+o:h),l=()=>n.events?.animationStart?.notify(),c=()=>{s&&(s.stop(),s=null),n.animation=void 0};if(n.attach((h,u)=>{r=u;let f=Va(h);if(s?.state==="running"){s.setTarget(f,e.velocity);return}let d=Va(n.get()),g=s?s.getGeneratorVelocity():n.getVelocity();if(c(),d===f)return;let x={keyframes:[d,f],velocity:g,restDelta:.001,restSpeed:.01,...e,onUpdate:a},p=s=new fh({...x,onPlay:l});n.animation=p,p.then(()=>{s===p&&(s=null,n.animation=void 0,n.events?.animationComplete?.notify())})},c),Kn(t)){let h=e.skipInitialAnimation===!0,u=x=>{h?(h=!1,n.jump(Uy(x,o),!1)):n.set(Uy(x,o))},f=t.on("change",u),d=t.get();Va(d)-Va(n.get())&&u(d);let g=n.on("destroy",f);return()=>{f(),g(),c()}}return c}function Uy(n,t){return t?n+t:n}function Bp(n,t){let e=Zn(Kn(n)?n.get():n);return Oy(e,n,t),e}function Oy(n,t,e){return Fy(n,t,{...e,type:Cn})}function Wa(n,t,e){nr();let i=Kn(n)?n:Zn(n);return i.run(nh(void 0,"",i,t,e)),i.animation}function Xa(n){return typeof n=="object"&&!Array.isArray(n)}function mh(n,t,e,i){return n==null?[]:typeof n=="string"&&Xa(t)?Ba(n,e,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(s=>s!=null):[n]}function By(n,t,e){return n*(t+1)+e*t}function zp(n,t){if(t.has(n))return t.get(n);let[,e,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return t.has(e)?Math.max(0,t.get(e)+parseFloat(i)):void 0}function zy(n,t,e,i){return typeof t=="number"?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,n+parseFloat(t)):t==="<"?e:t.startsWith("<")?Math.max(0,e+parseFloat(t.slice(1))):zp(t,i)??n}function fR(n,t,e){for(let i=0;i<n.length;i++){let s=n[i];s.at>t&&s.at<e&&(Li(n,s),i--)}}function ky(n,t,e,i,s,r){let o=Vy.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>s&&fR(n,s,r);for(let a=0;a<t.length;a++){let l=qn(s,r,i[a]);l>o&&(o=l),n.push({value:t[a],at:l,easing:Ma(e,a)})}Vy.set(n,o)}var Vy=new WeakMap;function Hy(n,t,e=0){let i=t+1+t*e;for(let s=0;s<n.length;s++)n[s]=n[s]/i}function Gy(n,t){return n.at===t.at?n.value===null?1:t.value===null?-1:0:n.at-t.at}var dR="easeInOut",pR=20;function qy(n,{defaultTransition:t={},...e}={},i,s,r){let o=t.duration||.3,a=new Map,l=new Map,c={},h=new Map,u=0,f=0,d=0,g=(m,b)=>{let v=b,y=C=>typeof C=="number"?b+C:zy(f,C,u,h);for(let C=0;C<m.length;C++){let T=m[C];if(typeof T=="string"){h.set(T,f);continue}else if(!Array.isArray(T)){let U=T.at===void 0?f:y(T.at);"sequence"in T?(u=f=U,f=g(T.sequence,U),u=U,v=Math.max(v,f)):h.set(T.name,U);continue}let[w,R,S={}]=T;S.at!==void 0&&(f=y(S.at));let _=0,P=(U,N,k,K=0,F=0)=>{let Y=mR(U),{delay:z=0,times:H=$s(Y),type:rt=t.type||"keyframes",repeat:at,repeatType:Tt,repeatDelay:Dt=0,...Z}=N,{ease:tt=t.ease||"easeOut",duration:X}=N;k.mixer||(k.mixer=N.mixer);let G=typeof z=="function"?z(K,F):z,Q=Y.length,et=ir(rt)?rt:s?.[rt||"keyframes"];if(Q<=2&&et){let Ht=100;if(Q===2&&yR(Y)){let At=Y[1]-Y[0];Ht=Math.abs(At)}let I={...t,...Z};X!==void 0&&(I.duration=Te(X));let Bt=qs(I,Ht,et);tt=Bt.ease,X=Bt.duration}X??(X=o);let pt=f+G;H.length===1&&H[0]===0&&(H[1]=1);let gt=H.length-Y.length;if(gt>0&&bp(H,gt),Y.length===1&&Y.unshift(null),at&&typeof process<"u",at&&at<pR){let Ht=X>0?Dt/X:0;X=By(X,at,Dt);let I=[...Y],Bt=[...H];tt=Array.isArray(tt)?[...tt]:[tt];let At=[...tt],Nt=Tt==="reverse"||Tt==="mirror",_t=I,Yt=At;Nt&&(_t=[...I].reverse(),Tt==="reverse"&&(Yt=[...At].reverse().map(wt=>typeof wt=="function"?ks(wt):wt)));for(let wt=0;wt<at;wt++){let A=Nt&&wt%2===0,M=A?_t:I,V=A?Yt:At,j=(wt+1)*(1+Ht);Ht>0&&(Y.push(Y[Y.length-1]),H.push(j),tt.push("linear")),Y.push(...M);for(let it=0;it<M.length;it++)H.push(Bt[it]+j),tt.push(it===0?"linear":Ma(V,it-1))}Hy(H,at,Ht)}let Lt=pt+X;ky(k,Y,tt,H,pt,Lt),_=Math.max(G+X,_),d=Math.max(Lt,d)};if(Kn(w)){let U=Wy(w,l);P(R,S,Xy("default",U))}else{let U=mh(w,R,i,c),N=U.length;for(let k=0;k<N;k++){R=R,S=S;let K=U[k],F=Wy(K,l);for(let Y in R)P(R[Y],gR(S,Y),Xy(Y,F),k,N)}}u=f,f+=_,v=Math.max(v,f)}return v};g(n,0),r&&(r.duration=d,r.labels=h);let{type:x,...p}=t;return l.forEach((m,b)=>{for(let v in m){let y=m[v];y.sort(Gy);let C=[],T=[],w=[];for(let S=0;S<y.length;S++){let{at:_,value:P,easing:U}=y[S];C.push(P),T.push(Vs(0,d,_)),w.push(U||"easeOut")}T[0]!==0&&(T.unshift(0),C.unshift(C[0]),w.unshift(dR)),T[T.length-1]!==1&&(T.push(1),C.push(null)),a.has(b)||a.set(b,{keyframes:{},transition:{}});let R=a.get(b);R.keyframes[v]=C,R.transition[v]={...p,duration:d,ease:w,times:T,mixer:y.mixer||t.mixer,...e}}}),a}function Wy(n,t){return!t.has(n)&&t.set(n,{}),t.get(n)}function Xy(n,t){return t[n]||(t[n]=[]),t[n]}function mR(n){return Array.isArray(n)?n:[n]}function gR(n,t){return n&&n[t]?{...n,...n[t]}:{...n}}var xR=n=>typeof n=="number",yR=n=>n.every(xR);function _R(n,t){return Kn(n)||typeof n=="number"||typeof n=="string"&&!Xa(t)}function gh(n,t,e,i,s){let r=[];if(_R(n,t))r.push(Wa(n,Xa(t)&&t.default||t,e&&(e.default||e)));else{if(n==null)return r;let o=mh(n,t,i),a=o.length,l=s||{};for(let c=0;c<a;c++){let h=o[c],u=typeof e?.delay=="function"?{...e,delay:e.delay(c,a)}:e;h instanceof Element?r.push(...Dp(h,t,u,void 0,l)):r.push(...Tp(wp(h)??Lp,h,t,u,void 0,l))}s||l.animation?.start()}return r}function Yy(n,t,e,i){let s=[],r=n.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let h=c[0],u=Zn(0);return u.on("change",h),c.length===1?[u,[0,1]]:c.length===2?[u,[0,1],c[1]]:[u,c[1],c[2]]}return c}),o=qy(r,t,e,{spring:Cn},i),a=t?.reduceMotion??t?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:h},u)=>{s.push(...gh(u,c,{...h,reduceMotion:a},void 0,l))}),l.animation?.start(),s}var $y=0;function yo({repeat:n=0,repeatDelay:t=0,repeatType:e="loop",delay:i=0},s,r,o){let a=s+t,l=o===void 0;if(l){let c=Math.max(0,r-i);o=a&&c>0?Math.min(n,Math.ceil(c/a-1e-9)-1):0,r=Math.min(c-o*a,s)}return e!=="loop"&&o%2&&(r=s-r),[o,l?r:i+o*a+r]}function vR(n,t){let e=[...n],i=typeof e[0]=="function"?Math.max(1,e.length-1):2;return e[i]={...e[i],at:t},e}var Zy=(n,t)=>t===void 0?n:{name:n,at:t};function Ky(n){n.pause(),n.time=0,n.stop()}var qa=class n{constructor(t=[],e={},i){this.options=e,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Qe.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},nr(),this.isPaused=e.autoplay===!1,this.newFinished(),t.forEach(s=>this.add(s)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new Zr(i),this.watch()):(this.invalidate(),this.flush())}add(t,e){return t instanceof n&&t.adopt(this),this.push({item:t,at:e})}call(t,e){return this.push({item:t,at:e,marker:{name:"_m"+$y++,time:0,callback:t}})}addPause(t,e){return this.push({item:e||{},at:t,marker:{name:"_m"+$y++,time:0,callback:e,pause:!0}})}move(t,e){return this.entries.forEach(i=>{i.item===t&&(i.at=e)}),this.invalidate()}remove(t){return t instanceof n&&(t.parent=void 0),this.entries=this.entries.filter(e=>e.item!==t),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(t){return this.flush(),this.labels.get(t)}seek(t){return this.time=this.resolve(t),this}playTo(t){let e=this.resolve(t),i=this.iterationDuration,s=this.time,[r]=yo(this.options,i,s),o=yo(this.options,i,e,r)[1],a=Math.abs(this.speed);return this.speed=o<s?-a:a,this.stopAt=e,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(t){this.time=t*this.duration}get time(){return this.active()?.time??0}set time(t){this.flush(),this.prevTime=t,this.group&&(this.group.time=t),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(t){this.playbackSpeed=t,this.group&&(this.group.speed=t)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(t){return rp(),this.flush(),this.scrollTimeline=t,this.detachScroll=this.group?.attachTimeline(t),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(t,e){return this.finished.then(t,e)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(t){return this.entries.push(t),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(t){this.group&&(Ky(this.group),this.group=void 0),this.isDirty=!1,this.parent=t}build(){let t=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let e=this.group,i=0;e&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),e.cancel()):(i=e.animations.length?e.time:0,Ky(e)),this.isRebuilding=!1);let{defaultTransition:s,onComplete:r,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:h,...u}=this.options,f={};h?.reduceMotion!==void 0&&(f.reduceMotion=h.reduceMotion),h?.skipAnimations!==void 0&&(f.skipAnimations=h.skipAnimations),Object.assign(f,u);let d=new Map,g={},x=Qe.current;Qe.current=this.motionScope;let p;try{p=Yy(this.toSequence(d),{defaultTransition:s,...f},h,g)}finally{Qe.current=x}let m=g.labels,b=f.duration??g.duration,v=g.duration?b/g.duration:1;if(m.forEach((_,P)=>m.set(P,_*v)),this.markers=[],d.forEach((_,P)=>{_.time=m.get(P),m.delete(P),b=Math.max(b,_.time),this.markers.push(_)}),this.markers.sort((_,P)=>_.time-P.time),this.labels=m,this.totalDuration=b,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let _=this.clock=Zn(0);_.on("change",P=>_===this.clock&&this.onClock(P)),p.unshift(this.clockAnimation=Wa(_,[0,b],{...f,duration:b,ease:"linear"}))}let y=this.group=new Zr(p),{delay:C=0,repeat:T=0,repeatDelay:w=0}=this.options,[R,S]=yo(this.options,t,i);i>C&&(i=yo(this.options,b,Math.min(S,b),R)[1]),this.isDone&&i<C+(T+1)*(b+w)-w&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),i&&(y.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(t){return this.entries.map(({item:e,at:i,marker:s})=>s?(t.set(s.name,s),Zy(s.name,i)):e instanceof n?{sequence:e.toSequence(t),at:i}:typeof e=="string"?Zy(e,i):i===void 0?e:Array.isArray(e)?vR(e,i):{...e,at:i})}resolve(t){return this.flush(),typeof t=="number"?t:zp(t,this.labels)??this.time}currentRepeat(){return yo(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(t){let e=this.prevTime;if(this.prevTime=t,this.isRebuilding)return;let{onUpdate:i,onRepeat:s,repeatType:r="loop"}=this.options;i?.(t);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(r==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(e,c))return;this.repeatIndex+=a,s?.(),e=r==="loop"?l?-1:1/0:c}this.cross(e,t)}cross(t,e){if(t===e)return;let i=e>t,s=o=>i?o>t&&o<=e:o<t&&o>=e;this.stopAt!==void 0&&s(this.stopAt)&&(e=this.stopAt);let r=i?this.markers:[...this.markers].reverse();for(let o of r)if(s(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&s(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(t){return this.pause(),this.time=yo(this.options,this.totalDuration,t,this.repeatIndex)[1],!0}watch(){let t=this.group;t.finished.then(()=>{if(t!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:e,onReverseComplete:i}=this.options,s=this.speed<0&&i||e,r=this.resolveFinished;s?.(),r()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:t}=this.options,e=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});t?.animations.push(this),this.finished.then(()=>{e?.(),t&&Li(t.animations,this)})}};function MR(n){return Array.isArray(n)&&n.some(t=>Array.isArray(t)||t?.sequence)}function Jy(n={}){let{scope:t,reduceMotion:e,skipAnimations:i}=n;function s(r,o,a){let l=Qe.current?.transition,c={};e!==void 0&&(c.reduceMotion=e),i!==void 0&&(c.skipAnimations=i);let h;if(MR(r)){let u={...c,...o,scope:t};l&&(u.defaultTransition={...l,...u.defaultTransition}),u.reduceMotion=o?.reduceMotion??u.defaultTransition?.reduceMotion??e,h=new qa(r,u)}else{let{onComplete:u,...f}=a||{},d={...c,...l,...f},{onUpdate:g}=f,x=typeof r=="number"||typeof r=="string"&&(typeof o=="string"||Array.isArray(o))?[g||(()=>{}),Array.isArray(o)?o:[r,o],{...d,onUpdate:void 0}]:[r,o,d];h=new qa([x],{...c,onComplete:u,scope:t},gh(r,o,d,t))}return h}return s}var Ae=Object.assign(Jy(),{addEffect:Ep,removeEffect:rh});var jy=n=>.687*n,xh=(n,t)=>.417*Math.pow(Math.max(0,n-jy(t)),1.5);function Qy({h:n,V:t,R:e,n:i,S:s,dMm:r,bring:o}){let a=9810*e*s,l=a*Math.pow(Math.pow(r/1e3,1/6)/24/i,1.5),c=xh(l,r),h=1/(9.81*2650*(1-.4)),u=c*o/100,f=x=>h*xh(l*Math.pow(x/n,-7/3),r),d=jy(r)+Math.pow(u/.417,2/3),g=c>0?Math.max(0,n*(Math.pow(l/d,3/7)-1)):0;return{h:n,S:s,q:t*n,shear:a,grip:l,full:c,inflow:h*u,at:f,deepest:g,dMm:r}}function t_(n,t,e=400){let{h:i,S:s,q:r,at:o,inflow:a}=n,l=Math.round(t*12),c=(o(i*.999)-o(i*1.001))/(.002*i)/Math.max(.2,1-r*r/(9.81*i**3)),h=Math.max(5e3,1.6*c*t*31557600),u=h/e,f=new Float64Array(e),d=new Float64Array(e).fill(i),g=[],x=()=>g.push({down:Float64Array.from(f),depth:Float64Array.from(d)});if(x(),!(n.deepest>1e-4)){for(let y=0;y<l;y++)x();return{dx:u,length:h,shots:g}}function p(){let y=i;for(let C=e-1;C>=0;C--){let T=C===e-1?0:f[C+1],w=s+(T-f[C])/u,R=_=>(w-s*Math.pow(_/i,-10/3))/(1-r*r/(9.81*_**3)),S=y-u*R(y);y=Math.max(.5*i,y-.5*u*(R(y)+R(Math.max(.5*i,S)))),d[C]=y}}let m=31557600/12,b=Math.max(1,Math.ceil(m*c/(.6*u))),v=m/b;for(let y=0;y<l;y++){for(let C=0;C<b;C++){p();let T=a;for(let w=0;w<e;w++){let R=o(d[w]);f[w]+=v/u*(R-T),T=R}}p(),x()}return{dx:u,length:h,shots:g}}function Ye(n,t,e,i="down"){let s=n.shots[Math.min(t,n.shots.length-1)][i],r=Math.max(0,Math.min(s.length-1.001,e/n.dx-.5)),o=Math.floor(r);return s[o]+(s[o+1]-s[o])*(r-o)}var ze=24,bR=Math.tan(30*Math.PI/180);function e_({h:n,q:t,shear:e,grip:i,dMm:s},r){let o=Math.sqrt(28.57142857142857)*Math.pow(e/1e3/(t/n)**2,.25)/n,a=Array.from({length:ze+1},(d,g)=>r*Math.sin(Math.PI/2*g/ze)),l=d=>1-(Math.exp(o*(d-r))+Math.exp(-o*(d+r)))/(1+Math.exp(-2*o*r)),c=a.map(d=>xh(i*l(d),s)/(xh(i*l(0),s)||1)),h=d=>{let g=0;for(let x=0;x<ze;x++)g+=(d[x]+d[x+1])/2*(a[x+1]-a[x]);return g/r},u=d=>{let g=c.map(x=>d*x);for(let x=ze-1;x>=0;x--)g[x]=Math.min(g[x],g[x+1]+bR*(a[x+1]-a[x]));return g},f=h(u(1e9));return{lat:a,share:l,at(d){if(!(d>0))return a.map(()=>0);if(d>=.98*f)return u(1e9).map(p=>p*d/f);let g=0,x=d;for(;h(u(x))<d;)x*=2;for(let p=0;p<30;p++){let m=(g+x)/2;h(u(m))<d?g=m:x=m}return u(x)}}}var Ft=n=>document.getElementById(n),Vp="canalsmart-live",vo=matchMedia("(prefers-reduced-motion: reduce)").matches,Ya={type:"spring",bounce:.18,visualDuration:.35},SR=80,ER=250;function _o(n,t){if(vo)return i=>{n.textContent=t(i)};let e=null;return i=>{if(e){e.set(i);return}e=Bp(i,{bounce:0,visualDuration:.3}),e.on("change",s=>{n.textContent=t(s)}),n.textContent=t(i)}}function n_({C:n,model:t,goTo:e,dropFloat:i,setCutaway:s,setField:r}){let o=Math.floor(n.D*70),a={silt:n.silt0||0,n:null,q:100,bring:0,months:0};try{let _=JSON.parse(sessionStorage.getItem(Vp));_&&_.q!==void 0&&(a.q=_.q)}catch{}let l=null,c=!0;Ft("silt").max=o;let h=Math.max(150,5*Math.ceil(1.08*m0(t,n)/5));Ft("q").max=h,a.q=Math.min(a.q,h);let u=_=>Ft(_).addEventListener("input",P=>{a[_]=+P.target.value,c=!0});u("silt"),u("q");let f=n.scour?S():null,d=+n.n.toFixed(4);Ft("n-row").hidden=!n.weeds;let g="";n.weeds&&(Ft("n-range").textContent=n.weeds.hint,[Ft("n").min,Ft("n").max]=_c(n.weeds)),Ft("n").addEventListener("change",_=>{let P=_.target.value,U=+P;if(g="",!P||U===d)a.n=null;else if(f0(U,n.weeds))a.n=U;else{let[N,k]=_c(n.weeds).map(K=>K.toFixed(3));g=`n = ${U} is not accepted. Enter a value from ${N} to ${k}. Still using n = ${a.n||d}.`}_.target.value=a.n||d,c=!0});let x={ok:[92,138,58],high:[214,170,40],warn:[184,116,46],bad:[181,56,42]},p=n.D+n.freeboard,m=null,b=x.ok;Ft("bar").lastElementChild.style.left=`${100*n.D/p}%`;function v(_){let P=vo||m===null?1:1-Math.exp(-_*8),U=Math.min(1,(l.wl-(l.scour?l.scour.drop:0))/p),N=x[Ft("status").dataset.level];m=m===null?U:m+(U-m)*P,b=b.map((K,F)=>K+(N[F]-K)*P);let k=Ft("bar").firstElementChild;k.style.transform=`scaleX(${m.toFixed(4)})`,k.style.background=`rgb(${b.map(Math.round).join()})`}let y={cap:_o(Ft("r-cap"),_=>`${_.toFixed(2)} cumecs`),cap2:_o(Ft("r-cap2"),_=>`${_.toFixed(0)}% of design`),v:_o(Ft("r-v"),_=>`${_.toFixed(2)} m/s`),fb:_o(Ft("r-fb"),_=>_<0?"None":`${_.toFixed(2)} m`),vol:_o(Ft("r-vol"),_=>`${Math.round(_).toLocaleString("en-IN")} m\xB3/km`),cost:_o(Ft("r-vol2"),_=>`\u20B9${(_/1e5).toFixed(2)} lakh per km`)};Ft("reset").addEventListener("click",()=>{g="",f?.stop(),Object.assign(a,{silt:0,n:null,q:100,bring:0,months:0}),c=!0}),Ft("float").addEventListener("click",i),Ft("field").addEventListener("change",_=>r(_.target.checked)),Ft("cut").addEventListener("change",_=>s(_.target.checked));for(let _ of document.querySelectorAll("[data-view]"))_.addEventListener("click",()=>{e(_.dataset.view);for(let P of document.querySelectorAll("[data-view]"))P.setAttribute("aria-pressed",P===_);w(_)});let C=Ft("pill"),T=null;function w(_,P=vo){let U={x:_.offsetLeft,y:_.offsetTop,width:_.offsetWidth,height:_.offsetHeight};T?.stop(),T=Ae(C,U,P?{duration:0}:Ya)}if(new ResizeObserver(()=>w(document.querySelector("[data-view][aria-pressed=true]"),!0)).observe(Ft("views")),!vo){Fp("button",P=>(Ae(P,{scale:.95},{duration:.08}),()=>Ae(P,{scale:1},{type:"spring",stiffness:500,damping:18}))),Ha(".row button",P=>(Ae(P,{y:-1.5},Ya),()=>Ae(P,{y:0},Ya)));let _=!1;try{_=!!sessionStorage.getItem(Vp)}catch{}_||Ae("#panel > *",{opacity:[0,1],y:[14,0]},{...Ya,bounce:0,delay:Op(.045)})}function R(){l={...t.state(a.silt/100,0,n.Q*a.q/100,a.n),share:a.q/100},c=!1,l.scour=f?f.now(l):null;let _=l.scour?l.scour.depth/l.scour.h:1,P=l.V/_;for(let F of["silt","q"])+Ft(F).value!==a[F]&&(Ft(F).value=a[F]);Ft("silt-v").textContent=`${a.silt.toFixed(0)} cm`,Ft("n-v").textContent=`n = ${l.n.toFixed(4)}`,document.activeElement!==Ft("n")&&(Ft("n").value=a.n||d),Ft("n-is").classList.toggle("bad",!!g),Ft("n-is").textContent=g||(a.n?d0(a.n,n.weeds):""),Ft("q-v").textContent=`${l.Q.toFixed(l.Q<10?2:1)} cumecs`;let U=!l.overtopping;y.cap(l.capacity),y.cap2(l.capacityPct),U&&y.v(P),Ft("r-v").hidden=!U,Ft("r-v-none").hidden=U,Ft("r-v2").textContent=l.v0ratio===null||!U?`design ${n.V.toFixed(2)} m/s`:`V/V0 = ${(l.v0ratio/Math.pow(_,1.64)).toFixed(2)}`,y.fb(l.overtopping?-.01:l.freeboardLeft+(l.scour?l.scour.drop:0)),Ft("r-fb2").textContent=`design ${n.freeboard.toFixed(2)} m`;let N=t.siltVolumePerKm(a.silt/100);y.vol(N),y.cost(N*ER);let[k,K]=g0(l,n,SR);l.scour&&100*Ye(l.scour.run,l.scour.shot,0)>=1&&k==="ok"&&([k,K]=["warn","The bed is scouring. The water level falls, so outlets get less water, and the banks can lose their footing."]),Ft("status-text").textContent!==K&&(Ft("status-text").textContent=K,vo||Ae(Ft("status-text"),{opacity:[0,1],y:[8,0]},Ya)),Ft("status").dataset.level=k,Ft("cap-name").textContent=l.scour?"Design capacity":"Capacity";try{sessionStorage.setItem(Vp,JSON.stringify(a))}catch{}}function S(){Ft("scour").hidden=!1,u("bring"),Ft("sc-note").textContent=`Assumed: this flow all the time, loose bed grains of ${n.dmm.toFixed(2)} mm, no clay, no bank slips, a straight canal without bends or structures. Bed load only, by Garg eq 4.51 (p. 134), with a sediment balance. Tried on the Ganges Canal (report of 1864, grain size assumed), it gave about 1.5 times the scour reported there.`;let _="",P=null,U=null,N=null,k=null,K=()=>{k?.stop(),k=null,Ft("sc-play").textContent="Play 5 years"},F=()=>{if(k){K();return}let H=a.months>=60?0:a.months;Ft("sc-play").textContent="Pause",k=Ae(H,60,{duration:(vo?.1:12)*(60-H)/60,ease:"linear",onUpdate:rt=>{Math.round(rt)!==a.months&&(a.months=Math.round(rt),c=!0)},onComplete:K})};Ft("sc-play").addEventListener("click",F),Ft("months").addEventListener("input",H=>{K(),a.months=+H.target.value,c=!0});let Y=(H,rt,at)=>16+62*(rt-H)/(rt+at);function z(H){let at=Q=>4+276*Q/5e3,Tt=P.h,Dt=Ye(U,60,0),Z=Array.from({length:80},(Q,et)=>5e3*et/79),tt=Q=>Z.map(et=>`${at(et).toFixed(1)},${Y(Q(et),Tt,Dt).toFixed(1)}`).join(" "),X=tt(Q=>-Ye(U,H,Q)),G=tt(Q=>Ye(U,H,Q,"depth")-Ye(U,H,Q));Ft("sc-graph").innerHTML=`<polygon points="${G} ${X.split(" ").reverse().join(" ")}" fill="#177e8f" opacity=".22"/><polyline points="${G}" fill="none" stroke="#177e8f" stroke-width="1.5"/><polygon points="${X} 280,82 4,82" fill="#b8742e" opacity=".55"/><polyline points="${X}" fill="none" stroke="#7a4a18" stroke-width="2"/><line x1="4" x2="280" y1="${Y(0,Tt,Dt)}" y2="${Y(0,Tt,Dt)}" stroke="#16323a" stroke-dasharray="4 3"/><text x="4" y="11">Bed along the canal, dashed is the design bed</text><text x="4" y="97">Head</text><text x="142" y="97" text-anchor="middle">2.5 km</text><text x="280" y="97" text-anchor="end">5 km</text>`}return{stop:K,now(H){let rt={h:H.wl,V:H.V,R:H.R,n:H.n,S:n.S,dMm:n.dmm,bring:a.bring},at=!H.overtopping&&Number.isFinite(H.wl);for(let pt of["bring","months"])+Ft(pt).value!==a[pt]&&(Ft(pt).value=a[pt]);Ft("bring-v").textContent=`${a.bring}%`,Ft("months-v").textContent=a.months<12?`${a.months} months`:`${(a.months/12).toFixed(1)} years`;let Tt=pt=>{Ft("sc-text").textContent=pt};if(Ft("sc-graph").style.display=at?"block":"none",!at)return Tt("Water is over the bank, so scour is not worked out."),null;let Dt=JSON.stringify(rt);if(Dt!==_&&(P=Qy(rt),U=t_(P,5),N=e_(P,t.half(0)),_=Dt),z(a.months),!P.full)return Tt("This flow cannot move the bed grains, so the bed does not scour."),null;if(!(P.deepest>1e-4))return Tt("The water brings all the silt it can carry, so the bed does not scour."),null;if(!a.months)return Tt("The water can pick up silt from the bed. Move the time or press Play."),null;let Z=Ye(U,a.months,0),tt=Ye(U,a.months,0,"depth"),X=Z-tt+P.h,G=N.at(Z)[0],Q=N.at(Ye(U,a.months,1e3))[0],et=pt=>`${(100*pt).toFixed(0)} cm`;return Tt(`At the head the bed is ${et(G)} lower in the middle, ${et(Z)} on average, and the water level is ${et(X)} lower. At 1 km the middle is ${et(Q)} lower.`),{run:U,across:N,shot:a.months,h:P.h,drop:X,depth:tt}}}}return R(),{current:()=>l,set(_,P){a[_]=P,c=!0},tick(_){return c&&R(),v(_),l},floatReading(_,P,U,N,k){let K=Ft("float-out");if(!U){K.textContent=`${P.toFixed(1)} m in ${_.toFixed(1)} s`;return}let F=(N.to-N.from)/_;K.textContent=`${N.to-N.from} m in ${_.toFixed(1)} s: surface ${F.toFixed(2)} m/s \xD7 ${N.coef} = ${(F*N.coef).toFixed(2)} m/s. Manning gives ${k.toFixed(2)} m/s.`}}}var In=9.81,_h=.41,wR=1e-6,TR=2.65,AR=1e3,RR=.073;function i_({model:n,S:t,length:e,cells:i=56,maxDepth:s}){let r=e/i,o=500,a=new Float64Array(i),l=new Float64Array(i),c=new Float64Array(i),h=new Float64Array(i+1),u=new Float64Array(i+1),f=new Float64Array(o+1),d=new Float64Array(o+1),g=new Float64Array(o+1),x=new Float64Array(o+1),p=new Float64Array(o+1),m=0,b=.02,v=0,y=!0;function C(){let F=s/o,Y=2*n.half(m),z=Y/2;p[0]=Y,f[0]=d[0]=g[0]=x[0]=0;for(let H=1;H<=o;H++){let rt=n.half(m+H*F);f[H]=H*F,p[H]=2*rt,d[H]=d[H-1]+(z+rt)*F,Y+=2*Math.hypot(rt-z,F),g[H]=d[H]/Y,x[H]=x[H-1]+.5*(d[H]+d[H-1])*F,z=rt}}let T=F=>ni(F,d,f),w=F=>Math.sqrt(In*F/Math.max(.05,ni(F,d,p))),R=F=>F/b*Math.pow(ni(F,d,g),2/3)*Math.sqrt(t);function S(F){let Y=0,z=d[o];for(let H=0;H<50;H++){let rt=(Y+z)/2;R(rt)<F?Y=rt:z=rt}return(Y+z)/2}function _(){a.fill(S(v)),l.fill(v),c.fill(m+T(a[0])),y=!0}function P(F,Y){F===m&&Y===b&&d[o]>0||(m=F,b=Y,C(),_())}function U(F,Y=!1){F===v&&!Y||(v=F,y=!1,Y&&_())}function N(F){for(let H=1;H<i;H++){let rt=a[H-1],at=a[H],Tt=l[H-1],Dt=l[H],Z=Tt/rt,tt=Dt/at,X=w(rt),G=w(at),Q=Math.min(Z-X,tt-G,0),et=Math.max(Z+X,tt+G,0),pt=Tt*Z+In*ni(rt,d,x),gt=Dt*tt+In*ni(at,d,x);h[H]=(et*Tt-Q*Dt+Q*et*(at-rt))/(et-Q),u[H]=(et*pt-Q*gt+Q*et*(Dt-Tt))/(et-Q)}h[0]=v,u[0]=v*v/a[0]+In*ni(a[0],d,x);let Y=a[i-1],z=R(Y);h[i]=z,u[i]=z*z/Y+In*ni(Y,d,x);for(let H=0;H<i;H++){a[H]=Math.max(.001,a[H]-F/r*(h[H+1]-h[H]));let rt=l[H]-F/r*(u[H+1]-u[H])+F*In*a[H]*t,at=Math.max(.001,ni(a[H],d,g));l[H]=rt/(1+F*In*b*b*Math.abs(l[H])/(a[H]*Math.pow(at,4/3)))}}function k(F){if(y)return;let Y=F,z=0;for(;Y>1e-9&&z++<200;){let at=.1;for(let Dt=0;Dt<i;Dt++)at=Math.max(at,Math.abs(l[Dt]/a[Dt])+w(a[Dt]));let Tt=Math.min(Y,.8*r/at);N(Tt),Y-=Tt}let H=m+T(S(v)),rt=0;for(let at=0;at<i;at++)c[at]=m+T(a[at]),rt=Math.max(rt,Math.abs(c[at]-H));(!(rt<1e3)||rt<.008)&&_()}let K=(F,Y)=>{let z=Math.max(0,Math.min(i-1.001,Y/r-.5)),H=Math.floor(z),rt=z-H;return F[H]+(F[H+1]-F[H])*rt};return{setBed:P,setGate:U,step:k,isSettled:()=>y,levelAt:F=>K(c,F),velocityAt:F=>K(l,F)/K(a,F),volume:()=>a.reduce((F,Y)=>F+Y*r,0),outflow:()=>R(a[i-1])}}function s_(n,{wl:t,silt:e,V:i,R:s,S:r}){let o=Math.sqrt(In*s*r),a=28,l=[[0,e]];for(let g=0;g<=a;g++){let x=e+(t-e)*g/a;l.push([n.half(x),x])}function c(g,x){let p=Math.abs(g),m=1/0;for(let b=1;b<l.length;b++){let[v,y]=l[b-1],C=l[b][0]-v,T=l[b][1]-y,w=C*C+T*T,R=w>0?Math.max(0,Math.min(1,((p-v)*C+(x-y)*T)/w)):0;m=Math.min(m,Math.hypot(p-v-R*C,x-y-R*T))}return m}let h=0,u=0;for(let g=0;g<24;g++){let x=e+(t-e)*(g+.5)/24,p=n.half(x);for(let m=0;m<24;m++)h+=p*Math.log(Math.max(1e-6,c(p*(m+.5)/24,x))),u+=p}let f=h/u-_h*i/o,d=(g,x)=>Math.max(0,o/_h*(Math.log(Math.max(1e-9,c(g,x)))-f));return{u:d,uStar:o,z0:Math.exp(f),surface:g=>d(g,t),max:d(0,t)}}function r_(n){let t=n/1e3,e=TR-1;return e*In*t*t/(18*wR+Math.sqrt(.75*e*In*t**3))}var yh=null;function kp(){if(yh!==null){let e=yh;return yh=null,e}let n=Math.sqrt(-2*Math.log(1-Math.random())),t=2*Math.PI*Math.random();return yh=n*Math.sin(t),n*Math.cos(t)}function o_(n,t,e,i,s){let r=.03*t,o=.995*t,a=h=>_h*i*Math.max(0,h*(1-h/t)),l=_h*i*(1-2*n/t),c=n+(l-e)*s+kp()*Math.sqrt(2*s*a(Math.max(r,Math.min(o,n+.5*l*s))));return c<r&&(c=2*r-c),c>o&&(c=2*o-c),Math.max(r,Math.min(o,c))}var CR=(n,t)=>Math.sqrt((In*n+RR/AR*n**3)*Math.tanh(n*t));function a_(n,t=.6,e=.0066){let i=Array.from({length:n},(r,o)=>{let a=.1*Math.pow(27.999999999999996,o/(n-1)),l=2*Math.PI/a,c=t+(o*.618034%1-.5)*2.4;return{k:l,kx:l*Math.cos(c),ky:l*Math.sin(c),slope:Math.pow(Math.cos((c-t)/2),2),phase:o*2.399,t:0}}),s=Math.sqrt(e/i.reduce((r,o)=>r+o.slope*o.slope/2,0));for(let r of i)r.slope*=s;return i}function l_(n,t,e,i){for(let s of n)s.phase=(s.phase-t*(CR(s.k,e)+s.kx*i))%(2*Math.PI)}var c_=(n,t,e)=>n.reduce((i,s)=>i+s.slope/s.k*Math.sin(s.kx*t+s.ky*e+s.phase),0);function h_(n,t=.5){let e=1.3333333333333333*Math.PI*n**3,i=Math.PI*n**2,s=1,r={s:0,z:0,vs:0,vz:0,afloat:!1};return r.release=(o,a)=>Object.assign(r,{s:o,z:a,vs:0,vz:0,afloat:!1}),r.step=(o,a,l)=>{for(let c=o;c>1e-9;){let h=Math.min(c,.004);c-=h;let u=Math.max(0,Math.min(2*n,a-(r.z-n))),f=Math.PI*u*u*(3*n-u)/3/e,d=t+.5*f,g=.5*s*i/e*f,x=(In*(f-t)-g*Math.abs(r.vz)*r.vz-3*f*r.vz)/d,p=l-r.vs,m=(g*Math.abs(p)+f)*p/d;r.vz+=x*h,r.z+=r.vz*h,r.vs+=m*h,r.s+=r.vs*h,f>0&&(r.afloat=!0)}},r}var PR=[650,550,450],IR=[.325,.0565,.00922];function Hp(n){let t=[],e=[];return PR.forEach((i,s)=>{let r=IR[s]+.041*n*Math.exp(-.0123*(i-443))+.2*Math.exp(-.015*(i-440)),o=.51*n,a=.02*o;t.push(.33*a/(r+a)*.54*Math.PI/1.5),e.push(Math.sqrt(r*r+.256*r*o))}),{albedo:t,kd:e}}var u_=n=>.003+.00512*n;function f_({host:n,reduced:t,model:e,top:i,maxSilt:s,screen:r,set:o,state:a}){let l={wl:-.45,silt:.45},c=["wl","silt"].map(h=>{let u=document.getElementById(`grip-${h}`),f=u.firstElementChild,d=u.lastElementChild,g={key:h,el:u,tip:d,held:!1,level:0,gap:0,settle:null,half:0},x=v=>r(l[h]*g.half,v);function p(v){let y=0,C=h==="wl"?i:s;for(let T=0;T<24;T++){let w=(y+C)/2;x(w).y>v?y=w:C=w}return(y+C)/2}function m(v){let y=a(),C=v.clientY-n.getBoundingClientRect().top-g.grab;if(g.level=p(C),h==="silt")g.level=Math.min(g.level,s),o("silt",g.level*100),d.textContent=`Silt ${(g.level*100).toFixed(0)} cm`;else{let T=y.scour?y.scour.drop:0,w=y.Q/y.share,R=Math.max(.1,Math.min(+document.getElementById("q").max/100,e.discharge(g.level+T,y.silt,y.n)/w));g.level=Math.min(i,e.normalDepth(R*w,y.silt,y.n)-T),o("q",R*100),d.textContent=`Release ${(R*w).toFixed(1)} cumecs`}}f.addEventListener("pointerdown",v=>{v.preventDefault(),f.setPointerCapture(v.pointerId),g.settle?.stop(),g.held=!0,g.grab=v.clientY-n.getBoundingClientRect().top-x(g.level+g.gap).y,g.gap=0,m(v),Ae(f,{scale:1.2},{type:"spring",bounce:.4,visualDuration:.2}),Ae(d,{opacity:1,x:[6,0]},{duration:.15})}),f.addEventListener("pointermove",v=>{g.held&&m(v)});let b=()=>{g.held&&(g.held=!1,g.dropped=!0,Ae(f,{scale:1},{type:"spring",bounce:.4,visualDuration:.25}),Ae(d,{opacity:0},{duration:.2,delay:.5}))};return f.addEventListener("pointerup",b),f.addEventListener("pointercancel",b),t||Ha(f,()=>(g.held||Ae(f,{scale:1.1},{duration:.12}),()=>{g.held||Ae(f,{scale:1},{duration:.12})})),g});return{update(h,u,f){for(let d of c){let g=d.key==="wl"?u:f;d.held?d.half=e.half(d.level):(d.dropped&&(d.dropped=!1,d.gap=d.level-g,t?d.gap=0:d.settle=Ae(d.gap,0,{type:"spring",bounce:.2,visualDuration:.5,onUpdate:m=>{d.gap=m}})),d.level=g,d.half=e.half(Math.max(0,g)));let x=r(l[d.key]*d.half,d.level+d.gap),p=h&&x.ok&&x.x>0&&x.x<n.clientWidth&&x.y>0&&x.y<n.clientHeight;d.el.style.display=p||d.held?"block":"none",(p||d.held)&&(d.el.style.transform=`translate(${x.x.toFixed(1)}px, ${x.y.toFixed(1)}px)`)}}}}var Mo=new D(-.8*Math.cos(.83),Math.sin(.83),.6*Math.cos(.83)),$a=new Vt().setRGB(.62,.7,.82),LR=6e3,Wp=3.912/LR;Gt.fog_fragment=`#ifdef USE_FOG
  gl_FragColor.rgb = mix(fogColor, gl_FragColor.rgb, exp(-fogDensity * vFogDepth));
#endif`;var Xp=`
  uniform sampler2D uSky; uniform vec3 uHaze;
  vec3 skyLight(vec3 d) {
    float up = asin(clamp(d.y, -1.0, 1.0));
    vec2 at = vec2(atan(d.z, d.x) / 6.2831853 + ${(.59509-Math.atan2(Mo.z,Mo.x)/(2*Math.PI)).toFixed(5)}, 1.0 - (1.5707963 - max(up, -0.08)) / 1.67552);
    vec3 c = textureLod(uSky, at, 0.0).rgb;
    return mix(4.0 * c * c, uHaze, exp(-max(up, 0.0) * 22.0));
  }`,qp=n=>new qr().loadAsync(new URL(`app/static/textures/${n}.webp`,document.baseURI).href),Yp=()=>{};function d_(){let n=new la(new Uint8Array([84,90,102,255,78,96,122,255]),1,2);n.magFilter=pn,n.needsUpdate=!0;let t={uSky:{value:n},uHaze:{value:$a}},e=o=>new ue(new Wr(4500,48,32),new on({uniforms:t,side:qe,depthWrite:!1,vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; ${Xp}
      void main() { vec3 d = normalize(vDir), c = skyLight(d);
        ${o?"c = mix(c, vec3(0.13, 0.13, 0.07), smoothstep(0.0, -0.08, d.y));":""}
        gl_FragColor = vec4(c, 1.0); }`})),i=e(!1);i.renderOrder=-2,i.raycast=Yp;let s=new ss;s.add(e(!0));let r=qp("sky").then(o=>{o.wrapS=Ei,o.generateMipmaps=!1,o.minFilter=pn,t.uSky.value=o}).catch(()=>{});return{sky:i,around:s,uniforms:t,ready:r}}function Gp(n){let t=[],e=[],i=[],s=[];for(let o=0;o<n;o++){let a=o*Math.PI/n,l=Math.cos(a),c=Math.sin(a);for(let[u,f]of[[-1,0],[1,0],[1,2],[-1,2]])t.push(u*l,f,u*c),e.push((u+1)/2,f/2),i.push(0,1,0);let h=4*o;s.push(h,h+1,h+2,h,h+2,h+3)}let r=new ce;return r.setIndex(s),r.setAttribute("position",new ie(t,3)),r.setAttribute("uv",new ie(e,2)),r.setAttribute("normal",new ie(i,3)),r}var NR=[{half:2.647,high:4.53},{half:3.634,high:4.53},{half:4.798,high:5}];function p_(n,t){let e=new Ke;return qp("trees").then(i=>{i.colorSpace=Be,i.anisotropy=4;let s=new Float32Array(n.length),r=Gp(1),o=n.length,a=new kn({map:i,alphaTest:.4,side:Ce});a.onBeforeCompile=x=>{x.vertexShader=`attribute float kind; varying vec2 vTile; varying float vView; flat varying float vKind;
`+x.vertexShader.replace("#include <begin_vertex>",`
        vec3 root = instanceMatrix[3].xyz; vec2 to = cameraPosition.xz - root.xz; float far0 = max(length(to), 1e-3); to /= far0;
        vec3 transformed = vec3(to.y * position.x, position.y, -to.x * position.x);     // turned to face the camera
        if (cameraPosition.y - root.y > 1.6 * far0) transformed *= 0.0;                  // from high up the crowns are shown instead
        vTile = uv; vKind = kind; vView = atan(to.y, to.x) / 0.78539816;`),x.fragmentShader=`varying vec2 vTile; varying float vView; flat varying float vKind;
`+x.fragmentShader.replace("#include <map_fragment>",`
        vec2 cell = clamp(vTile, 0.01, 0.99) / vec2(8.0, 4.0); float v0 = floor(vView), f = smoothstep(0.35, 0.65, vView - v0);
        vec2 row = vec2(0.0, (3.0 - vKind) / 4.0), dx = dFdx(vTile) / vec2(8.0, 4.0), dy = dFdy(vTile) / vec2(8.0, 4.0);
        vec4 seen = mix(textureGrad(map, cell + row + vec2(mod(v0, 8.0) / 8.0, 0.0), dx, dy), textureGrad(map, cell + row + vec2(mod(v0 + 1.0, 8.0) / 8.0, 0.0), dx, dy), f);
        seen.a *= 1.0 + 0.35 * log2(1.0 + 512.0 * length(dx));                          // keep far crowns full
        diffuseColor *= seen;`)};let l=new Pi(new Tn(2,2).rotateX(-Math.PI/2).rotateY(-Math.PI/2),new kn({map:i,alphaTest:.4}),o);l.material.onBeforeCompile=x=>{x.vertexShader=`attribute float kind;
`+x.vertexShader.replace("#include <uv_vertex>","vMapUv = (clamp(uv, 0.01, 0.99) + vec2(kind, 0.0)) / vec2(8.0, 4.0);").replace("#include <begin_vertex>",`vec3 transformed = position + vec3(0.0, 1.2, 0.0); vec3 root = instanceMatrix[3].xyz;
        if (cameraPosition.y - root.y <= 1.6 * length(cameraPosition.xz - root.xz)) transformed *= 0.0;`)};let c=new Pi(Gp(1),new kn({map:i,alphaTest:.4,side:Ce,colorWrite:!1,depthWrite:!1}),o),h=new aa({depthPacking:sd,map:i,alphaTest:.4,side:Ce});h.onBeforeCompile=x=>{x.vertexShader=`attribute float kind;
`+x.vertexShader.replace("#include <uv_vertex>","vMapUv = (clamp(uv, 0.01, 0.99) + vec2(3.0, 3.0 - kind)) / vec2(8.0, 4.0);")},c.customDepthMaterial=h,c.castShadow=!0;let u=new Pi(r,a,o),f=new we,d=new Vt,g=Math.atan2(Mo.x,Mo.z);n.forEach((x,p)=>{let m=NR[x.kind],b=x.size/m.high*m.half;f.position.set(x.x,x.y-.05,x.z),f.scale.set(b*x.wide,b,b*x.wide),s[p]=x.kind;let v=y=>(y.elements[4]+=x.lean*b,y.elements[6]+=x.lean*.6*b,y);f.rotation.y=0,f.updateMatrix(),v(f.matrix),d.setRGB(...x.tint);for(let y of[u,l])y.setMatrixAt(p,f.matrix),y.setColorAt(p,d);f.rotation.y=g,f.updateMatrix(),v(f.matrix),c.setMatrixAt(p,f.matrix)});for(let x of[u,l,c])x.geometry.setAttribute("kind",new Is(s,1)),x.frustumCulled=!1,x.raycast=Yp,e.add(x);t?.()}).catch(()=>{}),e}function m_(n,t){let e=new Ke;return qp("tufts").then(i=>{i.colorSpace=Be,i.anisotropy=4;let s=new Rn({map:i,alphaTest:.32,side:Ce,roughness:1});s.onBeforeCompile=c=>{c.uniforms.uTime=t,c.vertexShader=`attribute float kind; uniform float uTime;
`+c.vertexShader.replace("#include <uv_vertex>","vMapUv = (clamp(uv, 0.01, 0.99) + vec2(mod(kind, 4.0), 1.0 - floor(kind / 4.0))) / vec2(4.0, 2.0);").replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 root = instanceMatrix[3].xyz; float tip = position.y * position.y * 0.03;     // wind: tips lean, roots stay put
        transformed.x += tip * (sin(uTime * 1.7 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 4.3 + root.x * 2.0));`),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;")};let r=new Pi(Gp(2),s,n.length),o=new Float32Array(n.length),a=new we,l=new Vt;n.forEach((c,h)=>{a.position.set(c.x,c.y-.02,c.z),a.rotation.y=c.turn,a.scale.set(c.size,c.size*c.tall,c.size),a.updateMatrix(),r.setMatrixAt(h,a.matrix),r.setColorAt(h,l.setRGB(...c.tint)),o[h]=c.kind}),r.geometry.setAttribute("kind",new Is(o,1)),r.receiveShadow=!0,r.frustumCulled=!1,r.raycast=Yp,e.add(r)}).catch(()=>{}),e}var g_=(n,t)=>{let e=new ss,i=new kr(-1,1,1,-1,0,1),s=new on({uniforms:n,depthTest:!1,depthWrite:!1,fragmentShader:t,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }"});return e.add(new ue(new Tn(2,2),s)),e.children[0].frustumCulled=!1,{scene:e,cam:i}},x_=.72,[y_,__,v_,M_,b_]=[2.51,.03,2.43,.59,.14];function S_(n){let t=new dt,e={type:Di,depthBuffer:!1},i=new rn(4,4,{type:Di,samples:4}),s=new rn(4,4,e),r=new rn(4,4,e),o={tex:{value:i.texture},glow:{value:r.texture}},a={tex:{value:null},dir:{value:new dt},floorAt:{value:0}},l=g_(a,`varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float floorAt;
    void main() { vec3 c = vec3(0.0); float t = 0.0;
      for (int i = -5; i <= 5; i++) { float w = exp(-float(i * i) / 10.0); c += w * max(min(texture2D(tex, vUv + float(i) * dir).rgb, 12.0) - floorAt, 0.0); t += w; }
      gl_FragColor = vec4(c / t, 1.0); }`),c=g_(o,`varying vec2 vUv; uniform sampler2D tex, glow;
    void main() {
      vec3 c = (texture2D(tex, vUv).rgb + 0.10 * texture2D(glow, vUv).rgb) * ${x_};       // a little light spreads in any lens
      c = clamp(c * (${y_} * c + ${__}) / (c * (${v_} * c + ${M_}) + ${b_}), 0.0, 1.0);
      c = mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
      gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0, 1.0);
    }`),h=(f,d)=>{n.setRenderTarget(d),n.render(f.scene,f.cam)},u={resize(){n.getDrawingBufferSize(t),i.setSize(t.x,t.y);let f=Math.max(4,t.x>>3),d=Math.max(4,t.y>>3);s.setSize(f,d),r.setSize(f,d)},render(f,d){n.setRenderTarget(i),n.render(f,d);let g=n.shadowMap.needsUpdate;n.shadowMap.needsUpdate=!1,a.tex.value=i.texture,a.floorAt.value=1.6,a.dir.value.set(1.5/s.width,0),h(l,s),a.tex.value=s.texture,a.floorAt.value=0,a.dir.value.set(0,1.5/s.height),h(l,r),h(c,null),n.shadowMap.needsUpdate=g},undo(f){let d=g=>{let x=v_*g-y_,p=M_*g-__;return Math.max(0,(-p-Math.sqrt(Math.max(0,p*p-4*x*b_*g)))/(2*x))/x_};return f.setRGB(d(f.r),d(f.g),d(f.b))}};return u.resize(),u}function E_(){let n=new rn(4,4,{type:Di,generateMipmaps:!0,minFilter:Mi}),t=new Ve,e=new dt,i=new D,s=new D,r=new dn,o=new le,a=new le,l={texture:n.texture,matrix:new ne,size:new dt(4,4),resize(c){c.getDrawingBufferSize(e),l.size.set(Math.max(4,e.x>>1),Math.max(4,e.y>>1)),n.setSize(l.size.x,l.size.y)},render(c,h,u,f){n.width<5&&l.resize(c),u.getWorldDirection(s),i.copy(u.position),i.y=2*f-i.y,s.y=-s.y,t.position.copy(i),t.up.set(0,1,0),t.lookAt(s.add(i)),t.updateMatrixWorld(),t.projectionMatrix.copy(u.projectionMatrix),l.matrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.set(i.clone().set(0,1,0),-(f+.01)).applyMatrix4(t.matrixWorldInverse),o.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let d=t.projectionMatrix.elements;a.set((Math.sign(o.x)+d[8])/d[0],(Math.sign(o.y)+d[9])/d[5],-1,(1+d[10])/d[14]),o.multiplyScalar(2/o.dot(a)),d[2]=o.x,d[6]=o.y,d[10]=o.z+1,d[14]=o.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),c.setRenderTarget(n),c.render(h,t),c.setRenderTarget(null)}};return l}var ct=window.CANAL,en=ct.ve;function vh(n,t,e){let i=n*374761393+t*668265263+e*1442695041;return i=(i^i>>>13)*1274126177,i=i^i>>>16,(i>>>0)/4294967295}function gs(n,t,e,i){let s=Math.floor(n),r=Math.floor(t),o=n-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=x=>(x%e+e)%e,u=vh(h(s),h(r),i),f=vh(h(s+1),h(r),i),d=vh(h(s),h(r+1),i),g=vh(h(s+1),h(r+1),i);return u+(f-u)*l+(d-u)*c+(u-f-d+g)*l*c}function Sn(n,t,e,i,s=5){let r=0,o=.5,a=1,l=0;for(let c=0;c<s;c++)r+=o*gs(n*a,t*a,e*a,i+c*17),l+=o,o*=.5,a*=2;return r/l}var Me=512;function em(){let n=document.createElement("canvas");return n.width=n.height=Me,n}function O_(n){let t=em(),e=em(),i=t.getContext("2d"),s=e.getContext("2d"),r=i.createImageData(Me,Me),o=s.createImageData(Me,Me);for(let a=0;a<Me;a++)for(let l=0;l<Me;l++){let[c,h,u,f]=n(l/Me,a/Me),d=4*(a*Me+l);r.data[d]=c,r.data[d+1]=h,r.data[d+2]=u,r.data[d+3]=255;let g=Math.max(0,Math.min(255,f*255));o.data[d]=o.data[d+1]=o.data[d+2]=g,o.data[d+3]=255}return i.putImageData(r,0,0),s.putImageData(o,0,0),{col:t,hgt:e}}function B_(n,t){let e=n.getContext("2d").getImageData(0,0,Me,Me).data,i=em(),s=i.getContext("2d"),r=s.createImageData(Me,Me),o=(a,l)=>e[4*((l+Me)%Me*Me+(a+Me)%Me)]/255;for(let a=0;a<Me;a++)for(let l=0;l<Me;l++){let c=(o(l+1,a)-o(l-1,a))*t,h=(o(l,a+1)-o(l,a-1))*t,u=Math.hypot(c,h,1),f=4*(a*Me+l);r.data[f]=(-c/u*.5+.5)*255,r.data[f+1]=(-h/u*.5+.5)*255,r.data[f+2]=(1/u*.5+.5)*255,r.data[f+3]=255}return s.putImageData(r,0,0),i}function Oo(n,t={}){let{col:e,hgt:i}=O_(n),s=new Ds(e);s.colorSpace=Be;let r=new Ds(B_(i,t.bump??4));for(let o of[s,r])o.wrapS=o.wrapT=Ei,o.anisotropy=8;return new Rn({map:s,normalMap:r,roughness:t.rough??.95,metalness:0,normalScale:new dt(t.ns??1,t.ns??1),side:Ce})}var ar=(n,t,e)=>n+(t-n)*e,lr=n=>Math.max(0,Math.min(1,n)),UR=()=>Oo((n,t)=>{let e=Sn(n*6,t*6,6,3),i=Sn(n*2,t*2,2,9,5),s=gs(n*220,t*60,220,5)*.6+gs(n*90,t*300,90,6)*.4,r=lr((i-.6)*2.2)*.7,o=ar(70,150,r)+(e-.5)*40,a=ar(98,135,r)+(e-.5)*45,l=ar(42,78,r)+(e-.5)*20,c=.75+s*.45;return o*=c,a*=c,l*=c,[o,a,l,s*.7+e*.3]},{bump:6,ns:1.2}),FR=()=>Oo((n,t)=>{let e=Sn(n*8,t*8,8,21),s=gs(n*90,t*90,90,4)>.82?1:0,r=Math.abs(Sn(n*5,t*5,5,33,3)-.5)<.012?1:0,o=132+(e-.5)*60,a=104+(e-.5)*48,l=74+(e-.5)*34;return s&&(o+=30,a+=26,l+=22),r&&(o*=.6,a*=.6,l*=.6),[o,a,l,e*.6+s*.4-r*.3]},{bump:5}),OR=()=>Oo((n,t)=>{let e=Sn(n*6,t*6,6,41),i=gs(n*200,t*200,200,7),s=Sn(n*2,t*3,2,55,4),r=168+(e-.5)*38+(i-.5)*18-lr(s-.6)*70,o=r,a=r*.99,l=r*.96,c=n<.012||n>.988?1:0;return c&&(o=70,a=70,l=68),[o,a,l,.5+(i-.5)*.3-c*.6]},{bump:3,rough:.85}),BR=()=>Oo((n,t)=>{let e=Sn(n*10,t*10,10,61),i=gs(n*150,t*150,150,8),s=Math.abs(t-.3)<.07||Math.abs(t-.7)<.07?1:0,r=160+(e-.5)*40+(i-.5)*40,o=142+(e-.5)*34+(i-.5)*36,a=112+(e-.5)*26+(i-.5)*30;return s&&(r*=.86,o*=.86,a*=.86),[r,o,a,i*.7-s*.2]},{bump:5}),zR=()=>Oo((t,e)=>{let i=Sn(t*5,e*5,5,71),s=.5+.5*Math.sin((t*18+Sn(t*3,e*3,3,72)*4)*Math.PI);return[104+(i-.5)*26+s*10,96+(i-.5)*22+s*8,84+(i-.5)*18+s*6,s*.5+i*.5]},{bump:3,rough:.35}),VR=()=>Oo((n,t)=>{let e=Sn(n*4,t*4,4,81,4),i=.5+.5*Math.sin((t*3+e*2.5)*Math.PI*2),s=Sn(n*14,t*14,14,82),r=gs(n*120,t*120,120,83),o=i*.35;return[ar(118,146,o)+(s-.5)*44+(r-.5)*22,ar(92,114,o)+(s-.5)*36+(r-.5)*18,ar(66,82,o)+(s-.5)*26+(r-.5)*14,s*.7+r*.3]},{bump:4});function kR(){let{hgt:n}=O_((e,i)=>[0,0,0,Sn(e*8,i*8,8,91,5)*.7+.3*gs(e*32,i*32,32,92)]),t=new Ds(B_(n,7));return t.wrapS=t.wrapT=Ei,t}var Mn=ct.length,z_=ct.length*5,ps=Math.max(z_,1600),Ph=ct.amp,$p=2*Math.PI/Mn;function Ao(n){let t=Ph*Math.sin($p*n-.6),e=Ph*$p*Math.cos($p*n-.6),i=Math.hypot(1,e);return[n,t,-e/i,1/i]}function me(n,t,e){let[i,s,r,o]=Ao(n);return[i+t*r,e*en,s+t*o]}function Ja(n,t,e,i,s=120){let r=n.length,o=[],a=[],l=[],c=[0];for(let u=1;u<r;u++)c.push(c[u-1]+Math.hypot(n[u]-n[u-1],(t[u]-t[u-1])*en));for(let u=0;u<=s;u++){let f=ps*u/s;for(let d=0;d<r;d++)o.push(...me(f,n[d],t[d])),a.push(f/e,c[d]/i)}for(let u=0;u<s;u++)for(let f=0;f<r-1;f++){let d=u*r+f,g=d+r;l.push(d,g,d+1,d+1,g,g+1)}let h=new ce;return h.setAttribute("position",new ie(o,3)),h.setAttribute("uv",new ie(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Fh(n,t,e,i){let s=n.length,r=[],o=[],a=[];for(let c=0;c<s;c++)r.push(...me(0,n[c],t[c])),o.push(n[c]/i,t[c]*en/i),r.push(...me(0,n[c],e[c])),o.push(n[c]/i,e[c]*en/i);for(let c=0;c<s-1;c++){let h=2*c;a.push(h,h+1,h+2,h+2,h+1,h+3)}let l=new ce;return l.setAttribute("position",new ie(r,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(a),l.computeVertexNormals(),l}var Ln=document.getElementById("stage"),V_=Ln.clientWidth||800,k_=Ln.clientHeight||480,Se=new $l({antialias:!1});Se.setPixelRatio(Math.min(window.devicePixelRatio,2));Se.setSize(V_,k_);Se.shadowMap.enabled=!0;Se.shadowMap.type=Kf;Se.shadowMap.autoUpdate=!1;Ln.appendChild(Se.domElement);var Ee=new ss,Oh=S_(Se),Ro=E_();Ee.fog=new Zl($a.clone(),Wp);var Bh=d_(),H_=Bh.sky;Ee.add(H_);var HR=new Hr(Se),w_=null;function G_(){let n=HR.fromScene(Bh.around,0,1,6e3);Ee.environment=n.texture,w_?.dispose(),w_=n}var GR=Mn*.4,hi=new hc(16773340,6.6);hi.target.position.set(GR,0,0);hi.castShadow=!0;hi.shadow.mapSize.set(2048,2048);var Mh=Math.max(Mn,ct.road[1]*2.6)*.85;Object.assign(hi.shadow.camera,{left:-Mh,right:Mh,top:Mh,bottom:-Mh,near:1,far:900});hi.position.copy(Mo).multiplyScalar(400).add(hi.target.position);hi.shadow.bias=-4e-4;hi.shadow.normalBias=.05;Ee.add(hi,hi.target);var nm=4,zh=()=>{nm=2};G_();Bh.ready.then(G_);var _e={grass:UR(),soil:FR(),concrete:OR(),road:BR(),silt:zR(),strata:VR()},WR=new qr;function tl(n,t,e,i=1){let s=r=>WR.loadAsync(new URL(`app/static/textures/${r}.webp`,document.baseURI).href);Promise.all([s(n),s(`${n}_n`)]).then(([r,o])=>{r.colorSpace=Be;for(let a of t){for(let[l,c]of[["map",r],["normalMap",o]]){let h=c.clone();h.wrapS=h.wrapT=Ei,h.anisotropy=8,h.repeat.copy(a[l].repeat).multiplyScalar(e),h.needsUpdate=!0,a[l].dispose(),a[l]=h}a.normalScale.setScalar(i),a.color.set(16777215)}}).catch(()=>{})}var sm={value:0};function Bo(n,{sides:t=!1,plots:e=!1,turf:i=!1,road:s=!1}={}){n.customProgramCacheKey=()=>`ground${t}${e}${i}${s}`,n.onBeforeCompile=r=>{r.uniforms.uWet=sm,r.vertexShader=`varying vec3 vLand;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vLand = (modelMatrix * vec4(position, 1.0)).xyz;`),r.fragmentShader=`varying vec3 vLand; uniform float uWet; float damp = 0.0;
      float ph(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
      float pn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(ph(i), ph(i + vec2(1, 0)), f.x), mix(ph(i + vec2(0, 1)), ph(i + vec2(1, 1)), f.x), f.y); }
      `+r.fragmentShader.replace("#include <map_fragment>",`
      vec2 at = vLand.xz + vLand.y * vec2(5.0, 9.0);
      vec4 one = texture2D(map, vMapUv), two = texture2D(map, mat2(0.80, 0.60, -0.60, 0.80) * vMapUv * 0.43 + 0.37);
      diffuseColor *= mix(one, two, ${t?"0.0":"smoothstep(0.35, 0.65, pn(at * 0.35))"});
      float broad = 0.6 * pn(at * 0.045) + 0.4 * pn(at * 0.19);
      diffuseColor.rgb *= mix(vec3(0.72, 0.74, 0.74), vec3(1.16, 1.04, 1.0), broad);
      ${i?`{                                                                                  // worn, dusty and dry patches, none alike
        float worn = smoothstep(0.60, 0.78, 0.65 * pn(at * 0.13 + 17.0) + 0.35 * pn(at * 0.9)), dry = smoothstep(0.45, 0.8, 0.6 * pn(at * 0.07 + 40.0) + 0.4 * pn(at * 0.33));
        float tone = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = mix(diffuseColor.rgb, tone * vec3(1.55, 1.28, 0.62), 0.55 * dry);
        diffuseColor.rgb = mix(diffuseColor.rgb, (0.6 + 1.6 * tone) * vec3(0.36, 0.27, 0.17), 0.75 * worn);
      }`:""}
      ${s?`{                                                                                  // wheel tracks that wander, damp patches, grass creeping in from outside
        float wander = 0.35 * (pn(vec2(vLand.x * 0.11, sign(vLand.z) * 5.0)) - 0.5), across = abs(vLand.z) - ${((ct.road[0]+ct.road[1])/2).toFixed(2)} + wander;
        float track = exp(-pow((abs(across) - 0.75) / 0.24, 2.0)) * (0.5 + 0.6 * pn(vLand.xz * vec2(0.25, 0.8)));
        diffuseColor.rgb *= 1.0 - 0.26 * track; diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.62, 0.58), smoothstep(0.62, 0.80, pn(vLand.xz * vec2(0.16, 0.45) + 3.0)));
        float edge = abs(vLand.z) - ${ct.road[1].toFixed(2)} + 1.1 * pn(vec2(vLand.x * 0.30, 8.0 + sign(vLand.z))) + 0.45 * pn(vLand.xz * 2.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.19, 0.05) * (0.7 + 0.7 * pn(vLand.xz * 6.0)), 0.85 * smoothstep(0.35, 0.75, edge));
      }`:""}
      ${e?`{                                                                                 // farmed plots with earth bunds
        vec2 g = vLand.xz / vec2(62.0, 41.0); g.x += 0.5 * mod(floor(g.y), 2.0); vec2 id = floor(g), e = abs(fract(g) - 0.5) * vec2(62.0, 41.0);
        float kind = ph(id + 3.7), tone = ph(id * 1.7 + 9.1), grey = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        vec3 crop = kind < 0.52 ? vec3(0.52, 0.98, 0.30) : kind < 0.70 ? vec3(1.15, 1.10, 0.22) : kind < 0.86 ? vec3(1.25, 0.92, 0.60) : vec3(1.45, 1.25, 0.72);
        crop *= (0.8 + 0.4 * tone) * grey * 1.25;
        float seen = 1.0 - smoothstep(0.4, 1.6, fwidth(vLand.z));
        crop *= 1.0 + 0.16 * seen * sin(vLand.z * 8.0);                                            // drill rows
        float inside = 1.0 - smoothstep(-1.6, -0.9, max(e.x - 31.0, e.y - 20.5));
        diffuseColor.rgb = mix(diffuseColor.rgb, crop, inside * smoothstep(0.0, 6.0, abs(vLand.z) - ${(Ph+ct.far-4).toFixed(1)}));
      }`:""}
      ${t?`{                                                                                 // capillary fringe
        float wander = 0.10 * pn(vLand.xz * 1.3) + 0.04 * pn(vLand.xz * 7.0);
        damp = 1.0 - smoothstep(uWet + 0.02, uWet + 0.10 + wander, vLand.y);
        diffuseColor.rgb *= mix(1.0, 0.62, damp);
      }`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.28, damp);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
  ${t?"reflectedLight.indirectDiffuse *= 2.4;          // light that comes back from the water and the other bank":""}`)}}Bo(_e.grass,{turf:!0});Bo(_e.road,{road:!0});Bo(_e.soil,{sides:!0});Bo(_e.concrete,{sides:!0});Bo(_e.strata);var cr=(n,t,e=!0,i=!0)=>{let s=new ue(n,t);return s.receiveShadow=e,s.castShadow=i,Ee.add(s),s},xe=p0(ct),ae=ct.bank,ki=matchMedia("(prefers-reduced-motion: reduce)").matches,Hi={concrete:{repeat:1,ns:.9,tint:16777215,edge:14605526,name:"Concrete lining"},brick:{repeat:2,ns:1,tint:12872010,edge:12872010,name:"Brick lining"},stone:{repeat:1.2,ns:1.3,tint:14208432,edge:14208432,name:"Stone pitching"}}[ct.lined?ct.lining:""];Hi&&_e.concrete.color.set(Hi.tint);var Gi=!!ct.scour,bn=xe.half(0);if(Gi){let n=ct.inner.y.length/2;for(let[t,e]of[[0,n],[n,2*n]])cr(Ja(ct.inner.y.slice(t,e),ct.inner.z.slice(t,e),4,4),_e.soil).userData.part="canal"}else cr(Ja(ct.inner.y,ct.inner.z,ct.lined?3:4,ct.lined?3:4),ct.lined?_e.concrete:_e.soil).userData.part="canal";for(let n of[-1,1]){let t=ct.road.map(s=>n*s).sort((s,r)=>s-r);cr(Ja(t,[ct.bank,ct.bank],5,4),_e.road).userData.part="road";let e=ct.outer.y.map(s=>n*s),i=ct.outer.z.slice();n<0&&(e.reverse(),i.reverse()),cr(Ja(e,i,6,6),_e.grass).userData.part="ground"}{let n=_e.grass.clone();n.map=_e.grass.map.clone(),n.normalMap=_e.grass.normalMap.clone(),Bo(n,{plots:!0,turf:!0});let t=4e3,e=4e3;n.map.repeat.set(e/6,t/6),n.normalMap.repeat.set(e/6,t/6),tl("grass",[_e.grass,n],1.6,1.2);for(let r of[-1,1]){let o=new ue(new Tn(e,t),n);o.rotation.x=-Math.PI/2,o.position.set(e/2,ct.ground*en-.04,r*(Ph+ct.far-6+t/2)),o.receiveShadow=!0,o.userData.part="ground",Ee.add(o)}let i=new ue(new Tn(e-ps,t),n);i.rotation.x=-Math.PI/2,i.position.set((e+ps)/2,ct.ground*en-.05,0),Ee.add(i);let s=new ue(new Tn(t,40),new kn({color:$a}));s.rotation.y=-Math.PI/2,s.position.set(ps-1,ct.ground*en-20.05,0),Ee.add(s)}tl("soil",[_e.soil],1.3,1.1);tl("earth",[_e.strata],.7,1.2);tl("road",[_e.road],1.5,1.2);Hi&&tl(ct.lining,[_e.concrete],Hi.repeat,Hi.ns);var W_={value:0},Ih=new Ke;Ee.add(Ih);{let n=1+Math.floor(Math.random()*1e6);try{n=+(sessionStorage.getItem("canalsmart-land")||n),sessionStorage.setItem("canalsmart-land",n)}catch{}let t=n%89,e=(x,p,m)=>Sn(x/m+t,(p+500)/m,997,5,3),i=()=>(n=n*16807%2147483647,n/2147483647),s=ct.outer.y,r=ct.outer.z,o=s[r.findIndex((x,p)=>r.slice(p).every(m=>Math.abs(m-ct.ground)<.01))]??s[0],a=x=>{for(let p=0;p<s.length-1;p++)if(x>=s[p]&&x<=s[p+1])return r[p]+(r[p+1]-r[p])*(x-s[p])/Math.max(1e-6,s[p+1]-s[p]);return ct.ground},l=[],c=(x,p,m)=>{let[b,v,y]=me(x,p,a(Math.abs(p))),C=.85+.35*i();l.push({x:b,y:v,z:y,size:m,wide:.8+.5*i(),lean:.22*(i()-.5),kind:i()<.45?0:i()<.72?1:2,tint:[C*(1.2+.2*i()),C*1.22,C]})},h=Math.max(o,ct.road[1]+2.5)+1.2,u=()=>3.2+10.5*Math.pow(i(),1.25);for(let x of[-1,1])for(let p=(x>0?5:Mn*1.5)+6*i();p<1300;){let m=i()<.36?2+(i()*3|0):1;for(let b=0;b<m;b++)c(p+(b?7*i()-2:0),x*(h+9*Math.pow(i(),1.5)+(b?3*i():0)),u());p+=5+12*i()+p*.012+(i()<.2?14+26*i():0)}for(let x=0;x<320;x++){let p=i()<.5?-1:1,m=ct.far+25+900*Math.pow(i(),1.6),b=p<0&&m<260?260+900*i():-120+1500*i(),v=i()<.6?Math.round(m/41)*41+3*i():m;c(b,p*v,u()+1.5)}Ih.add(p_(l,zh));let f=[],d=(x,p,m,b,v)=>{let y=me(x,p,m),C=i()<.5*lr((e(x+300,p,11)-.42)*4),T=.75+.5*i();f.push({x:y[0],y:y[1],z:y[2],size:b,kind:v,tall:.8+.6*i(),turn:i()*Math.PI,tint:C?[2*T,1.75*T,.95*T]:[1.45*T,1.62*T,.74*T]})},g=Math.min(s[s.length-1],o+16);for(let x=0,p=0;x<11e3&&p<6e4;p++){let m=s[0]+i()*(g-s[0]),b=i()<.5?-1:1,v=.25+150*Math.pow(i(),1.8),y=e(v,b*m,5),C=i();i()>Math.pow(lr((y-.28)*2.4),1.4)||(d(v,b*m,a(m),(.16+.22*i())*(.7+.9*y),C<.3?0:C<.55?1:C<.76?2:C<.84?3:C<.92?4:5),x++)}for(let x=0;x<260;x++){let p=o-1.5+9*Math.pow(i(),2);d(.6+170*i(),(i()<.5?-1:1)*p,a(p),.3+.9*i(),i()<.5?6:7)}for(let x=0;x<1200;x++)d(.2+150*Math.pow(i(),1.8),(i()<.5?-1:1)*(ct.road[1]-.9*Math.pow(i(),2)),ae,.08+.26*Math.pow(i(),1.5),[0,1,2,5][i()*4|0]);Ih.add(m_(f,W_))}var X_=kR(),XR=0,Lo=a_(26,.6,u_(XR)),qR=.16,No=Array.from({length:5},()=>new D(0,0,-1)),YR=0,$R=(n,t)=>{No[YR++%No.length].set(n,t,.01)},Eh=[28,500],Eo=Hp(Eh[0]),rm=new Vt,Co=32,Po=16,ci={uTime:{value:0},uRipple:{value:Lo.map(()=>new le)},uRing:{value:No},uKd:{value:new D},uMurk:{value:rm},uHalf:{value:xe.half(ae)},uLevel:{value:0},uBankTop:{value:0},uBed:{value:new Float32Array(Co)},uCarry:{value:new Float32Array(Po)},uStir:{value:0},uMirror:{value:Ro.texture},uMirrorAt:{value:Ro.matrix},uMirrorSize:{value:Ro.size},uWaves:{value:X_},...Bh.uniforms};function ZR(n){for(let t=0;t<Co;t++){let e=ci.uHalf.value*t/(Co-1);ci.uBed.value[t]=e<=bn?n>.002?n:-Jn(12,e):Math.max(n,el(e))}}function KR(){let n=xe.half(Math.min(Dn(8),ae));for(let t=0;t<Po;t++)ci.uCarry.value[t]=Do(8,n*t/(Po-1));ci.uStir.value=Math.min(.5,2.2*nn.uStar)}var Zp=-1;function JR(n){sm.value=hr(n)*en,ci.uLevel.value=hr(n),ci.uBankTop.value=Math.max(0,ae-n)*en,!(Math.abs(be.muddy-Zp)<.004)&&(Zp=be.muddy,Object.assign(Eo,Hp(Eh[0]*Math.pow(Eh[1]/Eh[0],Zp))),om.color.setRGB(...Eo.albedo),q_.color.setRGB(...Eo.albedo).multiplyScalar(.9),rm.setRGB(...Eo.albedo).multiplyScalar(1.1),ci.uKd.value.set(...Eo.kd))}var om=new Rn({color:4868656,roughness:.1,transparent:!0,side:Ce,normalMap:X_});om.onBeforeCompile=n=>{Object.assign(n.uniforms,ci),n.vertexShader=`varying vec2 vChannel; varying float vAcross; varying vec3 vAt;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vChannel = uv * 6.0; vAcross = float(gl_VertexID % ${ja.length}) / ${(ja.length-1)/2}.0 - 1.0; vAt = position;`),n.fragmentShader=`varying vec2 vChannel; varying float vAcross; varying vec3 vAt;
    uniform float uTime, uHalf, uLevel, uStir, uBankTop, uBed[${Co}], uCarry[${Po}];
    uniform vec4 uRipple[${Lo.length}]; uniform vec3 uRing[${No.length}], uKd, uMurk;
    uniform sampler2D uMirror, uWaves; uniform mat4 uMirrorAt; uniform vec2 uMirrorSize;
    ${Xp}
    float wn2(vec2 p) { return texture2D(uWaves, p).z; }
    vec2 tilt(vec2 p) { vec3 n = texture2D(uWaves, p).xyz * 2.0 - 1.0; return n.xy / max(n.z, 0.2); }
    float bedUnder(float lat) {
      if (abs(lat) > uHalf + 0.1) return mix(${ae.toFixed(3)}, ${ct.ground.toFixed(3)}, smoothstep(${ct.outer.y[0].toFixed(2)}, ${(ct.outer.y[0]+Math.max(.5,1.5*(ae-ct.ground))).toFixed(2)}, abs(lat)));   // flood water on the land
      float x = clamp(abs(lat) / uHalf, 0.0, 1.0) * ${(Co-1).toFixed(1)}; int i = min(int(x), ${Co-2}); return mix(uBed[i], uBed[i + 1], x - float(i)); }
    float speedOver(float f) { float x = clamp(abs(f), 0.0, 1.0) * ${(Po-1).toFixed(1)}; int i = min(int(x), ${Po-2}); return mix(uCarry[i], uCarry[i + 1], x - float(i)); }
    float fresnel(float c, float n) {                   // unpolarised light, exact
      float g = n * n - 1.0 + c * c; if (g < 0.0) return 1.0; g = sqrt(g);
      float a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b);
    }
    vec2 slope = vec2(0.0); float rough2 = 0.0004;
    `+n.fragmentShader.replace("#include <normal_fragment_maps>",`
      float away = length(cameraPosition - vAt);
      float gust = 0.55 + 0.9 * smoothstep(0.35, 0.65, wn2(vChannel * 0.021 - vec2(uTime * 0.012, 0.0)) * 3.0 - 2.05 + 0.0);
      for (int i = 0; i < ${Lo.length}; i++) {
        float ph = dot(uRipple[i].xy, vChannel) + uRipple[i].w;
        float seen = 1.0 - smoothstep(0.7, 2.4, length(fwidth(uRipple[i].xy * vChannel)));   // finer than a pixel: it becomes roughness
        slope += gust * seen * uRipple[i].z * cos(ph) * normalize(uRipple[i].xy);
        rough2 += (1.0 - seen * seen) * 0.5 * uRipple[i].z * uRipple[i].z * gust * gust;
      }
      // Marks of the turbulence below, carried at the speed of their own lane: fast in the middle, slow at the banks.
      float u = speedOver(vAcross), grain = uTime / 5.0 + wn2(vChannel * 0.05);
      for (int i = 0; i < 2; i++) {
        float age = fract(grain + 0.5 * float(i)), w = 1.0 - abs(2.0 * age - 1.0);
        vec2 p = vChannel - vec2(u * (age - 0.5) * 5.0, 0.0) + 7.3 * float(i) + 3.1 * floor(grain + 0.5 * float(i));
        float near = 1.0 - smoothstep(18.0, 90.0, away);
        slope += w * uStir * (0.12 * tilt(mat2(0.8, 0.6, -0.6, 0.8) * p / 7.0) + 0.45 * near * tilt(mat2(0.6, 0.8, -0.8, 0.6) * p / 2.3));
        rough2 += w * (1.0 - near) * 0.02 * uStir * uStir;
      }
      for (int i = 0; i < ${No.length}; i++) {
        float age = uRing[i].z;
        if (age < 0.0) continue;
        vec2 off = vChannel - uRing[i].xy; float r = length(off) + 0.02;
        float ka = 9.81 * age * age / (4.0 * r * r) * ${qR.toFixed(2)}, ph = 9.81 * age * age / (4.0 * r);
        float seen = 1.0 - smoothstep(0.8, 2.6, fwidth(ph));
        slope -= seen * 1.1 * ka * exp(1.0 - ka) * cos(ph) * exp(-age * 0.45) / (1.0 + 0.5 * r) * off / r;
      }
      vec3 wNormal = normalize(vec3(-slope.x, 1.0, -slope.y)), wView = normalize(cameraPosition - vAt);
      normal = normalize((viewMatrix * vec4(wNormal, 0.0)).xyz);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = 0.1;").replace("#include <lights_physical_fragment>",`roughnessFactor = pow(rough2, 0.25);
#include <lights_physical_fragment>
  material.specularColor = vec3(0.02);`).replace("#include <opaque_fragment>",`
      if (cameraPosition.y > vAt.y) {
        // The slope that faces away from the eye is hidden behind its own ripple.
        float cosV = max(dot(wNormal, wView), 0.02), F = 0.0; vec3 seen = vec3(0.0);
        float spread = sqrt(rough2), tot = 0.0; vec2 toEye = normalize(wView.xz + 1e-5);
        for (int i = -2; i <= 2; i++) {                // facets too small to draw smear the image towards the eye
          float k = 0.75 * float(i), w = exp(-0.5 * k * k); vec3 n = normalize(wNormal + vec3(toEye.x, 0.0, toEye.y) * k * spread);
          float c = dot(n, wView); w *= max(c, 0.0); if (w <= 0.0) continue;
          vec3 R = reflect(-wView, n); R.y = max(abs(R.y), 0.004);
          
          float side = (uHalf - sign(R.z) * vChannel.y) / max(abs(R.z), 1e-3);         // the ray meets the bank, or passes over it
          float reach = side > 0.0 && R.y * side < uBankTop ? side : max(side, 25.0);
          vec4 q = uMirrorAt * vec4(vAt + R * reach, 1.0); vec2 at = q.xy / q.w * 0.5 + 0.5;
          float f = fresnel(c, 1.333), edge = q.w > 0.0 ? smoothstep(0.0, 0.03, min(at.y, 1.0 - at.y)) : 0.0; at.x = clamp(at.x, 0.004, 0.996);
          vec3 image = mix(skyLight(R), textureLod(uMirror, at, log2(1.0 + spread * uMirrorSize.y * 0.45)).rgb, edge);
          seen += w * f * image; F += w * f; tot += w;
        }
        if (tot > 0.0) { seen /= tot; F /= tot; }
        // Bent ray down to the bed (Snell).
        vec3 T = refract(-wView, wNormal, 1.0 / 1.333); float lat = vChannel.y, deep = max(uLevel - bedUnder(lat), 0.0), run = -T.z / T.y;
        for (int i = 0; i < 4; i++) deep = 0.5 * deep + 0.5 * max(uLevel - bedUnder(lat + run * deep), 0.0);
        vec3 through = exp(-uKd * deep * (1.0 + 1.0 / max(-T.y, 0.3))); float clear = (1.0 - F) * dot(through, vec3(0.3, 0.6, 0.1));
        vec3 body = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) * (1.0 - through) * (1.0 - F);
        diffuseColor.a = max(1.0 - clear, 0.02);
        outgoingLight = (body + seen + reflectedLight.directSpecular) / diffuseColor.a;
      } else {                                         // from below: the sky within Snell's window, a mirror outside it
        vec3 d = -wView, n = -wNormal; float c = dot(wView, n), k = 1.0 - 1.777 * (1.0 - c * c); vec3 up = uMurk * 0.8;
        if (k > 0.0) { float ct = sqrt(k), f = fresnel(ct, 1.333); up = mix(skyLight(normalize(1.333 * d + (1.333 * c - ct) * n)), up, f); }
        outgoingLight = up; diffuseColor.a = 1.0;
      }
      #include <opaque_fragment>`)};var q_=new ac({color:16777215,transparent:!0,opacity:.86,roughness:.12,side:Ce,depthWrite:!1}),Uo=cr(new ce,om,!0,!1);Uo.userData.part="water";var wh=cr(new ce,_e.silt);wh.userData.part="silt";var Wi=new Ke;Ee.add(Wi);var Vh=(n,t,e)=>{let i=new ue(n,t);return i.userData.part=e,Wi.add(i),i},T_=Vh(new ce,q_,"water"),A_=Vh(new ce,_e.silt,"silt"),Y_=Vh(Fh(ct.face.y,ct.face.top,ct.face.bot,2.5),_e.strata,"earth");Y_.receiveShadow=!0;var am=(n,t,e,i)=>{let s=new ce().setFromPoints(n.map((o,a)=>new D(...me(-.02,o,t[a])))),r=new jl(s,i?new lc({color:e,dashSize:.3,gapSize:.18}):new Gr({color:e}));return i&&r.computeLineDistances(),Wi.add(r),r},R_=am(ct.inner.y,ct.inner.z,Hi?Hi.edge:3877402,!1);{let n=xe.half(ct.D);am([-n,n],[ct.D,ct.D],16777215,!0)}function wo(n,t){n.geometry.dispose(),n.geometry=t}function C_(n,t,e){let i=Array.from({length:e},(r,o)=>n+(t-n)*o/(e-1));n<0&&t>0&&i.push(0,1e-4),i.sort((r,o)=>r-o),e=i.length;let s=i.map(xe.half);return Fh([...s.map(r=>-r).reverse(),...s],new Array(2*e).fill(t),[...i.slice().reverse(),...i],1)}var rr=i_({model:xe,S:ct.S,length:z_,maxDepth:3*ae}),ui=160,ja=[-1,-.5,0,.5,1],Kp=30,kh=2.3,fi=Array.from({length:ui+1},(n,t)=>ps*Math.pow(t/ui,kh)),li=new Float64Array(fi.length).fill(-1);{let n=[],t=ja.length,e=fi.length*t,i=new Float32Array(e*3);for(let r=0;r<ui;r++)for(let o=0;o<t-1;o++){let a=r*t+o,l=a+t;n.push(a,l,a+1,a+1,l,l+1)}for(let r=0;r<e;r++)i[3*r+1]=1;let s=Uo.geometry;s.setIndex(n),s.setAttribute("position",new De(new Float32Array(e*3),3)),s.setAttribute("normal",new De(i,3)),s.setAttribute("uv",new De(new Float32Array(e*2),2)),Uo.frustumCulled=!1}var Qt=null,or=new Float64Array(fi.length),Th=new Float64Array(fi.length),jR=(n,t)=>{let e=ui*Math.pow(Math.max(0,Math.min(1,t/ps)),1/kh),i=Math.min(ui-1,Math.floor(e));return n[i]+(n[i+1]-n[i])*(e-i)},Dh=n=>Gi?jR(or,n):0;var Io=Array.from({length:ze+1},(n,t)=>bn*Math.sin(Math.PI/2*t/ze)),lm=2*ze+1,ms=fi.map(()=>new Float64Array(ze+1)),Jp=(n,t)=>{let e=ui*Math.pow(Math.max(0,Math.min(1,n/ps)),1/kh),i=Math.min(ui-1,Math.floor(e));return ms[i][t]+(ms[i+1][t]-ms[i][t])*(e-i)},Jn=(n,t)=>{let e=Math.abs(t);if(!Gi||e>=bn)return 0;let i=ze*Math.asin(e/bn)*2/Math.PI,s=Math.min(ze-1,Math.floor(i));return Jp(n,s)+(Jp(n,s+1)-Jp(n,s))*(i-s)},sr=Gi?cr(new ce,_e.soil):null,Lh=new Ke;Ee.add(Lh);var Nh=null;if(Gi){sr.userData.part="bed",sr.frustumCulled=!1,sr.castShadow=!1;let n=lm,t=fi.length*n,e=[];for(let s=0;s<ui;s++)for(let r=0;r<n-1;r++){let o=s*n+r,a=o+n;e.push(o,a,o+1,o+1,a,a+1)}sr.geometry.setIndex(e);for(let[s,r]of[["position",3],["uv",2]])sr.geometry.setAttribute(s,new De(new Float32Array(t*r),r));$_();let i=new Rn({color:15131350,roughness:.85});for(let s of[.57,200,400,600]){let r=new ue(new Ps(1.2,1.5*en,1),i),o=me(s,0,-.75);r.position.set(...o),r.receiveShadow=r.castShadow=!0,r.userData.part="bar",Lh.add(r)}for(let s of Lh.children)s.visible=!1;Nh=am([-bn,bn],[0,0],16765562,!0),Nh.visible=!1}function $_(){let{position:n,uv:t}=sr.geometry.attributes,e=lm;fi.forEach((i,s)=>{ms[s].set(Qt?Qt.across.at(or[s]):ms[s].map(r=>or[s]>5e-4?r:0));for(let r=0;r<e;r++){let o=Math.abs(r-ze),a=Math.sign(r-ze)*Io[o];n.setXYZ(s*e+r,...me(i,a,-ms[s][o])),t.setXY(s*e+r,i/4,a/4)}}),n.needsUpdate=t.needsUpdate=!0,sr.geometry.computeVertexNormals()}function QR(n){if(!Gi)return!1;let t=!1;fi.forEach((u,f)=>{let d=Qt?Ye(Qt.run,Qt.shot,u):0,g=Qt?d-Ye(Qt.run,Qt.shot,u,"depth")+Qt.h:0;Math.abs(d-or[f])>5e-4&&(or[f]+=(d-or[f])*n,t=!0),Math.abs(g-Th[f])>5e-4&&(Th[f]+=(g-Th[f])*n)}),Nh.visible=!!Qt&&or[0]>.004;for(let u of Lh.children)u.visible=Nh.visible;if(!t)return!1;$_(),zh();let e=Array.from({length:lm},(u,f)=>Math.sign(f-ze)*Io[Math.abs(f-ze)]),i=e.map((u,f)=>-ms[0][Math.abs(f-ze)]),s=ct.face.y.slice(),r=ct.face.top.slice(),o=ct.face.bot.slice(),a=s.findIndex((u,f)=>Math.abs(u+bn)<1e-6&&Math.abs(r[f])<1e-6)+1;s.splice(a,0,...e),r.splice(a,0,...i),o.splice(a,0,...e.map(()=>o[0])),wo(Y_,Fh(s,r,o,2.5));let l=ct.inner.y.length/2,c=ct.inner.y.slice(),h=ct.inner.z.slice();return c.splice(l,0,...e),h.splice(l,0,...i),R_.geometry.dispose(),R_.geometry=new ce().setFromPoints(c.map((u,f)=>new D(...me(-.02,u,h[f])))),!0}var hr=n=>n>ae?ae+.06:n;function tC(n){let t=!1;if(fi.forEach((r,o)=>{let a=rr.levelAt(r)-Th[o],l=li[o]<0?a:li[o]+(a-li[o])*n;Math.abs(l-li[o])>1e-5&&(li[o]=l,t=!0)}),!t)return;let{position:e,uv:i}=Uo.geometry.attributes,s=ja.length;fi.forEach((r,o)=>{let a=hr(li[o]),l=li[o]>ae?ct.far:xe.half(a);ja.forEach((c,h)=>{e.setXYZ(o*s+h,...me(r,c*l,a)),i.setXY(o*s+h,r/6,c*l/6)})}),e.needsUpdate=i.needsUpdate=!0}var Dn=n=>{let t=ui*Math.pow(Math.max(0,Math.min(1,n/ps)),1/kh),e=Math.min(ui-1,Math.floor(t));return li[e]+(li[e+1]-li[e])*(t-e)},nn=null,cn=null,Hh=Vh(new ce,new kn({vertexColors:!0,side:Ce,fog:!1}),"water");Hh.visible=!1;Hh.position.x=-.015;var P_=[932679,1539727,6271933,15919826].map(n=>new Vt(n));function Z_(n,t){let e=[],i=[],s=[],a=new Vt,l=Math.min(t,ae),c=Gi&&Dh(0)>5e-4,h=xe.half(l);for(let f=0;f<=16;f++){let d=n.silt+(l-n.silt)*f/16,g=xe.half(d);for(let x=0;x<=40;x++){let p=(c?h:g)*(2*x/40-1),m=c?el(p)-Jn(0,p):0,b=c?m+(l-m)*f/16:d,v=3*lr(nn.u(p,b)/nn.max),y=Math.min(2,Math.floor(v));if(e.push(...me(0,p,b)),Oh.undo(a.lerpColors(P_[y],P_[y+1],v-y)),i.push(a.r,a.g,a.b),f<16&&x<40){let C=f*41+x;s.push(C,C+1,C+40+1,C+1,C+40+2,C+40+1)}}}let u=new ce;u.setIndex(s),u.setAttribute("position",new ie(e,3)),u.setAttribute("color",new ie(i,3)),wo(Hh,u)}var Ah=!1,eC=document.getElementById("legend");function nC(n){if((!cn||n!==cn.of)&&Number.isFinite(n.wl)){let t=Qt?Ye(Qt.run,Qt.shot,0):0,e=n.wl-(Qt?t-Ye(Qt.run,Qt.shot,0,"depth")+Qt.h:0),i=Qt?Ye(Qt.run,Qt.shot,0,"depth")/Qt.h:1,s=Qt?Qt.across.at(t):null,r=!s||s[0]<5e-4?xe:{half:o=>{if(o>=0)return xe.half(o);let a=0;for(;a<ze&&s[a+1]>-o;)a++;return a>=ze?bn:Io[a]+(Io[a+1]-Io[a])*lr((s[a]+o)/Math.max(1e-9,s[a]-s[a+1]))}};cn={...n,wl:e,silt:n.silt-(s?s[0]:0),V:n.V/i,deeper:i,of:n},nn=s_(r,{wl:e,silt:cn.silt,V:cn.V,R:n.R*i,S:ct.S*Math.pow(i,-10/3)}),Ah&&Z_(cn,e),document.getElementById("legend-max").textContent=`${nn.max.toFixed(2)} m/s`}Hh.visible=Ah&&!!nn,eC.style.display=Ah&&Wi.visible?"block":"none"}var cm=(n,t,e)=>nn?nn.u(t,e)*Math.max(0,rr.velocityAt(n))/cn.of.V*cn.deeper/(Qt?Ye(Qt.run,Qt.shot,n,"depth")/Qt.h:1):0,Do=(n,t)=>cm(n,t,Math.min(Dn(n),cn?cn.wl:0)),be={silt:-1,wl:-1,muddy:0},K_=n=>be.silt>.002?be.silt:-Jn(n,0);function iC(n,t,e){if(Math.abs(n-be.silt)>5e-4&&(wh.visible=A_.visible=n>.002,wh.visible)){let s=xe.half(n);zh(),wo(wh,Ja([-s,s],[n,n],3,3)),wo(A_,C_(0,n,16))}if(e||Math.abs(t-be.wl)>5e-4||Math.abs(n-be.silt)>5e-4){let s=Math.max(n+.001,Math.min(t,ae));if(n>.002||Dh(0)<5e-4)wo(T_,C_(n,s,24));else{let r=Array.from({length:12},(h,u)=>s*u/11),o=[...Io.slice(0,-1),...r.map(xe.half)],a=[...ms[0].slice(0,-1)].map(h=>-h).concat(r),l=[...o.slice(1).map(h=>-h).reverse(),...o],c=[...a.slice(1).reverse(),...a];wo(T_,Fh(l,l.map(()=>s),c,1))}}let i=be.silt;be.silt=n,(e||Math.abs(n-i)>5e-4)&&ZR(n),be.wl=t}function sC(){let n=new ua;return n.moveTo(-.05,0),n.quadraticCurveTo(0,.034,.05,0),n.quadraticCurveTo(0,-.034,-.05,0),new oc(n,8).rotateX(-Math.PI/2)}var J_=220,Fo=new Pi(sC(),new Rn({color:16777215,roughness:.9,side:Ce}),J_),rC=Array.from({length:J_},(n,t)=>{let e=t%3===0;return Fo.setColorAt(t,new Vt(e?[8018474,6056748,9071157][t%9/3|0]:14279388)),{s:Math.random()*Mn*1.6,f:1.8*Math.random()-.9,a:Math.random()*6.3,k:e?1+Math.random():.4+Math.random()*.5}});Fo.frustumCulled=!1;Ee.add(Fo);var bo=new we;function oC(n){rC.forEach((t,e)=>{let i=Dn(t.s),s=i>ae?ct.road[0]:xe.half(i);t.s=(t.s+n*Do(t.s,t.f*s))%(Mn*1.6),bo.position.set(...me(t.s,t.f*s,hr(i))),bo.position.y+=.012,bo.rotation.y=t.a,bo.scale.set(t.k*1.5,1,t.k),bo.updateMatrix(),Fo.setMatrixAt(e,bo.matrix)}),Fo.instanceMatrix.needsUpdate=!0}var j_=3600,Q_=26,aC=ct.dmm?r_(ct.dmm):0,lC=Array.from({length:j_},()=>({s:Math.random()*Q_,f:1.9*Math.random()-.95,z:Math.random()})),cC=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.arc(16,16,14,0,7),t.fill(),new Ds(n)})(),hm=new ce;hm.setAttribute("position",new De(new Float32Array(j_*3),3));var Gh=new Ql(hm,new ca({color:14263654,size:.03,sizeAttenuation:!0,map:cC,alphaTest:.5}));Gh.frustumCulled=!1;Gh.visible=!!ct.dmm;Ee.add(Gh);var jp=!1;function hC(n){if(!nn||!ct.dmm)return;let t=jp?1:150,e=jp?n:.15;jp=!0;let i=hm.attributes.position,s=xe.half(Math.max(0,be.silt));lC.forEach((r,o)=>{let a=Math.min(Dn(r.s),ae),l=r.f*xe.half(a),c=Math.abs(l)<=s?be.silt>.002?be.silt:-Jn(r.s,l):Math.max(be.silt,el(l)),h=Math.max(.02,a-c),u=r.z*h;if(e>0)for(let f=0;f<t;f++)u=o_(u,h,aC,nn.uStar,e);r.z=u/h,n>0&&(r.s=(r.s+n*cm(r.s,l,c+u))%Q_,r.f=Math.max(-.97,Math.min(.97,r.f+kp()*Math.sqrt(.3*h*nn.uStar*n)/xe.half(a)))),i.setXYZ(o,...me(r.s,l,c+u))}),i.needsUpdate=!0}var Pe=new Ve(40,V_/k_,.2,5200),To=2*(ct.road[1]+6),Fe=new yc(Pe,Se.domElement);Fe.maxPolarAngle=Math.PI*.49;Fe.enableDamping=!0;Fe.minDistance=1.5;Fe.maxDistance=To*4;Fe.enableZoom=!1;Se.domElement.addEventListener("pointerdown",()=>{Fe.enableZoom=!0});Se.domElement.addEventListener("pointerleave",()=>{Fe.enableZoom=!1});var Za=()=>Math.max(1,1.5/Pe.aspect),ai=(n,t,e)=>new D(n,t,e),Wh={overview:()=>[ai(-To*.55*Za(),To*.27*Za()+ae*en,-To*.72*Za()),ai(Mn*.3,ct.D*en*.15,0)],section:()=>{let[,n]=Ao(0);return[ai(-(ct.road[0]*2+3)*1.15*Za(),ae*en*1.6,n),ai(0,ae*en*.35,n)]},bank:()=>{let n=(ct.road[0]+ct.road[1])/2,t=me(4,-n,ae),e=me(24,0,ct.D*.6);return[ai(t[0],t[1]+1.7,t[2]),ai(...e)]},top:()=>[ai(Mn*.35-.1,To*1.5*Za(),Ao(Mn*.35)[1]),ai(Mn*.35,0,Ao(Mn*.35)[1])]};Wh.under=()=>{let n=Math.min(Dn(2),ae),t=K_(6),e=t+.5*(n-t),i=Qt?me(9,.28*bn,e):me(1.5,0,e),s=Qt?me(.6,0,t+.35*(n-t)):me(12,0,e-.12*(n-t));return[ai(...i),ai(...s)]};var tn=null,im=null,Ka=!1,zi=6;function uC(n){if(Ka=n==="ride",Fe.enabled=!Ka,im?.stop(),Ka){tn=null,zi=6;return}let[t,e]=Wh[n]();if(ki){Pe.position.copy(t),Fe.target.copy(e);return}tn=null;let i=Fe.target.clone(),s=new Ii().setFromVector3(Pe.position.clone().sub(i)),r=new Ii().setFromVector3(t.clone().sub(e)),o=Math.atan2(Math.sin(r.theta-s.theta),Math.cos(r.theta-s.theta)),a=new Ii;im=Ae(0,1,{type:"spring",bounce:0,visualDuration:.9,onUpdate:l=>{a.set(s.radius*Math.pow(r.radius/s.radius,l),ar(s.phi,r.phi,l),s.theta+o*l),Fe.target.lerpVectors(i,e,l),Pe.position.setFromSpherical(a).add(Fe.target)}})}{let[n,t]=Wh.overview();Pe.position.copy(n),Fe.target.copy(t),Fe.update()}var tv=!1;try{tv=!!sessionStorage.getItem("canalsmart-opened"),sessionStorage.setItem("canalsmart-opened",1)}catch{}if(!ki&&!tv){let[n,t]=Wh.overview();Pe.position.set(n.x*1.5,n.y*2.1,n.z*1.5),tn={p0:Pe.position.clone(),t0:t.clone(),p:n,t,k:0,time:3}}Fe.addEventListener("start",()=>{tn=null,im?.stop()});var ds={from:6,to:16,coef:.85},ur=new Ke;ur.visible=!1;Ee.add(ur);var ev=Math.max(.16,To*.009),um=new ue(new Wr(ev,24,16),new Rn({color:14705946,roughness:.5}));um.castShadow=!0;ur.add(um);var ln=h_(ev),Xh=new Ke;Xh.visible=!1;Ee.add(Xh);for(let n of[ds.from,ds.to])for(let t of[-1,1])for(let e=0;e<6;e++){let i=new ue(new rc(.05,.05,.35,10),new Rn({color:e%2?16053488:12592925})),s=me(n,t*(ct.road[0]+.3),ae);i.position.set(s[0],s[1]+.175+e*.35,s[2]),i.castShadow=!0,Xh.add(i)}var fs=null;function fC(){ln.release(1.5,Dn(1.5)+1.6),fs={time:0,done:!1},ur.visible=Xh.visible=!0}function dC(n){if(!fs)return;let t=ln.s,e=hr(Dn(ln.s)),i=e+c_(Lo,ln.s,0);ln.step(n,i,Do(ln.s,0));let[s,r,o]=me(ln.s,0,e);if(ur.position.set(s,r+ln.z-e,o),um.rotation.z=-(ln.s-1.5)*.4,!fs.done&&ln.s>ds.from){let a=Math.max(t,ds.from),l=Math.min(ln.s,ds.to);fs.time+=n*(l-a)/Math.max(1e-9,ln.s-t),fs.done=ln.s>=ds.to,Qa.floatReading(fs.time,l-ds.from,fs.done,ds,rr.velocityAt(10))}ln.s>Mn*1.5&&(fs=null,ur.visible=!1)}var I_=new uc,Rh=document.getElementById("pin"),vn=null,Ch=null,Vi=n=>n.toFixed(2)+" m";function nv(n){let t=n.x;for(let s=0;s<6;s++){let[,r,o,a]=Ao(t);t=n.x-(n.z-r)/a*o}let[,e,,i]=Ao(t);return{s:t,lat:(n.z-e)/i,z:n.y/en}}function el(n){let t=Math.abs(n),e=0,i=ae;if(xe.half(0)>=t)return 0;for(let s=0;s<30;s++){let r=(e+i)/2;xe.half(r)<t?e=r:i=r}return i}function pC(n,t,e){let i=Qa.current(),s=`${Vi(Math.abs(t))} from centre`,r=el(t)-Jn(0,t),o=Math.max(r,i.silt||-1e3);switch(n){case"water":return i.overtopping&&Math.abs(t)>ct.road[0]?["Flood water","Canal has spilled over its bank"]:[`${cm(0,t,Math.min(e,cn?cn.wl:e)).toFixed(2)} m/s here`,`Water depth ${Vi(Math.max(0,Dn(0)-o))}, ${s}`];case"silt":return[`Silt ${(100*Math.max(0,i.silt-r)).toFixed(0)} cm thick`,s];case"canal":return[Hi?Hi.name:"Earth side slope",`${Vi(e)} above bed, ${s}`];case"bed":return Jn(vn?vn.s:0,t)>.004?[`Bed scoured ${(100*Jn(vn?vn.s:0,t)).toFixed(0)} cm here`,`Below the design bed level, ${s}`]:["Canal bed",`At the design bed level, ${s}`];case"bar":return["Bed bar","Its top marks the design bed level"];case"road":return["Service road",`Bank top ${Vi(ae)} above bed`];case"earth":return["Soil below the canal",e>=0?`${Vi(e)} above bed level`:`${Vi(-e)} below bed level`];default:return["Natural ground",`${Vi(ct.ground)} above canal bed`]}}Se.domElement.addEventListener("pointerdown",n=>{Ch=[n.clientX,n.clientY]});Se.domElement.addEventListener("pointerup",n=>{if(!Ch||Math.hypot(n.clientX-Ch[0],n.clientY-Ch[1])>5)return;let t=Se.domElement.getBoundingClientRect();I_.setFromCamera(new dt(2*(n.clientX-t.left)/t.width-1,1-2*(n.clientY-t.top)/t.height),Pe);let e=I_.intersectObjects(Ee.children,!0).find(o=>o.object.userData.part&&o.object.visible&&(Wi.visible||o.object.parent!==Wi));if(!e){vn=null;return}let{s:i,lat:s,z:r}=nv(e.point);e.object===Uo&&!ki&&$R(i,s),vn={point:e.point.clone(),part:e.object.userData.part,s:i,lat:s,z:r},ki||Ae(Rh.children,{opacity:[0,1],scale:[.8,1]},{type:"spring",bounce:.35,visualDuration:.25})});var Uh=n=>{let t=n.clone().project(Pe);return{x:(t.x+1)/2*Ln.clientWidth,y:(1-t.y)/2*Ln.clientHeight,ok:t.z<1}};function So(n,t,e){let i=e?Uh(t):null,s=i&&i.ok&&i.x>0&&i.x<Ln.clientWidth&&i.y>0&&i.y<Ln.clientHeight;n.style.display=s?"block":"none",s&&(n.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`)}var D_=document.getElementById("tag-wl"),mC=document.getElementById("tag-fsl"),L_=document.getElementById("tag-silt"),N_=document.getElementById("tag-bar"),U_=document.getElementById("tag-dug"),Qa=n_({C:ct,model:xe,goTo:uC,dropFloat:fC,setField:n=>{Ah=n,n&&nn&&Z_(cn,cn.wl)},setCutaway:n=>{Wi.visible=n}}),gC=f_({host:Ln,reduced:ki,model:xe,top:ae*1.12,maxSilt:ct.D*.7,screen:(n,t)=>Uh(new D(...me(-.05,n,t))),set:Qa.set,state:()=>Qa.current()}),Qp=document.getElementById("wave"),bh=0;function iv(n){ki||(W_.value+=n);let t=Qa.tick(n),e=ki?1:1-Math.exp(-n*9),i=be.wl<0;rr.setBed(t.silt,t.n),rr.setGate(t.Q,i||ki),rr.isSettled()?(bh=0,Qp.style.display="none"):(rr.step(n*Kp),bh+=n*Kp,Qp.style.display="block",Qp.textContent=`Gate wave: ${Math.floor(bh/60)} min ${Math.floor(bh%60)} s, shown ${Kp}\xD7 faster`),Qt=t.scour||null;let s=QR(e);tC(e),nC(t);let r=Dn(0);iC(i?t.silt:be.silt+(t.silt-be.silt)*e,r,s);let o=t.v0ratio===null?0:lr((1-t.v0ratio)/.25);be.muddy+=(o-be.muddy)*e,JR(r);let a=ki?0:n,l=nn?Do(8,0):0;ci.uTime.value+=a,nn&&KR(),l_(Lo,a,Math.max(.05,r-K_(0)),l),Lo.forEach((x,p)=>ci.uRipple.value[p].set(x.kx,x.ky,x.slope,x.phase)),nn&&(oC(a),hC(a),dC(n));for(let x of No)x.z>=0&&(x.x+=a*Do(Math.max(0,x.x),x.y),x.z=x.z>9?-1:x.z+n);if(Ka){zi+=n*Do(zi,0),zi>Mn*2.5&&(zi=6);let x=me(zi,0,hr(Dn(zi))),p=me(zi+14,0,hr(Dn(zi+14)));Pe.position.set(x[0],x[1]+1.3,x[2]),Fe.target.set(p[0],p[1]+.6,p[2]),Pe.lookAt(Fe.target)}else{if(tn){tn.k=Math.min(1,tn.k+n/(tn.time||.9));let x=1-Math.pow(1-tn.k,3);Pe.position.lerpVectors(tn.p0,tn.p,x),Fe.target.lerpVectors(tn.t0,tn.t,x),tn.k>=1&&(tn=null)}Fe.update()}Pe.updateMatrixWorld(),ur.visible&&zh();{let x=Pe.position,p=nv(x),m=x.x>0&&p.z<Dn(x.x)&&p.z>el(p.lat)-.01-Jn(x.x,p.lat)&&Math.abs(p.lat)<xe.half(ae);m?(Ee.fog.color.copy(rm),Ee.fog.density=.055*Eo.kd[1]):(Ee.fog.color.copy($a),Ee.fog.density=Wp),H_.visible=!m,sv=m}if(vn){let[x,p]=pC(vn.part,vn.lat,vn.z);Rh.firstElementChild.textContent=x,Rh.lastElementChild.textContent=p}So(Rh,vn?vn.point:null,!!vn);let c=Wi.visible&&Pe.position.x<0&&!Ka,h=(x,p)=>new D(...me(-.05,x,p));D_.firstElementChild.textContent=r>ae?"Over the bank":Qt&&Dh(0)>.004?`Water ${Vi(r+Jn(0,0))} deep`:`Water ${Vi(r)}`,L_.textContent=`Silt ${(t.silt*100).toFixed(0)} cm`,gC.update(c,Math.min(r,ae),be.silt),So(D_,h(0,Math.min(be.wl,ae)),c);let u=Uh(h(0,Math.min(r,ae))),f=Uh(h(xe.half(ct.D),ct.D)),d=Math.abs(u.x-f.x)>100||Math.abs(u.y-f.y)>18;So(mC,h(xe.half(ct.D),ct.D),c&&Math.abs(r-ct.D)>.04*ct.D&&d),Gi&&(N_.textContent="Design bed level",U_.textContent=`Scour ${(100*Jn(0,.18*bn)).toFixed(0)} cm`);let g=c&&Gi&&!!Qt&&Dh(0)>.05*ct.D;So(N_,h(-bn,0),g),So(U_,h(.18*bn,-Jn(0,.18*bn)),g),So(L_,h(0,be.silt/2),c&&t.silt>=.04*ct.D)}var sv=!1;function rv(){if(nm>0&&(Se.shadowMap.needsUpdate=!0,nm--),!sv){let n=[Uo,Wi,Fo,Gh,Ih.children[1]],t=n.map(e=>e.visible);n.forEach(e=>{e.visible=!1}),Ro.render(Se,Ee,Pe,sm.value),n.forEach((e,i)=>{e.visible=t[i]})}Oh.render(Ee,Pe)}var tm=0,Sh=-60;function xC(n){if(++Sh<=0||(tm+=n,Sh<45))return;let t=tm/Sh;tm=0,Sh=0,t>.042&&Se.getPixelRatio()>.75&&(Se.setPixelRatio(Math.max(.75,Se.getPixelRatio()*.75)),Oh.resize(),Ro.resize(Se))}new ResizeObserver(()=>{let n=Ln.clientWidth,t=Ln.clientHeight;!n||!t||(Se.setSize(n,t),Oh.resize(),Ro.resize(Se),Pe.aspect=n/t,Pe.updateProjectionMatrix())}).observe(Ln);var F_=performance.now();function ov(n){let t=Math.min(.1,Math.max(0,(n-F_)/1e3));F_=n,!window.CANAL_HOLD&&Ln.clientWidth&&(iv(t),rv(),xC(t)),requestAnimationFrame(ov)}requestAnimationFrame(ov);window.CANAL_STEP=(n,t=!0)=>{iv(n),t&&rv()};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
