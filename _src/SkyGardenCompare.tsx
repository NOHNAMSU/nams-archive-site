import {useState, type CSSProperties} from 'react';
import type {ImageComparison} from './showcases';

export function SkyGardenCompare({comparison, locale, enabled}: {
  comparison: ImageComparison; locale: string; enabled: boolean;
}) {
  const [split, setSplit] = useState(50);
  const [failed, setFailed] = useState({day:false, night:false});
  const [attempt, setAttempt] = useState(0);
  const en = locale === 'en';
  const title = en ? 'Crystal Plaza: day and night' : '크리스털 광장 낮·밤 비교';
  const canCompare = !failed.day && !failed.night;
  const images = [
    {key:'night',label:en ? 'Night' : '밤', url:comparison.night},
    {key:'day',label:en ? 'Day' : '낮', url:comparison.day},
  ] as const;

  return <figure className="plaza-compare" aria-label={title}>
    <div className="plaza-compare__view" style={{'--plaza-split':split+'%'} as CSSProperties}>
      {images.map(({key,label,url}) => !failed[key] && <img key={key} className={'plaza-compare__'+key}
        data-clipped={key === 'day' && canCompare} src={url+(attempt ? '?retry='+attempt : '')}
        width={2160} height={1350} loading="lazy" decoding="async" draggable={false}
        aria-hidden={canCompare || undefined} alt={canCompare ? '' : title+' · '+label}
        onError={()=>setFailed(previous=>({...previous,[key]:true}))}/>)}
      {canCompare && <>
        <span className="plaza-compare__label plaza-compare__label--day" aria-hidden="true">{images[1].label}</span>
        <span className="plaza-compare__label plaza-compare__label--night" aria-hidden="true">{images[0].label}</span>
        <span className="plaza-compare__divider" aria-hidden="true"><span>↔</span></span>
        <input className="plaza-compare__input" type="range" min={0} max={100} step={1}
          value={split} disabled={!enabled} aria-label={title}
          aria-valuetext={en ? `Day ${split}%, night ${100-split}%` : `낮 ${split}%, 밤 ${100-split}%`}
          onChange={event=>setSplit(event.currentTarget.valueAsNumber)}/>
      </>}
      {!canCompare && <div className="plaza-compare__error">
        <span role="status">{en ? 'One or more views could not load.' : '비교 이미지를 모두 불러오지 못했습니다.'}</span>
        <button type="button" disabled={!enabled} onClick={()=>{
          setAttempt(previous=>previous+1);
          setFailed({day:false,night:false});
        }}>{en ? 'Retry' : '다시 시도'}</button>
      </div>}
    </div>
  </figure>;
}
