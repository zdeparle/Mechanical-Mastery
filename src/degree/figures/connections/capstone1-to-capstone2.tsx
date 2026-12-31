import {drawing,axis,label,path,gray,ink,inside,wash,type PairDrawings} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default {
  a:drawing("Adjacent marks on the tactile ruler",
    "A pair of raised marks is shown in side view. The required true spacing runs horizontally between the two marked coordinates. The zero and individual reading allowances apply to the measuring jig.",220,<>
    {dim(84,336,37,64,'10.000 ± 0.050 mm')}
    {path('M20 96H72V84A12 12 0 0 1 96 84V96H324V84A12 12 0 0 1 348 84V96H400V115H20Z',1.6,ink,wash)}
    {axis(84,54,84,124)}{axis(336,54,336,124)}
    {label(84,147,'First mark')}{label(336,147,'Neighbor')}
    {label(210,185,'Common zero ±0.040 mm',inside)}
    {label(210,208,'Reading-specific error ±0.010 mm',inside)}
  </>)
} satisfies PairDrawings
