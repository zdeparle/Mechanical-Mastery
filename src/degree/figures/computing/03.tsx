import {drawing,label,path,circle,gray,red,inside,type Figures} from '../Ink'

function comparison(reading:string,x:number){
  return <>
    {label(210,25,'Inclusive limits (mm)')}
    {path('M53 85H293',3,inside)}
    {circle(53,85,4,inside,inside)}{circle(293,85,4,inside,inside)}
    {label(53,65,'11.980',inside)}{label(293,65,'12.020',inside)}
    {path('M53 93V181M293 93V181',1,gray,'none','5 5')}
    {path('M53 154H368',.9,gray)}
    {path('M'+(x-24)+' 146V162M'+(x+24)+' 146V162M'+(x-24)+' 154H'+(x+24),2.1,red)}
    {circle(x,154,4,red,red)}
    {label(72,139,'Gauge ±0.004 mm',red,'start')}
    {label(x,199,reading+' mm',red)}
  </>
}
export default {
  'example-1':drawing('The reading sits at the upper limit',
    'The permitted interval ends at 12.020 mm, indicated by a vertical guide. A second row on the same scale centers a gauge error bar of ±0.004 mm on the reading of 12.020 mm.',223,comparison('12.020',293)),
  'example-2':drawing('A second reading on the same gauge',
    'A closed interval runs from 11.980 to 12.020 mm. Beneath it, at the same scale, the gauge reports 12.024 mm with a hard error bound of 0.004 mm either way. Bars include their endpoints.',223,comparison('12.024',317))
} satisfies Figures
