import {drawing,label,path,circle,ink,red,gray,type PairDrawings} from '../Ink'

// Marker size is constant. The supplied weights are separate from the observations.
export default {
  b:drawing('Cold-start gauge observations','The measured deviations are 2, 5 and 4 μm at 0, 1 and 2 minutes respectively. Each point carries its supplied weight. The points are unconnected.',222,<>
    {path('M55 44V164H386',1.4)}
    {path('M49 44H55 M49 68H55 M49 116H55 M55 164V170 M209 164V170 M363 164V170',1.4)}
    {label(55,21,'deviation (μm)',ink,'start')}
    {label(38,50,'5',ink,'end')}
    {label(38,74,'4',ink,'end')}
    {label(38,122,'2',ink,'end')}
    {label(55,186,'0')}
    {label(209,186,'1')}
    {label(363,186,'2')}
    {label(209,213,'minutes')}
    {path('M61 44H200 M61 68H354 M209 54V158 M363 78V158',1,gray,'none','3 5')}
    {circle(55,116,4.5,red,red)}
    {circle(209,44,4.5,red,red)}
    {circle(363,68,4.5,red,red)}
    {label(70,122,'weight 4',red,'start')}
    {label(222,50,'weight 1',red,'start')}
    {label(351,89,'weight 1',red,'end')}
  </>)
} satisfies PairDrawings
