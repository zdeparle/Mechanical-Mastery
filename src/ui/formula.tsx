import {setEquation} from './relations'
import 'katex/dist/katex.min.css'
import {useMemo} from 'react'
import {panAcross} from './pan'
/** TeX comes from the authored catalog or the closed arithmetic grammar. KaTeX emits both layout and MathML. */
export function Equation({value,wrap=false}:{value:string,wrap?:boolean}){
  const markup=useMemo(()=>setEquation(value,wrap),[value,wrap])
  return <div className="scroll equation" role="group" aria-label="Equation" tabIndex={0} onKeyDown={panAcross} dangerouslySetInnerHTML={{__html:markup}}/>
}
