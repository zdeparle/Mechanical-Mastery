import {drawing,arrow,circle,label,path,rect,gray,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Acceleration against a resisting load",
    "An 8 kg direct-drive carriage moves at 0.5 m/s and accelerates at 3 m/s² to the right against 6 N. The drive force points right. The specified current slope is 500 A/s. Force arrows indicate sense only.",233,<>
    {rect(142,84,144,73,wash)}
    {rect(144,157,36,11,paper)}{rect(248,157,36,11,paper)}
    {rect(26,168,367,12,wash)}
    {label(214,127,'8 kg')}
    {arrow(142,119,82,119)}{arrow(286,119,394,119)}
    {label(109,102,'6 N',red)}
    {label(339,102,'Drive',red)}
    {arrow(119,52,302,52,motion,true)}
    {label(210,31,'0.5 m/s and 3 m/s²',motion)}
    {label(210,212,'Current slope +500 A/s',gray)}
  </>),
  'assignment':drawing("Independent readings during the settled window",
    "The signed errors at 0, 2, 4, 6 and 8 ms are 12, 22, 26, 20 and 16 micrometres. The vertical bars show the hard measurement error of plus or minus three micrometres at each sample. The trajectory between observations is unknown.",238,<>
    {path('M51 23V165H399',1.4,gray)}
    {[0,10,20,30].map(n=><g key={n}>
      {path(`M51 ${165-4.4*n}H399`,.9,gray,'none','3 5')}
      {label(39,170-4.4*n,String(n),gray,'end')}
    </g>)}
    {[12,22,26,20,16].map((v,i)=>{
      const x=78+72*i,y=165-v*4.4
      return <g key={i}>
        {path(`M${x-7} ${y-13.2}h14m-7 0v26.4m-7 0h14`,1.6,inside)}
        {circle(x,y,4,inside,inside)}
        {label(x,190,String(2*i))}
      </g>
    })}
    {label(53,20,'Error, μm',gray,'start',15)}
    {label(251,20,'Bounds ±3 μm',inside,'start',15)}
    {label(210,221,'Time, ms',gray)}
  </>),
} satisfies Figures
