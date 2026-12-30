import tasks from './missions.json'
import {blocks,sources,type Table} from './catalog'
import type {SqlJsStatic} from 'sql.js'

export function mission(n:number){
  const [answer,title]=tasks[n-1]
  const plan=answer.split(' ')
  const extras=[
    'paid refund valid pos min small count total','valid fill uniq pos paid min count refund',
    'recent early latest first valid fill uniq paid','day nday region keys count maxclient big client',
    'paid refund total day region latest client big valid','east west small min paid valid uniq recent',
    'latest first pos keys client nclient paid refund','join left unknown pro tier ntier client paid',
    'net region total early recent left join tier pro','paid latest join left pro net day tier unknown client big'
  ][Math.floor((n-1)/5)]
  const palette=[...new Set([...extras.split(' '),...plan])].sort((a,b)=>Object.keys(blocks).indexOf(a)-Object.keys(blocks).indexOf(b))
  return {title,plan,palette,incident:n%5===0 || n>45, budget:cost(plan)}
}
function cost(ids:string[]){return 1+ids.reduce((v,id)=>v+(/^(latest|first|join|left)$/.test(id)?4:/GROUP BY|DISTINCT/.test(blocks[id].sql)?2:1),0)}
export function sql(ids:string[]){
  if(!ids.length)return 'SELECT * FROM events'
  const parts=ids.map((id,i)=>blocks[id].sql.replace('@',i?'s'+i:'events'))
  const last=parts.pop()
  return (parts.length?'WITH '+parts.map((part,i)=>`s${i+1} AS (\n  ${part}\n)`).join(',\n')+'\n':'')+last
}
export function python(ids:string[]){
  return 'result = (\n    events\n'+ids.map(id=>'    '+blocks[id].py+'\n').join('')+')'
}
// Only chains with known semantics can round-trip to the visual board.
export function parseChain(code:string,mode:string,palette:string[]){
  if(code.length>4096) return null
  const norm=(s:string)=>s.replace(/'[^']*'|"[^"]*"|\s+/g,x=>x.trim()?x:'').replace(/;$/,'')
  const parts=mode==='sql'?code.trim().replace(/^WITH\s+/i,'').split(/\)\s*,?\s*(?=s\d+\s+AS\s*\(|SELECT\b)/i):code.trim().split('\n').slice(2,-1)
  const ids:string[]=[]
  if(norm(code)===norm(mode==='sql'?sql([]):python([])))return []
  for(const part of parts){
    const i=ids.length
    const id=palette.find(key=>norm(mode==='sql'?blocks[key].sql.replace('@',i?'s'+i:'events'):blocks[key].py)===norm(part.replace(/^s\d+\s+AS\s*\(\s*/i,'')))
    if(!id)return null
    ids.push(id)
  }
  if(ids.length>12 || norm(mode==='sql'?sql(ids):python(ids))!==norm(code)) return null
  return ids
}
export type Frame = {table:Table,name:string}
export type DataRun={frames:Frame[],target:Table,pass:boolean,other:boolean,cost:number}
export function matches(a:Table,b:Table){
  const rows=(t:Table)=>t.values.map(r=>JSON.stringify(r)).sort()
  return a.columns.join(',')===b.columns.join(',') && JSON.stringify(rows(a))===JSON.stringify(rows(b))
}
export function simulate(SQL:SqlJsStatic,n:number,ids:string[],custom?:string):DataRun{
  const {plan}=mission(n)
  const frames:Frame[]=[]
  let pass=true, other=true, target:Table={columns:[],values:[]}
  const query=custom??sql(ids)
  if(query.length>4096 || !/^\s*(SELECT|WITH)\s/i.test(query) || /;[\s\S]*\S|--|\/\*|\b(attach|pragma|load_extension|writefile|readfile|recursive|randomblob|zeroblob|printf|format|insert|update|delete|create|replace|drop|detach)\b/i.test(query.trim()))throw Error('query')
  for(let variant=0;variant<3;variant++){
    const db=new SQL.Database()
    try {
      const tables=sources(n,variant)
      for(const [name,table] of Object.entries(tables)){
        db.run(`CREATE TABLE ${name} (${table.columns.join(',')})`)
        for(const row of table.values) db.run(`INSERT INTO ${name} VALUES (${row.map(()=>'?').join(',')})`,row)
      }
      db.run('PRAGMA query_only=ON')
      const read=(q:string)=>{
        const s=db.prepare(q)
        try{
          const table:Table={columns:s.getColumnNames(),values:[]}
          while(s.step()){
            const row=s.get()
            if(table.values.length>=100 || row.some(v=>v instanceof Uint8Array || String(v).length>100))throw Error('limit')
            table.values.push(row as Table['values'][number])
          }
          return table
        }finally{s.free()}
      }
      const expected=read(sql(plan))
      const actual=read(query)
      const ok=matches(actual,expected)
      if(!variant){
        target=expected
        pass=ok
        if(custom!=null)frames.push({name:'SQL',table:actual})
        else ids.forEach((id,i)=>frames.push({name:id,table:read(sql(ids.slice(0,i+1)))}))
        frames.push({name:'out',table:actual})
      }else other=other&&ok
    }finally{db.close()}
  }
  const spend=custom==null?cost(ids):1+(query.match(/\b(select|where|group|distinct|over|join|order|union)\b/gi)||[]).length-1
  return {frames,target,pass,other,cost:Math.max(1,spend)}
}
