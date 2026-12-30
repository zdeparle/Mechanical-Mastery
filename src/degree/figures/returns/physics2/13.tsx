import {drawing,arrow,hatch,label,path,rect,motion,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Moving one mirror of a Michelson pair",
    "A splitter connects two perpendicular arms. The upper mirror stays fixed. The other moves away from the splitter by a quarter wavelength.",231,<>
    {path('M74 135H325 M178 47V189',1.6,red)}{path('M152 161L204 109',5)}
    {hatch(145,35,66,12)}{hatch(325,100,13,70)}{rect(149,189,58,14)}
    {label(179,24,'fixed')}{label(67,125,'input')}{label(179,224,'detector')}
    {label(83,176,'splitter')}{label(313,193,'mirror')}
    {arrow(326,85,379,85,motion,true)}{label(350,66,'¼λ',motion)}
  </>),
  b:drawing("Two moving mirrors in vacuum",
    "Mirrors A and B both move away from the splitter. The arrows show directions only. The 1.70 μm displacement is that of B.",232,<>
    {path('M63 150H319 M169 58V192',1.7,red)}
    {path('M146 173L192 127',5)}
    {hatch(134,46,70,12)}{hatch(319,116,12,68)}{rect(148,192,42,14)}
    {label(117,57,'A')}{label(303,202,'B')}{label(73,135,'500 nm',red)}{label(82,193,'splitter')}
    {arrow(217,56,217,12,motion,true)}{arrow(321,97,365,97,motion,true)}
    {label(351,80,'1.70 μm',motion)}{label(303,30,'away',motion)}
  </>)
} satisfies PairDrawings
