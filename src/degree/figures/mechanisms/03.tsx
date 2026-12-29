import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("An offset guide with the crank level",
    "At one feasible pose, the 35 mm crank points right and its pin connects to a 50 mm rod. The slider travels 20 mm above the crank center. A dashed circle marks the crank pin path in isolation.", 244, <>
    {path('M206 132A84 84 0 1 0 38 132A84 84 0 1 0 206 132',1.25,gray,'none','6 4')}
    {path('M264 68H354M264 100H354',1.8)}
    {axis(20,84,394,84)}{axis(30,132,383,132)}
    {rect(291.9818,68,48,32,paper,ink,4)}
    {support(122,132)}
    {path('M122 132L206 132',17,ink)}{path('M122 132L206 132',14,paper)}
    {path('M206 132L315.9818 84',16,ink)}{path('M206 132L315.9818 84',13,wash)}
    {circle(122,132,5,paper,ink,1.9)}{circle(206,132,5,paper,red,1.9)}{circle(315.9818,84,5,paper,ink,1.9)}
    {span(122,206,193,161,'35 mm')}
    {path('M350 84H397M350 132H397M392 84V132',1,gray)}
    {path('M392 84l-3 9h6ZM392 132l-3 -9h6Z',1,gray,gray)}
    {label(381,122,'+20 mm',ink,'end',15)}
    {path('M258 113L237 42H190',1,gray)}
    {label(214,32,'50 mm')}
    {label(112,116,'O')}
  </>),
  'example-2': drawing("Force on a leftward slider",
    "With the 30 mm crank upright at 90°, a 150 mm rod connects the upper pin to a slider on the horizontal crank centerline. The slider moves left. The applied force of 400 N acts to the right.", 191, <>
    {support(90,145)}
    {path('M253 128H394M253 162H394',1.7)}
    {axis(73,145,407,145)}
    {rect(279.106,128,48,34,paper,ink,5)}
    {path('M90 145L90 101.5',17,ink)}{path('M90 145L90 101.5',14,paper)}
    {path('M90 101.5L303.1056 145',15,ink)}{path('M90 101.5L303.1056 145',12,wash)}
    {circle(90,145,5,paper,ink,1.9)}{circle(90,101.5,5,paper,red,1.9)}{circle(303.1056,145,5,paper,ink,1.9)}
    {arrow(327,145,396,145,red)}{label(362,118,'400 N',red)}
    {arrow(315,73,237,73,motion)}{label(278,55,'Travel',motion)}
    {path('M101 135H111V145 M194 122L176 63H129',1,gray)}
    {label(160,53,'150 mm')}{label(137,170,'90°')}
    {path('M84 101.5H67M84 145H67M72 101.5V145',1,gray)}
    {path('M72 101.5l-3 9h6ZM72 145l-3 -9h6Z',1,gray,gray)}
    {label(63,128.25,'30 mm',ink,'end',15)}
  </>),
  'example-3': drawing("A right-hand branch at a reference pose",
    "The 50 mm crank is drawn along +x at an illustrative instant. A 200 mm rod connects the crank pin to an 8 kg slider. Its horizontal guide sits 30 mm above the crank center. The 80 N force points right and the crank turns counterclockwise at 20 rad/s.", 205, <>
    {path('M268 76H400M268 108.2H400',1.7)}
    {axis(32,123,369,123)}{axis(36,92.1,380,92.1)}
    {rect(292.17,76,56,32.2,paper,ink,4)}
    {support(65,123)}
    {path('M65 123L116.5 123',14,ink)}{path('M65 123L116.5 123',11,paper)}
    {path('M116.5 123L320.1693 92.1',14,ink)}{path('M116.5 123L320.1693 92.1',11,wash)}
    {circle(65,123,5,paper,ink,1.9)}{circle(116.5,123,5,paper,red,1.9)}{circle(320.1693,92.1,5,paper,ink,1.9)}
    {arrow(348,92.1,404,92.1,red)}{label(380,62,'80 N',red)}
    {label(316,154,'8 kg')}
    {path('M101 111A38 38 0 0 0 32 104',1.7,motion,'none','6 4')}{arrow(32,104,28,116,motion)}
    {label(74,60,'20 rad/s',motion)}
    {span(65,116.5,183,152,'50 mm')}
    {path('M207 110L184 43H232 M238 92.1V123M233 92.1H243 M233 123H243',1,gray)}
    {label(208,32,'200 mm')}{label(236,155,'30 mm')}
  </>),
} satisfies Figures
