import {drawing,label,path,circle,axis,arrow,ink,gray,wash,motion,type Figures} from '../Ink'

export default {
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
