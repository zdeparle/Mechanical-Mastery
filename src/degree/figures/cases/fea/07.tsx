import {arrow,circle,drawing,gray,hatch,ink,label,paper,path,rect,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Two members meet at one pin',
    'Undeformed geometry only. The tie runs horizontally from the left anchor to the free pin. The diagonal rises to that pin from the lower anchor with direction (0.6, 0.8). The tie has stiffness 900 N/mm and the heated diagonal has stiffness 500 N/mm. Member lengths are schematic.',265,<>
    {hatch(14,32,10,75)}
    {hatch(91,242,74,10)}
    {path('M24 49L56 64V76L24 91Z M105 242L121 218H135L151 242Z',1.6,ink,wash)}
    {rect(51,63,191,14,paper)}
    <g transform="translate(128 222) rotate(-53.13010235415598)">
      {rect(0,-8,190,16,wash)}
      {path('M21 0H169',1,red,'none','6 4')}
    </g>
    {[[52,70],[128,222],[242,70]].map(([x,y])=><g key={x}>
      {circle(x,y,12)}{circle(x,y,4,wash)}
    </g>)}
    {label(145,44,'Tie  900 N/mm')}
    {path('M254 70H290',1.1,gray)}{label(301,76,'Free pin',ink,'start')}
    {path('M151 177L113 143H40',1,gray)}
    {label(44,112,'Heated bar',red,'start')}{label(44,135,'500 N/mm',ink,'start')}
    {path('M206 133H248',1,gray)}
    {label(255,139,'(0.6, 0.8)',ink,'start')}
    {arrow(304,224,377,224,gray,true,1.5)}
    {arrow(304,224,304,168,gray,true,1.5)}
    {label(393,230,'+x',gray)}{label(280,178,'+y',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
