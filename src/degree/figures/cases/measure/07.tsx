import {arrow,circle,drawing,gray,hatch,ink,label,motion,paper,path,rect,red,wash,type Drawing} from '../../Ink'
export default {
  main:drawing('Shaker probe and electrical pickup',
    'A fixed probe observes vertical 70 Hz table motion. A 430 Hz electrical tone enters the voltage signal downstream of the probe and upstream of the converter. The sampler takes 1000 points at 500 samples per second.',227,<>
      {hatch(18,48,82,11)}
      {rect(39,59,40,36,wash,ink,2)}
      {rect(47,95,24,16,paper)}
      {path('M59 111V139',1.2,gray,'none','3 4')}
      {rect(13,140,106,15)}
      {path('M30 155v15h71v-15 M54 170v27h23v-27',2)}
      {label(60,34,'Probe')}
      {arrow(133,175,133,119,motion)}
      {label(146,167,'70 Hz',motion,'start')}
      {path('M79 77H105',1.6)}
      {arrow(105,77,191,77,ink)}
      {label(149,65,'Voltage')}
      {circle(208,77,15)}
      {path('M202 77H214 M208 71V83',1.5)}
      {arrow(208,37,208,60,red)}
      {label(210,25,'430 Hz pickup',red)}
      {arrow(223,77,288,77,ink)}
      {rect(290,54,115,46)}
      {label(347,83,'Converter')}
      {label(347,128,'500 Hz')}
      {label(347,150,'1000 points')}
      {label(65,218,'Shaker')}
    </>)
} satisfies {main:Drawing}
