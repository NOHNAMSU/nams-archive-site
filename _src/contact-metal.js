// The SVG supplies the artwork and the exact two face outlines. A strip
// between each outline and its offset rear contour gives the N a solid edge.
const width = 578, height = 474, depth = 38;
const backOffset = [10.537, -5.481];
const turnSpeed = Math.PI / 4;
const edgeGrace = .12;
const rippleLifetime = .55;
const vertex = `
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
}`;
const fragment = `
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
}`;

function makeGeometry(paths) {
  const data=[], walls=[];
  // Each vertex carries its surface-local drawing coordinate for ripple anchoring.
  function vertexAt(u,v,back,nx=0,ny=0){
    return [u+back*backOffset[0],v+back*backOffset[1],depth*(.5-back),u,v,nx,ny];
  }
  for(const back of [0,0,1]){
    for(const [u,v] of [[0,0],[width,0],[0,height],[0,height],[width,0],[width,height]])
      data.push(...vertexAt(u,v,back));
  }
  for(const path of paths){
    const length=path.getTotalLength(), count=Math.ceil(length/2);
    const point=i=>{const p=path.getPointAtLength(length*i/count);return [p.x-968,p.y-295]};
    let a=point(0);
    for(let i=1;i<=count;i++){
      const b=point(i), dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
      if(len>.0001){
        const vertices=[vertexAt(...a,0,dy/len,-dx/len),vertexAt(...b,0,dy/len,-dx/len),
          vertexAt(...a,1,dy/len,-dx/len),vertexAt(...b,1,dy/len,-dx/len)];
        for(const k of [0,1,2,2,1,3]) data.push(...vertices[k]);
        walls.push({a,dx,dy});
      }
      a=b;
    }
  }
  return {vertices:new Float32Array(data),walls};
}

// Intersect the same projected caps and extruded contours used for drawing.
// A screen point on a wall gives a 2x2 linear system for edge and depth fractions.
function pick(x,y,angle,alpha,walls) {
  const c=Math.cos(angle), s=Math.sin(angle);
  const sideX=backOffset[0]*c-depth*s,sideY=backOffset[1];
  const screenX=u=>(u-width/2)*c+width/2+depth*.5*s;
  let closest=-Infinity,point=null;
  function accept(u,v,t){
    const z=(.5-t)*depth*c-(u+t*backOffset[0]-width/2)*s;
    if(z>closest){closest=z;point=[u,v];}
  }
  if(Math.abs(c)>.00001){
    for(const t of [0,1]){
      const u=(x-screenX(0)-sideX*t)/c,v=y-sideY*t;
      if(u>=0&&u<width&&v>=0&&v<height&&alpha[(Math.floor(v)*width+Math.floor(u))*4+3]>120)accept(u,v,t);
    }
  }
  for(const {a,dx,dy} of walls){
    const py=y-a[1];
    if(py<Math.min(0,dy)+sideY || py>Math.max(0,dy)) continue;
    const px=x-screenX(a[0]), det=dx*c*sideY-dy*sideX;
    if(Math.abs(det)<.000001)continue;
    const f=(px*sideY-py*sideX)/det,t=(dx*c*py-dy*px)/det;
    if(f>=0 && f<=1 && t>=0 && t<=1)accept(a[0]+f*dx,a[1]+f*dy,t);
  }
  return point;
}
async function picture(source) {
  const url = URL.createObjectURL(new Blob([source], {type:'image/svg+xml'}));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally { URL.revokeObjectURL(url); }
}

