import {shortDate} from '../core/route'
import {Equation} from '../ui/formula'
import {Fold} from '../ui/base'
import prompts from './earlier.json'
import {originalAnswer,type EarlierPrompt,type previous} from './previous'

const why:Record<string,string>={
  unit:'The original field did not interpret the unit in the question. Check your result in the revised field.',
  prompt:'The conditions in the question have been clarified. Read them before trying the revised problem.',
  options:'The answer choices have been revised. Compare the wording before choosing again.'
}
export default function Earlier({records}:{records:ReturnType<typeof previous>}){
  return <Fold title="Work from an earlier edition">
    <div className="stack">
      {records.map(({key,at,value:w})=>{
        const view:EarlierPrompt=(prompts as Record<string,EarlierPrompt>)[key]
        return <section key={key} className="stack-tight">
          <small>Previous wording · {shortDate(at)}</small>
          <p>{view.prompt}</p>
          {view.math&&<Equation value={view.math}/>}
          {view.label&&<small>{view.label}{view.unit?' ('+view.unit+')':''}</small>}
          {w.tries>0&&<p className="original-reply">Last checked · {originalAnswer(view,w.submitted)}</p>}
          {w.entry!==w.submitted&&<p className="original-reply">Draft · {originalAnswer(view,w.entry)}</p>}
          {w.help&&<small>Hint opened</small>}{w.reveal&&<small>Solution opened</small>}
          <p className="caption">{why[view.reason]} Earlier responses stay separate from current results.</p>
        </section>
      })}
    </div>
  </Fold>
}
