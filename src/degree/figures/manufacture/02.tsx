import {drawing, ink, wash, red, gray, path, rect, label, axis, span, hatch, type Figures} from '../Ink'

export default {
  'example-3': drawing("Cooled faces of a feeder",
    "Axial section of a cylinder with radius r, height h and volume 64π cm³. The top and curved wall are in contact with the mold. The entire base joins the casting. The aspect ratio shown is arbitrary.", 225, <>
    {rect(44,157,332,50,wash,wash)}
    {rect(112,51,176,106,wash,wash)}
    {axis(200,33,200,184)}
    {path('M44 157H112M288 157H376M44 157V207H376V157',1.7)}
    {path('M112 157V51H288V157',2.8,red)}
    {path('M112 157H288',1,gray,'none','5 4')}
    {span(200,288,33,47,'r')}
    {path('M106 51H78M106 157H78M83 51V157',1,gray)}
    {path('M83 51l-3 9h6ZM83 157l-3 -9h6Z',1,gray,gray)}
    {label(74,109,'h',ink,'end',15)}
    {label(200,105,'64π cm³')}{label(200,189,'Casting')}
    {label(75,25,'Mold',red)}
    {path('M95 29L112 51',1,gray)}
    {label(349,103,'Cooled',red)}{path('M288 115H352',1,gray)}
    {label(357,141,'NTS',gray)}
  </>),
  'problem-4': drawing("Stock after contraction",
    "A cold casting includes the 121 mm span and 1 mm of end stock on each side. Dashed marks indicate the faces after finishing. Contraction is relative to the hot span. End stock is enlarged.", 169, <>
    {rect(49,58,322,76,wash,ink)}
    {hatch(49,58,20,76)}{hatch(351,58,20,76)}
    {path('M69 50V139M351 50V139',1.6,red,'none','5 4')}
    {span(69,351,38,49,'121 mm')}
    {path('M59 52V25H40 M361 52V25H380',1,gray)}
    {label(28,47,'1 mm')}{label(391,47,'1 mm')}
    {label(210,103,'Cold casting')}
    {label(210,158,'Stock enlarged',gray)}
  </>),
} satisfies Figures
