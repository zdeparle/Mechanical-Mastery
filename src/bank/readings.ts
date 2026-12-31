import {setupId} from './scenario'
import type {Item} from './types'
import {parseQuantity,quantityParts,type Parsed} from './units'

// A tolerance callout ±w names a single nonnegative half-width. Other
// quantities in the same stack, including the nominal gap, stay signed.
// Keep the sign on a scientific exponent and never strip a second sign.
export function valueText(item: Item, position: number, text: string) {
  if (typeof text!=='string' || text.length>100 || (item.id!=='12-02-test1' && item.id!=='12-02-exit')) return text
  const deviation = (item.id==='12-02-test1' && item.kind==='vector' && position===1) ||
    (item.kind==='number' && position===0 && setupId(item)==='12-02-exit:primary')
  return deviation ? text.replace(/^\s*(?:±|\+\s*\/\s*[-−])\s*(?=[.0-9])/u,'') : text
}

type Reference='absolute'|'gauge'

// These setups explicitly request a pressure on one reference. A pressure
// difference, a resisting load per area and a stress have no such qualifier.
// In 09-02 debug the gauge value and the absolute trace share a family.
function pressureReference(item:Item): Reference | undefined {
  if (item.kind==='sketch') {
    switch (setupId(item)) {
      case '09-02-debug:alternate':
      case '09-02-test2:prose':
      case '09-02-test2:data': return 'absolute'
    }
  }
  if (item.kind==='number') {
    switch (setupId(item)) {
      case '09-01-debug:primary':
      case '09-02-apply:primary':
      case '09-02-exit:primary':
      case '09-02-transfer:alternate': return 'absolute'
      case '08-03-transfer:primary':
      case '09-02-debug:primary':
      case '10-01-apply:primary':
      case '10-01-exit:primary':
      case '10-01-mixed:primary':
      case '10-03-apply:primary': return 'gauge'
    }
  }
}

function pressureLabel(suffix:string) {
  const label=/^(.+?)(?:\s*\(\s*(a|abs\.?|absolute|g|gage|gauge)\s*\)|\s+(abs\.?|absolute|gage|gauge))$/iu.exec(suffix)
  const compact=/^(Pa|kPa|MPa|bar|mbar|psi)\s*([aAgG])$/u.exec(suffix)
  const marked=label??compact
  if (!marked) return
  return {unit:marked[1],reference:/^a/iu.test(marked[2]??marked[3])?'absolute':'gauge'}
}

/** Use after readQuantity has verified physical units and the datum. Keep
 * the literal decimal, even where the parsed number would round it. */
export function boundaryText(item:Item,position:number,text:string) {
  const literal=valueText(item,position,text)
  const reference=pressureReference(item)
  if (!reference)return literal
  const parts=quantityParts(literal)
  if ('error' in parts)return literal
  const given=pressureLabel(parts.suffix)
  return given?.reference===reference?parts.literal+' '+given.unit:literal
}

/** Add only the physical conventions of the requested field. A written
 * pressure reference confirms the datum, without supplying an offset. */
export function readQuantity(item:Item, position:number, text:string, unit:string):Parsed {
  const parsed=parseQuantity(valueText(item,position,text),unit)
  // Two thermometer exercises were issued without a lower bound. Both
  // require a temperature reading. Temperature changes have their own sign.
  if ('value' in parsed && unit==='°C' && parsed.value < -273.15 && item.kind==='number') {
    const setup=setupId(item)
    if (setup==='11-01-apply:alternate' || setup==='12-01-exit:alternate') return {
      error:'This field asks for a thermometer reading. The lowest possible reading is −273.15 °C (0 K).',
      pattern:'outside-model',
    }
  }
  if (!('error' in parsed) || parsed.pattern!=='unit' || (unit!=='Pa' && unit!=='kPa' && unit!=='MPa')) return parsed
  const reference=pressureReference(item)
  if (!reference) return parsed
  const parts=quantityParts(text)
  if ('error' in parts) return parsed
  const given=pressureLabel(parts.suffix)
  if (!given) return parsed
  const pressure=parseQuantity(parts.literal+' '+given.unit,unit)
  if ('error' in pressure) return parsed
  if (given.reference!==reference) return {
    error:reference==='absolute'
      ?'This field asks for absolute pressure, measured from vacuum. Check the reference on your value.'
      :'This field asks for gauge pressure, measured relative to the surroundings. Check the reference on your value.',
    pattern:'unit',
  }
  return pressure
}
