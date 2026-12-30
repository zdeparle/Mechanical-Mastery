import {drawing,arrow,circle,label,path,rect,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Power feed and district heat main",
    "An electrical feed limited to 240 kW serves 30 kW of auxiliaries and the heat pump. Heat from the pump and the non-electric backup enters a common main. The main loses 40 kW before reaching a 620 kW customer.",254,<>
    {label(74,26,'Site limit')}{label(74,51,'240 kW')}
    {arrow(21,82,147,82,ink,false,1.6)}
    {circle(73,82,3.5,ink)}
    {arrow(73,85,73,156,ink,false,1.6)}
    {label(73,184,'Auxiliary')}{label(73,207,'30 kW')}
    {rect(148,60,120,44,wash,ink,4)}{label(208,88,'Heat pump')}
    {rect(148,167,120,44,wash,ink,4)}{label(208,195,'Backup')}
    {path('M268 189H287V82',1.8,red)}
    {circle(287,82,3,red,red)}
    {arrow(268,82,400,82,red)}
    {label(352,26,'Customer')}{label(352,51,'620 kW')}
    {circle(350,82,3,red,red)}{arrow(350,85,350,153,red)}
    {label(350,182,'Line loss',red)}{label(350,207,'40 kW',red)}
  </>)
} satisfies PairDrawings
