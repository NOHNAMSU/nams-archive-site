import {useEffect, useState} from 'react';

export const desktopMotion = '(width > 1100px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)';

export function useDesktopMotion() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = matchMedia(desktopMotion);
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  return enabled;
}
