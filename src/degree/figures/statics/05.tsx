import {drawing,label,path,circle,span,axis,arrow,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-2':drawing('The hatch and its support line',
    'An isometric view of the 1.20 m by 0.80 m horizontal platform. The locator at A and floating support at B define the x hinge. A cable runs from the outer corner at B back to a point 0.60 m above B. A 600 N load acts down through the center.',308,<>
    {path('M252 54L81.56 152.4V158.4L195.18 224L365.62 125.6V119.6L252 54Z',1.6,ink,wash)}
    {path('M81.56 152.4L195.18 218L365.62 119.6M195.18 218V224',1.5)}
    {path('M62 37H100M67 37l-6 -7M76 37l-6 -7M85 37l-6 -7M94 37l-6 -7M81.56 37V54',1,gray)}
    {path('M166.78 103.2L280.4 168.8M308.81 86.8L138.37 185.2',1,gray,'none','5 4')}
    {path('M68 160L271 43',3)}
    {circle(81.56,152.4,9)}{circle(252,54,9)}{circle(252,54,4,wash)}
    {path('M71 153L81 159L93 152M242 54L252 60L262 54',1,gray)}
    {label(46,172,'B')}{label(273,34,'A')}
    {axis(81.56,54,81.56,141)}
    {path('M81.56 54L195.18 218',2.5)}
    {circle(81.56,54,6)}{circle(195.18,218,5)}
    {path('M21 54H70M21 152.4H57M31 54V152.4M26 61L31 54L36 61M26 145.4L31 152.4L36 145.4',1,gray)}
    {label(44,109,'0.60 m',ink,'middle',15)}
    {circle(223.59,136,3,red,red)}{arrow(223.59,63,223.59,132)}
    {label(189,37,'600 N',red)}
    <g transform="translate(81.56 152.4) rotate(30)">{span(0,131.2,51,13,'0.80 m')}</g>
    <g transform="translate(195.18 218) rotate(-30)">{span(0,196.8,56,14,'1.20 m')}</g>
    {arrow(350,268,319,286,gray,true,1.15)}{arrow(350,268,381,286,gray,true,1.15)}{arrow(350,268,350,233,gray,true,1.15)}
    {label(307,296,'x',gray)}{label(393,296,'y',gray)}{label(350,222,'z',gray)}
  </>)
} satisfies Figures
