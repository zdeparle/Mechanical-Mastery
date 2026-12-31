import {drawing,ink,paper,wash,inside,rect,circle,label,arrow} from '../../Ink'

export default drawing('Window and axes',
  'Four corners outline the rectangular survey window. A traversal arrow runs right along the lower edge of the counterclockwise loop. The map has x to the right and y upward.',212,<>
    {rect(124,34,250,136,wash)}
    {[[124,34],[374,34],[124,170],[374,170]].map(([x,y])=><g key={x+','+y}>{circle(x,y,4.5,paper,ink,1.8)}</g>)}
    {arrow(176,170,264,170,inside)}
    {label(249,105,'window',ink,'middle',18)}
    {label(249,197,'counterclockwise',inside,'middle',16)}
    {arrow(32,169,32,91,ink,true,1.6)}
    {arrow(32,169,92,169,ink,true,1.6)}
    {label(32,72,'y',ink,'middle',18)}
    {label(105,174,'x',ink,'middle',18)}
    {label(249,22,'upper edge',ink,'middle',17)}
  </>)
