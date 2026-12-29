import type {SavedRun} from './shelf'

// A saved observation should open where the learner took it. Chapter
// design submissions and the opening shot retain their full replay.
export function readingRun(run:Pick<SavedRun,'time'|'route'|'success'>){
  return run.success===undefined&&typeof run.time==='number'
    &&(!!run.route||run.time<1)
}
export function savedRunPath(run:Pick<SavedRun,'skill'|'id'|'time'|'route'|'success'>){
  return '/lab/'+run.skill+'?run='+run.id+(readingRun(run)?'&at=reading':'')
}

// Each free experiment, guided trial and design brief has its own saved
// settings. Moving between an explanation and a lab keeps that context.
export const beamPath='/tools/beam?case=simple-point&from=rail#rail'
export type Surface='lab'|'lesson'|'challenge'|'rail'|'replay'|'calculator'|'beam'
export function surfaceFor(id:string,query:URLSearchParams,entry:'lesson'|'lab'|'challenge'){
  const from=query.get('from')
  const run=query.get('run')
  const replay=run&&/^[a-zA-Z0-9_.-]{1,153}$/.test(run)?run:''
  const source:Surface=entry==='challenge'?'challenge':replay?'replay':from==='calculator'?'calculator':from==='lesson'?'lesson':
    from==='beam'&&id==='06-03'?'beam':from==='rail'&&id==='06-03'?'rail':from==='challenge'&&id.endsWith('-04')?'challenge':from==='lab'?'lab':entry
  const key=source==='replay'?'replay:'+id+':'+replay:(source==='lesson'?'experiment':source==='rail'?'take':source)+':'+id
  const tail=source==='replay'?'run='+replay+(query.get('at')==='reading'?'&at=reading':''):'from='+source
  const workshop=source==='challenge'?'/challenge/'+id:'/lab/'+id+(source==='lab'?'':'?'+tail)
  const guided=(step:string)=>'/lesson/'+id+'?step='+step+(source==='lesson'?'':'&'+tail)
  return {source,key,workshop,guided,replay}
}
