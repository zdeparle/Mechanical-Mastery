import {drawing,arrow,axis,hatch,label,path,rect,gray,ink,inside,red,wash} from '../../Ink'

export default drawing("Two load directions on the joint",
  "A single bolt passes through two members at one interface. The resultants P act apart along the joint axis. The transverse demand Q acts parallel to the contacting faces.",270,<>
    {axis(210,17,210,258)}
    {hatch(90,88,105,47,11)}
    {hatch(225,88,105,47,11)}
    <g transform="translate(0 270) scale(1 -1)">
      {hatch(90,88,105,47,11)}
      {hatch(225,88,105,47,11)}
    </g>
    {rect(198,76,24,138,wash)}
    {path('M176 88 V70 L183 64 H237 L244 70 V88 Z',1.7,ink,wash)}
    {path('M176 182 H244 V202 L237 207 H183 L176 202 Z',1.7,ink,wash)}
    {path('M189 65 V87 M231 65 V87 M189 183 V207 M231 183 V207 M201 209 H219 M201 212 H219',1.1)}
    {path('M90 135 H195 M225 135 H330',2.8,inside)}
    {arrow(210,56,210,12,red)}
    {arrow(210,220,210,258,red)}
    {label(229,31,'P',red,'start',19)}
    {label(229,252,'P',red,'start',19)}
    {arrow(330,135,398,135)}
    {arrow(90,135,22,135)}
    {label(372,120,'Q',red,'middle',18)}
    {label(47,161,'Q',red,'middle',18)}
    {path('M174 75 L143 49 H80',1.2,gray)}
    {label(110,40,'bolt',ink,'middle',17)}
    {path('M308 135 L375 189 V206 H281',1.1,inside)}
    {label(337,228,'interface',inside,'middle',17)}
  </>)
