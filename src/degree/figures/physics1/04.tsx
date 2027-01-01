import {guide,tx,ty,axes} from '../Plane'
import {paper,red,green,rect,hub,drawing,label,path,circle,axis,arrow,ink,gray,wash,motion,type Figures} from '../Ink'

export const model={edition:'5f8a320bab1b', ...drawing('The marker on the inner wall',
  'Plan and side views show a marker on the inner wall of a drum. In plan its path radius is R and v points along the tangent. In elevation the wall is vertical and gravity points downward. The sign of tangential acceleration is unspecified.',218,<>
  {circle(112,97,84,wash,ink)}{circle(112,97,76,paper,ink)}
  {axis(112,6,112,183)}{axis(19,97,205,97)}
  {arrow(112,97,187,97,ink,false,1.4)}{label(150,84,'R')}
  {circle(188,97,5,red)}{arrow(188,89,188,23,motion)}{label(205,28,'v',motion)}
  {rect(242,35,9,124,wash,ink)}{rect(348,35,9,124,wash,ink)}
  {guide('M251 35H348M251 159H348')}{axis(300,20,300,177)}
  {circle(348,97,5,red)}{arrow(380,63,380,132,ink)}{label(397,101,'g')}
  {label(112,205,'plan')}{label(300,205,'elevation')}
</>)}

export default {
  assignment:drawing('Turntable radius and proposed speed ramp',
    'In plan the puck lies 0.400 m from the rotation axis. A separate angular-speed graph rises linearly from rest to 3.00 rad/s in 1.00 s, then stays horizontal. It describes the table command.',224,<>
    {circle(103,105,83,wash,ink)}{hub(103,105,11)}
    {arrow(103,105,157,105,ink,false,1.4)}{circle(157,105,6,red)}
    {label(133,92,'0.400 m')}
    {path('M56 95A48 48 0 0 1 116 59',1.7,motion)}
    {path('M106 52L116 59L104 63',1.6,motion)}
    {axes(243,166,32,404,243,166)}
    {path('M243 166L331 66H395',2.5,green)}
    {guide('M243 66H331V166')}{ty(243,66,'3.00')}{tx(331,166,'1.00')}
    {label(244,21,'rad/s')}{label(396,187,'s')}{label(103,211,'puck position')}{label(300,211,'table speed')}
  </>),
  'example-2':drawing('Inside the track at the top',
    'A 1.20 kg bead touches the underside of a circular track at its highest point. The track can push only toward the center, two meters below the bead. The proposed speeds are 5.0 and 4.0 m/s.',261,<>
    {path('M38 214A172 172 0 0 1 382 214H394A184 184 0 0 0 26 214Z',2,ink,wash)}
    {axis(210,22,210,236)}
    {circle(210,51,9,wash)}
    {arrow(223,51,246,51,motion)}
    {label(281,111,'5 or 4 m/s',motion)}
    {label(122,112,'1.20 kg')}
    {path('M119 97L199 56',1,gray)}
    {circle(210,214,3,ink)}
    {label(220,149,'2.0 m',ink,'start')}
    {label(210,242,'Center',gray)}
  </>),
  'problem-3':drawing('Over the crest without a harness',
    'At the highest point of the hill the 50 kg rider moves horizontally at 12 m/s. The center of the circular hill is 20 m below the crest. The seat lies under the rider. The rider and seat are enlarged.',248,<>
    {path('M53 190A199 199 0 0 1 367 190L358 197A188 188 0 0 0 62 197Z',1.8,ink,wash)}
    {path('M155 74H261V86L239 113H182L155 92Z',1.8,ink,wash)}
    {circle(210,57,15)}
    {label(125,55,'50 kg')}
    {arrow(233,57,333,57,motion)}{label(285,38,'12 m/s',motion)}
    {axis(210,121,210,235)}
    {label(221,192,'20 m radius',gray,'start')}
    {label(108,226,'Detail NTS',gray)}
  </>)
} satisfies Figures
