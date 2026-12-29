import {drawing,label,path,circle,span,axis,arrow,hatch,hub,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('A tool and a hose on one ring',
    'Two taut cables leave a common ring. The left anchor is four meters left and three up, the right anchor three right and four up. The hose pulls right with 100 N and the tool pulls down with 500 N. Arrows show directions only.',286,<>
    {path('M62 90L218 207L335 51',2.1)}
    {path('M62 98V207H335V60',1,gray,'none','5 5')}
    {label(62,60,'(−4, 3) m')}{label(335,24,'(3, 4) m')}
    {hatch(40,73,42,9)}{hatch(314,35,42,9)}
    {circle(62,90,7)}{circle(335,51,7)}
    {circle(218,207,13,wash)}{circle(218,207,7)}
    {arrow(232,207,288,207)}{arrow(218,221,218,272)}
    {label(269,192,'100 N',red)}{label(233,266,'500 N',red,'start')}
    {label(31,263,'Forces NTS',gray,'start',15)}
  </>),
  'example-3':drawing('One cord through an eye',
    'The left end is fixed at the origin and the right end lies six meters right and two higher. A small loaded eye can slide along the ten-meter cord. Its illustrated position is a trial position for reading the coordinates.',275,<>
    {path('M76 100L124 194.42L268 36',2.4)}
    {axis(44,100,385,100)}
    {circle(76,100,7)}{circle(268,36,7)}
    {hatch(54,82,44,10)}{hatch(246,18,44,10)}
    {label(76,66,'(0, 0) m')}{label(300,42,'(6, 2) m',ink,'start')}
    {circle(124,194.42,10,wash)}{circle(124,194.42,5)}
    {arrow(124,206,124,262)}{label(145,252,'640 N',red,'start')}
    {path('M187 126H258L271 138',1,gray)}
    {label(275,145,'10 m total',ink,'start')}
    {path('M136 195H216',1,gray)}{label(225,200,'Trial position',gray,'start',15)}
  </>),
  'problem-4':drawing('Two tangent spans',
    'A cord touches the top of a fixed pulley and leaves on both sides. Each free span runs down and outward at 30 degrees from vertical. Extended span directions meet above the pulley and enclose 60 degrees. Each span carries 150 N.',268,<>
    {hub(210,106,46)}
    {path('M76 242.1L168.43 82A48 48 0 0 1 251.57 82L344 242.1',2.5)}
    {path('M168.43 82L210 10L251.57 82',1,gray,'none','4 4')}
    {path('M193 39.44A34 34 0 0 0 227 39.44',1.3,gray)}
    {path('M213 43L271 25H291',1,gray)}{label(300,30,'60°',ink,'start')}
    {arrow(103,195.34,76,242.1)}{arrow(317,195.34,344,242.1)}
    {label(48,191,'150 N',red)}{label(372,191,'150 N',red)}
    {label(210,194,'Fixed pin',gray)}
    {path('M210 155V172',1,gray)}
  </>),
  assignment:drawing('Two eyes held at one elevation',
    'Fixed left anchor at (−3,4) m and right anchor at (8,3) m. The cables run to A and B on one horizontal tie four meters long. Downward loads are 800 N at A and initially 450 N at B, later 500 N.',262,<>
    {path('M44 44L134 164H254L374 74',2.1)}
    {circle(44,44,6)}{circle(374,74,6)}
    {hatch(22,26,44,10)}{hatch(352,56,44,10)}
    {label(73,49,'(−3, 4) m',ink,'start')}{label(344,79,'(8, 3) m',ink,'end')}
    {circle(134,164,9,wash)}{circle(134,164,4)}
    {circle(254,164,9,wash)}{circle(254,164,4)}
    {span(134,254,125,151,'4 m')}
    {label(111,170,'A')}{label(277,170,'B')}
    {arrow(134,174,134,238)}{arrow(254,174,254,238)}
    {label(122,225,'800 N',red,'end')}{label(268,211,'450 N',red,'start')}
    {label(268,234,'then 500 N',red,'start',15)}
  </>)
} satisfies Figures
