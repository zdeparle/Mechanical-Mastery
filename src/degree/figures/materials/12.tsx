import {drawing,label,path,rect,span,arrow,hatch,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('A spacer held between platens',
    'Two platens hold a polymer spacer shorter by 0.015 mm than its original 3 mm thickness. The upper dashed reference marks the original upper face. The side faces are free. Movement is exaggerated.',259,<>
    {rect(73,98,218,89,wash)}
    {hatch(46,187,272,16,9)}
    {hatch(46,82,272,16,9)}
    {path('M46 52H319',1.5,gray,'none','6 4')}
    {path('M334 52H378M334 187H378M368 52V187M365 62L368 52L371 62M365 177L368 187L371 177',1,gray)}
    {label(368,124,'3 mm')}
    {label(182,29,'0.015 mm shortening',motion)}
    {arrow(33,52,33,98,motion)}{path('M22 52H45M22 98H45',1,gray)}
    {label(182,149,'Area 120 mm²')}
    {label(182,235,'Movement enlarged',gray)}
  </>),
  'example-3':drawing('Cooling between rigid supports',
    'A ceramic strip extends between two fixed end planes. Its length is constrained, with free sides. Temperature drops 40 K uniformly from the stress-free state. No support force is drawn.',194,<>
    {hatch(36,40,17,104)}
    {hatch(367,40,17,104)}
    {rect(53,71,314,42,wash)}
    {label(210,98,'Ceramic')}
    {span(53,367,168,145,'Length held fixed')}
    {label(210,35,'Uniform drop 40 K',inside)}
  </>)
} satisfies Figures
