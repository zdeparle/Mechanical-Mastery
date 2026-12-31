import {drawing,arrow,label,path,rect,gray,ink,inside,paper,red,wash,type PairDrawings} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>
const pull=<>
 {arrow(109,54,109,13)}{arrow(210,54,210,13)}{arrow(311,54,311,13)}
 {arrow(109,182,109,223)}{arrow(210,182,210,223)}{arrow(311,182,311,223)}
</>
const crack=(x:number,b:number)=>path('M'+x+' 121Q210 114 '+b+' 121Q210 128 '+x+' 121Z',1.65,inside,wash)

export default {
  a:drawing("Fixture coupon in opening tension",
    "Remote tension acts across the central through crack. The dimension runs from one tip to the other. The outer width is schematic and the geometry factor is supplied independently.",236,<>
    {rect(75,54,270,128,paper)}
    {pull}
    {crack(144,276)}
    {dim(144,276,96,115,'12.0 mm')}
    {label(210,158,'Y = 1.06')}
  </>),
  b:drawing("Crack and edge ligaments",
    "The dimension over the slit spans the two crack tips. The adjacent dimensions run from each tip to the nearer free edge. The remote tensile loading is normal to the crack.",236,<>
    {rect(66,54,288,128,paper)}
    {pull}
    {crack(120,300)}
    {dim(66,120,96,115,'6 mm')}{dim(120,300,96,115,'20 mm')}{dim(300,354,96,115,'6 mm')}
    {label(50,36,'Tension',red)}
  </>)
} satisfies PairDrawings
