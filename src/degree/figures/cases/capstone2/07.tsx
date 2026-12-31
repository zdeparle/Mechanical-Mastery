import {arrow,circle,drawing,gray,ink,label,paper,path,rect,red,type Drawing} from '../../Ink'

export default {
  main:drawing('A trigger and two clock records',
    'The controller timestamps its trigger on clock t. The recorder timestamps the center of exposure on clock r. Both clocks also mark the same two reference events. Neither clock is shown as a calibrated copy of the other.',232,<>
    {rect(24,56,147,66)}{rect(249,56,147,66)}
    {label(97,82,'Controller')}{label(322,82,'Recorder')}
    {label(97,106,'Clock t',gray)}{label(322,106,'Clock r',gray)}
    {label(210,19,'Two shared fiducials')}
    {path('M97 34H322',1.45,gray)}{circle(210,34,3,gray,gray)}
    {arrow(97,34,97,55,gray,true,1.4)}{arrow(322,34,322,55,gray,true,1.4)}
    {rect(153,168,114,50,paper)}
    {label(210,198,'Camera')}
    {path('M97 122V193',1.7,red)}{arrow(97,193,152,193,red,false,1.7)}
    {path('M267 193H322',1.6,ink)}{arrow(322,193,322,123,ink,true,1.65)}
    {label(85,164,'Trigger',red,'end')}
    {label(334,149,'Exposure',ink,'start')}
    {label(334,174,'center',ink,'start')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
