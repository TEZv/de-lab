import {strict as assert} from 'node:assert'
import init from 'sql.js'
import {mission,parseChain,sql,python,simulate} from './data'
import {traffic,optimum,manifest,parseConfig,empty,startConfig} from './ops'
import {blank,merge,restore,combineTabs,emptyDraft} from './storage'
import {blocks} from './catalog'
async function test(){
  const db=await init()
  const errors:string[]=[]
  for(let n=1;n<=50;n++){
    const {plan,palette,title}=mission(n)
    try{
      assert.equal(title.split('|').length,3)
      assert.deepEqual(parseChain(sql(plan),'sql',palette),plan)
      assert.deepEqual(parseChain(python(plan),'python',palette),plan)
      assert(plan.every(id=>blocks[id].name.split('|').length===3))
      const result=simulate(db,n,plan)
      assert(result.pass&&result.other&&result.target.values.length)
      const zero=simulate(db,n,[])
      assert(!(zero.pass&&zero.other))
    }catch(e){errors.push('DE '+n+' '+String(e))}
    const {budget,best}=optimum(n)
    if(!isFinite(budget)||!traffic(n,best).pass)errors.push('Ops '+n+' impossible')
    if(traffic(n,empty).pass||traffic(n,startConfig(n)).pass)errors.push('Ops '+n+' trivial')
    assert.deepEqual(parseConfig(manifest(best,n),n),best)
    assert.throws(()=>parseConfig('invalid',n))
  }
  assert.throws(()=>simulate(db,1,[],'DELETE FROM events'))
  assert(simulate(db,1,[],'select * from events where amount is not null;').pass)
  assert.deepEqual(errors,[])
  const p=blank()
  p.stars['de-1']=3
  p.drafts['ops-50']={...emptyDraft(),config:optimum(50).best}
  assert.deepEqual(restore(JSON.stringify(p)),p)
  assert.throws(()=>restore(JSON.stringify({...p,stars:{'ops-51':3}})))
  assert.throws(()=>restore(JSON.stringify({...p,drafts:{'de-2':{...emptyDraft(),ids:['missing']}}})))
  assert.equal(merge(p,{...p,stars:{'de-1':1}}).stars['de-1'],3)
  const combined=combineTabs(p,{...p,lang:'fr'}, {...blank(),stars:{'ops-1':3},drafts:{'ops-50':emptyDraft()}})
  assert.equal(combined.stars['de-1']+combined.stars['ops-1'],6)
  assert.deepEqual(combined.drafts['ops-50'],emptyDraft())
  console.log('100 missions passed')
}
test()
