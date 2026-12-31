import {drawing,label,path,circle,axis,gray,ink,wash,paper} from '../Ink'

// Both dimensions are radial, measured from the common center.
export default drawing(
  'Flywheel seen end-on',
  'The center of the hole coincides with the disk center. The shorter radius reaches the bore. The longer one reaches the rim.',
  225,<>
    {circle(128,112,97,wash)}
    {circle(128,112,48.5,paper)}
    {axis(17,112,237,112)}
    {axis(128,5,128,119)}
    {axis(128,151,128,219)}
    {path('M128 112L166.8 82.9 M128 112L217.53846 149.30769',1.5)}
    {path('M156 87L166.8 82.9L160 92Z M206 148L217.53846 149.30769L208 142Z',1,ink,ink)}
    {path('M166.8 82.9L228 37H244 M217.53846 149.30769L236 157H244',1.2,gray)}
    {label(251,44,'half the',ink,'start',22)}
    {label(251,78,'outer radius',ink,'start',22)}
    {label(250,164,'outer radius',ink,'start',22)}
    {label(122,141,'hole',ink,'middle',22)}
  </>
)
