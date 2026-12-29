import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,type Figures} from '../Ink'

export default {
  'example-3':drawing("Alarm responses with and without a jam",
    "Only alarm responses are drawn. A jam on 0.50% of runs can lead to detection and recovery. The stated detection and recovery rates refer to successive decisions. Runs without a jam have a distinct false shutdown path at 0.40%.",262,<>
    {path('M38 111H81V54H114 M81 111V177H114',1.7)}
    {circle(81,111,3,ink,ink)}
    {label(36,97,'Run')}
    {rect(114,36,88,36)}{label(158,59,'Jam')}
    {label(158,23,'0.50%',red)}
    {arrow(202,54,239,54,ink,true,1.45)}
    {rect(239,36,154,36)}{label(316,59,'Detect · 96%')}
    {arrow(316,72,316,99,ink,true,1.45)}
    {rect(239,99,154,36)}{label(316,122,'Recover · 80%')}
    {rect(114,159,88,36)}{label(158,182,'No jam')}
    {arrow(202,177,239,177,ink,true,1.45)}
    {rect(239,159,154,36,paper,red)}{label(316,182,'False shutdown',red)}
    {label(316,217,'0.40%',red)}
    {label(210,246,'Only alarm responses shown',gray,'middle',15)}
  </>),
  'assignment':drawing("Matched changes and revised errors",
    "The same eight lots occupy matching columns in both plots. The upper plot gives revised minus old error. The lower plot gives each revised absolute error and the 50 micrometre limit. All quantities are in micrometres.",301,<>
    {label(213,23,'Revised minus old, μm',gray)}
    {path('M49 39V132 M49 58H402 M49 184V247',1.2,gray)}
    {label(36,63,'0',gray,'end')}{label(41,123,'−10',gray,'end')}
    {path('M49 118H402 M49 190H402 M49 240H402',1,gray,'none','3 5')}
    {label(219,170,'Revised error, μm',gray)}
    {path('M49 215H402',1.5,red,'none','5 4')}
    {[45,50,55].map(n=><g key={n}>{label(40,220-5*(n-50),String(n),n===50?red:gray,'end')}</g>)}
    {[-12,-8,-5,-7,-9,-4,-6,2].map((v,i)=>{
     const x=72+44*i
     return <g key={i}>
       {path(`M${x} 58v${-6*v}`,1.6,inside)}
       {circle(x,58-6*v,3.6,inside,inside)}
       {circle(x,215-5*([48,52,49,55,45,47,51,46][i]-50),3.6,ink,ink)}
       {label(x,267,String(i+1))}
     </g>
    })}
    {label(221,291,'Matched lot',gray,'middle',15)}
  </>),
} satisfies Figures
