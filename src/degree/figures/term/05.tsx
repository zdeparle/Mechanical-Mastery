import {arrow,circle,drawing,gray,hatch,ink,label,paper,path,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
function pair(x:number,teeth:number){
  // Pitch circles share a tangent. Tick marks count teeth, not tooth form.
  function gear(X:number,n:number,driver:boolean){
    const r=1.6*n
    return <g transform={'translate('+X+' 116)'}>
      {circle(0,0,r,driver?wash:paper,ink,1.8)}
      {Array.from({length:n},(_,i)=><g key={i} transform={'rotate('+(360*(i+(driver?0:.5))/n)+')'}>
        {path('M'+(r-6)+' 0H'+r,1,gray)}
      </g>)}
      {note(0,7,String(n),driver?red:ink)}
      {note(0,86,driver?'motor':'pump')}
    </g>
  }
  return <>{gear(x,teeth,true)}{gear(x+1.6*(teeth+30),30,false)}</>
}
export default {
  a:drawing('Two drive options labeled by tooth count',
    'Each pair is shown by its pitch circles. The 1500 rpm motor carries the left pinion, with either 20 or 26 teeth. Each pump gear has 30 teeth. The two modules have their own center distances.',
    225,<>
      {note(210,27,'1500 rpm',red)}
      {path('M145 21H49V76 M275 21H295V45L263 67',1.35,gray)}
      {pair(49,20)}
      {pair(263,26)}
      {path('M204 55V206',1,gray,'none','4 5')}
    </>),
  b:drawing('Return slot in section with gap enlarged',
    'The 200 kPa pressure difference acts along a 10.0 mm slot between pump outlet and inlet. Its width is 60.0 mm into the page. Height h is measured between the two fixed walls. The y coordinate starts at the lower wall.',
    319,<>
      {note(207,30,'Δp = 200 kPa',red)}
      {hatch(105,58,203,34)}
      {hatch(105,186,203,34)}
      {note(53,129,'pump')}
      {note(53,164,'outlet')}
      {note(365,129,'pump')}
      {note(365,164,'inlet')}
      {arrow(151,186,151,112,ink,true,1.6)}
      {note(176,134,'y')}
      {path('M262 92V186 M105 229V264 M308 229V264 M105 257H308',1.3,gray)}
      {path('M262 92l3 10h-6Z M262 186l3 -10h-6Z M105 257l10 -3v6Z M308 257l-10 -3v6Z',1,gray,gray)}
      {note(239,146,'h')}
      {note(207,246,'10.0 mm')}
      {note(207,301,'60.0 mm into page')}
    </>),
} satisfies PairDrawings
