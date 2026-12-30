import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)

export default {
  1:drawing("Two Euler step pairs",
    "An unbroken time axis shows two successive pairs of unequal steps. Each long step lasts 0.60 s and each short step lasts 0.10 s.", 131, <>
    {arrow(30,75,389,75,gray,true,1.2)}{label(403,81,'t',gray)}
    {[0,1].map(i=><g key={i} transform={'translate('+(40+154*i)+' 75)'}>{path('M0 0H132',3,inside)}{path('M132 0H154',3,red)}{node(0,0)}{node(132,0)}{label(66,-18,'0.60 s',inside)}{label(143,32,'0.10 s',red)}</g>)}{node(348,75)}{label(40,107,'0')}
  </>),
  11:drawing("Clock switched into the input",
    "The input stays zero for t below 2. It jumps to height 2 and then follows the running clock. The response is requested at t = 3.", 195, <>
    {arrow(51,145,383,145,gray,true,1.3)}{arrow(51,145,51,18,gray,true,1.3)}
    {path('M51 77H219V145 M303 43V150',1.2,gray,'none','4 4')}
    {path('M51 145H219 M219 77L359 20.333',2.7,inside)}
    {circle(219,145,4.5,paper,inside,2)}{circle(219,77,4.5,inside,inside)}
    {label(51,171,'0')}{label(219,171,'2')}{label(303,171,'3')}{label(30,82,'2')}{label(398,150,'t')}{label(33,28,'u')}
  </>),
  12:drawing("Two filters in series",
    "A unit step enters filter one. Its output is the input to filter two. The required reading comes from the second filter. Both filters begin at zero state.", 133, <>
    {arrow(28,76,112,76,inside,true)}{arrow(186,76,239,76,inside,true)}{arrow(313,76,393,76,inside,true)}
    {rect(112,48,74,56,wash,ink,5)}{rect(239,48,74,56,wash,ink,5)}
    {label(66,53,'Unit step')}{label(149,82,'h₁(t)')}{label(276,82,'h₂(t)')}{label(361,53,'Output')}
  </>),
} satisfies Record<number,Drawing>
