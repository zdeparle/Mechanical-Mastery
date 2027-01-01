import {readFile} from 'node:fs/promises'
type Chunk={name?:string,file:string,css?:string[],imports?:string[]}
const rigs=['motion','calculus','forces','statics','materials','beams','vibration','machine','thermo','fluids','heat','judgment']

/** Direct links already tell us the required chapter. Avoid a serial
 * entry -> lesson shell -> subject -> chapter dependency discovery chain.
 * Only preload modules the given public route will immediately execute. */
export async function publicEntry(){
  const chunks:Record<string,Chunk>=JSON.parse(await readFile('dist/.vite/manifest.json','utf8'))
  return (path:string)=>{
    const [,type,id,mode]=path.split('/')
    if(type!=='lesson'&&type!=='watch'&&type!=='math'&&type!=='tools'&&type!=='courses')return ''
    const camera=type==='lesson'&&id==='06-03'&&!mode
    const section=id?.slice(0,2)
    const modules=new Set<string>(),css=new Set<string>()
    const include=(key:string)=>{
      const mod=chunks[key]
      if(key==='index.html'||!mod||modules.has(mod.file))return
      modules.add(mod.file)
      mod.css?.forEach(s=>css.add(s))
      mod.imports?.forEach(include)
    }
    if(type==='courses'){
      include('src/degree/Courses.tsx')
      if(id==='senior-design')include(mode==='drive'?'src/degree/project/assembly/Drive.tsx':'src/degree/project/Notebook.tsx')
      else if(id?.startsWith('term-')&&mode==='design'){
        include('src/degree/termReview/DesignPage.tsx')
        include('src/degree/termReview/0'+id.slice(5)+'.ts')
      }
      else if(id&&mode==='field-notes'){
        include('src/degree/field/FieldNotes.tsx')
        include('src/degree/field/activities/'+id+'.json')
      }
      else if(id&&mode==='readiness'){
        include('src/degree/entry/Readiness.tsx')
        include('src/degree/entry/'+id+'.ts')
      }else if(id&&mode?.startsWith('lab-')){
        include('src/degree/labs/Investigation.tsx')
        include('src/degree/labs/'+id+'/'+mode.slice(4)+'.ts')
      }else if(id&&mode?.startsWith('case-')){
        include('src/degree/cases/Extended.tsx')
        include('src/degree/cases/'+id+'/'+mode.slice(5)+'.ts')
      }else if(id&&mode){
        include('src/degree/WeekReader.tsx')
        include('src/degree/'+id+'/'+mode+'.ts')
      }
    }else if(type==='tools'){
      if(id==='converter')include('src/tools/Converter.tsx')
      else{
        include('src/tools/index.tsx')
        if(!id||['beam','stress','torsion','projectile-calc'].includes(id))include('src/tools/mechanics.ts')
        if(!id||['gas','process','pipe','heat'].includes(id))include('src/tools/thermal.ts')
      }
    }else if(type==='math'){
      include('src/views/MathReview.tsx')
      if(section)include('src/refresh/chapters/'+section+'.ts')
    }else include('src/views/'+(type==='watch'?'Companion':camera?'Rail':'Lesson')+'.tsx')
    if(type!=='math'&&type!=='tools'&&type!=='courses'&&!camera){
      include('src/course/guides/'+section+'.ts')
      if(type==='lesson')include('src/course/bridges/'+section+'.ts')
      const rig=rigs[Number(section)-1]
      include('src/rigs/'+rig+'.ts')
      const shared=Object.keys(chunks).find(k=>chunks[k].name===rig)
      if(shared)include(shared)
    }
    return [...modules].map(s=>'<link rel="modulepreload" crossorigin href="/'+s+'">')
      .concat([...css].map(s=>'<link rel="stylesheet" crossorigin href="/'+s+'">')).join('\n  ')
  }
}
