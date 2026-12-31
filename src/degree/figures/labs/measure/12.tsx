import {drawing,ink,wash,gray,path,rect,label,span} from '../../Ink'

export default drawing('The two reference lengths',
  'Two standards of lengths 20 and 80 mm line up at a common reference face for comparison. They are drawn separately, with no indication marks or visible measurement errors.',223,<>
    {path('M58 26 V198',1.15,gray,'none','12 4 2 4')}
    {rect(58,63,73,31,wash,ink,2)}{rect(58,149,292,31,wash,ink,2)}
    {span(58,131,38,59,'20 mm')}{span(58,350,127,145,'80 mm')}
    {label(215,86,'standards',ink,'middle',17)}
    {path('M131 79 H163',1.1,gray)}
    {label(125,211,'reference face',ink,'middle',16)}
  </>)
