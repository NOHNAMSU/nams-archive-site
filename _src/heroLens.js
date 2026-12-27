const fragment = `precision highp float;
varying vec2 uv;
uniform sampler2D typeMap;
uniform vec2 center,shift;
uniform float radius, dark, halfWindow, strength;
float bell(float d,float w) {return exp(-d*d/(w*w));}
float sat(float k) {return clamp(k,0.,1.);}
vec2 letters(vec2 p) {
  vec2 v=(p-vec2(90.,459.))/vec2(1740.,134.);
  return texture2D(typeMap,v).rg * step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);
}
void main(){
  vec2 q=(uv-.5)*2.48;
  vec2 dir=q/max(.0001,length(q));
  vec3 paper=mix(vec3(1.),vec3(.07843,.08235,.09412),dark);
  vec3 ink=mix(vec3(0.),vec3(.953,.949,.937),dark);
  float d=length(q), edge=1.-d;
  float key=dot(dir,normalize(vec2(-.47,-.88)+shift*.16));
  float shadow=length(q-vec2(.018,.065))-1.;
  float a=.072*bell(shadow,.062)+.036*bell(shadow,.15);
  if(edge<-.006) {
    gl_FragColor=vec4(mix(vec3(.04,.056,.09),vec3(0.),dark),a*strength);
    return;
  }
  // Convex center and a rolled lip. The rays return to the original path at the rim.
  float curve=.157*(1.-smoothstep(.08,1.,d));
  float lip=bell(edge-.056,.033)*.046;
  vec2 mapped=center+q*radius*(1.-curve+lip);
  vec2 g=vec2(.30,.30)*radius/152.;
  vec2 glyph=(letters(mapped+g)+letters(mapped-g)+letters(mapped+vec2(-g.x,g.y))+letters(mapped+vec2(g.x,-g.y)))*.25;
  // Red holds the solid letters, green the original 1.5-unit stroke.
  float outline=halfWindow>0. ? 1.-smoothstep(halfWindow-.5,halfWindow+.5,abs(q.x*radius)) : 0.;
  float coverage=mix(min(1.,glyph.r+glyph.g),glyph.g,outline);
  vec3 col=mix(paper,ink,coverage);
  // Soft studio reflections, polished edge, and a thin silver bevel.
  float broad=bell(q.x*.61+q.y*.796+.61+shift.x*.07,.28);
  float shade=pow(d,3.)*(.04+.015*key)+.025*broad;
  col*=1.-shade*(1.-dark*.52);
  col+=vec3(.89,.939,1.)*(.016+.067*broad+.04*pow(d,4.))*(.43+dark*.57);
  float fres=pow(d,12.);
  float gleam=smoothstep(.12,.99,abs(key));
  float rail=bell(edge-.026,.016);
  col=mix(col,vec3(.07,.092,.12),sat(.16*fres+.21*rail)*(1.-dark*.48));
  float hi=bell(edge-.009,.0065)*(.28+.69*gleam)
         +bell(edge-.045,.024)*(.08+.69*pow(gleam,5.))
         +bell(edge-.085,.047)*(.035+.16*pow(max(0.,key),4.));
  float strip=bell(edge-.067-.018*dir.x,.006)*smoothstep(.56,.98,key);
  col=mix(col,vec3(.979,.988,1.),sat(hi+strip*.55));
  col+=vec3(.6,.755,.98)*.12*bell(edge-.055,.021)*pow(max(0.,-key),7.);
  float rim=smoothstep(-.005,.004,edge);
  gl_FragColor=vec4(mix(vec3(.035),col,rim),strength*mix(a,1.,rim));
}`;

// Reuse a single two-channel texture. Only the moving lens is rendered by WebGL.
export function createLens(canvas, paths) {
  const gl = canvas.getContext('webgl', {antialias:false, premultipliedAlpha:false});
  if (!gl) return null;
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  function dispose() {
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  }
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  try {
    compile(gl.VERTEX_SHADER, `
      attribute vec2 point;
      varying vec2 uv;
      void main() {
        gl_Position=vec4(point,0.,1.);
        uv=vec2(.5+.5*point.x,.5-.5*point.y);
      }`);
    compile(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error('Lens unavailable');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program,'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);

    const mask = document.createElement('canvas');
    const factor = gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 3480 ? 2 : 1;
    mask.width = 1740*factor;
    mask.height = 134*factor;
    const ctx = mask.getContext('2d');
    ctx.fillStyle = 'black';
    ctx.fillRect(0,0,mask.width,mask.height);
    ctx.setTransform(factor,0,0,factor,-90*factor,-459*factor);
    ctx.fillStyle = '#f00';
    ctx.fill(paths);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#0f0';
    ctx.stroke(paths);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
    for (const key of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER]) gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);
    if (gl.getError() !== gl.NO_ERROR) throw Error('Lens texture unavailable');
  } catch {
    dispose();
    return null;
  }
  const at = name=>gl.getUniformLocation(program,name);
  const center=at('center'), radius=at('radius'), shift=at('shift');
  const strength=at('strength'), theme=at('dark'), halfWindow=at('halfWindow');
  return {
    dispose,
    draw(x,y,r,rect,opacity,tiltX,tiltY,width,dark) {
      const scale = rect.width/1740;
      const size = r*2.48;
      const pixels = Math.round(size*Math.min(2,devicePixelRatio));
      if (canvas.width !== pixels) {
        canvas.width = canvas.height = pixels;
        gl.viewport(0,0,pixels,pixels);
      }
      canvas.style.width = canvas.style.height = size+'px';
      canvas.style.transform = 'translate3d('+Math.round(x-size/2)+'px,'+Math.round(y-size/2)+'px,0)';
      gl.uniform2f(center,90+(x-rect.left)/scale,459+(y-rect.top)/scale);
      gl.uniform2f(shift,tiltX,tiltY);
      gl.uniform1f(radius,r/scale);
      gl.uniform1f(theme,dark?1:0);
      gl.uniform1f(halfWindow,width/2);
      gl.uniform1f(strength,opacity);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
  };
}
