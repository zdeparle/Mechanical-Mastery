import {drawing,label,path,circle,paper,ink,inside,type Figures} from '../Ink'

export default {
  'problem-1':drawing('Channel order at the solver',
    'The original channels on the left are numbered 1, 2 and 3. At the right the solve order, read top down, is channel 3 then 1 then 2. Gaps at the crossings indicate separate channels. No measurement values are shown.',240,<>
    {label(84,28,'Original')}{label(335,28,'Solve order')}
    {path('M108 70H142L265 136H308M108 136H142L265 202H308',1.9)}
    {path('M108 202H142L265 70H308',9,paper)}
    {path('M108 202H142L265 70H308',2,inside)}
    {[70,136,202].map((y,i)=><g key={i}>
      {circle(100,y,7,paper,i===2?inside:ink)}
      {circle(316,y,7,paper,i===0?inside:ink)}
      {label(68,y+6,String(i+1))}
      {label(347,y+6,String([3,1,2][i]))}
    </g>)}
  </>)
} satisfies Figures
