(()=>{var Ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iv=0,mm=1,sv=2;var Dg=1,Gf=2,yi=3,ts=0,Xe=1,Re=2,ji=0,Rr=1,gm=2,xm=3,ym=4,rv=5,bs=100,ov=101,av=102,lv=103,cv=104,hv=200,uv=201,fv=202,dv=203,_u=204,vu=205,pv=206,mv=207,gv=208,xv=209,yv=210,_v=211,vv=212,Mv=213,bv=214,Mu=0,bu=1,Su=2,Dr=3,Eu=4,wu=5,Tu=6,Au=7,Lg=0,Sv=1,Ev=2,Qi=0,wv=1,Tv=2,Av=3,Rv=4,Cv=5,Pv=6,Iv=7;var Ng=300,Lr=301,Nr=302,Ru=303,Cu=304,cc=306,bi=1e3,ws=1001,Pu=1002,mn=1003,Dv=1004;var tl=1005;var pn=1006,Vh=1007;var _i=1008;var Si=1009,Ug=1010,Fg=1011,jo=1012,Wf=1013,Ts=1014,ti=1015,Pi=1016,Xf=1017,qf=1018,Ur=1020,Og=35902,Bg=1021,zg=1022,zn=1023,Vg=1024,kg=1025,Cr=1026,Fr=1027,Yf=1028,$f=1029,Hg=1030,Zf=1031;var Kf=1033,Pl=33776,Il=33777,Dl=33778,Ll=33779,Iu=35840,Du=35841,Lu=35842,Nu=35843,Uu=36196,Fu=37492,Ou=37496,Bu=37808,zu=37809,Vu=37810,ku=37811,Hu=37812,Gu=37813,Wu=37814,Xu=37815,qu=37816,Yu=37817,$u=37818,Zu=37819,Ku=37820,Ju=37821,Nl=36492,ju=36494,Qu=36495,Gg=36283,tf=36284,ef=36285,nf=36286;var Ul=2300,sf=2301,kh=2302,_m=2400,vm=2401,Mm=2402;var Lv=3200,Jf=3201;var Wg=0,Nv=1,Ji="",Be="srgb",Wr="srgb-linear",hc="linear",se="srgb";var hr=7680;var bm=519,Uv=512,Fv=513,Ov=514,Xg=515,Bv=516,zv=517,Vv=518,kv=519,Sm=35044;var Em="300 es",vi=2e3,Fl=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wm=1234567,qo=Math.PI/180,Qo=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function jf(n,t){return(n%t+t)%t}function Hv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gv(n,t,e){return n!==t?(e-n)/(t-n):0}function Yo(n,t,e){return(1-e)*n+e*t}function Wv(n,t,e,i){return Yo(n,t,1-Math.exp(-e*i))}function Xv(n,t=1){return t-Math.abs(jf(n,t*2)-t)}function qv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Yv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $v(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zv(n,t){return n+Math.random()*(t-n)}function Kv(n){return n*(.5-Math.random())}function Jv(n){n!==void 0&&(wm=n);let t=wm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jv(n){return n*qo}function Qv(n){return n*Qo}function tM(n){return(n&n-1)===0&&n!==0}function eM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qg={DEG2RAD:qo,RAD2DEG:Qo,generateUUID:Us,clamp:Ie,euclideanModulo:jf,mapLinear:Hv,inverseLerp:Gv,lerp:Yo,damp:Wv,pingpong:Xv,smoothstep:qv,smootherstep:Yv,randInt:$v,randFloat:Zv,randFloatSpread:Kv,seededRandom:Jv,degToRad:jv,radToDeg:Qv,isPowerOfTwo:tM,ceilPowerOfTwo:eM,floorPowerOfTwo:nM,setQuaternionFromProperEuler:iM,normalize:$e,denormalize:wr},dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],v=s[4],y=s[7],P=s[2],T=s[5],w=s[8];return r[0]=o*x+a*b+l*P,r[3]=o*m+a*v+l*T,r[6]=o*p+a*y+l*w,r[1]=c*x+h*b+u*P,r[4]=c*m+h*v+u*T,r[7]=c*p+h*y+u*w,r[2]=f*x+d*b+g*P,r[5]=f*m+d*v+g*T,r[8]=f*p+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new qt;function Yg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sM(){let n=ta("canvas");return n.style.display="block",n}var Tm={};function Wo(n){n in Tm||(Tm[n]=!0,console.warn(n))}function rM(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function oM(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function aM(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(n.r=Pr(n.r),n.g=Pr(n.g),n.b=Pr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?hc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Am=[.64,.33,.3,.6,.15,.06],Rm=[.2126,.7152,.0722],Cm=[.3127,.329],Pm=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Im=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Wr]:{primaries:Am,whitePoint:Cm,transfer:hc,toXYZ:Pm,fromXYZ:Im,luminanceCoefficients:Rm,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Am,whitePoint:Cm,transfer:se,toXYZ:Pm,fromXYZ:Im,luminanceCoefficients:Rm,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var ur,rf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ur===void 0&&(ur=ta("canvas")),ur.width=t.width,ur.height=t.height;let i=ur.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ur}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lM=0,Ol=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cM=0,Je=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ws,s=ws,r=pn,o=_i,a=zn,l=Si,c=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=Us(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ng)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Pu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Pu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Ng;Je.DEFAULT_ANISOTROPY=1;var le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,P=(p+1)/2,T=(h+f)/4,w=(u+x)/4,R=(g+m)/4;return v>y&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=w/i):y>P?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=R/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=w/r,s=R/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},of=class extends Ei{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ol(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends of{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Bl=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var af=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),T=Math.atan2(P,p*b);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let y=a*b;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new D,Dm=new Vn,wi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),nl.subVectors(this.max,Oo),fr.subVectors(t.a,Oo),dr.subVectors(t.b,Oo),pr.subVectors(t.c,Oo),Xi.subVectors(dr,fr),qi.subVectors(pr,dr),ms.subVectors(fr,pr);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return!Xh(e,fr,dr,pr,nl)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,fr,dr,pr,nl))?!1:(il.crossVectors(Xi,qi),e=[il.x,il.y,il.z],Xh(e,fr,dr,pr,nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,el=new wi,fr=new D,dr=new D,pr=new D,Xi=new D,qi=new D,ms=new D,Oo=new D,nl=new D,il=new D,gs=new D;function Xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gs.fromArray(n,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hM=new wi,Bo=new D,qh=new D,Ti=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);let e=Bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(qh)),this.expandByPoint(Bo.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new D,Yh=new D,sl=new D,Yi=new D,$h=new D,rl=new D,Zh=new D,es=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yh.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=Yi.dot(this.direction),l=-Yi.dot(sl),c=Yi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yh).addScaledVector(sl,f),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,s,r){$h.subVectors(e,t),rl.subVectors(i,t),Zh.crossVectors($h,rl);let o=this.direction.dot(Zh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let l=a*this.direction.dot(rl.crossVectors(Yi,rl));if(l<0)return null;let c=a*this.direction.dot($h.cross(Yi));if(c<0||l+c>o)return null;let h=-a*Yi.dot(Zh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uM,t,fM)}lookAt(t,e,i){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),$i.crossVectors(i,un),$i.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),$i.crossVectors(i,un)),$i.normalize(),ol.crossVectors(un,$i),s[0]=$i.x,s[4]=ol.x,s[8]=un.x,s[1]=$i.y,s[5]=ol.y,s[9]=un.y,s[2]=$i.z,s[6]=ol.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],v=i[7],y=i[11],P=i[15],T=s[0],w=s[4],R=s[8],S=s[12],_=s[1],C=s[5],F=s[9],N=s[13],k=s[2],j=s[6],O=s[10],Y=s[14],U=s[3],G=s[7],ot=s[11],at=s[15];return r[0]=o*T+a*_+l*k+c*U,r[4]=o*w+a*C+l*j+c*G,r[8]=o*R+a*F+l*O+c*ot,r[12]=o*S+a*N+l*Y+c*at,r[1]=h*T+u*_+f*k+d*U,r[5]=h*w+u*C+f*j+d*G,r[9]=h*R+u*F+f*O+d*ot,r[13]=h*S+u*N+f*Y+d*at,r[2]=g*T+x*_+m*k+p*U,r[6]=g*w+x*C+m*j+p*G,r[10]=g*R+x*F+m*O+p*ot,r[14]=g*S+x*N+m*Y+p*at,r[3]=b*T+v*_+y*k+P*U,r[7]=b*w+v*C+y*j+P*G,r[11]=b*R+v*F+y*O+P*ot,r[15]=b*S+v*N+y*Y+P*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,P=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=e*b+i*v+s*y+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=b*w,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*w,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*w,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*w,t[4]=v*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=y*w,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=P*w,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,b=l*c,v=l*h,y=l*u,P=i.x,T=i.y,w=i.z;return s[0]=(1-(x+p))*P,s[1]=(d+y)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+v)*w,s[9]=(m-b)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=vi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(a===vi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fl)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,g,x;if(a===vi)g=(o+r)*u,x=-2*u;else if(a===Fl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},mr=new D,On=new ee,uM=new D(0,0,0),fM=new D(1,1,1),$i=new D,ol=new D,un=new D,Lm=new ee,Nm=new Vn,ei=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dM=0,Um=new D,gr=new Vn,mi=new ee,al=new D,zo=new D,pM=new D,mM=new Vn,Fm=new D(1,0,0),Om=new D(0,1,0),Bm=new D(0,0,1),zm={type:"added"},gM={type:"removed"},xr={type:"childadded",child:null},Kh={type:"childremoved",child:null},Se=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ei,i=new Vn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new qt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Om,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Om,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?al.copy(t):al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(zo,al,this.up):mi.lookAt(al,zo,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(mi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zm),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gM),Kh.child=t,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zm),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,pM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,mM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new D,gi=new D,Jh=new D,xi=new D,yr=new D,_r=new D,Vm=new D,jh=new D,Qh=new D,tu=new D,eu=new le,nu=new le,iu=new le,Ss=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),gi.subVectors(i,e),Jh.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(gi),l=Bn.dot(Jh),c=gi.dot(gi),h=gi.dot(Jh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,i),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),gi.subVectors(t,e),Bn.cross(gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Bn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,i),_r.subVectors(r,i),jh.subVectors(t,i);let l=yr.dot(jh),c=_r.dot(jh);if(l<=0&&c<=0)return e.copy(i);Qh.subVectors(t,s);let h=yr.dot(Qh),u=_r.dot(Qh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(yr,o);tu.subVectors(t,r);let d=yr.dot(tu),g=_r.dot(tu);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(_r,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Vm.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Vm,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(yr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},ll={h:0,s:0,l:0};function su(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=jf(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=$g[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Kt.fromWorkingColorSpace(We.copy(this),t),Math.round(Ie(We.r*255,0,255))*65536+Math.round(Ie(We.g*255,0,255))*256+Math.round(Ie(We.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Be){Kt.fromWorkingColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(ll);let i=Yo(Zi.h,ll.h,e),s=Yo(Zi.s,ll.s,e),r=Yo(Zi.l,ll.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Vt;Vt.NAMES=$g;var xM=0,Ai=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=Us(),this.name="",this.blending=Rr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_u&&(i.blendSrc=this.blendSrc),this.blendDst!==vu&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Lg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new D,cl=new dt,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sm,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sm&&(t.usage=this.usage),t}};var zl=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vl=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},yM=0,En=new ee,ru=new Se,vr=new D,fn=new wi,Vo=new wi,Oe=new D,ce=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yg(t)?Vl:zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(fn.min,Vo.min),fn.expandByPoint(Oe),Oe.addVectors(fn.max,Vo.max),fn.expandByPoint(Oe)):(fn.expandByPoint(Vo.min),fn.expandByPoint(Vo.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(t,c),Oe.add(vr)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,u=new D,f=new dt,d=new dt,g=new dt,x=new D,m=new D;function p(R,S,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[S].add(x),a[_].add(x),l[R].add(m),l[S].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,S=b.length;R<S;++R){let _=b[R],C=_.start,F=_.count;for(let N=C,k=C+F;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,y=new D,P=new D,T=new D;function w(R){P.fromBufferAttribute(s,R),T.copy(P);let S=a[R];v.copy(S),v.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(T,S);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,S=b.length;R<S;++R){let _=b[R],C=_.start,F=_.count;for(let N=C,k=C+F;N<k;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},km=new ee,xs=new es,hl=new Ti,Hm=new D,ul=new D,fl=new D,dl=new D,ou=new D,pl=new D,Gm=new D,ml=new D,ue=class extends Se{constructor(t=new ce,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ou.fromBufferAttribute(u,t),o?pl.addScaledVector(ou,h):pl.addScaledVector(ou.sub(e),h))}e.add(pl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(hl.containsPoint(xs.origin)===!1&&(xs.intersectSphere(hl,Hm)===null||xs.origin.distanceToSquared(Hm)>(t.far-t.near)**2))&&(km.copy(r).invert(),xs.copy(t.ray).applyMatrix4(km),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,P=v;y<P;y+=3){let T=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);s=gl(this,p,t,i,c,h,u,T,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=gl(this,o,t,i,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,P=v;y<P;y+=3){let T=y,w=y+1,R=y+2;s=gl(this,p,t,i,c,h,u,T,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,y=m+2;s=gl(this,o,t,i,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _M(n,t,e,i,s,r,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;ml.copy(a),ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:n}}function gl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ul),n.getVertexPosition(l,fl),n.getVertexPosition(c,dl);let h=_M(n,t,e,i,ul,fl,dl,Gm);if(h){let u=new D;Ss.getBarycoord(Gm,ul,fl,dl,u),s&&(h.uv=Ss.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=Ss.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ss.getNormal(ul,fl,dl,f.normal),h.face=f,h.barycoord=u}return h}var As=class n extends ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,m,p,b,v,y,P,T,w,R,S){let _=y/w,C=P/R,F=y/2,N=P/2,k=T/2,j=w+1,O=R+1,Y=0,U=0,G=new D;for(let ot=0;ot<O;ot++){let at=ot*C-N;for(let Rt=0;Rt<j;Rt++){let Ut=Rt*_-F;G[x]=Ut*b,G[m]=at*v,G[p]=k,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(Rt/w),u.push(1-ot/R),Y+=1}}for(let ot=0;ot<R;ot++)for(let at=0;at<w;at++){let Rt=f+at+j*ot,Ut=f+at+j*(ot+1),Z=f+(at+1)+j*(ot+1),Q=f+(at+1)+j*ot;l.push(Rt,Ut,Q),l.push(Ut,Z,Q),U+=6}a.addGroup(d,U,S),d+=U,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Or(n[e]);for(let s in i)t[s]=i[s]}return t}function vM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zg(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var MM={clone:Or,merge:Ze},bM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bM,this.fragmentShader=SM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=vM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},kl=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new D,Wm=new dt,Xm=new dt,ze=class extends kl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Wm,Xm),e.subVectors(Xm,Wm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mr=-90,br=1,lf=class extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Mr,br,t,e);s.layers=this.layers,this.add(s);let r=new ze(Mr,br,t,e);r.layers=this.layers,this.add(r);let o=new ze(Mr,br,t,e);o.layers=this.layers,this.add(o);let a=new ze(Mr,br,t,e);a.layers=this.layers,this.add(a);let l=new ze(Mr,br,t,e);l.layers=this.layers,this.add(l);let c=new ze(Mr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hl=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Lr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cf=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:ji});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=pn),new lf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},au=new D,EM=new D,wM=new qt,dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=au.subVectors(i,e).cross(EM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wM.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Ti,xl=new D,na=class{constructor(t=new dn,e=new dn,i=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,m-d,y-p).normalize(),i[1].setComponents(l+r,f+c,m+d,y+p).normalize(),i[2].setComponents(l+o,f+h,m+g,y+b).normalize(),i[3].setComponents(l-o,f-h,m-g,y-b).normalize(),i[4].setComponents(l-a,f-u,m-x,y-v).normalize(),e===vi)i[5].setComponents(l+a,f+u,m+x,y+v).normalize();else if(e===Fl)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kg(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function TM(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var wn=class n extends ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,y=b+c*(p+1),P=b+1+c*(p+1),T=b+1+c*p;d.push(v,y,T),d.push(y,P,T)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},AM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RM=`#ifdef USE_ALPHAHASH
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
#endif`,CM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LM=`#ifdef USE_AOMAP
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
#endif`,NM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UM=`#ifdef USE_BATCHING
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
#endif`,FM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VM=`#ifdef USE_IRIDESCENCE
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
#endif`,kM=`#ifdef USE_BUMPMAP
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
#endif`,HM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,YM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ZM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,KM=`#define PI 3.141592653589793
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
} // validated`,JM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jM=`vec3 transformedNormal = objectNormal;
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
#endif`,QM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ib="gl_FragColor = linearToOutputTexel( gl_FragColor );",sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ub=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,db=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pb=`#ifdef USE_GRADIENTMAP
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
}`,mb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yb=`uniform bool receiveShadow;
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
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eb=`PhysicalMaterial material;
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
#endif`,wb=`struct PhysicalMaterial {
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
}`,Tb=`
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
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fb=`#if defined( USE_POINTS_UV )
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
#endif`,Ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`#ifdef USE_MORPHTARGETS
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
#endif`,Gb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zb=`#ifdef USE_NORMALMAP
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
#endif`,Kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uS=`float getShadowMask() {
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
}`,fS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dS=`#ifdef USE_SKINNING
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
#endif`,pS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vS=`#ifdef USE_TRANSMISSION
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
#endif`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AS=`uniform sampler2D t2D;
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,LS=`#if DEPTH_PACKING == 3200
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
}`,NS=`#define DISTANCE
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
}`,US=`#define DISTANCE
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,zS=`uniform vec3 diffuse;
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
}`,VS=`#include <common>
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
}`,kS=`uniform vec3 diffuse;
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
}`,HS=`#define LAMBERT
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
}`,GS=`#define LAMBERT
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
}`,WS=`#define MATCAP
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
}`,XS=`#define MATCAP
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
}`,qS=`#define NORMAL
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
}`,YS=`#define NORMAL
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
}`,$S=`#define PHONG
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
}`,ZS=`#define PHONG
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
}`,KS=`#define STANDARD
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
}`,JS=`#define STANDARD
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
}`,jS=`#define TOON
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
}`,QS=`#define TOON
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
}`,tE=`uniform float size;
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
}`,eE=`uniform vec3 diffuse;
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
}`,nE=`#include <common>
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
}`,iE=`uniform vec3 color;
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
}`,sE=`uniform float rotation;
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
}`,rE=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:AM,alphahash_pars_fragment:RM,alphamap_fragment:CM,alphamap_pars_fragment:PM,alphatest_fragment:IM,alphatest_pars_fragment:DM,aomap_fragment:LM,aomap_pars_fragment:NM,batching_pars_vertex:UM,batching_vertex:FM,begin_vertex:OM,beginnormal_vertex:BM,bsdfs:zM,iridescence_fragment:VM,bumpmap_pars_fragment:kM,clipping_planes_fragment:HM,clipping_planes_pars_fragment:GM,clipping_planes_pars_vertex:WM,clipping_planes_vertex:XM,color_fragment:qM,color_pars_fragment:YM,color_pars_vertex:$M,color_vertex:ZM,common:KM,cube_uv_reflection_fragment:JM,defaultnormal_vertex:jM,displacementmap_pars_vertex:QM,displacementmap_vertex:tb,emissivemap_fragment:eb,emissivemap_pars_fragment:nb,colorspace_fragment:ib,colorspace_pars_fragment:sb,envmap_fragment:rb,envmap_common_pars_fragment:ob,envmap_pars_fragment:ab,envmap_pars_vertex:lb,envmap_physical_pars_fragment:_b,envmap_vertex:cb,fog_vertex:hb,fog_pars_vertex:ub,fog_fragment:fb,fog_pars_fragment:db,gradientmap_pars_fragment:pb,lightmap_pars_fragment:mb,lights_lambert_fragment:gb,lights_lambert_pars_fragment:xb,lights_pars_begin:yb,lights_toon_fragment:vb,lights_toon_pars_fragment:Mb,lights_phong_fragment:bb,lights_phong_pars_fragment:Sb,lights_physical_fragment:Eb,lights_physical_pars_fragment:wb,lights_fragment_begin:Tb,lights_fragment_maps:Ab,lights_fragment_end:Rb,logdepthbuf_fragment:Cb,logdepthbuf_pars_fragment:Pb,logdepthbuf_pars_vertex:Ib,logdepthbuf_vertex:Db,map_fragment:Lb,map_pars_fragment:Nb,map_particle_fragment:Ub,map_particle_pars_fragment:Fb,metalnessmap_fragment:Ob,metalnessmap_pars_fragment:Bb,morphinstance_vertex:zb,morphcolor_vertex:Vb,morphnormal_vertex:kb,morphtarget_pars_vertex:Hb,morphtarget_vertex:Gb,normal_fragment_begin:Wb,normal_fragment_maps:Xb,normal_pars_fragment:qb,normal_pars_vertex:Yb,normal_vertex:$b,normalmap_pars_fragment:Zb,clearcoat_normal_fragment_begin:Kb,clearcoat_normal_fragment_maps:Jb,clearcoat_pars_fragment:jb,iridescence_pars_fragment:Qb,opaque_fragment:tS,packing:eS,premultiplied_alpha_fragment:nS,project_vertex:iS,dithering_fragment:sS,dithering_pars_fragment:rS,roughnessmap_fragment:oS,roughnessmap_pars_fragment:aS,shadowmap_pars_fragment:lS,shadowmap_pars_vertex:cS,shadowmap_vertex:hS,shadowmask_pars_fragment:uS,skinbase_vertex:fS,skinning_pars_vertex:dS,skinning_vertex:pS,skinnormal_vertex:mS,specularmap_fragment:gS,specularmap_pars_fragment:xS,tonemapping_fragment:yS,tonemapping_pars_fragment:_S,transmission_fragment:vS,transmission_pars_fragment:MS,uv_pars_fragment:bS,uv_pars_vertex:SS,uv_vertex:ES,worldpos_vertex:wS,background_vert:TS,background_frag:AS,backgroundCube_vert:RS,backgroundCube_frag:CS,cube_vert:PS,cube_frag:IS,depth_vert:DS,depth_frag:LS,distanceRGBA_vert:NS,distanceRGBA_frag:US,equirect_vert:FS,equirect_frag:OS,linedashed_vert:BS,linedashed_frag:zS,meshbasic_vert:VS,meshbasic_frag:kS,meshlambert_vert:HS,meshlambert_frag:GS,meshmatcap_vert:WS,meshmatcap_frag:XS,meshnormal_vert:qS,meshnormal_frag:YS,meshphong_vert:$S,meshphong_frag:ZS,meshphysical_vert:KS,meshphysical_frag:JS,meshtoon_vert:jS,meshtoon_frag:QS,points_vert:tE,points_frag:eE,shadow_vert:nE,shadow_frag:iE,sprite_vert:sE,sprite_frag:rE},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Qn={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Qn.physical={uniforms:Ze([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var yl={r:0,b:0,g:0},_s=new ei,oE=new ee;function aE(n,t,e,i,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,y=g(b);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===cc)?(h===void 0&&(h=new ue(new As(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Or(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(v.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(oE.makeRotationFromEuler(_s)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==se,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new wn(2,2),new on({name:"BackgroundMaterial",uniforms:Or(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(yl,Zg(n)),i.buffers.color.setClear(yl.r,yl.g,yl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m}}function lE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,C,F,N,k){let j=!1,O=u(N,F,C);r!==O&&(r=O,c(r.object)),j=d(_,N,F,k),j&&g(_,N,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(_,C,F,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,C,F){let N=F.wireframe===!0,k=i[_.id];k===void 0&&(k={},i[_.id]=k);let j=k[C.id];j===void 0&&(j={},k[C.id]=j);let O=j[N];return O===void 0&&(O=f(l()),j[N]=O),O}function f(_){let C=[],F=[],N=[];for(let k=0;k<e;k++)C[k]=0,F[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:N,object:_,attributes:{},index:null}}function d(_,C,F,N){let k=r.attributes,j=C.attributes,O=0,Y=F.getAttributes();for(let U in Y)if(Y[U].location>=0){let ot=k[U],at=j[U];if(at===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),ot===void 0||ot.attribute!==at||at&&ot.data!==at.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(_,C,F,N){let k={},j=C.attributes,O=0,Y=F.getAttributes();for(let U in Y)if(Y[U].location>=0){let ot=j[U];ot===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));let at={};at.attribute=ot,ot&&ot.data&&(at.data=ot.data),k[U]=at,O++}r.attributes=k,r.attributesNum=O,r.index=N}function x(){let _=r.newAttributes;for(let C=0,F=_.length;C<F;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){let F=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;F[_]=1,N[_]===0&&(n.enableVertexAttribArray(_),N[_]=1),k[_]!==C&&(n.vertexAttribDivisor(_,C),k[_]=C)}function b(){let _=r.newAttributes,C=r.enabledAttributes;for(let F=0,N=C.length;F<N;F++)C[F]!==_[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function v(_,C,F,N,k,j,O){O===!0?n.vertexAttribIPointer(_,C,F,k,j):n.vertexAttribPointer(_,C,F,N,k,j)}function y(_,C,F,N){x();let k=N.attributes,j=F.getAttributes(),O=C.defaultAttributeValues;for(let Y in j){let U=j[Y];if(U.location>=0){let G=k[Y];if(G===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),G!==void 0){let ot=G.normalized,at=G.itemSize,Rt=t.get(G);if(Rt===void 0)continue;let Ut=Rt.buffer,Z=Rt.type,Q=Rt.bytesPerElement,W=Z===n.INT||Z===n.UNSIGNED_INT||G.gpuType===Wf;if(G.isInterleavedBufferAttribute){let H=G.data,tt=H.stride,st=G.offset;if(H.isInstancedInterleavedBuffer){for(let Mt=0;Mt<U.locationSize;Mt++)p(U.location+Mt,H.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Mt=0;Mt<U.locationSize;Mt++)m(U.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let Mt=0;Mt<U.locationSize;Mt++)v(U.location+Mt,at/U.locationSize,Z,ot,tt*Q,(st+at/U.locationSize*Mt)*Q,W)}else{if(G.isInstancedBufferAttribute){for(let H=0;H<U.locationSize;H++)p(U.location+H,G.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let H=0;H<U.locationSize;H++)m(U.location+H);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let H=0;H<U.locationSize;H++)v(U.location+H,at/U.locationSize,Z,ot,at*Q,at/U.locationSize*H*Q,W)}}else if(O!==void 0){let ot=O[Y];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(U.location,ot);break;case 3:n.vertexAttrib3fv(U.location,ot);break;case 4:n.vertexAttrib4fv(U.location,ot);break;default:n.vertexAttrib1fv(U.location,ot)}}}}b()}function P(){R();for(let _ in i){let C=i[_];for(let F in C){let N=C[F];for(let k in N)h(N[k].object),delete N[k];delete C[F]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let F in C){let N=C[F];for(let k in N)h(N[k].object),delete N[k];delete C[F]}delete i[_.id]}function w(_){for(let C in i){let F=i[C];if(F[_.id]===void 0)continue;let N=F[_.id];for(let k in N)h(N[k].object),delete N[k];delete F[_.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function cE(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==zn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Si&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!R)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function uE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new dn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,v=b*4,y=p.clippingState||null;l.value=y,y=h(g,f,v,d);for(let P=0;P!==v;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function fE(n){let t=new WeakMap;function e(o,a){return a===Ru?o.mapping=Lr:a===Cu&&(o.mapping=Nr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ru||a===Cu)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Br=class extends kl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tr=4,qm=[.125,.215,.35,.446,.526,.582],Es=20,lu=new Br,Ym=new Vt,cu=null,hu=0,uu=0,fu=!1,Ms=(1+Math.sqrt(5))/2,Sr=1/Ms,$m=[new D(-Ms,Sr,0),new D(Ms,Sr,0),new D(-Sr,0,Ms),new D(Sr,0,Ms),new D(0,Ms,-Sr),new D(0,Ms,Sr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cu,hu,uu),this._renderer.xr.enabled=fu,t.scissorTest=!1,_l(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Pi,format:zn,colorSpace:Wr,depthBuffer:!1},s=Zm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dE(r)),this._blurMaterial=pE(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,lu)}_sceneToCubeUV(t,e,i,s){let a=new ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ym),h.toneMapping=Qi,h.autoClear=!1;let d=new kn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new ue(new As,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Ym),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;_l(s,b*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Lr||t.mapping===Nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;_l(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,lu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$m[(s-r-1)%$m.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let p=[],b=0;for(let w=0;w<Es;++w){let R=w/x,S=Math.exp(-R*R/2);p.push(S),w===0?b+=S:w<m&&(b+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],P=3*y*(s>v-Tr?s-v+Tr:0),T=4*(this._cubeSize-y);_l(e,P,T,3*y,2*y),l.setRenderTarget(e),l.render(u,lu)}};function dE(n){let t=[],e=[],i=[],s=n,r=n-Tr+1+qm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Tr?l=qm[o-n+Tr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,R=T>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];b.set(S,x*g*T),v.set(f,m*g*T);let _=[T,T,T,T,T,T];y.set(_,p*g*T)}let P=new ce;P.setAttribute("position",new De(b,x)),P.setAttribute("uv",new De(v,m)),P.setAttribute("faceIndex",new De(y,p)),t.push(P),s>Tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zm(n,t,e){let i=new rn(n,t,e);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _l(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function pE(n,t,e){let i=new Float32Array(Es),s=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Km(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Jm(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Qf(){return`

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
	`}function mE(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ru||l===Cu,h=l===Lr||l===Nr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zr(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new zr(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function gE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xE(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let v=0,y=b.length;v<y;v+=3){let P=b[v+0],T=b[v+1],w=b[v+2];f.push(P,T,T,w,w,P)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let P=v+0,T=v+1,w=v+2;f.push(P,T,T,w,w,P)}}else return;let m=new(Yg(f)?Vl:zl)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function yE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _E(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vE(n,t,e){let i=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*P*4*u),w=new Bl(T,y,P,u);w.type=ti,w.needsUpdate=!0;let R=v*4;for(let _=0;_<u;_++){let C=m[_],F=p[_],N=b[_],k=y*P*4*_;for(let j=0;j<C.count;j++){let O=j*R;d===!0&&(s.fromBufferAttribute(C,j),T[k+O+0]=s.x,T[k+O+1]=s.y,T[k+O+2]=s.z,T[k+O+3]=0),g===!0&&(s.fromBufferAttribute(F,j),T[k+O+4]=s.x,T[k+O+5]=s.y,T[k+O+6]=s.z,T[k+O+7]=0),x===!0&&(s.fromBufferAttribute(N,j),T[k+O+8]=s.x,T[k+O+9]=s.y,T[k+O+10]=s.z,T[k+O+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new dt(y,P)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ME(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Gl=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h=Cr){if(h!==Cr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Cr&&(i=Ts),i===void 0&&h===Fr&&(i=Ur),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jg=new Je,jm=new Gl(1,1),jg=new Bl,Qg=new af,t0=new Hl,Qm=[],tg=[],eg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qm[s];if(r===void 0&&(r=new Float32Array(s),Qm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uc(n,t){let e=tg[t];e===void 0&&(e=new Int32Array(t),tg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function SE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function EE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function wE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function TE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;ig.set(i),n.uniformMatrix2fv(this.addr,!1,ig),Ne(e,i)}}function AE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;ng.set(i),n.uniformMatrix3fv(this.addr,!1,ng),Ne(e,i)}}function RE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;eg.set(i),n.uniformMatrix4fv(this.addr,!1,eg),Ne(e,i)}}function CE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function PE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function IE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function DE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function LE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function NE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function UE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function FE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function OE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jm.compareFunction=Xg,r=jm):r=Jg,e.setTexture2D(t||r,s)}function BE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qg,s)}function zE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||t0,s)}function VE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jg,s)}function kE(n){switch(n){case 5126:return bE;case 35664:return SE;case 35665:return EE;case 35666:return wE;case 35674:return TE;case 35675:return AE;case 35676:return RE;case 5124:case 35670:return CE;case 35667:case 35671:return PE;case 35668:case 35672:return IE;case 35669:case 35673:return DE;case 5125:return LE;case 36294:return NE;case 36295:return UE;case 36296:return FE;case 35678:case 36198:case 36298:case 36306:case 35682:return OE;case 35679:case 36299:case 36307:return BE;case 35680:case 36300:case 36308:case 36293:return zE;case 36289:case 36303:case 36311:case 36292:return VE}}function HE(n,t){n.uniform1fv(this.addr,t)}function GE(n,t){let e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function WE(n,t){let e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function XE(n,t){let e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function qE(n,t){let e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function YE(n,t){let e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $E(n,t){let e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ZE(n,t){n.uniform1iv(this.addr,t)}function KE(n,t){n.uniform2iv(this.addr,t)}function JE(n,t){n.uniform3iv(this.addr,t)}function jE(n,t){n.uniform4iv(this.addr,t)}function QE(n,t){n.uniform1uiv(this.addr,t)}function tw(n,t){n.uniform2uiv(this.addr,t)}function ew(n,t){n.uniform3uiv(this.addr,t)}function nw(n,t){n.uniform4uiv(this.addr,t)}function iw(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jg,r[o])}function sw(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qg,r[o])}function rw(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||t0,r[o])}function ow(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jg,r[o])}function aw(n){switch(n){case 5126:return HE;case 35664:return GE;case 35665:return WE;case 35666:return XE;case 35674:return qE;case 35675:return YE;case 35676:return $E;case 5124:case 35670:return ZE;case 35667:case 35671:return KE;case 35668:case 35672:return JE;case 35669:case 35673:return jE;case 5125:return QE;case 36294:return tw;case 36295:return ew;case 36296:return nw;case 35678:case 36198:case 36298:case 36306:case 35682:return iw;case 35679:case 36299:case 36307:return sw;case 35680:case 36300:case 36308:case 36293:return rw;case 36289:case 36303:case 36311:case 36292:return ow}}var hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kE(e.type)}},uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aw(e.type)}},ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function sg(n,t){n.seq.push(t),n.map[t.id]=t}function lw(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sg(e,c===void 0?new hf(a,n,t):new uf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ff(a),sg(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lw(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function rg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cw=37297,hw=0;function uw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var og=new qt;function fw(n){Kt._getMatrix(og,Kt.workingColorSpace,n);let t=`mat3( ${og.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case hc:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ag(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+uw(n.getShaderSource(t),o)}else return s}function dw(n,t){let e=fw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pw(n,t){let e;switch(t){case wv:e="Linear";break;case Tv:e="Reinhard";break;case Av:e="Cineon";break;case Rv:e="ACESFilmic";break;case Pv:e="AgX";break;case Iv:e="Neutral";break;case Cv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vl=new D;function mw(){Kt.getLuminanceCoefficients(vl);let n=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function xw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xo(n){return n!==""}function lg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _w=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(n){return n.replace(_w,Mw)}var vw=new Map;function Mw(n,t){let e=Gt[t];if(e===void 0){let i=vw.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return df(e)}var bw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(n){return n.replace(bw,Sw)}function Sw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ug(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ew(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dg?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function ww(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Nr:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Nr:t="ENVMAP_MODE_REFRACTION";break}return t}function Aw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lg:t="ENVMAP_BLENDING_MULTIPLY";break;case Sv:t="ENVMAP_BLENDING_MIX";break;case Ev:t="ENVMAP_BLENDING_ADD";break}return t}function Rw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cw(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ew(e),c=ww(e),h=Tw(e),u=Aw(e),f=Rw(e),d=gw(e),g=xw(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xo).join(`
`),p.length>0&&(p+=`
`)):(m=[ug(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),p=[ug(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?pw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,dw("linearToOutputTexel",e.outputColorSpace),mw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=df(o),o=lg(o,e),o=cg(o,e),a=df(a),a=lg(a,e),a=cg(a,e),o=hg(o),a=hg(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Em?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,y=b+p+a,P=rg(s,s.VERTEX_SHADER,v),T=rg(s,s.FRAGMENT_SHADER,y);s.attachShader(x,P),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(P).trim(),k=s.getShaderInfoLog(T).trim(),j=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,T);else{let Y=ag(s,P,"vertex"),U=ag(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+Y+`
`+U)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||k==="")&&(O=!1);O&&(C.diagnostics={runnable:j,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(P),s.deleteShader(T),R=new Ir(s,x),S=yw(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,cw)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hw++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=T,this}var Pw=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mf(t),e.set(t,i)),i}},mf=class{constructor(t){this.id=Pw++,this.code=t,this.usedTimes=0}};function Iw(n,t,e,i,s,r,o){let a=new ea,l=new pf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,C,F,N){let k=F.fog,j=N.geometry,O=S.isMeshStandardMaterial?F.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),U=Y&&Y.mapping===cc?Y.image.height:null,G=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,at=ot!==void 0?ot.length:0,Rt=0;j.morphAttributes.position!==void 0&&(Rt=1),j.morphAttributes.normal!==void 0&&(Rt=2),j.morphAttributes.color!==void 0&&(Rt=3);let Ut,Z,Q,W;if(G){let ie=Qn[G];Ut=ie.vertexShader,Z=ie.fragmentShader}else Ut=S.vertexShader,Z=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),W=l.getFragmentShaderID(S);let H=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),st=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,mt=!!S.map,Dt=!!S.matcap,Ht=!!Y,I=!!S.aoMap,Bt=!!S.lightMap,Tt=!!S.bumpMap,Lt=!!S.normalMap,yt=!!S.displacementMap,Yt=!!S.emissiveMap,wt=!!S.metalnessMap,A=!!S.roughnessMap,M=S.anisotropy>0,V=S.clearcoat>0,J=S.dispersion>0,nt=S.iridescence>0,et=S.sheen>0,At=S.transmission>0,ht=M&&!!S.anisotropyMap,bt=V&&!!S.clearcoatMap,Zt=V&&!!S.clearcoatNormalMap,$=V&&!!S.clearcoatRoughnessMap,it=nt&&!!S.iridescenceMap,pt=nt&&!!S.iridescenceThicknessMap,xt=et&&!!S.sheenColorMap,ut=et&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Ot=!!S.specularColorMap,$t=!!S.specularIntensityMap,L=At&&!!S.transmissionMap,ft=At&&!!S.thicknessMap,K=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,_t=!!S.alphaHash,Wt=!!S.extensions,_e=Qi;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(_e=n.toneMapping);let He={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:Z,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:st,instancingColor:st&&N.instanceColor!==null,instancingMorph:st&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Wr,alphaToCoverage:!!S.alphaToCoverage,map:mt,matcap:Dt,envMap:Ht,envMapMode:Ht&&Y.mapping,envMapCubeUVHeight:U,aoMap:I,lightMap:Bt,bumpMap:Tt,normalMap:Lt,displacementMap:f&&yt,emissiveMap:Yt,normalMapObjectSpace:Lt&&S.normalMapType===Nv,normalMapTangentSpace:Lt&&S.normalMapType===Wg,metalnessMap:wt,roughnessMap:A,anisotropy:M,anisotropyMap:ht,clearcoat:V,clearcoatMap:bt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:$,dispersion:J,iridescence:nt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:et,sheenColorMap:xt,sheenRoughnessMap:ut,specularMap:zt,specularColorMap:Ot,specularIntensityMap:$t,transmission:At,transmissionMap:L,thicknessMap:ft,gradientMap:K,opaque:S.transparent===!1&&S.blending===Rr&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:_t,combine:S.combine,mapUv:mt&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:Tt&&x(S.bumpMap.channel),normalMapUv:Lt&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:Yt&&x(S.emissiveMap.channel),metalnessMapUv:wt&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:ht&&x(S.anisotropyMap.channel),clearcoatMapUv:bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(S.sheenRoughnessMap.channel),specularMapUv:zt&&x(S.specularMap.channel),specularColorMapUv:Ot&&x(S.specularColorMap.channel),specularIntensityMapUv:$t&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ft&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Lt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!j.attributes.uv&&(mt||rt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:tt,skinning:N.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:mt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:Yt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Re,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(_,S),v(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let _=g[S.type],C;if(_){let F=Qn[_];C=MM.clone(F.uniforms)}else C=S.uniforms;return C}function P(S,_){let C;for(let F=0,N=h.length;F<N;F++){let k=h[F];if(k.cacheKey===_){C=k,++C.usedTimes;break}}return C===void 0&&(C=new Cw(n,_,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:R}}function Dw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Lw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Lw),i.length>1&&i.sort(f||fg),s.length>1&&s.sort(f||fg)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Nw(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new dg,n.set(i,[o])):s>=r.length?(o=new dg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Uw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Fw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ow=0;function Bw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zw(n){let t=new Uw,e=Fw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ee,o=new ee;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,v=0,y=0,P=0,T=0,w=0;c.sort(Bw);for(let S=0,_=c.length;S<_;S++){let C=c[S],F=C.color,N=C.intensity,k=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*N,u+=F.g*N,f+=F.b*N;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],N);w++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,U=e.get(C);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize=Y.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=O,d++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(F).multiplyScalar(N),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[x]=O;let Y=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,Y.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=Y.matrix,C.castShadow){let U=e.get(C);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize=Y.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=j,y++}x++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(F).multiplyScalar(N),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let Y=C.shadow,U=e.get(C);U.shadowIntensity=Y.intensity,U.shadowBias=Y.bias,U.shadowNormalBias=Y.normalBias,U.shadowRadius=Y.radius,U.shadowMapSize=Y.mapSize,U.shadowCameraNear=Y.camera.near,U.shadowCameraFar=Y.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(N),O.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==P||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=P,R.numLightProbes=w,i.version=Ow++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function pg(n){let t=new zw(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Vw(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pg(n),t.set(s,[a])):r>=o.length?(a=new pg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ia=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gf=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`;function Gw(n,t,e){let i=new na,s=new dt,r=new dt,o=new le,a=new ia({depthPacking:Jf}),l=new gf,c={},h=e.maxTextureSize,u={[ts]:Xe,[Xe]:ts,[Re]:Re},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kw,fragmentShader:Hw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dg;let p=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ji),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==yi&&this.type===yi,k=p===yi&&this.type!==yi;for(let j=0,O=T.length;j<O;j++){let Y=T[j],U=Y.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();if(s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y)),U.map===null||N===!0||k===!0){let at=this.type!==yi?{minFilter:mn,magFilter:mn}:{};U.map!==null&&U.map.dispose(),U.map=new rn(s.x,s.y,at),U.map.texture.name=Y.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let ot=U.getViewportCount();for(let at=0;at<ot;at++){let Rt=U.getViewport(at);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),F.viewport(o),U.updateMatrices(Y,at),i=U.getFrustum(),y(w,R,U.camera,Y,this.type)}U.isPointLightShadow!==!0&&this.type===yi&&b(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,_,C)};function b(T,w){let R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new rn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(w,null,R,d,x,null)}function v(T,w,R,S){let _=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let F=_.uuid,N=w.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let j=k[N];j===void 0&&(j=_.clone(),k[N]=j,w.addEventListener("dispose",P)),_=j}if(_.visible=w.visible,_.wireframe=w.wireframe,S===yi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=n.properties.get(_);F.light=R}return _}function y(T,w,R,S,_){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===yi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let N=t.update(T),k=T.material;if(Array.isArray(k)){let j=N.groups;for(let O=0,Y=j.length;O<Y;O++){let U=j[O],G=k[U.materialIndex];if(G&&G.visible){let ot=v(T,G,S,_);T.onBeforeShadow(n,T,w,R,N,ot,U),n.renderBufferDirect(R,null,N,ot,T,U),T.onAfterShadow(n,T,w,R,N,ot,U)}}}else if(k.visible){let j=v(T,k,S,_);T.onBeforeShadow(n,T,w,R,N,j,null),n.renderBufferDirect(R,null,N,j,T,null),T.onAfterShadow(n,T,w,R,N,j,null)}}let F=T.children;for(let N=0,k=F.length;N<k;N++)y(F[N],w,R,S,_)}function P(T){T.target.removeEventListener("dispose",P);for(let R in c){let S=c[R],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var Ww={[Mu]:bu,[Su]:Tu,[Eu]:Au,[Dr]:wu,[bu]:Mu,[Tu]:Su,[Au]:Eu,[wu]:Dr};function Xw(n,t){function e(){let L=!1,ft=new le,K=null,rt=new le(0,0,0,0);return{setMask:function(St){K!==St&&!L&&(n.colorMask(St,St,St,St),K=St)},setLocked:function(St){L=St},setClear:function(St,_t,Wt,_e,He){He===!0&&(St*=_e,_t*=_e,Wt*=_e),ft.set(St,_t,Wt,_e),rt.equals(ft)===!1&&(n.clearColor(St,_t,Wt,_e),rt.copy(ft))},reset:function(){L=!1,K=null,rt.set(-1,0,0,0)}}}function i(){let L=!1,ft=!1,K=null,rt=null,St=null;return{setReversed:function(_t){if(ft!==_t){let Wt=t.get("EXT_clip_control");ft?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let _e=St;St=null,this.setClear(_e)}ft=_t},getReversed:function(){return ft},setTest:function(_t){_t?H(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(_t){K!==_t&&!L&&(n.depthMask(_t),K=_t)},setFunc:function(_t){if(ft&&(_t=Ww[_t]),rt!==_t){switch(_t){case Mu:n.depthFunc(n.NEVER);break;case bu:n.depthFunc(n.ALWAYS);break;case Su:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Eu:n.depthFunc(n.EQUAL);break;case wu:n.depthFunc(n.GEQUAL);break;case Tu:n.depthFunc(n.GREATER);break;case Au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=_t}},setLocked:function(_t){L=_t},setClear:function(_t){St!==_t&&(ft&&(_t=1-_t),n.clearDepth(_t),St=_t)},reset:function(){L=!1,K=null,rt=null,St=null,ft=!1}}}function s(){let L=!1,ft=null,K=null,rt=null,St=null,_t=null,Wt=null,_e=null,He=null;return{setTest:function(ie){L||(ie?H(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(ie){ft!==ie&&!L&&(n.stencilMask(ie),ft=ie)},setFunc:function(ie,Nn,ui){(K!==ie||rt!==Nn||St!==ui)&&(n.stencilFunc(ie,Nn,ui),K=ie,rt=Nn,St=ui)},setOp:function(ie,Nn,ui){(_t!==ie||Wt!==Nn||_e!==ui)&&(n.stencilOp(ie,Nn,ui),_t=ie,Wt=Nn,_e=ui)},setLocked:function(ie){L=ie},setClear:function(ie){He!==ie&&(n.clearStencil(ie),He=ie)},reset:function(){L=!1,ft=null,K=null,rt=null,St=null,_t=null,Wt=null,_e=null,He=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,y=null,P=null,T=null,w=new Vt(0,0,0),R=0,S=!1,_=null,C=null,F=null,N=null,k=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=Y>=1):U.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=Y>=2);let G=null,ot={},at=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),Ut=new le().fromArray(at),Z=new le().fromArray(Rt);function Q(L,ft,K,rt){let St=new Uint8Array(4),_t=n.createTexture();n.bindTexture(L,_t),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<K;Wt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(ft+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return _t}let W={};W[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(Dr),Tt(!1),Lt(mm),H(n.CULL_FACE),I(ji);function H(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function tt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function st(L,ft){return u[L]!==ft?(n.bindFramebuffer(L,ft),u[L]=ft,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Mt(L,ft){let K=d,rt=!1;if(L){K=f.get(ft),K===void 0&&(K=[],f.set(ft,K));let St=L.textures;if(K.length!==St.length||K[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Wt=St.length;_t<Wt;_t++)K[_t]=n.COLOR_ATTACHMENT0+_t;K.length=St.length,rt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,rt=!0);rt&&n.drawBuffers(K)}function mt(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let Dt={[bs]:n.FUNC_ADD,[ov]:n.FUNC_SUBTRACT,[av]:n.FUNC_REVERSE_SUBTRACT};Dt[lv]=n.MIN,Dt[cv]=n.MAX;let Ht={[hv]:n.ZERO,[uv]:n.ONE,[fv]:n.SRC_COLOR,[_u]:n.SRC_ALPHA,[yv]:n.SRC_ALPHA_SATURATE,[gv]:n.DST_COLOR,[pv]:n.DST_ALPHA,[dv]:n.ONE_MINUS_SRC_COLOR,[vu]:n.ONE_MINUS_SRC_ALPHA,[xv]:n.ONE_MINUS_DST_COLOR,[mv]:n.ONE_MINUS_DST_ALPHA,[_v]:n.CONSTANT_COLOR,[vv]:n.ONE_MINUS_CONSTANT_COLOR,[Mv]:n.CONSTANT_ALPHA,[bv]:n.ONE_MINUS_CONSTANT_ALPHA};function I(L,ft,K,rt,St,_t,Wt,_e,He,ie){if(L===ji){x===!0&&(tt(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),L!==rv){if(L!==m||ie!==S){if((p!==bs||y!==bs)&&(n.blendEquation(n.FUNC_ADD),p=bs,y=bs),ie)switch(L){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gm:n.blendFunc(n.ONE,n.ONE);break;case xm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ym:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gm:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ym:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,v=null,P=null,T=null,w.set(0,0,0),R=0,m=L,S=ie}return}St=St||ft,_t=_t||K,Wt=Wt||rt,(ft!==p||St!==y)&&(n.blendEquationSeparate(Dt[ft],Dt[St]),p=ft,y=St),(K!==b||rt!==v||_t!==P||Wt!==T)&&(n.blendFuncSeparate(Ht[K],Ht[rt],Ht[_t],Ht[Wt]),b=K,v=rt,P=_t,T=Wt),(_e.equals(w)===!1||He!==R)&&(n.blendColor(_e.r,_e.g,_e.b,He),w.copy(_e),R=He),m=L,S=!1}function Bt(L,ft){L.side===Re?tt(n.CULL_FACE):H(n.CULL_FACE);let K=L.side===Xe;ft&&(K=!K),Tt(K),L.blending===Rr&&L.transparent===!1?I(ji):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;a.setTest(rt),rt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(L){_!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),_=L)}function Lt(L){L!==iv?(H(n.CULL_FACE),L!==C&&(L===mm?n.cullFace(n.BACK):L===sv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),C=L}function yt(L){L!==F&&(O&&n.lineWidth(L),F=L)}function Yt(L,ft,K){L?(H(n.POLYGON_OFFSET_FILL),(N!==ft||k!==K)&&(n.polygonOffset(ft,K),N=ft,k=K)):tt(n.POLYGON_OFFSET_FILL)}function wt(L){L?H(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function A(L){L===void 0&&(L=n.TEXTURE0+j-1),G!==L&&(n.activeTexture(L),G=L)}function M(L,ft,K){K===void 0&&(G===null?K=n.TEXTURE0+j-1:K=G);let rt=ot[K];rt===void 0&&(rt={type:void 0,texture:void 0},ot[K]=rt),(rt.type!==L||rt.texture!==ft)&&(G!==K&&(n.activeTexture(K),G=K),n.bindTexture(L,ft||W[L]),rt.type=L,rt.texture=ft)}function V(){let L=ot[G];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(L){Ut.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Ut.copy(L))}function ut(L){Z.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function zt(L,ft){let K=c.get(ft);K===void 0&&(K=new WeakMap,c.set(ft,K));let rt=K.get(L);rt===void 0&&(rt=n.getUniformBlockIndex(ft,L.name),K.set(L,rt))}function Ot(L,ft){let rt=c.get(ft).get(L);l.get(ft)!==rt&&(n.uniformBlockBinding(ft,rt,L.__bindingPointIndex),l.set(ft,rt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,ot={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,y=null,P=null,T=null,w=new Vt(0,0,0),R=0,S=!1,_=null,C=null,F=null,N=null,k=null,Ut.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:tt,bindFramebuffer:st,drawBuffers:Mt,useProgram:mt,setBlending:I,setMaterial:Bt,setFlipSided:Tt,setCullFace:Lt,setLineWidth:yt,setPolygonOffset:Yt,setScissorTest:wt,activeTexture:A,bindTexture:M,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:it,texImage3D:pt,updateUBOMapping:zt,uniformBlockBinding:Ot,texStorage2D:Zt,texStorage3D:$,texSubImage2D:et,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:bt,scissor:xt,viewport:ut,reset:$t}}function mg(n,t,e,i){let s=qw(i);switch(e){case Bg:return n*t;case Vg:return n*t;case kg:return n*t*2;case Yf:return n*t/s.components*s.byteLength;case $f:return n*t/s.components*s.byteLength;case Hg:return n*t*2/s.components*s.byteLength;case Zf:return n*t*2/s.components*s.byteLength;case zg:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case Kf:return n*t*4/s.components*s.byteLength;case Pl:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Du:case Nu:return Math.max(n,16)*Math.max(t,8)/4;case Iu:case Lu:return Math.max(n,8)*Math.max(t,8)/2;case Uu:case Fu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ku:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $u:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ju:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nl:case ju:case Qu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gg:case tf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ef:case nf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qw(n){switch(n){case Si:case Ug:return{byteLength:1,components:1};case jo:case Fg:case Pi:return{byteLength:2,components:1};case Xf:case qf:return{byteLength:2,components:4};case Ts:case Wf:case ti:return{byteLength:4,components:1};case Og:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Yw(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):ta("canvas")}function x(A,M,V){let J=1,nt=wt(A);if((nt.width>V||nt.height>V)&&(J=V/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let et=Math.floor(J*nt.width),At=Math.floor(J*nt.height);u===void 0&&(u=g(et,At));let ht=M?g(et,At):u;return ht.width=et,ht.height=At,ht.getContext("2d").drawImage(A,0,0,et,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+et+"x"+At+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,M,V,J,nt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let et=M;if(M===n.RED&&(V===n.FLOAT&&(et=n.R32F),V===n.HALF_FLOAT&&(et=n.R16F),V===n.UNSIGNED_BYTE&&(et=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.R8UI),V===n.UNSIGNED_SHORT&&(et=n.R16UI),V===n.UNSIGNED_INT&&(et=n.R32UI),V===n.BYTE&&(et=n.R8I),V===n.SHORT&&(et=n.R16I),V===n.INT&&(et=n.R32I)),M===n.RG&&(V===n.FLOAT&&(et=n.RG32F),V===n.HALF_FLOAT&&(et=n.RG16F),V===n.UNSIGNED_BYTE&&(et=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RG8UI),V===n.UNSIGNED_SHORT&&(et=n.RG16UI),V===n.UNSIGNED_INT&&(et=n.RG32UI),V===n.BYTE&&(et=n.RG8I),V===n.SHORT&&(et=n.RG16I),V===n.INT&&(et=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGB8UI),V===n.UNSIGNED_SHORT&&(et=n.RGB16UI),V===n.UNSIGNED_INT&&(et=n.RGB32UI),V===n.BYTE&&(et=n.RGB8I),V===n.SHORT&&(et=n.RGB16I),V===n.INT&&(et=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),V===n.UNSIGNED_INT&&(et=n.RGBA32UI),V===n.BYTE&&(et=n.RGBA8I),V===n.SHORT&&(et=n.RGBA16I),V===n.INT&&(et=n.RGBA32I)),M===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),M===n.RGBA){let At=nt?hc:Kt.getTransfer(J);V===n.FLOAT&&(et=n.RGBA32F),V===n.HALF_FLOAT&&(et=n.RGBA16F),V===n.UNSIGNED_BYTE&&(et=At===se?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(A,M){let V;return A?M===null||M===Ts||M===Ur?V=n.DEPTH24_STENCIL8:M===ti?V=n.DEPTH32F_STENCIL8:M===jo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ts||M===Ur?V=n.DEPTH_COMPONENT24:M===ti?V=n.DEPTH_COMPONENT32F:M===jo&&(V=n.DEPTH_COMPONENT16),V}function P(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&h.delete(M)}function w(A){let M=A.target;M.removeEventListener("dispose",w),_(M)}function R(A){let M=i.get(A);if(M.__webglInit===void 0)return;let V=A.source,J=f.get(V);if(J){let nt=J[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(A),Object.keys(J).length===0&&f.delete(V)}i.remove(A)}function S(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let V=A.source,J=f.get(V);delete J[M.__cacheKey],o.memory.textures--}function _(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let nt=0;nt<M.__webglFramebuffer[J].length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[J][nt]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=A.textures;for(let J=0,nt=V.length;J<nt;J++){let et=i.get(V[J]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(A)}let C=0;function F(){C=0}function N(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function k(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function j(A,M){let V=i.get(A);if(A.isVideoTexture&&yt(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,A,M);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function O(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function Y(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,M);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function U(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Q(V,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let G={[bi]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[Pu]:n.MIRRORED_REPEAT},ot={[mn]:n.NEAREST,[Dv]:n.NEAREST_MIPMAP_NEAREST,[tl]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Vh]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},at={[Uv]:n.NEVER,[kv]:n.ALWAYS,[Fv]:n.LESS,[Xg]:n.LEQUAL,[Ov]:n.EQUAL,[Vv]:n.GEQUAL,[Bv]:n.GREATER,[zv]:n.NOTEQUAL};function Rt(A,M){if(M.type===ti&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===pn||M.magFilter===Vh||M.magFilter===tl||M.magFilter===_i||M.minFilter===pn||M.minFilter===Vh||M.minFilter===tl||M.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,G[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,G[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,G[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ot[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==tl&&M.minFilter!==_i||M.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ut(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let J=M.source,nt=f.get(J);nt===void 0&&(nt={},f.set(J,nt));let et=k(M);if(et!==A.__cacheKey){nt[et]===void 0&&(nt[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[et].usedTimes++;let At=nt[A.__cacheKey];At!==void 0&&(nt[A.__cacheKey].usedTimes--,At.usedTimes===0&&S(M)),A.__cacheKey=et,A.__webglTexture=nt[et].texture}return V}function Z(A,M,V){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let nt=Ut(A,M),et=M.source;e.bindTexture(J,A.__webglTexture,n.TEXTURE0+V);let At=i.get(et);if(et.version!==At.__version||nt===!0){e.activeTexture(n.TEXTURE0+V);let ht=Kt.getPrimaries(Kt.workingColorSpace),bt=M.colorSpace===Ji?null:Kt.getPrimaries(M.colorSpace),Zt=M.colorSpace===Ji||ht===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let $=x(M.image,!1,s.maxTextureSize);$=Yt(M,$);let it=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),xt=v(M.internalFormat,it,pt,M.colorSpace,M.isVideoTexture);Rt(J,M);let ut,zt=M.mipmaps,Ot=M.isVideoTexture!==!0,$t=At.__version===void 0||nt===!0,L=et.dataReady,ft=P(M,$);if(M.isDepthTexture)xt=y(M.format===Fr,M.type),$t&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,xt,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,xt,$.width,$.height,0,it,pt,null));else if(M.isDataTexture)if(zt.length>0){Ot&&$t&&e.texStorage2D(n.TEXTURE_2D,ft,xt,zt[0].width,zt[0].height);for(let K=0,rt=zt.length;K<rt;K++)ut=zt[K],Ot?L&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ut.width,ut.height,it,pt,ut.data):e.texImage2D(n.TEXTURE_2D,K,xt,ut.width,ut.height,0,it,pt,ut.data);M.generateMipmaps=!1}else Ot?($t&&e.texStorage2D(n.TEXTURE_2D,ft,xt,$.width,$.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,it,pt,$.data)):e.texImage2D(n.TEXTURE_2D,0,xt,$.width,$.height,0,it,pt,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ot&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,xt,zt[0].width,zt[0].height,$.depth);for(let K=0,rt=zt.length;K<rt;K++)if(ut=zt[K],M.format!==zn)if(it!==null)if(Ot){if(L)if(M.layerUpdates.size>0){let St=mg(ut.width,ut.height,M.format,M.type);for(let _t of M.layerUpdates){let Wt=ut.data.subarray(_t*St/ut.data.BYTES_PER_ELEMENT,(_t+1)*St/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,_t,ut.width,ut.height,1,it,Wt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ut.width,ut.height,$.depth,it,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,xt,ut.width,ut.height,$.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ut.width,ut.height,$.depth,it,pt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,xt,ut.width,ut.height,$.depth,0,it,pt,ut.data)}else{Ot&&$t&&e.texStorage2D(n.TEXTURE_2D,ft,xt,zt[0].width,zt[0].height);for(let K=0,rt=zt.length;K<rt;K++)ut=zt[K],M.format!==zn?it!==null?Ot?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ut.width,ut.height,it,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,K,xt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ut.width,ut.height,it,pt,ut.data):e.texImage2D(n.TEXTURE_2D,K,xt,ut.width,ut.height,0,it,pt,ut.data)}else if(M.isDataArrayTexture)if(Ot){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,xt,$.width,$.height,$.depth),L)if(M.layerUpdates.size>0){let K=mg($.width,$.height,M.format,M.type);for(let rt of M.layerUpdates){let St=$.data.subarray(rt*K/$.data.BYTES_PER_ELEMENT,(rt+1)*K/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,$.width,$.height,1,it,pt,St)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,it,pt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,$.width,$.height,$.depth,0,it,pt,$.data);else if(M.isData3DTexture)Ot?($t&&e.texStorage3D(n.TEXTURE_3D,ft,xt,$.width,$.height,$.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,it,pt,$.data)):e.texImage3D(n.TEXTURE_3D,0,xt,$.width,$.height,$.depth,0,it,pt,$.data);else if(M.isFramebufferTexture){if($t)if(Ot)e.texStorage2D(n.TEXTURE_2D,ft,xt,$.width,$.height);else{let K=$.width,rt=$.height;for(let St=0;St<ft;St++)e.texImage2D(n.TEXTURE_2D,St,xt,K,rt,0,it,pt,null),K>>=1,rt>>=1}}else if(zt.length>0){if(Ot&&$t){let K=wt(zt[0]);e.texStorage2D(n.TEXTURE_2D,ft,xt,K.width,K.height)}for(let K=0,rt=zt.length;K<rt;K++)ut=zt[K],Ot?L&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,it,pt,ut):e.texImage2D(n.TEXTURE_2D,K,xt,it,pt,ut);M.generateMipmaps=!1}else if(Ot){if($t){let K=wt($);e.texStorage2D(n.TEXTURE_2D,ft,xt,K.width,K.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it,pt,$)}else e.texImage2D(n.TEXTURE_2D,0,xt,it,pt,$);m(M)&&p(J),At.__version=et.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Q(A,M,V){if(M.image.length!==6)return;let J=Ut(A,M),nt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let et=i.get(nt);if(nt.version!==et.__version||J===!0){e.activeTexture(n.TEXTURE0+V);let At=Kt.getPrimaries(Kt.workingColorSpace),ht=M.colorSpace===Ji?null:Kt.getPrimaries(M.colorSpace),bt=M.colorSpace===Ji||At===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Zt=M.isCompressedTexture||M.image[0].isCompressedTexture,$=M.image[0]&&M.image[0].isDataTexture,it=[];for(let rt=0;rt<6;rt++)!Zt&&!$?it[rt]=x(M.image[rt],!0,s.maxCubemapSize):it[rt]=$?M.image[rt].image:M.image[rt],it[rt]=Yt(M,it[rt]);let pt=it[0],xt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),zt=v(M.internalFormat,xt,ut,M.colorSpace),Ot=M.isVideoTexture!==!0,$t=et.__version===void 0||J===!0,L=nt.dataReady,ft=P(M,pt);Rt(n.TEXTURE_CUBE_MAP,M);let K;if(Zt){Ot&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,zt,pt.width,pt.height);for(let rt=0;rt<6;rt++){K=it[rt].mipmaps;for(let St=0;St<K.length;St++){let _t=K[St];M.format!==zn?xt!==null?Ot?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,zt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,_t.width,_t.height,xt,ut,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,zt,_t.width,_t.height,0,xt,ut,_t.data)}}}else{if(K=M.mipmaps,Ot&&$t){K.length>0&&ft++;let rt=wt(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,zt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if($){Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,it[rt].width,it[rt].height,xt,ut,it[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,zt,it[rt].width,it[rt].height,0,xt,ut,it[rt].data);for(let St=0;St<K.length;St++){let Wt=K[St].image[rt].image;Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Wt.width,Wt.height,xt,ut,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,zt,Wt.width,Wt.height,0,xt,ut,Wt.data)}}else{Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,xt,ut,it[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,zt,xt,ut,it[rt]);for(let St=0;St<K.length;St++){let _t=K[St];Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,xt,ut,_t.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,zt,xt,ut,_t.image[rt])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),et.__version=nt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function W(A,M,V,J,nt,et){let At=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),bt=v(V.internalFormat,At,ht,V.colorSpace),Zt=i.get(M),$=i.get(V);if($.__renderTarget=M,!Zt.__hasExternalTextures){let it=Math.max(1,M.width>>et),pt=Math.max(1,M.height>>et);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,et,bt,it,pt,M.depth,0,At,ht,null):e.texImage2D(nt,et,bt,it,pt,0,At,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Lt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,nt,$.__webglTexture,0,Tt(M)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,nt,$.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(A,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let J=M.depthTexture,nt=J&&J.isDepthTexture?J.type:null,et=y(M.stencilBuffer,nt),At=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Tt(M);Lt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,et,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,et,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,A)}else{let J=M.textures;for(let nt=0;nt<J.length;nt++){let et=J[nt],At=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),bt=v(et.internalFormat,At,ht,et.colorSpace),Zt=Tt(M);V&&Lt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,bt,M.width,M.height):Lt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,bt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,bt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let nt=J.__webglTexture,et=Tt(M);if(M.depthTexture.format===Cr)Lt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Fr)Lt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function st(A){let M=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=J}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");tt(M.__webglFramebuffer,A)}else if(V){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),H(M.__webglDepthbuffer[J],A,!1);else{let nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),H(M.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(A,M,V){let J=i.get(A);M!==void 0&&W(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&st(A)}function mt(A){let M=A.texture,V=i.get(A),J=i.get(M);A.addEventListener("dispose",w);let nt=A.textures,et=A.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,o.memory.textures++),et){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let bt=0;bt<M.mipmaps.length;bt++)V.__webglFramebuffer[ht][bt]=n.createFramebuffer()}else V.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)V.__webglFramebuffer[ht]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(At)for(let ht=0,bt=nt.length;ht<bt;ht++){let Zt=i.get(nt[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Lt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<nt.length;ht++){let bt=nt[ht];V.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let Zt=r.convert(bt.format,bt.colorSpace),$=r.convert(bt.type),it=v(bt.internalFormat,Zt,$,bt.colorSpace,A.isXRRenderTarget===!0),pt=Tt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,it,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),H(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)W(V.__webglFramebuffer[ht][bt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt);else W(V.__webglFramebuffer[ht],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ht=0,bt=nt.length;ht<bt;ht++){let Zt=nt[ht],$=i.get(Zt);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),Rt(n.TEXTURE_2D,Zt),W(V.__webglFramebuffer,A,Zt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(Zt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Rt(ht,M),M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)W(V.__webglFramebuffer[bt],A,M,n.COLOR_ATTACHMENT0,ht,bt);else W(V.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ht,0);m(M)&&p(ht),e.unbindTexture()}A.depthBuffer&&st(A)}function Dt(A){let M=A.textures;for(let V=0,J=M.length;V<J;V++){let nt=M[V];if(m(nt)){let et=b(A),At=i.get(nt).__webglTexture;e.bindTexture(et,At),p(et),e.unbindTexture()}}}let Ht=[],I=[];function Bt(A){if(A.samples>0){if(Lt(A)===!1){let M=A.textures,V=A.width,J=A.height,nt=n.COLOR_BUFFER_BIT,et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(A),ht=M.length>1;if(ht)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let Zt=i.get(M[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,nt,n.NEAREST),l===!0&&(Ht.length=0,I.length=0,Ht.push(n.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ht.push(et),I.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let Zt=i.get(M[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Tt(A){return Math.min(s.maxSamples,A.samples)}function Lt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Yt(A,M){let V=A.colorSpace,J=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Wr&&V!==Ji&&(Kt.getTransfer(V)===se?(J!==zn||nt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=U,this.rebindTextures=Mt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Lt}function $w(n,t){function e(i,s=Ji){let r,o=Kt.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===Xf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Og)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ug)return n.BYTE;if(i===Fg)return n.SHORT;if(i===jo)return n.UNSIGNED_SHORT;if(i===Wf)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Bg)return n.ALPHA;if(i===zg)return n.RGB;if(i===zn)return n.RGBA;if(i===Vg)return n.LUMINANCE;if(i===kg)return n.LUMINANCE_ALPHA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===Yf)return n.RED;if(i===$f)return n.RED_INTEGER;if(i===Hg)return n.RG;if(i===Zf)return n.RG_INTEGER;if(i===Kf)return n.RGBA_INTEGER;if(i===Pl||i===Il||i===Dl||i===Ll)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Iu||i===Du||i===Lu||i===Nu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uu||i===Fu||i===Ou)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uu||i===Fu)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ou)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bu||i===zu||i===Vu||i===ku||i===Hu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===$u||i===Zu||i===Ku||i===Ju)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ku)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$u)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zu)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ku)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ju)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nl||i===ju||i===Qu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nl)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gg||i===tf||i===ef||i===nf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ef)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xf=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zw={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new on({vertexShader:Kw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new yf,m=e.getContextAttributes(),p=null,b=null,v=[],y=[],P=new dt,T=null,w=new ze;w.viewport=new le;let R=new ze;R.viewport=new le;let S=[w,R],_=new xf,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=v[Z];return Q===void 0&&(Q=new $o,v[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=v[Z];return Q===void 0&&(Q=new $o,v[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=v[Z];return Q===void 0&&(Q=new $o,v[Z]=Q),Q.getHandSpace()};function N(Z){let Q=y.indexOf(Z.inputSource);if(Q===-1)return;let W=v[Q];W!==void 0&&(W.update(Z.inputSource,Z.frame,c||o),W.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<v.length;Z++){let Q=y[Z];Q!==null&&(y[Z]=null,v[Z].disconnect(Q))}C=null,F=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new rn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,W=null,H=null;m.depth&&(H=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Fr:Cr,W=m.stencil?Ur:Ts);let tt={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new rn(f.textureWidth,f.textureHeight,{format:zn,type:Si,depthTexture:new Gl(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(Z){for(let Q=0;Q<Z.removed.length;Q++){let W=Z.removed[Q],H=y.indexOf(W);H>=0&&(y[H]=null,v[H].disconnect(W))}for(let Q=0;Q<Z.added.length;Q++){let W=Z.added[Q],H=y.indexOf(W);if(H===-1){for(let st=0;st<v.length;st++)if(st>=y.length){y.push(W),H=st;break}else if(y[st]===null){y[st]=W,H=st;break}if(H===-1)break}let tt=v[H];tt&&tt.connect(W)}}let O=new D,Y=new D;function U(Z,Q,W){O.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(W.matrixWorld);let H=O.distanceTo(Y),tt=Q.projectionMatrix.elements,st=W.projectionMatrix.elements,Mt=tt[14]/(tt[10]-1),mt=tt[14]/(tt[10]+1),Dt=(tt[9]+1)/tt[5],Ht=(tt[9]-1)/tt[5],I=(tt[8]-1)/tt[0],Bt=(st[8]+1)/st[0],Tt=Mt*I,Lt=Mt*Bt,yt=H/(-I+Bt),Yt=yt*-I;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),tt[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let wt=Mt+yt,A=mt+yt,M=Tt-Yt,V=Lt+(H-Yt),J=Dt*mt/A*wt,nt=Ht*mt/A*wt;Z.projectionMatrix.makePerspective(M,V,J,nt,wt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function G(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,W=Z.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(W=x.depthFar)),_.near=R.near=w.near=Q,_.far=R.far=w.far=W,(C!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,F=_.far),w.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,_.layers.mask=w.layers.mask|R.layers.mask;let H=Z.parent,tt=_.cameras;G(_,H);for(let st=0;st<tt.length;st++)G(tt[st],H);tt.length===2?U(_,w,R):_.projectionMatrix.copy(w.projectionMatrix),ot(Z,_,H)};function ot(Z,Q,W){W===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(W.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let at=null;function Rt(Z,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let W=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let H=!1;W.length!==_.cameras.length&&(_.cameras.length=0,H=!0);for(let st=0;st<W.length;st++){let Mt=W[st],mt=null;if(d!==null)mt=d.getViewport(Mt);else{let Ht=u.getViewSubImage(f,Mt);mt=Ht.viewport,st===0&&(t.setRenderTargetTextures(b,Ht.colorTexture,f.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(b))}let Dt=S[st];Dt===void 0&&(Dt=new ze,Dt.layers.enable(st),Dt.viewport=new le,S[st]=Dt),Dt.matrix.fromArray(Mt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Mt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(mt.x,mt.y,mt.width,mt.height),st===0&&(_.matrix.copy(Dt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),H===!0&&_.cameras.push(Dt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")){let st=u.getDepthInformation(W[0]);st&&st.isValid&&st.texture&&x.init(t,st,s.renderState)}}for(let W=0;W<v.length;W++){let H=y[W],tt=v[W];H!==null&&tt!==void 0&&tt.update(H,Q,c||o)}at&&at(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ut=new Kg;Ut.setAnimationLoop(Rt),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},vs=new ei,jw=new ee;function Qw(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Zg(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(jw.makeRotationFromEuler(vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(b,P);let T=t.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function h(b){let v=u();b.__bindingPointIndex=v;let y=n.createBuffer(),P=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],y=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,w=y.length;T<w;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,_=R.length;S<_;S++){let C=R[S];if(d(C,T,S,P)===!0){let F=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],k=0;for(let j=0;j<N.length;j++){let O=N[j],Y=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,F+k,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,y,P){let T=b.value,w=v+"_"+y;if(P[w]===void 0)return typeof T=="number"||typeof T=="boolean"?P[w]=T:P[w]=T.clone(),!0;{let R=P[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){let v=b.uniforms,y=0,P=16;for(let w=0,R=v.length;w<R;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,C=S.length;_<C;_++){let F=S[_],N=Array.isArray(F.value)?F.value:[F.value];for(let k=0,j=N.length;k<j;k++){let O=N[k],Y=x(O),U=y%P,G=U%Y.boundary,ot=U+G;y+=G,ot!==0&&P-ot<Y.storage&&(y+=P-ot),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=Y.storage}}}let T=y%P;return T>0&&(y+=P-T),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wl=class{constructor(t={}){let{canvas:e=sM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Qi,this.toneMappingExposure=1;let y=this,P=!1,T=0,w=0,R=null,S=-1,_=null,C=new le,F=new le,N=null,k=new Vt(0),j=0,O=e.width,Y=e.height,U=1,G=null,ot=null,at=new le(0,0,O,Y),Rt=new le(0,0,O,Y),Ut=!1,Z=new na,Q=!1,W=!1,H=new ee,tt=new ee,st=new D,Mt=new le,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Ht(){return R===null?U:1}let I=i;function Bt(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),I===null){let B="webgl2";if(I=Bt(B,E),I===null)throw Bt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Tt,Lt,yt,Yt,wt,A,M,V,J,nt,et,At,ht,bt,Zt,$,it,pt,xt,ut,zt,Ot,$t,L;function ft(){Tt=new gE(I),Tt.init(),Ot=new $w(I,Tt),Lt=new hE(I,Tt,t,Ot),yt=new Xw(I,Tt),Lt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Yt=new _E(I),wt=new Dw,A=new Yw(I,Tt,yt,wt,Lt,Ot,Yt),M=new fE(y),V=new mE(y),J=new TM(I),$t=new lE(I,J),nt=new xE(I,J,Yt,$t),et=new ME(I,nt,J,Yt),xt=new vE(I,Lt,A),$=new uE(wt),At=new Iw(y,M,V,Tt,Lt,$t,$),ht=new Qw(y,wt),bt=new Nw,Zt=new Vw(Tt),pt=new aE(y,M,V,yt,et,d,l),it=new Gw(y,et,Lt),L=new t1(I,Yt,Lt,yt),ut=new cE(I,Tt,Yt),zt=new yE(I,Tt,Yt),Yt.programs=At.programs,y.capabilities=Lt,y.extensions=Tt,y.properties=wt,y.renderLists=bt,y.shadowMap=it,y.state=yt,y.info=Yt}ft();let K=new _f(y,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(O,Y,!1))},this.getSize=function(E){return E.set(O,Y)},this.setSize=function(E,B,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,Y=B,e.width=Math.floor(E*U),e.height=Math.floor(B*U),X===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(O*U,Y*U).floor()},this.setDrawingBufferSize=function(E,B,X){O=E,Y=B,U=X,e.width=Math.floor(E*X),e.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,B,X,q){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,B,X,q),yt.viewport(C.copy(at).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(Rt)},this.setScissor=function(E,B,X,q){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,B,X,q),yt.scissor(F.copy(Rt).multiplyScalar(U).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(E){yt.setScissorTest(Ut=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(E=!0,B=!0,X=!0){let q=0;if(E){let z=!1;if(R!==null){let lt=R.texture.format;z=lt===Kf||lt===Zf||lt===$f}if(z){let lt=R.texture.type,vt=lt===Si||lt===Ts||lt===jo||lt===Ur||lt===Xf||lt===qf,Ct=pt.getClearColor(),Pt=pt.getClearAlpha(),kt=Ct.r,Xt=Ct.g,It=Ct.b;vt?(g[0]=kt,g[1]=Xt,g[2]=It,g[3]=Pt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=kt,x[1]=Xt,x[2]=It,x[3]=Pt,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}B&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Zt.dispose(),wt.dispose(),M.dispose(),V.dispose(),et.dispose(),$t.dispose(),L.dispose(),At.dispose(),K.dispose(),K.removeEventListener("sessionstart",am),K.removeEventListener("sessionend",lm),ps.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=Yt.autoReset,B=it.enabled,X=it.autoUpdate,q=it.needsUpdate,z=it.type;ft(),Yt.autoReset=E,it.enabled=B,it.autoUpdate=X,it.needsUpdate=q,it.type=z}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){let B=E.target;B.removeEventListener("dispose",Wt),_e(B)}function _e(E){He(E),wt.remove(E)}function He(E){let B=wt.get(E).programs;B!==void 0&&(B.forEach(function(X){At.releaseProgram(X)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,q,z,lt){B===null&&(B=mt);let vt=z.isMesh&&z.matrixWorld.determinant()<0,Ct=tv(E,B,X,q,z);yt.setMaterial(q,vt);let Pt=X.index,kt=1;if(q.wireframe===!0){if(Pt=nt.getWireframeAttribute(X),Pt===void 0)return;kt=2}let Xt=X.drawRange,It=X.attributes.position,Jt=Xt.start*kt,he=(Xt.start+Xt.count)*kt;lt!==null&&(Jt=Math.max(Jt,lt.start*kt),he=Math.min(he,(lt.start+lt.count)*kt)),Pt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,Pt.count)):It!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,It.count));let fe=he-Jt;if(fe<0||fe===1/0)return;$t.setup(z,q,Ct,X,Pt);let sn,Qt=ut;if(Pt!==null&&(sn=J.get(Pt),Qt=zt,Qt.setIndex(sn)),z.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Ht()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(z.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),yt.setLineWidth(Nt*Ht()),z.isLineSegments?Qt.setMode(I.LINES):z.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else z.isPoints?Qt.setMode(I.POINTS):z.isSprite&&Qt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Nt=z._multiDrawStarts,fi=z._multiDrawCounts,te=z._multiDrawCount,Un=Pt?J.get(Pt).bytesPerElement:1,cr=wt.get(q).currentProgram.getUniforms();for(let hn=0;hn<te;hn++)cr.setValue(I,"_gl_DrawID",hn),Qt.render(Nt[hn]/Un,fi[hn])}else if(z.isInstancedMesh)Qt.renderInstances(Jt,fe,z.count);else if(X.isInstancedBufferGeometry){let Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,fi=Math.min(X.instanceCount,Nt);Qt.renderInstances(Jt,fe,fi)}else Qt.render(Jt,fe)};function ie(E,B,X){E.transparent===!0&&E.side===Re&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,Qa(E,B,X),E.side=ts,E.needsUpdate=!0,Qa(E,B,X),E.side=Re):Qa(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=Zt.get(X),p.init(B),v.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){let Ct=lt[vt];ie(Ct,X,z),q.add(Ct)}else ie(lt,X,z),q.add(lt)}),v.pop(),p=null,q},this.compileAsync=function(E,B,X=null){let q=this.compile(E,B,X);return new Promise(z=>{function lt(){if(q.forEach(function(vt){wt.get(vt).currentProgram.isReady()&&q.delete(vt)}),q.size===0){z(E);return}setTimeout(lt,10)}Tt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Nn=null;function ui(E){Nn&&Nn(E)}function am(){ps.stop()}function lm(){ps.start()}let ps=new Kg;ps.setAnimationLoop(ui),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(E){Nn=E,K.setAnimationLoop(E),E===null?ps.stop():ps.start()},K.addEventListener("sessionstart",am),K.addEventListener("sessionend",lm),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,R),p=Zt.get(E,v.length),p.init(B),v.push(p),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(tt),W=this.localClippingEnabled,Q=$.init(this.clippingPlanes,W),m=bt.get(E,b.length),m.init(),b.push(m),K.enabled===!0&&K.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&zh(lt,B,-1/0,y.sortObjects)}zh(E,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(G,ot),Dt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Dt&&pt.addToRenderList(m,E),this.info.render.frame++,Q===!0&&$.beginShadows();let X=p.state.shadowsArray;it.render(X,E,B),Q===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let lt=B.cameras;if(z.length>0)for(let vt=0,Ct=lt.length;vt<Ct;vt++){let Pt=lt[vt];hm(q,z,E,Pt)}Dt&&pt.render(E);for(let vt=0,Ct=lt.length;vt<Ct;vt++){let Pt=lt[vt];cm(m,E,Pt,Pt.viewport)}}else z.length>0&&hm(q,z,E,B),Dt&&pt.render(E),cm(m,E,B);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,B),$t.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],Q===!0&&$.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function zh(E,B,X,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){q&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);let vt=et.update(E),Ct=E.material;Ct.visible&&m.push(E,vt,Ct,X,Mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let vt=et.update(E),Ct=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Mt.copy(vt.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Ct)){let Pt=vt.groups;for(let kt=0,Xt=Pt.length;kt<Xt;kt++){let It=Pt[kt],Jt=Ct[It.materialIndex];Jt&&Jt.visible&&m.push(E,vt,Jt,X,Mt.z,It)}}else Ct.visible&&m.push(E,vt,Ct,X,Mt.z,null)}}let lt=E.children;for(let vt=0,Ct=lt.length;vt<Ct;vt++)zh(lt[vt],B,X,q)}function cm(E,B,X,q){let z=E.opaque,lt=E.transmissive,vt=E.transparent;p.setupLightsView(X),Q===!0&&$.setGlobalState(y.clippingPlanes,X),q&&yt.viewport(C.copy(q)),z.length>0&&ja(z,B,X),lt.length>0&&ja(lt,B,X),vt.length>0&&ja(vt,B,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function hm(E,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new rn(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?Pi:Si,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let lt=p.state.transmissionRenderTarget[q.id],vt=q.viewport||C;lt.setSize(vt.z,vt.w);let Ct=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(k),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Dt&&pt.render(X);let Pt=y.toneMapping;y.toneMapping=Qi;let kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Q===!0&&$.setGlobalState(y.clippingPlanes,q),ja(E,X,q),A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let It=0,Jt=B.length;It<Jt;It++){let he=B[It],fe=he.object,sn=he.geometry,Qt=he.material,Nt=he.group;if(Qt.side===Re&&fe.layers.test(q.layers)){let fi=Qt.side;Qt.side=Xe,Qt.needsUpdate=!0,um(fe,X,q,sn,Qt,Nt),Qt.side=fi,Qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt))}y.setRenderTarget(Ct),y.setClearColor(k,j),kt!==void 0&&(q.viewport=kt),y.toneMapping=Pt}function ja(E,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,lt=E.length;z<lt;z++){let vt=E[z],Ct=vt.object,Pt=vt.geometry,kt=q===null?vt.material:q,Xt=vt.group;Ct.layers.test(X.layers)&&um(Ct,B,X,Pt,kt,Xt)}}function um(E,B,X,q,z,lt){E.onBeforeRender(y,B,X,q,z,lt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,B,X,q,E,lt),z.transparent===!0&&z.side===Re&&z.forceSinglePass===!1?(z.side=Xe,z.needsUpdate=!0,y.renderBufferDirect(X,B,q,z,E,lt),z.side=ts,z.needsUpdate=!0,y.renderBufferDirect(X,B,q,z,E,lt),z.side=Re):y.renderBufferDirect(X,B,q,z,E,lt),E.onAfterRender(y,B,X,q,z,lt)}function Qa(E,B,X){B.isScene!==!0&&(B=mt);let q=wt.get(E),z=p.state.lights,lt=p.state.shadowsArray,vt=z.state.version,Ct=At.getParameters(E,z.state,lt,B,X),Pt=At.getProgramCacheKey(Ct),kt=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?V:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Wt),kt=new Map,q.programs=kt);let Xt=kt.get(Pt);if(Xt!==void 0){if(q.currentProgram===Xt&&q.lightsStateVersion===vt)return dm(E,Ct),Xt}else Ct.uniforms=At.getUniforms(E),E.onBeforeCompile(Ct,y),Xt=At.acquireProgram(Ct,Pt),kt.set(Pt,Xt),q.uniforms=Ct.uniforms;let It=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=$.uniform),dm(E,Ct),q.needsLights=nv(E),q.lightsStateVersion=vt,q.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Xt,q.uniformsList=null,Xt}function fm(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function dm(E,B){let X=wt.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function tv(E,B,X,q,z){B.isScene!==!0&&(B=mt),A.resetTextureUnits();let lt=B.fog,vt=q.isMeshStandardMaterial?B.environment:null,Ct=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wr,Pt=(q.isMeshStandardMaterial?V:M).get(q.envMap||vt),kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,he=!!X.morphAttributes.color,fe=Qi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(fe=y.toneMapping);let sn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=sn!==void 0?sn.length:0,Nt=wt.get(q),fi=p.state.lights;if(Q===!0&&(W===!0||E!==_)){let Sn=E===_&&q.id===S;$.setState(q,E,Sn)}let te=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==fi.state.version||Nt.outputColorSpace!==Ct||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Pt||q.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==$.numPlanes||Nt.numIntersection!==$.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==Xt||Nt.morphTargets!==It||Nt.morphNormals!==Jt||Nt.morphColors!==he||Nt.toneMapping!==fe||Nt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Nt.__version=q.version);let Un=Nt.currentProgram;te===!0&&(Un=Qa(q,B,z));let cr=!1,hn=!1,Uo=!1,de=Un.getUniforms(),jn=Nt.uniforms;if(yt.useProgram(Un.program)&&(cr=!0,hn=!0,Uo=!0),q.id!==S&&(S=q.id,hn=!0),cr||_!==E){yt.buffers.depth.getReversed()?(H.copy(E.projectionMatrix),oM(H),aM(H),de.setValue(I,"projectionMatrix",H)):de.setValue(I,"projectionMatrix",E.projectionMatrix),de.setValue(I,"viewMatrix",E.matrixWorldInverse);let Gi=de.map.cameraPosition;Gi!==void 0&&Gi.setValue(I,st.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&de.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,hn=!0,Uo=!0)}if(z.isSkinnedMesh){de.setOptional(I,z,"bindMatrix"),de.setOptional(I,z,"bindMatrixInverse");let Sn=z.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),de.setValue(I,"boneTexture",Sn.boneTexture,A))}z.isBatchedMesh&&(de.setOptional(I,z,"batchingTexture"),de.setValue(I,"batchingTexture",z._matricesTexture,A),de.setOptional(I,z,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",z._indirectTexture,A),de.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",z._colorsTexture,A));let Fo=X.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0)&&xt.update(z,X,Un),(hn||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,de.setValue(I,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(jn.envMap.value=Pt,jn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(jn.envMapIntensity.value=B.environmentIntensity),hn&&(de.setValue(I,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&ev(jn,Uo),lt&&q.fog===!0&&ht.refreshFogUniforms(jn,lt),ht.refreshMaterialUniforms(jn,q,U,Y,p.state.transmissionRenderTarget[E.id]),Ir.upload(I,fm(Nt),jn,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ir.upload(I,fm(Nt),jn,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&de.setValue(I,"center",z.center),de.setValue(I,"modelViewMatrix",z.modelViewMatrix),de.setValue(I,"normalMatrix",z.normalMatrix),de.setValue(I,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Sn=q.uniformsGroups;for(let Gi=0,Wi=Sn.length;Gi<Wi;Gi++){let pm=Sn[Gi];L.update(pm,Un),L.bind(pm,Un)}}return Un}function ev(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function nv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,X){wt.get(E.texture).__webglTexture=B,wt.get(E.depthTexture).__webglTexture=X;let q=wt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let X=wt.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){R=E,T=B,w=X;let q=!0,z=null,lt=!1,vt=!1;if(E){let Pt=wt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Pt.__hasExternalTextures)A.rebindTextures(E,wt.get(E.texture).__webglTexture,wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&wt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(vt=!0);let Xt=wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[B])?z=Xt[B][X]:z=Xt[B],lt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?z=wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?z=Xt[X]:z=Xt,C.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest}else C.copy(at).multiplyScalar(U).floor(),F.copy(Rt).multiplyScalar(U).floor(),N=Ut;if(yt.bindFramebuffer(I.FRAMEBUFFER,z)&&q&&yt.drawBuffers(E,z),yt.viewport(C),yt.scissor(F),yt.setScissorTest(N),lt){let Pt=wt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,X)}else if(vt){let Pt=wt.get(E.texture),kt=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,X||0,kt)}S=-1},this.readRenderTargetPixels=function(E,B,X,q,z,lt,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){yt.bindFramebuffer(I.FRAMEBUFFER,Ct);try{let Pt=E.texture,kt=Pt.format,Xt=Pt.type;if(!Lt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z&&I.readPixels(B,X,q,z,Ot.convert(kt),Ot.convert(Xt),lt)}finally{let Pt=R!==null?wt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,q,z,lt,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){let Pt=E.texture,kt=Pt.format,Xt=Pt.type;if(!Lt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z){yt.bindFramebuffer(I.FRAMEBUFFER,Ct);let It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),I.readPixels(B,X,q,z,Ot.convert(kt),Ot.convert(Xt),0);let Jt=R!==null?wt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,Jt);let he=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await rM(I,he,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer(It),I.deleteSync(he),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(Wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-X),z=Math.floor(E.image.width*q),lt=Math.floor(E.image.height*q),vt=B!==null?B.x:0,Ct=B!==null?B.y:0;A.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,vt,Ct,z,lt),yt.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,q=null,z=0){E.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let lt,vt,Ct,Pt,kt,Xt,It,Jt,he,fe=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(lt=X.max.x-X.min.x,vt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,kt=X.min.y,Xt=X.isBox3?X.min.z:0):(lt=fe.width,vt=fe.height,Ct=fe.depth||1,Pt=0,kt=0,Xt=0),q!==null?(It=q.x,Jt=q.y,he=q.z):(It=0,Jt=0,he=0);let sn=Ot.convert(B.format),Qt=Ot.convert(B.type),Nt;B.isData3DTexture?(A.setTexture3D(B,0),Nt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Nt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Nt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let fi=I.getParameter(I.UNPACK_ROW_LENGTH),te=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Un=I.getParameter(I.UNPACK_SKIP_PIXELS),cr=I.getParameter(I.UNPACK_SKIP_ROWS),hn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xt);let Uo=E.isDataArrayTexture||E.isData3DTexture,de=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let jn=wt.get(E),Fo=wt.get(B),Sn=wt.get(jn.__renderTarget),Gi=wt.get(Fo.__renderTarget);yt.bindFramebuffer(I.READ_FRAMEBUFFER,Sn.__webglFramebuffer),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Wi=0;Wi<Ct;Wi++)Uo&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(E).__webglTexture,z,Xt+Wi),E.isDepthTexture?(de&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(B).__webglTexture,z,he+Wi),I.blitFramebuffer(Pt,kt,lt,vt,It,Jt,lt,vt,I.DEPTH_BUFFER_BIT,I.NEAREST)):de?I.copyTexSubImage3D(Nt,z,It,Jt,he+Wi,Pt,kt,lt,vt):I.copyTexSubImage2D(Nt,z,It,Jt,he+Wi,Pt,kt,lt,vt);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Nt,z,It,Jt,he,lt,vt,Ct,sn,Qt,fe.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Nt,z,It,Jt,he,lt,vt,Ct,sn,fe.data):I.texSubImage3D(Nt,z,It,Jt,he,lt,vt,Ct,sn,Qt,fe):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,z,It,Jt,lt,vt,sn,Qt,fe.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,z,It,Jt,fe.width,fe.height,sn,fe.data):I.texSubImage2D(I.TEXTURE_2D,z,It,Jt,lt,vt,sn,Qt,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,fi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,te),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Un),I.pixelStorei(I.UNPACK_SKIP_ROWS,cr),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hn),z===0&&B.generateMipmaps&&I.generateMipmap(Nt),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,q=null,z=0){return E.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),Wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,q,z)},this.initRenderTarget=function(E){wt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,yt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}},Xl=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sa=class extends Je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=mn,h=mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new ee,gg=new ee,Ml=[],xg=new wi,e1=new ee,ko=new ue,Ho=new Ti,Ri=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,e1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),xg.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(xg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),Ho.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),t.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),gg.multiplyMatrices(i,Er),ko.matrixWorld=gg,ko.raycast(t,Ml);for(let o=0,a=Ml.length;o<a;o++){let l=Ml[o];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(s*this.count),s,this.count,Yf,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vr=class extends Ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ql=new D,Yl=new D,yg=new ee,Go=new es,bl=new Ti,pu=new D,_g=new D,$l=class extends Se{constructor(t=new ce,e=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ql.fromBufferAttribute(e,s-1),Yl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ql.distanceTo(Yl);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;yg.copy(s).invert(),Go.copy(t.ray).applyMatrix4(yg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),b=h.getX(x+1),v=Sl(this,t,Go,l,p,b);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Sl(this,t,Go,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=Sl(this,t,Go,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Sl(this,t,Go,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sl(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ql.fromBufferAttribute(o,s),Yl.fromBufferAttribute(o,r),e.distanceSqToSegment(ql,Yl,pu,_g)>i)return;pu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(pu);if(!(l<t.near||l>t.far))return{distance:l,point:_g.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ra=class extends Ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vg=new ee,vf=new es,El=new Ti,wl=new D,Zl=class extends Se{constructor(t=new ce,e=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;vg.copy(s).invert(),vf.copy(t.ray).applyMatrix4(vg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);wl.fromBufferAttribute(u,m),Mg(wl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)wl.fromBufferAttribute(u,g),Mg(wl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mg(n,t,e,i,s,r,o){let a=vf.distanceSqToPoint(n);if(a<e){let l=new D;vf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends Je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new ee;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oa=class extends Tn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mf=class extends oa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function td(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Tl=new D,mu=new td,gu=new td,xu=new td,bf=class extends Tn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tl.subVectors(s[0],s[1]).add(s[0]),c=Tl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),mu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),gu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),xu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),gu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(mu.calc(l),gu.calc(l),xu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function n1(n,t){let e=1-n;return e*e*t}function i1(n,t){return 2*(1-n)*n*t}function s1(n,t){return n*n*t}function Zo(n,t,e,i){return n1(n,t)+i1(n,e)+s1(n,i)}function r1(n,t){let e=1-n;return e*e*e*t}function o1(n,t){let e=1-n;return 3*e*e*n*t}function a1(n,t){return 3*(1-n)*n*n*t}function l1(n,t){return n*n*n*t}function Ko(n,t,e,i,s){return r1(n,t)+o1(n,e)+a1(n,i)+l1(n,s)}var Kl=class extends Tn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sf=class extends Tn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y),Ko(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends Tn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ef=class extends Tn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends Tn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wf=class extends Tn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zo(t,s.x,r.x,o.x),Zo(t,s.y,r.y,o.y),Zo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(bg(a,l.x,c.x,h.x,u.x),bg(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Sg=Object.freeze({__proto__:null,ArcCurve:Mf,CatmullRomCurve3:bf,CubicBezierCurve:Kl,CubicBezierCurve3:Sf,EllipseCurve:oa,LineCurve:Jl,LineCurve3:Ef,QuadraticBezierCurve:jl,QuadraticBezierCurve3:wf,SplineCurve:Ql}),Tf=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sg[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sg[s.type]().fromJSON(s))}return this}},tc=class extends Tf{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Jl(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new jl(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Kl(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ql(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new oa(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ec=class n extends ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function b(){let y=new D,P=new D,T=0,w=(e-t)/i;for(let R=0;R<=r;R++){let S=[],_=R/r,C=_*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,k=N*l+a,j=Math.sin(k),O=Math.cos(k);P.x=C*j,P.y=-_*i+m,P.z=C*O,u.push(P.x,P.y,P.z),y.set(j,w,O).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-_),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let _=x[S][R],C=x[S+1][R],F=x[S+1][R+1],N=x[S][R+1];(t>0||S!==0)&&(h.push(_,C,N),T+=3),(e>0||S!==r-1)&&(h.push(C,F,N),T+=3)}c.addGroup(p,T,0),p+=T}function v(y){let P=g,T=new dt,w=new D,R=0,S=y===!0?t:e,_=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let C=g;for(let F=0;F<=s;F++){let k=F/s*l+a,j=Math.cos(k),O=Math.sin(k);w.x=S*O,w.y=m*_,w.z=S*j,u.push(w.x,w.y,w.z),f.push(0,_,0),T.x=j*.5+.5,T.y=O*.5*_+.5,d.push(T.x,T.y),g++}for(let F=0;F<s;F++){let N=P+F,k=C+F;y===!0?h.push(k,k+1,N):h.push(k+1,k,N),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var aa=class extends tc{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new tc().fromJSON(s))}return this}},c1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=e0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=p1(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return la(r,o,e,a,l,d,0),o}};function e0(n,t,e,i,s){let r,o;if(s===w1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Eg(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Eg(r,n[r],n[r+1],o);return o&&fc(o,o.next)&&(ha(o),o=o.next),o}function Ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fc(e,e.next)||xe(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function la(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?u1(n,i,s,r):h1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=f1(Ps(n),t,e),la(n,t,e,i,s,r,2)):o===2&&d1(n,t,e,i,s,r):la(Ps(n),t,e,i,s,r,1);break}}}function h1(n){let t=n.prev,e=n,i=n.next;if(xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ar(s,a,r,l,o,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Af(d,g,t,e,i),b=Af(x,m,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ar(a,h,l,u,c,f,y.x,y.y)&&xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ar(a,h,l,u,c,f,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function f1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!fc(s,r)&&n0(s,i,i.next,r)&&ca(s,r)&&ca(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ha(i),ha(i.next),i=n=r),i=i.next}while(i!==n);return Ps(i)}function d1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b1(o,a)){let l=i0(o,a);o=Ps(o,o.next),l=Ps(l,l.next),la(o,t,e,i,s,r,0),la(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p1(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=e0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(M1(c));for(s.sort(m1),r=0;r<s.length;r++)e=g1(s[r],e);return e}function m1(n,t){return n.x-t.x}function g1(n,t){let e=x1(n,t);if(!e)return t;let i=i0(e,n);return Ps(i,i.next),Ps(e,e.next)}function x1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ar(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ca(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&y1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function y1(n,t){return xe(n.prev,n,t.prev)<0&&xe(t.next,n,n.next)<0}function _1(n,t,e,i){let s=n;do s.z===0&&(s.z=Af(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,v1(s)}function v1(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Af(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function M1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ar(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function b1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S1(n,t)&&(ca(n,t)&&ca(t,n)&&E1(n,t)&&(xe(n.prev,n,t.prev)||xe(n,t.prev,t))||fc(n,t)&&xe(n.prev,n,n.next)>0&&xe(t.prev,t,t.next)>0)}function xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fc(n,t){return n.x===t.x&&n.y===t.y}function n0(n,t,e,i){let s=Rl(xe(n,t,e)),r=Rl(xe(n,t,i)),o=Rl(xe(e,i,n)),a=Rl(xe(e,i,t));return!!(s!==r&&o!==a||s===0&&Al(n,e,t)||r===0&&Al(n,i,t)||o===0&&Al(e,n,i)||a===0&&Al(e,t,i))}function Al(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Rl(n){return n>0?1:n<0?-1:0}function S1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&n0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ca(n,t){return xe(n.prev,n,n.next)<0?xe(n,t,n.next)>=0&&xe(n,n.prev,t)>=0:xe(n,t,n.prev)<0||xe(n,n.next,t)<0}function E1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function i0(n,t){let e=new Rf(n.i,n.x,n.y),i=new Rf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Eg(n,t,e,i){let s=new Rf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Jo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wg(t),Tg(i,t);let o=t.length;e.forEach(wg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Tg(i,e[l]);let a=c1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var nc=class n extends ce{constructor(t=new aa([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Jo.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Jo.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=Jo.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],v=b[0]+u,y=b[1]+u,P=b[2]+u;i.push(v,y,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return T1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function T1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var kr=class n extends ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let T=P/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let v=h[p][b+1],y=h[p][b],P=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||l<Math.PI)&&d.push(y,P,T)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wg,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ic=class extends An{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sc=class extends Vr{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Cl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function A1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cf=class extends Hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_m,endingEnd:_m}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vm:r=t,a=2*e-i;break;case Mm:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vm:o=t,l=2*i-e;break;case Mm:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[c+P]+v*o[l+P]+y*o[u+P];return r}},Pf=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},If=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cl(e,this.TimeBufferType),this.values=Cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cl(t.times,Array),values:Cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new If(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ul:e=this.InterpolantFactoryMethodDiscrete;break;case sf:e=this.InterpolantFactoryMethodLinear;break;case kh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ul;case this.InterpolantFactoryMethodLinear:return sf;case this.InterpolantFactoryMethodSmooth:return kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&A1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=sf;var Is=class extends Hn{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Ul;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Df=class extends Hn{};Df.prototype.ValueTypeName="color";var Lf=class extends Hn{};Lf.prototype.ValueTypeName="number";var Nf=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},rc=class extends Hn{InterpolantFactoryMethodLinear(t){return new Nf(this.times,this.values,this.getValueSize(),t)}};rc.prototype.ValueTypeName="quaternion";rc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Hn{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ul;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Uf=class extends Hn{};Uf.prototype.ValueTypeName="vector";var Ag={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ff=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},R1=new Ff,ua=class{constructor(t){this.manager=t!==void 0?t:R1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Of=class extends ua{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ag.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ta("img");function l(){h(),Ag.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Gr=class extends ua{constructor(t){super(t)}load(t,e,i,s){let r=new Je,o=new Of(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Bf=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var yu=new ee,Rg=new D,Cg=new D,zf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Rg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rg),Cg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cg),e.updateMatrixWorld(),yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vf=class extends zf{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends Bf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ed="\\[\\]\\.:\\/",C1=new RegExp("["+ed+"]","g"),nd="[^"+ed+"]",P1="[^"+ed.replace("\\.","")+"]",I1=/((?:WC+[\/:])*)/.source.replace("WC",nd),D1=/(WCOD+)?/.source.replace("WCOD",P1),L1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),N1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),U1=new RegExp("^"+I1+D1+L1+N1+"$"),F1=["material","materials","bones","map"],kf=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C1,"")}static parseTrackName(t){let e=U1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);F1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=kf;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uC=new Float32Array(1);var Pg=new ee,ac=class{constructor(t,e,i=0,s=1/0){this.ray=new es(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pg),this}intersectObject(t,e=!0,i=[]){return Hf(t,this,i,e),i.sort(Ig),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hf(t[s],this,i,e);return i.sort(Ig),i}};function Ig(n,t){return n.distance-t.distance}function Hf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Hf(r[o],t,e,!0)}}var Ci=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lc=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var s0={type:"change"},rd={type:"start"},o0={type:"end"},dc=new es,r0=new dn,O1=Math.cos(70*qg.DEG2RAD),Ue=new D,an=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sd=1e-6,pc=class extends lc{constructor(t,e=null){super(t,e),this.state=re.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ls.ROTATE,MIDDLE:Ls.DOLLY,RIGHT:Ls.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vn,this._lastTargetPosition=new D,this._quat=new Vn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ci,this._sphericalDelta=new Ci,this._scale=1,this._panOffset=new D,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new D,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z1.bind(this),this._onPointerDown=B1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=Y1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=W1.bind(this),this._onTouchStart=X1.bind(this),this._onTouchMove=q1.bind(this),this._onMouseDown=k1.bind(this),this._onMouseMove=H1.bind(this),this._interceptControlDown=$1.bind(this),this._interceptControlUp=Z1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(s0),this.update(),this.state=re.NONE}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=an:i>Math.PI&&(i-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ue.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(dc.origin.copy(this.object.position),dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dc.direction))<O1?this.object.lookAt(this.target):(r0.setFromNormalAndCoplanarPoint(this.object.up,this.target),dc.intersectPlane(r0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sd||this._lastTargetPosition.distanceToSquared(this.target)>sd?(this.dispatchEvent(s0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function B1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function z1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function V1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(o0),this.state=re.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function k1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=re.DOLLY;break;case Ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=re.ROTATE}break;case Ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(rd)}function H1(n){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function G1(n){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(n.preventDefault(),this.dispatchEvent(rd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(o0))}function W1(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function X1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=re.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=re.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(rd)}function q1(n){switch(this._trackPointer(n),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=re.NONE}}function Y1(n){this.enabled!==!1&&n.preventDefault()}function $1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ni(n,t,e){if(n<=t[0])return e[0];let i=t.length;if(n>=t[i-1])return e[i-1];let s=0,r=i-1;for(;r-s>1;){let o=s+r>>1;t[o]<=n?s=o:r=o}return e[s]+(e[r]-e[s])*(n-t[s])/(t[r]-t[s])}var mc=n=>[n.rows[0].n,n.rows[n.rows.length-1].n],a0=(n,t)=>{let[e,i]=mc(t);return n>=e&&n<=i};function l0(n,t){if(n<t.range[0])return"Smoother than any earth canal in IS 7112 Table 3.";if(n>t.range[1])return"Rougher than dense weeds as high as the flow in IS 7112 Table 3.";let e=s=>Math.abs(Math.log(n/s.n)),i=t.rows.reduce((s,r)=>e(r)<e(s)?r:s);return`Nearest in IS 7112 Table 3, row ${i.row}: ${i.name[0].toLowerCase()}${i.name.slice(1)} (n = ${i.n.toFixed(3)}).`}function c0(n){let t=a=>ni(a,n.secY,n.secX);function e(a,l){if(a<=l)return{A:0,P:0,R:0};let c=240,h=(a-l)/c,u=0,f=0,d=t(l),g=2*d;for(let m=1;m<=c;m++){let p=t(l+m*h);u+=(d+p)*h,f+=Math.hypot(p-d,h),d=p}let x=2*f+g;return{A:u,P:x,R:u/x}}let i=(a,l,c)=>{let{A:h,R:u}=e(a,l);return h<=0?0:h/c*Math.pow(u,2/3)*Math.sqrt(n.S)};function s(a,l,c){let h=l+1e-4,u=n.secY[n.secY.length-1]-.01;if(i(u,l,c)<a)return 1/0;for(let f=0;f<40;f++){let d=.5*(h+u);i(d,l,c)>a?u=d:h=d}return .5*(h+u)}function r(a,l,c,h=null){let u=(h||n.n)*(1+l/100),f=n.D+n.freeboard,d=i(n.D,a,u),g=s(c,a,u),x=Number.isFinite(g)?e(g,a):{A:NaN,P:NaN,R:NaN},m=c/x.A;return{silt:a,n:u,Q:c,capacity:d,capacityPct:100*d/n.Q,wl:g,bank:f,V:m,R:x.R,freeboardLeft:f-g,overtopping:g>f,v0ratio:n.m?m/(.55*n.m*Math.pow(g-a,.64)):null}}function o(a){return a>0?e(a,0).A*1e3:0}return{half:t,props:e,discharge:i,normalDepth:s,state:r,siltVolumePerKm:o}}var h0=(n,t)=>100*n.discharge(t.D+t.freeboard,0,t.n)/t.Q;function u0(n,t,e){let i=n.silt?"Remove silt":n.n>t.n?"Clear the weeds":"Raise the bank";if(n.overtopping)return["bad",`Water is over the bank. ${i} or release less water.`];let s=n.v0ratio!==null&&n.v0ratio<.9,r=n.v0ratio!==null&&n.v0ratio>1.1,o=s?"slower than Kennedy\u2019s critical velocity, so more silt will settle.":r?"faster than Kennedy\u2019s critical velocity, so the bed tends to scour.":"",a=o&&` It is also ${o}`;return n.freeboardLeft<.5*t.freeboard?["warn",`Water is above the design level. Less than half the freeboard is left.${a}`]:n.wl>t.D+.01?["high",`Water is above the design level and is using the freeboard.${a}`]:o?["warn",o[0].toUpperCase()+o.slice(1)]:n.capacityPct<e?["warn",`Capacity is below ${e}% of design.`]:["ok","The canal carries this flow inside its design section."]}var gc=class{constructor(t){this.stop=()=>{for(let i of this.animations)i.stop()};let e=new Set;for(let i of t)i&&e.add(i.grouped||i);this.animations=[...e]}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}attachTimeline(t){let e=this.animations.map(i=>i.attachTimeline(t));return()=>{e.forEach((i,s)=>{i&&i(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(t){for(let e of this.animations)e.time=t}get speed(){return this.getAll("speed")}set speed(t){for(let e of this.animations)e.speed=t}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return f0(this.animations,"duration")}get iterationDuration(){return f0(this.animations,"iterationDuration")}play(){for(let t of this.animations)t.play()}pause(){for(let t of this.animations)t.pause()}cancel(){for(let t of this.animations)t.cancel()}complete(){for(let t of this.animations)t.complete()}};function f0(n,t){let e=0;for(let i=0;i<n.length;i++){let s=n[i][t];s!==null&&s>e&&(e=s)}return e}var qr=class extends gc{then(t,e){return this.finished.finally(t).then(()=>{})}};function od(n,t){n.indexOf(t)===-1&&n.push(t)}function Ii(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var gn=(n,t,e)=>e>t?t:e<n?n:e;var Ve={};var fa=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var Fs=n=>typeof n=="object"&&n!==null;var da=n=>/^0[^.\s]+$/u.test(n);function ad(n){let t;return()=>(t===void 0&&(t=n()),t)}var Di=n=>n;var pa=(...n)=>n.reduce((t,e)=>i=>e(t(i)));var Os=(n,t,e)=>{let i=t-n;return i?(e-n)/i:1};var Yr=class{constructor(){this.subscriptions=[]}add(t){return od(this.subscriptions,t),()=>this.remove(t)}remove(t){Ii(this.subscriptions,t)}notify(t,e,i){let s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](t,e,i);else for(let r=0;r<s;r++){let o=this.subscriptions[r];o&&o(t,e,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var Ee=n=>n*1e3,xn=n=>n/1e3;var ma=(n,t)=>t?n*(1e3/t):0;var d0=(n,t,e)=>{let i=t-n;return((e-n)%i+i)%i+n};var ld=(n,t,e)=>n*(3*(1-n)*((1-n)*t+n*e)+n*n);function is(n,t,e,i){return n===t&&e===i?Di:s=>{let r=0,o=1,a=s;for(let l=0;;l++){a>=r&&a<=o||(a=(r+o)/2);let c=ld(a,n,e)-s;if(c*c<1e-28||l===40)break;c>0?o=a:r=a,a-=c*1e-7/(ld(a+1e-7,n,e)-s-c)}return ld(a,t,i)}}var xc=n=>t=>t<=.5?n(2*t)/2:(2-n(2*(1-t)))/2;var Bs=n=>t=>1-n(1-t);var cd=is(.33,1.53,.69,.99),ga=Bs(cd),p0=xc(ga);var m0=n=>n>=1?1:(n*=2)<1?.5*ga(n):.5*(2-Math.pow(2,-10*(n-1)));var yc=n=>1-Math.sin(Math.acos(n)),g0=Bs(yc),x0=xc(yc);var hd=is(.42,0,1,1),ud=is(0,0,.58,1),$r=is(.42,0,.58,1);var Li=n=>Array.isArray(n)&&typeof n[0]!="number";function xa(n,t){return Li(n)?n[d0(0,n.length,t)]:n}var zs=n=>Array.isArray(n)&&typeof n[0]=="number";var K1={linear:Di,easeIn:hd,easeInOut:$r,easeOut:ud,circIn:yc,circInOut:x0,circOut:g0,backIn:ga,backInOut:p0,backOut:cd,anticipate:m0},J1=n=>typeof n=="string",Gn=n=>{if(zs(n)){typeof process<"u";let[t,e,i,s]=n;return is(t,e,i,s)}else if(J1(n))return typeof process<"u",K1[n];return n};var ke={delta:0,timestamp:0,isProcessing:!1};var _c;function j1(){_c=void 0}var jt={now:()=>(_c===void 0&&jt.set(ke.isProcessing||Ve.useManualTiming?ke.timestamp:performance.now()),_c),set:n=>{_c=n,queueMicrotask(j1)}};var Q1=5;function tT(n,t,e){let i=Math.max(t-Q1,0);return ma(e-n(i),t-i)}function y0(n,t,e=0){return t<=0?e:n.velocity?n.velocity(t):tT(i=>n.next(i).value,t,n.next(t).value)}var Vs=n=>n.startsWith("--");function ks(n,t,e){Vs(t)?n.style.setProperty(t,e):n.style[t]=e}var _0=(n,t,e)=>n.animate(t,e),v0=(n,t,e)=>new Animation(new KeyframeEffect(n,t,e));function Zr(n,{repeat:t,repeatType:e="loop"},i,s=1){let r,o,a=0;for(let h=0;h<n.length;h++){let u=n[h];u!==null&&(a++||(r=u),o=u)}let c=s<0||t&&e!=="loop"&&t%2===1?0:a-1;return!c||i===void 0?c?o:r:i}var Hs=(n,t,e=10)=>{let i="",s=Math.max(Math.round(t/e),2);for(let r=0;r<s;r++)i+=Math.round(n(r/(s-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function Kr(n,t=50,e=2e4,i){let s=0,r=n.next(s);for(i?.push(r.value);!r.done&&s<e;)s+=t,r=n.next(s),i?.push(r.value);return s>=e?1/0:s}function Gs(n,t=100,e){let{keyframes:i,velocity:s}=n,r=i&&i[i.length-1]-i[0],o=e({...n,velocity:s&&r?s*t/r:s,keyframes:[0,t]}),a=Math.min(Kr(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/t,duration:xn(a)}}var M0=100,b0=10,eT=1,nT=800,w0=.3,iT=.3,sT=.01,rT=2,oT=.005,aT=.5,lT=.01,cT=10,S0=.05,T0=n=>n<0?1/Math.max(1+n,S0):Math.max(1-n,S0);function A0(n,t){if(!(n>1))return 1;let e=Math.sqrt(n*n-1),i=n-e,s=n+e,r=2*e*Math.exp(-t)*(1+t);return R0(o=>s*Math.exp(-i*o)-i*Math.exp(-s*o)-r,o=>Math.exp(-s*o)-Math.exp(-i*o),t)/t}function md(n,t){return n*Math.sqrt(1-t*t)}var hT=12;function R0(n,t,e){let i=e;for(let s=1;s<hT;s++)i=i-n(i)/t(i);return i}var dd=.001;function uT({duration:n=nT,bounce:t=w0}){let e,i,s=T0(t);n=gn(lT,cT,xn(n)),s<1?(e=c=>{let h=c*s,u=h*n,f=md(c,s),d=Math.exp(-u);return dd-h/f*d},i=c=>{let u=c*s*n,f=s*s*c*c*n,d=Math.exp(-u),g=md(c*c,s);return(-e(c)+dd>0?-1:1)*-f*d/g}):(e=c=>{let h=Math.exp(-c*n),u=c*n+1;return-dd+h*u},i=c=>{let h=Math.exp(-c*n),u=-c*(n*n);return h*u});let r=5/n,o=R0(e,i,r),a=o*A0(s,o*n),l=a*a;return{stiffness:l,damping:s*2*Math.sqrt(l),duration:Ee(n)}}var gd=(n,t)=>(t?n>=0:n>0)&&n<1/0;function pd(n,t){if(gd(n,t))return n}function C0(n){let t=pd(n.stiffness),e=pd(n.damping,!0),i=pd(n.mass),s={...n,stiffness:t??M0,damping:e??b0,mass:i??eT,isResolvedFromDuration:!1,isTimeDefined:(t??e??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(s.isTimeDefined){if(n.visualDuration){let r=T0(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*A0(r,2*Math.PI/1.2);s.stiffness=o*o,s.damping=2*r*Math.sqrt(s.stiffness)}else Object.assign(s,uT(s)),s.isResolvedFromDuration=!0;(!gd(s.stiffness)||!gd(s.damping,!0))&&(s.stiffness=M0,s.damping=b0)}return s}function E0(n=iT,t=w0){let e=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:t}:n,i=e.keyframes[0],s=e.keyframes[e.keyframes.length-1],r={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:h,isTimeDefined:u}=C0(e),f=w=>h?0:-xn(w),d=a/(2*Math.sqrt(o*l)),g=xn(Math.sqrt(o/l)),x=d*g,m={target:s,delta:s-i,velocity:f(e.velocity)||0,restSpeed:0,restDelta:0},p=()=>{let w=Math.abs(m.delta)<5;m.restSpeed=e.restSpeed||(w?sT:rT),m.restDelta=e.restDelta||(w?oT:aT)};p();let b,v,y;if(d<1){let w=md(g,d),R={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};y=()=>{R.A=(m.velocity+x*m.delta)/w,R.sinC=x*R.A+m.delta*w,R.cosC=x*m.delta-R.A*w};let S=_=>{_!==R.t&&(R.t=_,R.env=Math.exp(-x*_),R.sin=Math.sin(w*_),R.cos=Math.cos(w*_))};b=_=>(S(_),m.target-R.env*(R.A*R.sin+m.delta*R.cos)),v=_=>(S(_),R.env*(R.sinC*R.sin+R.cosC*R.cos))}else if(d===1){let w={C:0};y=()=>{w.C=m.velocity+g*m.delta},b=R=>m.target-Math.exp(-g*R)*(m.delta+w.C*R),v=R=>Math.exp(-g*R)*(g*w.C*R-m.velocity)}else{let w=g*Math.sqrt(d*d-1),R=x-w,S=x+w,_=w<1||u?1/0:300/w,C=(N,k)=>Math.exp(k>_?(x-N)*_-x*k:-N*k),F={S:0,F:0};y=()=>{let N=(m.velocity+x*m.delta)/w;F.S=(m.delta+N)/2,F.F=(m.delta-N)/2},b=N=>m.target-F.S*C(R,N)-F.F*C(S,N),v=N=>R*F.S*C(R,N)+S*F.F*C(S,N)}y();let P=h&&c||null,T={calculatedDuration:P,retarget:(w,R)=>{m.target=w[w.length-1],m.delta=m.target-w[0],m.velocity=f(R),e.restSpeed&&e.restDelta||p(),T.calculatedDuration=P,r.done=!1,y()},velocity:w=>Ee(v(w)),next:w=>{let R=b(w);if(h)r.done=w>=c;else{let S=Ee(v(w));r.done=Math.abs(S)<=m.restSpeed&&Math.abs(m.target-R)<=m.restDelta}return r.value=r.done?m.target:R,r},toString:()=>{let w=Math.min(Kr(T),2e4),R=Hs(S=>T.next(w*S).value,w,30);return w+"ms "+R}};return T}var Rn=Object.assign(E0,{applyToOptions:n=>{let t=Gs(n,100,E0);return n.ease=t.ease,n.duration=Ee(t.duration),n.type="keyframes",n}});function Ws({keyframes:n,velocity:t=0,power:e=.8,timeConstant:i=325,bounceDamping:s=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:h}){let u=n[0],f={done:!1,value:u},d=w=>w<a||w>l,g=w=>a===void 0?l:l===void 0||Math.abs(a-w)<Math.abs(l-w)?a:l,x=e*t,m=u+x,p=o?o(m):m;p!==m&&(x=p-u);let b=w=>-x*Math.exp(-w/i),v=w=>{let R=b(w);f.done=Math.abs(R)<=c,f.value=f.done?p:w?p+R:u},y,P,T=w=>{d(f.value)&&(y=w,P=Rn({keyframes:[f.value,g(f.value)],velocity:-b(w)/i*1e3,damping:s,stiffness:r,restDelta:c,restSpeed:h}))};return T(0),{calculatedDuration:null,next:w=>{let R=!1;return!P&&y===void 0&&(R=!0,v(w),T(w)),y!==void 0&&w>=y?P.next(w-y):(!R&&v(w),f)}}}var vc=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function P0(n){let t=new Set,e=new Set,i=!1,s=!1,r,o=new Set,a;function l(h){o.has(h)&&(e.add(h),n());try{(r=h)(a)}catch(u){queueMicrotask(()=>{throw u})}}let c={schedule:(h,u=!1,f=!1)=>{let d=f&&i,g=d?t:e;return u&&o.add(h),d&&h!==r&&g.delete(h),g.add(h),h},cancel:h=>{e.delete(h),o.delete(h)},process:h=>{if(a=h,i){s=!0;return}i=!0;let u=t;t=e,e=u,t.forEach(l),t.clear(),r=void 0,i=!1,s&&(s=!1,c.process(h))}};return c}var fT=40;function I0(n,t,e={delta:0,timestamp:0,isProcessing:!1}){let i=!1,s=!0,r=()=>i=!0,o={},a={};for(let v of vc){let y=o[v]=P0(r);a[v]=(P,T=!1,w=!1)=>(i||p(),y.schedule(P,T,w))}let{setup:l,read:c,resolveKeyframes:h,preUpdate:u,update:f,preRender:d,render:g,postRender:x}=o,m=()=>{let v=Ve.useManualTiming,y=v?e.timestamp:performance.now();i=!1,v||(e.delta=s?1e3/60:Math.max(Math.min(y-e.timestamp,fT),1)),e.timestamp=y,e.isProcessing=!0,l.process(e),c.process(e),h.process(e),u.process(e),f.process(e),d.process(e),g.process(e),x.process(e),e.isProcessing=!1,i&&t&&(s=!1,n(m))},p=()=>{i=!0,s=!0,e.isProcessing||n(m)};return{schedule:a,cancel:v=>{for(let y=0;y<vc.length;y++)o[vc[y]].cancel(v)},state:e,steps:o}}var D0=I0(typeof requestAnimationFrame<"u"?requestAnimationFrame:Di,!0,ke),pe=D0.schedule,ii=D0.cancel;var L0=n=>{let t=({timestamp:e})=>n(e);return{start:(e=!0)=>pe.update(t,e),stop:()=>ii(t),now:()=>ke.isProcessing?ke.timestamp:jt.now()}};var si=n=>Math.round(n*1e5)/1e5;var dT=n=>t=>typeof t=="string"&&t.startsWith(n);var pT=dT("var(--"),Jr=n=>pT(n)?mT.test(n.split("/*")[0].trim()):!1,mT=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Mc(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var xd=n=>typeof n=="number",bc={test:xd,parse:parseFloat,transform:n=>n},Ni={test:xd,parse:parseFloat,transform:n=>gn(0,1,n)},ya={test:xd,parse:parseFloat,transform:n=>n,default:1};var Sc=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var N0=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var jr=(n,t)=>e=>!!(typeof e=="string"&&N0.test(e)&&e.startsWith(n)||t&&e!=null&&Object.prototype.hasOwnProperty.call(e,t)),Ec=(n,t,e)=>i=>{if(typeof i!="string")return i;let[s,r,o,a]=i.match(Sc);return{[n]:parseFloat(s),[t]:parseFloat(r),[e]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var yd={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(gn(0,255,n))},_d=({red:n,green:t,blue:e,alpha:i=1})=>"rgba("+yd.transform(n)+", "+yd.transform(t)+", "+yd.transform(e)+", "+si(Ni.transform(i))+")",ss={test:jr("rgb","red"),parse:Ec("red","green","blue"),transform:_d};var wc=(n,t,e)=>{let i=n.substring(1+t*e,1+(t+1)*e);return e>1?i:i+i};function gT(n){let t=n.length>5?2:1,e=wc(n,3,t);return{red:parseInt(wc(n,0,t),16),green:parseInt(wc(n,1,t),16),blue:parseInt(wc(n,2,t),16),alpha:e?parseInt(e,16)/255:1}}var _a={test:jr("#"),parse:gT,transform:_d};var va=n=>({test:t=>typeof t=="string"&&t.endsWith(n)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${n}`}),Wn=va("deg"),rs=va("%"),Et=va("px"),U0=va("vh"),F0=va("vw"),vd={...rs,parse:n=>rs.parse(n)/100,transform:n=>rs.transform(n*100)};var os={test:jr("hsl","hue"),parse:Ec("hue","saturation","lightness"),transform:({hue:n,saturation:t,lightness:e,alpha:i=1})=>"hsla("+Math.round(n)+", "+rs.transform(si(t))+", "+rs.transform(si(e))+", "+si(Ni.transform(i))+")"};var Xn={test:n=>ss.test(n)||_a.test(n)||os.test(n),parse:n=>ss.test(n)?ss.parse(n):os.test(n)?os.parse(n):_a.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?ss.transform(n):os.transform(n),getAnimatableNone:n=>{let t=Xn.parse(n);return t.alpha=0,Xn.transform(t)}};var xT=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,yT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function _T(n){return isNaN(n)&&typeof n=="string"&&Md(n)}var B0="number",z0="color",vT="var",MT="var(",O0="${}",bT=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Md(n){let t=n.toString();return xT.test(t)||yT.test(t)}function Qr(n){let t=n.toString(),e=[],i={color:[],number:[],var:[]},s=[],r=0,a=t.replace(bT,l=>(Xn.test(l)?(i.color.push(r),s.push(z0),e.push(Xn.parse(l))):l.startsWith(MT)?(i.var.push(r),s.push(vT),e.push(l)):(i.number.push(r),s.push(B0),e.push(parseFloat(l))),++r,O0)).split(O0);return{values:e,split:a,indexes:i,types:s}}function ST(n){return Qr(n).values}function Tc({split:n,types:t}){let e=n.length;return i=>{let s="";for(let r=0;r<e;r++)if(s+=n[r],i[r]!==void 0){let o=t[r];o===B0?s+=si(i[r]):o===z0?s+=Xn.transform(i[r]):s+=i[r]}return s}}function ET(n){return Tc(Qr(n))}var wT=(n,t)=>typeof n=="number"?t?.trim().endsWith("/")?n:0:Xn.test(n)?Xn.getAnimatableNone(n):n;function TT(n){let t=Qr(n);return Tc(t)(t.values.map((i,s)=>wT(i,t.split[s])))}var yn={test:_T,parse:ST,createTransformer:ET,getAnimatableNone:TT};function bd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*(2/3-e)*6:n}function V0({hue:n,saturation:t,lightness:e,alpha:i}){n/=360,t/=100,e/=100;let s=0,r=0,o=0;if(!t)s=r=o=e;else{let a=e<.5?e*(1+t):e+t-e*t,l=2*e-a;s=bd(l,a,n+1/3),r=bd(l,a,n),o=bd(l,a,n-1/3)}return{red:Math.round(s*255),green:Math.round(r*255),blue:Math.round(o*255),alpha:i}}function to(n,t){return e=>e>0?t:n}var qn=(n,t,e)=>n+(t-n)*e,Sd=(n,t)=>e=>qn(n,t,e);var Ed=(n,t,e)=>{let i=n*n,s=e*(t*t-i)+i;return s<0?0:Math.sqrt(s)},AT=[_a,ss,os],RT=n=>AT.find(t=>t.test(n));function k0(n){let t=RT(n);if(!t)return!1;let e=t.parse(n);return t===os&&(e=V0(e)),e}var wd=(n,t)=>{let e=k0(n),i=k0(t);if(!e||!i)return to(n,t);let s={...e};return r=>(s.red=Ed(e.red,i.red,r),s.green=Ed(e.green,i.green,r),s.blue=Ed(e.blue,i.blue,r),s.alpha=qn(e.alpha,i.alpha,r),ss.transform(s))};var Ac=new Set(["none","hidden"]);function H0(n,t){return Ac.has(n)?e=>e<=0?n:t:e=>e>=1?t:n}function Rc(n){return typeof n=="number"?Sd:typeof n=="string"?Jr(n)?to:Xn.test(n)?wd:IT:Array.isArray(n)?G0:typeof n=="object"?Xn.test(n)?wd:CT:to}function G0(n,t){let e=[...n],i=e.length,s=n.map((r,o)=>Rc(r)(r,t[o]));return r=>{for(let o=0;o<i;o++)e[o]=s[o](r);return e}}function CT(n,t){let e={...n,...t},i={};for(let s in e)n[s]!==void 0&&t[s]!==void 0&&(i[s]=Rc(n[s])(n[s],t[s]));return s=>{for(let r in i)e[r]=i[r](s);return e}}function PT(n,t){let e=[],i={color:0,var:0,number:0};for(let s=0;s<t.values.length;s++){let r=t.types[s],o=n.indexes[r][i[r]],a=n.values[o]??0;e[s]=a,i[r]++}return e}var IT=(n,t)=>{let e=Qr(n),i=Qr(t);return e.indexes.var.length===i.indexes.var.length&&e.indexes.color.length===i.indexes.color.length&&e.indexes.number.length>=i.indexes.number.length?Ac.has(n)&&!i.values.length||Ac.has(t)&&!e.values.length?H0(n,t):pa(G0(PT(e,i),i.values),Tc(i)):to(n,t)};var W0=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function DT(n,t){let e=W0.exec(n);if(!e)return;let i=W0.exec(t);if(!i||e[2]!==i[2])return;let s=e[2],r=parseFloat(e[1]),o=parseFloat(i[1]);return a=>si(qn(r,o,a))+s}function eo(n,t,e){if(typeof n=="number"&&typeof t=="number"&&typeof e=="number")return qn(n,t,e);if(typeof n=="string"&&typeof t=="string"){let s=DT(n,t);if(s)return s}return Rc(n)(n,t)}function LT(n,t,e){let i=[],s=Ve.mix||eo,r=n.length-1;for(let o=0;o<r;o++){let a=e?.(n[o],n[o+1])||s(n[o],n[o+1]);if(t){let l=Array.isArray(t)?t[o]||Di:t;a=pa(l,a)}i.push(a)}return i}function X0(n,t,{clamp:e=!0,ease:i,mixer:s}={}){let r=n.length;if(r===1)return()=>t[0];if(r===2&&t[0]===t[1])return()=>t[1];let o=n[0]===n[1];n[0]>n[r-1]&&(n=[...n].reverse(),t=[...t].reverse());let a=LT(t,i,s),l=a.length,c=h=>{if(o&&h<n[0])return t[0];let u=0;if(l>1)for(;u<n.length-2&&!(h<n[u+1]);u++);let f=Os(n[u],n[u+1],h);return a[u](f)};return e?h=>c(gn(n[0],n[r-1],h)):c}function Xs(n){let t=[0],e=n.length-1;for(let i=1;i<=e;i++)t.push(i/e);return t}function q0(n,t){return n.map(e=>e*t)}function NT(n,t){return n.map(()=>t||$r).splice(0,n.length-1)}function Cn(n){return UT(n,eo,X0)}function UT({duration:n=300,keyframes:t,times:e,ease:i="easeInOut",mixer:s},r,o){let a=typeof t[0]=="number"?void 0:s,l=Li(i)?i.map(Gn):Gn(i)||$r,c={done:!1,value:t[0]},h=o?-1:0;if(o&&!a){for(let g=1;g<t.length;g++)if(t[g]!==t[g-1]){if(h>=0){h=-2;break}h=g-1}}let u=e&&e.length===t.length?e:Xs(t);if(h>=0||!o){let g=u[h]*n,x=u[h+1]*n,m=t[h],p=t[h+1],b=Array.isArray(l)?l[h]:l,v=(Ve.mix||r)(m,p),y=t.length-2;return{calculatedDuration:n,next:P=>(c.value=h&&P<g?v(0):h<y&&(P>=x||!n)?typeof p=="number"?p:v(1):v(b(P>=x||!n?1:P<=g?0:(P-g)/(x-g))),c.done=P>=n,c)}}let f=q0(u,n),d=o(f,t,{ease:Array.isArray(l)?l:NT(t,l),mixer:a});return{calculatedDuration:n,next:g=>(c.value=d(g),c.done=g>=n,c)}}var FT={decay:Ws,inertia:Ws,spring:Rn};function Cc(n,t){let{type:e}=n;typeof e=="string"&&(n.type=e==="tween"||e==="keyframes"?t:FT[e])}function qs(n,t){let{options:e}=n;Cc(e,Cn);let{type:i,repeat:s=0,repeatDelay:r=0,repeatType:o,velocity:a=0}=e,{keyframes:l}=e,c=i||Cn;if(t&&c===Cn&&o!=="mirror"){Y0(n,e.duration??300,s,r),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,c!==Cn&&typeof l[0]!="number"){let u=e.mixer?.(l[0],l[1])||eo(l[0],l[1]);n.mixKeyframes=f=>u(f/100),l=[0,100]}let h=c(l===e.keyframes?e:{...e,keyframes:l});o==="mirror"&&(n.mirroredGenerator=c({...e,keyframes:[...l].reverse(),velocity:-a})),h.calculatedDuration===null&&(h.calculatedDuration=Kr(h)),Y0(n,h.calculatedDuration,s,r),n.generator=h}function Y0(n,t,e,i){n.calculatedDuration=t,n.resolvedDuration=t+i,n.totalDuration=n.resolvedDuration*(e+1)-i}function Td(n,t,e){let{generator:i,totalDuration:s,mixKeyframes:r,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:l,repeat:c,repeatType:h,repeatDelay:u}=n.options;if(e){let x=n.delayState||(n.delayState={done:!1,value:void 0});return x.value=l[0],x}let f=t,d=i;if(c){let x=Math.min(t,s)/a,m=Math.floor(x),p=x%1;!p&&x>=1&&(p=1),p===1&&m--,m=Math.min(m,c+1),m%2&&(h==="reverse"?(p=1-p,u&&(p-=u/a)):h==="mirror"&&(d=o)),f=gn(0,1,p)*a}let g=d.next(f);return r&&(g.value=r(g.value)),g}var OT=40,Pc=(n,t)=>t-n>OT&&!Ve.useManualTiming?t:n;function BT(n,t){return{kind:n,animation:t,timestamp:jt.now(),frameTimestamp:ke.timestamp,frameIsProcessing:ke.isProcessing}}function $0(n,t,e){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...BT("animation-start",n),options:e?{...t,...e}:t})}catch{}}var Ys=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(t=>{this._resolve=t}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(t,e){return this.finished.then(t,e)}};var no=new WeakMap,Ic={};var Ma=new Set,zT=0,Ta=(n,t)=>{t?Ma.add(n):Ma.delete(n),zT=Ma.size},VT=6,ba=new Map,Ui=new Map,Z0=n=>n.size>=VT,j0=()=>Z0(Ui)||Z0(ba);var Lc=new Set,Zs=1e3/60,Sa=Zs,Nc=0,Uc=0,$s=0,Ea=0,Dc=0,Rd=0,wa=0,Ad,kT=()=>Ea=performance.now(),Cd=4,Q0=()=>{let n=performance.now();if(!$s||n-Ea>500)return wa=0;Rd+=Math.max(n-wa-Cd-1,0),wa=n,setTimeout(Q0,Cd)},Fc={computer:2e3,touch:100,max:500},K0,tx=()=>typeof matchMedia<"u"&&(K0||(K0=matchMedia("(pointer:coarse)"))).matches,Pd=n=>Math.max(Ui.size,ba.size)>n,ex=()=>Pd(tx()?Fc.touch:Fc.computer),J0=n=>Sa>Zs*n&&Nc>(Pd(Fc.max)&&tx()?Pd(Fc.max*2)?1/0:Zs:Math.max(Zs,Uc)/4),Bc=!1,Oc=0,Id=0,Dd=30,HT=n=>n.schedule(!0),Ld=n=>{Bc=n,Oc=12,Id=0,n?(Lc.forEach(HT),Lc.clear()):Ma.forEach(nx)},GT=()=>{let{timestamp:n}=ke;if($s&&n-$s<500&&(Sa+=(Math.min(n-$s,100)-Sa)*.1,Nc+=(Math.max(Rd-Dc,0)-Nc)*.1,Uc+=(Dc-Uc)*.1,Zs=Math.max(4,Math.min(Zs,Sa))),$s=n,Rd=0,Dc=(Ea=performance.now())-n,!Ad&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let t=new MessageChannel;Ad=t.port2,t.port1.onmessage=()=>{Dc+=performance.now()-Ea,requestAnimationFrame(kT)}}wa||(wa=Ea,setTimeout(Q0,Cd)),Ad?.postMessage(0),!(Oc&&--Oc)&&(Bc?J0(1.1)?Id=0:++Id>=Dd&&(Dd*=2,Ld(!1)):J0(1.25)?Ld(!0):Ma.forEach(nx))},Aa=n=>!!(Ic.mark=Nd)&&j0()&&!Bc&&ex()&&!!Lc.add(n),nx=n=>n.isScrolling||Aa(n)&&n.demote(!0),io=n=>Lc.delete(n),ix=()=>{ba=Ui,Ui=new Map,ba.forEach((n,t)=>n?.animation?.state==="running"&&Ui.set(t,n)),j0()&&ex()?GT():(Ld(!0),Bc=!1,Oc=$s=Nc=Uc=0,Sa=Zs=1e3/60,Dd=30),ba.size?pe.postRender(ix):$s=0},Nd=(n,t)=>{if(Ui.has(n)){t&&Ui.set(n,t);return}Ui.size||pe.postRender(ix),Ui.set(n,t)};var Ra=class extends Ys{constructor(t,e,i,s,r){super(),this.parent=t,this.options=e,this.value=i,this.plan=s,this.onDone=r,this.name=e.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>WT(this)}update(t){this.value.set(t),this.plan.transition.onUpdate?.(t)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),qs(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&rx(this))}at(t){return(this.scrollTimeline&&this.group?.scrollTime(this))??hx(this.parent,this,XT(this.parent,t))}sampleAt(t,e){return this.sampleTime(this.at(t),e)}sampleTime(t,e,i){this.generator||qs(this);let{options:s,totalDuration:r}=this;return t-=s.delay||0,!i&&t>=r&&s.type!==Ws?Zr(s.keyframes,s,e?void 0:s.finalKeyframe):Td(this,Math.max(t,0),t<0).value}isAccelerated(){let{group:t}=this;return t&&!t.isJS&&this.canAccelerate&&!this.isDone&&t.tracks.has(this)}demote(){let{parent:t}=this;this.native&&(fx(t,this),this.generator||qs(this),t.state==="running"&&t.driver?.start())}schedule(){let{parent:t,pooled:e}=this;if(!(this.native||this.isDone||this.isStopped||t.isStopped||t.isCancelled||t.unfollow||!e))try{let i=ax(this,...e);i.playbackRate=t.playbackSpeed,Ca(t,i)}catch{}}sync(){lx(this,t=>this.sampleAt(t,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(jt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(t){this.parent.speed=t}complete(){this.isDone||(this.update(this.options.type===Ws?this.sampleAt(jt.now()):Fd(this)),Ud(this))}};function rx(n){Od(n.parent,jt.now());let t=n.group=n.composition.join(n);t.isJS||t.schedule(!1)}function Ud(n){let{parent:t,group:e}=n;n.isDone||t.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&io(n),n.plan.transition.onComplete?.(),e&&!e.isFinishing&&e.release(n),(n.native||e)&&dx(t)}function Fd(n){let{options:t}=n;return Zr(t.keyframes,t,t.finalKeyframe,n.parent.playbackSpeed)}function WT(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),px(n),YT(n.parent,n))}var Vc={},so=class extends Ys{constructor(t){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:t},this.stop=()=>this.stopAnimation()}updateTime(t){this.currentTime=this.holdTime??Math.round(t-this.startTime)*this.playbackSpeed}add(t,e,i,s){let r=new Ra(this,t,e,i,s);return this.tracks.push(r),this.numPending++,r}onTrackReady(t,e=t){$0(e,t.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:s,options:r}=t;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=s+(r.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){Bd(this),this.options.autoplay===!1?zd(this):oo(this,!1,!0),as(this,t=>Ca(this,t))}pool(t,e,i){if(t.name==="transform"&&!i[0].pseudoElement&&(t.pooled=[e,i],Aa(t)))return t.init();t.resolver=void 0;let s=qT(t,i),r;s&&Yn?.[0]===this&&Yn[1]===e&&Yn[2]===s?(Yn[4][t.name]=t.options.keyframes,r=Yn[3],zc.set(r,(zc.get(r)||1)+1),r.effect.setKeyframes(Yn[4]),ri(t.native=r,t)):(r=ax(t,e,i),s&&r.effect.setKeyframes&&(Yn||queueMicrotask(()=>Yn=void 0),Yn=[this,e,s,r,ox]));let{duration:o,iterations:a}=i[0];t.calculatedDuration=t.resolvedDuration=o,t.totalDuration=o*a,t.isReady=!0,this.onTrackReady(t),Ca(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(t){if(this.startTime===null)return;Od(this,t);let{playbackSpeed:e,holdTime:i,totalDuration:s,tracks:r}=this;e&&(this.startTime=Math.min(this.startTime,e>0?t:t-s/e)),this.updateTime(t);let o=this.currentTime,a=e>=0,l=i===null,c=this.state==="finished"&&l,h=this.state==="running"&&l,u=ux(this),f=this.numPending,d=0,g=!1;for(let x=0;x<r.length;x++){let m=r[x];if(m.isDone||m.isStopped||!m.isReady)continue;let{options:p}=m,b=p.delay||0,v=m.totalDuration,y=hx(this,m,o,u)-(a?b:-b),P=a?y<0:y>v,T=c?v:Math.max(y,0);if(g||(g=!0,this.currentTime=T),m.native||!c&&!this.isCancelling&&m.isAccelerated()){f++,d++;continue}if(P&&!c&&m.value.get?.()===p.keyframes[0]&&!m.plan.transition.onUpdate&&!m.value.passiveEffect){f++;continue}m.generator||qs(m);let w=Td(m,T,P),{value:R}=w,S=!P&&(a?m.calculatedDuration<1/0?T>=v:w.done:T<=0),_=c||h&&S;_&&p.type!==Ws&&(R=Fd(m)),m.update(R),_?Ud(m):f++}this.numOut&&(this.tracks=r.filter(x=>!x.isStopped),this.numOut=0),this.isOffloaded=f>0&&f===d,!f&&(h||c)&&this.finish()}finish(){ro(this,"finished"),dx(this)}stopAnimation(){for(let t of this.tracks)t.isStopped||mx(this,t);this.isStopped=!0,Vd(this),this.state!=="idle"&&(ro(this),kc(this,"onStop")),kd(this)}};function XT(n,t){return n.holdTime??Math.round((t-n.startTime)*n.playbackSpeed*1e4)/1e4}function kc(n,t){for(let e of n.tracks)e.isStopped||e.options[t]?.()}var Yn,ox,qT=({name:n,plan:t,options:{delay:e,times:i,keyframes:s}},[r,o])=>n!=="transform"&&n!=="opacity"||r.pseudoElement||o||i?"":[r.duration,r.easing,r.iterations,r.direction,e,s.length,t.base.allowFlatten]+"",zc=new WeakMap;function ax(n,t,[e,i]){let{name:s,keyframes:r,times:o,delay:a}=n.options,l=ox={[s]:r};o&&(l.offset=o),i&&(l.easing=i);let c=_0(t,l,{...e,delay:a});return ri(n.native=c,n),c}function Ca(n,t){if(n.isCancelled)return t.cancel();n.startTime!==null&&(n.state==="paused"?(t.pause(),t.currentTime=n.holdTime??0):(t.startTime=Od(n,jt.now()),n.holdTime===null||(t.currentTime=n.holdTime)))}function Od(n,t){return n.startTime===n.pendingStartTime&&(n.startTime=Pc(n.startTime,t)),n.pendingStartTime=void 0,n.startTime}function as(n,t,e){for(let i of n.tracks){let{native:s}=i;s&&!i.isStopped&&(e||!i.isScrolling)&&t(s,i)}}function lx(n,t){let e=jt.now(),{state:i,playbackSpeed:s}=n.parent,r=t(e);return n.value.setWithVelocity(i==="running"&&s?t(e-10):r,r,10),r}var cx=(n,t)=>n.sampleTime(n.at(t),!1,!0);function hx(n,{calculatedDuration:t,options:e},i,s=ux(n)){return s?i*(t+(e.delay||0))/s:i}function ux(n){return n.unfollow&&Ee(n.iterationDuration)}function fx(n,t){let e=t.native,i=t.options.pseudoElement;t.native=void 0,ri(e,t,!1),Yn?.[3]===e&&(Yn=void 0);let s=(zc.get(e)||1)-1,r=s>0;if(r&&zc.set(e,s),r&&e.effect.setKeyframes(e.effect.getKeyframes().map(({[t.name]:o,...a})=>a)),!t.isDone&&n.startTime!==null){let o=lx(t,a=>cx(t,a));i||gx(t,o)}i||r||e.cancel()}function dx(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,ro(n,"finished")),n.isInterrupted||n.notifyFinished())}function Bd(n){let{driver:t=L0,startTime:e}=n.options;n.driver||(n.driver=t(s=>{n.tick(s),n.isOffloaded&&n.driver?.stop()})),kc(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=e??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function zd(n){n.state="paused",n.updateTime(jt.now()),n.holdTime=n.currentTime}function oo(n,t,e){for(let i of n.tracks){let{group:s}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(e?rx(i):s&&!s.isJS&&s.schedule(!1,t))}}function px(n){let{value:t}=n;t.animation===n&&(t.animation=void 0)}function Vd(n){n.tracks.forEach(px)}function kd(n){for(let t of n.tracks)t.group?.release(t)}function ro(n,t="idle"){n.state=t,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function mx(n,t){if(t.pooled&&io(t),t.native)fx(n,t);else if(t.isAccelerated())t.sync();else{let e=jt.now();t.isReady&&!t.isDone&&n.startTime!==null&&t.value.updatedAt!==e&&(t.value.updatedAt=e,t.update(cx(t,e)))}}function YT(n,t){mx(n,t),t.group?.release(t),t.isReady||n.numPending--,t.isDone&&(t.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&ro(n)}function $T(){let n=this.tracks;if(ri(this),!n[0].options.pseudoElement){for(let t of n){let e=Fd(t);t.update(e),gx(t,e)}this.cancel()}n.forEach(t=>t.isStopped||Ud(t))}var gx=(n,t)=>{let e=n.value.owner.current;e&&ks(e,n.name,t)};function ri(n,t,e=!0){let i=n.tracks||[];for(let s of t?[t]:i)s.pooled&&Ta(s,!!t&&e);i=t?i.filter(s=>s!==t).concat(e?t:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?$T:null}var xx={};function Hc(n,t){let e=ad(n);return()=>xx[t]??e()}var yx=Hc(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var Ks=n=>n*180/Math.PI,Hd=n=>{let t=Ks(Math.atan2(n[1],n[0]));return Gd(t)},ZT={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Hd,rotateZ:Hd,skewX:n=>Ks(Math.atan(n[1])),skewY:n=>Ks(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Gd=n=>(n=n%360,n<0&&(n+=360),n),_x=Hd,vx=n=>Math.hypot(n[0],n[1]),Mx=n=>Math.hypot(n[4],n[5]),KT={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:vx,scaleY:Mx,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(vx(n)+Mx(n))/2,rotateX:n=>Gd(Ks(Math.atan2(n[6],n[5]))),rotateY:n=>Gd(Ks(Math.atan2(-n[2],n[0]))),rotateZ:_x,rotate:_x,skewX:n=>Ks(Math.atan(n[4])),skewY:n=>Ks(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Gc(n){return n.includes("scale")?1:0}function Wc(n,t){if(!n||n==="none")return Gc(t);let e=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!e)return Gc(t);let i=(e[1]?KT:ZT)[t],s=e[2].split(",").map(r=>parseFloat(r));return typeof i=="function"?i(s):s[i]}var Wd=!1,Xd,qd;function bx(n){Wd=!0;try{n()}finally{Wd=!1,Xd=qd=void 0}}var Sx=(n,t)=>((!Wd||n!==Xd)&&(Xd=n,qd=getComputedStyle(n).transform||"none"),Wc(qd,t));var JT=new Set(["brightness","contrast","saturate","opacity"]);function jT(n){let[t,e]=n.slice(0,-1).split("(");if(t==="drop-shadow")return n;let[i]=e.match(Sc)||[];if(!i)return n;let s=e.replace(i,""),r=JT.has(t)?1:0;return i!==e&&(r*=100),t+"("+r+s+")"}var QT=/\b([a-z-]*)\(.*?\)/gu,Ex=Object.assign({},yn,{getAnimatableNone:n=>{let t=n.match(QT);return t?t.map(jT).join(" "):n}});var wx=Object.assign({},yn,{getAnimatableNone:n=>{let t=yn.parse(n);return yn.createTransformer(n)(t.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var Tx,Ax,Yd;function Xc(n,t){return n===Tx&&t===Ax||(Yd=(n==="filter"||n==="WebkitFilter"?Ex:n==="mask"||n==="WebkitMask"?wx:yn).getAnimatableNone(t),Tx=n,Ax=t),Yd}function qc(n){for(let t=1;t<n.length;t++)n[t]??(n[t]=n[t-1])}var _n=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],je=new Set([..._n,"pathRotation"]);var $d=n=>n===bc||n===Et,tA=new Set(["x","y","z"]),eA=_n.filter(n=>!tA.has(n));function Ix(n){let t=[];return eA.forEach(e=>{let i=n.getValue(e);if(i!==void 0){let s=i.get(),r=Gc(e);if(s===r)return;t.push([e,s]),i.set(r)}}),t}var Dx=new Set(["bottom","right"]);function Rx(n,t,e,i,s,r){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:l}=t()[e],c=l-a;return r==="border-box"?c:c-parseFloat(i)-parseFloat(s)}var Cx=({transform:n})=>Wc(n,"x"),Px=({transform:n})=>Wc(n,"y"),Yc={width:({width:n,paddingLeft:t="0",paddingRight:e="0",boxSizing:i},s)=>Rx(n,s,"x",t,e,i),height:({height:n,paddingTop:t="0",paddingBottom:e="0",boxSizing:i},s)=>Rx(n,s,"y",t,e,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},t)=>{let{y:e}=t();return parseFloat(n)+(e.max-e.min)},right:({left:n},t)=>{let{x:e}=t();return parseFloat(n)+(e.max-e.min)},x:Cx,y:Px,translateX:Cx,translateY:Px};var Js=new Set,Zd=!1,Kd=!1,Jd=!1;function Lx(){if(Kd){let n=[],t=new Set,e=new Set;Js.forEach(s=>{s.needsMeasurement&&(n.push(s),t.add(s.element),Dx.has(s.name)&&e.add(s.element))});let i=new Map;e.forEach(s=>{let r=Ix(s);r.length&&(i.set(s,r),s.render())}),n.forEach(s=>s.measureInitialState()),t.forEach(s=>{s.render();let r=i.get(s);r&&r.forEach(([o,a])=>{s.getValue(o)?.set(a)})}),n.forEach(s=>s.measureEndState()),n.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}Kd=!1,Zd=!1,Js.forEach(n=>n.complete(Jd)),Js.clear()}function Nx(){bx(()=>Js.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Kd=!0)}))}function lo(){Jd=!0,Nx(),Lx(),Jd=!1}function nA(n,t,e){if(typeof n=="string"){if(fa(n)||da(n))return parseFloat(n);if(!yn.test(n)&&yn.test(e))return Xc(t,e)}return n??void 0}function iA(n,t,e,i){n.setCurrent(t),i&&e?.latestValues&&(e.latestValues[i]=t)}var ao=class{constructor(t,e,i,s,r,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=e,this.name=i,this.motionValue=s,this.element=r,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(Js.add(this),Zd||(Zd=!0,pe.read(Nx),pe.resolveKeyframes(Lx))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:t,name:e,element:i,motionValue:s}=this;if(t[0]===null){let r=s?.get(),o=t[t.length-1];if(r!==void 0)t[0]=r;else if(i&&e){let a=nA(i.readValue(e,o),e,o);a!==void 0&&(t[0]=a)}if(t[0]===void 0&&(t[0]=o),s&&r===void 0){let a=t[0];t.some(l=>l!==null&&l!==a)?iA(s,a,i,e):s.set(a)}}qc(t)}measureInitialState(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),Js.delete(this)}cancel(){this.state==="scheduled"&&(Js.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function sA(n,t){n.numPending&&lo();let e=t.timeline&&yx(),i=!1;for(let s of n.tracks){let{options:r}=s;if(s.isStopped)continue;e&&s.schedule();let{native:o}=s;s.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(r.type="keyframes",r.ease="linear",r.duration=s.plan.base.duration,s.isReady&&qs(s))),o&&e&&(ri(o),s.isScrolling=!0,o.timeline=t.timeline,t.onAttach?.(o)),s.composition&&(e&&s.canAccelerate?s.scrollTimeline=t:s.observe(),s.group?.schedule(!0)),!s.isScrolling&&!s.scrollTimeline&&(i=!0)}return i&&n.follow(t),()=>n.unfollow?.()}var jd=()=>{Vc.attach=sA};var ls=(n,t)=>t&&typeof n=="number"?t.transform(n):n;var Qd={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var $c={rotate:Wn,pathRotation:Wn,rotateX:Wn,rotateY:Wn,rotateZ:Wn,scale:ya,scaleX:ya,scaleY:ya,scaleZ:ya,skew:Wn,skewX:Wn,skewY:Wn,distance:Et,translateX:Et,translateY:Et,translateZ:Et,x:Et,y:Et,z:Et,perspective:Et,transformPerspective:Et,opacity:Ni,originX:vd,originY:vd,originZ:Et};var oi=Object.assign({borderWidth:Et,borderTopWidth:Et,borderRightWidth:Et,borderBottomWidth:Et,borderLeftWidth:Et,borderRadius:Et,borderTopLeftRadius:Et,borderTopRightRadius:Et,borderBottomRightRadius:Et,borderBottomLeftRadius:Et,width:Et,maxWidth:Et,height:Et,maxHeight:Et,top:Et,right:Et,bottom:Et,left:Et,inset:Et,insetBlock:Et,insetBlockStart:Et,insetBlockEnd:Et,insetInline:Et,insetInlineStart:Et,insetInlineEnd:Et,padding:Et,paddingTop:Et,paddingRight:Et,paddingBottom:Et,paddingLeft:Et,paddingBlock:Et,paddingBlockStart:Et,paddingBlockEnd:Et,paddingInline:Et,paddingInlineStart:Et,paddingInlineEnd:Et,margin:Et,marginTop:Et,marginRight:Et,marginBottom:Et,marginLeft:Et,marginBlock:Et,marginBlockStart:Et,marginBlockEnd:Et,marginInline:Et,marginInlineStart:Et,marginInlineEnd:Et,fontSize:Et,backgroundPositionX:Et,backgroundPositionY:Et},$c,{zIndex:Qd,fillOpacity:Ni,strokeOpacity:Ni,numOctaves:Qd});var rA={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Ux={},Zc=(n,t,e=ls(t,$c[n]))=>(Ux[n]||(Ux[n]=(rA[n]||n)+"("))+e+")",tp=(n,t)=>(typeof t=="number"?t:parseFloat(t))===(n.startsWith("scale")?1:0);function Kc(n,t,e,i=_n){let s="";for(let o=0;o<i.length;o++){let a=i[o],l=n[a];if(l===void 0)continue;let c=e&&(t[a]=ls(l,oi[a]));tp(a,l)||(s+=(s&&" ")+Zc(a,l,c||void 0))}let r=n.pathRotation;return r&&(s+=(s&&" ")+Zc("rotate",r)),e?e(t,s):s||"none"}var Fi=([n,t,e,i])=>`cubic-bezier(${n}, ${t}, ${e}, ${i})`;var Pa={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Fi([0,.65,.55,1]),circOut:Fi([.55,0,1,.45]),backIn:Fi([.31,.01,.66,-.59]),backOut:Fi([.33,1.53,.69,.99])};var cs=new Set(["opacity","clipPath","filter","transform"]);var oA=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,Fx=n=>n.some(t=>typeof t=="string"&&oA.test(t));var Ox=({mixer:n,keyframes:t})=>n&&typeof t[0]!="number"&&t.some((e,i)=>i&&n(t[i-1],e));var aA=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),ep=()=>!Ve.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function np(n,t){let{onUpdate:e,transformTemplate:i}=n.motionValue.owner.getProps();return!e&&!n.hasOnUpdate&&(!t||!i)&&n.type!=="inertia"&&!Ox(n)}function Bx(n){let{motionValue:t,name:e,repeatDelay:i,repeatType:s,damping:r,keyframes:o}=n,a=!!(e&&cs.has(e));if(!a&&!(e&&aA.has(e)))return!1;let l=t?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:ep()&&(a||Fx(o))&&!i&&s!=="mirror"&&r!==0&&np(n,e==="transform")}var co=Hc(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var cp={},lp=50,ip=new Map,lA=(n,t,e)=>{n=Math.ceil(n);let i=ip.get(n);if(!i){let s=i=new Set;ip.set(n,i),setTimeout(()=>{ip.delete(n),s.forEach(r=>r())},n-t)}return i.add(e),()=>i.delete(e)},zx=16,cA=100,Vx=new WeakMap,hA=(n,t)=>{let e=Vx.get(n);return e?.[0]!==t&&Vx.set(n,e=[t,Hs(n,t+1,1)]),e[1]},uA=(n,t)=>{if(zs(n))return Fi(n);let e=typeof n=="string"&&Pa[n];return e&&e[0]!=="c"?e:hA(Gn(n),t)},kx=(n,t)=>n-t,Hx=n=>n.motionValue.owner,Gx=n=>no.get(n),sp=({state:n})=>n==="idle"||n==="finished",$n=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),rp=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,js=(n,t)=>{let e=n.getValue(t);return e?e.get():n.latestValues?.[t]},op=n=>{let t="";for(let e in n)t+=Zc(e,n[e])+" ";return t||"none"},fA={canAccelerate:dA,join:xA},Wx=(n,t,e)=>(n!=="pathRotation"&&je.has(n)||e&&n!=="transform"&&cs.has(n))&&t.owner?.current instanceof HTMLElement&&ep()&&co()?fA:void 0;function dA(n){let t=Hx(n);return(js(t,"transform")||"none")==="none"&&!js(t,"pathRotation")&&!t.projection?.isProjecting()&&np(n,!0)}function pA(n,t){let{startTime:e,calculatedDuration:i,resolvedDuration:s,totalDuration:r,options:o}=n,{speed:a}=n,{keyframes:l,repeat:c,repeatType:h,repeatDelay:u,type:f,delay:d}=o,g=gn(2,lp,Math.ceil(i/10)),{ease:x,times:m}=o,p=m||Xs(l),b;if(!(s<1/0)||!a||h==="mirror"||t&&c||p.length!==l.length||p[0]||p[p.length-1]!==1||p.some((S,_)=>_&&S<=p[_-1]))return;if(f===Cn)x??(x="easeInOut"),b=p.slice(1).map((S,_)=>uA(Li(x)?x[_]||"linear":x,g));else{let S=parseFloat(l[0]),_=parseFloat(l[1])-S;if(!(Math.abs(_)>0))return;p=[0,1],b=[Hs(C=>(parseFloat(n.sampleTime(d+C*i,!0))-S)/_,g+1,1)]}let v=l,y=e+d/a,P=c?s:r,T=c+1,w=h==="reverse",R=()=>{p.unshift(0),v=[v[0],...v],b.unshift("linear")};if(t){if(d){let S=r/(d+r);p=p.map(_=>1-S+_*S),R()}y=P=0,T=a=1}else if(c&&u){let S=i/s,_=w?(1-S)/2:0;p=[...p.map(C=>_+C*S),1],v=[...v,v[v.length-1]],b.push("linear"),w&&(R(),y-=_*s/a),T-=1-S-_}return[y,P,T,c&&w?"alternate":"normal",a,p,v,b]}var ho,mA=(n,t)=>n.length===t.length&&n.every((e,i)=>e===t[i]),Ia,ap=100,gA=n=>{Ia||queueMicrotask(()=>{let t=Ia;Ia=void 0,t.forEach(e=>e())}),(Ia||(Ia=[])).push(n)};function xA(n){let t=Hx(n.options),e=Gx(t.current)||yA(t);return e.tracks.add(n),e}function yA(n){let t=n.current,e=new Set,i={},s=[],r=[],o=new Set,a=new Map,l,c=()=>Ut(!0),h=W=>{clearTimeout(l),W===void 0||(l=setTimeout(c,W))},u,f,d,g=0,x=0,m=!1,p=!1,b,v=!1,y=!1,P=!1,T=!1,w=!1,R=-1/0,S=W=>{for(let H of e)if(H.name===W)return!0},_=()=>{let W={},H;for(let tt of _n){let st=js(n,tt);st!==void 0&&(H=W[tt]=st)}o.forEach(tt=>{let st=js(n,tt);st!==void 0&&ks(t,tt,st)}),H!==void 0&&ks(t,"transform",Kc(W,{}))},C=(W=!0)=>{W&&_(),clearTimeout(l),b?.(),u=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=d=void 0,Q.isScrolling=!1,Ta(Q,!1))},F=W=>{let H={};i={},r=[];for(let tt of e){let{name:st}=tt;H[st]=tt,je.has(st)||(r.push(st),o.add(st),$n(tt)&&(i[st]=tt.sampleAt(W)))}return s=_n.filter(tt=>{let st=H[tt];if(st&&!$n(st))return!0;let Mt=i[tt]=st?st.sampleAt(W):js(n,tt);return Mt!==void 0&&!tp(tt,Mt)}),H},N=()=>{let W=s.length?{transform:[]}:{};for(let H of r)W[H]=[];return W},k=(W,H)=>{let tt=v0(t,W,H);return tt.oncancel=()=>f===tt&&Z(),f||Ta(Q,!0),f=tt},j=(W,H)=>{let tt={},st,Mt=!1,mt=[],Dt=s.concat(r),Ht={};for(let $ of Dt){let it=W[$];if(!it||$n(it))continue;let pt=pA(it,H);if(!pt)return;tt[$]=pt;let{curve:xt}=it.options;xt&&!(Ht[xt]?.[1]>=pt[1])&&(Ht[xt]=pt)}for(let $ in tt){let it=tt[$],pt=Ht[W[$].options.curve];if(pt&&(it[1]=pt[1],it[7]=pt[7]),st){if(it[2]!==st[2]||it[3]!==st[3]||it[4]!==st[4])return;Mt||(Mt=Math.abs(it[0]-st[0])>1||Math.abs(it[1]-st[1])>1)}st||(st=it)}if(!st)return null;let{0:I,1:Bt,2:Tt,3:Lt,4:yt}=st,Yt=Object.values(tt);if(Mt){if(Tt!==1||!(yt>0))return;I=Math.min(...Yt.map(it=>it[0])),Bt=Math.max(...Yt.map(([it,pt])=>(it-I)*yt+pt));let $=I;for(let[it,pt]of[...Yt].sort((xt,ut)=>xt[0]-ut[0])){if(it>$+1)return;$=Math.max($,it+pt/yt)}for(let it of Yt){let pt=(it[0]-I)*yt;it[5]=it[5].map(xt=>(pt+xt*it[1])/Bt)}}for(let $ of Yt)for(let it of $[5])mt.includes(it)||mt.push(it);if(mt.sort(kx),Yt.every($=>$[5].length===mt.length)){let $=[],it=N(),pt=!0;for(let xt=0;xt<mt.length;xt++){let ut={},zt;for(let Ot of Dt){let $t=tt[Ot],L=$t?$t[6][xt]:i[Ot];$t&&L!==$t[6][xt+1]&&(zt&&zt!==$t[7][xt]&&(pt=!1),zt=$t[7][xt]),it[Ot]?it[Ot].push(L):ut[Ot]=L}it.transform?.push(op(ut)),xt<mt.length-1&&$.push(zt||"linear")}if(pt)return[I,Bt,Tt,Lt,yt,mt,it,$]}let wt=Tt===1&&!H,A=$=>I+$*Bt/yt,M=($,it)=>{let pt=$.length-1,xt=$.indexOf(it);return xt>=0||it>$[pt]?xt>=0?xt:pt:$.findIndex(ut=>ut>it)-1},V=($,it)=>it>=0&&it<$.length-1&&$[it]!==$[it+1],J=mt.slice(1).map(($,it)=>{let pt="linear",xt,ut=!0;for(let zt in tt){let{5:Ot,6:$t,7:L}=tt[zt],ft=M(Ot,mt[it]);if(!V($t,ft))continue;let K=L[ft];((Ot[ft]!==mt[it]||Ot[ft+1]!==$)&&(H||K!=="linear")||xt&&xt!==K)&&(ut=!1),pt=xt=K}if(ut)return pt}),nt=0;if(J.forEach(($,it)=>$===void 0&&(nt+=mt[it+1]-mt[it])),nt&&!wt)return;let et=Math.max(2*zx*yt/Bt,2*nt/lp),At=[],ht=[],bt=N(),Zt=($,it,pt)=>{let xt={};for(let ut of Dt){let zt=i[ut];if(tt[ut]){let{5:Ot,6:$t}=tt[ut],L=M(Ot,mt[it]);if(zt=$t[Math.max(L,0)],V($t,L)&&(pt||Ot[L]!==$)){let ft=zt;if(zt=W[ut].sampleAt(A($)),typeof zt!=typeof ft)return!0}}bt[ut]?bt[ut].push(zt):xt[ut]=zt}bt.transform?.push(op(xt)),At.push($)};for(let $=0;$<mt.length;$++){if(Zt(mt[$],$))return;if($<J.length){let it=J[$];if(it===void 0){for(let pt=mt[$]+et;pt<mt[$+1]-et/2;pt+=et)if(ht.push("linear"),Zt(pt,$,!0))return}ht.push(it||"linear")}}return v=Mt,[I,Bt,Tt,Lt,yt,At,bt,ht]},O=(W,H)=>{let tt=[H,s+"",r+""];for(let mt of s.concat(r)){let Dt=W[mt];if(Dt&&!$n(Dt)){let{delay:Ht,velocity:I,times:Bt,keyframes:Tt}=Dt.options;tt.push(Dt.plan,Dt.startTime,Dt.speed,Ht,I,Bt+"",Tt.length,...Tt)}else tt.push(i[mt])}let st;if(ho&&mA(ho[0],tt))[,st,v]=ho;else{if(st=j(W),!st)return st;ho||pe.postRender(()=>ho=void 0),ho=[tt,st,v]}let Mt=[...st];return Mt[6]={...st[6]},Mt},Y=(W,H)=>{let tt=1/0,st=[],Mt=[];for(let Bt of e){if(Bt.speed<0)return;$n(Bt)||(Mt.push(Bt),tt=Math.min(tt,rp(Bt)))}if(!(tt<1/0))return;let mt=tt-H,Dt=Math.max(zx,mt/lp);for(let Bt=H;Bt<tt;Bt+=Dt)st.push(Bt);st.push(tt);for(let Bt of Mt){let{startTime:Tt,speed:Lt,resolvedDuration:yt,options:Yt}=Bt,{delay:wt,repeat:A,repeatType:M}=Yt;if(!A||M!=="loop")continue;let V=Tt+wt/Lt,J=yt/Lt;for(let nt=V+J*Math.ceil((H-V)/J);nt<tt;nt+=J)nt>H&&st.push(nt,nt+.01)}st.sort(kx);let Ht=(Bt,Tt)=>{let Lt=W[Bt];return Lt&&!$n(Lt)?Lt.sampleAt(Tt):i[Bt]},I=N();for(let Bt of st){let Tt={};for(let Lt of s)Tt[Lt]=Ht(Lt,Bt);I.transform?.push(op(Tt));for(let Lt of r)I[Lt].push(Ht(Lt,Bt))}return[H,mt,1,"normal",1,st.map(Bt=>(Bt-H)/mt),I]},U=W=>{P=!1,a.clear();for(let A of e)a.set(A,[A.at(W),A.speed,$n(A)]);let H=F(W);v=!1;let tt=O(H,W);if(tt===void 0&&(tt=Y(H,W)),C(!1),tt===null)return _(),!0;if(!tt)return;let[st,Mt,mt,Dt,Ht,I,Bt,Tt]=tt,Lt=0;if(mt===1&&Ht>0){let A=Object.values(Bt),M=nt=>A.map(et=>et[nt])+"",V=0,J=I.length-1;for(;V<J&&M(V+1)===M(V);)V++;for(;J>V&&M(J-1)===M(J);)J--;if(V<J){let nt=I[V],et=I[J]-nt;st+=nt*Mt/Ht,Lt=(1-I[J])*Mt,Mt*=et,I=I.slice(V,J+1).map(ht=>(ht-nt)/et);for(let ht in Bt)Bt[ht]=Bt[ht].slice(V,J+1);Tt&&(Tt=Tt.slice(V,J));let At=Math.floor((st-ap)/ap)*ap-W;if(At>0)return e.forEach(ht=>ht.sync()),h(u=At),!0}}let yt=null,Yt=!1;for(let A in Bt){let M=Bt[A];M.some(V=>V!==M[0])?(yt||(yt={}))[A]=M:Yt=!0}Yt&&_(),yt&&I.length>2&&(yt.offset=I,Tt?.some(A=>A!=="linear")&&(yt.easing=Tt)),g=st-W,x=Mt*mt+Lt;let wt=k(yt,{duration:Mt,iterations:mt,direction:Dt,endDelay:Lt,easing:I.length>2?"linear":Tt?.[0]||"linear",fill:"both"});return Ht!==1&&(wt.playbackRate=Ht),wt.startTime=jt.now()+g,mt<1/0&&(wt.onfinish=c),!0},G=W=>{a.clear();let H=j(F(jt.now()),!0);if(C(!1),!H)return H===null?_():Z(!0);let tt=H[6];tt.offset=H[5],tt.easing=H[7];let st=k(tt,{duration:1e3,fill:"both"});st.timeline=W.timeline,W.onAttach?W.onAttach(st):st.play(),d=st,Q.isScrolling=!0,io(Q)},ot=()=>e.size?!1:(T=!0,io(Q),Gx(t)===Q&&no.delete(t),Q.isJS||C(),!0),at=()=>{let W=jt.now();if(Q.isJS||(Q.isFinishing=!0,e.forEach(mt=>{if(mt.state!=="running"||mt.scrollTimeline)return;let{speed:Dt}=mt;(Dt>0?rp(mt)<=W+1:Dt<0&&mt.at(W)<=1)&&(mt.complete(),i[mt.name]=js(n,mt.name),a.has(mt)||(m=!0))}),Q.isFinishing=!1),p=!1,T||(e.forEach(mt=>sp(mt)&&e.delete(mt)),ot()))return;let H=!1;for(let mt of e){let{scrollTimeline:Dt}=mt;if(!mt.canAccelerate||H!==!1&&Dt!==H)return Z(!0);H=Dt}if(!H&&Aa(Q))return Z(!0);Q.isJS&&(Q.isJS=!1,m=!0);let tt=m,st=w,Mt=y&&f;if(m=w=y=!1,H)return G(H);if(P||(P=!!Mt),!Mt&&(tt||P||!cp.retime?.(e,a,f,u,g,x,h,W,st))){if(st){if(W-R<cA)return Z();R=W}if(!U(W))return Z(!0)}else if(u!==void 0&&!st)return;Rt(W),e.forEach(mt=>$n(mt)&&mt.sync())},Rt=W=>{if(b?.(),!f||!v)return;let H=1/0,tt=0;for(let st of e){if($n(st)||st.speed<=0)continue;let Mt=rp(st);Mt>W+1&&(H=Math.min(H,Mt)),tt=Math.max(tt,Mt)}H<tt-1&&(b=lA(H,W,()=>{let st=p;Ut(!1),y=!st}))},Ut=(W,H)=>{T||(y=!1,m||(m=W),w||(w=!!H),p||(p=!0,ke.isProcessing?pe.render(at,!1,!0):gA(at)))},Z=W=>{if(!(Q.isJS||T))return e.forEach(H=>{H.isAccelerated()&&H.sync(),W||(H.canAccelerate=!1)}),Q.isJS=!0,a.clear(),C(),e.forEach(H=>sp(H)||H.parent.js?.start()),e.forEach(H=>H.scrollTimeline&&H.observe()),!0},Q={tracks:e,isJS:!1,isFinishing:!1,schedule:Ut,demote:Z,scrollTime(W){let H=!Q.isJS&&d?.effect?.getComputedTiming().progress;return typeof H=="number"?H*W.iterationDuration*1e3:void 0},release(W){sp(W)&&e.delete(W),ot()||Ut(!0)},check(){if(!Q.isJS){for(let W in i)if(js(n,W)!==i[W]&&!S(W))return Ut(!0,!0)}}};return no.set(t,Q),Q}var Xx=(n,t,e,i,s,r,o,a,l)=>{let c,h=0,u;for(let d of n){u=d;let g=t.get(d);if(!g)return!1;let[x,m,p]=g,b=d.at(a),v=$n(d);if(p){if(v&&(b===x||!e))continue;return!1}let y=(b-x)/m,P=v?0:d.speed/m;if(c===void 0)c=y,h=P;else if(Math.abs(y-c)>1||P!==h)return!1}if(i!==void 0){if(c===void 0||l&&h)return!1;if(o(),h<0)o(u.at(a)/-u.speed+16);else if(h){let d=(i-c)/h;if(d<1)return!1;o(d)}return!0}if(c===void 0||!e)return!0;let f=c-s;return f<0&&(l||s<=0)||f>=r?!1:(h?e.updatePlaybackRate&&e.playState==="running"&&Math.abs(Number(e.currentTime)-f)<20?e.playbackRate!==h&&e.updatePlaybackRate(h):(e.playbackRate!==h&&(e.playbackRate=h),e.startTime=a-f/h):(e.startTime=null,e.currentTime=f),!0)};function Zx(n){for(let t of n.tracks)t.isDone&&(t.isDone=!1,n.numDone--,t.updateFinished())}function qx(n,t,e){Zx(n),n.state==="finished"&&n.updateFinished(),n.currentTime=t;let{driver:i,playbackSpeed:s}=n;i?(n.startTime===null||n.holdTime!==null||!s?n.holdTime=t:n.startTime=i.now()-t/s,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=t,n.tick(t)),as(n,(r,o)=>{ri(r,o),r.currentTime=t,n.holdTime===null&&r.play()}),e&&oo(n,!0)}var _A={get duration(){return this.numPending&&lo(),xn(this.calculatedDuration)},get iterationDuration(){this.numPending&&lo();let n=0;for(let{calculatedDuration:t,options:e}of this.tracks)n=Math.max(n,t+(e.delay||0));return xn(n)},play(){this.isStopped||(this.state==="finished"&&Zx(this),this.isCancelled=!1,Bd(this),as(this,(n,t)=>{ri(n,t),n.play()}),oo(this,!1,!0))},pause(){zd(this),as(this,n=>Ca(this,n)),oo(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),as(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),ro(this),kc(this,"onCancel"),Vd(this),this.isCancelling=!1,as(this,n=>{ri(n),n.cancel()},!0),kd(this)},get time(){return this.isOffloaded&&this.tick(jt.now()),xn(this.currentTime)},set time(n){qx(this,Ee(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let t=this.playbackSpeed!==n&&this.driver;t&&this.updateTime(jt.now()),this.playbackSpeed=n,t&&qx(this,this.currentTime),as(this,e=>e.playbackRate=n),oo(this)},attachTimeline(n){return Vc.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},vA={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||lo(),xn(this.calculatedDuration)},get iterationDuration(){return this.duration+xn(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},Yx=(n,t)=>{let e=Object.getOwnPropertyDescriptors(t);for(let i in e)e[i].enumerable=!1;Object.defineProperties(n,e)},$x,Qs=()=>{$x||($x=!0,Yx(so.prototype,_A),Yx(Ra.prototype,vA),cp.retime=Xx)};function hp(n,t){if(n)return typeof n=="function"?co()?Hs(n,t):"ease-out":zs(n)?Fi(n):Array.isArray(n)?n.map(e=>hp(e,t)||Pa.easeOut):Pa[n]}function tr(n){return typeof n=="function"&&"applyToOptions"in n}var Kx=30,Jx=n=>!isNaN(parseFloat(n)),jx={current:void 0},Jc=class{constructor(t,e={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(t),this.owner=e.owner}setCurrent(t){this.current=t,this.updatedAt=jt.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=Jx(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,e){var i;return t==="change"?(this.addChangeSubscriber(e),()=>this.removeChangeSubscriber(e)):((i=this.events||(this.events={}))[t]||(i[t]=new Yr)).add(e)}addChangeSubscriber(t){var e;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=t;else{let s=(e=this.events||(this.events={})).change||(e.change=new Yr);this.changeSubscriber&&(s.add(this.changeSubscriber),this.changeSubscriber=void 0),s.add(t)}}removeChangeSubscriber(t){this.changeSubscriber===t?this.changeSubscriber=void 0:this.events?.change?.remove(t),this.stopIfUnobserved()}stopIfUnobserved(){pe.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let t in this.events)this.events[t].clear()}attach(t,e){this.passiveEffect=t,this.stopPassiveEffect=e}set(t){this.passiveEffect?this.passiveEffect(t,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=e=>this.updateAndNotify(e))):this.updateAndNotify(t)}setWithVelocity(t,e,i){this.set(e),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-i}jump(t,e=!0){e&&(this.updatedAt=jt.now(),this.stop()),this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:t,changeSubscriber:e}=this;e?e(t):this.events?.change?.notify(t)}addDependent(t){(this.dependents||(this.dependents=new Set)).add(t)}removeDependent(t){this.dependents?.delete(t)}updateAndNotify(t){let e=jt.now(),i=this.prev=this.current;if(this.updatedAt!==e&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=t,this.updatedAt=e,this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=Jx(t)),t!==i&&(this.dirty(),this.dependents))for(let s of this.dependents)s.dirty()}get(){jx.current?.push(this);let t=this.animation?.liveValue?.();return t===void 0?this.current:t}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let t=jt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Kx)return 0;let e=Math.min(this.updatedAt-this.prevUpdatedAt,Kx),{current:i,prevFrameValue:s}=this;return ma(typeof i=="number"&&typeof s=="number"?i-s:parseFloat(i)-parseFloat(s),e)}start(t){return new Promise(e=>this.run(t,e))}run(t,e){this.stop(),this.hasAnimated=!0;let i=!1,s;s=t(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===s&&(this.animation=void 0),e?.()}),i||(this.animation=s),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Zn(n,t){return new Jc(n,t)}var up=(n,t)=>t==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(yn.test(n)||n==="0")&&!n.startsWith("url("));function MA(n){let t=n[0];if(n.length===1)return!0;for(let e=0;e<n.length;e++)if(n[e]!==t)return!0}function Qx(n,t,e,i){let s=n[0];if(s===null)return!1;if(t==="display"||t==="visibility")return!0;let r=n[n.length-1],o=up(s,t),a=up(r,t);return!o||!a?!1:MA(n)||(e==="spring"||tr(e))&&i}var bA={type:"spring",stiffness:500,damping:25,restSpeed:10},SA=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),EA={type:"keyframes",duration:.8},wA={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},ty=(n,{keyframes:t})=>t.length>2?EA:je.has(n)?n.startsWith("scale")?SA(t[1]):bA:wA;function ey(n,t){if(n?.inherit&&t){let{inherit:e,...i}=n;return{...t,...i}}return n}function ny(n,t){let e=n?.[t]??n?.default??n;return e!==n?ey(e,n):e}var TA=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function iy(n){for(let t in n)if(!TA.has(t))return!0;return!1}function fp(n){n.duration=0,n.type="keyframes"}function sy(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function AA(n,t){if(n===t)return!0;let e=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!RA(n[i],t[i]))return!1;e++}for(let i in t)e--;return e===0}var RA=(n,t)=>n===t||Array.isArray(n)&&Array.isArray(t)&&n.length===t.length&&n.every((e,i)=>e===t[i]);function CA(n,t,e,i){let s={ease:"easeOut",...t,name:n,element:i,hasOnUpdate:!!t.onUpdate};s.onUpdate=s.onComplete=s.velocity=void 0,iy(t)||Object.assign(s,ty(n,{keyframes:e})),s.duration&&(s.duration=Ee(s.duration)),s.repeatDelay&&(s.repeatDelay=Ee(s.repeatDelay));let r=s.type===!1||s.duration===0&&!s.repeatDelay,o=!!(Ve.instantAnimations||Ve.skipAnimations||i?.shouldSkipAnimations||t.skipAnimations);return(r||o)&&fp(s),s.allowFlatten=!t.type&&!t.ease,sy(s),{transition:t,base:s,isInstant:r,isSkipped:o,isLong:e.length>2,target:e[1]}}function PA(n){if(!("ease"in n)){let{ease:t}=n.base;n.ease=Li(t)?t:Gn(t)}return n.ease}function IA(n,t,e,i,s){let r=n.plans||(n.plans={}),o=r[t];return(!o||!AA(o.transition,e)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==s?.shouldSkipAnimations)&&(o=r[t]=CA(t,e,i,s)),o}function ry(n,t){let{type:e,repeat:i=0,repeatType:s,pseudoElement:r}=n,{duration:o=300}=n;if(tr(e))co()&&({duration:o,ease:t}=e.applyToOptions({...n}));else if(e!==Cn)return!1;let a=hp(t==="anticipate"||t==="backInOut"||t==="circInOut"?Gn(t):t,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal",pseudoElement:r},l?a:void 0]}function DA(n,t){let e=[...n];if(e[0]===null){let i=t.get();e[0]=i??e[e.length-1],i===void 0&&t.set(e[0])}return qc(e),e}function LA(n,t){let{keyframes:e}=n,i=Math.abs(parseFloat(e[1])-parseFloat(e[0]))||100,s=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",r=s+i;if(!t[r]){let o=Gs(n,i,Rn);t[r]={ease:o.ease,duration:Ee(o.duration),type:Cn,curve:s}}Object.assign(n,t[r])}function NA(n,t,e,i,s){let{options:r}=n,o=(l,c)=>{let{name:h,type:u,velocity:f,delay:d}=r,g=Qx(l,h,u,f);if(g||((Ve.instantAnimations||!d)&&n.update(Zr(l,r,c)),l[0]=l[l.length-1],fp(r),r.repeat=0),r.finalKeyframe=c,r.keyframes=l,s&&g&&LA(r,s),g&&!n.composition&&Bx(r)){Cc(r,Cn);let{plan:x}=n,m=r.type===Cn?x.waapi??(x.waapi=ry(r,x.base.ease)):ry(r,x.base.ease);if(n.isStopped||t.isStopped)return;if(m)try{return t.pool(n,e.owner.current,m)}catch{}}n.init()},a=i&&(i.KeyframeResolver||ao);if(a){let l=new a(r.keyframes,o,r.name,e,i);n.resolver=l,l.scheduleResolve()}else o(DA(r.keyframes,e))}var jc=(n,t,e,i,s={},r,o,a,l)=>c=>{let h=n||{},u=ny(s,t)||{},f=Array.isArray(i)?i:[null,i],d=IA(h,t,u,f,o),{base:g}=d,x=d.isSkipped?0:-((s.elapsed||0)-Ee(u.delay||s.delay||0));if(g.from!==void 0&&(f[0]=g.from),(d.isSkipped||d.isInstant&&!x)&&!l&&e.get()!==void 0){let S=Zr(f,u);if(S!==void 0){pe.update(()=>{e.set(S),u.onUpdate?.(S),c(),u.onComplete?.()});return}}let m="velocity"in u?u.velocity:e.getVelocity(),p=r?.(t,e,a),b=h.animation||(h.animation=new so(g.driver)),v=b.options;g.autoplay===!1&&(v.autoplay=!1),v.startTime??(v.startTime=g.startTime);let y=l||g.isSync?void 0:o,P={...g,element:y,ease:p?g.ease:PA(d),keyframes:f,times:u.times,delay:x,velocity:m,motionValue:e},{type:T}=P,w=p&&(T==="spring"||T===Rn)&&!m&&(h.springs||(h.springs={})),R=b.add(P,e,d,c);return R.composition=p,NA(R,b,e,y,w),n||b.start(),R};var UA=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function FA(n){let t=UA.exec(n);if(!t)return[,];let[,e,i,s]=t;return[`--${e??i}`,s]}function dp(n,t,e=1){let[i,s]=FA(n);if(!i)return;let r=window.getComputedStyle(t).getPropertyValue(i);if(r){let o=r.trim();return fa(o)?parseFloat(o):o}return Jr(s)?dp(s,t,e+1):s}var Qc=new Set(["width","height","top","left","right","bottom",..._n]);var Kn=n=>!!(n&&n.getVelocity);var oy={test:n=>n==="auto",parse:n=>n};var ay=n=>t=>t.test(n);var OA=[bc,Et,rs,Wn,F0,U0,oy],pp=n=>OA.find(ay(n));function ly(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||da(n):!0}var BA=new Set(["auto","none","0"]);function cy(n,t,e){let i=0,s;for(;i<n.length&&!s;){let r=n[i];typeof r=="string"&&!BA.has(r)&&Md(r)&&(s=n[i]),i++}if(s&&e)for(let r of t)n[r]!==s&&(n[r]=Xc(e,s))}var th=class extends ao{constructor(t,e,i,s,r){super(t,e,i,s,r,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:t,element:e,motionValue:i}=this,s=t[0]??i?.get();if(!e?.current||s===void 0)return!1;for(let r=0;r<t.length;r++)if(Mc(r?t[r]:s))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:t,element:e,name:i}=this;if(!e?.current)return;super.readKeyframes();for(let h=0;h<t.length;h++){let u=t[h];if(typeof u=="string"&&(u=u.trim(),Jr(u))){let f=dp(u,e.current);f!==void 0&&(t[h]=f),h===t.length-1&&(this.finalKeyframe=u)}}if(this.resolveNoneKeyframes(),!Qc.has(i)||t.length!==2)return;let[s,r]=t;if(typeof s=="number"&&typeof r=="number")return;let o=pp(s),a=pp(r),l=Mc(s),c=Mc(r);if(l!==c&&Yc[i]){this.needsMeasurement=!0;return}if(o!==a)if($d(o)&&$d(a))for(let h=0;h<t.length;h++){let u=t[h];typeof u=="string"&&(t[h]=parseFloat(u))}else Yc[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:t,name:e}=this,i=[];for(let s=0;s<t.length;s++)(t[s]===null||ly(t[s]))&&i.push(s);i.length&&cy(t,i,e)}measure(){let{element:t,name:e}=this;return Yc[e](window.getComputedStyle(t.current),()=>t.measureViewportBox())}measureInitialState(){let{element:t,unresolvedKeyframes:e,name:i}=this;if(!t?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),e[0]=this.measuredOrigin;let s=e[e.length-1];s!==void 0&&this.motionValue?.jump(s,!1)}measureEndState(){let{element:t,unresolvedKeyframes:e}=this;if(!t?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=e.length-1,s=e[i];e[i]=this.measure(),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.resolveNoneKeyframes()}};function mp(n,t){let e=n[n.length-1];for(let i=1;i<=t;i++){let s=Os(0,t,i);n.push(qn(e,1,s))}}var gp=[];function xp(n){eh(n),gp.unshift(n)}function eh(n){Ii(gp,n)}function yp(n){return gp.find(t=>t.test(n))}function nh(n,t,e={},i,s){Qs();let r=[],{velocity:o,path:a}=e,l=s||{},c=e.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(t={...t},a.animateValues(n,t,e,0,r));let h=!1,u=i?.current instanceof HTMLElement;if(u)for(let d in t)h||(h=je.has(d));for(let d in t){if(d==="transition"||d==="transitionEnd")continue;let g=t[d];if(g===void 0)continue;let x=n(d),m=x.get();if(m!==void 0&&!x.isAnimating()&&!Array.isArray(g)&&g===m&&!o){pe.update(()=>x.set(g));continue}x.run(jc(l,d,x,g,c&&Qc.has(d)?{type:!1}:e,Wx,i,h)),x.animation&&r.push(x.animation),u&&!(je.has(d)||cs.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&Nd(i.current,x)}s||l.animation?.start();let{transitionEnd:f}=t;if(f){let d=()=>pe.update(()=>{for(let g in f)n(g).set(f[g])});r.length?Promise.all(r).then(d):d()}return r}function hy(n,t,e,i,s){return nh(r=>{let o=n.getValue(r);if(!o){let a=t[r],l=zA(a)??n.readValue(r,a);o=n.getValue(r,l)}return o},t,e,i,s)}var _p=(n,t,e,i,s,r)=>hy(n.node(t),e,i,s,r);function zA(n){let t=Array.isArray(n)?n[0]:void 0;return t===null?void 0:t}var uo=new WeakMap;function ih(n){return Fs(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function Da(n){return Fs(n)&&"ownerSVGElement"in n}var Qe={};function vp(n){return Qe.current?.add(n),n}var La=n=>Qe.current?Qe.current.bind(n):n;function Na(n,t,e){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=t?t.current:Qe.current?.root||document,s=e?.[n]??i.querySelectorAll(n);return s?Array.from(s):[]}return Array.from(n).filter(i=>i!=null)}var uy=()=>({min:0,max:0}),fy=()=>({x:uy(),y:uy()});var VA={},dy=new Map;function kA(n){let t=dy.get(n);if(!t){let e={nodes:[],flush:()=>{let{nodes:i}=e;e.nodes=[];for(let s=0;s<i.length;s++)i[s].flush();e.nodes.length&&n(e.flush)}};dy.set(n,t=e)}return t}var sh=class{constructor(t=pe.render,e){this.step=t,this.isSync=e,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=kA(t)}set(t,e,i){this.unbind(t);let{latestValues:s,isSync:r,onChange:o}=this,a={render:i,value:e,onChange:void 0};if(this.bindings[t]=a,e){this.values.set(t,e);let l=e.get();l!==void 0&&(s[t]=l,i&&!this.isSilent&&this.schedule(i)),e.addChangeSubscriber(a.onChange=c=>{r&&ke.isProcessing?i?.(c):(s[t]=c,o?.call(this,t),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[t]===a&&(this.unbind(t),this.values.delete(t))}}unbind(t){let e=this.bindings[t];if(!e)return;let{render:i}=e;if(this.stop(e),i)if(i.shared)this.schedule(i);else{let{pending:s}=this;for(let r=0;r<this.numPending;r++)s[r]===i&&(s[r]=s[--this.numPending])}this.bindings[t]=void 0}stop({value:t,onChange:e,stop:i}){e&&t.removeChangeSubscriber(e),i?.()}bindValue(t,e){this.bind?this.bind(this.current,this,t,e):this.set(t,e)}addValue(t,e){if(e===this.values.get(t))return;if(this.current)return this.bindValue(t,e);this.unbind(t),this.values.set(t,e);let i=e.get();i!==void 0&&(this.latestValues[t]=i)}removeValue(t){this.unbind(t),this.values.delete(t),delete this.latestValues[t]}getValue(t,e){let i=this.values.get(t);return!i&&e!==void 0&&(i=Zn(e??this.getDefaultValue?.(t),{owner:this}),this.addValue(t,i)),i}readValue(t,e){return this.latestValues[t]??(this.current&&this.read?.(this.current,t,e))}queue(t){let{pending:e,numPending:i}=this;for(let s=0;s<i;s++)if(e[s]===t)return;e[this.numPending++]=t}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:t}=this;t.nodes.length||this.step(t.flush,!1,!0),t.nodes.push(this)}schedule(t){this.requestFlush(),this.queue(t)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:t,numPending:e}=this;this.numPending=0;for(let i=0;i<e;i++)t[i]()}queueAll(t){let{bindings:e,latestValues:i}=this;for(let s in e){let r=e[s]?.render;r&&i[s]!==void 0&&(!t||t(s))&&this.queue(r)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return fy()}getProps(){return VA}};function fo(n,{step:t,sync:e,nodes:i,...s}={}){let r=new WeakMap,o=c=>{let h=i?.get(c);return h?.bind===n?h:r.get(c)},a=c=>{let h=o(c);return h||(h=new sh(t,e),h.current=c,h.bind=n,h.read=s.read,(i&&!i.has(c)?i:r).set(c,h)),h};return Object.assign((c,h)=>{let u=a(c),f=[];for(let d in h)f.push(n(c,u,d,h[d]));return()=>{for(let d of f)d()}},s,{get:(c,h)=>o(c)?.getValue(h),flush:c=>o(c)?.flush(),state:o,node:a})}var oh=(n,t,e)=>{let i=n.shared||(n.shared={});return i[t]||(i[t]=Object.assign(e(),{shared:!0}))},HA=/^(c[xy]|r[xy]?)$/,rh=(n,t)=>ls(n.latestValues[t],oi[t]||(HA.test(t)?Et:void 0)),GA={},WA=(n,t,e)=>{let i=oh(t,"transform",()=>{let o=[],a=f=>t.values?.get(f)?.isAnimating(),l=t.scheduleRender?void 0:o,{style:c}=n,h=n.ownerSVGElement!==void 0&&n.tagName!=="svg",u=()=>{no.get(n)?.check();let{latestValues:f}=t;if(f.transform)return;let{transformTemplate:d}=t.getProps(),g=Kc(f,d?{}:GA,d,l),x=g==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=x?"translateX(0px)":g,x&&t.schedule?.(u),h&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=f.transformBox||t.getProps().style?.transformBox||"fill-box"))};return Object.assign(u,{keys:o})}),{keys:s}=i,r=e?_n.indexOf(e):-1;if(r>=0&&!s.includes(e)){let o=s.length;for(;o&&_n.indexOf(s[o-1])>r;)o--;s.splice(o,0,e)}return i},Mp=(n,t,e)=>je.has(e)?WA(n,t,e):e.startsWith("origin")?oh(t,"origin",()=>()=>{n.style.transformOrigin=`${rh(t,"originX")??"50%"} ${rh(t,"originY")??"50%"} ${rh(t,"originZ")??0}`}):XA(n,t,e),XA=(n,t,e)=>{let i=cs.has(e);return()=>{if(!i){let s=t.values?.get(e);s?.isAnimating()&&Ic.mark?.(n,s)}ks(n,e,rh(t,e))}},qA=(n,t,e,i)=>t.set(e,i,Mp(n,t,e)),py=n=>ih(n)||Da(n),ah=(n,t)=>{if(je.has(t))return Sx(n,t);let e=getComputedStyle(n),i=Vs(t)?e.getPropertyValue(t):e[t];return typeof i=="string"&&i.trim()||0},bp=fo(qA,{nodes:uo});function Ua(n){return n.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}var my=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function YA(n,t){if(!(t in n))return!1;let e=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),t)||Object.getOwnPropertyDescriptor(n,t);return e&&typeof e.set=="function"}var Sp=(n,{latestValues:t},e,i=e)=>{let s=YA(n,i);!s&&(i.startsWith("data")||i.startsWith("aria"))&&(i=Ua(i));let r=oi[e]||oi[i];return s?()=>{n[i]=ls(t[e],oi[e])}:()=>{let o=ls(t[e],r);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var $A=n=>je.has(n)||n.startsWith("origin")||Vs(n),ZA=(n,t,e)=>{let{latestValues:i}=t;return e.startsWith("path")&&!je.has(e)?e==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:oh(t,"dash",()=>()=>{let{pathLength:s=1,pathSpacing:r}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${s} ${r??1-Number(s)}`)}):e.startsWith("attr")?Sp(n,t,e,xy(e)):e==="d"?()=>{let s=i.d?.replace(/path\(|["')]/g,"");s===void 0?n.removeAttribute(e):n.setAttribute(e,s)}:($A(e)||e in n.style&&!(e==="offset"&&n.tagName==="stop")?Mp:Sp)(n,t,e)},KA=(n,t,e,i)=>t.set(e,i,ZA(n,t,e)),gy=(n,t)=>je.has(t)?oi[t]?.default||0:Vs(t)||my.includes(t)?ah(n,t)||n.getAttribute(Ua(t))||0:(t=xy(t),n.getAttribute(Ua(t))??n.getAttribute(t)??void 0),Ep=fo(KA,{nodes:uo});function xy(n){return n.replace(/^attr([A-Z])/,(t,e)=>e.toLowerCase())}function yy({top:n,left:t,right:e,bottom:i}){return{x:{min:t,max:e},y:{min:n,max:i}}}function _y(n,t){if(!t)return n;let e=t({x:n.left,y:n.top}),i=t({x:n.right,y:n.bottom});return{top:e.y,left:e.x,bottom:i.y,right:i.x}}function vy(n,t){return yy(_y(n.getBoundingClientRect(),t))}var JA=()=>(Object.assign(bp,{test:py,read:ah}),Object.assign(Ep,{test:Da,read:gy}),[bp,Ep]),jA=JA();function QA(){return vy(this.current)}function My(n){let t=jA[Da(n)?1:0],e=uo.get(n)||t.node(n);return e.KeyframeResolver||(e.KeyframeResolver=th,e.measureViewportBox=QA,e.read||(e.read=t.read)),e}function wp(n,t,e,i=My(n),s){return Qe.current?.track(n),nh(r=>i.getValue(r,null),t,e,i,s)}var Tp=fo((n,t,e,i)=>t.set(e,i,(s=i.get())=>{n[e]=s}),{test:n=>Fs(n),read:(n,t)=>{let e=n[t];return typeof e=="string"||typeof e=="number"?e:void 0},sync:!0});var Fa=n=>typeof n=="number"?n:parseFloat(n);var Oa=new Set,by=({timestamp:n})=>{Oa.forEach(t=>t.tick(n))},lh=class extends Ys{constructor(t){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.factory=t.type,this.generator=this.factory(t);let{driver:e}=t;e&&(this.driver=e(i=>this.tick(i))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(Oa.size||pe.update(by,!0),Oa.add(this))}setTarget(t,e){this.nextTarget=t,this.nextVelocity=e,this.hasNextTarget=!0}retarget(t,e){let{options:i,generator:s}=this;i.keyframes=t,i.velocity=e,this.startTime=this.now(),this.currentTime=0,s.retarget?s.retarget(t,e):this.generator=this.factory(i)}tick(t){let{options:e,hasNextTarget:i}=this,{delay:s=0,onUpdate:r,onPlay:o}=e;this.started||(this.startTime=Pc(this.startTime,t));let a=Math.round(t-this.startTime)-s,l=this.currentTime=Math.max(0,a),c=this.generator.next(l),h=a<0?e.keyframes[0]:c.value;if(i){this.hasNextTarget=!1;let{keyframes:u}=e;u[0]=h,u[1]=this.nextTarget,this.retarget(u,this.nextVelocity??this.getGeneratorVelocity())}(i||!this.started)&&(this.started=!0,o?.()),this.state==="running"&&(r?.(h),c.done&&a>=0&&!i&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",e.onComplete?.()))}getGeneratorVelocity(){return y0(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():jt.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(Oa.delete(this),Oa.size||ii(by))}};var ch=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;var Sy={x:!1,y:!1};function po(){return Sy.x||Sy.y}function hh(n,t){let e=Na(n),i=new AbortController,s={passive:!0,...t,signal:i.signal},r=vp(()=>i.abort());return[e,s,r]}function tR(n){return!(n.pointerType==="touch"||po())}function Ba(n,t,e={}){t=La(t);let[i,s,r]=hh(n,e);return i.forEach(o=>{let a=!1,l=!1,c,h=()=>{o.removeEventListener("pointerleave",g)},u=m=>{c&&(c(m),c=void 0),h()},f=m=>{a=!1,window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f),l&&(l=!1,u(m))},d=()=>{a=!0,window.addEventListener("pointerup",f,s),window.addEventListener("pointercancel",f,s)},g=m=>{if(m.pointerType!=="touch"){if(a){l=!0;return}u(m)}},x=m=>{if(!tR(m))return;l=!1;let p=t(o,m);typeof p=="function"&&(c=p,o.addEventListener("pointerleave",g,s))};o.addEventListener("pointerenter",x,s),o.addEventListener("pointerdown",d,s)}),r}var Ap=(n,t)=>t?n===t?!0:Ap(n,t.parentElement):!1;var eR=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Ey(n){return eR.has(n.tagName)||n.isContentEditable===!0}var za=new WeakSet;function wy(n){return t=>{t.key==="Enter"&&n(t)}}function Rp(n,t){n.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}var Ty=(n,t)=>{let e=!1,i=wy(()=>{e||za.has(n)||(e=!0,Rp(n,"down"))}),s=wy(()=>{e&&(e=!1,Rp(n,"up"))});n.addEventListener("keydown",i,t),n.addEventListener("keyup",s,t),n.addEventListener("blur",()=>{n.removeEventListener("keydown",i),n.removeEventListener("keyup",s),e&&Rp(n,"cancel")},{...t,once:!0})};function nR(n){return ch(n)&&!po()}var Ay=new WeakSet,iR=100,sR=8,Ry=(n,t,e)=>Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY)>e,Cy=n=>n.preventDefault();function Cp(n,t,e={}){t=La(t);let[i,s,r]=hh(n,e),o=new WeakMap,a=l=>{let c=l.currentTarget;if(!nR(l)||Ay.has(l))return;e.stopPropagation&&Ay.add(l);let{count:h=1,countTimeout:u=.3,hold:f=0,repeat:d}=e,g=jt.now(),x=Ee(f),m=Ee(u),p=o.get(c);p?.expire(Ry(p.event,l,iR))?p=void 0:p&&(ii(p.expire),o.delete(c));let b=p?p.count+1:1,v=b>=h,y=v&&(f||d),P=!f,T=0,w;if(za.add(c),p)w=p.handlers;else{let U=t(c,l);w=typeof U=="function"?{onComplete:U}:U||{}}v&&P&&w.onActive?.();let R=Ee(d),S=x||R,_=g+S,C=!0,F=()=>{if(s.signal.aborted)return ii(F);let U=Math.min(1-(_-jt.now())/S,1);C&&U<1&&(U=0),C=!1,w.onHold?.(U),!(U<1)&&(P?w.onRepeat?.(++T):(P=!0,w.onActive?.()),d?(C=!0,_+=S=R):ii(F))},N={...s,capture:!0},k=(U,G)=>{if(ch(U))if(window.removeEventListener("pointerup",j,N),window.removeEventListener("pointercancel",O,N),window.removeEventListener("pointermove",Y,N),c.removeEventListener("contextmenu",Cy),ii(F),za.delete(c),po()&&(G=!1),G&&!v){let ot=jt.now(),at=Rt=>{let Ut=s.signal.aborted;if(Ut||Rt===!0||jt.now()-ot>m)return ii(at),o.delete(c),Ut||w.onComplete?.(U,{success:!1}),!0};o.set(c,{count:b,event:l,handlers:w,expire:at}),pe.update(at,!0)}else w.onComplete?.(U,{success:G&&P})},j=U=>{k(U,c===window||c===document||e.useGlobalTarget||Ap(c,U.target))},O=U=>{k(U,!1)},Y=U=>{ch(U)&&((d||!P)&&Ry(l,U,sR)||h>1&&po())&&O(U)};window.addEventListener("pointerup",j,N),window.addEventListener("pointercancel",O,N),(y||h>1)&&window.addEventListener("pointermove",Y,N),y&&(pe.update(F,!0),c.addEventListener("contextmenu",Cy,{...s,passive:!1}))};return i.forEach(l=>{(e.useGlobalTarget?window:l).addEventListener("pointerdown",a,s),ih(l)&&(l.addEventListener("focus",()=>Ty(l,s),s),!Ey(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),r}function Pp(n=.1,{startDelay:t=0,from:e=0,ease:i,grid:s}={}){let r={};return(o,a)=>{let l=r[a];if(!l){let[u,f]=s||[1/0,1],d=Math.min(u,a)-1,g=Math.max(f,Math.ceil(a/u))-1,x=typeof e=="number",m=e==="first"?0:e==="last"?1:.5,p=x?e%u:d*m,b=x?Math.floor(e/u):g*m;l=r[a]=[];for(let v=0;v<a;v++){let y=v%u,P=Math.floor(v/u),T=Math.min(y,d-y),w=Math.min(P,g-P);if(e==="random"){let R=Math.random()*(v+1)|0;l[v]=l[R],l[R]=v}else l[v]=e==="edges"?Math.min(d?T:w,g?w:T):Math.hypot(y-p,P-b)}l.push(s?Math.max(...l):a)}let c=n*l[o],h=n*l[a];return i&&h&&(c=Gn(i)(c/h)*h),t+c}}function Iy(n,t,e){let i=n.get(),s=null,r,o=typeof i=="string"?i.replace(/[\d.-]+(?:e[-+]?\d+)?/gi,""):void 0,a=h=>r(o?h+o:h),l=()=>n.events?.animationStart?.notify(),c=()=>{s&&(s.stop(),s=null),n.animation=void 0};if(n.attach((h,u)=>{r=u;let f=Fa(h);if(s?.state==="running"){s.setTarget(f,e.velocity);return}let d=Fa(n.get()),g=s?s.getGeneratorVelocity():n.getVelocity();if(c(),d===f)return;let x={keyframes:[d,f],velocity:g,restDelta:.001,restSpeed:.01,...e,onUpdate:a},m=s=new lh({...x,onPlay:l});n.animation=m,m.then(()=>{s===m&&(s=null,n.animation=void 0,n.events?.animationComplete?.notify())})},c),Kn(t)){let h=e.skipInitialAnimation===!0,u=x=>{h?(h=!1,n.jump(Py(x,o),!1)):n.set(Py(x,o))},f=t.on("change",u),d=t.get();Fa(d)-Fa(n.get())&&u(d);let g=n.on("destroy",f);return()=>{f(),g(),c()}}return c}function Py(n,t){return t?n+t:n}function Ip(n,t){let e=Zn(Kn(n)?n.get():n);return Dy(e,n,t),e}function Dy(n,t,e){return Iy(n,t,{...e,type:Rn})}function Va(n,t,e){Qs();let i=Kn(n)?n:Zn(n);return i.run(jc(void 0,"",i,t,e)),i.animation}function ka(n){return typeof n=="object"&&!Array.isArray(n)}function uh(n,t,e,i){return n==null?[]:typeof n=="string"&&ka(t)?Na(n,e,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(s=>s!=null):[n]}function Ly(n,t,e){return n*(t+1)+e*t}function Dp(n,t){if(t.has(n))return t.get(n);let[,e,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return t.has(e)?Math.max(0,t.get(e)+parseFloat(i)):void 0}function Ny(n,t,e,i){return typeof t=="number"?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,n+parseFloat(t)):t==="<"?e:t.startsWith("<")?Math.max(0,e+parseFloat(t.slice(1))):Dp(t,i)??n}function rR(n,t,e){for(let i=0;i<n.length;i++){let s=n[i];s.at>t&&s.at<e&&(Ii(n,s),i--)}}function Fy(n,t,e,i,s,r){let o=Uy.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>s&&rR(n,s,r);for(let a=0;a<t.length;a++){let l=qn(s,r,i[a]);l>o&&(o=l),n.push({value:t[a],at:l,easing:xa(e,a)})}Uy.set(n,o)}var Uy=new WeakMap;function Oy(n,t,e=0){let i=t+1+t*e;for(let s=0;s<n.length;s++)n[s]=n[s]/i}function By(n,t){return n.at===t.at?n.value===null?1:t.value===null?-1:0:n.at-t.at}var oR="easeInOut",aR=20;function ky(n,{defaultTransition:t={},...e}={},i,s,r){let o=t.duration||.3,a=new Map,l=new Map,c={},h=new Map,u=0,f=0,d=0,g=(p,b)=>{let v=b,y=P=>typeof P=="number"?b+P:Ny(f,P,u,h);for(let P=0;P<p.length;P++){let T=p[P];if(typeof T=="string"){h.set(T,f);continue}else if(!Array.isArray(T)){let F=T.at===void 0?f:y(T.at);"sequence"in T?(u=f=F,f=g(T.sequence,F),u=F,v=Math.max(v,f)):h.set(T.name,F);continue}let[w,R,S={}]=T;S.at!==void 0&&(f=y(S.at));let _=0,C=(F,N,k,j=0,O=0)=>{let Y=lR(F),{delay:U=0,times:G=Xs(Y),type:ot=t.type||"keyframes",repeat:at,repeatType:Rt,repeatDelay:Ut=0,...Z}=N,{ease:Q=t.ease||"easeOut",duration:W}=N;k.mixer||(k.mixer=N.mixer);let H=typeof U=="function"?U(j,O):U,tt=Y.length,st=tr(ot)?ot:s?.[ot||"keyframes"];if(tt<=2&&st){let Ht=100;if(tt===2&&uR(Y)){let Tt=Y[1]-Y[0];Ht=Math.abs(Tt)}let I={...t,...Z};W!==void 0&&(I.duration=Ee(W));let Bt=Gs(I,Ht,st);Q=Bt.ease,W=Bt.duration}W??(W=o);let Mt=f+H;G.length===1&&G[0]===0&&(G[1]=1);let mt=G.length-Y.length;if(mt>0&&mp(G,mt),Y.length===1&&Y.unshift(null),at&&typeof process<"u",at&&at<aR){let Ht=W>0?Ut/W:0;W=Ly(W,at,Ut);let I=[...Y],Bt=[...G];Q=Array.isArray(Q)?[...Q]:[Q];let Tt=[...Q],Lt=Rt==="reverse"||Rt==="mirror",yt=I,Yt=Tt;Lt&&(yt=[...I].reverse(),Rt==="reverse"&&(Yt=[...Tt].reverse().map(wt=>typeof wt=="function"?Bs(wt):wt)));for(let wt=0;wt<at;wt++){let A=Lt&&wt%2===0,M=A?yt:I,V=A?Yt:Tt,J=(wt+1)*(1+Ht);Ht>0&&(Y.push(Y[Y.length-1]),G.push(J),Q.push("linear")),Y.push(...M);for(let nt=0;nt<M.length;nt++)G.push(Bt[nt]+J),Q.push(nt===0?"linear":xa(V,nt-1))}Oy(G,at,Ht)}let Dt=Mt+W;Fy(k,Y,Q,G,Mt,Dt),_=Math.max(H+W,_),d=Math.max(Dt,d)};if(Kn(w)){let F=zy(w,l);C(R,S,Vy("default",F))}else{let F=uh(w,R,i,c),N=F.length;for(let k=0;k<N;k++){R=R,S=S;let j=F[k],O=zy(j,l);for(let Y in R)C(R[Y],cR(S,Y),Vy(Y,O),k,N)}}u=f,f+=_,v=Math.max(v,f)}return v};g(n,0),r&&(r.duration=d,r.labels=h);let{type:x,...m}=t;return l.forEach((p,b)=>{for(let v in p){let y=p[v];y.sort(By);let P=[],T=[],w=[];for(let S=0;S<y.length;S++){let{at:_,value:C,easing:F}=y[S];P.push(C),T.push(Os(0,d,_)),w.push(F||"easeOut")}T[0]!==0&&(T.unshift(0),P.unshift(P[0]),w.unshift(oR)),T[T.length-1]!==1&&(T.push(1),P.push(null)),a.has(b)||a.set(b,{keyframes:{},transition:{}});let R=a.get(b);R.keyframes[v]=P,R.transition[v]={...m,duration:d,ease:w,times:T,mixer:y.mixer||t.mixer,...e}}}),a}function zy(n,t){return!t.has(n)&&t.set(n,{}),t.get(n)}function Vy(n,t){return t[n]||(t[n]=[]),t[n]}function lR(n){return Array.isArray(n)?n:[n]}function cR(n,t){return n&&n[t]?{...n,...n[t]}:{...n}}var hR=n=>typeof n=="number",uR=n=>n.every(hR);function fR(n,t){return Kn(n)||typeof n=="number"||typeof n=="string"&&!ka(t)}function fh(n,t,e,i,s){let r=[];if(fR(n,t))r.push(Va(n,ka(t)&&t.default||t,e&&(e.default||e)));else{if(n==null)return r;let o=uh(n,t,i),a=o.length,l=s||{};for(let c=0;c<a;c++){let h=o[c],u=typeof e?.delay=="function"?{...e,delay:e.delay(c,a)}:e;h instanceof Element?r.push(...wp(h,t,u,void 0,l)):r.push(..._p(yp(h)??Tp,h,t,u,void 0,l))}s||l.animation?.start()}return r}function Hy(n,t,e,i){let s=[],r=n.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let h=c[0],u=Zn(0);return u.on("change",h),c.length===1?[u,[0,1]]:c.length===2?[u,[0,1],c[1]]:[u,c[1],c[2]]}return c}),o=ky(r,t,e,{spring:Rn},i),a=t?.reduceMotion??t?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:h},u)=>{s.push(...fh(u,c,{...h,reduceMotion:a},void 0,l))}),l.animation?.start(),s}var Gy=0;function mo({repeat:n=0,repeatDelay:t=0,repeatType:e="loop",delay:i=0},s,r,o){let a=s+t,l=o===void 0;if(l){let c=Math.max(0,r-i);o=a&&c>0?Math.min(n,Math.ceil(c/a-1e-9)-1):0,r=Math.min(c-o*a,s)}return e!=="loop"&&o%2&&(r=s-r),[o,l?r:i+o*a+r]}function dR(n,t){let e=[...n],i=typeof e[0]=="function"?Math.max(1,e.length-1):2;return e[i]={...e[i],at:t},e}var Wy=(n,t)=>t===void 0?n:{name:n,at:t};function Xy(n){n.pause(),n.time=0,n.stop()}var Ha=class n{constructor(t=[],e={},i){this.options=e,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Qe.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},Qs(),this.isPaused=e.autoplay===!1,this.newFinished(),t.forEach(s=>this.add(s)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new qr(i),this.watch()):(this.invalidate(),this.flush())}add(t,e){return t instanceof n&&t.adopt(this),this.push({item:t,at:e})}call(t,e){return this.push({item:t,at:e,marker:{name:"_m"+Gy++,time:0,callback:t}})}addPause(t,e){return this.push({item:e||{},at:t,marker:{name:"_m"+Gy++,time:0,callback:e,pause:!0}})}move(t,e){return this.entries.forEach(i=>{i.item===t&&(i.at=e)}),this.invalidate()}remove(t){return t instanceof n&&(t.parent=void 0),this.entries=this.entries.filter(e=>e.item!==t),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(t){return this.flush(),this.labels.get(t)}seek(t){return this.time=this.resolve(t),this}playTo(t){let e=this.resolve(t),i=this.iterationDuration,s=this.time,[r]=mo(this.options,i,s),o=mo(this.options,i,e,r)[1],a=Math.abs(this.speed);return this.speed=o<s?-a:a,this.stopAt=e,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(t){this.time=t*this.duration}get time(){return this.active()?.time??0}set time(t){this.flush(),this.prevTime=t,this.group&&(this.group.time=t),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(t){this.playbackSpeed=t,this.group&&(this.group.speed=t)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(t){return jd(),this.flush(),this.scrollTimeline=t,this.detachScroll=this.group?.attachTimeline(t),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(t,e){return this.finished.then(t,e)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(t){return this.entries.push(t),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(t){this.group&&(Xy(this.group),this.group=void 0),this.isDirty=!1,this.parent=t}build(){let t=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let e=this.group,i=0;e&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),e.cancel()):(i=e.animations.length?e.time:0,Xy(e)),this.isRebuilding=!1);let{defaultTransition:s,onComplete:r,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:h,...u}=this.options,f={};h?.reduceMotion!==void 0&&(f.reduceMotion=h.reduceMotion),h?.skipAnimations!==void 0&&(f.skipAnimations=h.skipAnimations),Object.assign(f,u);let d=new Map,g={},x=Qe.current;Qe.current=this.motionScope;let m;try{m=Hy(this.toSequence(d),{defaultTransition:s,...f},h,g)}finally{Qe.current=x}let p=g.labels,b=f.duration??g.duration,v=g.duration?b/g.duration:1;if(p.forEach((_,C)=>p.set(C,_*v)),this.markers=[],d.forEach((_,C)=>{_.time=p.get(C),p.delete(C),b=Math.max(b,_.time),this.markers.push(_)}),this.markers.sort((_,C)=>_.time-C.time),this.labels=p,this.totalDuration=b,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let _=this.clock=Zn(0);_.on("change",C=>_===this.clock&&this.onClock(C)),m.unshift(this.clockAnimation=Va(_,[0,b],{...f,duration:b,ease:"linear"}))}let y=this.group=new qr(m),{delay:P=0,repeat:T=0,repeatDelay:w=0}=this.options,[R,S]=mo(this.options,t,i);i>P&&(i=mo(this.options,b,Math.min(S,b),R)[1]),this.isDone&&i<P+(T+1)*(b+w)-w&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),i&&(y.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(t){return this.entries.map(({item:e,at:i,marker:s})=>s?(t.set(s.name,s),Wy(s.name,i)):e instanceof n?{sequence:e.toSequence(t),at:i}:typeof e=="string"?Wy(e,i):i===void 0?e:Array.isArray(e)?dR(e,i):{...e,at:i})}resolve(t){return this.flush(),typeof t=="number"?t:Dp(t,this.labels)??this.time}currentRepeat(){return mo(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(t){let e=this.prevTime;if(this.prevTime=t,this.isRebuilding)return;let{onUpdate:i,onRepeat:s,repeatType:r="loop"}=this.options;i?.(t);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(r==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(e,c))return;this.repeatIndex+=a,s?.(),e=r==="loop"?l?-1:1/0:c}this.cross(e,t)}cross(t,e){if(t===e)return;let i=e>t,s=o=>i?o>t&&o<=e:o<t&&o>=e;this.stopAt!==void 0&&s(this.stopAt)&&(e=this.stopAt);let r=i?this.markers:[...this.markers].reverse();for(let o of r)if(s(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&s(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(t){return this.pause(),this.time=mo(this.options,this.totalDuration,t,this.repeatIndex)[1],!0}watch(){let t=this.group;t.finished.then(()=>{if(t!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:e,onReverseComplete:i}=this.options,s=this.speed<0&&i||e,r=this.resolveFinished;s?.(),r()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:t}=this.options,e=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});t?.animations.push(this),this.finished.then(()=>{e?.(),t&&Ii(t.animations,this)})}};function pR(n){return Array.isArray(n)&&n.some(t=>Array.isArray(t)||t?.sequence)}function qy(n={}){let{scope:t,reduceMotion:e,skipAnimations:i}=n;function s(r,o,a){let l=Qe.current?.transition,c={};e!==void 0&&(c.reduceMotion=e),i!==void 0&&(c.skipAnimations=i);let h;if(pR(r)){let u={...c,...o,scope:t};l&&(u.defaultTransition={...l,...u.defaultTransition}),u.reduceMotion=o?.reduceMotion??u.defaultTransition?.reduceMotion??e,h=new Ha(r,u)}else{let{onComplete:u,...f}=a||{},d={...c,...l,...f},{onUpdate:g}=f,x=typeof r=="number"||typeof r=="string"&&(typeof o=="string"||Array.isArray(o))?[g||(()=>{}),Array.isArray(o)?o:[r,o],{...d,onUpdate:void 0}]:[r,o,d];h=new Ha([x],{...c,onComplete:u,scope:t},fh(r,o,d,t))}return h}return s}var we=Object.assign(qy(),{addEffect:xp,removeEffect:eh});var $y=n=>.687*n,Yy=(n,t)=>.417*Math.pow(Math.max(0,n-$y(t)),1.5);function Zy({h:n,V:t,R:e,n:i,S:s,dMm:r,bring:o}){let a=9810*e*s,l=a*Math.pow(Math.pow(r/1e3,1/6)/24/i,1.5),c=Yy(l,r),h=1/(9.81*2650*(1-.4)),u=c*o/100,f=x=>h*Yy(l*Math.pow(x/n,-7/3),r),d=$y(r)+Math.pow(u/.417,2/3),g=c>0?Math.max(0,n*(Math.pow(l/d,3/7)-1)):0;return{h:n,S:s,q:t*n,shear:a,grip:l,full:c,inflow:h*u,at:f,deepest:g,dMm:r}}function Ky(n,t,e=400){let{h:i,S:s,q:r,at:o,inflow:a}=n,l=Math.round(t*12),c=(o(i*.999)-o(i*1.001))/(.002*i),h=Math.max(5e3,1.6*c*t*31557600),u=h/e,f=new Float64Array(e),d=new Float64Array(e).fill(i),g=[],x=()=>g.push({down:Float64Array.from(f),depth:Float64Array.from(d)});if(x(),!(n.deepest>1e-4)){for(let y=0;y<l;y++)x();return{dx:u,length:h,shots:g}}function m(){let y=i;for(let P=e-1;P>=0;P--){let T=P===e-1?0:f[P+1],w=s+(T-f[P])/u,R=_=>(w-s*Math.pow(_/i,-10/3))/(1-r*r/(9.81*_**3)),S=y-u*R(y);y=Math.max(.5*i,y-.5*u*(R(y)+R(Math.max(.5*i,S)))),d[P]=y}}let p=31557600/12,b=Math.max(1,Math.ceil(p*c/(.6*u))),v=p/b;for(let y=0;y<l;y++){for(let P=0;P<b;P++){m();let T=a;for(let w=0;w<e;w++){let R=o(d[w]);f[w]+=v/u*(R-T),T=R}}m(),x()}return{dx:u,length:h,shots:g}}function qe(n,t,e,i="down"){let s=n.shots[Math.min(t,n.shots.length-1)][i],r=Math.max(0,Math.min(s.length-1.001,e/n.dx-.5)),o=Math.floor(r);return s[o]+(s[o+1]-s[o])*(r-o)}var Ft=n=>document.getElementById(n),Lp="canalsmart-live",xo=matchMedia("(prefers-reduced-motion: reduce)").matches,Ga={type:"spring",bounce:.18,visualDuration:.35},mR=80,gR=250;function go(n,t){if(xo)return i=>{n.textContent=t(i)};let e=null;return i=>{if(e){e.set(i);return}e=Ip(i,{bounce:0,visualDuration:.3}),e.on("change",s=>{n.textContent=t(s)}),n.textContent=t(i)}}function Jy({C:n,model:t,goTo:e,dropFloat:i,setCutaway:s,setField:r}){let o=Math.floor(n.D*70),a={silt:n.silt0||0,n:null,q:100,bring:0,months:0};try{let _=JSON.parse(sessionStorage.getItem(Lp));_&&_.q!==void 0&&(a.q=_.q)}catch{}let l=null,c=!0;Ft("silt").max=o;let h=Math.max(150,5*Math.ceil(1.08*h0(t,n)/5));Ft("q").max=h,a.q=Math.min(a.q,h);let u=_=>Ft(_).addEventListener("input",C=>{a[_]=+C.target.value,c=!0});u("silt"),u("q");let f=n.scour?S():null,d=+n.n.toFixed(4);Ft("n-row").hidden=!n.weeds;let g="";n.weeds&&(Ft("n-range").textContent=n.weeds.hint,[Ft("n").min,Ft("n").max]=mc(n.weeds)),Ft("n").addEventListener("change",_=>{let C=_.target.value,F=+C;if(g="",!C||F===d)a.n=null;else if(a0(F,n.weeds))a.n=F;else{let[N,k]=mc(n.weeds).map(j=>j.toFixed(3));g=`n = ${F} is not accepted. Enter a value from ${N} to ${k}. Still using n = ${a.n||d}.`}_.target.value=a.n||d,c=!0});let x={ok:[92,138,58],high:[214,170,40],warn:[184,116,46],bad:[181,56,42]},m=n.D+n.freeboard,p=null,b=x.ok;Ft("bar").lastElementChild.style.left=`${100*n.D/m}%`;function v(_){let C=xo||p===null?1:1-Math.exp(-_*8),F=Math.min(1,(l.wl-(l.scour?l.scour.drop:0))/m),N=x[Ft("status").dataset.level];p=p===null?F:p+(F-p)*C,b=b.map((j,O)=>j+(N[O]-j)*C);let k=Ft("bar").firstElementChild;k.style.transform=`scaleX(${p.toFixed(4)})`,k.style.background=`rgb(${b.map(Math.round).join()})`}let y={cap:go(Ft("r-cap"),_=>`${_.toFixed(2)} cumecs`),cap2:go(Ft("r-cap2"),_=>`${_.toFixed(0)}% of design`),v:go(Ft("r-v"),_=>`${_.toFixed(2)} m/s`),fb:go(Ft("r-fb"),_=>_<0?"None":`${_.toFixed(2)} m`),vol:go(Ft("r-vol"),_=>`${Math.round(_).toLocaleString("en-IN")} m\xB3/km`),cost:go(Ft("r-vol2"),_=>`\u20B9${(_/1e5).toFixed(2)} lakh per km`)};Ft("reset").addEventListener("click",()=>{g="",f?.stop(),Object.assign(a,{silt:0,n:null,q:100,bring:0,months:0}),c=!0}),Ft("float").addEventListener("click",i),Ft("field").addEventListener("change",_=>r(_.target.checked)),Ft("cut").addEventListener("change",_=>s(_.target.checked));for(let _ of document.querySelectorAll("[data-view]"))_.addEventListener("click",()=>{e(_.dataset.view);for(let C of document.querySelectorAll("[data-view]"))C.setAttribute("aria-pressed",C===_);w(_)});let P=Ft("pill"),T=null;function w(_,C=xo){let F={x:_.offsetLeft,y:_.offsetTop,width:_.offsetWidth,height:_.offsetHeight};T?.stop(),T=we(P,F,C?{duration:0}:Ga)}if(new ResizeObserver(()=>w(document.querySelector("[data-view][aria-pressed=true]"),!0)).observe(Ft("views")),!xo){Cp("button",C=>(we(C,{scale:.95},{duration:.08}),()=>we(C,{scale:1},{type:"spring",stiffness:500,damping:18}))),Ba(".row button",C=>(we(C,{y:-1.5},Ga),()=>we(C,{y:0},Ga)));let _=!1;try{_=!!sessionStorage.getItem(Lp)}catch{}_||we("#panel > *",{opacity:[0,1],y:[14,0]},{...Ga,bounce:0,delay:Pp(.045)})}function R(){l={...t.state(a.silt/100,0,n.Q*a.q/100,a.n),share:a.q/100},c=!1,l.scour=f?f.now(l):null;let _=l.scour?l.scour.depth/l.scour.h:1,C=l.V/_;for(let O of["silt","q"])+Ft(O).value!==a[O]&&(Ft(O).value=a[O]);Ft("silt-v").textContent=`${a.silt.toFixed(0)} cm`,Ft("n-v").textContent=`n = ${l.n.toFixed(4)}`,document.activeElement!==Ft("n")&&(Ft("n").value=a.n||d),Ft("n-is").classList.toggle("bad",!!g),Ft("n-is").textContent=g||(a.n?l0(a.n,n.weeds):""),Ft("q-v").textContent=`${l.Q.toFixed(l.Q<10?2:1)} cumecs`;let F=!l.overtopping;y.cap(l.capacity),y.cap2(l.capacityPct),F&&y.v(C),Ft("r-v").hidden=!F,Ft("r-v-none").hidden=F,Ft("r-v2").textContent=l.v0ratio===null||!F?`design ${n.V.toFixed(2)} m/s`:`V/V0 = ${(l.v0ratio/Math.pow(_,1.64)).toFixed(2)}`,y.fb(l.overtopping?-.01:l.freeboardLeft+(l.scour?l.scour.drop:0)),Ft("r-fb2").textContent=`design ${n.freeboard.toFixed(2)} m`;let N=t.siltVolumePerKm(a.silt/100);y.vol(N),y.cost(N*gR);let[k,j]=u0(l,n,mR);l.scour&&100*qe(l.scour.run,l.scour.shot,0)>=1&&k==="ok"&&([k,j]=["warn","The bed is scouring. The water level falls, so outlets get less water, and the banks can lose their footing."]),Ft("status-text").textContent!==j&&(Ft("status-text").textContent=j,xo||we(Ft("status-text"),{opacity:[0,1],y:[8,0]},Ga)),Ft("status").dataset.level=k,Ft("cap-name").textContent=l.scour?"Design capacity":"Capacity";try{sessionStorage.setItem(Lp,JSON.stringify(a))}catch{}}function S(){Ft("scour").hidden=!1,u("bring"),Ft("sc-note").textContent=`Assumed: this flow all the time, loose bed grains of ${n.dmm.toFixed(2)} mm, no clay, no bank slips. Bed load only, by Garg eq 4.51 (p. 134), with a sediment balance. Not checked against a measured canal.`;let _="",C=null,F=null,N=null,k=()=>{N?.stop(),N=null,Ft("sc-play").textContent="Play 5 years"},j=()=>{if(N){k();return}let U=a.months>=60?0:a.months;Ft("sc-play").textContent="Pause",N=we(U,60,{duration:(xo?.1:12)*(60-U)/60,ease:"linear",onUpdate:G=>{Math.round(G)!==a.months&&(a.months=Math.round(G),c=!0)},onComplete:k})};Ft("sc-play").addEventListener("click",j),Ft("months").addEventListener("input",U=>{k(),a.months=+U.target.value,c=!0});let O=(U,G,ot)=>16+62*(G-U)/(G+ot);function Y(U){let ot=H=>4+276*H/5e3,at=C.h,Rt=qe(F,60,0),Ut=Array.from({length:80},(H,tt)=>5e3*tt/79),Z=H=>Ut.map(tt=>`${ot(tt).toFixed(1)},${O(H(tt),at,Rt).toFixed(1)}`).join(" "),Q=Z(H=>-qe(F,U,H)),W=Z(H=>qe(F,U,H,"depth")-qe(F,U,H));Ft("sc-graph").innerHTML=`<polygon points="${W} ${Q.split(" ").reverse().join(" ")}" fill="#177e8f" opacity=".22"/><polyline points="${W}" fill="none" stroke="#177e8f" stroke-width="1.5"/><polygon points="${Q} 280,82 4,82" fill="#b8742e" opacity=".55"/><polyline points="${Q}" fill="none" stroke="#7a4a18" stroke-width="2"/><line x1="4" x2="280" y1="${O(0,at,Rt)}" y2="${O(0,at,Rt)}" stroke="#16323a" stroke-dasharray="4 3"/><text x="4" y="11">Bed along the canal, dashed is the design bed</text><text x="4" y="97">Head</text><text x="142" y="97" text-anchor="middle">2.5 km</text><text x="280" y="97" text-anchor="end">5 km</text>`}return{stop:k,now(U){let G={h:U.wl,V:U.V,R:U.R,n:U.n,S:n.S,dMm:n.dmm,bring:a.bring},ot=!U.overtopping&&Number.isFinite(U.wl);for(let W of["bring","months"])+Ft(W).value!==a[W]&&(Ft(W).value=a[W]);Ft("bring-v").textContent=`${a.bring}%`,Ft("months-v").textContent=a.months<12?`${a.months} months`:`${(a.months/12).toFixed(1)} years`;let at=W=>{Ft("sc-text").textContent=W};if(Ft("sc-graph").style.display=ot?"block":"none",!ot)return at("Water is over the bank, so scour is not worked out."),null;let Rt=JSON.stringify(G);if(Rt!==_&&(C=Zy(G),F=Ky(C,5),_=Rt),Y(a.months),!C.full)return at("This flow cannot move the bed grains, so the bed does not scour."),null;if(!(C.deepest>1e-4))return at("The water brings all the silt it can carry, so the bed does not scour."),null;if(!a.months)return at("The water can pick up silt from the bed. Move the time or press Play."),null;let Ut=qe(F,a.months,0),Z=qe(F,a.months,0,"depth"),Q=Ut-Z+C.h;return at(`At the head the bed is ${(100*Ut).toFixed(0)} cm lower and the water level is ${(100*Q).toFixed(0)} cm lower. At 1 km the bed is ${(100*qe(F,a.months,1e3)).toFixed(0)} cm lower.`),{run:F,shot:a.months,h:C.h,drop:Q,depth:Z}}}}return R(),{current:()=>l,set(_,C){a[_]=C,c=!0},tick(_){return c&&R(),v(_),l},floatReading(_,C,F,N,k){let j=Ft("float-out");if(!F){j.textContent=`${C.toFixed(1)} m in ${_.toFixed(1)} s`;return}let O=(N.to-N.from)/_;j.textContent=`${N.to-N.from} m in ${_.toFixed(1)} s: surface ${O.toFixed(2)} m/s \xD7 ${N.coef} = ${(O*N.coef).toFixed(2)} m/s. Manning gives ${k.toFixed(2)} m/s.`}}}var Pn=9.81,ph=.41,xR=1e-6,yR=2.65,_R=1e3,vR=.073;function jy({model:n,S:t,length:e,cells:i=56,maxDepth:s}){let r=e/i,o=500,a=new Float64Array(i),l=new Float64Array(i),c=new Float64Array(i),h=new Float64Array(i+1),u=new Float64Array(i+1),f=new Float64Array(o+1),d=new Float64Array(o+1),g=new Float64Array(o+1),x=new Float64Array(o+1),m=new Float64Array(o+1),p=0,b=.02,v=0,y=!0;function P(){let O=s/o,Y=2*n.half(p),U=Y/2;m[0]=Y,f[0]=d[0]=g[0]=x[0]=0;for(let G=1;G<=o;G++){let ot=n.half(p+G*O);f[G]=G*O,m[G]=2*ot,d[G]=d[G-1]+(U+ot)*O,Y+=2*Math.hypot(ot-U,O),g[G]=d[G]/Y,x[G]=x[G-1]+.5*(d[G]+d[G-1])*O,U=ot}}let T=O=>ni(O,d,f),w=O=>Math.sqrt(Pn*O/Math.max(.05,ni(O,d,m))),R=O=>O/b*Math.pow(ni(O,d,g),2/3)*Math.sqrt(t);function S(O){let Y=0,U=d[o];for(let G=0;G<50;G++){let ot=(Y+U)/2;R(ot)<O?Y=ot:U=ot}return(Y+U)/2}function _(){a.fill(S(v)),l.fill(v),c.fill(p+T(a[0])),y=!0}function C(O,Y){O===p&&Y===b&&d[o]>0||(p=O,b=Y,P(),_())}function F(O,Y=!1){O===v&&!Y||(v=O,y=!1,Y&&_())}function N(O){for(let G=1;G<i;G++){let ot=a[G-1],at=a[G],Rt=l[G-1],Ut=l[G],Z=Rt/ot,Q=Ut/at,W=w(ot),H=w(at),tt=Math.min(Z-W,Q-H,0),st=Math.max(Z+W,Q+H,0),Mt=Rt*Z+Pn*ni(ot,d,x),mt=Ut*Q+Pn*ni(at,d,x);h[G]=(st*Rt-tt*Ut+tt*st*(at-ot))/(st-tt),u[G]=(st*Mt-tt*mt+tt*st*(Ut-Rt))/(st-tt)}h[0]=v,u[0]=v*v/a[0]+Pn*ni(a[0],d,x);let Y=a[i-1],U=R(Y);h[i]=U,u[i]=U*U/Y+Pn*ni(Y,d,x);for(let G=0;G<i;G++){a[G]=Math.max(.001,a[G]-O/r*(h[G+1]-h[G]));let ot=l[G]-O/r*(u[G+1]-u[G])+O*Pn*a[G]*t,at=Math.max(.001,ni(a[G],d,g));l[G]=ot/(1+O*Pn*b*b*Math.abs(l[G])/(a[G]*Math.pow(at,4/3)))}}function k(O){if(y)return;let Y=O,U=0;for(;Y>1e-9&&U++<200;){let at=.1;for(let Ut=0;Ut<i;Ut++)at=Math.max(at,Math.abs(l[Ut]/a[Ut])+w(a[Ut]));let Rt=Math.min(Y,.8*r/at);N(Rt),Y-=Rt}let G=p+T(S(v)),ot=0;for(let at=0;at<i;at++)c[at]=p+T(a[at]),ot=Math.max(ot,Math.abs(c[at]-G));(!(ot<1e3)||ot<.008)&&_()}let j=(O,Y)=>{let U=Math.max(0,Math.min(i-1.001,Y/r-.5)),G=Math.floor(U),ot=U-G;return O[G]+(O[G+1]-O[G])*ot};return{setBed:C,setGate:F,step:k,isSettled:()=>y,levelAt:O=>j(c,O),velocityAt:O=>j(l,O)/j(a,O),volume:()=>a.reduce((O,Y)=>O+Y*r,0),outflow:()=>R(a[i-1])}}function Qy(n,{wl:t,silt:e,V:i,R:s,S:r}){let o=Math.sqrt(Pn*s*r),a=28,l=[[0,e]];for(let g=0;g<=a;g++){let x=e+(t-e)*g/a;l.push([n.half(x),x])}function c(g,x){let m=Math.abs(g),p=1/0;for(let b=1;b<l.length;b++){let[v,y]=l[b-1],P=l[b][0]-v,T=l[b][1]-y,w=P*P+T*T,R=w>0?Math.max(0,Math.min(1,((m-v)*P+(x-y)*T)/w)):0;p=Math.min(p,Math.hypot(m-v-R*P,x-y-R*T))}return p}let h=0,u=0;for(let g=0;g<24;g++){let x=e+(t-e)*(g+.5)/24,m=n.half(x);for(let p=0;p<24;p++)h+=m*Math.log(Math.max(1e-6,c(m*(p+.5)/24,x))),u+=m}let f=h/u-ph*i/o,d=(g,x)=>Math.max(0,o/ph*(Math.log(Math.max(1e-9,c(g,x)))-f));return{u:d,uStar:o,z0:Math.exp(f),surface:g=>d(g,t),max:d(0,t)}}function t_(n){let t=n/1e3,e=yR-1;return e*Pn*t*t/(18*xR+Math.sqrt(.75*e*Pn*t**3))}var dh=null;function Np(){if(dh!==null){let e=dh;return dh=null,e}let n=Math.sqrt(-2*Math.log(1-Math.random())),t=2*Math.PI*Math.random();return dh=n*Math.sin(t),n*Math.cos(t)}function e_(n,t,e,i,s){let r=.03*t,o=.995*t,a=h=>ph*i*Math.max(0,h*(1-h/t)),l=ph*i*(1-2*n/t),c=n+(l-e)*s+Np()*Math.sqrt(2*s*a(Math.max(r,Math.min(o,n+.5*l*s))));return c<r&&(c=2*r-c),c>o&&(c=2*o-c),Math.max(r,Math.min(o,c))}var MR=(n,t)=>Math.sqrt((Pn*n+vR/_R*n**3)*Math.tanh(n*t));function n_(n,t=.6,e=.0066){let i=Array.from({length:n},(r,o)=>{let a=.1*Math.pow(27.999999999999996,o/(n-1)),l=2*Math.PI/a,c=t+(o*.618034%1-.5)*2.4;return{k:l,kx:l*Math.cos(c),ky:l*Math.sin(c),slope:Math.pow(Math.cos((c-t)/2),2),phase:o*2.399,t:0}}),s=Math.sqrt(e/i.reduce((r,o)=>r+o.slope*o.slope/2,0));for(let r of i)r.slope*=s;return i}function i_(n,t,e,i){for(let s of n)s.phase=(s.phase-t*(MR(s.k,e)+s.kx*i))%(2*Math.PI)}var s_=(n,t,e)=>n.reduce((i,s)=>i+s.slope/s.k*Math.sin(s.kx*t+s.ky*e+s.phase),0);function r_(n,t=.5){let e=1.3333333333333333*Math.PI*n**3,i=Math.PI*n**2,s=1,r={s:0,z:0,vs:0,vz:0,afloat:!1};return r.release=(o,a)=>Object.assign(r,{s:o,z:a,vs:0,vz:0,afloat:!1}),r.step=(o,a,l)=>{for(let c=o;c>1e-9;){let h=Math.min(c,.004);c-=h;let u=Math.max(0,Math.min(2*n,a-(r.z-n))),f=Math.PI*u*u*(3*n-u)/3/e,d=t+.5*f,g=.5*s*i/e*f,x=(Pn*(f-t)-g*Math.abs(r.vz)*r.vz-3*f*r.vz)/d,m=l-r.vs,p=(g*Math.abs(m)+f)*m/d;r.vz+=x*h,r.z+=r.vz*h,r.vs+=p*h,r.s+=r.vs*h,f>0&&(r.afloat=!0)}},r}var bR=[650,550,450],SR=[.325,.0565,.00922];function Up(n){let t=[],e=[];return bR.forEach((i,s)=>{let r=SR[s]+.041*n*Math.exp(-.0123*(i-443))+.2*Math.exp(-.015*(i-440)),o=.51*n,a=.02*o;t.push(.33*a/(r+a)*.54*Math.PI/1.5),e.push(Math.sqrt(r*r+.256*r*o))}),{albedo:t,kd:e}}var o_=n=>.003+.00512*n;function a_({host:n,reduced:t,model:e,top:i,maxSilt:s,screen:r,set:o,state:a}){let l={wl:-.45,silt:.45},c=["wl","silt"].map(h=>{let u=document.getElementById(`grip-${h}`),f=u.firstElementChild,d=u.lastElementChild,g={key:h,el:u,tip:d,held:!1,level:0,gap:0,settle:null,half:0},x=v=>r(l[h]*g.half,v);function m(v){let y=0,P=h==="wl"?i:s;for(let T=0;T<24;T++){let w=(y+P)/2;x(w).y>v?y=w:P=w}return(y+P)/2}function p(v){let y=a(),P=v.clientY-n.getBoundingClientRect().top-g.grab;if(g.level=m(P),h==="silt")g.level=Math.min(g.level,s),o("silt",g.level*100),d.textContent=`Silt ${(g.level*100).toFixed(0)} cm`;else{let T=y.scour?y.scour.drop:0,w=y.Q/y.share,R=Math.max(.1,Math.min(+document.getElementById("q").max/100,e.discharge(g.level+T,y.silt,y.n)/w));g.level=Math.min(i,e.normalDepth(R*w,y.silt,y.n)-T),o("q",R*100),d.textContent=`Release ${(R*w).toFixed(1)} cumecs`}}f.addEventListener("pointerdown",v=>{v.preventDefault(),f.setPointerCapture(v.pointerId),g.settle?.stop(),g.held=!0,g.grab=v.clientY-n.getBoundingClientRect().top-x(g.level+g.gap).y,g.gap=0,p(v),we(f,{scale:1.2},{type:"spring",bounce:.4,visualDuration:.2}),we(d,{opacity:1,x:[6,0]},{duration:.15})}),f.addEventListener("pointermove",v=>{g.held&&p(v)});let b=()=>{g.held&&(g.held=!1,g.dropped=!0,we(f,{scale:1},{type:"spring",bounce:.4,visualDuration:.25}),we(d,{opacity:0},{duration:.2,delay:.5}))};return f.addEventListener("pointerup",b),f.addEventListener("pointercancel",b),t||Ba(f,()=>(g.held||we(f,{scale:1.1},{duration:.12}),()=>{g.held||we(f,{scale:1},{duration:.12})})),g});return{update(h,u,f){for(let d of c){let g=d.key==="wl"?u:f;d.held?d.half=e.half(d.level):(d.dropped&&(d.dropped=!1,d.gap=d.level-g,t?d.gap=0:d.settle=we(d.gap,0,{type:"spring",bounce:.2,visualDuration:.5,onUpdate:p=>{d.gap=p}})),d.level=g,d.half=e.half(Math.max(0,g)));let x=r(l[d.key]*d.half,d.level+d.gap),m=h&&x.ok&&x.x>0&&x.x<n.clientWidth&&x.y>0&&x.y<n.clientHeight;d.el.style.display=m||d.held?"block":"none",(m||d.held)&&(d.el.style.transform=`translate(${x.x.toFixed(1)}px, ${x.y.toFixed(1)}px)`)}}}}var yo=new D(-.8*Math.cos(.83),Math.sin(.83),.6*Math.cos(.83)),Wa=new Vt().setRGB(.62,.7,.82),wR=6e3,Op=3.912/wR;Gt.fog_fragment=`#ifdef USE_FOG
  gl_FragColor.rgb = mix(fogColor, gl_FragColor.rgb, exp(-fogDensity * vFogDepth));
#endif`;var Bp=`
  uniform sampler2D uSky; uniform vec3 uHaze;
  vec3 skyLight(vec3 d) {
    float up = asin(clamp(d.y, -1.0, 1.0));
    vec2 at = vec2(atan(d.z, d.x) / 6.2831853 + ${(.59509-Math.atan2(yo.z,yo.x)/(2*Math.PI)).toFixed(5)}, 1.0 - (1.5707963 - max(up, -0.08)) / 1.67552);
    vec3 c = textureLod(uSky, at, 0.0).rgb;
    return mix(4.0 * c * c, uHaze, exp(-max(up, 0.0) * 22.0));
  }`,zp=n=>new Gr().loadAsync(new URL(`app/static/textures/${n}.webp`,document.baseURI).href),Vp=()=>{};function l_(){let n=new sa(new Uint8Array([84,90,102,255,78,96,122,255]),1,2);n.magFilter=pn,n.needsUpdate=!0;let t={uSky:{value:n},uHaze:{value:Wa}},e=o=>new ue(new kr(4500,48,32),new on({uniforms:t,side:Xe,depthWrite:!1,vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; ${Bp}
      void main() { vec3 d = normalize(vDir), c = skyLight(d);
        ${o?"c = mix(c, vec3(0.13, 0.13, 0.07), smoothstep(0.0, -0.08, d.y));":""}
        gl_FragColor = vec4(c, 1.0); }`})),i=e(!1);i.renderOrder=-2,i.raycast=Vp;let s=new ns;s.add(e(!0));let r=zp("sky").then(o=>{o.wrapS=bi,o.generateMipmaps=!1,o.minFilter=pn,t.uSky.value=o}).catch(()=>{});return{sky:i,around:s,uniforms:t,ready:r}}function Fp(n){let t=[],e=[],i=[],s=[];for(let o=0;o<n;o++){let a=o*Math.PI/n,l=Math.cos(a),c=Math.sin(a);for(let[u,f]of[[-1,0],[1,0],[1,2],[-1,2]])t.push(u*l,f,u*c),e.push((u+1)/2,f/2),i.push(0,1,0);let h=4*o;s.push(h,h+1,h+2,h,h+2,h+3)}let r=new ce;return r.setIndex(s),r.setAttribute("position",new ne(t,3)),r.setAttribute("uv",new ne(e,2)),r.setAttribute("normal",new ne(i,3)),r}var TR=[{half:2.647,high:4.53},{half:3.634,high:4.53},{half:4.798,high:5}];function c_(n,t){let e=new Ke;return zp("trees").then(i=>{i.colorSpace=Be,i.anisotropy=4;let s=new Float32Array(n.length),r=Fp(1),o=n.length,a=new kn({map:i,alphaTest:.4,side:Re});a.onBeforeCompile=x=>{x.vertexShader=`attribute float kind; varying vec2 vTile; varying float vView; flat varying float vKind;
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
        diffuseColor *= seen;`)};let l=new Ri(new wn(2,2).rotateX(-Math.PI/2).rotateY(-Math.PI/2),new kn({map:i,alphaTest:.4}),o);l.material.onBeforeCompile=x=>{x.vertexShader=`attribute float kind;
`+x.vertexShader.replace("#include <uv_vertex>","vMapUv = (clamp(uv, 0.01, 0.99) + vec2(kind, 0.0)) / vec2(8.0, 4.0);").replace("#include <begin_vertex>",`vec3 transformed = position + vec3(0.0, 1.2, 0.0); vec3 root = instanceMatrix[3].xyz;
        if (cameraPosition.y - root.y <= 1.6 * length(cameraPosition.xz - root.xz)) transformed *= 0.0;`)};let c=new Ri(Fp(1),new kn({map:i,alphaTest:.4,side:Re,colorWrite:!1,depthWrite:!1}),o),h=new ia({depthPacking:Jf,map:i,alphaTest:.4,side:Re});h.onBeforeCompile=x=>{x.vertexShader=`attribute float kind;
`+x.vertexShader.replace("#include <uv_vertex>","vMapUv = (clamp(uv, 0.01, 0.99) + vec2(3.0, 3.0 - kind)) / vec2(8.0, 4.0);")},c.customDepthMaterial=h,c.castShadow=!0;let u=new Ri(r,a,o),f=new Se,d=new Vt,g=Math.atan2(yo.x,yo.z);n.forEach((x,m)=>{let p=TR[x.kind],b=x.size/p.high*p.half;f.position.set(x.x,x.y-.05,x.z),f.scale.set(b*x.wide,b,b*x.wide),s[m]=x.kind;let v=y=>(y.elements[4]+=x.lean*b,y.elements[6]+=x.lean*.6*b,y);f.rotation.y=0,f.updateMatrix(),v(f.matrix),d.setRGB(...x.tint);for(let y of[u,l])y.setMatrixAt(m,f.matrix),y.setColorAt(m,d);f.rotation.y=g,f.updateMatrix(),v(f.matrix),c.setMatrixAt(m,f.matrix)});for(let x of[u,l,c])x.geometry.setAttribute("kind",new Rs(s,1)),x.frustumCulled=!1,x.raycast=Vp,e.add(x);t?.()}).catch(()=>{}),e}function h_(n,t){let e=new Ke;return zp("tufts").then(i=>{i.colorSpace=Be,i.anisotropy=4;let s=new An({map:i,alphaTest:.32,side:Re,roughness:1});s.onBeforeCompile=c=>{c.uniforms.uTime=t,c.vertexShader=`attribute float kind; uniform float uTime;
`+c.vertexShader.replace("#include <uv_vertex>","vMapUv = (clamp(uv, 0.01, 0.99) + vec2(mod(kind, 4.0), 1.0 - floor(kind / 4.0))) / vec2(4.0, 2.0);").replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 root = instanceMatrix[3].xyz; float tip = position.y * position.y * 0.03;     // wind: tips lean, roots stay put
        transformed.x += tip * (sin(uTime * 1.7 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 4.3 + root.x * 2.0));`),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;")};let r=new Ri(Fp(2),s,n.length),o=new Float32Array(n.length),a=new Se,l=new Vt;n.forEach((c,h)=>{a.position.set(c.x,c.y-.02,c.z),a.rotation.y=c.turn,a.scale.set(c.size,c.size*c.tall,c.size),a.updateMatrix(),r.setMatrixAt(h,a.matrix),r.setColorAt(h,l.setRGB(...c.tint)),o[h]=c.kind}),r.geometry.setAttribute("kind",new Rs(o,1)),r.receiveShadow=!0,r.frustumCulled=!1,r.raycast=Vp,e.add(r)}).catch(()=>{}),e}var u_=(n,t)=>{let e=new ns,i=new Br(-1,1,1,-1,0,1),s=new on({uniforms:n,depthTest:!1,depthWrite:!1,fragmentShader:t,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }"});return e.add(new ue(new wn(2,2),s)),e.children[0].frustumCulled=!1,{scene:e,cam:i}},f_=.72,[d_,p_,m_,g_,x_]=[2.51,.03,2.43,.59,.14];function y_(n){let t=new dt,e={type:Pi,depthBuffer:!1},i=new rn(4,4,{type:Pi,samples:4}),s=new rn(4,4,e),r=new rn(4,4,e),o={tex:{value:i.texture},glow:{value:r.texture}},a={tex:{value:null},dir:{value:new dt},floorAt:{value:0}},l=u_(a,`varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float floorAt;
    void main() { vec3 c = vec3(0.0); float t = 0.0;
      for (int i = -5; i <= 5; i++) { float w = exp(-float(i * i) / 10.0); c += w * max(min(texture2D(tex, vUv + float(i) * dir).rgb, 12.0) - floorAt, 0.0); t += w; }
      gl_FragColor = vec4(c / t, 1.0); }`),c=u_(o,`varying vec2 vUv; uniform sampler2D tex, glow;
    void main() {
      vec3 c = (texture2D(tex, vUv).rgb + 0.10 * texture2D(glow, vUv).rgb) * ${f_};       // a little light spreads in any lens
      c = clamp(c * (${d_} * c + ${p_}) / (c * (${m_} * c + ${g_}) + ${x_}), 0.0, 1.0);
      c = mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
      gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0, 1.0);
    }`),h=(f,d)=>{n.setRenderTarget(d),n.render(f.scene,f.cam)},u={resize(){n.getDrawingBufferSize(t),i.setSize(t.x,t.y);let f=Math.max(4,t.x>>3),d=Math.max(4,t.y>>3);s.setSize(f,d),r.setSize(f,d)},render(f,d){n.setRenderTarget(i),n.render(f,d);let g=n.shadowMap.needsUpdate;n.shadowMap.needsUpdate=!1,a.tex.value=i.texture,a.floorAt.value=1.6,a.dir.value.set(1.5/s.width,0),h(l,s),a.tex.value=s.texture,a.floorAt.value=0,a.dir.value.set(0,1.5/s.height),h(l,r),h(c,null),n.shadowMap.needsUpdate=g},undo(f){let d=g=>{let x=m_*g-d_,m=g_*g-p_;return Math.max(0,(-m-Math.sqrt(Math.max(0,m*m-4*x*x_*g)))/(2*x))/f_};return f.setRGB(d(f.r),d(f.g),d(f.b))}};return u.resize(),u}function __(){let n=new rn(4,4,{type:Pi,generateMipmaps:!0,minFilter:_i}),t=new ze,e=new dt,i=new D,s=new D,r=new dn,o=new le,a=new le,l={texture:n.texture,matrix:new ee,size:new dt(4,4),resize(c){c.getDrawingBufferSize(e),l.size.set(Math.max(4,e.x>>1),Math.max(4,e.y>>1)),n.setSize(l.size.x,l.size.y)},render(c,h,u,f){n.width<5&&l.resize(c),u.getWorldDirection(s),i.copy(u.position),i.y=2*f-i.y,s.y=-s.y,t.position.copy(i),t.up.set(0,1,0),t.lookAt(s.add(i)),t.updateMatrixWorld(),t.projectionMatrix.copy(u.projectionMatrix),l.matrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.set(i.clone().set(0,1,0),-(f+.01)).applyMatrix4(t.matrixWorldInverse),o.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let d=t.projectionMatrix.elements;a.set((Math.sign(o.x)+d[8])/d[0],(Math.sign(o.y)+d[9])/d[5],-1,(1+d[10])/d[14]),o.multiplyScalar(2/o.dot(a)),d[2]=o.x,d[6]=o.y,d[10]=o.z+1,d[14]=o.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),c.setRenderTarget(n),c.render(h,t),c.setRenderTarget(null)}};return l}var ct=window.CANAL,Ye=ct.ve;function mh(n,t,e){let i=n*374761393+t*668265263+e*1442695041;return i=(i^i>>>13)*1274126177,i=i^i>>>16,(i>>>0)/4294967295}function fs(n,t,e,i){let s=Math.floor(n),r=Math.floor(t),o=n-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=x=>(x%e+e)%e,u=mh(h(s),h(r),i),f=mh(h(s+1),h(r),i),d=mh(h(s),h(r+1),i),g=mh(h(s+1),h(r+1),i);return u+(f-u)*l+(d-u)*c+(u-f-d+g)*l*c}function bn(n,t,e,i,s=5){let r=0,o=.5,a=1,l=0;for(let c=0;c<s;c++)r+=o*fs(n*a,t*a,e*a,i+c*17),l+=o,o*=.5,a*=2;return r/l}var ve=512;function Yp(){let n=document.createElement("canvas");return n.width=n.height=ve,n}function I_(n){let t=Yp(),e=Yp(),i=t.getContext("2d"),s=e.getContext("2d"),r=i.createImageData(ve,ve),o=s.createImageData(ve,ve);for(let a=0;a<ve;a++)for(let l=0;l<ve;l++){let[c,h,u,f]=n(l/ve,a/ve),d=4*(a*ve+l);r.data[d]=c,r.data[d+1]=h,r.data[d+2]=u,r.data[d+3]=255;let g=Math.max(0,Math.min(255,f*255));o.data[d]=o.data[d+1]=o.data[d+2]=g,o.data[d+3]=255}return i.putImageData(r,0,0),s.putImageData(o,0,0),{col:t,hgt:e}}function D_(n,t){let e=n.getContext("2d").getImageData(0,0,ve,ve).data,i=Yp(),s=i.getContext("2d"),r=s.createImageData(ve,ve),o=(a,l)=>e[4*((l+ve)%ve*ve+(a+ve)%ve)]/255;for(let a=0;a<ve;a++)for(let l=0;l<ve;l++){let c=(o(l+1,a)-o(l-1,a))*t,h=(o(l,a+1)-o(l,a-1))*t,u=Math.hypot(c,h,1),f=4*(a*ve+l);r.data[f]=(-c/u*.5+.5)*255,r.data[f+1]=(-h/u*.5+.5)*255,r.data[f+2]=(1/u*.5+.5)*255,r.data[f+3]=255}return s.putImageData(r,0,0),i}function Lo(n,t={}){let{col:e,hgt:i}=I_(n),s=new Cs(e);s.colorSpace=Be;let r=new Cs(D_(i,t.bump??4));for(let o of[s,r])o.wrapS=o.wrapT=bi,o.anisotropy=8;return new An({map:s,normalMap:r,roughness:t.rough??.95,metalness:0,normalScale:new dt(t.ns??1,t.ns??1),side:Re})}var ir=(n,t,e)=>n+(t-n)*e,Ro=n=>Math.max(0,Math.min(1,n)),AR=()=>Lo((n,t)=>{let e=bn(n*6,t*6,6,3),i=bn(n*2,t*2,2,9,5),s=fs(n*220,t*60,220,5)*.6+fs(n*90,t*300,90,6)*.4,r=Ro((i-.6)*2.2)*.7,o=ir(70,150,r)+(e-.5)*40,a=ir(98,135,r)+(e-.5)*45,l=ir(42,78,r)+(e-.5)*20,c=.75+s*.45;return o*=c,a*=c,l*=c,[o,a,l,s*.7+e*.3]},{bump:6,ns:1.2}),RR=()=>Lo((n,t)=>{let e=bn(n*8,t*8,8,21),s=fs(n*90,t*90,90,4)>.82?1:0,r=Math.abs(bn(n*5,t*5,5,33,3)-.5)<.012?1:0,o=132+(e-.5)*60,a=104+(e-.5)*48,l=74+(e-.5)*34;return s&&(o+=30,a+=26,l+=22),r&&(o*=.6,a*=.6,l*=.6),[o,a,l,e*.6+s*.4-r*.3]},{bump:5}),CR=()=>Lo((n,t)=>{let e=bn(n*6,t*6,6,41),i=fs(n*200,t*200,200,7),s=bn(n*2,t*3,2,55,4),r=168+(e-.5)*38+(i-.5)*18-Ro(s-.6)*70,o=r,a=r*.99,l=r*.96,c=n<.012||n>.988?1:0;return c&&(o=70,a=70,l=68),[o,a,l,.5+(i-.5)*.3-c*.6]},{bump:3,rough:.85}),PR=()=>Lo((n,t)=>{let e=bn(n*10,t*10,10,61),i=fs(n*150,t*150,150,8),s=Math.abs(t-.3)<.07||Math.abs(t-.7)<.07?1:0,r=160+(e-.5)*40+(i-.5)*40,o=142+(e-.5)*34+(i-.5)*36,a=112+(e-.5)*26+(i-.5)*30;return s&&(r*=.86,o*=.86,a*=.86),[r,o,a,i*.7-s*.2]},{bump:5}),IR=()=>Lo((t,e)=>{let i=bn(t*5,e*5,5,71),s=.5+.5*Math.sin((t*18+bn(t*3,e*3,3,72)*4)*Math.PI);return[104+(i-.5)*26+s*10,96+(i-.5)*22+s*8,84+(i-.5)*18+s*6,s*.5+i*.5]},{bump:3,rough:.35}),DR=()=>Lo((n,t)=>{let e=bn(n*4,t*4,4,81,4),i=.5+.5*Math.sin((t*3+e*2.5)*Math.PI*2),s=bn(n*14,t*14,14,82),r=fs(n*120,t*120,120,83),o=i*.35;return[ir(118,146,o)+(s-.5)*44+(r-.5)*22,ir(92,114,o)+(s-.5)*36+(r-.5)*18,ir(66,82,o)+(s-.5)*26+(r-.5)*14,s*.7+r*.3]},{bump:4});function LR(){let{hgt:n}=I_((e,i)=>[0,0,0,bn(e*8,i*8,8,91,5)*.7+.3*fs(e*32,i*32,32,92)]),t=new Cs(D_(n,7));return t.wrapS=t.wrapT=bi,t}var Mn=ct.length,L_=ct.length*5,sr=Math.max(L_,1600),wh=ct.amp,kp=2*Math.PI/Mn;function So(n){let t=wh*Math.sin(kp*n-.6),e=wh*kp*Math.cos(kp*n-.6),i=Math.hypot(1,e);return[n,t,-e/i,1/i]}function me(n,t,e){let[i,s,r,o]=So(n);return[i+t*r,e*Ye,s+t*o]}function $a(n,t,e,i,s=120){let r=n.length,o=[],a=[],l=[],c=[0];for(let u=1;u<r;u++)c.push(c[u-1]+Math.hypot(n[u]-n[u-1],(t[u]-t[u-1])*Ye));for(let u=0;u<=s;u++){let f=sr*u/s;for(let d=0;d<r;d++)o.push(...me(f,n[d],t[d])),a.push(f/e,c[d]/i)}for(let u=0;u<s;u++)for(let f=0;f<r-1;f++){let d=u*r+f,g=d+r;l.push(d,g,d+1,d+1,g,g+1)}let h=new ce;return h.setAttribute("position",new ne(o,3)),h.setAttribute("uv",new ne(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Jp(n,t,e,i){let s=n.length,r=[],o=[],a=[];for(let c=0;c<s;c++)r.push(...me(0,n[c],t[c])),o.push(n[c]/i,t[c]*Ye/i),r.push(...me(0,n[c],e[c])),o.push(n[c]/i,e[c]*Ye/i);for(let c=0;c<s-1;c++){let h=2*c;a.push(h,h+1,h+2,h+2,h+1,h+3)}let l=new ce;return l.setAttribute("position",new ne(r,3)),l.setAttribute("uv",new ne(o,2)),l.setIndex(a),l.computeVertexNormals(),l}var Ln=document.getElementById("stage"),N_=Ln.clientWidth||800,U_=Ln.clientHeight||480,Me=new Wl({antialias:!1});Me.setPixelRatio(Math.min(window.devicePixelRatio,2));Me.setSize(N_,U_);Me.shadowMap.enabled=!0;Me.shadowMap.type=Gf;Me.shadowMap.autoUpdate=!1;Ln.appendChild(Me.domElement);var be=new ns,Ph=y_(Me),Eo=__();be.fog=new Xl(Wa.clone(),Op);var Ih=l_(),F_=Ih.sky;be.add(F_);var NR=new zr(Me),v_=null;function O_(){let n=NR.fromScene(Ih.around,0,1,6e3);be.environment=n.texture,v_?.dispose(),v_=n}var UR=Mn*.4,hi=new oc(16773340,6.6);hi.target.position.set(UR,0,0);hi.castShadow=!0;hi.shadow.mapSize.set(2048,2048);var gh=Math.max(Mn,ct.road[1]*2.6)*.85;Object.assign(hi.shadow.camera,{left:-gh,right:gh,top:gh,bottom:-gh,near:1,far:900});hi.position.copy(yo).multiplyScalar(400).add(hi.target.position);hi.shadow.bias=-4e-4;hi.shadow.normalBias=.05;be.add(hi,hi.target);var $p=4,Dh=()=>{$p=2};O_();Ih.ready.then(O_);var ye={grass:AR(),soil:RR(),concrete:CR(),road:PR(),silt:IR(),strata:DR()},FR=new Gr;function Ja(n,t,e,i=1){let s=r=>FR.loadAsync(new URL(`app/static/textures/${r}.webp`,document.baseURI).href);Promise.all([s(n),s(`${n}_n`)]).then(([r,o])=>{r.colorSpace=Be;for(let a of t){for(let[l,c]of[["map",r],["normalMap",o]]){let h=c.clone();h.wrapS=h.wrapT=bi,h.anisotropy=8,h.repeat.copy(a[l].repeat).multiplyScalar(e),h.needsUpdate=!0,a[l].dispose(),a[l]=h}a.normalScale.setScalar(i),a.color.set(16777215)}}).catch(()=>{})}var jp={value:0};function No(n,{sides:t=!1,plots:e=!1,turf:i=!1,road:s=!1}={}){n.customProgramCacheKey=()=>`ground${t}${e}${i}${s}`,n.onBeforeCompile=r=>{r.uniforms.uWet=jp,r.vertexShader=`varying vec3 vLand;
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
        diffuseColor.rgb = mix(diffuseColor.rgb, crop, inside * smoothstep(0.0, 6.0, abs(vLand.z) - ${(wh+ct.far-4).toFixed(1)}));
      }`:""}
      ${t?`{                                                                                 // capillary fringe
        float wander = 0.10 * pn(vLand.xz * 1.3) + 0.04 * pn(vLand.xz * 7.0);
        damp = 1.0 - smoothstep(uWet + 0.02, uWet + 0.10 + wander, vLand.y);
        diffuseColor.rgb *= mix(1.0, 0.62, damp);
      }`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.28, damp);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
  ${t?"reflectedLight.indirectDiffuse *= 2.4;          // light that comes back from the water and the other bank":""}`)}}No(ye.grass,{turf:!0});No(ye.road,{road:!0});No(ye.soil,{sides:!0});No(ye.concrete,{sides:!0});No(ye.strata);var rr=(n,t,e=!0,i=!0)=>{let s=new ue(n,t);return s.receiveShadow=e,s.castShadow=i,be.add(s),s},Te=c0(ct),ae=ct.bank,zi=matchMedia("(prefers-reduced-motion: reduce)").matches,Vi={concrete:{repeat:1,ns:.9,tint:16777215,edge:14605526,name:"Concrete lining"},brick:{repeat:2,ns:1,tint:12872010,edge:12872010,name:"Brick lining"},stone:{repeat:1.2,ns:1.3,tint:14208432,edge:14208432,name:"Stone pitching"}}[ct.lined?ct.lining:""];Vi&&ye.concrete.color.set(Vi.tint);var or=!!ct.scour,en=Te.half(0);if(or){let n=ct.inner.y.length/2;for(let[t,e]of[[0,n],[n,2*n]])rr($a(ct.inner.y.slice(t,e),ct.inner.z.slice(t,e),4,4),ye.soil).userData.part="canal"}else rr($a(ct.inner.y,ct.inner.z,ct.lined?3:4,ct.lined?3:4),ct.lined?ye.concrete:ye.soil).userData.part="canal";for(let n of[-1,1]){let t=ct.road.map(s=>n*s).sort((s,r)=>s-r);rr($a(t,[ct.bank,ct.bank],5,4),ye.road).userData.part="road";let e=ct.outer.y.map(s=>n*s),i=ct.outer.z.slice();n<0&&(e.reverse(),i.reverse()),rr($a(e,i,6,6),ye.grass).userData.part="ground"}{let n=ye.grass.clone();n.map=ye.grass.map.clone(),n.normalMap=ye.grass.normalMap.clone(),No(n,{plots:!0,turf:!0});let t=4e3,e=4e3;n.map.repeat.set(e/6,t/6),n.normalMap.repeat.set(e/6,t/6),Ja("grass",[ye.grass,n],1.6,1.2);for(let r of[-1,1]){let o=new ue(new wn(e,t),n);o.rotation.x=-Math.PI/2,o.position.set(e/2,ct.ground*Ye-.04,r*(wh+ct.far-6+t/2)),o.receiveShadow=!0,o.userData.part="ground",be.add(o)}let i=new ue(new wn(e-sr,t),n);i.rotation.x=-Math.PI/2,i.position.set((e+sr)/2,ct.ground*Ye-.05,0),be.add(i);let s=new ue(new wn(t,40),new kn({color:Wa}));s.rotation.y=-Math.PI/2,s.position.set(sr-1,ct.ground*Ye-20.05,0),be.add(s)}Ja("soil",[ye.soil],1.3,1.1);Ja("earth",[ye.strata],.7,1.2);Ja("road",[ye.road],1.5,1.2);Vi&&Ja(ct.lining,[ye.concrete],Vi.repeat,Vi.ns);var B_={value:0},Th=new Ke;be.add(Th);{let n=1+Math.floor(Math.random()*1e6);try{n=+(sessionStorage.getItem("canalsmart-land")||n),sessionStorage.setItem("canalsmart-land",n)}catch{}let t=n%89,e=(x,m,p)=>bn(x/p+t,(m+500)/p,997,5,3),i=()=>(n=n*16807%2147483647,n/2147483647),s=ct.outer.y,r=ct.outer.z,o=s[r.findIndex((x,m)=>r.slice(m).every(p=>Math.abs(p-ct.ground)<.01))]??s[0],a=x=>{for(let m=0;m<s.length-1;m++)if(x>=s[m]&&x<=s[m+1])return r[m]+(r[m+1]-r[m])*(x-s[m])/Math.max(1e-6,s[m+1]-s[m]);return ct.ground},l=[],c=(x,m,p)=>{let[b,v,y]=me(x,m,a(Math.abs(m))),P=.85+.35*i();l.push({x:b,y:v,z:y,size:p,wide:.8+.5*i(),lean:.22*(i()-.5),kind:i()<.45?0:i()<.72?1:2,tint:[P*(1.2+.2*i()),P*1.22,P]})},h=Math.max(o,ct.road[1]+2.5)+1.2,u=()=>3.2+10.5*Math.pow(i(),1.25);for(let x of[-1,1])for(let m=(x>0?5:Mn*1.5)+6*i();m<1300;){let p=i()<.36?2+(i()*3|0):1;for(let b=0;b<p;b++)c(m+(b?7*i()-2:0),x*(h+9*Math.pow(i(),1.5)+(b?3*i():0)),u());m+=5+12*i()+m*.012+(i()<.2?14+26*i():0)}for(let x=0;x<320;x++){let m=i()<.5?-1:1,p=ct.far+25+900*Math.pow(i(),1.6),b=m<0&&p<260?260+900*i():-120+1500*i(),v=i()<.6?Math.round(p/41)*41+3*i():p;c(b,m*v,u()+1.5)}Th.add(c_(l,Dh));let f=[],d=(x,m,p,b,v)=>{let y=me(x,m,p),P=i()<.5*Ro((e(x+300,m,11)-.42)*4),T=.75+.5*i();f.push({x:y[0],y:y[1],z:y[2],size:b,kind:v,tall:.8+.6*i(),turn:i()*Math.PI,tint:P?[2*T,1.75*T,.95*T]:[1.45*T,1.62*T,.74*T]})},g=Math.min(s[s.length-1],o+16);for(let x=0,m=0;x<11e3&&m<6e4;m++){let p=s[0]+i()*(g-s[0]),b=i()<.5?-1:1,v=.25+150*Math.pow(i(),1.8),y=e(v,b*p,5),P=i();i()>Math.pow(Ro((y-.28)*2.4),1.4)||(d(v,b*p,a(p),(.16+.22*i())*(.7+.9*y),P<.3?0:P<.55?1:P<.76?2:P<.84?3:P<.92?4:5),x++)}for(let x=0;x<260;x++){let m=o-1.5+9*Math.pow(i(),2);d(.6+170*i(),(i()<.5?-1:1)*m,a(m),.3+.9*i(),i()<.5?6:7)}for(let x=0;x<1200;x++)d(.2+150*Math.pow(i(),1.8),(i()<.5?-1:1)*(ct.road[1]-.9*Math.pow(i(),2)),ae,.08+.26*Math.pow(i(),1.5),[0,1,2,5][i()*4|0]);Th.add(h_(f,B_))}var z_=LR(),OR=0,Co=n_(26,.6,o_(OR)),BR=.16,Po=Array.from({length:5},()=>new D(0,0,-1)),zR=0,VR=(n,t)=>{Po[zR++%Po.length].set(n,t,.01)},_h=[28,500],Mo=Up(_h[0]),Qp=new Vt,wo=32,To=16,ci={uTime:{value:0},uRipple:{value:Co.map(()=>new le)},uRing:{value:Po},uKd:{value:new D},uMurk:{value:Qp},uHalf:{value:Te.half(ae)},uLevel:{value:0},uBankTop:{value:0},uBed:{value:new Float32Array(wo)},uCarry:{value:new Float32Array(To)},uStir:{value:0},uMirror:{value:Eo.texture},uMirrorAt:{value:Eo.matrix},uMirrorSize:{value:Eo.size},uWaves:{value:z_},...Ih.uniforms};function kR(n){for(let t=0;t<wo;t++){let e=ci.uHalf.value*t/(wo-1);ci.uBed.value[t]=e<=en?n>.002?n:-In(12):Math.max(n,Bh(e))}}function HR(){let n=Te.half(Math.min(Dn(8),ae));for(let t=0;t<To;t++)ci.uCarry.value[t]=Ao(8,n*t/(To-1));ci.uStir.value=Math.min(.5,2.2*nn.uStar)}var Hp=-1;function GR(n){jp.value=ar(n)*Ye,ci.uLevel.value=ar(n),ci.uBankTop.value=Math.max(0,ae-n)*Ye,!(Math.abs(Ce.muddy-Hp)<.004)&&(Hp=Ce.muddy,Object.assign(Mo,Up(_h[0]*Math.pow(_h[1]/_h[0],Hp))),tm.color.setRGB(...Mo.albedo),V_.color.setRGB(...Mo.albedo).multiplyScalar(.9),Qp.setRGB(...Mo.albedo).multiplyScalar(1.1),ci.uKd.value.set(...Mo.kd))}var tm=new An({color:4868656,roughness:.1,transparent:!0,side:Re,normalMap:z_});tm.onBeforeCompile=n=>{Object.assign(n.uniforms,ci),n.vertexShader=`varying vec2 vChannel; varying float vAcross; varying vec3 vAt;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vChannel = uv * 6.0; vAcross = float(gl_VertexID % ${Za.length}) / ${(Za.length-1)/2}.0 - 1.0; vAt = position;`),n.fragmentShader=`varying vec2 vChannel; varying float vAcross; varying vec3 vAt;
    uniform float uTime, uHalf, uLevel, uStir, uBankTop, uBed[${wo}], uCarry[${To}];
    uniform vec4 uRipple[${Co.length}]; uniform vec3 uRing[${Po.length}], uKd, uMurk;
    uniform sampler2D uMirror, uWaves; uniform mat4 uMirrorAt; uniform vec2 uMirrorSize;
    ${Bp}
    float wn2(vec2 p) { return texture2D(uWaves, p).z; }
    vec2 tilt(vec2 p) { vec3 n = texture2D(uWaves, p).xyz * 2.0 - 1.0; return n.xy / max(n.z, 0.2); }
    float bedUnder(float lat) {
      if (abs(lat) > uHalf + 0.1) return mix(${ae.toFixed(3)}, ${ct.ground.toFixed(3)}, smoothstep(${ct.outer.y[0].toFixed(2)}, ${(ct.outer.y[0]+Math.max(.5,1.5*(ae-ct.ground))).toFixed(2)}, abs(lat)));   // flood water on the land
      float x = clamp(abs(lat) / uHalf, 0.0, 1.0) * ${(wo-1).toFixed(1)}; int i = min(int(x), ${wo-2}); return mix(uBed[i], uBed[i + 1], x - float(i)); }
    float speedOver(float f) { float x = clamp(abs(f), 0.0, 1.0) * ${(To-1).toFixed(1)}; int i = min(int(x), ${To-2}); return mix(uCarry[i], uCarry[i + 1], x - float(i)); }
    float fresnel(float c, float n) {                   // unpolarised light, exact
      float g = n * n - 1.0 + c * c; if (g < 0.0) return 1.0; g = sqrt(g);
      float a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b);
    }
    vec2 slope = vec2(0.0); float rough2 = 0.0004;
    `+n.fragmentShader.replace("#include <normal_fragment_maps>",`
      float away = length(cameraPosition - vAt);
      float gust = 0.55 + 0.9 * smoothstep(0.35, 0.65, wn2(vChannel * 0.021 - vec2(uTime * 0.012, 0.0)) * 3.0 - 2.05 + 0.0);
      for (int i = 0; i < ${Co.length}; i++) {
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
      for (int i = 0; i < ${Po.length}; i++) {
        float age = uRing[i].z;
        if (age < 0.0) continue;
        vec2 off = vChannel - uRing[i].xy; float r = length(off) + 0.02;
        float ka = 9.81 * age * age / (4.0 * r * r) * ${BR.toFixed(2)}, ph = 9.81 * age * age / (4.0 * r);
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
      #include <opaque_fragment>`)};var V_=new ic({color:16777215,transparent:!0,opacity:.86,roughness:.12,side:Re,depthWrite:!1}),Io=rr(new ce,tm,!0,!1);Io.userData.part="water";var vh=rr(new ce,ye.silt);vh.userData.part="silt";var ki=new Ke;be.add(ki);var Lh=(n,t,e)=>{let i=new ue(n,t);return i.userData.part=e,ki.add(i),i},WR=Lh(new ce,V_,"water"),M_=Lh(new ce,ye.silt,"silt"),k_=Lh(Jp(ct.face.y,ct.face.top,ct.face.bot,2.5),ye.strata,"earth");k_.receiveShadow=!0;var em=(n,t,e,i)=>{let s=new ce().setFromPoints(n.map((o,a)=>new D(...me(-.02,o,t[a])))),r=new $l(s,i?new sc({color:e,dashSize:.3,gapSize:.18}):new Vr({color:e}));return i&&r.computeLineDistances(),ki.add(r),r},b_=em(ct.inner.y,ct.inner.z,Vi?Vi.edge:3877402,!1);{let n=Te.half(ct.D);em([-n,n],[ct.D,ct.D],16777215,!0)}function qa(n,t){n.geometry.dispose(),n.geometry=t}function S_(n,t,e){let i=Array.from({length:e},(r,o)=>n+(t-n)*o/(e-1));n<0&&t>0&&i.push(0,1e-4),i.sort((r,o)=>r-o),e=i.length;let s=i.map(Te.half);return Jp([...s.map(r=>-r).reverse(),...s],new Array(2*e).fill(t),[...i.slice().reverse(),...i],1)}var nr=jy({model:Te,S:ct.S,length:L_,maxDepth:3*ae}),ds=160,Za=[-1,-.5,0,.5,1],Gp=30,nm=2.3,Hi=Array.from({length:ds+1},(n,t)=>sr*Math.pow(t/ds,nm)),li=new Float64Array(Hi.length).fill(-1);{let n=[],t=Za.length,e=Hi.length*t,i=new Float32Array(e*3);for(let r=0;r<ds;r++)for(let o=0;o<t-1;o++){let a=r*t+o,l=a+t;n.push(a,l,a+1,a+1,l,l+1)}for(let r=0;r<e;r++)i[3*r+1]=1;let s=Io.geometry;s.setIndex(n),s.setAttribute("position",new De(new Float32Array(e*3),3)),s.setAttribute("normal",new De(i,3)),s.setAttribute("uv",new De(new Float32Array(e*2),2)),Io.frustumCulled=!1}var oe=null,Jn=new Float64Array(Hi.length),Mh=new Float64Array(Hi.length),XR=(n,t)=>{let e=ds*Math.pow(Math.max(0,Math.min(1,t/sr)),1/nm),i=Math.min(ds-1,Math.floor(e));return n[i]+(n[i+1]-n[i])*(e-i)},In=n=>or?XR(Jn,n):0;var Zp=[[-1,0],[-1,1],[-.5,1],[0,1],[.5,1],[1,1],[1,0]],er=or?rr(new ce,ye.soil):null,Ah=new Ke;be.add(Ah);var Rh=null;if(or){er.userData.part="bed",er.frustumCulled=!1,er.castShadow=!1;let n=Zp.length,t=Hi.length*n,e=[];for(let s=0;s<ds;s++)for(let r=0;r<n-1;r++){let o=s*n+r,a=o+n;e.push(o,a,o+1,o+1,a,a+1)}er.geometry.setIndex(e);for(let[s,r]of[["position",3],["uv",2]])er.geometry.setAttribute(s,new De(new Float32Array(t*r),r));H_();let i=new An({color:15131350,roughness:.85});for(let s of[.57,200,400,600]){let r=new ue(new As(1.2,1.5*Ye,1),i),o=me(s,0,-.75);r.position.set(...o),r.receiveShadow=r.castShadow=!0,r.userData.part="bar",Ah.add(r)}for(let s of Ah.children)s.visible=!1;Rh=em([-en,en],[0,0],16765562,!0),Rh.visible=!1}function H_(){let{position:n,uv:t}=er.geometry.attributes,e=Zp.length;Hi.forEach((i,s)=>Zp.forEach(([r,o],a)=>{n.setXYZ(s*e+a,...me(i,r*en,-o*Jn[s])),t.setXY(s*e+a,i/4,(r*en+(a?o:0)*Jn[s]*Ye*Math.sign(r))/4)})),n.needsUpdate=t.needsUpdate=!0,er.geometry.computeVertexNormals()}function qR(n){if(!or)return!1;let t=!1;Hi.forEach((c,h)=>{let u=oe?qe(oe.run,oe.shot,c):0,f=oe?u-qe(oe.run,oe.shot,c,"depth")+oe.h:0;Math.abs(u-Jn[h])>5e-4&&(Jn[h]+=(u-Jn[h])*n,t=!0),Math.abs(f-Mh[h])>5e-4&&(Mh[h]+=(f-Mh[h])*n)}),Rh.visible=!!oe&&Jn[0]>.004;for(let c of Ah.children)c.visible=Rh.visible;if(!t)return!1;H_(),Dh();let e=ct.face.y.slice(),i=ct.face.top.slice(),s=ct.face.bot.slice(),r=e.findIndex((c,h)=>Math.abs(c+en)<1e-6&&Math.abs(i[h])<1e-6)+1;e.splice(r,0,-en,en),i.splice(r,0,-Jn[0],-Jn[0]),s.splice(r,0,s[0],s[0]),qa(k_,Jp(e,i,s,2.5));let o=ct.inner.y.length/2,a=ct.inner.y.slice(),l=ct.inner.z.slice();return a.splice(o,0,-en,en),l.splice(o,0,-Jn[0],-Jn[0]),b_.geometry.dispose(),b_.geometry=new ce().setFromPoints(a.map((c,h)=>new D(...me(-.02,c,l[h])))),!0}var ar=n=>n>ae?ae+.06:n;function YR(n){let t=!1;if(Hi.forEach((r,o)=>{let a=nr.levelAt(r)-Mh[o],l=li[o]<0?a:li[o]+(a-li[o])*n;Math.abs(l-li[o])>1e-5&&(li[o]=l,t=!0)}),!t)return;let{position:e,uv:i}=Io.geometry.attributes,s=Za.length;Hi.forEach((r,o)=>{let a=ar(li[o]),l=li[o]>ae?ct.far:Te.half(a);Za.forEach((c,h)=>{e.setXYZ(o*s+h,...me(r,c*l,a)),i.setXY(o*s+h,r/6,c*l/6)})}),e.needsUpdate=i.needsUpdate=!0}var Dn=n=>{let t=ds*Math.pow(Math.max(0,Math.min(1,n/sr)),1/nm),e=Math.min(ds-1,Math.floor(t));return li[e]+(li[e+1]-li[e])*(t-e)},nn=null,cn=null,Nh=Lh(new ce,new kn({vertexColors:!0,side:Re,fog:!1}),"water");Nh.visible=!1;Nh.position.x=-.015;var E_=[932679,1539727,6271933,15919826].map(n=>new Vt(n));function G_(n,t){let e=[],i=[],s=[],a=new Vt,l=Math.min(t,ae);for(let h=0;h<=16;h++){let u=n.silt+(l-n.silt)*h/16,f=Te.half(u);for(let d=0;d<=40;d++){let g=f*(2*d/40-1),x=3*Ro(nn.u(g,u)/nn.max),m=Math.min(2,Math.floor(x));if(e.push(...me(0,g,u)),Ph.undo(a.lerpColors(E_[m],E_[m+1],x-m)),i.push(a.r,a.g,a.b),h<16&&d<40){let p=h*41+d;s.push(p,p+1,p+40+1,p+1,p+40+2,p+40+1)}}}let c=new ce;c.setIndex(s),c.setAttribute("position",new ne(e,3)),c.setAttribute("color",new ne(i,3)),qa(Nh,c)}var bh=!1,$R=document.getElementById("legend");function ZR(n){if((!cn||n!==cn.of)&&Number.isFinite(n.wl)){let t=oe?qe(oe.run,oe.shot,0):0,e=n.wl-(oe?t-qe(oe.run,oe.shot,0,"depth")+oe.h:0),i=oe?qe(oe.run,oe.shot,0,"depth")/oe.h:1;cn={...n,wl:e,silt:n.silt-t,V:n.V/i,deeper:i,of:n},nn=Qy(Te,{wl:e,silt:cn.silt,V:cn.V,R:n.R*i,S:ct.S*Math.pow(i,-10/3)}),bh&&G_(cn,e),document.getElementById("legend-max").textContent=`${nn.max.toFixed(2)} m/s`}Nh.visible=bh&&!!nn,$R.style.display=bh&&ki.visible?"block":"none"}var im=(n,t,e)=>nn?nn.u(t,e)*Math.max(0,nr.velocityAt(n))/cn.of.V*cn.deeper/(oe?qe(oe.run,oe.shot,n,"depth")/oe.h:1):0,Ao=(n,t)=>im(n,t,Math.min(Dn(n),cn?cn.wl:0)),Ce={silt:-1,wl:-1,muddy:0},sm=n=>Ce.silt>.002?Ce.silt:-In(n);function KR(n,t,e){if(Math.abs(n-Ce.silt)>5e-4&&(vh.visible=M_.visible=n>.002,vh.visible)){let s=Te.half(n);Dh(),qa(vh,$a([-s,s],[n,n],3,3)),qa(M_,S_(0,n,16))}if(e||Math.abs(t-Ce.wl)>5e-4||Math.abs(n-Ce.silt)>5e-4){let s=n>.002?n:-In(0);qa(WR,S_(s,Math.max(s+.001,Math.min(t,ae)),24))}let i=Ce.silt;Ce.silt=n,(e||Math.abs(n-i)>5e-4)&&kR(n),Ce.wl=t}function JR(){let n=new aa;return n.moveTo(-.05,0),n.quadraticCurveTo(0,.034,.05,0),n.quadraticCurveTo(0,-.034,-.05,0),new nc(n,8).rotateX(-Math.PI/2)}var W_=220,Do=new Ri(JR(),new An({color:16777215,roughness:.9,side:Re}),W_),jR=Array.from({length:W_},(n,t)=>{let e=t%3===0;return Do.setColorAt(t,new Vt(e?[8018474,6056748,9071157][t%9/3|0]:14279388)),{s:Math.random()*Mn*1.6,f:1.8*Math.random()-.9,a:Math.random()*6.3,k:e?1+Math.random():.4+Math.random()*.5}});Do.frustumCulled=!1;be.add(Do);var _o=new Se;function QR(n){jR.forEach((t,e)=>{let i=Dn(t.s),s=i>ae?ct.road[0]:Te.half(i);t.s=(t.s+n*Ao(t.s,t.f*s))%(Mn*1.6),_o.position.set(...me(t.s,t.f*s,ar(i))),_o.position.y+=.012,_o.rotation.y=t.a,_o.scale.set(t.k*1.5,1,t.k),_o.updateMatrix(),Do.setMatrixAt(e,_o.matrix)}),Do.instanceMatrix.needsUpdate=!0}var X_=3600,q_=26,tC=ct.dmm?t_(ct.dmm):0,eC=Array.from({length:X_},()=>({s:Math.random()*q_,f:1.9*Math.random()-.95,z:Math.random()})),nC=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.arc(16,16,14,0,7),t.fill(),new Cs(n)})(),rm=new ce;rm.setAttribute("position",new De(new Float32Array(X_*3),3));var Uh=new Zl(rm,new ra({color:14263654,size:.03,sizeAttenuation:!0,map:nC,alphaTest:.5}));Uh.frustumCulled=!1;Uh.visible=!!ct.dmm;be.add(Uh);var Wp=!1;function iC(n){if(!nn||!ct.dmm)return;let t=Wp?1:150,e=Wp?n:.15;Wp=!0;let i=rm.attributes.position,s=Te.half(Math.max(0,Ce.silt));eC.forEach((r,o)=>{let a=Math.min(Dn(r.s),ae),l=r.f*Te.half(a),c=Math.abs(l)<=s?sm(r.s):Math.max(Ce.silt,Bh(l)),h=Math.max(.02,a-c),u=r.z*h;if(e>0)for(let f=0;f<t;f++)u=e_(u,h,tC,nn.uStar,e);r.z=u/h,n>0&&(r.s=(r.s+n*im(r.s,l,c+u))%q_,r.f=Math.max(-.97,Math.min(.97,r.f+Np()*Math.sqrt(.3*h*nn.uStar*n)/Te.half(a)))),i.setXYZ(o,...me(r.s,l,c+u))}),i.needsUpdate=!0}var Pe=new ze(40,N_/U_,.2,5200),bo=2*(ct.road[1]+6),Fe=new pc(Pe,Me.domElement);Fe.maxPolarAngle=Math.PI*.49;Fe.enableDamping=!0;Fe.minDistance=1.5;Fe.maxDistance=bo*4;Fe.enableZoom=!1;Me.domElement.addEventListener("pointerdown",()=>{Fe.enableZoom=!0});Me.domElement.addEventListener("pointerleave",()=>{Fe.enableZoom=!1});var Xa=()=>Math.max(1,1.5/Pe.aspect),ai=(n,t,e)=>new D(n,t,e),Fh={overview:()=>[ai(-bo*.55*Xa(),bo*.27*Xa()+ae*Ye,-bo*.72*Xa()),ai(Mn*.3,ct.D*Ye*.15,0)],section:()=>{let[,n]=So(0);return[ai(-(ct.road[0]*2+3)*1.15*Xa(),ae*Ye*1.6,n),ai(0,ae*Ye*.35,n)]},bank:()=>{let n=(ct.road[0]+ct.road[1])/2,t=me(4,-n,ae),e=me(24,0,ct.D*.6);return[ai(t[0],t[1]+1.7,t[2]),ai(...e)]},top:()=>[ai(Mn*.35-.1,bo*1.5*Xa(),So(Mn*.35)[1]),ai(Mn*.35,0,So(Mn*.35)[1])]};Fh.under=()=>{let n=Math.min(Dn(2),ae),t=sm(6),e=t+.5*(n-t),i=oe?me(9,.28*en,e):me(1.5,0,e),s=oe?me(.6,0,t+.35*(n-t)):me(12,0,e-.12*(n-t));return[ai(...i),ai(...s)]};var tn=null,Kp=null,Ya=!1,Oi=6;function sC(n){if(Ya=n==="ride",Fe.enabled=!Ya,Kp?.stop(),Ya){tn=null,Oi=6;return}let[t,e]=Fh[n]();if(zi){Pe.position.copy(t),Fe.target.copy(e);return}tn=null;let i=Fe.target.clone(),s=new Ci().setFromVector3(Pe.position.clone().sub(i)),r=new Ci().setFromVector3(t.clone().sub(e)),o=Math.atan2(Math.sin(r.theta-s.theta),Math.cos(r.theta-s.theta)),a=new Ci;Kp=we(0,1,{type:"spring",bounce:0,visualDuration:.9,onUpdate:l=>{a.set(s.radius*Math.pow(r.radius/s.radius,l),ir(s.phi,r.phi,l),s.theta+o*l),Fe.target.lerpVectors(i,e,l),Pe.position.setFromSpherical(a).add(Fe.target)}})}{let[n,t]=Fh.overview();Pe.position.copy(n),Fe.target.copy(t),Fe.update()}var Y_=!1;try{Y_=!!sessionStorage.getItem("canalsmart-opened"),sessionStorage.setItem("canalsmart-opened",1)}catch{}if(!zi&&!Y_){let[n,t]=Fh.overview();Pe.position.set(n.x*1.5,n.y*2.1,n.z*1.5),tn={p0:Pe.position.clone(),t0:t.clone(),p:n,t,k:0,time:3}}Fe.addEventListener("start",()=>{tn=null,Kp?.stop()});var us={from:6,to:16,coef:.85},lr=new Ke;lr.visible=!1;be.add(lr);var $_=Math.max(.16,bo*.009),om=new ue(new kr($_,24,16),new An({color:14705946,roughness:.5}));om.castShadow=!0;lr.add(om);var ln=r_($_),Oh=new Ke;Oh.visible=!1;be.add(Oh);for(let n of[us.from,us.to])for(let t of[-1,1])for(let e=0;e<6;e++){let i=new ue(new ec(.05,.05,.35,10),new An({color:e%2?16053488:12592925})),s=me(n,t*(ct.road[0]+.3),ae);i.position.set(s[0],s[1]+.175+e*.35,s[2]),i.castShadow=!0,Oh.add(i)}var hs=null;function rC(){ln.release(1.5,Dn(1.5)+1.6),hs={time:0,done:!1},lr.visible=Oh.visible=!0}function oC(n){if(!hs)return;let t=ln.s,e=ar(Dn(ln.s)),i=e+s_(Co,ln.s,0);ln.step(n,i,Ao(ln.s,0));let[s,r,o]=me(ln.s,0,e);if(lr.position.set(s,r+ln.z-e,o),om.rotation.z=-(ln.s-1.5)*.4,!hs.done&&ln.s>us.from){let a=Math.max(t,us.from),l=Math.min(ln.s,us.to);hs.time+=n*(l-a)/Math.max(1e-9,ln.s-t),hs.done=ln.s>=us.to,Ka.floatReading(hs.time,l-us.from,hs.done,us,nr.velocityAt(10))}ln.s>Mn*1.5&&(hs=null,lr.visible=!1)}var w_=new ac,Sh=document.getElementById("pin"),vn=null,Eh=null,Bi=n=>n.toFixed(2)+" m";function Z_(n){let t=n.x;for(let s=0;s<6;s++){let[,r,o,a]=So(t);t=n.x-(n.z-r)/a*o}let[,e,,i]=So(t);return{s:t,lat:(n.z-e)/i,z:n.y/Ye}}function Bh(n){let t=Math.abs(n),e=0,i=ae;if(Te.half(0)>=t)return 0;for(let s=0;s<30;s++){let r=(e+i)/2;Te.half(r)<t?e=r:i=r}return i}function aC(n,t,e){let i=Ka.current(),s=`${Bi(Math.abs(t))} from centre`,r=Bh(t)-(Math.abs(t)<=en?In(0):0),o=Math.max(r,i.silt||-1e3);switch(n){case"water":return i.overtopping&&Math.abs(t)>ct.road[0]?["Flood water","Canal has spilled over its bank"]:[`${im(0,t,Math.min(e,cn?cn.wl:e)).toFixed(2)} m/s here`,`Water depth ${Bi(Math.max(0,Dn(0)-o))}, ${s}`];case"silt":return[`Silt ${(100*Math.max(0,i.silt-r)).toFixed(0)} cm thick`,s];case"canal":return[Vi?Vi.name:"Earth side slope",`${Bi(e)} above bed, ${s}`];case"bed":return In(vn?vn.s:0)>.004?[`Bed scoured ${(100*In(vn?vn.s:0)).toFixed(0)} cm`,`Below the design bed level, ${s}`]:["Canal bed",`At the design bed level, ${s}`];case"bar":return["Bed bar","Its top marks the design bed level"];case"road":return["Service road",`Bank top ${Bi(ae)} above bed`];case"earth":return["Soil below the canal",e>=0?`${Bi(e)} above bed level`:`${Bi(-e)} below bed level`];default:return["Natural ground",`${Bi(ct.ground)} above canal bed`]}}Me.domElement.addEventListener("pointerdown",n=>{Eh=[n.clientX,n.clientY]});Me.domElement.addEventListener("pointerup",n=>{if(!Eh||Math.hypot(n.clientX-Eh[0],n.clientY-Eh[1])>5)return;let t=Me.domElement.getBoundingClientRect();w_.setFromCamera(new dt(2*(n.clientX-t.left)/t.width-1,1-2*(n.clientY-t.top)/t.height),Pe);let e=w_.intersectObjects(be.children,!0).find(o=>o.object.userData.part&&o.object.visible&&(ki.visible||o.object.parent!==ki));if(!e){vn=null;return}let{s:i,lat:s,z:r}=Z_(e.point);e.object===Io&&!zi&&VR(i,s),vn={point:e.point.clone(),part:e.object.userData.part,s:i,lat:s,z:r},zi||we(Sh.children,{opacity:[0,1],scale:[.8,1]},{type:"spring",bounce:.35,visualDuration:.25})});var Ch=n=>{let t=n.clone().project(Pe);return{x:(t.x+1)/2*Ln.clientWidth,y:(1-t.y)/2*Ln.clientHeight,ok:t.z<1}};function vo(n,t,e){let i=e?Ch(t):null,s=i&&i.ok&&i.x>0&&i.x<Ln.clientWidth&&i.y>0&&i.y<Ln.clientHeight;n.style.display=s?"block":"none",s&&(n.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`)}var T_=document.getElementById("tag-wl"),lC=document.getElementById("tag-fsl"),A_=document.getElementById("tag-silt"),R_=document.getElementById("tag-bar"),C_=document.getElementById("tag-dug"),Ka=Jy({C:ct,model:Te,goTo:sC,dropFloat:rC,setField:n=>{bh=n,n&&nn&&G_(cn,cn.wl)},setCutaway:n=>{ki.visible=n}}),cC=a_({host:Ln,reduced:zi,model:Te,top:ae*1.12,maxSilt:ct.D*.7,screen:(n,t)=>Ch(new D(...me(-.05,n,t))),set:Ka.set,state:()=>Ka.current()}),Xp=document.getElementById("wave"),xh=0;function K_(n){zi||(B_.value+=n);let t=Ka.tick(n),e=zi?1:1-Math.exp(-n*9),i=Ce.wl<0;nr.setBed(t.silt,t.n),nr.setGate(t.Q,i||zi),nr.isSettled()?(xh=0,Xp.style.display="none"):(nr.step(n*Gp),xh+=n*Gp,Xp.style.display="block",Xp.textContent=`Gate wave: ${Math.floor(xh/60)} min ${Math.floor(xh%60)} s, shown ${Gp}\xD7 faster`),oe=t.scour||null;let s=qR(e);YR(e),ZR(t);let r=Dn(0);KR(i?t.silt:Ce.silt+(t.silt-Ce.silt)*e,r,s);let o=t.v0ratio===null?0:Ro((1-t.v0ratio)/.25);Ce.muddy+=(o-Ce.muddy)*e,GR(r);let a=zi?0:n,l=nn?Ao(8,0):0;ci.uTime.value+=a,nn&&HR(),i_(Co,a,Math.max(.05,r-sm(0)),l),Co.forEach((x,m)=>ci.uRipple.value[m].set(x.kx,x.ky,x.slope,x.phase)),nn&&(QR(a),iC(a),oC(n));for(let x of Po)x.z>=0&&(x.x+=a*Ao(Math.max(0,x.x),x.y),x.z=x.z>9?-1:x.z+n);if(Ya){Oi+=n*Ao(Oi,0),Oi>Mn*2.5&&(Oi=6);let x=me(Oi,0,ar(Dn(Oi))),m=me(Oi+14,0,ar(Dn(Oi+14)));Pe.position.set(x[0],x[1]+1.3,x[2]),Fe.target.set(m[0],m[1]+.6,m[2]),Pe.lookAt(Fe.target)}else{if(tn){tn.k=Math.min(1,tn.k+n/(tn.time||.9));let x=1-Math.pow(1-tn.k,3);Pe.position.lerpVectors(tn.p0,tn.p,x),Fe.target.lerpVectors(tn.t0,tn.t,x),tn.k>=1&&(tn=null)}Fe.update()}Pe.updateMatrixWorld(),lr.visible&&Dh();{let x=Pe.position,m=Z_(x),p=x.x>0&&m.z<Dn(x.x)&&m.z>Bh(m.lat)-.01-(Math.abs(m.lat)<en?In(x.x):0)&&Math.abs(m.lat)<Te.half(ae);p?(be.fog.color.copy(Qp),be.fog.density=.055*Mo.kd[1]):(be.fog.color.copy(Wa),be.fog.density=Op),F_.visible=!p,J_=p}if(vn){let[x,m]=aC(vn.part,vn.lat,vn.z);Sh.firstElementChild.textContent=x,Sh.lastElementChild.textContent=m}vo(Sh,vn?vn.point:null,!!vn);let c=ki.visible&&Pe.position.x<0&&!Ya,h=(x,m)=>new D(...me(-.05,x,m));T_.firstElementChild.textContent=r>ae?"Over the bank":oe&&In(0)>.004?`Water ${Bi(r+In(0))} deep`:`Water ${Bi(r)}`,A_.textContent=`Silt ${(t.silt*100).toFixed(0)} cm`,cC.update(c,Math.min(r,ae),Ce.silt),vo(T_,h(0,Math.min(Ce.wl,ae)),c);let u=Ch(h(0,Math.min(r,ae))),f=Ch(h(Te.half(ct.D),ct.D)),d=Math.abs(u.x-f.x)>100||Math.abs(u.y-f.y)>18;vo(lC,h(Te.half(ct.D),ct.D),c&&Math.abs(r-ct.D)>.04*ct.D&&d),or&&(R_.textContent="Design bed level",C_.textContent=`Scour ${(100*In(0)).toFixed(0)} cm`);let g=c&&or&&!!oe&&In(0)>.05*ct.D;vo(R_,h(-en,0),g),vo(C_,h(.5*en,-In(0)),g),vo(A_,h(0,Ce.silt/2),c&&t.silt>=.04*ct.D)}var J_=!1;function j_(){if($p>0&&(Me.shadowMap.needsUpdate=!0,$p--),!J_){let n=[Io,ki,Do,Uh,Th.children[1]],t=n.map(e=>e.visible);n.forEach(e=>{e.visible=!1}),Eo.render(Me,be,Pe,jp.value),n.forEach((e,i)=>{e.visible=t[i]})}Ph.render(be,Pe)}var qp=0,yh=-60;function hC(n){if(++yh<=0||(qp+=n,yh<45))return;let t=qp/yh;qp=0,yh=0,t>.042&&Me.getPixelRatio()>.75&&(Me.setPixelRatio(Math.max(.75,Me.getPixelRatio()*.75)),Ph.resize(),Eo.resize(Me))}new ResizeObserver(()=>{let n=Ln.clientWidth,t=Ln.clientHeight;!n||!t||(Me.setSize(n,t),Ph.resize(),Eo.resize(Me),Pe.aspect=n/t,Pe.updateProjectionMatrix())}).observe(Ln);var P_=performance.now();function Q_(n){let t=Math.min(.1,Math.max(0,(n-P_)/1e3));P_=n,!window.CANAL_HOLD&&Ln.clientWidth&&(K_(t),j_(),hC(t)),requestAnimationFrame(Q_)}requestAnimationFrame(Q_);window.CANAL_STEP=(n,t=!0)=>{K_(n),t&&j_()};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
