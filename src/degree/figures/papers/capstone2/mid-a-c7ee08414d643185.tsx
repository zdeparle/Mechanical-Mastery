import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,motion,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Sorter pocket and test block",
    "The schematic pocket measures 31.04 mm at the entrance and 30.91 mm at the throat. A separate block reads 30.54 mm. The readings have independent bounds of ±0.04 mm each. Width differences are exaggerated.",201,<>
    {path('M22 40H43V73L68 106V140H22Z M214 40H193V73L168 106V140H214Z',1.5,ink,wash)}
    {span(43,193,33,48,'31.04 mm')}
    {span(68,168,131,109,'30.91 mm')}
    {label(118,68,'Entrance',gray,'middle',15)}
    {label(118,160,'Throat',gray,'middle',15)}
    {rect(279,53,92,85,wash,ink,4)}
    {span(279,371,37,50,'30.54 mm')}
    {label(325,102,'Block')}
    {label(210,191,'Individual bounds ±0.04 mm · NTS',gray,'middle',14)}
  </>),
  3:drawing("Sorter queue at the two trace boundaries",
    "Three records are present at the start and six at the end. The classifier generates 84 records during the trace. The log identifies 73 unique gate acknowledgments and five explicit rejections.",193,<>
    {rect(137,38,130,125,wash,ink,4)}
    {label(202,67,'Start 3',inside)}{label(202,106,'Queue')}
    {label(202,145,'End 6',inside)}
    {path('M147 79H257M147 121H257',1,gray,'none','4 4')}
    {arrow(17,100,135,100,ink,false,1.6)}{label(74,83,'84 new')}
    {arrow(269,68,392,68,ink,false,1.6)}{label(339,50,'73 at gate',ink,'middle',15)}
    {arrow(269,132,392,132,ink,false,1.6)}{label(338,155,'5 rejected',ink,'middle',15)}
  </>),
  6:drawing("Two recorded positive peaks",
    "One positive peak occurs at 0.12 s and 2.40 mm. A second given peak occurs four full cycles later at 0.92 s and 0.60 mm. No intermediate heights or fitted decay curve are supplied.",208,<>
    {arrow(63,149,63,9,ink,true,1.25)}{arrow(63,149,398,149,ink,true,1.25)}
    {label(52,20,'mm',ink,'end',15)}
    {path('M63 37H102V149 M63 121H362V149',1,gray,'none','5 4')}
    {circle(102,37,5,inside,inside)}{circle(362,121,5,inside,inside)}
    {label(51,43,'2.40',ink,'end',15)}{label(51,127,'0.60',ink,'end',15)}
    {label(102,170,'0.12 s')}{label(362,170,'0.92 s')}
    {label(232,194,'Four cycles apart',gray,'middle',15)}
  </>),
  11:drawing("One adjustable guide width",
    "The guide reads 41.20 mm inside. The cartridge reads 40.88 mm outside. Width readings have bounds of ±0.025 mm each. Increasing the spacer opens the guide in steps of 0.04 mm. The gap is enlarged.",167,<>
    {hatch(36,45,13,77)}{hatch(325,45,13,77)}
    {rect(49,58,233,54,wash)}
    {span(49,325,33,43,'Guide 41.20 mm')}
    {label(166,91,'Cartridge 40.88 mm')}
    {arrow(339,78,402,78,motion,true)}
    {label(367,99,'Wider',motion)}
    {label(220,141,'Step +0.04 mm',inside)}
    {label(75,142,'NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
