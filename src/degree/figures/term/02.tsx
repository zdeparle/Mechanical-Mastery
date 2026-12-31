import {arrow,axis,circle,drawing,gray,hatch,ink,label,paper,path,rect,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
function rim(x:number,y:number,width:number){
  const c=x+width/2
  return <>
    {rect(x,y,width,2*width,paper)}
    {path('M'+(c-19)+' '+y+'h38',6,red)}
    {circle(c,y,4,paper,red)}
    {axis(x-17,y+width,x+width+17,y+width)}
  </>
}

export default {
  a:drawing('Tray coordinates before mounting',
    'Plan of the loose tray, 1.00 m by 0.50 m. The mark is at the top. The transverse pivot divides the marked half, with 2.25 mol of calcium, from the unmarked half. The width coordinate increases to the right.',
    371,<>
      {path('M138 51V30 M268 51V30 M138 37H268 M128 58H65 M128 318H65 M72 58V318',1.3,gray)}
      {path('M138 37l10 -3v6Z M268 37l-10 -3v6Z M72 58l3 10h-6Z M72 318l3 -10h-6Z',1,gray,gray)}
      {note(203,26,'0.50 m')}
      <g transform="translate(55 188) rotate(-90)">{note(0,0,'1.00 m')}</g>
      {rim(138,58,130)}
      {rect(139,63,128,123,wash,'none')}
      {note(203,130,'2.25 mol')}
      {note(345,66,'u = 1')}
      {note(345,195,'u = 0.5')}
      {note(345,325,'u = 0')}
      {note(203,217,'pivot',gray)}
      {arrow(138,344,268,344,ink,true,1.6)}
      {note(294,351,'v')}
    </>),
  b:drawing('Sampling area on the replacement tray',
    'Plan with the same mark at the top. The bracket spans the whole marked half containing 1.75 mol. Hatching identifies the corner with u and v both at least one half.',
    374,<>
      {rim(121,43,142)}
      {hatch(192,43,71,142,10)}
      {path('M173 43h38',6,red)}
      {circle(192,43,4,paper,red)}
      {path('M277 43h9V185h-9',1.7)}
      {note(350,121,'1.75 mol')}
      {note(55,50,'u = 1')}
      {note(55,192,'u = 0.5')}
      {note(55,334,'u = 0')}
      {note(121,358,'v = 0')}
      {note(263,358,'v = 1')}
      {path('M228 76L264 21H280',1.5)}
      {circle(228,76,3,ink)}
      {note(336,28,'corner')}
    </>),
} satisfies PairDrawings
