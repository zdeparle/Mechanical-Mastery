import {drawing,circle,label,path,span,gray,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Two measurements of a brace",
    "At left the printed front projection is 18 mm. The independent depth views at right show the actual 15 mm offset, with no common scale.",202,<>
    {label(99,30,'front on paper')}{label(309,30,'depth on part')}
    {path('M210 16V181',1,gray,'none','5 6')}
    {path('M39 102H166',10)}{circle(39,102,5)}{circle(166,102,5)}
    {span(39,166,151,112,'18 mm')}
    {path('M252 60V162 M372 60V162',1,gray,'none','6 4')}
    {circle(252,112,5,wash)}{circle(372,112,5,wash)}{span(252,372,151,122,'15 mm')}
  </>)
} satisfies PairDrawings
