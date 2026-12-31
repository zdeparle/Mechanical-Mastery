import {drawing,ink,gray,inside,path,circle,label,arrow,span,support} from '../../Ink'

export default drawing('Possible brace anchors',
  'Two dashed lines mark alternative braces. Each goes from the upper right joint to a fixed anchor 4 m lower and 3 m to one side. The left candidate ends at the left base pin. Only one brace is installed.',267,<>
    {path('M113 195 V43 H227 V195',3)}
    {path('M113 195 L227 43 L341 195',2,inside,'none','7 5')}
    {support(113,195)}{support(227,195)}{support(341,195)}
    {circle(113,43,5)}{circle(227,43,5)}
    {span(113,227,31,37,'3 m')}
    {span(227,341,31,37,'3 m')}
    <g transform="translate(227 0) rotate(90)">
      {path('M43 120 V168 M195 120 V168 M43 161 H195',1,gray)}
      {path('M51 158L43 161L51 164Z M187 158L195 161L187 164Z',1,gray,gray)}
    </g>
    {label(40,125,'4 m',ink,'middle',17)}
    {label(112,247,'left',inside,'middle',17)}
    {label(342,247,'right',inside,'middle',17)}
    {label(331,75,'either',inside,'middle',17)}
    {label(331,100,'brace',inside,'middle',17)}
    {arrow(14,78,39,78,ink,true,1.4)}
    {arrow(14,78,14,28,ink,true,1.4)}
    {label(49,84,'x',ink,'middle',17)}
    {label(32,33,'y',ink,'middle',17)}
  </>)
