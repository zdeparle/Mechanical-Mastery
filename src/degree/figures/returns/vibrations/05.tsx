import {drawing,type PairDrawings,ink,paper,wash,gray,motion,inside,path,rect,label,arrow} from '../../Ink'

export default {
  b:drawing('Two readings in one frame',
    'The instrument and base move along the same positive axis. An external reference is used for both readings. The instrument displacement is 0.40 sin(Ωt) mm and the base displacement is 0.30 cos(Ωt) mm.',210,<>
      {rect(29,46,145,52,wash,ink,5)}{rect(21,135,161,39,wash,ink,4)}
      {rect(47,98,109,37,paper,ink,2)}
      {label(101,78,'instrument',ink,'middle',17)}
      {label(101,123,'mount',inside,'middle',16)}
      {label(101,161,'base',ink,'middle',17)}
      {path('M175 72 H195 M182 155 H195',1.4,gray)}
      {label(206,78,'0.40 sin(Ωt) mm',motion,'start',18)}
      {label(206,161,'0.30 cos(Ωt) mm',motion,'start',18)}
      {arrow(205,28,274,28,ink,true,1.5)}
      {label(295,34,'positive',ink,'start',17)}
      {label(236,198,'same clock',gray,'middle',16)}
    </>)
} satisfies PairDrawings
