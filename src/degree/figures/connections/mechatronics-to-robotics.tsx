import {drawing,arrow,label,path,rect,gray,ink,inside,motion,paper,wash,type PairDrawings} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default {
  b:drawing("Cart viewed from above",
    "Two wheels are 400 mm apart across the cart. Forward is toward the top of the drawing and positive yaw turns to the left. The two successive register readings are listed beside each wheel.",224,<>
    {rect(145,94,130,71,paper)}
    {path('M127 124H293 M127 134H293',2,gray)}
    {rect(114,97,26,64,wash,ink,5)}{rect(280,97,26,64,wash,ink,5)}
    {path('M116 109H138 M116 148H138 M282 109H304 M282 148H304',1.2,gray)}
    {arrow(210,113,210,38,gray,true,1.6)}
    {label(210,25,'Forward')}
    {path('M183 47Q154 53 148 75',1.75,motion,'none','5 3')}
    {path('M144 65L148 75L157 70',1.7,motion)}
    {label(69,59,'Positive yaw',motion)}
    {label(57,124,'Left')}{label(364,124,'Right')}
    {label(57,150,'244 then 54',inside)}{label(364,150,'41 then 18',inside)}
    {dim(127,293,209,165,'400 mm')}
  </>)
} satisfies PairDrawings
