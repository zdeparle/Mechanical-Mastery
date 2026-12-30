import {drawing,label,path,span,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Boundary readings on an interval",
    "The left condition sets the derivative to zero. The right sets the value to zero. No trial mode or endpoint slope is drawn.",162,<>
    {path('M76 87H344 M76 73V101 M344 73V101',2)}
    {label(76,51,'X′(0) = 0')}{label(344,51,'X(L) = 0')}
    {label(76,129,'0')}{label(344,129,'L')}{label(210,111,'x')}
  </>),
  b:drawing("Endpoint data on a finite span",
    "The mode value vanishes at the left end and its derivative vanishes at the right end of a 3 m span. The line marks positions only.",166,<>
    {path('M72 80H348 M72 67V93 M348 67V93',2)}
    {label(72,46,'X(0) = 0')}{label(348,46,'X′(3) = 0')}
    {span(72,348,139,102,'3 m')}
  </>)
} satisfies PairDrawings
