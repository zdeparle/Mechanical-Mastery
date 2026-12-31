import {drawing,ink,paper,wash,red,gray,motion,path,rect,label,axis,arrow,hatch,hub,type PairDrawings} from '../Ink'

export default {
  a:drawing('Pins at the reference pose',
    'The rod runs from the crank pin on the left to the pin in a 4.00 kg horizontal ram. Positive x points right. At u = 0 the crank speed is +20 rad/s and its angular acceleration is +400 rad/s².',193,<>
      {hatch(221,48,108,11)}
      {hatch(221,121,108,11)}
      {rect(234,62,79,56,wash,ink,3)}
      {axis(15,90,334,90)}
      {path('M52 90 L93.447 135.305',20,ink)}
      {path('M52 90 L93.447 135.305',16,paper)}
      {path('M93.447 135.305 L272 90',12,ink)}
      {path('M93.447 135.305 L272 90',8,paper)}
      {hub(52,90,17)}
      {hub(93.447,135.305,13)}
      {hub(272,90,11)}
      {arrow(317,25,379,25,ink,true,1.7)}
      {label(395,31,'+x')}
      {label(266,31,'4.00 kg')}
      {label(101,173,'Crank pin')}
      {label(168,71,'Ram pin')}
      {path('M177 76 H211 L259 88',1.1,gray)}

      {label(21,25,'+20 rad/s',motion,'start')}
      {label(21,51,'+400 rad/s²',motion,'start')}
    </>),
  b:drawing('External load on the packaging ram',
    'With the crank pin still left of the ram pin, a 45 N package force now acts left on the 4.00 kg ram. Positive x is right. The crank turns steadily at +30 rad/s.',193,<>
      {hatch(221,48,108,11)}
      {hatch(221,121,108,11)}
      {rect(234,62,79,56,wash,ink,3)}
      {axis(15,90,334,90)}
      {path('M52 90 L93.447 135.305',20,ink)}
      {path('M52 90 L93.447 135.305',16,paper)}
      {path('M93.447 135.305 L272 90',12,ink)}
      {path('M93.447 135.305 L272 90',8,paper)}
      {hub(52,90,17)}
      {hub(93.447,135.305,13)}
      {hub(272,90,11)}
      {arrow(317,25,379,25,ink,true,1.7)}
      {label(395,31,'+x')}
      {label(266,31,'4.00 kg')}
      {label(101,173,'Crank pin')}
      {label(168,71,'Ram pin')}
      {path('M177 76 H211 L259 88',1.1,gray)}

      {label(21,36,'+30 rad/s',motion,'start')}
      {arrow(399,90,314,90,red)}
      {label(365,77,'45 N',red)}
    </>),
} satisfies PairDrawings
