/** Supplemental commissioning study after the B1 log. All distances in µm,
 * times in ms. A constant-speed pass, fixed delay and independent zero.
 * The diagram uses true positions in the first cell. */
export const strategies=['lower','upper','alternate'] as const
export type Strategy=typeof strategies[number]
export const description:Record<Strategy,string>={
  lower:'Start on count 7',
  upper:'Start on count 8',
  alternate:'Alternate the nearest edges',
}
export const phaseWeek=(course:string,week:string)=>course==='capstone2'&&week==='01'
export const policy={speed:50,delay:.20,integration:.40,increment:4,pitch:100,count:6000,limit:530} as const
export function sample(mode:Strategy,index:number){
  const p=policy
  if(!strategies.includes(mode)||!Number.isInteger(index)||index<0||index>=p.count)throw new RangeError('Select one of the 6,000 requested rows.')
  const nominal=p.pitch*(index+.5)
  const reference=nominal-p.speed*(p.delay+p.integration/2)
  const upper=mode==='upper'||mode==='alternate'&&index%2===1
  const tick=(upper?Math.ceil:Math.floor)(reference/p.increment)
  const trigger=tick*p.increment
  const open=trigger+p.speed*p.delay
  const close=open+p.speed*p.integration
  const center=(open+close)/2
  return {index,nominal,reference,tick,trigger,open,close,center,offset:center-nominal}
}
export function schedule(mode:Strategy){
  const rows=[sample(mode,0),sample(mode,1),sample(mode,2)]
  const intervals=rows.slice(1).map((row,i)=>row.center-rows[i].center)
  const demand=intervals.map(width=>1000*policy.speed/width)
  return {rows,intervals,demand,last:sample(mode,policy.count-1)}
}
export function phaseResult(mode:Strategy){
  const {rows,intervals,demand,last}=schedule(mode)
  const f=rows[0]
  const sign=(n:number)=>n>0?'+'+n:String(n).replace('-','−')
  const centers=rows.map(v=>v.center).join(', ')
  const finding='The first three centers are at '+centers+' µm. '
  const pitch=mode==='alternate'?
    'The first gap is '+intervals[0]+' µm and the next is '+intervals[1]+' µm. The long gap exceeds the specified cell pitch. The shortest gap calls for '+Math.max(...demand).toFixed(1)+' Hz, within the 530 Hz camera limit. A suitable camera rate alone cannot restore a uniform grid.':
    'Every gap is '+intervals[0]+' µm. The camera sees '+demand[0]+' requests per second, with a constant '+sign(f.offset)+' µm shift from the intended centers.'
  return {
    detail:'Count '+f.tick+' puts the first trigger at '+f.trigger+' µm. The shutter opens at '+f.open+' µm and closes at '+f.close+' µm. Its midpoint is '+f.center+' µm, a '+sign(f.offset)+' µm shift.',
    rows:finding+pitch,
    last:'At row 6,000 the center is '+(last.center/1000).toFixed(3)+' mm. Compare it with the intended 599.950 mm.',
  }
}
