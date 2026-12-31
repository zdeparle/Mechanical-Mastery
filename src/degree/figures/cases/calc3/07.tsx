import {drawing,arrow,circle,label,path,gray,ink,inside,paper,wash,type Drawing} from '../../Ink'
function track(mask:boolean){
 const cx=143,cy=130,r=72
 return <>
  {arrow(23,250,277,250,ink,true,1.2)}
  {arrow(23,250,23,13,ink,true,1.2)}
  {label(295,255,'x')}
  {label(42,22,'y')}
  {circle(cx,cy,r,wash,inside,2)}
  {mask&&<>
    {path('M71 130 A72 72 0 0 0 215 130 Z',1.7,inside,paper)}
    {Array.from({length:8},(_,j)=>{
      const v=6+j*9,b=Math.sqrt(r*r-v*v)
      return <g key={j}>{path(`M${cx-b} ${cy+v}h${2*b}`,.85,gray)}</g>
    })}
  </>}
  {path('M53 40 L233 220',1.8,ink,'none','6 4')}
  {circle(53,40,4,ink)}
  {circle(233,220,4,ink)}
  {circle(cx,cy,4,ink)}
  {label(125,129,'C')}
  {label(67,36,'s = 0.25',ink,'start')}
  {label(246,225,'s = 1.75',ink,'start')}
  {path('M143 130 L193.91 79.09 L244 79.09',1.3,inside)}
  {label(254,84,'r = 0.60 cm',inside,'start')}
  {label(254,115,'C = (s, 2 − s)',ink,'start')}
  {label(254,140,'Lengths in cm',gray,'start',15)}
  {mask&&<>
    {path('M160 165 H243',1.3,ink)}
    {label(254,171,'Blocked',ink,'start')}
  </>}
 </>
}
export default {
  main:drawing("Disk on a diagonal track",
    "The disk center C travels along a straight segment from s = 0.25 to s = 1.75 cm. A sample position is shown on the track, with a circular window of radius 0.60 cm.",265,<>
    {track(false)}
  </>),
  transfer:drawing("The masked aperture",
    "At a representative track position the lower half of the disk is masked along a horizontal diameter. The mask remains horizontal as the gauge moves. Positive y is up.",265,<>
    {track(true)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