async function readArtwork(url) {
  const response = await fetch(url);
  if (!response.ok) throw Error('Metal artwork unavailable');
  const svg = new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement;
  svg.setAttribute('width',width*2);
  svg.setAttribute('height',height*2);
  const full = svg.outerHTML;
  const paths = [...svg.querySelectorAll(':scope > path')];
  if (paths.length !== 35) throw Error('Unknown face layout');
  // The two front faces each have a base gradient and two highlight coats.
  paths.forEach((p,i) => { if (!(i>=8 && i<=10 || i>=32)) p.remove(); });
  const [art,face] = await Promise.all([picture(full),picture(svg.outerHTML)]);
  const mask = document.createElement('canvas');
  mask.width=width; mask.height=height;
  const ctx=mask.getContext('2d');
  ctx.drawImage(face,0,0,width,height);
  return {art,face,geometry:makeGeometry([paths[8],paths[32]]),alpha:ctx.getImageData(0,0,width,height).data};
}

export async function createMetal(holder, url, fallback) {
  const {art,face,geometry,alpha}=await readArtwork(url);
  if (!holder.isConnected) throw Error('Contact closed');
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:true,powerPreference:'low-power'});
  if (!gl) throw Error('WebGL unavailable');
  const cleanup=[];
  let frame=0;
  function dispose() {
    cancelAnimationFrame(frame);
    for (const release of cleanup.splice(0).reverse()) release();
    canvas.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  try {
    const program=gl.createProgram();
    cleanup.push(()=>gl.deleteProgram(program));
    for (const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source); gl.compileShader(shader);
      gl.attachShader(program,shader); gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const buffer=gl.createBuffer();
    cleanup.push(()=>gl.deleteBuffer(buffer));
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,geometry.vertices,gl.STATIC_DRAW);
    for(const [name,n,offset] of [['position',3,0],['faceUV',2,3],['normal',2,5]]){
      const location=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,n,gl.FLOAT,false,28,offset*4);
    }
    gl.enable(gl.DEPTH_TEST);
    for (const [unit,img,name] of [[0,art,'artwork'],[1,face,'faces']]) {
      const tex=gl.createTexture();
      cleanup.push(()=>gl.deleteTexture(tex));
      gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,tex);
      for (const key of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER]) gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
      for (const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.uniform1i(gl.getUniformLocation(program,name),unit);
    }
    const uniform=name=>gl.getUniformLocation(program,name);
    const layer=uniform('layer'), rotation=uniform('angle'), material=uniform('glass'), theme=uniform('dark');
    const impulses=uniform('waves[0]'), hasRipple=uniform('hasRipple'), attention=uniform('attention');
    const waves=new Float32Array(16);
    const births=new Float64Array(4).fill(-Infinity);
    const email=holder.closest('.contact')?.querySelector('.email-cta');
    let slot=0,time=0,angle=0,glass=0,last=0,visible=false;
    let pointer=null, inputPending=false, hovering=false, missedAt=null, nextPick=0;
    let lastEmission=null, lastWave=-Infinity, speed=0, emailAttention=0, emailActive=false;

    function hit(clientX,clientY) {
      const rect=canvas.getBoundingClientRect();
      return pick((clientX-rect.left)*width/rect.width,(clientY-rect.top)*height/rect.height,angle,alpha,geometry.walls);
    }

    function move(e) {
      if(e.pointerType==='touch') return;
      const x=e.clientX,y=e.clientY;
      if(pointer?.x===x && pointer?.y===y) return;
      speed=pointer ? Math.hypot(x-pointer.x,y-pointer.y)/Math.max(8,e.timeStamp-pointer.at) : 0;
      pointer={x,y,at:e.timeStamp};
      inputPending=true;
    }

    function emit(point,strength) {
      waves[slot*4]=point[0];
      waves[slot*4+1]=point[1];
      waves[slot*4+3]=strength;
      births[slot]=time;
      slot=(slot+1)%births.length;
      lastWave=time;
      lastEmission=pointer;
    }

    function updateHover() {
      const moved=inputPending;
      inputPending=false;
      if(!pointer || (!moved && (!hovering || time<nextPick))) return;
      nextPick=time+1/60;
      const point=hit(pointer.x,pointer.y);
      if(!point){
        missedAt ??= time;
        if(time-missedAt>=edgeGrace) hovering=false;
        return;
      }
      missedAt=null;
      // Rotation may preserve or end a hover. Only real pointer input can
      // start it again, even if the metal later passes under the cursor.
      if(!moved) return;
      if(!hovering){
        hovering=true;
        if(time-lastWave>=.10) emit(point,.60);
        return;
      }
      const distance=lastEmission ? Math.hypot(pointer.x-lastEmission.x,pointer.y-lastEmission.y) : Infinity;
      if(time-lastWave>=.10 && distance>=16) emit(point,Math.min(.72,.32+speed*.20));
    }

    function leave(){
      hovering=false;
      pointer=null;
      inputPending=false;
      missedAt=null;
      lastEmission=null;
    }

    function syncEmail(){
      emailActive=!!email?.matches(':hover, :focus-visible');
    }

    function draw(){
      let waveActive=false;
      for(let i=0;i<births.length;i++){
        const age=(time-births[i])/rippleLifetime;
        waves[i*4+2]=Math.min(1,age);
        waveActive ||= age<1;
      }
      if(waveActive) gl.uniform4fv(impulses,waves);
      gl.uniform1f(hasRipple,waveActive?1:0);
      gl.uniform1f(rotation,angle);
      gl.uniform1f(material,glass);
      gl.uniform1f(attention,emailAttention);
      gl.uniform1f(theme,document.documentElement.dataset.theme==='dark'?1:0);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(layer,0); gl.drawArrays(gl.TRIANGLES,0,6);
      gl.uniform1f(layer,1); gl.drawArrays(gl.TRIANGLES,6,6);
      gl.uniform1f(layer,2); gl.drawArrays(gl.TRIANGLES,12,6);
      gl.uniform1f(layer,3); gl.drawArrays(gl.TRIANGLES,18,geometry.vertices.length/7-18);
    }
    function tick(now){
      frame=0;
      const dt=last?Math.min((now-last)/1000,.05):0;
      last=now;
      const rotationTime=Math.min(dt,Math.max(0,time+dt-.24));
      time+=dt;
      angle=(angle+rotationTime*turnSpeed*(1-.35*glass))%(Math.PI*2);
      updateHover();
      glass=Math.min(1,Math.max(0,glass+(hovering?dt/.20:-dt/.32)));
      emailAttention=Math.min(1,Math.max(0,emailAttention+(emailActive?dt/.18:-dt/.20)));
      draw(); frame=requestAnimationFrame(tick);
    }
    function schedule(){
      cancelAnimationFrame(frame); frame=0; last=0;
      if(visible && !document.hidden) frame=requestAnimationFrame(tick);
      else leave();
    }
    function resize(){
      const box=holder.getBoundingClientRect(), ratio=Math.min(devicePixelRatio,2);
      canvas.width=Math.max(1,Math.round(box.width*ratio)); canvas.height=Math.max(1,Math.round(box.height*ratio));
      gl.viewport(0,0,canvas.width,canvas.height); draw();
    }
    function listen(target,event,fn){
      target.addEventListener(event,fn); cleanup.push(()=>target.removeEventListener(event,fn));
    }
    holder.append(canvas);
    resize();
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; schedule();});
    observer.observe(holder); cleanup.push(()=>observer.disconnect());
    const ro=new ResizeObserver(resize);ro.observe(holder);cleanup.push(()=>ro.disconnect());
    listen(document,'visibilitychange',schedule);
    listen(canvas,'pointerenter',move);listen(canvas,'pointermove',move);listen(canvas,'pointerleave',leave);
    listen(canvas,'pointercancel',leave);listen(canvas,'webglcontextlost',fallback);
    if(email){
      for(const event of ['pointerenter','pointerleave','focus','blur']) listen(email,event,syncEmail);
      syncEmail();
    }
    return {dispose};
  } catch(error){dispose();throw error;}
}
