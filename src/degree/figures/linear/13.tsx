import {drawing,label,path,circle,axis,gray,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Exact commands on a line',
    'All commands obeying x₁ + 2x₂ = 10 lie on a straight line through (0, 5) and (10, 0). Both axes have the same scale. The line extends past both intercepts. No shortest vector is drawn.',263,<>
    {axis(28,171,386,171)}{axis(95,14,95,234)}
    {path('M42 34.5L367 197',2.2,inside)}
    {circle(95,61,3.5,inside,inside)}{circle(315,171,3.5,inside,inside)}
    {label(77,74,'5')}{label(315,205,'10')}{label(78,194,'O')}
    {label(381,151,'x₁',gray)}{label(116,26,'x₂',gray)}
    {label(272,76,'x₁ + 2x₂ = 10',inside)}
    {label(214,250,'Equal scales',gray)}
  </>),
  'example-3':drawing('Four centered measurements',
    'At equal scales on the two coordinates, the four observations are (2, 0), (−2, 0), (0, 1) and (0, −1). All points have the same marker. No principal direction or variance is shown.',242,<>
    {axis(25,115,395,115)}{axis(210,18,210,218)}
    {[[74,115],[346,115],[210,47],[210,183]].map(([x,y])=><g key={x+','+y}>{circle(x,y,5,inside,inside)}</g>)}
    {label(74,143,'−2')}{label(346,143,'2')}{label(190,52,'1')}{label(185,189,'−1')}
    {label(226,22,'y',gray)}{label(394,99,'x',gray)}
  </>)
} satisfies Figures
