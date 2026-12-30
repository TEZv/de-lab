import {build} from 'esbuild'
import {copyFileSync, mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'

if(process.argv.includes('--test')){
  try {
    await build({entryPoints:['test.ts'],outfile:'.test.cjs',bundle:true,platform:'node',packages:'external'})
    execFileSync(process.execPath,['.test.cjs'],{stdio:'inherit'})
  } finally {rmSync('.test.cjs',{force:true})}
} else {
  const outdir='../interactive/relay'
  mkdirSync(outdir,{recursive:true})
  await build({entryPoints:['hub.tsx','worker.ts'],outdir,bundle:true,minify:true,legalComments:'eof',
    external:['fs','path','crypto'],loader:{'.woff2':'file','.woff':'file'},target:'es2021',assetNames:'[name]'})
  copyFileSync('node_modules/sql.js/dist/sql-wasm.wasm',outdir+'/sql-wasm.wasm')
  copyFileSync('index.html',outdir+'/index.html')
  const credits=['sql.js/LICENSE','@fontsource/manrope/LICENSE','@fontsource/ibm-plex-mono/LICENSE','lucide-react/LICENSE','yaml/LICENSE','prismjs/LICENSE','react/LICENSE','react-dom/LICENSE']
  writeFileSync(outdir+'/licenses.txt',credits.map(f=>f+'\n'+readFileSync('node_modules/'+f,'utf8')).join('\n\n'))
}
