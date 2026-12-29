import katex from 'katex'
import 'katex/dist/katex.min.css'
import {useMemo} from 'react'
/** TeX comes from the authored catalog or the closed arithmetic grammar. KaTeX emits both layout and MathML. */
export function Equation({value}:{value:string}){
  const markup=useMemo(()=>katex.renderToString(value,{displayMode:true,output:'htmlAndMathml',trust:false,throwOnError:false,strict:'error'}),[value])
  return <div className="scroll equation" role="group" aria-label="Equation" tabIndex={0} dangerouslySetInnerHTML={{__html:markup}}/>
}
