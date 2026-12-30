import {drawing,arrow,circle,label,path,span,gray,ink,motion,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Cart heading relative to north",
    "In plan view the cart heads 30° west of north at 8 m/s. East points to the right and north to the top of the page.",226,<>
    {arrow(247,178,247,18,ink,true,1.4)}{arrow(247,178,391,178,ink,true,1.4)}
    {label(262,30,'north, +y',ink,'start')}{label(391,205,'east, +x',ink,'end')}
    {arrow(247,178,157,22.115,motion,true)}{label(151,69,'8 m/s',motion,'end')}
    {path('M247 116A62 62 0 0 0 216 124.306',1.3,gray)}{label(222,98,'30°')}
    {circle(247,178,4,ink)}
  </>),
  b:drawing("Hook above the far end of a cable",
    "The cable starts at the hook. Its other end lies 9 m to the right and 12 m lower. The cable pulls along its own line.",227,<>
    {span(126,243,30,50,'9 m')}{path('M252 54H300 M252 210H300 M293 54V210',1,gray)}
    {label(306,138,'12 m',ink,'start')}
    {path('M126 54L243 210',1.8)}{circle(243,210,5,wash)}
    {path('M126 46V55A11 11 0 1 1 115 44',3)}{label(96,61,'hook',ink,'end')}
    {arrow(132,62,192,142)}{label(159,142,'125 N',red,'end')}
  </>)
} satisfies PairDrawings
