import {drawing,ink,wash,gray,inside,path,rect,circle,label,span} from '../../Ink'

export default drawing('Pulse travel along the line',
  'A trigger marks the launch point on a stretched line. A detector sits a distance x from the launch point along that line. Both synthetic runs use this arrangement.',191,<>
    {rect(31,69,71,62,wash,ink,5)}
    {path('M102 100 H392',2)}
    {rect(286,47,64,27,wash,ink,4)}
    {path('M303 74 V84 H333 V74 M318 84 V112',1.3,gray,'none','5 4')}
    {circle(102,100,4,ink)}{circle(318,100,4,inside,inside)}
    {span(102,318,159,113,'x')}
    {label(66,105,'launch',ink,'middle',16)}
    {label(317,32,'detector',inside,'middle',17)}
    {label(66,53,'trigger',ink,'middle',17)}
    {label(201,84,'line',ink,'middle',18)}
  </>)
