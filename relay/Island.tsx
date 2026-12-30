import {Fragment,useEffect,useRef,useState} from 'react'
import {tr,type Lang,type Track} from './catalog'

function Rock({x,y,s=1}:{x:number,y:number,s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path fill="#10243d" d="M-78 0 0-38 78 0 67 39 47 48 32 72 11 64 -5 87 -23 60 -47 59 -53 37 -70 28Z"/>
    <path fill="#37516d" d="M-78 0 0 32 -5 87 -23 60 -47 59 -53 37 -70 28Z"/>
    <path fill="#27445c" d="M-78 0 -61 8 -53 37 -70 28ZM-43 16 -22 27 -23 60 -39 49ZM-18 27 -6 36 -5 87Z"/>
    <path fill="#1b3453" d="M9 31 24 26 19 52 11 64ZM42 21 57 10 47 48 32 72ZM67 5 78 0 67 39 56 42Z"/>
    <path fill="#1c635c" d="M-78 0 0-38 78 0 75 9 0 45 -76 9Z"/>
    <path fill="url(#grass)" stroke="#69d0ac" strokeWidth="1.25" d="M-78 0 0-38 78 0 0 37Z"/>
    <path fill="#54ae92" opacity=".55" d="M-77 0 0 37 -21 18 -31 16 -33 11 -49 11ZM0-37 33-20 16-21Z"/>
    {[-53,-19,43].map((i,j)=><path key={i} fill="#53ddb0" d={`M${i} ${36-Math.abs(i)*.45}l6 2 -4 ${10+j*3}z`}/>)}
  </g>
}
function Tree({x,y,s}:{x:number,y:number,s:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse fill="#0c323a" rx="13" ry="4"/>
    <path stroke="#614a40" strokeWidth="5" d="M0 0v-16"/>
    <path fill="#19726b" d="M-16-7 -7-24 -12-23 -5-36 -9-35 0-56 11-33 6-34 14-20 9-21 17-7 0-3Z"/>
    <path fill="#69e8b5" d="M-16-7 -7-24 -12-23 -5-36 -9-35 0-56 1-38 -3-34 1-35 -3-23 -8-18 -2-20 -4-10Z"/>
    <path fill="#134350" d="M0-56 11-33 6-34 14-20 9-21 17-7 0-3 6-13 2-14 5-25 1-23 4-34Z"/>
  </g>
}
export function Hero({ops}:{ops:boolean}){
  return <g transform="translate(0 -7)">
    <ellipse rx="24" ry="7" fill="#103740"/>
    <path fill="#16273b" d="M-14-18h29L13 0H3L0-9 -3 0H-15Z"/>
    <path fill={ops?'#c75b36':'#415dd2'} d="M-12-39Q-22-30-24-1L-7-10 3-7 19-12 11-40Z"/>
    <path fill={ops?'#eb8541':'#78a7ff'} d="M-11-35 -20-7 -12-12 -3-10 0-34Z"/>
    <path fill="#ffc85a" d="M-12-36 14-32 11-26 8-29 -5-30Z"/>
    <path fill={ops?'#e0763e':'#4d73ee'} d="M-19-32Q-27-65 -3-68Q21-69 19-36L5-30Z"/>
    <ellipse fill="#0d2136" rx="15" ry="13" cx="3" cy="-45"/>
    <path stroke="#fff8c6" strokeWidth="3.2" strokeLinecap="round" d="M2-46v4m10-4v4"/>
    {ops?<g stroke="#ffc961" strokeWidth="3" fill="none"><path d="M18-48Q46-26 18-4M-26-54l23 37M-19-54l-8-2 2 9"/><path stroke="#fff" strokeWidth="1" d="M18-48V-4"/></g>:
      <g><path fill="#5173da" stroke="#90c3ff" d="M-30-53 -15-62 -4-84 18-92 10-77 18-61 28-53Q-2-47-30-53Z"/>
      <path fill="#8cc2ff" d="M-17-59 -4-84 18-92 1-80 -6-59Z"/>
      <path fill="#ffbb55" d="M-17-59 17-59 20-54 -22-54Z"/>
      <path stroke="#ffd18f" strokeWidth="3" d="M23 0l6-59"/>
      <path fill="#98fff0" stroke="#29c9c0" strokeWidth="2" d="M29-75 36-65 29-55 22-65Z"/></g>}
  </g>
}
function Tower({ops}:{ops:boolean}){
  return <g>
    <ellipse fill="#17354d" rx="40" ry="14"/>
    {[0,1,2].map(i=><g key={i} transform={`translate(0 ${-17*i})`}>
      <path fill="#294677" stroke="#6c99d9" d="M-31-21 31-21 31-2 0 12 -31-2Z"/>
      <path fill="#557bbc" d="M-30-20 0-10V11L-30-3Z"/>
      <path fill="#93c8ff" stroke="#c0e7ff" d="M-31-21 0-34 31-21 0-7Z"/>
      <path stroke="#82ffdd" strokeWidth="3" d="M7 0 23-7"/>
      <path stroke="#ffc263" strokeWidth="3" d="M-22-6 -18-4"/>
    </g>)}
    <path fill="#365d9d" d="M-16-55 0-62 16-55 0-48Z"/>
    {ops?<path fill="none" stroke="#ffd781" strokeWidth="3" d="M0-55v-14m-5-3q5-4 10 0m-16-6q10-9 22 0"/>:
      <g className="float"><path fill="#ffd687" d="M0-98 13-77 0-64 -13-77Z"/><path fill="#f99340" d="M0-98 13-77 0-64Z"/></g>}
  </g>
}
export function Island({track,stage,labels,failed,running}:{track:Track,stage:number,labels:string[],failed:boolean,running:boolean}){
  const [open,setOpen]=useState<number|null>(null)
  const [preview,setPreview]=useState<number|null>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const ops=track==='ops'
  const clr=failed?'#ff8c77':ops?'#ffc473':'#63ffd5'
  const [lang,setLang]=useState<Lang>(()=>{
    const value=document.documentElement.lang||new URLSearchParams(location.search).get('lang')||'en'
    return value==='uk'?'ua':value==='fr'?'fr':'en'
  })
  const tx=(en:string,ua:string,fr:string)=>tr(lang,`${en}|${ua}|${fr}`)
  const details=ops?[
    tx('Client and bot requests arrive in waves. Read the peak load and identify what must be filtered or handled.','Запити клієнтів і ботів надходять хвилями. Оціни пікове навантаження й визнач, що потрібно відфільтрувати або обслужити.','Les requêtes des clients et des robots arrivent par vagues. Repère le pic et ce qui doit être filtré ou traité.'),
    tx('The load balancer decides where requests go. Caching and routing affect capacity, queue length and loss.','Балансувальник вирішує, куди спрямувати запити. Кешування й маршрутизація впливають на пропускну здатність, чергу та втрати.','Le répartiteur choisit où envoyer les requêtes. Le cache et le routage influencent la capacité, la file et les pertes.'),
    tx('Replicas process the routed traffic. Choose enough capacity without exceeding the scenario cost and scaling limits.','Репліки обробляють спрямований трафік. Забезпеч достатню потужність, не перевищивши бюджет і межі масштабування.','Les réplicas traitent le trafic routé. Prévois assez de capacité sans dépasser le coût ni les limites de mise à l’échelle.')
  ]:[
    tx('Raw events arrive here. Inspect keys, timestamps, missing values and duplicates before transforming them.','Сюди надходять сирі події. Перевір ключі, часові мітки, пропуски й дублікати перед обробкою.','Les événements bruts arrivent ici. Vérifie les clés, les dates, les valeurs manquantes et les doublons avant le traitement.'),
    tx('Filter, join, rank or aggregate records. The order of operations changes the output and can change its cost.','Фільтруй, об’єднуй, ранжуй або агрегуй записи. Порядок операцій впливає на результат і вартість.','Filtre, joins, classe ou agrège les lignes. L’ordre des opérations change le résultat et peut modifier son coût.'),
    tx('Check the final schema, row grain and duplicate behavior before writing results. A safe load can be rerun without duplicating data.','Перед записом перевір схему, зерно рядка й обробку дублікатів. Безпечне завантаження можна повторити без дублювання даних.','Vérifie le schéma final, le grain des lignes et les doublons avant l’écriture. Un chargement fiable peut être relancé sans dupliquer les données.')
  ]
  const inspectLabel=tx('Details','Деталі','Détails')
  const chooseHint=tx('Hover or focus a stage for a preview. Select it to open details.','Наведи курсор або фокус на етап, щоб побачити опис. Натисни, щоб відкрити деталі.','Survole ou sélectionne une étape pour voir un aperçu. Clique pour ouvrir les détails.')
  const closeLabel=tx('Close','Закрити','Fermer')
  const activeStage=stage===0&&!running?-1:stage
  useEffect(()=>{
    const update=()=>{
      const value=document.documentElement.lang||new URLSearchParams(location.search).get('lang')||'en'
      setLang(value==='uk'?'ua':value==='fr'?'fr':'en')
    }
    const observer=new MutationObserver(update)
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
    update()
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    const el=dialog.current
    if(open!==null&&!el?.open)el?.showModal()
    else if(open===null&&el?.open)el.close()
  },[open])
  function activate(i:number){setPreview(i);setOpen(i)}
  return <>
  <svg className={'world '+(running?'animated':'')} viewBox="0 0 720 280" role="group" aria-label={labels.join(' / ')}>
    <defs>
      <linearGradient id="grass" x2="1" y2="1"><stop stopColor="#4ea987"/><stop offset="1" stopColor="#195254"/></linearGradient>
      <radialGradient id="mist"><stop stopColor={clr} stopOpacity=".23"/><stop offset="1" stopColor={clr} stopOpacity="0"/></radialGradient>
      <pattern id="dots" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#5484a8" opacity=".29"/></pattern>
    </defs>
    <rect width="720" height="280" fill="url(#dots)"/>
    {Array.from({length:47},(_,i)=><circle key={i} r={i%5===0?1.6:.85} cx={(i*131+43)%720} cy={(i*i*3+17)%254} fill={i%4?'#a2dfff':'#ffde93'} opacity=".48"/>)}
    <g opacity=".38"><Rock x={259} y={55} s={.32}/><Tree x={254} y={57} s={.53}/><Rock x={481} y={193} s={.25}/><Rock x={50} y={194} s={.19}/></g>
    {[[112,143],[360,117],[608,143]].map(([x,y],i)=><Fragment key={i}>
      {activeStage===i&&<ellipse cx={x} cy={y-18} rx="139" ry="116" fill="url(#mist)"/>}
      <g className={'map-node '+(activeStage===i?'is-current':'')} role="button" tabIndex={0} aria-label={`${labels[i]}: ${details[i]}`} aria-haspopup="dialog" aria-current={activeStage===i?'step':undefined}
        onClick={()=>activate(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(i)}}}
        onMouseEnter={()=>setPreview(i)} onMouseLeave={()=>setPreview(null)} onFocus={()=>setPreview(i)} onBlur={()=>setPreview(null)}>
      <ellipse className="node-hit" cx={x} cy={y-16} rx="100" ry="133"/>
      <Rock x={x} y={y} s={i===1?1.17:1}/>
      <Tree x={x-43} y={y-5} s={i===0?1:.81}/><Tree x={x+39} y={y-7} s={.62}/>
      <g transform={`translate(${x} ${y})`}>
        {i===0?<Hero ops={ops}/>:i===2?<Tower ops={ops}/>:<>
          <ellipse rx="43" ry="18" fill="#193a4a" stroke={clr} strokeWidth="2"/>
          <ellipse rx="33" ry="13" fill="none" stroke={clr} strokeDasharray="3 4"/>
          <g className="float"><path fill="#10283e" stroke={clr} strokeWidth="2.5" d="M-29-55 0-70 29-55 29-25 0-9 -29-25Z"/>
          <path fill={clr} opacity=".76" d="M-29-55 0-70 29-55 0-39Z"/>
          <path d="M0-9V-39L-29-55M0-39 29-55" fill="none" stroke={clr}/>
          <path d="M-16-48V-19M16-48V-19" stroke={clr} strokeWidth="3"/></g></>}
      </g>
      <text className="node-title" x={x} y={256} fill={activeStage===i?'#ffffff':'#b2c8da'} textAnchor="middle" fontSize="16" fontWeight="800">{labels[i]}</text>
      </g>
    </Fragment>)}
    {['M159 149 Q237 174 300 128','M420 128 Q500 174 562 149'].map((d,i)=><g key={i}>
      <path d={d} stroke="#091925" fill="none" strokeWidth="12"/>
      <path d={d} stroke={activeStage>i?clr:'#46899d'} strokeWidth="2.5" strokeDasharray="5 5" fill="none"/>
      {running&&[0,1,2].map(k=><rect key={k} className="packet" x="-5" y="-5" width="10" height="10" rx="2" fill={[clr,'#ffcc74','#9bbaff'][k]}>
        <animateMotion path={d} begin={-k*.7+'s'} dur=".85s" repeatCount="indefinite"/>
      </rect>)}
    </g>)}
  </svg>
  <div className="stage-picker" aria-label={chooseHint}>
    {labels.map((label,i)=><button key={label} aria-haspopup="dialog" aria-current={activeStage===i?'step':undefined}
      onClick={()=>activate(i)} onMouseEnter={()=>setPreview(i)} onMouseLeave={()=>setPreview(null)} onFocus={()=>setPreview(i)} onBlur={()=>setPreview(null)}>
      <b>{label}</b><small>{inspectLabel}</small>
    </button>)}
  </div>
  <div className="stage-preview" aria-live="polite">
    {preview===null?<p>{chooseHint}</p>:<><strong>{labels[preview]}</strong><p>{details[preview]}</p></>}
  </div>
  <dialog className="stage-dialog" ref={dialog} onCancel={()=>setOpen(null)} onClick={e=>{if(e.target===dialog.current)setOpen(null)}}>
    {open!==null&&<div className="stage-dialog-content">
      <button className="stage-dialog-close" aria-label={closeLabel} onClick={()=>setOpen(null)}>×</button>
      <small>{inspectLabel}</small><h2>{labels[open]}</h2><p>{details[open]}</p>
    </div>}
  </dialog>
  </>
}
