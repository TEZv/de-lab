import init from 'sql.js'
import {simulate} from './data'
const sqlite=init({locateFile:()=> 'sql-wasm.wasm'})
onmessage=async ({data})=>{
  try{postMessage(simulate(await sqlite,data.n,data.ids,data.custom))}
  catch(e){postMessage({error:String(e).slice(0,160)})}
}
