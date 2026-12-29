import {drawing,label,path,rect,circle,axis,arrow,hatch,support,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('Ends confined to perpendicular tracks',
    'The lower pin can move horizontally and the upper pin vertically. A rigid link of length L rises 30 degrees toward the upper left. A downward 200 N force acts at the upper pin. Motion axes meet at O.',281,<>
    {hatch(58,56,11,188)}
    {hatch(49,244,335,11)}
    {path('M89 60V225H380',1,gray,'none','8 5')}
    {rect(69,84,40,42,wash,ink,3)}{rect(274,206,46,38,wash,ink,3)}
    {path('M89 105L296.85 225',13,ink)}
    {path('M89 105L296.85 225',9,paper)}
    {circle(89,105,6)}{circle(296.85,225,6)}
    {arrow(89,22,89,98)}{label(106,39,'200 N',red,'start')}
    {path('M233 225A64 64 0 0 1 241.4 193',1.25,gray)}
    {label(203,208,'30°')}
    {label(202,148,'L')}
    {label(104,216,'O',gray)}
    {label(33,136,'y',gray)}{label(392,231,'x',gray)}
  </>),
  'example-2':drawing('The spring is relaxed upright',
    'At the upright position a point mass of 5.00 kg lies 0.400 m directly above the pivot. A torsion spring connects the pivot to ground and has zero torque in this position.',262,<>
    {axis(205,16,205,224)}
    {rect(199,42,12,164,wash,ink,4)}
    {support(205,206)}{circle(205,43,17,wash)}{circle(205,43,3,ink)}
    {path('M205 171V181C168 181 169 229 205 229C235 229 236 187 206 187C181 187 181 222 205 222C225 222 226 193 205 193C189 193 189 215 205 215H247V237',1.6)}
    {hatch(235,237,24,8)}
    {path('M182 43H107M169 206H107M116 43V206M111 53L116 43L121 53M111 196L116 206L121 196',1,gray)}
    <g transform="translate(116 123) rotate(-90)">{label(0,5,'0.400 m')}</g>
    {label(238,48,'5.00 kg',ink,'start')}
    {path('M230 184L273 148H310',1,gray)}
    {label(326,133,'Torsion spring',ink,'middle',15)}
  </>)
} satisfies Figures
