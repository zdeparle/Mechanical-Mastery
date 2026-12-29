import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-2': drawing("Two liquids above the tank floor",
    "The tank is open to air. The upper oil layer is 0.40 m deep at 800 kg/m³. The water underneath is 1.20 m deep at 1000 kg/m³. The marked pressure point lies at the floor.", 245, <>
    {rect(124,53,247,40,wash,wash)}
    {path('M124 25V213H371V25',2.4)}
    {path('M125 53H370',1.75,green)}{path('M141 43l7 10l7 -10Z M139 57h18m-13 4h8',1.3,green)}
    {path('M124 93H371',1.5,ink)}
    {label(248,31,'Air')}{label(248,79,'Oil   800 kg/m³')}
    {label(248,156,'Water  1000 kg/m³')}
    {path('M124 53H85M124 93H85M90 53V93',1,gray)}
    {path('M90 53l-3 9h6ZM90 93l-3 -9h6Z',1,gray,gray)}
    {label(81,78,'0.40 m',ink,'end',15)}
    {path('M124 93H85M124 213H85M90 93V213',1,gray)}
    {path('M90 93l-3 9h6ZM90 213l-3 -9h6Z',1,gray,gray)}
    {label(81,158,'1.20 m',ink,'end',15)}
    {circle(248,213,4,red,red)}{label(248,236,'Pressure point',red)}
  </>),
  'example-3': drawing("Pressure tap above an instrument",
    "A static oil-filled line drops 2.0 m from a tap to the instrument center. The oil has density 850 kg/m³. The lower instrument reads 140 kPa gauge.", 202, <>
    {path('M88 17H236M88 41H236',2)}
    {path('M159 41V152H234',7,gray)}{path('M159 41V152H234',4,paper)}
    {circle(250,152,21)}{path('M237 155a13 13 0 1 1 26 0 M250 142v3 M241 146l2 2 M259 146l-2 2',1,gray)}{circle(250,156,2.1,ink,ink)}
    {circle(159,41,3,red,red)}{label(250,46,'Tap',red,'start')}
    {label(184,102,'Oil   850 kg/m³',ink,'start')}
    {path('M155 41H97M155 152H97M102 41V152',1,gray)}
    {path('M102 41l-3 9h6ZM102 152l-3 -9h6Z',1,gray,gray)}
    {label(93,101.5,'2.0 m',ink,'end',15)}
    {label(282,148,'140 kPa',ink,'start')}{label(282,171,'gauge',gray,'start')}
    {label(368,36,'NTS',gray)}
  </>),
  'problem-4': drawing("Two interfaces below level taps",
    "The left and right taps are level. The 1000 kg/m³ liquid fills the upper legs. A denser 3500 kg/m³ liquid forms the bottom column. Its right interface is 0.20 m higher than the left.", 248, <>
    {path('M24 44H102V164Q102 217 155 217H251Q304 217 304 164V44H396',24,ink)}
    {path('M17 44H102V164Q102 217 155 217H251Q304 217 304 164V44H403',20,paper)}
    {path('M102 143V164Q102 217 155 217H251Q304 217 304 164V85',20,wash)}
    {rect(93,130,18,12,paper,paper)}{rect(295,72,18,12,paper,paper)}
    {path('M92 143H112 M294 85H314',2,green)}
    {path('M114 44H292 M112 143H337M314 85H337',1,gray,'none','5 4')}
    {label(56,22,'Left')}{label(361,22,'Right')}
    {label(203,77,'1000 kg/m³')}
    {label(203,188,'3500 kg/m³')}
    {path('M201 168L182 155H124L109 169 M227 82L248 106H275L300 69',1,gray)}
    {path('M326 85H335M326 143H335M330 85V143',1,gray)}
    {path('M330 85l-3 9h6ZM330 143l-3 -9h6Z',1,gray,gray)}
    {label(339,119,'0.20 m',ink,'start',15)}
    {label(366,228,'NTS',gray)}
  </>),
  'assignment': drawing("Impulse lines to a common level",
    "A and B sit 4.0 m and 1.0 m above the floor in a still water column. Each diaphragm sends pressure down a separate oil line. The floor readings are 126.392 kPa gauge at A’s instrument and 132.278 kPa at B’s.", 291, <>
    {rect(115,12,70,194,wash,ink)}
    {path('M185 38H361V206 M185 164H230V206',7,gray)}
    {path('M185 38H361V206 M185 164H230V206',3.6,paper)}
    {path('M184 28V48 M184 154V174',3.2,red)}
    {label(150,44,'A',red)}{label(150,170,'B',red)}{label(150,108,'Water')}{label(281,107,'Oil')}
    {path('M115 206H395',1.1,gray,'none','6 4')}
    {circle(361,206,21)}{path('M348 209a13 13 0 1 1 26 0 M361 196v3 M352 200l2 2 M370 200l-2 2',1,gray)}{circle(361,210,2.1,ink,ink)}{circle(230,206,21)}{path('M217 209a13 13 0 1 1 26 0 M230 196v3 M221 200l2 2 M239 200l-2 2',1,gray)}{circle(230,210,2.1,ink,ink)}
    {path('M115 38H78M115 206H78M83 38V206',1,gray)}
    {path('M83 38l-3 9h6ZM83 206l-3 -9h6Z',1,gray,gray)}
    {label(74,127,'4.0 m',ink,'end',15)}
    {path('M115 164H81M115 206H81M98 164V206',1,gray)}
    {path('M98 164l-3 9h6ZM98 206l-3 -9h6Z',1,gray,gray)}
    {label(79,190,'1.0 m',ink,'end',15)}
    {label(230,252,'132.278 kPa')}{label(361,252,'126.392 kPa')}
    {label(210,277,'Gauge readings at floor level',gray)}
  </>),
} satisfies Figures
