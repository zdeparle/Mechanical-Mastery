import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,type Figures} from '../Ink'

export default {
  'example-3':drawing("Two different inputs to cart and observer",
    "The 7 N requested command branches before the actuator. The observer receives this request. The actuator delivers only 3 N to the 2 kg cart. The sensor feeds the cart output to the observer.",207,<>
    {label(47,33,'Request',gray)}
    {label(47,55,'7 N',red)}
    {arrow(12,71,122,71,ink,true,1.5)}
    {circle(76,71,3,ink,ink)}
    {rect(122,48,94,46)}{label(169,76,'Actuator')}
    {arrow(216,71,278,71,ink,true,1.5)}{label(248,58,'3 N',red)}
    {rect(278,48,99,46)}{label(327,76,'2 kg cart')}
    {path('M76 71V152H117 M327 94V152H292')}
    {arrow(115,152,148,152,ink,true,1.5)}{label(111,139,'7 N',red)}
    {arrow(294,152,257,152,ink,true,1.5)}
    {rect(148,129,109,46)}{label(202,157,'Observer')}
    {label(364,134,'Sensor',inside)}
    {label(211,198,'States agree initially',gray,'middle',14)}
  </>),
  'problem-2':drawing("Noise in the innovation signal",
    "Noise adds to the true sensor output before subtracting the position or output predicted by the observer. H multiplies the innovation. The diagram stops before forming the state-error rate.",208,<>
    {label(22,79,'y',inside)}
    {arrow(12,92,84,92,ink,true,1.5)}
    {circle(97,92,13)}{label(97,97,'+')}
    {arrow(97,37,97,78)}{label(97,25,'n',red)}
    {arrow(110,92,194,92,ink,true,1.5)}{label(154,79,'yₘ',inside)}
    {circle(207,92,13)}{label(185,80,'+')}{label(225,121,'−')}
    {arrow(207,164,207,106,ink,true,1.5)}
    {label(207,186,'Prediction Cx̂',inside)}
    {arrow(220,92,289,92,ink,true,1.5)}
    {rect(289,71,43,42)}{label(310,97,'H')}
    {arrow(332,92,405,92,ink,true,1.5)}
    {label(338,139,'To estimate',gray)}
    {label(338,160,'rate',gray)}
  </>),
} satisfies Figures
