import {drawing,ink,paper,wash,red,inside,path,rect,label} from '../../Ink'

export default drawing('Panel and test surface',
  'An opaque test surface sits in the wall of an enclosure. A sliding shutter can expose a hot panel to it. The panel is shown with the shutter retracted. Its size on this section does not specify a view factor.',228,<>
    {path('M42 61 H239 V47 M337 47 V61 H378 V183 H254 M166 183 H42 V61',3)}
    {rect(239,34,98,13,wash,red,2)}
    {rect(102,56,120,10,paper,ink,3)}
    {rect(166,178,88,10,wash,inside,2)}
    {path('M80 28 H162 V56',1.25)}
    {label(80,24,'shutter',ink,'middle',17)}
    {label(288,23,'hot panel',red,'middle',17)}
    {label(210,112,'enclosure',ink,'middle',18)}
    {label(210,216,'test surface',inside,'middle',17)}
    {label(84,155,'wall',ink,'middle',16)}
  </>)
