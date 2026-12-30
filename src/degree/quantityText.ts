import {unitDetails} from '../bank/units'

/** Keep a short printed quantity together. Only wrap a unit symbol the
 * quantity reader already recognizes. Line breaks never change the text. */
export function typesetQuantities(text:string){
  const pieces:(string|{quantity:string})[]=[]
  let start=0
  const short=/(?:^|[^\p{L}\p{N}.,])([+−±-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:[eE][+−-]?\d+)? ([\p{L}°%Ωµ·²³⁴⁵⁶⁷⁸⁹⁰¹/]+))/gu
  for(const hit of text.matchAll(short)){
    const [,measured,unit]=hit
    if(measured.length>18||!unitDetails(unit))continue
    const end=hit.index+hit[0].length
    const before=end-measured.length
    // When space permits, break before the complete limit rather than
    // leaving a bare ± at the edge of a line.
    const prefix=/(?:^|[^\p{L}\p{N}.,])([+−-]?\d+(?:\.\d+)? ± |± )$/u.exec(text.slice(0,before))?.[1]??''
    const limit=prefix.length+measured.length<=18?prefix:prefix.endsWith('± ')&&measured.length<=16?'± ':''
    const quantity=limit+measured
    const from=before-limit.length
    if(from>start)pieces.push(text.slice(start,from))
    pieces.push({quantity})
    start=end
  }
  if(start<text.length)pieces.push(text.slice(start))
  return pieces
}
