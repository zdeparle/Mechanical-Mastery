import {drawing,rect,path,arrow,support,label,ink,red,gray} from '../Ink'

export default drawing(
  'Fixture at the stated spacing',
  'In this side view the 100 N load acts downward between the supports, 0.30 m to the right of the left one. The illustrated spacing is 0.60 m.',
  213,<>
    {rect(40,100,340,14)}
    {support(58,114,true)}
    {support(362,114,true)}
    {arrow(210,19,210,98,red,false,2.5)}
    {label(226,47,'100 N',red,'start',22)}
    {path('M58 94V48 M58 55H210 M58 157V202 M362 157V202 M58 195H362',1,gray)}
    {path('M67 52l-9 3 9 3Z M201 52l9 3 -9 3Z M67 192l-9 3 9 3Z M353 192l9 3 -9 3Z',1,gray,gray)}
    {label(134,46,'0.30 m',ink,'middle',22)}
    {label(210,186,'L = 0.60 m',ink,'middle',22)}
  </>
)
