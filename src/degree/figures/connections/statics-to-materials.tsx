import {drawing,label,path,circle,rect,arrow,hatch,gray,red,wash,paper,type PairDrawings} from '../Ink'

// Pin centers use the same 0.3 unit/mm in the horizontal and vertical directions.
function tray(test:boolean) {
  return <>
    {hatch(108,12,14,183)}
    {rect(122,165,180,8,wash)}
    {path('M122 34L302 169',6)}
    {path('M122 34L302 169',3,paper)}
    {circle(122,34,5)}
    {circle(122,169,5)}
    {circle(302,169,7)}
    {label(310,151,'P')}
    {label(228,83,'tie')}
    {path('M100 34H53 M100 169H53 M61 34V169 M58 42l3 -8 3 8Z M58 161l3 8 3 -8Z',1,gray)}
    <g transform="translate(41 101) rotate(-90)">{label(0,0,'450 mm')}</g>
    {path('M122 188V246 M302 233V246 M122 240H302 M130 237l-8 3 8 3Z M294 237l8 3 -8 3Z',1,gray)}
    {label(212,233,'600 mm')}
    {arrow(302,177,302,224)}
    {label(316,217,test?'1.80 kN':'2.40 kN',red,'start')}
    {test&&<>
      {arrow(310,169,397,169)}
      {label(362,158,'0.35 kN',red)}
    </>}
  </>
}

export default {
  a:drawing('Test loads at the tray pin','The two wall pins are 450 mm apart vertically. The horizontal member spans 600 mm to P, where the test applies 1.80 kN down and 0.35 kN to the right.',253,tray(true)),
  b:drawing('The service load at P','Both stock ties would connect P to the same upper pin, 450 mm above the lower one. P lies 600 mm from the wall. Only the 2.40 kN vertical load acts at P.',253,tray(false))
} satisfies PairDrawings
