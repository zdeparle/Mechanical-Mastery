import {beam,flanged,minimumHeight} from '../rail/model'
export type Prediction='support'|'middle'|'unsure'|''
export type Idea='turn'|'flip'|'move'|'own'|''
export type Take={edge:boolean,position:number,flip:boolean,idea:Idea}
export type Setup=Take&{
  stage:1|2|3|4
  view:'drawing'|'film'
  prediction:Prediction
  confidence:''|'guess'|'maybe'|'sure'
  mag:number
  hint:number
  exploded:number
  section:boolean
  probe:number
  last:Take|null
  previous:Take[]
  firstTrial:Take|null
  explanation:string
  comparison:boolean
  showedWhy:boolean
  reflection:string
}
export const floorLimit=.5
export const original:Setup={edge:false,position:.5,flip:false,idea:'',stage:1,view:'drawing',prediction:'',confidence:'',mag:1,hint:0,exploded:0,section:false,probe:1,last:null,previous:[],firstTrial:null,explanation:'',comparison:false,showedWhy:false,reflection:''}
export const lens=(edge:boolean,position:number)=>edge?beam(10,40,position):beam(40,10,position)
export const centered=(x:number)=>Math.abs(x-.5)<1e-8
export const passes=(t:Take)=>centered(t.position)&&lens(t.edge,t.position).sag<=floorLimit
export function diagnosis(t:Take){
  if(!centered(t.position))return 'The camera drops less near the foot. The director still needs the view from the middle. Put the carriage back on the center mark and try to keep that shot steady.'
  if(t.flip&&!t.edge)return 'Trace the top face from A to B. You swapped the ends, but how tall is the rectangle under the camera?'
  if(!t.edge)return 'The wide face is still on top. Stand a ruler on its narrow edge. Which way would you rather bend it?'
  return 'The roof stays within the guide. Compare it with the first take at the same position.'
}
export function choose(s:Setup,idea:Idea):Setup{
  if(!idea)return s
  return {...s,idea,edge:idea==='turn'||(idea==='own'&&s.edge),flip:idea==='flip'||(idea==='own'&&s.flip),
    position:idea==='move'?(centered(s.position)?.15:s.position):idea==='own'?s.position:.5,
    exploded:0,section:false,view:'drawing'}
}
export function shoot(s:Setup):Setup{
  const t:Take={edge:s.edge,position:s.position,flip:s.flip,idea:s.idea||'own'}
  const success=passes(t)
  return {...s,stage:4,view:'film',exploded:0,section:false,last:t,previous:[t,...s.previous].slice(0,50),firstTrial:s.firstTrial??t,comparison:true,showedWhy:s.showedWhy||success}
}
export function restricted(h:number,allowed:number=.50){
  if(!Number.isFinite(h)||h<6||h>24||!Number.isFinite(allowed)||allowed<=0)throw RangeError('Choose a vertical depth from 6 through 24 mm and a positive sag limit.')
  const b=400/h,model=beam(b,h),best=beam(400/24,24)
  return {b,h,model,best,minH:minimumHeight(400,allowed),possible:best.sag<=allowed,passes:model.sag<=allowed,
    flange:flanged(24,4,4)}
}
