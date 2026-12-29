import {drawing,circle,label,path,gray,ink,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing("Time under observation in the endpoint study",
    "Twenty units reached the target intact. The two interrupted observations end intact at the halfway point. Three failures occurred before the target, but their individual times are unspecified.",232,<>
    {path('M109 41V160 M243 41V160 M377 41V160',1,gray,'none','4 5')}
    {label(109,26,'Start',gray)}{label(243,26,'Half',gray)}{label(377,26,'Target',gray)}
    {path('M109 74H377 M109 129H243',2,inside)}
    {circle(377,74,4,inside,inside)}
    {path('M243 120V138',2.5,inside)}
    {label(96,79,'20 units',ink,'end')}{label(96,134,'2 units',ink,'end')}
    {label(310,119,'Logger off',inside,'middle',15)}
    {label(210,188,'3 early failures')}
    {label(210,211,'Individual times unavailable',gray,'middle',15)}
  </>),
} satisfies Figures
