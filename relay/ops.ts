import { parse, stringify } from 'yaml'
export const parts={
  pods:'Replicas|Репліки|Réplicas',
  lb:'Load balancer|Балансувальник|Répartiteur',
  cache:'Read cache|Кеш читання|Cache de lecture',
  queue:'Queue|Черга|File',
  firewall:'Firewall|Фаєрвол|Pare-feu',
  scale:'Autoscaling|Автомасштабування|Mise à l’échelle auto.'
}
export type Setting=keyof typeof parts
export const settings=Object.keys(parts) as Setting[]
export type Config=Record<Setting,number>
export const empty:Config={pods:1,lb:0,cache:0,queue:0,firewall:0,scale:0}
const objectives=[
  'Route a second replica|Залучи другу репліку|Active un deuxième réplica',
  'Offload repeated reads|Розвантаж повторні читання|Allège les lectures répétées',
  'Absorb the traffic spike|Витримай сплеск запитів|Absorbe le pic de trafic',
  'Drain the backlog|Спорожни чергу|Résorbe la file',
  'Survive a pod failure|Переживи відмову подів|Résiste à une panne de pods',
  'Keep bots off the servers|Зупини ботів перед серверами|Filtre les robots en amont',
  'Handle a rising load|Витримай зростання навантаження|Suis la montée en charge',
  'Keep serving during restarts|Підтримай сервіс під час перезапуску|Tiens pendant le redémarrage',
  'Cut the operating bill|Скороти операційні витрати|Réduis la facture',
  'Protect the checkout|Захисти оплату замовлень|Protège le paiement'
]
export function objective(n:number){
  if(n>1&&n<=5)return 'Scale for the next peak|Підготуйся до піку|Anticipe le prochain pic'
  return objectives[Math.floor((n-1)/5)]
}
export function startConfig(n:number){
  const {cap,allowed}=scenario(n)
  const c={...empty}
  if(n>=41&&n<46){
    c.pods=cap
    for(const k of allowed.slice(1))c[k]=1
  }else if(n%5===0||n>=21){
    c.pods=Math.max(1,Math.floor(cap/2))
    c.lb=1
  }
  if(traffic(n,c).pass)return {...empty}
  return c
}
export const effect:Record<Setting,string>={
  pods:'40 requests per wave each. $5 per active replica per wave.|40 запитів за хвилю на репліку. $5 за активну репліку за хвилю.|40 requêtes par vague et par réplica. 5 $ par réplica actif par vague.',
  lb:'Distributes traffic across all healthy replicas. $2 per wave.|Розподіляє запити між справними репліками. $2 за хвилю.|Répartit le trafic entre les réplicas sains. 2 $ par vague.',
  cache:'Serves the cacheable share before the backend. $4 per wave.|Обслуговує кешовану частку до бекенду. $4 за хвилю.|Traite la part en cache avant le serveur. 4 $ par vague.',
  queue:'Holds 70 requests for later waves. Drain by the end. $3 per wave.|Накопичує до 70 запитів. Спорожни до кінця. $3 за хвилю.|Retient 70 requêtes à traiter avant la fin. 3 $ par vague.',
  firewall:'Blocks bot requests before routing. $2 per wave.|Зупиняє ботів до маршрутизації. $2 за хвилю.|Bloque les robots avant le routage. 2 $ par vague.',
  scale:'Adds up to 3 replicas one wave after a peak. $1 per wave plus replicas.|Додає до 3 реплік наступної хвилі після піку. $1 за хвилю плюс репліки.|Ajoute jusqu’à 3 réplicas à la vague suivante. 1 $ par vague plus les réplicas.'
}
// [legitimate traffic, read hit %, failed pods, bot peak, replica cap, max backlog]
type Spec=[number[],number,number,number,number,number]
const specs:Spec[]=[
 [[22,54,28],0,0,0,2,0],[[36,81,21],0,0,0,3,0],[[53,90,57],0,0,0,4,0],[[72,120,85],0,0,0,4,0],[[81,161,78,36],0,0,0,5,0],
 [[30,70,40],50,0,0,1,0],[[55,114,70],35,0,0,2,0],[[170,200,140],60,0,0,3,0],[[20,89,90],55,0,0,2,0],[[301,360,204,89],70,0,0,3,0],
 [[38,98,30],25,0,0,4,0],[[132,210,191],45,0,0,5,0],[[48,160,20],40,0,0,4,0],[[112,320,160],50,0,0,5,0],[[130,401,260,32],55,0,0,5,0],
 [[22,62,10],0,0,0,1,28],[[70,123,30],0,0,0,2,50],[[28,120,54,35],25,0,0,2,20],[[101,203,89,32],20,0,0,3,45],[[37,225,177,30,5],40,0,0,3,30],
 [[32,39,36],0,1,0,2,0],[[50,120,67],0,1,0,4,0],[[32,176,45],45,1,0,4,25],[[50,100,20,10],0,2,0,4,28],[[42,250,120,48],40,2,0,5,38],
 [[39,40,18],0,0,87,1,0],[[58,70,34],0,0,170,3,0],[[52,168,72],60,0,150,2,0],[[95,162,52,32],30,1,140,4,20],[[68,288,110,64],50,1,320,4,30],
 [[40,90,150,60,34],0,0,0,4,55],[[30,75,111,20,25,12],0,0,0,3,35],[[75,132,198,90,40,15,15],30,0,0,5,30],[[50,110,259,50,35,25,15],45,0,135,5,60],[[75,163,320,155,35,25,15],40,1,240,6,60],
 [[50,90,80,30],0,1,0,4,15],[[29,175,82,105,34],40,1,140,4,28],[[115,220,155,50],50,2,80,5,40],[[80,160,70,60,20],25,2,0,5,10],[[38,200,275,136,40],35,2,175,6,50],
 [[20,150,26,31,19],40,0,85,6,55],[[65,184,180,48],35,0,100,6,38],[[125,258,99,60],50,1,0,6,32],[[25,180,232,15,12],60,1,95,6,58],[[33,110,180,222,120,34],25,1,95,7,58],
 [[51,285,212,112,30],50,1,220,5,28],[[110,309,145,69],45,2,240,6,60],[[35,275,385,97,56],50,2,380,7,59],[[45,212,240,318,54,28],25,2,400,7,52],[[40,400,550,300,90,15,20,20],60,2,520,7,63]
]
export function scenario(n:number){
  const [hits,ratio,down,bots,cap,lag]=specs[n-1]
  const waves=hits.map((load,i)=>({load,down:i===1||n>=36&&i===2?down:0,bots:i===1?bots:i===2?Math.floor(bots/2):0}))
  return {waves,ratio,cap,lag,incident:n%5===0||!!(bots||down),allowed:settings.slice(0,n<=5?2:n<=15?3:n<=25?4:n<=30?5:6)}
}
export type Wave=ReturnType<typeof scenario>['waves'][number] & {cached:number,ready:number,active:number,capacity:number,served:number,lost:number,waiting:number,cost:number,blocked:number}
export function traffic(n:number,c:Config){
  const {ratio,lag,cap,waves}=scenario(n)
  let waiting=0,cost=0,lost=0,active=c.pods
  const frames:Wave[]=[]
  for(const w of waves){
    const cached=c.cache?Math.floor(w.load*ratio/100):0
    const ready=Math.max(0,active-w.down)
    const capacity=(c.lb?ready:Math.min(1,ready))*40
    const blocked=c.firewall?w.bots:0
    const demand=w.load-cached+waiting
    const served=Math.min(demand,Math.max(0,capacity-(w.bots-blocked)))
    waiting=c.queue?Math.min(70,demand-served):0
    lost+=demand-served-waiting
    cost+=active*5+2*c.lb+4*c.cache+3*c.queue+2*c.firewall+c.scale
    frames.push({...w,cached,ready,active,capacity,served,waiting,lost,cost,blocked})
    if(c.scale)active=Math.min(cap,c.pods+3,Math.max(c.pods,Math.ceil((demand+w.bots-blocked)/40)))
  }
  const peak=Math.max(...frames.map(w=>w.waiting))
  const withinLimit=n<41||n>45||cost<=limits[n-41]
  return {frames,pass:!lost&&!waiting&&peak<=lag&&withinLimit,peak,cost}
}
export const limits=[80,108,135,145,187]
const cache=new Map<number,{budget:number,best:Config}>()
export function optimum(n:number){
  if(!cache.has(n)){
    const {cap,allowed}=scenario(n)
    let budget=Infinity,best=empty
    for(let pods=1;pods<=cap;pods++)for(let mask=0;mask<2**(allowed.length-1);mask++){
      const c={...empty,pods}
      allowed.slice(1).forEach((k,i)=>c[k]=(mask>>i)&1)
      const result=traffic(n,c)
      if(result.pass&&result.cost<budget){budget=result.cost;best=c}
    }
    cache.set(n,{budget,best})
  }
  return cache.get(n)!
}
export function opsMode(n:number){return n<=15?'compose':n<=35?'yaml':'hcl'}
export function manifest(c:Config,n:number){
  const {pods,...params}=c
  const env=Object.entries(params).map(([k,v])=>({name:k.toUpperCase(),value:String(v)}))
  if(n<=15)return stringify({services:{api:{image:'relay-api:1',deploy:{replicas:pods},environment:Object.fromEntries(env.map(e=>[e.name,e.value]))}}})
  if(n<=35)return stringify({apiVersion:'apps/v1',kind:'Deployment',metadata:{name:'relay'},spec:{replicas:pods,selector:{matchLabels:{app:'relay'}},template:{metadata:{labels:{app:'relay'}},spec:{containers:[{name:'api',image:'relay-api:1',env}]}}}})
  return 'locals {\n  relay = {\n'+settings.map(k=>'    '+k+' = '+c[k]).join('\n')+'\n  }\n}\n'
}
export function parseConfig(code:string,n:number){
  const c={...empty}
  const {cap,allowed}=scenario(n)
  if(code.length>3000)throw Error('config')
  if(n>35){
    const match=/^\s*locals\s*\{\s*relay\s*=\s*\{([^{}]*)\}\s*\}\s*$/.exec(code)
    if(!match)throw Error('config')
    const seen=new Set()
    for(const line of match[1].trim().split(/\r?\n/)){
      const m=/^\s*(\w+)\s*=\s*(\d+)\s*$/.exec(line)
      if(!m||!Object.hasOwn(empty,m[1])||seen.has(m[1]))throw Error('config')
      seen.add(m[1])
      c[m[1] as Setting]=Number(m[2])
    }
    if(seen.size!==settings.length) throw Error('config')
  }else{
    const doc=parse(code,{maxAliasCount:0})
    const spec=n<=15?doc.services.api:doc.spec
    c.pods=n<=15?spec.deploy.replicas:spec.replicas
    const env=n<=15?spec.environment:Object.fromEntries(spec.template.spec.containers[0].env.map((e:any)=>[e.name,e.value]))
    for(const key of settings.slice(1)) c[key]=Number(env[key.toUpperCase()])
    const normalize=(s:unknown)=>JSON.stringify(s,(_,val)=>val && typeof val==='object'&&!Array.isArray(val)?Object.fromEntries(Object.entries(val).sort(([a],[b])=>a.localeCompare(b))):val)
    if(normalize(doc)!==normalize(parse(manifest(c,n))))throw Error('config')
  }
  for(const k of settings)if(!Number.isInteger(c[k])||c[k]<(k==='pods'?1:0)||c[k]>(k==='pods'?cap:allowed.includes(k)?1:0))throw Error('config')
  return c
}
