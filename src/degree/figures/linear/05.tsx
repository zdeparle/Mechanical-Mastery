import {drawing,label,circle,arrow,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-3':drawing('Three signed temperature differences',
    'The three temperature stations are x, y and z. Arrows point from the quantity subtracted to the first term of each reading. The channels report x − y, y − z and z − x. No absolute reference is drawn.',275,<>
    {circle(210,45,21,wash)}{circle(79,192,21,wash)}{circle(341,192,21,wash)}
    {label(210,51,'x')}{label(79,198,'y')}{label(341,198,'z')}
    {arrow(95,174,194,63,inside,true)}
    {arrow(318,192,102,192,inside,true)}
    {arrow(226,63,325,174,inside,true)}
    {label(97,96,'x − y',inside)}{label(324,96,'z − x',inside)}
    {label(210,176,'y − z',inside)}
    {label(210,251,'Reading = head − tail',gray)}
  </>)
} satisfies Figures
