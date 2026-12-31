import {drawing,paper,gray,inside,path,circle,label} from '../Ink'

export default drawing('Speed sensor with the meter connected',
  'The cart sensor has an open-circuit sensitivity of 1 V per m/s and a series resistance of 1 kΩ. Across its output terminals a 9 kΩ meter indicates 9 V.',235,<>
    {path('M29 39 H225 V195 H29 Z',1.15,gray,'none','5 5')}
    {label(126,25,'Speed sensor')}
    {path('M72 98 V69 H115 l6 -10 9 20 9 -20 9 20 9 -20 9 20 6 -10 H315 V98 M72 150 V171 H315 V150',1.8)}
    {circle(72,124,26,paper)}
    {label(72,118,'+')}
    {label(72,143,'−')}
    {label(146,106,'1 kΩ',inside)}
    {circle(225,69,4)}
    {circle(225,171,4)}
    {circle(315,124,27,paper)}
    {label(315,130,'V')}
    {label(315,48,'Meter')}
    {label(354,111,'9 kΩ',inside,'start')}
    {label(354,143,'9 V',inside,'start')}
    {label(202,222,'Open circuit 1 V per m/s')}
  </>)
