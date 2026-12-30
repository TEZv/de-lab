import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Layers,Map,Trophy,Play,StepForward,Save,RotateCcw,Undo2,ArrowRight,ChevronLeft,ChevronRight,Lightbulb,TriangleAlert,X,Check,Clock3,ArrowUpRight,Blocks,Box,Server,Database,Download,Pause} from 'lucide-react'
import {campaigns,tr,blocks,pad,sources,type Track,type Table} from './catalog'
import {limits,startConfig,objective,parts,settings,scenario,traffic,parseConfig,manifest,optimum,opsMode,type Config,type Wave} from './ops'
import {sql,python,parseChain,mission,type DataRun} from './data'
import {blank,key,restore,merge,combineTabs,langOK,validLevel,emptyDraft,type Draft,type Progress} from './storage'
import {Journey,Records,Certificate,Stars,Pipeline,Fleet,Editor,Grid,type T} from './panels'
import {Island} from './Island'
import './hub.css'

const query=new URLSearchParams(location.search)
let initial=blank(),damaged=false
try {
  const raw=localStorage.getItem(key)
  if(raw)initial=restore(raw)
  else {
    const legacy=localStorage.getItem('kosatiks_lab_lang_v1')
    if(langOK(legacy))initial.lang=legacy
  }
}catch{damaged=true}
const requested=query.get('lang')
if(langOK(requested))initial.lang=requested
const first=query.get('track')==='ops'?'ops':'de'
const requestedN=Number(query.get('level'))
const labels=['blocks','sql','python']
const modes=['blocks','config']
const configError='Keep the template. Set replicas within the limit, and change only available flags to 0 or 1.|Збережи шаблон. Задай кількість реплік у межах ліміту, змінюй лише доступні прапорці на 0 або 1.|Garde le modèle. Respecte la limite de réplicas et modifie uniquement les options disponibles avec 0 ou 1.'
const chainError='This code has no matching blocks. Keep editing or undo the changes.|Цей код не має відповідних блоків. Продовж редагування або скасуй зміни.|Ce code ne correspond à aucun bloc. Continue à le modifier ou annule les changements.'
const errorSQL='Check column names and block order. Use one short read-only SELECT or WITH query.|Перевір назви полів і порядок блоків. Використай один короткий запит SELECT або WITH.|Vérifie les colonnes et l’ordre des blocs. Utilise une seule requête de lecture SELECT ou WITH.'
type Run={data?:DataRun,waves?:Wave[],cost:number,ok:boolean,size:number,idx:number,stars:number}
function waveTable(n:number,t:T,waves?:Wave[]):Table {
  const {waves:src}=scenario(n)
  return {
    columns:['#',t('In|Вхід|Entrée'),t('Bots|Боти|Robots'),t('Down|Збій|Panne'),...(waves?[t('Ready|Готові|Prêts'),t('Cached|З кешу|En cache'),t('Served|Оброблено|Traité'),t('Queue|Черга|File'),t('Lost ∑|Втрати ∑|Pertes ∑'),'∑ $']:[])],
    values:src.map((w,i)=>{
      const v=waves?.[i]
      return [i+1,w.load,w.bots,w.down,...(v?[v.ready,v.cached,v.served,v.waiting,v.lost,v.cost]:[])]
    })
  }
}
function App(){
  const [p,setP]=useState(initial)
  const [persist,setPersist]=useState(!damaged)
  const [track,setTrack]=useState<Track>(first)
  const [n,setN]=useState(validLevel(requestedN)?requestedN:p.last[first])
  const [pop,setPop]=useState('')
  const [err,setErr]=useState('')
  const [trace,setTrace]=useState<Run>()
  const [playing,play]=useState(false)
  const [busy,pending]=useState(false)
  const [failure,fail]=useState(false)
  const [ghost,setGhost]=useState<Run>()
  const [tab,show]=useState('source')
  const [hint,clue]=useState(0)
  const [clock,tick]=useState<number|null>(null)
  const [notice,setNotice]=useState('')
  const worker=useRef<Worker|null>(null)
  const popRef=useRef<HTMLDialogElement>(null)
  const id=track+'-'+n
  const de=track==='de'
  const d=p.drafts[id]||{...emptyDraft(),config:de?emptyDraft().config:startConfig(n)}
  const t:T=s=>tr(p.lang,s)
  const level=mission(n), ops=scenario(n)
  const {palette,plan}=level
  const budget=de?level.budget:optimum(n).budget
  const incident=de?level.incident:ops.incident
  const pack=Math.floor((n-1)/5)
  const hit=trace&&trace.idx===trace.size-1
  const success=hit&&trace?.ok
  const wave=trace?.waves?.[trace.idx]
  const frame=trace?.data?.frames[trace.idx]
  const earned=Object.keys(p.stars).length
  const codeMode=opsMode(n)
  const langCode=p.lang==='ua'?'uk':p.lang
  const current=useRef(p)
  current.current=p
  useEffect(()=>{
    save({...p,last:{...p.last,[track]:n}})
  },[track,n])
  const codeLabel=codeMode==='compose'?'Compose':codeMode==='yaml'?'K8s YAML':'Terraform'
  const limit=!de&&n>=41&&n<=45?limits[n-41]:0
  const link=de?'../':'https://devops-lab-gym.web.app/'
  const legacy=link+'?lang='+(p.lang==='fr'?'en':p.lang)
  function save(next:Progress){
    try{
      if(!damaged){
        const raw=localStorage.getItem(key)
        if(raw)next=combineTabs(current.current,next,restore(raw))
        localStorage.setItem(key,JSON.stringify(next))
        setPersist(true)
      }
    }catch{setPersist(false)}
    current.current=next
    setP(next)
  }
  useEffect(()=>{
    function sync(e:StorageEvent){
      if(e.key!==key||!e.newValue)return
      try{
        const remote=restore(e.newValue)
        const next=merge(current.current,remote)
        next.name=current.current.name
        next.last={...remote.last,[track]:n}
        next.drafts={...remote.drafts}
        if(current.current.drafts[id])next.drafts[id]=current.current.drafts[id]
        current.current=next
        setP(next)
      }catch{setPersist(false)}
    }
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[id,n,track])
  useEffect(()=>{
    document.documentElement.lang=langCode
    const u=new URL(location.href)
    u.searchParams.set('track',track)
    u.searchParams.set('level',String(n))
    u.searchParams.set('lang',p.lang)
    history.replaceState(null,'',u)
  },[track,n,p.lang])
  useEffect(()=>{
    if(pop)popRef.current?.showModal()
    else popRef.current?.close()
  },[pop])
  useEffect(()=>{
    if(clock===null||success)return
    if(clock<=0){cancel();return}
    const timeout=setTimeout(()=>tick(clock-1),1000)
    return ()=>clearTimeout(timeout)
  },[clock,success])
  useEffect(()=>{
    if(!playing||!trace||hit||clock===0)return
    const timer=setTimeout(()=>advance({...trace,idx:trace.idx+1},true),700)
    return ()=>clearTimeout(timer)
  },[playing,trace,hit,clock===0])
  function cancel(){
    worker.current?.terminate()
    worker.current=null
    pending(false)
    play(false)
  }
  function clear(){
    cancel()
    setTrace(undefined)
    setErr('')
    show('source')
  }
  function go(k:Track,v:number){
    if(!validLevel(v))return
    clear();tick(null);fail(false);clue(0);setGhost(undefined);setNotice('');setPop('')
    setTrack(k);setN(v)
    save({...p,last:{...p.last,[k]:v}})
    window.scrollTo(0,0)
  }
  function draft(up:Partial<Draft>){
    clear()
    setNotice('')
    save({...p,drafts:{...p.drafts,[id]:{...d,...up}},last:{...p.last,[track]:n}})
  }
  function decode():{ids:string[],config:Config,custom?:string}{
    if(d.mode==='blocks')return d
    if(!de)return {ids:[],config:parseConfig(d.code,n)}
    const ids=parseChain(d.code,d.mode,palette)
    if(!ids){
      if(d.mode==='sql')return {...d,custom:d.code}
      throw Error()
    }
    return {...d,ids}
  }
  function changeMode(mode:string){
    if(mode===d.mode)return
    try{
      const {ids,config,custom}=decode()
      if(custom!=null)throw Error()
      const code=mode==='blocks'?'':mode==='sql'?sql(ids):mode==='python'?python(ids):manifest(config,n)
      save({...p,drafts:{...p.drafts,[id]:{mode,code,ids,config}}})
      setErr('')
    }catch{setErr(de?chainError:configError)}
  }
  function advance(run:Run,auto:boolean){
    const end=run.idx===run.size-1
    play(!end&&auto)
    show('out')
    if(end){
      if(run.ok){
        run.stars=1+Number(run.cost<=budget)+Number(!failure)
        const next=current.current
        save({...next,stars:{...next.stars,[id]:Math.max(next.stars[id]||0,run.stars)},last:{...next.last,[track]:n}})
      }else{
        fail(true)
        setGhost(run)
      }
    }
    setTrace(run)
  }
  function start(auto:boolean){
    if(busy)return
    setErr('')
    if(trace&&!hit){advance({...trace,idx:trace.idx+1},auto);return}
    if(hit) setTrace(undefined)
    try{
      const {ids,config,custom}=decode()
      if(de){
        const w=new Worker('./worker.js')
        worker.current=w
        pending(true)
        const timeout=setTimeout(()=>{if(worker.current===w){cancel();setErr(errorSQL)}},8000)
        w.onmessage=e=>{
          if(w!==worker.current)return
          clearTimeout(timeout)
          cancel()
          if(e.data.error){setErr(errorSQL);return}
          const data:DataRun=e.data
          advance({data,idx:0,size:data.frames.length,cost:data.cost,ok:data.pass&&data.other,stars:0},auto)
        }
        w.onerror=()=>{if(w===worker.current){cancel();setErr(errorSQL)}}
        w.postMessage({n,ids,custom})
      }else{
        const r=traffic(n,config)
        advance({waves:r.frames,idx:0,size:r.frames.length,cost:r.cost,ok:r.pass,stars:0},auto)
      }
    }catch{cancel();setErr(de?chainError:configError)}
  }
  async function importFile(file:File){
    try{
      if(file.size>3000000)throw Error()
      const incoming=restore(await file.text())
      damaged=false
      save(merge(p,incoming))
      clear();setNotice('Progress imported|Прогрес імпортовано|Progression importée')
    }catch{setNotice('Invalid progress file|Некоректний файл прогресу|Fichier de progression invalide')}
  }
  const panel={p,t,track,n,save,go,importFile}
  const latest=de?frame?.table.values.length:wave?.waiting
  const labelFrame=(key:string)=>key==='out'?t('Output|Вихід|Sortie'):key==='SQL'?'SQL':t(blocks[key].name)
  const waveLabel=t('Wave|Хвиля|Vague')
  const source=sources(n)
  const tabs:Record<string,string>={source:de?'events':t('Forecast|Прогноз|Prévisions'),...(de&&n>=36?{lookup:'clients'}:{} as Record<string,string>),out:t('Output|Результат|Résultat'),target:t('Target|Ціль|Cible'),history:t('Last failure|Минулий збій|Dernier échec')}
  const noTrace=t('Run a test to see the trace.|Запусти перевірку, щоб побачити кроки.|Lance un test pour voir les étapes.')
  const goal=de?t(level.title):t(objective(n))
  const input=t('Source|Джерело|Source')
  const next=de&&n===50?'ops':track
  const left=Object.keys(p.stars).length
  const endBlock=plan.at(-1)!
  const fields=endBlock==='count'?'n':endBlock==='total'?'amount':endBlock==='keys'?'client':endBlock==='big'?'client, amount':
    blocks[endBlock].sql.includes('GROUP BY')?endBlock.replace(/^(n|max)/,'')+', '+(endBlock.startsWith('n')?'n':'amount'):
    [...source.events.columns,...(plan.includes('join')||plan.includes('left')?['tier']:[])].join(', ')
  const suggest=Array.from({length:100},(_,i)=>i).find(i=>!p.stars[(i<50?'de':'ops')+'-'+(i%50+1)])
  function nextMission(){
    if(left===100)setPop('save')
    else if(n!==50||de)go(next,n===50?1:n+1)
    else if(suggest!=null)go(suggest<50?'de':'ops',suggest%50+1)
  }
  const links=de?['02-sql-interview-10','11-interview-skills-universal','01-window-functions','04-theory-data-ae','15-incremental-loads-de','03-python-interview-10','05-alive-ae','21-sim-marketplace','24-sim-fintech','17-governance-ops-de']:['03-docker-devops','06-prod-devops','03-docker-devops','05-k8s-devops','05-k8s-devops','06-prod-devops','05-k8s-devops','05-k8s-devops','04-terraform-devops','06-prod-devops']
  return <>
    <div className="screen">
      <header><div className="bar">
        <button className="brand" onClick={()=>setPop('map')}><i><Layers/></i>Relay <small>KOSATIKS LABS</small></button>
        <nav>
          <button onClick={()=>setPop('map')}><Map/>{t('Map|Карта|Carte')}</button>
          <button onClick={()=>{setNotice('');setPop('save')}}><Trophy/>{earned}/100</button>
          <div className="langs">{(['en','ua','fr'] as const).map(l=><button key={l} aria-pressed={l===p.lang} onClick={()=>save({...p,lang:l})}>{l.toUpperCase()}</button>)}</div>
        </nav>
      </div></header>
      <div className="wrap" data-track={track}>
        <div className="tracks">
          {(['de','ops'] as Track[]).map(k=><button key={k} aria-pressed={k===track} onClick={()=>{if(k!==track)go(k,p.last[k])}}>{k==='de'?<Database/>:<Server/>}{k==='de'?'Data Engineering':'DevOps & Cloud'}<small>{Object.keys(p.stars).filter(x=>x.startsWith(k+'-')).length}/50</small></button>)}
          <button className="saved" onClick={()=>setPop('save')}><Save/>{persist?t('Local save|На пристрої|Sauvegarde locale'):t('Export now|Експортуй зараз|Exporter maintenant')}</button>
        </div>
        {!persist&&<p role="alert">{t('Local save unavailable. Export your progress before leaving.|Збереження недоступне. Експортуй прогрес перед виходом.|Sauvegarde indisponible. Exporte avant de quitter.')}</p>}
        <section className="strip">
          <div className="chap"><span>{t('Chapter|Розділ|Chapitre')} {pad(pack+1)} / 10</span><strong>{t(campaigns[track][pack])}</strong></div>
          <div className="steps">
            <button disabled={n===1} onClick={()=>go(track,n-1)} aria-label={t('Previous|Назад|Précédent')}><ChevronLeft/></button>
            {Array.from({length:5},(_,i)=>pack*5+i+1).map(v=><button key={v} aria-current={v===n?'step':undefined} onClick={()=>{if(n!==v)go(track,v)}}>{pad(v)}<Stars value={p.stars[track+'-'+v]||0}/></button>)}
            <button disabled={n===50} onClick={()=>go(track,n+1)} aria-label={t('Next|Далі|Suivant')}><ChevronRight/></button>
          </div>
          <button className="map" onClick={()=>setPop('map')}><Map/> {t('All missions|Усі місії|Missions')}</button>
        </section>
        <div className="layout">
          <section className="card main">
            <div className="goal">
              <div className="caption">{incident?<><TriangleAlert/>{t('Incident|Інцидент|Incident')}</>:<><Box/>{t('Mission|Місія|Mission')}</>} {pad(n)} <span>/</span> {de?t('Data mage|Архімаг даних|Mage des données'):t('Cloud archer|Хмарний лучник|Archer du cloud')}</div>
              <h1>{goal}</h1>
              <p>{de?(n<3?t('Build a pipeline from events. Choose a block, then run it to inspect the rows.|Побудуй конвеєр з events. Обери блок і запусти його, щоб перевірити рядки.|Construis un pipeline à partir de events. Choisis un bloc et lance-le pour vérifier les lignes.'):t('Match the output schema and rows across three batches. Order is free.|Відтвори поля й рядки результату на трьох пакетах. Порядок рядків довільний.|Reproduis les colonnes et lignes sur trois lots. Ordre des lignes libre.')):
               t(`No losses. Up to ${ops.cap} replicas, ${ops.ratio}% cacheable. Queue ≤ ${ops.lag}, empty at the end.|Без втрат. До ${ops.cap} реплік, кешується ${ops.ratio}%. Черга ≤ ${ops.lag}, наприкінці порожня.|Aucune perte. ${ops.cap} réplicas max., ${ops.ratio} % en cache. File ≤ ${ops.lag}, vide à la fin.`)} {limit>0&&t(`Spending limit $${limit}.|Ліміт витрат $${limit}.|Plafond de ${limit} $.`)}</p>
            </div>
            <div className="stage">
              <Island track={track} stage={hit?2:trace?1:0} running={playing} failed={!!hit&&!success} labels={de?[input,t('Transform|Обробка|Traitement'),t('Warehouse|Сховище|Entrepôt')]:[t('Traffic|Трафік|Trafic'),t('Routing|Маршрути|Routage'),t('Servers|Сервери|Serveurs')]}/>
              {wave&&<div className="replicas" aria-live="polite">
                <span>{t('Replicas|Репліки|Réplicas')}</span>
                {Array.from({length:wave.active},(_,i)=><i key={i} className={i>=wave.ready?'down':i*40>=wave.capacity?'idle':''}><Server/></i>)}
                <b>{wave.ready}/{wave.active}</b>
                <span>{t('Blocked|Заблоковано|Bloqués')} {wave.blocked}</span>
              </div>}
              {frame&&<div className="replicas"><span>{labelFrame(frame.name)}</span>
                <b>{trace!.data!.frames[trace!.idx-1]?.table.values.length??source.events.values.length} → {latest}</b>
                <span>{t('Rows|Рядки|Lignes')}</span>
              </div>}
              <div className="stats">
                <div><small>{de?t('Input rows|Рядків на вході|Lignes en entrée'):t('Peak traffic|Пік трафіку|Pic de trafic')}</small><b>{de?source.events.values.length:Math.max(...ops.waves.map(w=>w.load+w.bots))}</b></div>
                <div><small>{de?t('Output rows|Рядків на виході|Lignes en sortie'):t('Queue|Черга|File')}</small><b>{latest??'·'}</b></div>
                <div><small>{de?t('Step|Крок|Étape'):waveLabel}</small><b>{trace?trace.idx+1:0} / {trace?.size??(de?d.ids.length+1:ops.waves.length)}</b></div>
                <div><small>{t('Cost / budget|Ціна / бюджет|Coût / budget')}</small><b className={trace&&trace.cost>budget?'amber':''}>${wave?.cost??trace?.cost??0} / ${budget}</b></div>
              </div>
            </div>
            <div className="inspector">
              <div className="tabs">{Object.entries(tabs).map(([k,l])=>k==='history'&&!ghost?null:<button key={k} aria-pressed={tab===k} onClick={()=>show(k)}>{l}</button>)}</div>
              {tab==='source'&&<Grid table={de?source.events:waveTable(n,t)}/>}
              {tab==='lookup'&&<Grid table={source.clients}/>}
              {tab==='target'&&(de?(trace?<Grid table={trace.data!.target}/>:<p>{t('Expected columns|Очікувані поля|Colonnes attendues')} · {fields}<br/>{noTrace}</p>):<p>{t('Zero lost requests. Each failed replica removes 40 slots. Bots use slots before clients. All prices are simulated.|Нуль втрат. Кожна відмова забирає 40 місць. Боти займають місця перед клієнтами. Ціни умовні.|Aucune perte. Chaque panne retire 40 places. Les robots passent avant les clients. Coûts simulés.')}</p>)}
              {tab==='out'&&(trace?<><p className="trace">{frame?labelFrame(frame.name):waveLabel+' '+(trace.idx+1)+' · '+t('Capacity|Місткість|Capacité')+' '+wave?.capacity}</p>
                <Grid table={frame?frame.table:waveTable(n,t,trace.waves?.slice(0,trace.idx+1))}/></>:<p>{noTrace}</p>)}
              {tab==='history'&&ghost&&(ghost.data?<>{ghost.data.frames.map((f,i)=><p key={i}>{labelFrame(f.name)} → {f.table.values.length}</p>)}<Grid table={ghost.data.frames.at(-1)!.table}/></>:<Grid table={waveTable(n,t,ghost.waves)}/>)}
            </div>
          </section>
          <section className="card bench">
            <div className="row"><h2><Layers/>{t('Workshop|Майстерня|Atelier')}</h2><button title={t('Clear workspace|Очистити|Effacer')} aria-label={t('Clear workspace|Очистити|Effacer')} onClick={()=>{draft({...emptyDraft(),config:de?emptyDraft().config:startConfig(n)});fail(false);tick(null);clue(0)}}><RotateCcw/></button></div>
            <div className="modes">{(de?labels:modes).map(k=><button key={k} aria-pressed={k===d.mode} onClick={()=>changeMode(k)}>{k==='blocks'?<><Blocks/>{t('Blocks|Блоки|Blocs')}</>:k==='sql'?'SQL':k==='python'?'pandas':codeLabel}</button>)}</div>
            {d.mode==='blocks'?(de?<Pipeline n={n} t={t} ids={d.ids} set={ids=>draft({ids})} step={trace&&!hit?trace.idx:-1}/>:<Fleet value={d.config} set={config=>draft({config})} n={n} t={t}/>):
            <>
              <Editor value={d.code} syntax={d.mode==='config'?codeMode==='hcl'?'hcl':'yaml':d.mode} change={code=>draft({code})}/>
              <small>{d.mode==='python'?t('Supported pandas chains are simulated through SQL. Use the methods from Blocks.|Підтримувані ланцюжки pandas моделюються через SQL. Використовуй методи з блоків.|Les chaînes pandas sont simulées via SQL. Utilise les méthodes des blocs.'):de?t('SQLite · One SELECT. Custom SQL stays in the editor.|SQLite · Один SELECT. Власний запит лишається в редакторі.|SQLite · Un SELECT. Le SQL libre reste dans l’éditeur.'):t('Simulation template. Change replica counts and available flags only. No deployment.|Шаблон симуляції. Змінюй кількість реплік і доступні прапорці. Без розгортання.|Modèle simulé. Modifie les réplicas et options disponibles. Aucun déploiement.')}</small>
              <button className="undo" onClick={()=>draft({mode:'blocks',code:''})}><Undo2/>{t('Restore last blocks|Відновити останні блоки|Restaurer les blocs')}</button>
            </>}
            {err&&<p role="alert">{t(err)}</p>}
            <div className="controls">
              <button className="primary" disabled={busy||clock===0} onClick={()=>playing?play(false):start(true)}>{playing?<Pause/>:<Play/>}{busy?'…':playing?t('Pause|Пауза|Pause'):t('Run|Запуск|Lancer')}</button>
              <button disabled={busy||playing||clock===0} onClick={()=>start(false)}><StepForward/>{t('Step|Крок|Pas')}</button>
              <button aria-expanded={hint>0} onClick={()=>clue(hint===2?0:hint+1)}><Lightbulb/>{hint===2?t('Hide|Сховати|Fermer'):t('Hint|Підказка|Indice')}</button>
            </div>
            {incident&&<button className="timer" onClick={()=>{clear();tick(clock==null?60:null)}}><Clock3/>{clock==null?t('Try a 60 s incident|Спробуй інцидент за 60 с|Défi incident de 60 s'):clock===0?t('Time up · Return to practice|Час вийшов · До практики|Temps écoulé · Retour en mode libre'):clock+' s · '+t('Exit timer|Без таймера|Arrêter le chrono')}</button>}
            {hint>0&&<div className="hint">{de?
            <>{t('One approach starts with|Один зі способів починається з|Une approche commence par')} <b>{t(blocks[plan[0]].name)}</b>. {plan.includes('latest')||plan.includes('first')?t('PARTITION BY client restarts the row number for each client. Break ties by id in the same direction as day.|PARTITION BY client починає нумерацію заново для кожного клієнта. За однакової дати сортуй id у тому ж напрямку.|PARTITION BY client reprend la numérotation pour chaque client. En cas d’égalité, trie id dans le même sens que day.'):""}
            {hint===2&&<p>{plan.map(k=>t(blocks[k].name)).join(' → ')}</p>}</>:
            <>{t('One replica handles 40 requests. Without a balancer only one receives traffic. Bots consume capacity first.|Репліка обробляє 40 запитів. Без балансувальника працює лише одна. Боти займають місця першими.|Un réplica traite 40 requêtes. Sans répartiteur, un seul reçoit le trafic. Les robots passent en premier.')}
            {hint===2&&<p>{settings.filter(k=>optimum(n).best[k]).map(k=>t(parts[k])+' × '+optimum(n).best[k]).join(' · ')}</p>}</>}</div>}
            {hit&&trace&&<div className={'result '+(success?'pass':'')} role="status">
              {success?<><strong><Check/>{t('Mission complete|Місію пройдено|Mission réussie')} <Stars value={trace.stars}/></strong>
                <button onClick={nextMission}>{left===100?t('Certificate|Сертифікат|Attestation'):t('Next mission|Наступна місія|Mission suivante')}<ArrowRight/></button></>:
                <><strong>{t('Try again|Спробуй ще|Réessaie')}</strong>
                <p>{de?(trace.data?.pass?t('A replay batch failed. Check duplicates, missing values and hardcoded IDs.|Інший пакет не пройшов. Перевір дублікати, пропуски та фіксовані ID.|Un autre lot échoue. Vérifie doublons, valeurs nulles et identifiants fixes.'):t('Compare Output and Target, including column names and duplicate rows.|Порівняй результат і ціль, зокрема назви полів та дублікати.|Compare résultat et cible, y compris colonnes et doublons.')):
                t('Lost|Втрачено|Pertes')+' '+wave?.lost+' · '+t('Peak queue|Пік черги|File maximale')+' '+Math.max(...trace.waves!.map(w=>w.waiting))+' / '+ops.lag+' · '+t('Pending|У черзі|En attente')+' '+wave?.waiting} {limit>0&&trace.cost>limit&&t('Over the spending limit|Перевищено ліміт витрат|Plafond dépassé')}</p></>}
            </div>}
            <details><summary>{t('Scoring & costs|Зірки й ціни|Étoiles et coûts')}</summary>
              <p>{t('One star for success, one for staying within budget, one for a clean run. Reset for a fresh attempt. Your best score stays.|Зірка за успіх, ще одна за бюджет і ще одна за спробу без помилок. Скинь поле для нової спроби. Найкраща оцінка зберігається.|Une étoile pour la réussite, une pour le budget, une pour un essai sans échec. Réinitialise pour réessayer. Le meilleur score reste.')}</p>
              <p>{de?t('Simulation credits. Delivery $1, simple block $1, grouping or distinct $2, join or window $4. Custom SQL uses a keyword estimate.|Умовні ціни. Доставка $1, простий блок $1, групування або DISTINCT $2, JOIN чи вікно $4. Власний SQL оцінюється за ключовими словами.|Coûts simulés. Livraison 1 $, bloc simple 1 $, groupe ou DISTINCT 2 $, jointure ou fenêtre 4 $. SQL libre estimé par mots-clés.'):t('Prices are per wave, including failed replicas. Autoscaling responds on the following wave. Clear the queue completely.|Ціни за хвилю включають і несправні репліки. Масштабування діє з наступної хвилі. Черга має спорожніти.|Coût par vague, réplicas en panne inclus. La mise à l’échelle agit à la vague suivante. Vide la file.')}</p>
            </details>
          </section>
        </div>
        <footer><a href={legacy+'#/block/'+links[pack]}>{t('Related lesson|Пов’язаний урок|Exercice associé (EN)')}<ArrowUpRight/></a>
          <a href={legacy}>{de?'DE Lab':'DevOps Lab'}</a><a href={legacy+'#/interview'}>{t('Interview arena|Арена співбесід|Entretiens (EN)')}</a>
          <a href="https://k-mentorship-hub.vercel.app/">K Mentorship</a><a href={'https://github.com/TEZv/'+(de?'de':'devops')+'-lab'}>GitHub</a>
        </footer>
      </div>
      <dialog ref={popRef} onCancel={()=>setPop('')} onClick={e=>{if(e.target===popRef.current)setPop('')}}><div className="popup">
        <button className="close" aria-label={t('Close|Закрити|Fermer')} onClick={()=>setPop('')}><X/></button>
        {pop==='map'?<Journey {...panel}/>:<Records {...panel}/>}
        {notice&&<p role="status">{t(notice)}</p>}
      </div></dialog>
    </div>
    <Certificate p={p} t={t}/>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
