import {desktopMotion} from './desktop';

export function selectedCover(link:HTMLAnchorElement|null, slug:string) {
  if (!link?.isConnected || link.hash !== '#project='+slug || !matchMedia(desktopMotion).matches) return;
  const image = link.parentElement?.querySelector<HTMLImageElement>('.nams-work-card__media img');
  if (!image?.naturalWidth) return;
  const box = image.getBoundingClientRect();
  if (box.bottom > 0 && box.top < innerHeight && box.width > 0) return image;
}

// Clip the dialog instead of scaling its text. The temporary cover uses object-fit
// at every aspect ratio, even when the user reverses the animation with Back.
export function expandCover(panel:HTMLDialogElement, image:HTMLImageElement, closing:boolean, finish:()=>void) {
  const archive = document.getElementById('archive')!;
  const rect = image.getBoundingClientRect();
  const radius = getComputedStyle(image.parentElement!).borderTopLeftRadius;
  const w = panel.offsetWidth, h = panel.offsetHeight;
  const card = 'inset('+rect.top+'px '+(w-rect.right)+'px '+(h-rect.bottom)+'px '+rect.left+'px round '+radius+')';
  const full = 'inset(0px 0px 0px 0px round 0px)';
  const layer = document.createElement('img');
  layer.alt = '';
  layer.className = 'showcase-transition';
  layer.src = image.currentSrc;
  panel.append(layer);
  panel.style.transform = 'none';
  archive.dataset.showcase = closing ? 'contract' : 'expand';
  const duration = closing ? 480 : 640;
  const timing = {duration, easing:'cubic-bezier(.22,1,.36,1)', fill:'both' as const};
  const from = panel.style.clipPath || (closing ? full : card);
  const to = closing ? card : full;
  const mask = panel.animate([{clipPath:from},{clipPath:to}], timing);
  const small = {left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'};
  const large = {left:'0px',top:'0px',width:w+'px',height:h+'px'};
  const start = panel.dataset.coverFrame ? JSON.parse(panel.dataset.coverFrame) : null;
  const bounds = layer.animate([start?.bounds ?? (closing ? large : small),closing ? small : large], timing);
  const fade = layer.animate([{opacity:start?.opacity ?? (closing ? 0 : 1)}, {opacity:closing ? 1 : 0}], {
    duration:200, delay:closing || start ? 0 : duration-200, fill:'both', easing:'ease-in-out'
  });
  let done = false;
  const clean = () => {
    mask.onfinish = null;
    mask.cancel(); bounds.cancel(); fade.cancel();
    layer.remove();
  };
  mask.onfinish = () => {
    done = true;
    panel.style.clipPath = closing ? card : '';
    delete panel.dataset.coverFrame;
    clean();
    finish();
  };
  return () => {
    if (done) return;
    if (panel.isConnected) {
      const {left,top,width,height,opacity} = getComputedStyle(layer);
      panel.dataset.coverFrame = JSON.stringify({bounds:{left,top,width,height},opacity});
      panel.style.clipPath = getComputedStyle(panel).clipPath;
    }
    clean();
  };
}
