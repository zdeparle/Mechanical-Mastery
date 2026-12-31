import {drawing,label,path,span,gray,inside,wash,type Drawing} from '../../Ink'

// Clip one family of parallel section lines to all three webs and both lips.
let cut=''
for(let s=102;s<598;s+=7){
  for(const [x,y,right,bottom] of [[22,76,99,119],[321,76,398,119],[22,119,62,178],[358,119,398,178],[22,178,398,200]]){
    const lo=Math.max(x,s-bottom),hi=Math.min(right,s-y)
    if(hi>lo)cut+='M'+lo+' '+(s-lo)+'L'+hi+' '+(s-hi)
  }
}

export default {
  main:drawing("End section of the slide",
    "Look along the rail. The stem N is centered on the foot W. The rail lips form the throat A above the wider pocket B. The end view shows the centered position with enlarged gaps.",266,<>
    {path(cut,.8,gray)}
    {path('M22 76 H99 V119 H62 V178 H358 V119 H321 V76 H398 V200 H22 Z',1.8)}
    {path('M76 131 H128 V56 H292 V131 H344 V169 H76 Z',2,inside,wash)}
    {span(99,321,33,71,'A = 22.20 ± 0.04')}
    {span(128,292,101,110,'N = 20.60 ± 0.06')}
    {span(76,344,161,154,'W = 24.00 ± 0.05')}
    {span(62,358,228,204,'B = 24.60 ± 0.08')}
    {label(210,255,'Gaps enlarged · widths in mm',gray)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
