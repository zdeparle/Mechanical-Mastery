import {drawing,arrow,circle,label,path,gray,ink,inside,motion,paper,type Drawing} from '../../Ink'
function dial(x:number,y:number,end:number){
  const a=end*Math.PI/180,ax=195+2*x,ay=149-2*y
  const u=195+120*Math.cos(a),v=149-120*Math.sin(a)
  return <>
    {arrow(46,149,384,149,ink,true,1.25)}
    {arrow(195,179,195,11,ink,true,1.25)}
    {label(401,153,'x')}
    {label(214,20,'y')}
    {path(`M${ax} ${ay} L315 149`,1.4,gray)}
    {path(`M315 149 A120 120 0 0 0 ${u} ${v}`,2.1,motion,'none','6 4')}
    {path(`M${u} ${v}L195 149`,1.3,inside,'none','4 5')}
    <g transform={`translate(${u} ${v}) rotate(${-90-end})`}>{path('M-12 -4 L0 0 L-12 4 Z',1.2,motion,motion)}</g>
    {label(u-12,v-8,end+'°',motion,'end')}
    {path('M195 149 H315',3,inside)}
    {label(254,137,'60 mm',inside)}
    {circle(195,149,5,paper,inside,2)}
    {label(177,169,'O')}
    {circle(315,149,5,inside,inside)}
    {label(326,173,'P at 0°',inside,'start')}
    {circle(ax,ay,5,paper,ink,2)}
    {label(ax,ay+22,'A ('+String(x).replace('-','−')+', '+String(y).replace('-','−')+') mm')}
  </>
}
export default {
  main:drawing("Lead attachments in plan",
    "The dial rotates counterclockwise from positive x through 110°. The moving pin P follows a 60 mm radius. Fixed point A is 36 mm left and 27 mm below the pivot. The thin segment joins the initial positions.",254,<>
    {dial(-36,-27,110)}
  </>),
  transfer:drawing("Revised lead path",
    "The pin starts on positive x at a radius of 60 mm and sweeps counterclockwise to 130°. The revised attachment A lies 27 mm left and 36 mm below the pivot. The thin segment is the initial span.",254,<>
    {dial(-27,-36,130)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
