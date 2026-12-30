import React,{useRef} from 'react'
import {ChevronLeft,ChevronRight,ChevronUp,ChevronDown,Plus,Minus,Trash2,Check,Download,Upload,Trophy,Star,Map,RotateCcw} from 'lucide-react'
import {blocks,campaigns,pad,type Table,type Track} from './catalog'
import {parts,settings,effect,scenario,type Setting,type Config} from './ops'
import {mission} from './data'
import type {Progress} from './storage'
import Prism from 'prismjs'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-hcl'

export type T=(s:string)=>string
export function Grid({table}:{table:Table}){
  return <div className="grid-scroll"><table><thead><tr>{table.columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead>
    <tbody>{table.values.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v??<i>NULL</i>}</td>)}</tr>)}</tbody></table></div>
}

export function Editor({value,change,syntax}:{value:string,change:(value:string)=>void,syntax:string}){
  const view=useRef<HTMLPreElement>(null)
  return <div className="editor">
    <pre aria-hidden="true" ref={view} dangerouslySetInnerHTML={{__html:Prism.highlight(value+'\n',Prism.languages[syntax],syntax)}}/>
    <textarea spellCheck={false} aria-label={syntax} autoComplete="off" maxLength={4096} value={value} onChange={e=>change(e.target.value)} wrap="off"
      onScroll={e=>{if(view.current){view.current.scrollTop=e.currentTarget.scrollTop;view.current.scrollLeft=e.currentTarget.scrollLeft}}}/>
  </div>
}
export function Pipeline({ids,set,t,n,step}:{ids:string[],set:(ids:string[])=>void,t:T,n:number,step:number}){
  const {palette}=mission(n)
  function move(from:number,to:number){
    const copy=ids.slice()
    if(from<0||from>=ids.length||to<0||to>=ids.length)return
    copy.splice(to,0,copy.splice(from,1)[0])
    set(copy)
  }
  function drop(e:React.DragEvent,i:number){
    e.preventDefault()
    e.stopPropagation()
    const [type,k]=e.dataTransfer.getData('text/plain').split(':')
    if(type==='block'&&palette.includes(k)&&ids.length<12)set([...ids.slice(0,i),k,...ids.slice(i)])
    if(type==='move'&&/^\d+$/.test(k))move(+k,Math.min(ids.length-1,i))
  }
  return <>
    <div className="belt" onDragOver={e=>e.preventDefault()} onDrop={e=>drop(e,ids.length)}>
      <label className="caption">events <span>↓</span> {t('Pipeline|Конвеєр|Pipeline')} <span>↓</span> result</label>
      {!ids.length&&<div className="slot">{t('Click a block below or drag it here|Натисни блок унизу або перетягни його сюди|Clique sur un bloc ou dépose-le ici')}</div>}
      {ids.map((k,i)=><div key={i} className={'chip '+(step===i?'lit':'')} draggable onDragStart={e=>e.dataTransfer.setData('text/plain','move:'+i)} onDrop={e=>drop(e,i)}>
        <span>{pad(i+1)}</span>{t(blocks[k].name)}
        <button aria-label={t('Move up|Вище|Monter')} disabled={!i} onClick={()=>move(i,i-1)}><ChevronUp/></button>
        <button aria-label={t('Move down|Нижче|Descendre')} disabled={i===ids.length-1} onClick={()=>move(i,i+1)}><ChevronDown/></button>
        <button aria-label={t('Remove|Прибрати|Retirer')} onClick={()=>set(ids.filter((_,j)=>i!==j))}><Trash2/></button>
      </div>)}
    </div>
    <div className="caption">{t('Available blocks|Доступні блоки|Blocs disponibles')}</div>
    <div className="palette">{palette.map(k=><button key={k} draggable disabled={ids.length>=12} title={blocks[k].sql.replace('@','events')} onDragStart={e=>e.dataTransfer.setData('text/plain','block:'+k)} onClick={()=>set([...ids,k])}>
      <Plus/>{t(blocks[k].name)}</button>)}</div>
  </>
}
export function Fleet({value,set,n,t}:{value:Config,set:(c:Config)=>void,n:number,t:T}){
  const {allowed,cap}=scenario(n)
  function change(k:Setting,delta:number){set({...value,[k]:value[k]+delta})}
  return <div className="fleet">
    {allowed.map(k=><div key={k}><div><strong>{t(parts[k])}</strong><small>{t(effect[k])}</small></div>
      {k==='pods'?<div className="stepper"><button aria-label="-1" disabled={value[k]===1} onClick={()=>change(k,-1)}><Minus/></button>
        <b>{value[k]}</b><button aria-label="+1" disabled={value[k]>=cap} onClick={()=>change(k,1)}><Plus/></button></div>:
        <button role="switch" aria-checked={!!value[k]} aria-label={t(parts[k])} className="switch" onClick={()=>change(k,value[k]?-1:1)}><span/></button>}
    </div>)}
  </div>
}

