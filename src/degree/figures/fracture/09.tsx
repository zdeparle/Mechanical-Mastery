import {drawing,arrow,coil,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("Spring pressure on a wearing pad",
    "A guided pad presses against a horizontally sliding surface. The spring supplies 300 N initially. As the pad loses thickness the spring unloads. The contact area is 100 mm². The wear depth is unknown.",257,<>
    {hatch(108,24,202,14)}
    <g transform="translate(209 38) rotate(90)">{coil(0,0,58,4,16)}</g>
    {rect(144,131,130,18)}
    {rect(144,149,130,35,paper)}
    {hatch(126,122,13,58)}{hatch(279,122,13,58)}
    {rect(26,184,368,26)}
    {arrow(145,230,282,230,motion)}{label(327,235,'5 km',motion)}
    {label(210,173,'100 mm²')}
    {path('M227 64H264',1,gray)}
    {label(278,69,'1000 N/mm',ink,'start')}
    {label(280,89,'force loss',gray,'start',14)}
    {arrow(209,96,209,130)}
    {label(185,95,'300 N',red,'end')}{label(185,114,'initial',red,'end',14)}
  </>),
  'problem-2':drawing("Uniform loss on two broad faces",
    "The original strip is 25 mm wide and 5 mm thick. A hatched band 0.50 mm thick on each broad face shows material lost. The tension acts perpendicular to this section.",200,<>
    {rect(41,64,300,60,wash)}
    {hatch(41,64,300,6,6)}{hatch(41,118,300,6,6)}
    {span(41,341,172,132,'25 mm')}
    {path('M348 64H371 M348 124H371 M365 64V124 M362 72L365 64L368 72 M362 116L365 124L368 116',1,gray)}
    <g transform="translate(387 94) rotate(-90)">{label(0,0,'5 mm')}</g>
    {path('M177 31H149L128 67 M177 31H70L21 49V140H50L66 121',1,inside)}
    {label(185,36,'0.50 mm per face',inside,'start')}
    {label(220,101,'Remaining section')}
  </>),
} satisfies Figures
