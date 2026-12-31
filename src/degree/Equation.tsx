import {useLayoutEffect,useMemo,useRef,useState} from 'react'
import {setEquation} from '../ui/relations'
import {panAcross} from '../ui/pan'
import 'katex/dist/katex.min.css'

/** The shared typesetter preserves the complete MathML expression. In a
 * long reading, reserve keyboard stops for lines that actually need panning.
 * Observe the glyphs as well as the column. Fonts, a newly opened example
 * and changes to the text size can all change what fits. */
export function Equation({value,wrap=false}:{value:string,wrap?:boolean}){
  const html=useMemo(()=>({__html:setEquation(value,wrap)}),[value,wrap])
  const frame=useRef<HTMLDivElement>(null)
  const [wide,mark]=useState(false)
  useLayoutEffect(()=>{
    const pane=frame.current
    if(!pane||pane.closest('.study-print'))return
    function measure(){
      if(!pane)return
      const width=pane.clientWidth,total=pane.scrollWidth
      const overflow=width>0&&total>width+1
      mark(overflow)
      if(!overflow)return
      const left=Math.max(0,Math.min(total-width,pane.scrollLeft))
      pane.style.setProperty('--equation-start',100*left/total+'%')
      pane.style.setProperty('--equation-end',100*(left+width)/total+'%')
    }
    const observer=new ResizeObserver(measure)
    observer.observe(pane)
    pane.querySelectorAll('.katex-display').forEach(line=>observer.observe(line))
    pane.addEventListener('scroll',measure,{passive:true})
    measure()
    return ()=>{
      observer.disconnect()
      pane.removeEventListener('scroll',measure)
    }
  },[html])
  return <div className="scroll equation" ref={frame} role="group" aria-label="Equation"
    aria-description={wide?'Use the left and right arrows to scroll. Home and End jump to the edges.':undefined}
    data-pan={wide?'':undefined} tabIndex={wide?0:undefined} onKeyDown={panAcross} dangerouslySetInnerHTML={html}/>
}
