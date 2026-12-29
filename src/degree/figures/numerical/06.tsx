import {drawing, ink, paper, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("A common offset at two precisions",
    "Two independent readings target a common offset. The first estimate is 10 μm with standard deviation 1 μm. The second is 14 μm with standard deviation 2 μm. The horizontal bars each represent one standard deviation on either side.", 189, <>
    {path('M40 140H373',1.2,gray)}
    {[8,10,12,14,16].map(x=><g key={x}>
     {path('M'+(58+37*(x-8))+' 34V145',1,gray,'none','3 5')}
     {label(58+37*(x-8),164,String(x))}
    </g>)}
    {path('M95 52H169M95 45V59M169 45V59 M206 107H354M206 100V114M354 100V114',1.65)}
    {circle(132,52,4.4,red,red)}{circle(280,107,4.4,red,red)}
    {label(132,30,'σ = 1 μm')}{label(284,85,'σ = 2 μm')}
    {label(395,164,'μm',gray)}
  </>),
  'assignment': drawing("Calibration marks and a held-out pressure",
    "Filled circles represent the fit set at 98 through 102 kPa, with responses 3.80, 4.10, 4.30, 4.55 and 4.70 mV. The open circle is the independent 103 kPa check at 5.10 mV. The dashed divider separates the two sets.", 242, <>
    {path('M66 15V176H390',1.4,gray)}
    {[4,4.5,5].map(v=><g key={v}>
     {path('M66 '+(536-100*v)+'H390',1,gray,'none','5 5')}
     {label(54,541-100*v,v.toFixed(1),ink,'end')}
    </g>)}
    {[3.8,4.1,4.3,4.55,4.7,5.1].map((y,i)=><g key={i}>
     {circle(88+57*i,536-100*y,4.5,i===5?paper:ink,i===5?red:ink,2)}
     {label(88+57*i,199,String(98+i))}
    </g>)}
    {path('M344.5 15V176',1.4,red,'none','5 5')}
    {label(98,24,'mV',gray)}
    {label(215,227,'Pressure in kPa',gray)}
    {label(144,65,'Fit set')}{label(310,22,'Check',red)}
  </>),
} satisfies Figures
