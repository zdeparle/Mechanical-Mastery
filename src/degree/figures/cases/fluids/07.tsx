import {arrow,axis,drawing,gray,ink,label,motion,path,red,wash,type Drawing} from '../../Ink'

function fountain(screen:boolean){
  // Both levels are measured from the same horizontal outlet centreline.
  const top=screen?40:70
  return <>
    {path('M104 70 H316 V102 H221 V146 L258 155 V177 L221 185 H199 L162 180 V152 L199 146 V102 H104Z',0,ink,wash)}
    {path('M104 40 V102 H199 V146 L162 152 V180 L199 185 H221 L258 177 V155 L221 146 V102 H316 V40',1.8)}
    {path('M104 70H316',1.6)}
    {path('M119 76h26 m14 0h40 m30 0h52 M149 83h18 m38 0h11 m67 0h12',1,gray)}
    {axis(108,166,312,166)}
    {arrow(210,108,210,146,motion)}
    {arrow(151,166,86,166,motion)}
    {arrow(269,166,334,166,motion)}
    {label(99,192,'West')}
    {label(321,192,'East (+)')}
    {label(99,218,screen?'65% of 440 mm²':'440 mm²')}
    {label(321,218,'320 mm²')}
    {label(99,240,'K = 1.10')}
    {label(321,240,'K = 0.40')}
    {path('M37 '+top+'H101 M37 166H79 M45 '+top+' V166',1,gray)}
    {path('M42 '+(top+9)+'l3 -9 3 9z M42 157l3 9 3 -9z',1,gray,gray)}
    {label(45,(166+top)/2+5,screen?'4.60 m':'3.50 m')}
    {screen?<g>
      {path('M106 40H315 M316 40H351V66',1.5,gray,'none','5 4')}
      {label(211,30,'Overflow lip')}
      {label(211,62,'Initial level')}
      {path('M153 147v38 M158 147v38 M153 152h5 M153 158h5 M153 164h5 M153 170h5 M153 176h5 M153 182h5',1.7,red)}
      {label(143,132,'Screen',red)}
    </g>:<>
      {label(210,42,'Vented header')}
      {label(295,132,'Vertical feed')}
      {path('M231 127H216',1,gray)}
    </>}
  </>
}
export default {
  main:drawing('Opposed fountain exits',
    'The free surface is 3.50 m above the horizontal outlets. A vertical pipe feeds the housing. The west exit on the left is 440 mm² with K of 1.10. The east exit on the right is 320 mm² with K of 0.40. East is positive. Arrows indicate flow directions only.',255,fountain(false)),
  transfer:drawing('Screen at the west opening',
    'The screen reduces the effective west area to 65% of the original 440 mm² opening. The original water surface is 3.50 m above the exits and the lip is 4.60 m above them. The supply and loss coefficients are unchanged.',255,fountain(true))
} satisfies {main:Drawing,transfer:Drawing}
