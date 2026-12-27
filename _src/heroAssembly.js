// The exported CODER path includes the ampersand. Isolate it by its
// whitespace, keeping the three source shapes at their original coordinates.
export function prepareAssembly(canvas, path, rect) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const ratio = Math.min(devicePixelRatio,2);
  canvas.width = Math.ceil(rect.width*ratio);
  canvas.height = Math.ceil(rect.height*ratio);
  Object.assign(canvas.style,{
    transform:'translate('+rect.left+'px,'+rect.top+'px)',
    width:rect.width+'px',height:rect.height+'px'
  });
  const sx=canvas.width/1740, sy=canvas.height/134;
  const ease = t=>1-(1-Math.min(1,Math.max(0,t)))**4;
  ctx.setTransform(sx,0,0,sy,-90*sx,-459*sy);
  return (ms,dark)=>{
    ctx.clearRect(88,457,1744,138);
    ctx.fillStyle=ctx.strokeStyle=dark?'#f3f2ef':'#000';
    ctx.lineWidth=1.35;
    const progress=ease(ms/285);
    ctx.save();
    ctx.translate(1096,526);
    ctx.scale(.8+.2*progress,.8+.2*progress);
    ctx.translate(-1096,-526);
    ctx.beginPath();
    ctx.rect(1002,457,174,138);
    ctx.clip();
    ctx.globalAlpha=progress;
    ctx.stroke(path);
    ctx.globalAlpha=ease((ms-36)/220);
    ctx.fill(path);
    ctx.restore();

    for (const side of [-1,1]) {
      const inner=side<0?1002:1176;
      for (let i=0;i<5;i++) {
        const j=side<0?i:4-i;
        const elapsed=ms-70-j*33;
        if (elapsed<0) continue;
        // Align band boundaries to physical pixels to avoid seams.
        const y0=459+Math.round(i*canvas.height/5)/sy;
        const y1=459+Math.round((i+1)*canvas.height/5)/sy;
        const extent=(side<0?916:659)*ease(elapsed/462);
        ctx.save();
        ctx.beginPath();
        ctx.rect(side<0?inner-extent:inner,y0,extent,y1-y0);
        ctx.clip();
        ctx.translate(side*(1-ease(elapsed/598))*(165-j*16),0);
        // Keep the ampersand out of the moving bands.
        ctx.beginPath();
        ctx.rect(side<0?86:1176,457,side<0?916:659,138);
        ctx.clip();
        ctx.globalAlpha=Math.min(1,elapsed/115);
        ctx.fill(path);
        ctx.restore();
      }
    }
  };
}
