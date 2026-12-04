import React, {useEffect, useState} from 'react';

export function useLocale() {
  const [locale, setLocale] = useState('ko');
  useEffect(() => {
    const sync = () => setLocale(window.NamsLocale.get());
    sync();
    window.addEventListener('nams:localechange', sync);
    return () => window.removeEventListener('nams:localechange', sync);
  }, []);
  return {locale};
}
export const links = {
  email: 'mailto:jujono2@gmail.com',
  phone: 'tel:+821051778426',
  behance: 'https://www.behance.net/sunam3',
  instagram: 'https://www.instagram.com/beginnerboy.design/',
};
export function Settings({locale}) {
  const [theme,setTheme]=useState('light');
  useEffect(()=>{
    const sync=()=>setTheme(window.NamsTheme.get());
    sync();
    window.addEventListener('nams:themechange',sync);
    return ()=>window.removeEventListener('nams:themechange',sync);
  },[]);
  return <div className="settings">
    <select aria-label={{ko:'언어 선택',en:'Choose language',ja:'言語を選択'}[locale]} value={locale} onChange={e=>window.NamsLocale.set(e.target.value)}>
      <option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option>
    </select>
    <button type="button" aria-label={{ko:'다크 모드',en:'Dark mode',ja:'ダークモード'}[locale]} aria-pressed={theme==='dark'} onClick={e=>window.NamsTheme.set(theme==='dark'?'light':'dark',e)}><span aria-hidden="true">◩</span></button>
  </div>;
}
