import {drawing,ink,wash,inside,path,rect,label,arrow} from '../../Ink'

export default drawing('Two permitted ply directions',
  'The panel’s long direction is x and the short direction is y. In views of two separate plies the fiber lines run along x for the 0° ply and along y for the 90° ply.',193,<>
    {[0,1].map(i=><g key={i} transform={'translate('+(72+173*i)+' 55)'}>
      {rect(0,0,143,90,wash)}
      {(i?[11.5,23.5,35.5,47.5,59.5,71.5,83.5,95.5,107.5,119.5,131.5]:[9,21,33,45,57,69,81]).map(v=><g key={v}>{path(i?'M'+v+' 4 V86':'M4 '+v+' H139',1.5,inside)}</g>)}
      {label(71.5,-17,i?'90°':'0°',ink,'middle',18)}
    </g>)}
    {arrow(43,145,43,68,ink,true,1.65)}
    {arrow(72,166,209,166,ink,true,1.65)}
    {label(43,49,'y',ink,'middle',18)}
    {label(226,172,'x',ink,'middle',18)}
    {label(315,172,'fibers',inside,'middle',17)}
  </>)
