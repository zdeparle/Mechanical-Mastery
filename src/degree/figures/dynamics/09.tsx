import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, type Figures} from '../Ink'

export default {
  'example-3': drawing("Two independently driven lift shoes",
    "A 12 kg rigid tray starts level at rest. Both contact points lie at the height of its mass center G, 0.30 m to either side. The left shoe starts downward at 20 m/s² and the right upward at 4 m/s². Both can only push.", 245, <>
    {span(98,210,39,93,'0.30 m')}{span(210,322,39,93,'0.30 m')}
    {path('M58 64H72V95H348V64H362V108H294V121H126V108H58Z',1.6,ink,wash)}
    {path('M87 123V119A11 11 0 0 1 109 119V204H87Z M311 123V119A11 11 0 0 1 333 119V204H311Z',1.6,ink,paper)}
    {path('M81 146V210H115V146M305 146V210H339V146',1.7)}
    {axis(48,108,375,108)}{circle(210,108,5,paper,red,2)}{label(210,87,'G')}
    {circle(98,108,3.1,red,red)}{circle(322,108,3.1,red,red)}
    {arrow(142,135,142,201,motion)}{arrow(278,201,278,135,motion)}
    {label(142,230,'−20 m/s²',motion)}{label(278,230,'+4 m/s²',motion)}{label(210,160,'12 kg')}
  </>),
  'problem-4': drawing("Motion of a point below the center",
    "In a plan view of the plate, G lies 0.25 m directly above the material point A. Point A accelerates right at 3 m/s². Angular acceleration is 7 rad/s² counterclockwise. The outline is schematic.", 230, <>
    {rect(114,14,140,188,wash,ink,18)}{axis(184,9,184,213)}
    {circle(184,108,5,paper,ink,2)}{circle(184,170,5,paper,red,2)}
    {label(200,113,'G')}{label(163,175,'A',red)}
    {arrow(193,170,354,170,motion)}{label(326,153,'3 m/s²',motion)}
    {path('M285 111A66 66 0 0 0 270 38',2,motion,'none','6 4')}
    {path('M280 43L270 38L274 50Z',1,motion,motion)}{label(351,87,'7 rad/s²',motion)}
    {path('M174 108H48V170H147 M45 117L48 108L51 117 M45 161L48 170L51 161',1,gray)}
    {label(48,146,'0.25 m',gray,'middle',15)}{label(375,210,'NTS',gray)}
  </>),
} satisfies Figures
