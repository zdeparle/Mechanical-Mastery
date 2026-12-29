import type {Control,Rig,Values} from '../rigs/types'
import {magnitude,readingUnit} from './measurement'
import {targetTolerance,type SearchResult,type Trial} from './inverse'

export const reading=(x:number,unit:string)=>magnitude(x,11)+(unit?' '+unit:'')
export const intervalUnit=(u:string)=>u==='%'?'percentage points':u==='°C'||u==='K'?'Δ'+u:u

/** The learner can reproduce a rounded question using a different input.
 * Acknowledge that precision without modifying the forward-check tolerance. */
export function trialNote(y:number,target:number,unit:string,places?:number){
  if(Math.abs(y-target)<=targetTolerance(target))return 'Matches the target within the search tolerance.'
  if(places!==undefined&&y.toFixed(places)===target.toFixed(places)){
    return 'This rounds to the reading in the question. The search uses the more precise model target shown above.'
  }
  const delta=Math.abs(y-target)
  return (y>target?'Above':'Below')+' the target'+(Number.isFinite(delta)?' by '+reading(delta,intervalUnit(unit)):'')+'.'
}

/** Include another observable only if it distinguishes every example
 * after rounding. All readings come from the same frame and fixed inputs. */
export function contrastFor(rig:Rig,fixed:Values,t:number,input:string,metric:string,examples:Trial[],preferred?:string){
  if(examples.length<2)return
  const rows=examples.map(a=>rig.solve({...fixed,[input]:a.x},t).metrics)
  const candidates=rows[0].filter(m=>m.key!==metric&&m.key!==input)
  const first=candidates.findIndex(m=>m.key===preferred)
  if(first>0)candidates.unshift(...candidates.splice(first,1))
  for(const m of candidates){
    const values=rows.map(row=>row.find(v=>v.key===m.key&&v.unit===m.unit&&v.label===m.label)?.value??NaN)
    if(!values.every(Number.isFinite))continue
    const threshold=targetTolerance(Math.max(...values.map(Math.abs)))
    if(values.some((v,i)=>values.slice(i+1).some(y=>Math.abs(y-v)<=threshold)))continue
    return {key:m.key,label:m.label,unit:readingUnit(rig.id,m),values}
  }
}

const plateaus:Record<string,string>={
  '01-03.reverse.x':'The tray is still on its outward leg or just turning. A later reversal cannot change the position in this frame.',
  '02-02.shutter.local':'Two equal velocity commands give a whole interval of constant speed. A time stamp can identify a frame within that interval.',
  '02-04.accel.capacity':'The speed limit now sets the reach. Extra acceleration cannot raise the velocity at any of the three interior markers.',
  '05-02.peak.set':'Any peak strain up to first yield recovers on unloading. A zero final extension alone cannot tell you the peak.',
  '05-03.load.B':'Tie A carries the pull until the plate takes up all the slack. Check A or the plate travel to separate the cases.',
  '08-03.load.clamp':'After separation, clamp stays at zero as the pull rises. Check bolt tension to distinguish the loads.',
  '08-04.torque.clamp':'At the lowest preload the faces lose all clamp at peak pull. A higher torque can still leave this reading at zero.'
}
const outside=(key:string,above:boolean)=>{
  switch(key){
    case '04-01.angle.M':return 'At a right angle the pull uses the full handle length. Include the signed couple when checking the moment limit. '
    case '06-03.position.sag':return above?'Sag is greatest at midspan. On a partial run, check whether the camera can reach it by this frame. ':'The load points down and the model reports downward sag as positive. '
    case '08-01.driven.speed':return 'Changing tooth count changes the speed ratio. The number of gear meshes determines the direction. '
    case '09-04.recovery.efficiency':return above?'With full heat recovery this ideal cycle reaches its Carnot ceiling. Raising that limit requires changing a reservoir temperature. ':'At zero recovery the hot reservoir supplies all the heating at constant volume. Increasing recovery reduces the heat input for the same work. '
    case '11-01.k.source':return above?'A less conductive pad needs a larger temperature drop to pass the same heat rate. ':'Even a perfectly conducting pad leaves the source at the sink temperature plus the joint drop. '
    case '11-04.duration.T':return 'The case approaches its steady temperature from the starting side. Compare that limit with the target before extending the record. '
    default:return ''
  }
}

/** Distinguish an exhausted integer domain, a flat response, a jump and
 * a target beyond the observed range. A sampled maximum is not a bound. */
export function reviewSearch(result:SearchResult,id:string,c:Control,metric:string,unit:string,target:number){
  const {all,plateau,matches,nearest,below,above,low,high}=result
  const key=[id,c.key,metric].join('.')
  const heading=all?'Every sampled setting matched':plateau?'Several nearby settings matched':
    !matches.length?'No verified match found':matches.length===1?'One setting found':matches.length+' settings found'
  const examples=matches.length?matches.slice(0,8):below&&above?[below,above]:nearest?[nearest]:[]
  let note=''
  if(!low||!high){
    note=id==='10-03'&&metric==='f'?
      'The Darcy factor needs flow. Set a positive flow and a run position after the start.':
      'This reading was unavailable at every setting checked. Choose another reading or change the run position.'
  }else if(result.evaluated-result.rejected===1){
    note='The model returned a reading at only one setting. The other settings checked gave no reading.'
  }else if(all||low.y===high.y){
    const value=low.y===high.y?'Every available sample gave '+reading(low.y,unit)+'.':'Every sample fell within the numerical tolerance.'
    note=value+(id==='06-03'&&c.key==='magnification'?
      ' Magnification changes the drawing alone. Vary the camera position to change the load location.':
      ' This reading cannot distinguish the tested settings. Try another input or another reading.')
  }else if(!matches.length&&below&&above){
    const bracket='The closest settings checked below and above the target are shown.'
    const skip=id==='08-01'&&c.key==='driven'&&metric==='speed'?
      'The next whole tooth changes the speed in a step. No available gear reaches this speed. ':
      'No allowed whole number matches. '
    note=c.integer?skip+bracket:
      id==='06-01'&&c.key==='cut'&&metric==='V'?
      'Shear jumps at the wheel. Moving the cut across it can skip the target entirely. '+bracket:
      'A reading on either side does not guarantee a match. A jump or a missing interval can skip the target. '+bracket
  }else if(!matches.length&&nearest){
    const side=target>high.y?'above':'below'
    const check=id==='08-03'&&metric==='clamp'&&target<0?
      'Clamp can fall to zero when the faces open. The contact cannot pull them back together. ':outside(key,side==='above')
    note='The target is '+side+' the readings found, from '+reading(low.y,unit)+' to '+reading(high.y,unit)+'. '+check+'The closest setting checked is shown.'
  }else if(plateau){
    const why=plateaus[key]??'Neighboring settings returned the same reading.'
    note=why+' The exact limit can fall between samples.'
  }else if(id==='01-02'&&c.key==='angle'&&matches[0].x===-180&&matches.at(-1)?.x===180){
    note='The interval includes both −180° and +180°. They describe the same westward heading. Count that direction only once.'
  }else if(matches.length>1){
    note='One reading leaves several possible settings. A second measurement can help identify which one was used.'
  }
  if(matches.length&&low&&high&&Math.max(target-high.y,low.y-target)>32*Number.EPSILON*Math.max(1,Math.abs(target))){
    note+=(note?' ':'')+'The closest reading falls within tolerance even though the target lies just outside the sampled range.'
  }
  return {heading,examples,note}
}
