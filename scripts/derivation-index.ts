import {createHash} from 'node:crypto'
import {readFileSync,readdirSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import katex from 'katex'
import {courses} from '../src/degree/catalog'
import {compareFormula,type Application} from '../src/degree/algebra/check'
import {readFormula} from '../src/degree/algebra/reader'
import {substitute} from '../src/degree/algebra/polynomial'
import {dimension,match} from '../src/degree/algebra/dimension'
import type {Week} from '../src/degree/types'

/** Validate the public problems against the same restricted input grammar
 * used by the learner. A revision requires keeping the prior problem. */
export async function indexDerivations(write:boolean){
  const folder='src/degree/algebra/problems'
  const files=readdirSync(folder).filter(s=>s.endsWith('.ts'))
  const ledger='scripts/formula-editions.json'
  const issued:Record<string,string[]>=JSON.parse(readFileSync(ledger,'utf8'))
  const rows:string[]=[],past:string[]=[]
  const prompts=new Set<string>(),titles=new Set<string>(),published=new Set<string>()
  for(const {id:course} of courses){
    if(!files.includes(course+'.ts'))continue
    const items:Application[]=(await import('../'+folder+'/'+course+'.ts')).default
    assert(items.length>0&&items.length<=14,course)
    const proofs=JSON.parse(readFileSync('tests/algebra/fixtures/'+course+'.json','utf8'))
    assert.equal(items.length,proofs.length)
    for(const [i,item] of items.entries()){
      const {week,title,edition,expected,quantity,unit,positive,variables,prompt}=item
      const place=course+'/'+week
      assert(course===item.course&&/^(0[1-9]|1[0-4])$/.test(week)&&(!i||items[i-1].week<week),place)
      const lesson:Week=(await import('../src/degree/'+place+'.ts')).default
      assert.equal(lesson.id,week)
      assert(!lesson.practice.some(q=>q.prompt===prompt)&&!lesson.worked.some(w=>w.prompt===prompt),place+' duplicate')
      assert.equal(variableCount(variables),variables.length,place)
      assert([...positive].every(s=>variables.some(v=>v.name===s)),place+' unknown positive variable')
      assert.equal(new Set(positive).size,positive.length,place)
      assert(variables.length>=2&&variables.length<=8,place)
      assert(!published.has(place)&&!titles.has(title)&&!prompts.has(prompt),place)
      published.add(place)
      titles.add(title)
      prompts.add(prompt)
      const hash=createHash('sha256').update(JSON.stringify([prompt,variables,positive,quantity,unit,expected,...item.givenMath??[]])).digest('hex').slice(0,12)
      assert.equal(edition,hash,place+' · check the new edition')
      assert(item.derivation.length>=2&&item.errors.length===2&&item.samples.length===2,place)
      for(const line of [prompt,title,quantity,item.check,item.hint,...item.derivation,...variables.map(v=>v.meaning),...item.errors.map(m=>m.why)])
        assert(typeof line==='string'&&line.trim()===line&&line.length>2&&line.length<=950&&!/\b(?:TODO|TBD|undefined|NaN)\b/.test(line),place+' '+line)
      if(item.givenMath)assert(item.givenMath.length>0&&item.givenMath.length<=4,place)
      if(item.stepMath)assert.equal(item.stepMath.length,item.derivation.length,place)
      for(const tex of [...item.givenMath??[],...item.stepMath??[]]){
        if(tex===null)continue
        assert(tex.trim()&&tex.trim()===tex&&tex.length<450,place)
        katex.renderToString(tex,{displayMode:true,strict:'error',throwOnError:true,trust:false})
      }
      const reference=readFormula(expected,variables)
      assert(match(reference.dim,dimension(unit)),place)
      assert.equal(proofs[i].week,week)
      for(const raw of [expected,proofs[i].equivalent]){
        const result=compareFormula(item,raw)
        assert.equal(result.state,'correct',place+' '+raw+' '+result.note)
        assert(result.tex)
        katex.renderToString(result.tex,{strict:'error',throwOnError:true,trust:false})
      }
      for(const m of item.errors){
        const result=compareFormula(item,m.expression)
        assert.equal(result.state,'miss',place+' '+m.expression)
        assert.equal(result.note,m.why,place+' '+m.expression)
      }
      const cases=new Set<string>()
      for(const sample of item.samples){
        const {values,result}=sample
        assert.deepEqual(Object.keys(values).sort(),variables.map(v=>v.name).sort(),place)
        for(const name of Object.keys(values)){
          assert(Number.isFinite(values[name])&&(!positive.includes(name)||values[name]>0),place+' '+name)
        }
        const calculated=substitute(reference.value,values)
        assert(Number.isFinite(result)&&Number.isFinite(calculated),place)
        assert(Math.abs(calculated-result)<=2e-8*Math.max(1e-12,Math.abs(result)),place+' reference '+calculated+' vs '+result)
        cases.add(JSON.stringify(variables.map(v=>values[v.name])))
      }
      assert.equal(cases.size,2,place)
      const fields=JSON.stringify({course,week,title,edition}).slice(1,-1)
      rows.push("  {"+fields+",read:()=>import('./algebra/problems/"+course+"').then(m=>m.default["+i+"])},")
      const history=issued[place]??=[]
      if(!history.includes(edition))history.push(edition)
      assert.equal(new Set(history).size,history.length,place)
      for(const prev of history){
        if(prev===edition)continue
        assert(/^[a-f0-9]{12}$/.test(prev))
        const original='./algebra/archive/'+course+'-'+week+'-'+prev
        assert(existsSync('src/degree/'+original+'.ts'),'Copy the issued problem for '+place+' to '+original+'.ts')
        const saved:Application=(await import('../src/degree/'+original+'.ts')).default
        assert(saved.edition===prev&&saved.course===course&&saved.week===week)
        const meta=JSON.stringify({course,week,title:saved.title,edition:prev}).slice(1,-1)
        past.push("  {"+meta+",read:()=>import('"+original+"').then(m=>m.default)},")
      }
    }
  }
  assert(files.every(p=>courses.some(c=>p===c.id+'.ts')))
  assert.deepEqual(new Set(Object.keys(issued)),published,'Keep all issued derivations accessible.')
  const code="// Generated by scripts/derivation-index.ts. Load only the requested course.\n"+
    "import type {FormulaRow} from './algebra/record'\nexport const derivations:FormulaRow[]=[\n"+rows.join('\n')+
    "\n]\nexport const formerDerivations:FormulaRow[]=[\n"+past.join('\n')+"\n]\n"+
    "const byWeek=new Map(derivations.map(q=>[q.course+'/'+q.week,q]))\n"+
    "export const deriveAt=(course:string,week:string)=>byWeek.get(course+'/'+week)\n"
  for(const [path,content] of [[ledger,JSON.stringify(issued,null,2)+'\n'],['src/degree/derivations.ts',code]]){
    if(write)writeFileSync(path,content)
    else assert.equal(readFileSync(path,'utf8'),content,'Run npm run courses:index')
  }
  console.log({derivations:rows.length,subjects:files.length,archived:past.length})
}
function variableCount(rows:Application['variables']){
  for(const v of rows){
    assert(/^[a-zA-Z]$/.test(v.name),'Use one letter per variable.')
    dimension(v.unit)
  }
  return new Set(rows.map(r=>r.name)).size
}
