import {blocks,type Lang,type Track} from './catalog'
import {mission} from './data'
import {empty,parseConfig,manifest,type Config} from './ops'

export type Draft={ids:string[],config:Config,mode:string,code:string}
export type Progress={
  version:1,lang:Lang,stars:Record<string,number>,last:Record<Track,number>,drafts:Record<string,Draft>,name:string
}
export const blank=():Progress=>({version:1,lang:'en',stars:{},last:{de:1,ops:1},drafts:{},name:''})
export const emptyDraft=():Draft=>({ids:[],config:{...empty},mode:'blocks',code:''})
export const key='kosatiks.relay.v1'
export function combineTabs(before:Progress,next:Progress,stored:Progress){
  const result=merge(next,stored)
  result.name=next.name===before.name?stored.name:next.name
  result.drafts={...stored.drafts}
  for(const [k,d] of Object.entries(next.drafts)){
    if(d!==before.drafts[k]||!stored.drafts[k])result.drafts[k]=d
  }
  for(const k of ['de','ops'] as const){
    if(before.last[k]!==next.last[k])result.last[k]=next.last[k]
  }
  return result
}
export const validLevel=(n:number)=>Number.isInteger(n)&&n>=1&&n<=50
export const langOK=(s:any):s is Lang=>['en','ua','fr'].includes(s)
export function restore(raw:string){
  const p=JSON.parse(raw)
  if(p?.version!==1||!langOK(p.lang)||!validLevel(p.last?.de)||!validLevel(p.last.ops)||typeof p.name!=='string'||p.name.length>50)throw Error()
  const safe=blank()
  safe.lang=p.lang
  safe.name=p.name
  safe.last={de:p.last.de,ops:p.last.ops}
  for(const k of ['drafts','stars']){
    if(!p[k]||Array.isArray(p[k])||typeof p[k]!=='object')throw Error()
    for(const id of Object.keys(p[k])){
      const n=Number(id.split('-')[1])
      const de=id.startsWith('de-')
      if(!validLevel(n)||id!==(de?'de-':'ops-')+n)throw Error()
      if(k==='stars'){
        if(![1,2,3].includes(p.stars[id]))throw Error()
        safe.stars[id]=p.stars[id]
      }else{
        const {ids,mode,code,config}=p.drafts[id]
        if(!Array.isArray(ids)||ids.length>12||!ids.every(x=>typeof x==='string'&&Object.hasOwn(blocks,x)&&mission(n).palette.includes(x))
          ||!(de?['blocks','sql','python']:['blocks','config']).includes(mode)||typeof code!=='string'||code.length>4096)throw Error()
        const clean=de?empty:parseConfig(manifest(config,n),n)
        safe.drafts[id]={ids,config:clean,mode,code}
      }
    }
  }
  return safe
}
export function merge(p:Progress,other:Progress){
  const result={...other,lang:p.lang,stars:{...other.stars},drafts:{...other.drafts,...p.drafts}}
  for(const [id,stars] of Object.entries(p.stars))result.stars[id]=Math.max(stars,result.stars[id]||0)
  return result
}
