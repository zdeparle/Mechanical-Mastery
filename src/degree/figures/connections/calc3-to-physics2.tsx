import {drawing,label,path,circle,arrow,ink,paper,red,wash,gray,type PairDrawings} from '../Ink'

// The turns coincide in projection. The circulation arrow gives the stated reference only.
function face(many:boolean){
  return <>
    {path('M101 179V51H293V179Z',many?5:2,ink,wash)}
    {path('M101 44V22 M293 44V22 M101 30H293 M109 27L101 30L109 33Z M285 27L293 30L285 33Z',1,gray)}
    {label(197,23,'L = 30 mm')}
    {path('M94 51H68 M94 179H68 M75 51V179 M72 59l3 -8 3 8Z M72 171l3 8 3 -8Z',1,gray)}
    {label(39,121,'20 mm')}
    {arrow(226,67,168,67,red,true,1.8)}
    {label(197,94,'positive sense',red)}
    {circle(178,122,8,paper)}
    {circle(178,122,2.3,ink)}
    {label(205,128,'+z')}
    {label(197,159,many?'120 turns':'one turn')}
    {arrow(317,179,386,179,ink,true,1.4)}
    {arrow(317,179,317,110,ink,true,1.4)}
    {label(399,185,'x')}
    {label(317,99,'y')}
    {label(101,207,'x = 0')}
    {label(293,207,'x = L')}
  </>
}

export default {
  a:drawing('Pickup face during the survey','One rectangular turn measures 30 mm in x and 20 mm in y. Positive z is out of the page. Positive circulation is counterclockwise.',220,face(false)),
  b:drawing('Stationary winding during the field change','The 120 turns coincide in this view from positive z. Each opening spans 30 mm by 20 mm. The top arrow marks the positive circulation convention.',220,face(true))
} satisfies PairDrawings
