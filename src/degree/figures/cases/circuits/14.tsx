import {arrow,circle,drawing,gray,ink,label,path,rect,red,wash,type Drawing} from '../../Ink'

function stage(x:number,filter:boolean,variable:boolean){
  return <g transform={'translate('+x+' 64)'}>
    {rect(0,0,116,56,wash)}
    {label(58,23,filter?'Low-pass':variable?'Gain G':'Gain 48')}
    {label(58,44,filter?'92 Hz':'+1.650 V',filter?ink:red)}
  </g>
}
function channel(revised:boolean){
  return <>
    {label(210,26,'6 mV offset + 22 Hz and 978 Hz tones')}
    {path('M20 54V92',1.5)}
    {arrow(20,92,51,92,ink)}
    {stage(53,!revised,revised)}
    {arrow(169,92,214,92,ink)}
    {stage(216,revised,revised)}
    {arrow(332,92,386,92,ink)}
    {circle(389,92,3)}
    {path('M389 95V137',1.5)}
    {arrow(389,137,389,155,ink)}
    {label(388,176,revised?'1250 samples/s':'1000 samples/s',ink,'end')}
    {path(revised?'M111 120V143H89':'M274 120V143H89',1.15,gray)}
    {label(16,154,'Swing',red,'start')}
    {label(16,176,'0.100 to 3.200 V',red,'start')}
  </>
}
export default {
  main:drawing('Amplifier downstream of the filter',
    'Offset and both tones pass through the 92 Hz low-pass. The amplifier multiplies its input by 48 and adds 1.650 V, with a 0.100 to 3.200 V swing. Sampling at 1000 samples per second follows.',197,channel(false)),
  transfer:drawing('Variable gain ahead of the filter',
    'The amplifier with gain G, 1.650 V addition and 0.100 to 3.200 V swing now takes the sensor output directly. The 92 Hz low-pass follows the amplifier. The final sampler takes 1250 samples per second.',197,channel(true))
} satisfies {main:Drawing,transfer:Drawing}
