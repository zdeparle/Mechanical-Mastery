import {arrow,circle,drawing,gray,ink,label,paper,path,rect,red,type Drawing} from '../../Ink'

export default {
  main:drawing('Record, hold and continuous travel',
    'At each clock event the stage position x passes through a sampler and gain −14. The result is held as a velocity command until the next update. The drift and the sinusoidal velocity act continuously after the hold. Position is the integral of their sum with the command.',228,<>
    {rect(132,61,68,46)}{label(166,90,'Hold')}
    {arrow(200,84,250,84,ink)}{label(220,68,'u')}
    {circle(264,84,13,paper)}{path('M255 75l18 18 M273 75l-18 18',1,gray)}
    {label(245,67,'+')}{label(282,62,'+',red)}
    {label(264,20,'Drift + 10 Hz velocity',red)}
    {arrow(264,30,264,70,red)}
    {arrow(277,84,307,84,ink)}
    {rect(308,61,69,46)}{label(342,90,'Stage')}
    {arrow(377,84,411,84,ink)}{label(396,67,'x')}
    {circle(390,84,2.5,ink)}
    {path('M390 84V171H324',1.5)}
    {circle(321,171,3)}{circle(270,171,3)}{path('M321 171L274 150',1.9)}
    {label(296,139,'Sample')}
    {label(296,201,'t = kh',gray)}
    {arrow(267,171,186,171,ink)}
    {label(227,157,'x(kh)')}
    {rect(108,149,77,44)}
    {label(146,177,'−14')}
    {path('M108 171H43V84H97',1.5)}{arrow(97,84,131,84,ink,false,1.5)}
    {label(77,69,'Update',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
