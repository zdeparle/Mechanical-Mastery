import {drawing,arrow,circle,label,ink,inside} from '../Ink'

export default drawing("Top view of the two frames",
  "The two coordinate frames are drawn separately to show direction. The camera frame is turned 90° counterclockwise from the drawing frame. The measured tap displacement is not plotted.",221,<>
  {label(106,28,'Drawing')}{label(313,28,'Camera',inside)}
  {arrow(69,143,166,143,ink,true,1.65)}{arrow(69,143,69,55,ink,true,1.65)}
  {label(182,149,'x')}{label(86,62,'y')}
  {arrow(351,143,351,55,inside,true,1.65)}{arrow(351,143,254,143,inside,true,1.65)}
  {label(368,62,'x',inside)}{label(239,149,'y',inside)}
  {circle(69,143,3.5,ink)}{circle(351,143,3.5,inside,inside)}
  {label(210,197,'90° counterclockwise')}
</>)
