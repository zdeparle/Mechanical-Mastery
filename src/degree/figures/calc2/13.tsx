import {paper,wash,motion,rect,axis,hatch,drawing,green,ink,gray,red,circle,arrow,label,path,type Figures} from '../Ink'
import {guide,tx} from '../Plane'

export const model={edition:'e2eb2a47e0d8', ...drawing('A moving tip and its zero',
  'A probe tip moves along the x-axis about its zero. The force law is expanded at zero. Open ends on a separate displacement scale indicate the given interval −1/a to 1/a. The sketch does not locate any other singularity.',194,<>
  {rect(69,26,164,47,wash,ink,3)}{hatch(69,26,12,47)}
  {rect(99,40,168,19,paper,ink,2)}
  {path('M267 40L292 49.5L267 59Z',1.7,ink,wash)}
  {axis(210,16,210,154)}{guide('M292 53V108')}
  {arrow(210,98,292,98,motion)}{label(251,90,'x')}
  {path('M57 139H363',2.5,green)}{circle(57,139,5,paper,ink)}{circle(363,139,5,paper,ink)}
  {circle(210,139,4,ink)}
  {label(57,169,'−1/a')}{label(210,169,'0')}{label(363,169,'1/a')}
</>)}

export default {
  assignment:drawing('Two operating ranges around the same center',
    'The upper range includes z from −0.20 to +0.20. The lower range doubles the excursion to −0.40 through +0.40, with the same expansion center at zero. No convergence endpoints are marked.',182,<>
    {axis(210,15,210,159)}
    {[0,1].map(i=>{const left=i?50:130,right=420-left;return <g key={i} transform={`translate(0 ${i*82})`}>
      {label(210,24,i?'doubled range':'specified range')}
      {path(`M${left} 47H${right}`,3,i?green:red)}
      {circle(left,47,4,ink)}{circle(right,47,4,ink)}{circle(210,47,3,ink)}
      {label(left,72,i?'−0.40':'−0.20')}{label(210,72,'0')}{label(right,72,i?'+0.40':'+0.20')}
    </g>})}
  </>),
  'problem-2':drawing('What the two tests establish',
    'A number line places the expansion center at zero. One tested point, −4, converges. Another, 6, diverges. All untested points are unmarked.',156,<>
      {arrow(24,84,394,84,ink,true,1.4)}
      {tx(58,84,'−4')}{tx(178,84,'0')}{tx(358,84,'6')}{label(397,107,'x')}
      {circle(58,84,5,green,green)}{path('M352 78l12 12M352 90l12-12',2.8,red)}
      {guide('M58 73V48 M358 73V48')}
      {label(67,36,'Converges',green)}{label(351,36,'Diverges',red)}
      {label(178,138,'Center',gray)}
    </>)
} satisfies Figures
