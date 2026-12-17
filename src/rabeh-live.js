/* Rabeh's live eyes: the drawing has no eyes of its own; they are drawn here, so he can look at the visitor, follow the pointer and blink.
   The head follows a little too, as one smooth bend that fades out at the collar, so there is never a seam. */
const EYES=__EYES__;
function liveRabeh(cv,crop){
 const W=968,H=2024,[cx,cy,cw,ch]=crop||[0,0,W,H],g=cv.getContext('webgl2',{premultipliedAlpha:true,preserveDrawingBuffer:!!window.__still});if(!g)return null;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,`#version 300 es
in vec2 a;uniform vec4 c;out vec2 P;void main(){P=c.xy+a*c.zw;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0,1);}`));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 P;out vec4 o;uniform sampler2D t;uniform vec4 L,R;uniform vec3 k;uniform vec2 f,e,h;uniform float b;
void eye(vec2 q,vec4 E,float a,float nar,inout vec4 c){if(E.z<1.)return;vec2 d=q-E.xy;float s=sin(a),n=cos(a);d=vec2(n*d.x+s*d.y,n*d.y-s*d.x);
 float A=max(fwidth(d.y),.6),x=d.x/E.z,u=pow(max(0.,1.-x*x),.58),bot=E.w*.93*u,top=mix(bot*.75,-E.w*u,b),in1=smoothstep(-A,A,d.y-top)*smoothstep(-A,A,bot-d.y)*smoothstep(0.,.12,1.-abs(x))*step(.02,b);
 vec3 w=mix(vec3(.80,.83,.90),vec3(1.),smoothstep(0.,E.w*.55,d.y-top));
 vec2 i=d-vec2(e.x*E.z*.42-E.z*.05,e.y*E.w*.36+E.w*.02);i.x/=nar;float r=length(i),r0=13.2*min(1.,E.w/15.);
 vec3 ir=mix(vec3(.045,.04,.06),vec3(.20,.12,.10),smoothstep(r0*.45,r0*.95,r)*smoothstep(-r0*.2,r0,i.y));ir=mix(vec3(.03),ir,smoothstep(0.,A,r0-r));
 w=mix(w,ir,smoothstep(-A,A,r0-r));w=mix(w,vec3(1.),smoothstep(-A,A,3.4-length(i-vec2(-r0*.28,-r0*.42))));w=mix(w,vec3(.75),.8*smoothstep(-A,A,1.5-length(i-vec2(r0*.36,r0*.38))));
 c.rgb=mix(c.rgb,w*c.a,in1);
 float th=(1.+1.5*u),ln=smoothstep(th+A,th-A*.5,abs(d.y-top))*smoothstep(1.08,.98,abs(x));c.rgb=mix(c.rgb,vec3(.07,.05,.07)*c.a,ln);}
void main(){vec2 q=P;float w=(1.-smoothstep(455.,610.,P.y))*(1.-smoothstep(190.,330.,abs(P.x-f.x+40.)));
 vec2 pv=vec2(f.x-40.,590.),r=P-pv;float a=h.x*.034*w;r=vec2(cos(a)*r.x+sin(a)*r.y,cos(a)*r.y-sin(a)*r.x);q=pv+r-w*vec2(h.x*5.,h.y*6.);
 vec2 z=(P-f)/vec2(125.,140.);q-=exp(-dot(z,z))*vec2(h.x*9.,h.y*7.);
 o=texture(t,q/vec2(968.,2024.));eye(q,L,k.x,1.,o);eye(q,R,k.y,.9,o);}`));
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn('rabeh',g.getProgramInfoLog(p));return null}g.useProgram(p);
 const u=n=>g.getUniformLocation(p,n),U={c:u('c'),L:u('L'),R:u('R'),k:u('k'),f:u('f'),e:u('e'),h:u('h'),b:u('b')};
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.uniform4f(U.c,cx,cy,cw,ch);
 const tex={};let now='',F=[510,330],raf=0,T=[0,0],E=[0,0],Hd=[0,0],bl=-1,last=0,bt;
 const load=m=>tex[m]??=(async()=>{const i=new Image();i.src=`/rabeh/live/${m}.webp?v=__V__`;await i.decode();const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(now)g.bindTexture(g.TEXTURE_2D,await tex[now]);return x})().catch(e=>{delete tex[m];throw e});
 const draw=ts=>{raf=0;if(!now||!cv.clientWidth)return;const dt=Math.min(50,ts-last||16);last=ts;let go=false;
  const ease=(c,t,ms)=>{const a=1-Math.exp(-dt/ms);for(const i of[0,1]){c[i]+=(t[i]-c[i])*a;if(Math.abs(t[i]-c[i])>.004)go=true;else c[i]=t[i]}};ease(E,T,75);ease(Hd,T,230);
  let b=1;if(bl>=0){bl+=dt;b=bl<70?1-bl/70:bl<110?0:Math.min(1,(bl-110)/110);if(bl>220)bl=-1;else go=true}
  const s=Math.min(devicePixelRatio||1,3),w=Math.min(cw*1.5,Math.round(cv.clientWidth*s)),y=Math.round(w*ch/cw);if(cv.width!==w||cv.height!==y){cv.width=w;cv.height=y}
  g.viewport(0,0,w,y);g.uniform2f(U.e,E[0],E[1]);g.uniform2f(U.h,Hd[0],Hd[1]);g.uniform1f(U.b,b);g.drawArrays(g.TRIANGLE_STRIP,0,4);if(go)wake()};
 const wake=()=>{if(!raf){raf=requestAnimationFrame(draw)}};
 const blink=()=>{clearTimeout(bt);bt=setTimeout(()=>{if(cv.clientWidth&&!document.hidden){bl=0;last=performance.now();wake()}blink()},2600+Math.random()*3400)};
 return{load,wake,blink,
  async set(m){const x=await load(m);now=m;g.bindTexture(g.TEXTURE_2D,x);const[l,r]=EYES[m],z=[0,0,0,0,0],a=l||z,b=r||z;g.uniform4f(U.L,...a.slice(0,4));g.uniform4f(U.R,...b.slice(0,4));g.uniform3f(U.k,a[4]*Math.PI/180,b[4]*Math.PI/180,0);
   F=l&&r?[(l[0]+r[0])/2,(l[1]+r[1])/2+20]:r?[r[0]-42,r[1]+20]:[520,325];g.uniform2f(U.f,...F);last=performance.now();wake()},
  // a point on the screen to look at, or nothing to look straight at the visitor
  look(x,y){if(x==null)T=[0,0];else{const r=cv.getBoundingClientRect(),s=r.width/cw,dx=x-r.left-(F[0]-cx)*s,dy=y-r.top-(F[1]-cy)*s,n=Math.hypot(dx,dy),k=n/(n+170)/(n||1);T=[dx*k*1.1,dy*k*1.1]}if(!raf){last=performance.now()}wake()}}}