export function Stars({value}:{value:number}){
  return <span className="stars" aria-label={value+'/3'}>{[1,2,3].map(i=><Star key={i} fill={value>=i?'currentColor':'none'} style={{opacity:value>=i?1:.25}}/>)}</span>
}
type PanelProps={p:Progress,t:T,track:Track,n:number,go:(track:Track,n:number)=>void,save:(p:Progress)=>void,importFile:(f:File)=>void}
export function Journey({p,t,track,n,go}:PanelProps){
  return <>
    <h2><Map/> {t('Mission map|Карта місій|Carte des missions')}</h2>
    {(['de','ops'] as Track[]).map(k=><section key={k}>
      <h3>{k==='de'?'Data Engineering':'DevOps & Cloud'} <span>{Object.keys(p.stars).filter(id=>id.startsWith(k)).length}/50</span></h3>
      {campaigns[k].map((a,i)=><div className="map-row" key={i}><b>{t(a)}</b>
        <div>{Array.from({length:5},(_,j)=>{
          const v=i*5+j+1
          const stars=p.stars[k+'-'+v]||0
          return <button key={v} aria-current={k===track&&n===v?'step':undefined} className={stars?'done':''} onClick={()=>go(k,v)}>{pad(v)}<Stars value={stars}/></button>
        })}</div></div>)}
    </section>)}
  </>
}
export function Records({p,t,save,importFile}:PanelProps){
  const total=Object.keys(p.stars).length
  return <>
    <h2><Trophy/> {t('My progress|Мій прогрес|Ma progression')}</h2>
    <h3>{total}/100 · {Object.values(p.stars).reduce((a,b)=>a+b,0)}/300 ★</h3>
    <p>{t('Your best stars and drafts stay in this browser. Export before switching device or clearing browser data. Import keeps your best scores and current drafts.|Найкращі результати й чернетки зберігаються у цьому браузері. Перед зміною пристрою чи очищенням даних зроби експорт. Імпорт збереже кращі бали та поточні чернетки.|Les étoiles et les brouillons restent dans ce navigateur. Exporte avant de changer d’appareil ou d’effacer tes données. L’import conserve tes meilleurs scores et tes brouillons actuels.')}</p>
    <div className="flex">
      <button className="primary" onClick={()=>{
        const a=document.createElement('a')
        a.href=URL.createObjectURL(new Blob([JSON.stringify(p)],{type:'application/json'}))
        a.download='relay-progress.json'
        a.click()
        setTimeout(()=>URL.revokeObjectURL(a.href),1000)
      }}><Download/>{t('Export JSON|Експорт JSON|Exporter JSON')}</button>
      <label className="upload"><Upload/>{t('Import JSON|Імпорт JSON|Importer JSON')}<input type="file" accept=".json" onChange={e=>{if(e.target.files?.[0])importFile(e.target.files[0]);e.target.value=''}}/></label>
    </div>
    <h3>{t('Completion certificate|Сертифікат проходження|Attestation de réussite')}</h3>
    <p>{t('Finish all 100 missions to print your personal practice certificate or save it as PDF.|Пройди всі 100 місій, щоб роздрукувати іменний сертифікат про проходження симуляції або зберегти його у PDF.|Termine les 100 missions pour imprimer ton attestation de pratique ou l’enregistrer au format PDF.')}</p>
    <div className="flex"><input type="text" maxLength={50} placeholder={t('Your name|Твоє ім’я|Ton nom')} value={p.name} onChange={e=>save({...p,name:e.target.value})}/>
    <button disabled={total!==100||!p.name.trim()} onClick={()=>window.print()}><Check/>PDF</button></div>
  </>
}
export function Certificate({p,t}:{p:Progress,t:T}){
  if(Object.keys(p.stars).length!==100||!p.name.trim())return null
  return <article className="certificate"><strong>KOSATIKS LABS &nbsp; / &nbsp; RELAY</strong>
    <h1>{t('Certificate of completion|Сертифікат проходження|Attestation de réussite')}</h1>
    <h2>{p.name}</h2><p>{t('Completed all 100 simulation missions|Пройдено 100 місій симулятора|100 missions de simulation terminées')}</p>
    <h3>Data Engineering · DevOps &amp; Cloud</h3>
    <p>SQL · pandas · Docker Compose · Kubernetes · Terraform</p>
    <p>{new Date().toLocaleDateString(p.lang==='ua'?'uk':p.lang)} · {t('Personal practice record|Особистий навчальний результат|Bilan personnel de pratique')}</p></article>
}
