import {drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Images of the two unit directions',
    'Left, unit directions one and two point right and up respectively. The linear map takes the first to (0, 1) and the second to (−1, 0) in the output plane at right. There is no arrow for the unknown image.',236,<>
    {path('M210 12V220',1,gray)}
    {label(106,26,'Input')}{label(314,26,'Output')}
    {[74,352].map(x=><g key={x}>{axis(x-34,169,x+34,169)}{axis(x,52,x,201)}</g>)}
    {arrow(74,169,160,169,inside)}{arrow(74,169,74,83,red,true)}
    {arrow(352,169,352,83,inside)}{arrow(352,169,266,169,red,true)}
    {label(158,191,'1',inside)}{label(54,90,'2',red)}
    {label(373,90,'1',inside)}{label(266,191,'2',red)}
    {label(209,221,'Numbers identify input vectors',gray)}
  </>),
  'example-2':drawing('Two orders of composition',
    'Both rows read from left to right and start with the same x and y. The upper row sends the input through S and then D. The lower row goes through D and then S. Both use one common frame.',218,<>
    {[61,154].map((y,i)=><g key={y}>
      {label(59,y+5,'(x, y)')}
      {arrow(97,y,135,y,gray,true,1.5)}
      {rect(136,y-24,56,48,i?wash:paper)}
      {label(164,y+5,i?'D':'S',i?ink:inside)}
      {arrow(192,y,248,y,gray,true,1.5)}
      {rect(249,y-24,56,48,i?paper:wash)}
      {label(277,y+5,i?'S':'D',i?inside:ink)}
      {arrow(305,y,360,y,gray,true,1.5)}
      {circle(366,y,5)}
    </g>)}
  </>)
} satisfies Figures
