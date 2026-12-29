import {drawing,label,circle,arrow,ink,wash,inside,type Figures} from '../Ink'

export default {
  'example-3':drawing('A one-way coupling in the update',
    'Read from the current pair at left to the next pair at right. The x component retains factor 0.8 of its old value and receives six times the old y. The y component retains factor 0.5, with no connection back from x. These are scaled coordinates.',259,<>
    {label(73,27,'Current')}{label(347,27,'Next')}
    {arrow(97,70,323,70,ink,true,1.7)}
    {arrow(97,208,323,208,ink,true,1.7)}
    {arrow(94,197,326,81,inside,true,2)}
    {[73,347].map(x=><g key={x}>
      {circle(x,70,22,wash)}{circle(x,208,22,wash)}
      {label(x,76,'x')}{label(x,214,'y')}
    </g>)}
    {label(210,58,'0.8')}{label(210,235,'0.5')}
    {label(196,127,'6',inside)}
  </>)
} satisfies Figures
