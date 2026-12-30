import {shortDate} from '../core/route'
import {Equation} from '../ui/formula'
import {Fold} from '../ui/base'
import {useVault} from '../core/vault'
import {firstKey,type FirstAnswer} from './first'
import prompts from './earlier.json'
import {originalAnswer,type EarlierPrompt,type previous} from './previous'

const why:Record<string,string>={
  unitWords:'You can now enter the unit in words or use its symbol.',
  precision:'This question now asks for an exact result. Read the precision instructions beside the new answer field.',
  unit:'This question now states its units more precisely. Check your result in the revised field.',
  measurement:'The accepted ways to report this quantity have changed. Check the units in the current question.',
  prompt:'The conditions in the question have been clarified. Read them before trying the revised problem.',
  options:'The answer choices have been revised. Compare the wording before choosing again.'
}
export default function Earlier({records}:{records:ReturnType<typeof previous>}){
  const db=useVault()
  return <Fold title="Work from an earlier edition">
    <div className="stack">
      {records.map(({key,at,value:w})=>{
        const original=db.get<FirstAnswer>(firstKey(key))
        const view:EarlierPrompt=(prompts as Record<string,EarlierPrompt>)[key]
        return <section key={key} className="stack-tight">
          <small>Previous wording · {shortDate(at)}</small>
          <p>{view.prompt}</p>
          {view.math&&<Equation value={view.math}/>}
          {view.label&&<small>{view.label}{view.unit?' ('+view.unit+')':''}</small>}
          {original&&original.submitted!==w.submitted&&<p className="original-reply">First answer · {originalAnswer(view,original.submitted)}</p>}
          {w.tries>0&&<p className="original-reply">Last checked · {originalAnswer(view,w.submitted)}</p>}
          {w.entry!==w.submitted&&<p className="original-reply">Draft · {originalAnswer(view,w.entry)}</p>}
          {w.help&&<small>Hint opened</small>}{w.reveal&&<small>Solution opened</small>}
          <p className="caption">{why[view.reason]} Earlier responses stay separate from current results.</p>
        </section>
      })}
    </div>
  </Fold>
}
