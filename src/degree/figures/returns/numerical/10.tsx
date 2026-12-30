import {drawing,type PairDrawings,ink,gray,inside,path,circle,label,axis} from '../../Ink'

export default {
  b:drawing('Two runs over one interval',
    'The coarse and refined runs depart from the same state and cover the same interval. The full step gives 1.2460 mm and two half steps give 1.2430 mm. The middle tick marks a time, with no intermediate value.',204,<>
      {path('M40 60 H238 M40 145 H238',1.6)}
      {axis(40,26,40,159)}{axis(238,35,238,161)}
      {path('M139 135 V155',1.5)}
      {circle(40,60,4,ink)}{circle(40,145,4,ink)}
      {circle(238,60,4,inside)}{circle(238,145,4,inside)}
      {label(139,45,'one step',ink,'middle',17)}
      {label(139,122,'two half steps',ink,'middle',17)}
      {label(264,66,'1.2460 mm',inside,'start',18)}
      {label(264,151,'1.2430 mm',inside,'start',18)}
      {label(40,185,'start',gray)}{label(238,185,'end',gray)}
    </>)
} satisfies PairDrawings
