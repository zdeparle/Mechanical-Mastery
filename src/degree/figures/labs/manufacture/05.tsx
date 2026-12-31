import {drawing,ink,wash,gray,inside,path,rect,label,span,hatch} from '../../Ink'

export default drawing('Section normal to the cut',
  'An end view looks along the cutting direction. The uncut strip spans a width b along the tool edge. Thickness h is perpendicular to the edge in this section. No force or power terms are marked.',211,<>
    {rect(49,106,255,74,wash)}
    {hatch(49,64,255,42,13)}
    {path('M49 106 H304',3,inside)}
    {span(49,304,37,59,'width b')}
    {path('M313 64 H371 M313 106 H371 M356 64 V106',1.1,gray)}
    {path('M353 73 L356 64 L359 73 Z M353 97 L356 106 L359 97 Z',1,gray,gray)}
    {label(377,91,'h',ink,'middle',19)}
    {label(180,92,'uncut strip',ink,'middle',17)}
    {label(177,159,'workpiece',ink,'middle',17)}
    {path('M239 106 L275 130 H304',1.25,inside)}
    {label(311,136,'edge',inside,'start',17)}
  </>)
