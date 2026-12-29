import {drawing, ink, red, gray, motion, path, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("A centerline station in a contraction",
    "The contraction narrows to the right along +x. Its centerline passes from x = 0 to the marked station at x = 1 m. On that line the prescribed speed is u = 2 + 3x in SI units, with no transverse velocity.", 186, <>
    {path('M34 24H82C155 24 209 62 295 62H389 M34 144H82C155 144 209 106 295 106H389',2.2)}
    {axis(24,84,396,84)}
    {arrow(62,84,129,84,motion)}
    {label(95,67,'+x',motion)}
    {circle(82,84,3,ink,ink)}{circle(295,84,4,red,red)}
    {path('M82 90V152M295 90V152',1,gray,'none','5 4')}
    {label(82,173,'0')}{label(295,173,'x = 1 m',red)}
    {label(290,31,'u = 2 + 3x   SI')}{label(382,137,'NTS',gray)}
  </>),
} satisfies Figures
