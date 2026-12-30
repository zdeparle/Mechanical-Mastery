import {typesetQuantities} from './quantityText'

/** Join only the number and symbol typographically. The visible text is
 * still the authored string when copied or read out of context. */
export function Measured({text}:{text:string}){
  return <>{typesetQuantities(text).map((piece,i)=>typeof piece==='string'?piece:
    <span key={i} className="quantity">{piece.quantity}</span>)}</>
}
