import katex from 'katex'

/** Keep paired statements together at full width. Only allow a new line
 * at a comma where the author added an explicit gap between relations.
 * Never split inside a root, fraction, coordinate pair or environment. */
export function separateRelations(value:string){
  if(!value.includes('quad')||/\\(?:begin|end|tag|def|color|left|right|middle)\b|\\\\/.test(value))return
  const parts=value.split(/(?<=,)\s*\\qq?uad(?![a-zA-Z])\s*/)
  if(parts.length<2)return
  for(const part of parts){
    const stack:string[]=[]
    let relation=false
    for(let i=0;i<part.length;i++){
      const token=part[i]
      if(token==='\\'){
        if(!stack.length&&/^\\(?:leq?|geq?|neq?|approx|sim|equiv|propto)(?![a-zA-Z])/.test(part.slice(i)))relation=true
        if(part[i+1]&&'{}()[]'.includes(part[i+1]))i++
      }else if(token==='('||token==='['||token==='{')stack.push(token)
      else if(token===')'||token===']'||token==='}'){
        if(stack.pop()!==({')':'(',']':'[','}':'{'})[token])return
      }else if(!stack.length&&/[=<>]/.test(token))relation=true
    }
    if(stack.length||!relation)return
  }
  return parts
}

const base={displayMode:true,trust:false,strict:'error'} as const
export function setEquation(value:string,wrap:boolean){
  const parts=wrap?separateRelations(value):undefined
  if(parts){
    try{
      // A single intact MathML expression, including the original TeX, is
      // read by assistive technology. Only the visual copy changes lines.
      const math=katex.renderToString(value,{...base,throwOnError:true,output:'mathml'})
      const html=parts.map(part=>katex.renderToString(part,{...base,throwOnError:true,output:'html'}))
      return '<span class="sr">'+math+'</span><span aria-hidden="true" class="relation-line">'+html.join('')+'</span>'
    }catch{/* Preserve the full source when it requires a single TeX context. */}
  }
  return katex.renderToString(value,{...base,throwOnError:false,output:'htmlAndMathml'})
}
