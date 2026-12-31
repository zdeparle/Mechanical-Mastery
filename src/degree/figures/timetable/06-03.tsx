import {drawing,ink,paper,wash,inside,rect,circle,label,hatch,coil} from '../Ink'

export default drawing('Probe attached to the moving stage',
  'The 2 kg stage slides on a common axis. Two springs connect it to the same base in parallel, the stage spring at 2000 N/m and the probe spring at 500 N/m.',212,<>
    {hatch(30,20,15,167,6)}
    {rect(285,38,97,121,wash,ink,4)}
    {circle(308,167,8,paper)}
    {circle(359,167,8,paper)}
    {hatch(272,175,123,14,6)}
    {coil(45,72,285,9,12)}
    {coil(45,137,285,9,12,inside)}
    {label(164,44,'2000 N/m')}
    {label(164,112,'Probe',inside)}
    {label(164,174,'500 N/m',inside)}
    {label(334,90,'Stage')}
    {label(334,116,'2 kg')}
  </>)
