var k=[10.537,-5.481],se=Math.PI/4,ce=.12,le=.55,fe=`
attribute vec3 position;
attribute vec2 faceUV;
attribute vec2 normal;
uniform float angle, layer;
varying vec2 uv;
varying vec3 surfaceNormal, surfacePosition;
void main() {
  float c=cos(angle), s=sin(angle);
  vec3 p=position-vec3(289.,237.,0.);
  float x=p.x*c+p.z*s, z=p.z*c-p.x*s;
  if(layer<.5) { x=p.x; z=-350.; }
  gl_Position=vec4(x/289.,-p.y/237.,-z/400.,1.);
  uv=faceUV;
  float nx=normal.x, ny=normal.y, nz=dot(normal,vec2(10.537,-5.481))/38.;
  if(layer<2.5) { nx=0.; ny=0.; nz=layer<1.5?1.:-1.; }
  surfaceNormal=vec3(nx*c+nz*s,-ny,nz*c-nx*s);
  surfacePosition=vec3(x,-p.y,z)/289.;
}`,he=`
precision highp float;
varying vec2 uv;
varying vec3 surfaceNormal, surfacePosition;
uniform sampler2D artwork, faces;
uniform float angle, glass, dark, layer, attention, hasRipple;
uniform vec4 waves[4];
const vec2 size=vec2(578.,474.);
void main(){
  if(layer<.5){
    if(uv.y<437.) discard;
    float faceOn=abs(cos(angle));
    float widthFactor=mix(.92,1.,faceOn);
    vec2 shadow=vec2((uv.x-282.)/widthFactor+282.,uv.y);
    vec4 img=texture2D(artwork,shadow/size);
    img.a*=mix(.88,1.,faceOn);
    gl_FragColor=img;return;
  }
  vec4 paint=texture2D(faces,uv/size);
  float side=step(2.5,layer);
  if(side<.5 && paint.a<.08) discard;
  // Broad fixed softbox. The same light direction and specular lobe apply to
  // the two caps and all extruded faces, in world coordinates.
  vec3 n=normalize(surfaceNormal);
  vec3 l=normalize(vec3(-.70,.95,1.45)-surfacePosition*.40);
  vec3 h=normalize(l+vec3(0.,0.,1.));
  float diffuse=max(dot(n,l),0.);
  float sheen=pow(max(dot(n,h),0.),5.);
  float contrast=mix(.94,.86,dark);
  float highlight=sheen*mix(.16,.20,dark)*(1.-.18*attention);
  vec3 color=paint.rgb*(contrast+.065*diffuse)+highlight;
  float alpha=paint.a;
  if(side>.5){
    color=mix(vec3(.35,.37,.40),vec3(.73,.75,.78),diffuse)+highlight;
    alpha=1.;
  }
  float wave=0.;
  if(hasRipple>0.){
    for(int i=0;i<4;i++){
      float age=waves[i].z;
      if(age>=0. && age<1.){
        float d=distance(uv,waves[i].xy)-age*120.;
        wave+=waves[i].w*exp(-d*d/110.)*sin(d*.26)*(1.-age)*(1.-age);
      }
    }
    wave=clamp(wave,-.72,.72);
  }
  float rim=0.;
  if(side<.5 && (glass>0. || hasRipple>0.)){
    vec2 inset=vec2(2.,1.)/size;
    rim=texture2D(faces,uv/size+inset).a*texture2D(faces,uv/size-inset).a;
  }
  float coating=glass*rim*(1.-side);
  if(coating>.0){
    vec3 bent=texture2D(faces,(uv+vec2(3.,-2.)*wave)/size).rgb;
    color=mix(color,mix(bent,vec3(.55,.59,.63),.27)+highlight,coating*.8);
  }
  color+=wave*mix(.19,.14,dark)*mix(rim,.55,side);
  gl_FragColor=vec4(color,alpha*(1.-coating*mix(.46,.32,dark)));
}`;function ue(g){let p=[],u=[];function x(d,c,m,n=0,e=0){return[d+m*k[0],c+m*k[1],38*(.5-m),d,c,n,e]}for(let d of[0,0,1])for(let[c,m]of[[0,0],[578,0],[0,474],[0,474],[578,0],[578,474]])p.push(...x(c,m,d));for(let d of g){let c=d.getTotalLength(),m=Math.ceil(c/2),n=h=>{let s=d.getPointAtLength(c*h/m);return[s.x-968,s.y-295]},e=n(0);for(let h=1;h<=m;h++){let s=n(h),w=s[0]-e[0],r=s[1]-e[1],i=Math.hypot(w,r);if(i>1e-4){let l=[x(...e,0,r/i,-w/i),x(...s,0,r/i,-w/i),x(...e,1,r/i,-w/i),x(...s,1,r/i,-w/i)];for(let f of[0,1,2,2,1,3])p.push(...l[f]);u.push({a:e,dx:w,dy:r})}e=s}}return{vertices:new Float32Array(p),walls:u}}function me(g,p,u,x,d){let c=Math.cos(u),m=Math.sin(u),n=k[0]*c-38*m,e=k[1],h=i=>(i-578/2)*c+578/2+38*.5*m,s=-1/0,w=null;function r(i,l,f){let E=(.5-f)*38*c-(i+f*k[0]-289)*m;E>s&&(s=E,w=[i,l])}if(Math.abs(c)>1e-5)for(let i of[0,1]){let l=(g-h(0)-n*i)/c,f=p-e*i;l>=0&&l<578&&f>=0&&f<474&&x[(Math.floor(f)*578+Math.floor(l))*4+3]>120&&r(l,f,i)}for(let{a:i,dx:l,dy:f}of d){let E=p-i[1];if(E<Math.min(0,f)+e||E>Math.max(0,f))continue;let z=g-h(i[0]),M=l*c*e-f*n;if(Math.abs(M)<1e-6)continue;let A=(z*e-E*n)/M,_=(l*c*E-f*z)/M;A>=0&&A<=1&&_>=0&&_<=1&&r(i[0]+A*l,i[1]+A*f,_)}return w}async function ne(g){let p=URL.createObjectURL(new Blob([g],{type:"image/svg+xml"}));try{let u=new Image;return u.src=p,await u.decode(),u}finally{URL.revokeObjectURL(p)}}async function de(g){let p=await fetch(g);if(!p.ok)throw Error("Metal artwork unavailable");let u=new DOMParser().parseFromString(await p.text(),"image/svg+xml").documentElement;u.setAttribute("width",578*2),u.setAttribute("height",474*2);let x=u.outerHTML,d=[...u.querySelectorAll(":scope > path")];if(d.length!==35)throw Error("Unknown face layout");d.forEach((h,s)=>{s>=8&&s<=10||s>=32||h.remove()});let[c,m]=await Promise.all([ne(x),ne(u.outerHTML)]),n=document.createElement("canvas");n.width=578,n.height=474;let e=n.getContext("2d");return e.drawImage(m,0,0,578,474),{art:c,face:m,geometry:ue([d[8],d[32]]),alpha:e.getImageData(0,0,578,474).data}}async function ge(g,p,u){let{art:x,face:d,geometry:c,alpha:m}=await de(p);if(!g.isConnected)throw Error("Contact closed");let n=document.createElement("canvas");n.setAttribute("aria-hidden","true");let e=n.getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!0,powerPreference:"low-power"});if(!e)throw Error("WebGL unavailable");let h=[],s=0;function w(){cancelAnimationFrame(s);for(let r of h.splice(0).reverse())r();n.remove(),e.getExtension("WEBGL_lose_context")?.loseContext()}try{let ie=function(t,a){let o=n.getBoundingClientRect();return me((t-o.left)*578/o.width,(a-o.top)*474/o.height,S,m,c.walls)},j=function(t){if(t.pointerType==="touch")return;let a=t.clientX,o=t.clientY;v?.x===a&&v?.y===o||(Y=v?Math.hypot(a-v.x,o-v.y)/Math.max(8,t.timeStamp-v.at):0,v={x:a,y:o,at:t.timeStamp},G=!0)},K=function(t,a){P[R*4]=t[0],P[R*4+1]=t[1],P[R*4+3]=a,F[R]=y,R=(R+1)%F.length,O=y,I=v},re=function(){let t=G;if(G=!1,!v||!t&&(!b||y<V))return;V=y+1/60;let a=ie(v.x,v.y);if(!a){L??(L=y),y-L>=ce&&(b=!1);return}if(L=null,!t)return;if(!b){b=!0,y-O>=.1&&K(a,.6);return}let o=I?Math.hypot(v.x-I.x,v.y-I.y):1/0;y-O>=.1&&o>=16&&K(a,Math.min(.72,.32+Y*.2))},C=function(){b=!1,v=null,G=!1,L=null,I=null},J=function(){q=!!N?.matches(":hover, :focus-visible")},Q=function(){let t=!1;for(let a=0;a<F.length;a++){let o=(y-F[a])/le;P[a*4+2]=Math.min(1,o),t||(t=o<1)}t&&e.uniform4fv(A,P),e.uniform1f(_,t?1:0),e.uniform1f(E,S),e.uniform1f(z,D),e.uniform1f(oe,X),e.uniform1f(M,document.documentElement.dataset.theme==="dark"?1:0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1f(f,0),e.drawArrays(e.TRIANGLES,0,6),e.uniform1f(f,1),e.drawArrays(e.TRIANGLES,6,6),e.uniform1f(f,2),e.drawArrays(e.TRIANGLES,12,6),e.uniform1f(f,3),e.drawArrays(e.TRIANGLES,18,c.vertices.length/7-18)},Z=function(t){s=0;let a=B?Math.min((t-B)/1e3,.05):0;B=t;let o=Math.min(a,Math.max(0,y+a-.24));y+=a,S=(S+o*se*(1-.35*D))%(Math.PI*2),re(),D=Math.min(1,Math.max(0,D+(b?a/.2:-a/.32))),X=Math.min(1,Math.max(0,X+(q?a/.18:-a/.2))),Q(),s=requestAnimationFrame(Z)},$=function(){cancelAnimationFrame(s),s=0,B=0,W&&!document.hidden?s=requestAnimationFrame(Z):C()},ee=function(){let t=g.getBoundingClientRect(),a=Math.min(devicePixelRatio,2);n.width=Math.max(1,Math.round(t.width*a)),n.height=Math.max(1,Math.round(t.height*a)),e.viewport(0,0,n.width,n.height),Q()},T=function(t,a,o){t.addEventListener(a,o),h.push(()=>t.removeEventListener(a,o))},r=e.createProgram();h.push(()=>e.deleteProgram(r));for(let[t,a]of[[e.VERTEX_SHADER,fe],[e.FRAGMENT_SHADER,he]]){let o=e.createShader(t);e.shaderSource(o,a),e.compileShader(o),e.attachShader(r,o),e.deleteShader(o)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r));e.useProgram(r);let i=e.createBuffer();h.push(()=>e.deleteBuffer(i)),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,c.vertices,e.STATIC_DRAW);for(let[t,a,o]of[["position",3,0],["faceUV",2,3],["normal",2,5]]){let U=e.getAttribLocation(r,t);e.enableVertexAttribArray(U),e.vertexAttribPointer(U,a,e.FLOAT,!1,28,o*4)}e.enable(e.DEPTH_TEST);for(let[t,a,o]of[[0,x,"artwork"],[1,d,"faces"]]){let U=e.createTexture();h.push(()=>e.deleteTexture(U)),e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,U);for(let H of[e.TEXTURE_MAG_FILTER,e.TEXTURE_MIN_FILTER])e.texParameteri(e.TEXTURE_2D,H,e.LINEAR);for(let H of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,H,e.CLAMP_TO_EDGE);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),e.uniform1i(e.getUniformLocation(r,o),t)}let l=t=>e.getUniformLocation(r,t),f=l("layer"),E=l("angle"),z=l("glass"),M=l("dark"),A=l("waves[0]"),_=l("hasRipple"),oe=l("attention"),P=new Float32Array(16),F=new Float64Array(4).fill(-1/0),N=g.closest(".contact")?.querySelector(".email-cta"),R=0,y=0,S=0,D=0,B=0,W=!1,v=null,G=!1,b=!1,L=null,V=0,I=null,O=-1/0,Y=0,X=0,q=!1;g.append(n),ee();let te=new IntersectionObserver(([t])=>{W=t.isIntersecting,$()});te.observe(g),h.push(()=>te.disconnect());let ae=new ResizeObserver(ee);if(ae.observe(g),h.push(()=>ae.disconnect()),T(document,"visibilitychange",$),T(n,"pointerenter",j),T(n,"pointermove",j),T(n,"pointerleave",C),T(n,"pointercancel",C),T(n,"webglcontextlost",u),N){for(let t of["pointerenter","pointerleave","focus","blur"])T(N,t,J);J()}return{dispose:w}}catch(r){throw w(),r}}export{ge as createMetal};
