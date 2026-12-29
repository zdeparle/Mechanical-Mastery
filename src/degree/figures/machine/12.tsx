import {drawing,hatch,label,path,rect,span,gray,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Two spacers in a common pocket",
    "A section through an axial pocket shows spacers A and B in series and the clearance left before the closing plane. Depth standard deviation is 0.015 mm. The independent spacer thicknesses have standard deviations 0.012 and 0.016 mm.",260,<>
    {hatch(41,58,338,17)}{hatch(41,145,338,17)}{hatch(41,75,22,70)}
    {rect(63,76,103,68,wash)}{rect(166,76,148,68,paper)}
    {path('M379 39V180',1.3,gray,'none','11 4 2 4')}
    {label(114,117,'A')}{label(240,117,'B')}
    {span(63,379,37,61,'Pocket depth')}
    {path('M314 77V143 M315 113H378 M324 110L315 113L324 116 M369 110L378 113L369 116',1.25,inside)}
    {label(346,100,'Gap',inside)}
    {label(209,192,'σ depth = 0.015 mm')}
    {label(209,217,'σA = 0.012 mm   σB = 0.016 mm')}
    {label(209,244,'Axial section · gap enlarged',gray,'middle',14)}
  </>),
  'example-3':drawing("A spacer selected at assembly",
    "The axial view shows one spacer seated against the pocket bottom. The clearance shown enlarged is measured from its far face to the end plane. Three candidate spacer thicknesses are 8.000, 8.050 and 8.100 mm.",247,<>
    {hatch(36,66,347,16)}{hatch(36,142,347,16)}{hatch(36,82,26,60)}
    {rect(62,83,248,58,wash)}
    {path('M382 38V183',1,gray,'none','9 4 2 4')}
    {path('M310 112H381 M318 109L310 112L318 115 M373 109L381 112L373 115',1.25,inside)}
    {label(346,102,'g',inside)}
    {label(186,118,'Selected spacer')}
    {span(62,382,40,63,'Reading 8.200–8.300 mm')}
    {span(62,310,193,159,'8.000, 8.050 or 8.100 mm')}
    {label(209,228,'Gap enlarged · spacer sizes nominal',gray,'middle',14)}
  </>),
} satisfies Figures
