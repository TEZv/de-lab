import {Fragment,useEffect,useRef,useState} from 'react'
import {tr,type Lang,type Track} from './catalog'
import {Target,Wrench,X} from 'lucide-react'

function Rock({x,y,s=1}:{x:number,y:number,s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="rock-shell" fill="#10243d" d="M-78 0 0-38 78 0 67 39 47 48 32 72 11 64 -5 87 -23 60 -47 59 -53 37 -70 28Z"/>
    <path className="rock-face" fill="#37516d" d="M-78 0 0 32 -5 87 -23 60 -47 59 -53 37 -70 28Z"/>
    <path className="rock-facets" fill="#27445c" d="M-78 0 -61 8 -53 37 -70 28ZM-43 16 -22 27 -23 60 -39 49ZM-18 27 -6 36 -5 87Z"/>
    <path className="rock-shadow" fill="#1b3453" d="M9 31 24 26 19 52 11 64ZM42 21 57 10 47 48 32 72ZM67 5 78 0 67 39 56 42Z"/>
    <path className="rock-rim" fill="#1c635c" d="M-78 0 0-38 78 0 75 9 0 45 -76 9Z"/>
    <path className="rock-top" fill="url(#grass)" stroke="#69d0ac" strokeWidth="1.25" d="M-78 0 0-38 78 0 0 37Z"/>
    <path className="rock-highlight" fill="#54ae92" opacity=".55" d="M-77 0 0 37 -21 18 -31 16 -33 11 -49 11ZM0-37 33-20 16-21Z"/>
    {[-53,-19,43].map((i,j)=><path className="rock-spike" key={i} fill="#53ddb0" d={`M${i} ${36-Math.abs(i)*.45}l6 2 -4 ${10+j*3}z`}/>)}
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
  const [bridgeHover,setBridgeHover]=useState<number|null>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const hideTimer=useRef<number|null>(null)
  const ops=track==='ops'
  const clr=failed?'#ff8c77':ops?'#ffc473':'#63ffd5'
  const [lang,setLang]=useState<Lang>(()=>{
    const value=document.documentElement.lang||new URLSearchParams(location.search).get('lang')||'en'
    return value==='uk'?'ua':value==='fr'?'fr':'en'
  })
  const tx=(en:string,ua:string,fr:string)=>tr(lang,`${en}|${ua}|${fr}`)
  const stageNames=ops?[tx("Traffic","\u0422\u0440\u0430\u0444\u0456\u043a","Trafic"),tx("Routing","\u041c\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0456\u044f","Routage"),tx("Servers","\u0421\u0435\u0440\u0432\u0435\u0440\u0438","Serveurs")]:[tx("Source","\u0414\u0436\u0435\u0440\u0435\u043b\u043e","Source"),tx("Transform","\u041e\u0431\u0440\u043e\u0431\u043a\u0430","Traitement"),tx("Warehouse","\u0421\u0445\u043e\u0432\u0438\u0449\u0435","Entrep\u00f4t")]
  const icons=ops?["\u{1F310}","\u{2696}\u{FE0F}","\u{1F5A5}\u{FE0F}"]:["\u{1F4E5}","\u{2699}\u{FE0F}","\u{1F5C4}\u{FE0F}"]
  const categories=ops?[tx("Traffic ingress","\u0412\u0445\u0456\u0434\u043d\u0438\u0439 \u0442\u0440\u0430\u0444\u0456\u043a","Trafic entrant"),tx("Request routing","\u041c\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0456\u044f \u0437\u0430\u043f\u0438\u0442\u0456\u0432","Routage des requ\u00eates"),tx("Compute capacity","\u041e\u0431\u0447\u0438\u0441\u043b\u044e\u0432\u0430\u043b\u044c\u043d\u0430 \u043f\u043e\u0442\u0443\u0436\u043d\u0456\u0441\u0442\u044c","Capacit\u00e9 de calcul")]:[tx("Ingestion","\u0417\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f","Ingestion"),tx("Transformation","\u0422\u0440\u0430\u043d\u0441\u0444\u043e\u0440\u043c\u0430\u0446\u0456\u044f","Transformation"),tx("Storage","\u0417\u0431\u0435\u0440\u0456\u0433\u0430\u043d\u043d\u044f","Stockage")]
  const previews=ops?[tx("Inspect incoming waves and identify peak client and bot demand.","\u041e\u0446\u0456\u043d\u0438 \u0432\u0445\u0456\u0434\u043d\u0456 \u0445\u0432\u0438\u043b\u0456 \u0439 \u0432\u0456\u0434\u043e\u043a\u0440\u0435\u043c \u043f\u0456\u043a\u043e\u0432\u0456 \u0437\u0430\u043f\u0438\u0442\u0438 \u043a\u043b\u0456\u0454\u043d\u0442\u0456\u0432 \u0442\u0430 \u0431\u043e\u0442\u0456\u0432.","Observe les vagues entrantes et rep\u00e8re le pic des requ\u00eates clients et robots."),tx("See how routing, caching and filtering shape the requests sent downstream.","\u041f\u043e\u0434\u0438\u0432\u0438\u0441\u044c, \u044f\u043a \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0456\u044f, \u043a\u0435\u0448\u0443\u0432\u0430\u043d\u043d\u044f \u0439 \u0444\u0456\u043b\u044c\u0442\u0440\u0430\u0446\u0456\u044f \u0437\u043c\u0456\u043d\u044e\u044e\u0442\u044c \u043f\u043e\u0442\u0456\u043a \u0437\u0430\u043f\u0438\u0442\u0456\u0432.","Observe comment le routage, le cache et le filtrage modifient les requ\u00eates en aval."),tx("Choose replica and queue capacity for the expected workload.","\u0414\u043e\u0431\u0435\u0440\u0438 \u043a\u0456\u043b\u044c\u043a\u0456\u0441\u0442\u044c \u0440\u0435\u043f\u043b\u0456\u043a \u0456 \u043c\u0456\u0441\u0442\u043a\u0456\u0441\u0442\u044c \u0447\u0435\u0440\u0433\u0438 \u043f\u0456\u0434 \u043e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u0435 \u043d\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f.","Choisis la capacit\u00e9 des r\u00e9plicas et de la file selon la charge attendue.")]:[tx("Raw records enter here; check the source contract before processing.","\u0422\u0443\u0442 \u043d\u0430\u0434\u0445\u043e\u0434\u044f\u0442\u044c \u0441\u0438\u0440\u0456 \u0437\u0430\u043f\u0438\u0441\u0438; \u043f\u0435\u0440\u0435\u0432\u0456\u0440 \u043a\u043e\u043d\u0442\u0440\u0430\u043a\u0442 \u0434\u0436\u0435\u0440\u0435\u043b\u0430 \u0434\u043e \u043e\u0431\u0440\u043e\u0431\u043a\u0438.","Les donn\u00e9es brutes arrivent ici; v\u00e9rifie le contrat source avant traitement."),tx("Transformations change the schema, row grain and output cost.","\u0422\u0440\u0430\u043d\u0441\u0444\u043e\u0440\u043c\u0430\u0446\u0456\u0457 \u0437\u043c\u0456\u043d\u044e\u044e\u0442\u044c \u0441\u0445\u0435\u043c\u0443, \u0437\u0435\u0440\u043d\u043e \u0440\u044f\u0434\u043a\u0430 \u0439 \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0443.","Les transformations modifient le sch\u00e9ma, le grain et le co\u00fbt du r\u00e9sultat."),tx("Store curated data with a clear grain and repeatable load strategy.","\u0417\u0431\u0435\u0440\u0456\u0433\u0430\u0439 \u043f\u0456\u0434\u0433\u043e\u0442\u043e\u0432\u043b\u0435\u043d\u0456 \u0434\u0430\u043d\u0456 \u0437 \u0447\u0456\u0442\u043a\u0438\u043c \u0437\u0435\u0440\u043d\u043e\u043c \u0456 \u043f\u043e\u0432\u0442\u043e\u0440\u044e\u0432\u0430\u043d\u0438\u043c \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f\u043c.","Stocke les donn\u00e9es pr\u00e9par\u00e9es avec un grain clair et un chargement rejouable.")]
  const details=ops?[tx("Traffic enters in discrete waves. Separate legitimate clients from bots and read the peak before sizing the service.","\u0422\u0440\u0430\u0444\u0456\u043a \u043d\u0430\u0434\u0445\u043e\u0434\u0438\u0442\u044c \u043e\u043a\u0440\u0435\u043c\u0438\u043c\u0438 \u0445\u0432\u0438\u043b\u044f\u043c\u0438. \u0412\u0456\u0434\u043e\u043a\u0440\u0435\u043c \u043b\u0435\u0433\u0456\u0442\u0438\u043c\u043d\u0438\u0445 \u043a\u043b\u0456\u0454\u043d\u0442\u0456\u0432 \u0432\u0456\u0434 \u0431\u043e\u0442\u0456\u0432 \u0456 \u0432\u0438\u0437\u043d\u0430\u0447 \u043f\u0456\u043a \u0434\u043e \u0440\u043e\u0437\u0440\u0430\u0445\u0443\u043d\u043a\u0443 \u043f\u043e\u0442\u0443\u0436\u043d\u043e\u0441\u0442\u0456 \u0441\u0435\u0440\u0432\u0456\u0441\u0443.","Le trafic arrive par vagues. S\u00e9pare les clients l\u00e9gitimes des robots et rep\u00e8re le pic avant de dimensionner le service."),tx("The routing layer applies the available load balancer, cache and filtering rules. Their order affects latency, capacity and request loss.","\u0420\u0456\u0432\u0435\u043d\u044c \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0456\u0457 \u0437\u0430\u0441\u0442\u043e\u0441\u043e\u0432\u0443\u0454 \u0431\u0430\u043b\u0430\u043d\u0441\u0443\u0432\u0430\u043b\u044c\u043d\u0438\u043a, \u043a\u0435\u0448 \u0456 \u043f\u0440\u0430\u0432\u0438\u043b\u0430 \u0444\u0456\u043b\u044c\u0442\u0440\u0430\u0446\u0456\u0457. \u0407\u0445\u043d\u0456\u0439 \u043f\u043e\u0440\u044f\u0434\u043e\u043a \u0432\u043f\u043b\u0438\u0432\u0430\u0454 \u043d\u0430 \u0437\u0430\u0442\u0440\u0438\u043c\u043a\u0443, \u043f\u043e\u0442\u0443\u0436\u043d\u0456\u0441\u0442\u044c \u0456 \u0432\u0442\u0440\u0430\u0442\u0438 \u0437\u0430\u043f\u0438\u0442\u0456\u0432.","La couche de routage applique le r\u00e9partiteur, le cache et les r\u00e8gles de filtrage. Leur ordre influence la latence, la capacit\u00e9 et les pertes."),tx("Replicas serve routed requests while autoscaling and queues respond to demand. Balance throughput, failures and cost within the scenario limits.","\u0420\u0435\u043f\u043b\u0456\u043a\u0438 \u043e\u0431\u0441\u043b\u0443\u0433\u043e\u0432\u0443\u044e\u0442\u044c \u0441\u043f\u0440\u044f\u043c\u043e\u0432\u0430\u043d\u0456 \u0437\u0430\u043f\u0438\u0442\u0438, \u0430 \u0430\u0432\u0442\u043e\u0441\u043a\u0435\u0439\u043b\u0456\u043d\u0433 \u0456 \u0447\u0435\u0440\u0433\u0430 \u0440\u0435\u0430\u0433\u0443\u044e\u0442\u044c \u043d\u0430 \u043d\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f. \u0417\u0431\u0430\u043b\u0430\u043d\u0441\u0443\u0439 \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u043d\u0443 \u0437\u0434\u0430\u0442\u043d\u0456\u0441\u0442\u044c, \u0437\u0431\u043e\u0457 \u0442\u0430 \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c \u0443 \u043c\u0435\u0436\u0430\u0445 \u0441\u0446\u0435\u043d\u0430\u0440\u0456\u044e.","Les r\u00e9plicas traitent les requ\u00eates rout\u00e9es; l\u2019autoscaling et la file r\u00e9agissent \u00e0 la demande. \u00c9quilibre d\u00e9bit, pannes et co\u00fbt selon les limites du sc\u00e9nario.")]:[tx("The source supplies events to the pipeline. Validate identifiers, timestamps, missing values and duplicates before transformations.","\u0414\u0436\u0435\u0440\u0435\u043b\u043e \u043f\u0435\u0440\u0435\u0434\u0430\u0454 \u043f\u043e\u0434\u0456\u0457 \u0432 \u043f\u0430\u0439\u043f\u043b\u0430\u0439\u043d. \u0414\u043e \u0442\u0440\u0430\u043d\u0441\u0444\u043e\u0440\u043c\u0430\u0446\u0456\u0439 \u043f\u0435\u0440\u0435\u0432\u0456\u0440 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440\u0438, \u0447\u0430\u0441\u043e\u0432\u0456 \u043c\u0456\u0442\u043a\u0438, \u043f\u0440\u043e\u043f\u0443\u0441\u043a\u0438 \u0439 \u0434\u0443\u0431\u043b\u0456\u043a\u0430\u0442\u0438.","La source fournit les \u00e9v\u00e9nements au pipeline. V\u00e9rifie les identifiants, dates, valeurs manquantes et doublons avant les transformations."),tx("Apply filters, joins, window logic and aggregations. Check how operation order changes the target schema and row grain.","\u0417\u0430\u0441\u0442\u043e\u0441\u043e\u0432\u0443\u0439 \u0444\u0456\u043b\u044c\u0442\u0440\u0438, JOIN, \u0432\u0456\u043a\u043e\u043d\u043d\u0456 \u0444\u0443\u043d\u043a\u0446\u0456\u0457 \u0442\u0430 \u0430\u0433\u0440\u0435\u0433\u0430\u0446\u0456\u0457. \u041f\u0435\u0440\u0435\u0432\u0456\u0440, \u044f\u043a \u043f\u043e\u0440\u044f\u0434\u043e\u043a \u043e\u043f\u0435\u0440\u0430\u0446\u0456\u0439 \u0437\u043c\u0456\u043d\u044e\u0454 \u0446\u0456\u043b\u044c\u043e\u0432\u0443 \u0441\u0445\u0435\u043c\u0443 \u0439 \u0437\u0435\u0440\u043d\u043e \u0440\u044f\u0434\u043a\u0430.","Applique filtres, jointures, fen\u00eatres et agr\u00e9gations. V\u00e9rifie comment l\u2019ordre change le sch\u00e9ma cible et le grain des lignes."),tx("Write curated results to analytical storage. Check idempotency, partition strategy and the final contract before rerunning a load.","\u0417\u0430\u043f\u0438\u0441\u0443\u0439 \u043f\u0456\u0434\u0433\u043e\u0442\u043e\u0432\u043b\u0435\u043d\u0438\u0439 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 \u0432 \u0430\u043d\u0430\u043b\u0456\u0442\u0438\u0447\u043d\u0435 \u0441\u0445\u043e\u0432\u0438\u0449\u0435. \u041f\u0435\u0440\u0435\u0434 \u043f\u043e\u0432\u0442\u043e\u0440\u043d\u0438\u043c \u0437\u0430\u043f\u0443\u0441\u043a\u043e\u043c \u043f\u0435\u0440\u0435\u0432\u0456\u0440 \u0456\u0434\u0435\u043c\u043f\u043e\u0442\u0435\u043d\u0442\u043d\u0456\u0441\u0442\u044c, \u043f\u0430\u0440\u0442\u0438\u0446\u0456\u044e\u0432\u0430\u043d\u043d\u044f \u0439 \u0444\u0456\u043d\u0430\u043b\u044c\u043d\u0438\u0439 \u043a\u043e\u043d\u0442\u0440\u0430\u043a\u0442.","\u00c9cris les r\u00e9sultats pr\u00e9par\u00e9s dans l\u2019entrep\u00f4t analytique. V\u00e9rifie l\u2019idempotence, le partitionnement et le contrat final avant de relancer le chargement.")]
  const focusPoints=ops?[tx("Peak requests, bot share and the traffic rate the service must absorb.","\u041f\u0456\u043a\u043e\u0432\u0456 \u0437\u0430\u043f\u0438\u0442\u0438, \u0447\u0430\u0441\u0442\u043a\u0443 \u0431\u043e\u0442\u0456\u0432 \u0456 \u0448\u0432\u0438\u0434\u043a\u0456\u0441\u0442\u044c \u0442\u0440\u0430\u0444\u0456\u043a\u0443, \u044f\u043a\u0443 \u043c\u0430\u0454 \u0432\u0438\u0442\u0440\u0438\u043c\u0430\u0442\u0438 \u0441\u0435\u0440\u0432\u0456\u0441.","Le pic, la part des robots et le d\u00e9bit que le service doit absorber."),tx("Cache-hit rate, balanced distribution, latency and requests dropped by rules.","\u0427\u0430\u0441\u0442\u043a\u0443 \u0432\u043b\u0443\u0447\u0430\u043d\u044c \u0443 \u043a\u0435\u0448, \u0440\u0456\u0432\u043d\u043e\u043c\u0456\u0440\u043d\u0456\u0441\u0442\u044c \u0440\u043e\u0437\u043f\u043e\u0434\u0456\u043b\u0443, \u0437\u0430\u0442\u0440\u0438\u043c\u043a\u0443 \u0439 \u0437\u0430\u043f\u0438\u0442\u0438, \u0432\u0456\u0434\u043a\u0438\u043d\u0443\u0442\u0456 \u043f\u0440\u0430\u0432\u0438\u043b\u0430\u043c\u0438.","Le taux de cache, la r\u00e9partition, la latence et les requ\u00eates rejet\u00e9es par les r\u00e8gles."),tx("Replica limits, queue drain, autoscaling delay, failed capacity and simulated cost.","\u041c\u0435\u0436\u0456 \u0440\u0435\u043f\u043b\u0456\u043a, \u0441\u043f\u043e\u0440\u043e\u0436\u043d\u0435\u043d\u043d\u044f \u0447\u0435\u0440\u0433\u0438, \u0437\u0430\u0442\u0440\u0438\u043c\u043a\u0443 \u0430\u0432\u0442\u043e\u0441\u043a\u0435\u0439\u043b\u0456\u043d\u0433\u0443, \u0432\u0442\u0440\u0430\u0442\u0438 \u043f\u043e\u0442\u0443\u0436\u043d\u043e\u0441\u0442\u0456 \u0442\u0430 \u0443\u043c\u043e\u0432\u043d\u0443 \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c.","Les limites de r\u00e9plicas, la vidange de file, le d\u00e9lai d\u2019autoscaling, les pannes et le co\u00fbt simul\u00e9.")]:[tx("Stable keys, event time, null handling and duplicate policy at ingestion.","\u0421\u0442\u0430\u0431\u0456\u043b\u044c\u043d\u0456 \u043a\u043b\u044e\u0447\u0456, \u0447\u0430\u0441 \u043f\u043e\u0434\u0456\u0457, \u043e\u0431\u0440\u043e\u0431\u043a\u0443 NULL \u0456 \u043f\u043e\u043b\u0456\u0442\u0438\u043a\u0443 \u0434\u0443\u0431\u043b\u0456\u043a\u0430\u0442\u0456\u0432 \u043d\u0430 \u0432\u0445\u043e\u0434\u0456.","Les cl\u00e9s stables, l\u2019heure d\u2019\u00e9v\u00e9nement, les NULL et les doublons \u00e0 l\u2019ingestion."),tx("Output columns, row grain, deterministic ties and the cost of each operation.","\u0412\u0438\u0445\u0456\u0434\u043d\u0456 \u043a\u043e\u043b\u043e\u043d\u043a\u0438, \u0437\u0435\u0440\u043d\u043e \u0440\u044f\u0434\u043a\u0430, \u0434\u0435\u0442\u0435\u0440\u043c\u0456\u043d\u043e\u0432\u0430\u043d\u0443 \u043e\u0431\u0440\u043e\u0431\u043a\u0443 \u0440\u0456\u0432\u043d\u043e\u0441\u0442\u0435\u0439 \u0456 \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0456\u0439.","Les colonnes de sortie, le grain, les \u00e9galit\u00e9s d\u00e9terministes et le co\u00fbt des op\u00e9rations."),tx("Idempotent writes, partitions, schema compatibility and safe backfills.","\u0406\u0434\u0435\u043c\u043f\u043e\u0442\u0435\u043d\u0442\u043d\u0438\u0439 \u0437\u0430\u043f\u0438\u0441, \u043f\u0430\u0440\u0442\u0438\u0446\u0456\u0457, \u0441\u0443\u043c\u0456\u0441\u043d\u0456\u0441\u0442\u044c \u0441\u0445\u0435\u043c\u0438 \u0439 \u0431\u0435\u0437\u043f\u0435\u0447\u043d\u0435 \u0434\u043e\u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f \u0456\u0441\u0442\u043e\u0440\u0456\u0457.","Les \u00e9critures idempotentes, partitions, compatibilit\u00e9 du sch\u00e9ma et backfills s\u00fbrs.")]
  const technologies=ops?[["HTTP","DNS","TLS"],["NGINX","Load balancer","Redis"],["Linux","Docker","Kubernetes"]]:[["Kafka","REST API","CSV / JSON"],["SQL","Python","dbt"],["PostgreSQL","BigQuery","Snowflake"]]
  const technologyLabel=tx("Example technologies","\u041f\u0440\u0438\u043a\u043b\u0430\u0434\u0438 \u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0456\u0439","Technologies possibles")
  const focusLabel=tx("What to watch","\u041d\u0430 \u0449\u043e \u0437\u0432\u0435\u0440\u043d\u0443\u0442\u0438 \u0443\u0432\u0430\u0433\u0443","Points \u00e0 surveiller")
  const inspectLabel=tx("Explore","\u0414\u043e\u0441\u043b\u0456\u0434\u0438\u0442\u0438","D\u00e9couvrir")
  const chooseHint=tx("Hover for a tech preview; click for the full guide.","\u041d\u0430\u0432\u0435\u0434\u0438 \u0434\u043b\u044f \u043a\u043e\u0440\u043e\u0442\u043a\u043e\u0433\u043e \u043e\u0433\u043b\u044f\u0434\u0443 \u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0456\u0439; \u043d\u0430\u0442\u0438\u0441\u043d\u0438 \u0434\u043b\u044f \u043f\u043e\u0432\u043d\u043e\u0433\u043e \u043f\u043e\u044f\u0441\u043d\u0435\u043d\u043d\u044f.","Survole pour l\u2019aper\u00e7u des technologies; clique pour le guide complet.")
  const closeLabel=tx("Close","\u0417\u0430\u043a\u0440\u0438\u0442\u0438","Fermer")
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
  useEffect(()=>()=>{if(hideTimer.current!==null)window.clearTimeout(hideTimer.current)},[])
  function activate(i:number){
    if(hideTimer.current!==null)window.clearTimeout(hideTimer.current)
    hideTimer.current=null
    setPreview(i)
    setOpen(i)
  }
  function showPreview(i:number){
    if(hideTimer.current!==null)window.clearTimeout(hideTimer.current)
    hideTimer.current=null
    setPreview(i)
  }
  function hidePreview(){
    if(hideTimer.current!==null)window.clearTimeout(hideTimer.current)
    hideTimer.current=window.setTimeout(()=>{setPreview(null);hideTimer.current=null},240)
  }
  return <>
  <div className="world-wrap">
  <svg className={'world '+(running?'animated':'')} viewBox="0 0 720 280" role="group" aria-label={stageNames.join(' / ')}>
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
      <g className={'map-node '+(activeStage===i?'is-current ':'')+(preview===i?'is-preview':'')} role="button" tabIndex={0} aria-label={`${stageNames[i]}: ${previews[i]}. ${technologies[i].join(', ')}`} aria-haspopup="dialog" aria-current={activeStage===i?'step':undefined}
        onClick={()=>activate(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(i)}}}
        onFocus={()=>showPreview(i)} onBlur={hidePreview}>
      <g className="node-scene" onMouseEnter={()=>showPreview(i)} onMouseLeave={hidePreview}>
      <ellipse className="node-hit" cx={x} cy={y-16} rx="100" ry="133"/>
      <g className="island-slab"><Rock x={x} y={y} s={i===1?1.17:1}/></g>
      <Tree x={x-43} y={y-5} s={i===0?1:.81}/><Tree x={x+39} y={y-7} s={.62}/>
      <g transform={`translate(${x} ${y})`}>
        <g className="figure-motion">
        {i===0?<Hero ops={ops}/>:i===2?<Tower ops={ops}/>:<>
          <ellipse rx="43" ry="18" fill="#193a4a" stroke={clr} strokeWidth="2"/>
          <ellipse rx="33" ry="13" fill="none" stroke={clr} strokeDasharray="3 4"/>
          <g className="float"><path fill="#10283e" stroke={clr} strokeWidth="2.5" d="M-29-55 0-70 29-55 29-25 0-9 -29-25Z"/>
          <path fill={clr} opacity=".76" d="M-29-55 0-70 29-55 0-39Z"/>
          <path d="M0-9V-39L-29-55M0-39 29-55" fill="none" stroke={clr}/>
          <path d="M-16-48V-19M16-48V-19" stroke={clr} strokeWidth="3"/></g></>}
        </g>
      </g>
      </g>
      <text className="node-title" x={x} y={256} fill={activeStage===i?'#ffffff':'#b2c8da'} textAnchor="middle" fontSize="16" fontWeight="800">{stageNames[i]}</text>
      <path className="node-accent" d={`M${x-29} 265 Q${x} 270 ${x+29} 265`} fill="none"/>
      </g>
    </Fragment>)}
    {['M159 149 Q237 174 300 128','M420 128 Q500 174 562 149'].map((d,i)=><g key={i} className={'bridge '+(bridgeHover===i?'is-hover':'')}
      role="button" tabIndex={0} aria-label={`${stageNames[i]} / ${stageNames[i+1]}`} aria-haspopup="dialog"
      onClick={()=>activate(i+1)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(i+1)}}}
      onMouseEnter={()=>{setBridgeHover(i);showPreview(i+1)}} onMouseLeave={()=>{setBridgeHover(null);hidePreview()}}
      onFocus={()=>{setBridgeHover(i);showPreview(i+1)}} onBlur={()=>{setBridgeHover(null);hidePreview()}}>
      <path className="bridge-glow" d={d} fill="none"/>
      <path className="bridge-bed" d={d} fill="none"/>
      <path className="bridge-flow" d={d} stroke={activeStage>i?clr:'#46899d'} fill="none"/>
      <path className="bridge-hit" d={d} fill="none"/>
      {(running||bridgeHover===i)&&[0,1,2].map(k=><rect key={k} className="packet" x="-5" y="-5" width="10" height="10" rx="2" fill={[clr,'#ffcc74','#9bbaff'][k]}>
        <animateMotion path={d} begin={-k*.7+'s'} dur={running?'.85s':'1.25s'} repeatCount="indefinite"/>
      </rect>)}
    </g>)}
  </svg>
  <div className="map-info-slot">
    {preview===null?<p className="stage-hint">{chooseHint}</p>:<aside className="map-tooltip" role="tooltip" onMouseEnter={()=>showPreview(preview)} onMouseLeave={hidePreview}>
      <div className="map-tooltip-title"><span aria-hidden="true">{icons[preview]}</span><div><small>{categories[preview]}</small><strong>{stageNames[preview]}</strong></div></div>
      <p>{previews[preview]}</p>
      <div className="tooltip-tech"><small>{technologyLabel}</small><div className="tech-tags">{technologies[preview].map(name=><span key={name}>{name}</span>)}</div></div>
    </aside>}
  </div>
  </div>
  <div className="stage-picker" role="group" aria-label={chooseHint}>
    {stageNames.map((label,i)=><button key={label} aria-haspopup="dialog" aria-current={activeStage===i?'step':undefined}
      onClick={()=>activate(i)} onMouseEnter={()=>showPreview(i)} onMouseLeave={hidePreview} onFocus={()=>showPreview(i)} onBlur={hidePreview}>
      <span className="stage-button-icon" aria-hidden="true">{icons[i]}</span><b>{label}</b><small>{inspectLabel}</small>
    </button>)}
  </div>
  <dialog className="stage-dialog" ref={dialog} onCancel={()=>setOpen(null)} onClick={e=>{if(e.target===dialog.current)setOpen(null)}}>
    {open!==null&&<div className="stage-dialog-content">
      <button className="stage-dialog-close" aria-label={closeLabel} onClick={()=>setOpen(null)}><X aria-hidden="true"/></button>
      <small>{categories[open]}</small><h2><span aria-hidden="true">{icons[open]}</span> {stageNames[open]}</h2>
      <p>{details[open]}</p>
      <section className="dialog-section"><strong><Wrench aria-hidden="true"/> {technologyLabel}</strong><div className="tech-tags">{technologies[open].map(name=><span key={name}>{name}</span>)}</div></section>
      <section className="dialog-section"><strong><Target aria-hidden="true"/> {focusLabel}</strong><p>{focusPoints[open]}</p></section>
    </div>}
  </dialog>
  </>
}
