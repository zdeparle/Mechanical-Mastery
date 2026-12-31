import {arrow,circle,drawing,gray,ink,label,motion,paper,path,rect,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
function segment(y:number,length:number){
  return <g transform={'translate(45 '+y+')'}>
    {arrow(0,0,length,0,ink,true,1.9)}
    {circle(0,0,4)}
    {path('M0 11V59 M'+length+' 11V59 M0 52H'+length,1.3,gray)}
    {path('M0 52l10 -3v6Z M'+length+' 52l-10 -3v6Z',1,gray,gray)}
    {note(length/2,41,String(length/4)+' m')}
  </g>
}
function wheel(y:number){
  return <g transform={'translate(195 '+y+')'}>
    {rect(-33,-15,66,30,wash,ink,5)}
    {Array.from({length:7},(_,i)=><g key={i}>{path('M'+(i*8-24)+' -15v30',1.1,gray)}</g>)}
  </g>
}
export default {
  a:drawing('Timed portions of the two routes',
    'The two timed segments are shown separately at the same scale. Travel is to the right. A 6.00 m/s headwind blows to the left on the exposed 60 m route. Air is still in the 80 m bypass.',
    303,<>
      {note(86,47,'exposed')}
      {arrow(350,60,177,60,motion,true)}
      {note(262,42,'6.00 m/s')}
      {segment(90,240)}
      {note(81,206,'bypass')}
      {note(271,206,'still air')}
      {segment(232,320)}
    </>),
  b:drawing('Loaded base in the revised headwind',
    'Plan view. The panel crosses the centerline of the base. Both wheels turn forward at 20.0 rad/s. The exposed passage now has a 10.0 m/s headwind, opposite the direction of travel.',
    333,<>
      {rect(138,91,113,150,wash,ink,10)}
      {path('M195 91V241',1,gray,'none','10 4 2 4')}
      {path('M138 122H226V210H138',1.4,gray)}
      {wheel(76)}{wheel(256)}
      {rect(121,45,17,242,paper)}
      {path('M129.5 45V287',1,gray)}
      {note(195,32,'20.0 rad/s')}
      {note(195,313,'20.0 rad/s')}
      {note(53,173,'panel')}
      {path('M97 166H121',1.4)}
      {arrow(395,111,278,111,red)}
      {note(336,92,'10.0 m/s',red)}
      {arrow(278,219,395,219,motion,true)}
      {note(336,201,'travel')}
    </>),
} satisfies PairDrawings
