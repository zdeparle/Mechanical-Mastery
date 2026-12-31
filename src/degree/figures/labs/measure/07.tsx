import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,arrow,span} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("One record from the accelerometer",
  "An accelerometer sits on the moving block. One sample clock supplies the eight positions numbered zero through seven. A dashed boundary shows where the same periodic record begins again.",247,<>
    {path('M52 73 H202 V110 H52Z',1.75,ink,wash)}
    {section([[52,110],[202,110],[202,118],[52,118]],6)}
    {path('M55 79 H199 M55 105 H199',.8,gray)}
    {path('M85 73 V60 H97 V27 H145 V60 H157 V73Z',1.6,ink,paper)}
    {path('M97 33 H145 M97 54 H145 M85 67 H157 M102 38 V49 M107 38 V49 M112 38 V49',1,gray)}
    {rect(145,36,14,8,wash)}
    {path('M159 40 H214 Q227 40 227 55 V90 H249',1.4)}
    {rect(249,60,144,58,paper)}
    {path('M258 68 H384 M258 110 H384',1.05,gray)}
    {label(320,95,'800 samples/s',red)}
    {arrow(28,89,28,27,red,true,1.75)}
    {label(302,36,'acceleration',ink)}
    {path('M27 160 H396',1.5)}
    {Array.from({length:8},(_,i)=><g key={i}>
      {circle(38+42*i,160,4,red,red)}
      {label(38+42*i,185,''+i)}
    </g>)}
    {path('M374 141 V197',1.05,gray,'none','4 4')}
    {path('M386 155 L396 160 L386 165',1.5)}
    {label(373,135,'repeat',gray)}
    {span(38,374,225,192,'one record')}
  </>)
