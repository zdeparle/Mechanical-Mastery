import type {Item} from './types'

// A stated bound and a rounded measurement have different consequences.
// Select by authored setup, not a keyword like “maximum” (which also
// describes an observed peak). Save the rule with each newly issued
// field so a hand-in already in progress keeps its own grading contract.
const exact=new Set(`02-04-exit:alternate 02-04-test1:prose 02-04-test1:data
03-02-transfer:primary
04-04-apply:primary 04-04-transfer:primary 04-04-transfer:alternate 04-04-exam:primary
05-01-debug:alternate 05-01-test2:prose 05-01-test2:data
06-03-test1:prose 06-03-test1:data 06-04-transfer:primary
08-02-exit:alternate 08-02-test2:prose 08-02-test2:data
08-04-apply:alternate 08-04-transfer:alternate 08-04-test1:prose 08-04-test1:data
09-04-apply:alternate 09-04-transfer:primary 09-04-transfer:alternate
11-01-exit:alternate 11-01-transfer:alternate 11-01-test2:prose 11-01-test2:data
12-01-apply:primary 12-01-debug:primary 12-01-exit:primary 12-01-exit:alternate
12-01-transfer:alternate 12-01-test2:prose 12-01-test2:data
12-02-diagnostic:primary 12-02-apply:primary 12-02-apply:alternate
12-02-debug:primary 12-02-debug:alternate 12-02-exit:primary
12-02-transfer:primary 12-02-transfer:alternate 12-02-test1:prose 12-02-test1:data
12-03-diagnostic:primary 12-03-apply:primary 12-03-apply:alternate 12-03-debug:alternate
12-03-exit:alternate 12-03-transfer:primary 12-03-transfer:alternate
12-03-test1:prose 12-03-test1:data 12-03-test2:prose 12-03-test2:data`.split(/\s+/))

// These setups use roots, logs, pi or divisions that can give repeating
// decimals. A point is awarded for estimating the calculated boundary.
// Tell students how to use the unrounded result when making a choice.
const minimum=new Set(`04-03-transfer:primary 06-04-transfer:alternate 06-04-test2:prose 06-04-test2:data
07-03-exit:primary 07-04-exit:alternate 07-04-test2:prose 07-04-test2:data
09-04-test1:prose 09-04-test1:data 11-02-exit:primary 11-04-transfer:primary`.split(/\s+/))
const maximum=new Set(`05-04-test1:prose 05-04-test1:data 06-03-transfer:primary
08-02-test1:prose 08-02-test1:data 08-03-transfer:primary`.split(/\s+/))

// A division by a given diameter, stiffness, temperature difference or
// efficiency can terminate on one sheet and repeat on another. A field
// can promise an exact entry only when the printed key preserves it.
const quotients=new Set(['08-02-test1','08-03-transfer','09-04-test1','11-02-exit'])
const preserves=(key:number,value:number)=>Number.isFinite(key)&&Number.isFinite(value)
  &&Math.abs(value-key)<=16*Number.EPSILON*Math.abs(key)

// Only the workshop's discrete controls use this entry rule. A measured
// diameter or an estimate of a theoretical limit keeps its own tolerance.
const controlUnits=new Set(['s','mm','kN','%','W/(m²·K)'])
export function issueBoundary(item:Item) {
  if(item.kind==='design'&&item.controls.every(c=>controlUnits.has(c.unit)
    &&Number.isSafeInteger(c.min)&&Number.isSafeInteger(c.step)))item.grid='whole-v1'
  if(item.kind==='number'&&(item.field.unit==='bolts'||item.field.unit==='counts')
    &&item.field.abs===0&&item.field.rel===0)item.grid='whole-v1'
  if(item.kind!=='number'&&item.kind!=='vector')return
  const tag=item.id+':'+item.setup
  if(!exact.has(tag)&&!minimum.has(tag)&&!maximum.has(tag))return
  const finite=exact.has(tag)||quotients.has(item.id)&&item.kind==='number'&&preserves(Number(item.key),item.values[0])
  const fields=item.kind==='number'?[item.field]:item.fields
  const keys=Array.isArray(item.key)?item.key:[item.key]
  for(const [i,f] of fields.entries()) {
    f.boundary=finite?'exact-v1':minimum.has(tag)?'minimum-v1':'maximum-v1'
    if(f.boundary==='exact-v1') {
      // The printed key is the native decimal used for a limit. Never
      // silently treat a rounded calculation as an exact specification.
      const key=Number(keys[i])
      if(keys.length!==item.values.length||!preserves(key,item.values[i]))
        throw RangeError('Check the exact decimal for '+tag)
      item.values[i]=key
    } else {
      f.abs=0
      f.rel=.0005
    }
  }
}
