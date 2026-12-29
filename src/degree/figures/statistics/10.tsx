import {drawing, ink, paper, wash, red, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-3': drawing("The observed random allocation",
    "Four of eight distinct items belong to group A. Both items marked as failures under the no-effect model appear in A. The other four items belong to B. Positions within a group carry no ordering information.", 171, <>
    {['A','B'].map((s,i)=><g key={i} transform={'translate('+(16+201*i)+' 0)'}>
     {label(94,30,'Group '+s)}
     {rect(0,47,187,59,wash,ink,3)}
     {[29,72,115,158].map((x,j)=><g key={j}>
      {circle(x,76,14,paper,ink)}
      {i===0&&(j===0||j===2)&&<g transform={'translate('+x+' 76)'}>{path('M-6 -6L6 6 M-6 6L6 -6',2.5,red)}</g>}
     </g>)}
    </g>)}
    {label(210,144,'Crosses mark failures',red)}
  </>),
  'problem-1': drawing("Two margins of a count table",
    "A table contains 200 independent units. A single highlighted row contains 60 and one highlighted column contains 50. The circle marks their intersection. Other rows and columns are grouped for display. Cell widths have no count scale.", 216, <>
    {rect(56,59,232,109,paper,ink)}
    {rect(56,59,232,38,wash,ink)}
    {path('M140 59V168',1.5)}
    {path('M56 49V179M140 49V179',2,red)}
    {circle(98,78,9,paper,red,1.9)}
    {label(138,35,'Column total 50',red)}
    {label(309,84,'60',ink,'start')}
    {label(309,108,'in row',ink,'start')}
    {label(180,204,'200 total')}
  </>),
} satisfies Figures
