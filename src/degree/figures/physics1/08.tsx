import {drawing,label,path,rect,circle,span,axis,arrow,hatch,hub,ink,gray,wash,red,motion,type Figures} from '../Ink'

export default {
  'example-1':drawing('Link force at a drop below the pivot',
    'The loaded pin lies 180 mm right of the pivot and 50 mm below it. The one force at the pin has components 40 N to the right and 65 N upward.',272,<>
    {path('M65 118L290 180.5',38,ink)}
    {path('M65 118L290 180.5',34,wash)}
    {hub(65,118,24)}{circle(290,180.5,9)}
    {axis(93,118,345,118)}
    {arrow(290,170,290,50.5)}{label(271,51,'65 N',red,'end')}
    {arrow(301,180.5,370,180.5)}{label(349,208,'40 N',red)}
    {label(64,70,'Pivot')}
    {path('M344 118H394M379 180.5H394M385 118V180.5M381 127L385 118L389 127M381 171L385 180.5L389 171',1,gray)}
    {label(350,151,'50 mm',ink,'end',15)}
    {path('M65 150V217M290 206V217',1,gray)}
    {span(65,290,252,216,'180 mm')}
  </>),
  'example-2':drawing('Bar and sensor at release',
    'A horizontal uniform bar of mass 1.80 kg and length 0.450 m is pinned at the left. A 0.400 kg point sensor is fixed 0.350 m to the right of the pin. The tip extends beyond it.',215,<>
    {hatch(22,51,15,78)}
    {path('M37 61L60 81V99L37 119Z',1.6,ink,wash)}
    {rect(51,82,327,16,wash,ink,3)}
    {circle(54,90,7)}
    {circle(306,90,6,red,red)}
    {path('M306 81V60L321 43H351',1,red)}
    {label(292,30,'0.400 kg sensor',red)}
    {label(175,72,'1.80 kg bar')}
    {label(65,41,'Pin')}
    {path('M54 108V120M306 108V120M378 108V120',1,gray)}
    {span(54,306,153,119,'0.350 m')}{span(54,378,198,119,'0.450 m')}
  </>),
  'example-4':drawing('Drum winding the lifting line',
    'A cable at the right tangent raises two kilograms as the drum turns counterclockwise. The drive torque is 3.60 N·m counterclockwise. A separate 0.240 N·m torque resists it. The cable radius is 0.100 m.',304,<>
    {hub(171,129,73)}
    {path('M171 54A75 75 0 0 1 246 129V221',2.6)}
    {circle(246,224,4)}
    {rect(205,228,82,54,wash,ink,4)}{label(246,261,'2 kg')}
    {arrow(310,239,310,157,motion)}
    {label(332,202,'Up',motion,'start')}
    {path('M171 129H246M236 125L246 129L236 133',1.2,gray)}
    {path('M209 129L274 91H311',1,gray)}
    {label(322,96,'0.100 m',ink,'start',15)}
    {path('M218 47.6A94 94 0 0 0 77 129',2,red)}
    {path('M72 117L77 129L82 117Z',1.4,red,red)}
    {label(258,29,'3.60 N·m',red,'start')}
    {path('M231.4 201A94 94 0 0 1 89.6 176',2,red)}
    {path('M92 190L89.6 176L101 183Z',1.4,red,red)}
    {label(107,262,'0.240 N·m',red)}
  </>)
} satisfies Figures
