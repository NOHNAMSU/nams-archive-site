import {useLayoutEffect, useState} from 'react';
export function useWorkSelection() {
  const [query,setQuery]=useState({category:'all',order:'latest',ready:false});
  useLayoutEffect(()=>{
    function sync() {
      const params=new URLSearchParams(location.search);
      setQuery({category:params.get('category') || 'all',order:params.get('order')==='original'?'original':'latest',ready:true});
    }
    sync();
    window.addEventListener('popstate',sync);
    return ()=>window.removeEventListener('popstate',sync);
  },[]);
  function change(key:'order'|'category', value:string) {
    const url=new URL(location.href);
    if (value==='all'||value==='latest') url.searchParams.delete(key);
    else url.searchParams.set(key,value);
    if(url.href!==location.href) history.pushState(null,'',url);
    setQuery(prev=>({...prev,[key]:value}));
  }
  return {...query,change};
}
