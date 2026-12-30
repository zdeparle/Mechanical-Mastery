import assert from 'node:assert/strict'
import {readFileSync,readdirSync,writeFileSync,existsSync} from 'node:fs'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Diagram,type Drawing} from '../src/degree/figures/Ink'
import {checkDiagram} from './check-static-books'

const base='src/degree/figures/papers'
const ledger='scripts/paper-figures.json'

/** A drawing goes with one issued problem. The same form and question
 * number in a different edition may use different dimensions altogether. */
export function paperFigures(){
  const names=new Set<string>()
  for(const dir of readdirSync(base)){
    assert(/^[a-z0-9]+$/.test(dir),dir)
    for(const file of readdirSync(base+'/'+dir)){
      assert(/^(mid|final)-[ab]-[0-9a-f]{16}\.tsx$/.test(file),file)
      names.add(dir+'/'+file.slice(0,-4))
    }
  }
  const index:Record<string,number[]>={}
  return {
    async link(key:string,length:number){
      if(!names.delete(key))return ''
      const rows:Record<number,Drawing>=(await import('../'+base+'/'+key+'.tsx')).default
      const slots=Object.keys(rows).map(Number)
      assert(slots.length,key)
      for(const n of slots){
        const id=key+' #'+n
        assert(Number.isInteger(n)&&n>0&&n<=length,id)
        const item=rows[n]
        assert(item?.name.trim()&&item.description.trim().length>=32&&item.lines,id)
        assert(Number.isFinite(item.height)&&item.height>=50&&Number.isFinite(item.width??420)&&(item.width??420)>=240,id)
        const markup=renderToStaticMarkup(createElement(Diagram,{item,folio:'Fig. '+n}))
        checkDiagram(markup,id)
        assert(markup.includes('role="img"')&&markup.includes('tabindex="0"')&&markup.includes('Enlarge diagram'),id)
      }
      index[key]=slots
      return ",drawings:{slots:"+JSON.stringify(slots)+",read:()=>import('./figures/papers/"+key+"').then(m=>m.default)}"
    },
    finish(write:boolean){
      assert.equal(names.size,0,'Drawing without an issued paper '+[...names].join(', '))
      const previous:Record<string,number[]>=existsSync(ledger)?JSON.parse(readFileSync(ledger,'utf8')):{}
      for(const [key,slots] of Object.entries(previous)){
        for(const n of slots)assert(index[key]?.includes(n),'Keep the earlier drawing for '+key+' #'+n)
      }
      const listing=Object.keys(index).sort().map(key=>'  '+JSON.stringify(key)+': '+JSON.stringify(index[key]))
      const data='{\n'+listing.join(',\n')+'\n}\n'
      if(write)writeFileSync(ledger,data)
      else assert.equal(readFileSync(ledger,'utf8'),data,'Check the drawing index with npm run courses:index')
    }
  }
}
