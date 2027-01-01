import {guide,axes,rise} from '../Plane'
import {green,drawing,label,path,rect,circle,span,axis,arrow,hatch,hub,paper,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'f2453f2e56c0', ...drawing('Gate position at release',
  'A bead launches from O with horizontal speed u and an unspecified upward component. At release the opening is d to the right and h above O. The gate moves right at v while gravity points down.',227,<>
  {axes(55,161,17,371,30,164)}
  {label(35,24,'y')}{label(377,182,'x')}
  {rect(272,13,17,39,wash,ink)}{rect(272,96,17,65,wash,ink)}
  {axis(232,74,323,74)}
  {circle(55,161,6,paper,ink,2)}
  {arrow(62,161,151,161,red)}{label(143,149,'u',red)}
  {arrow(55,154,55,84,red)}{label(77,95,'?',red)}
  {arrow(290,29,377,29,motion)}{label(342,20,'v',motion)}
  {arrow(177,43,177,100,ink)}{label(194,76,'g')}
  {rise(348,74,161,293,'h')}{span(55,280.5,209,169,'d')}
  {label(36,181,'O')}
</>)}

export default {
  assignment:drawing('Cart and receiver at release',
    'At release a point package moves upward at 4.90 m/s and rightward at 3.00 m/s relative to the cart. The cart moves right at 0.80 to 1.20 m/s. A receiver moving right at 1.50 m/s has half-width b and center lead d. A dashed second position is 0.50 m lower.',245,<>
    {axis(19,113,381,113)}
    {circle(70,113,6,ink)}{arrow(77,113,173,113,red)}{arrow(70,105,70,22,red)}
    {label(81,31,'4.90 m/s',red,'start')}{label(157,81,'3.00 m/s',red)}{label(157,101,'in cart',red)}
    {rect(22,122,100,25,wash,ink,3)}{hub(41,156,9)}{hub(104,156,9)}
    {arrow(126,135,194,135,motion)}{label(180,169,'0.80–1.20 m/s',motion)}
    {path('M238 113V126H334V113',2,ink)}
    {path('M238 178V191H334V178',1.8,green,'none','6 4')}
    {axis(286,70,286,210)}
    {arrow(252,42,358,42,motion)}{label(304,28,'1.50 m/s',motion)}
    {span(286,334,81,109,'b')}
    {rise(351,113,178,334,'0.50 m',6)}
    {span(70,286,226,198,'d')}{guide('M70 167V198')}
  </>),
  'example-1':drawing('The instant the part leaves the belt',
    'At release the small part travels right at 1.80 m/s. The tray travels right at 0.60 m/s, with its receiving surface 1.25 m lower. Its unknown center offset is shown in a trial position relative to the vertical through release.',302,<>
    {rect(23,48,135,40,wash,ink,20)}
    {hub(43,68,17)}{hub(138,68,17)}
    {axis(158,30,158,265)}
    {circle(158,42,5,red,red)}
    {arrow(168,42,303,42,motion)}
    {label(237,26,'1.80 m/s',motion)}
    {label(43,124,'Belt',ink,'start')}
    {path('M202 177V214H318V177H311V207H209V177Z',1.8,ink,wash)}
    {axis(260,158,260,265)}
    {label(260,146,'Tray center',gray)}
    {arrow(327,207,372,207,motion)}
    {label(352,242,'0.60 m/s',motion)}
    {path('M315 42H391M376 207H391M388 42V207M383 52L388 42L393 52M383 197L388 207L393 197',1,gray)}
    <g transform="translate(388 124) rotate(-90)">{label(0,5,'1.25 m')}</g>
    {span(158,260,282,247,'Offset')}
    {label(83,220,'Trial',gray)}
    {label(83,244,'position',gray)}
  </>),
  'example-2':drawing('Nozzle and receiver level',
    'At the nozzle the upward velocity is 9.8 m/s and the horizontal velocity is 6.0 m/s to the right. The collector must sit at a level 3.675 m above the nozzle with its mouth open upward. Its horizontal placement is unknown.',277,<>
    {axis(34,77,397,77)}
    {path('M48 247L108 209L100 197L40 235Z',1.6,ink,wash)}
    {path('M96 201L104 214M85 207L93 220',1.5)}
    {circle(114,195,5,red,red)}
    {arrow(114,188,114,90,motion)}
    {arrow(121,195,181,195,motion)}
    {label(132,145,'9.8 m/s',motion,'start')}{label(189,190,'6.0 m/s',motion,'start')}
    {path('M254 77L265 106H310L321 77',2)}
    {label(277,31,'Open above')}
    {label(277,53,'Trial x',gray)}
    {path('M373 77V195H276M368 87L373 77L378 87M368 185L373 195L378 185',1,gray)}
    <g transform="translate(373 136) rotate(-90)">{label(0,5,'3.675 m')}</g>
    {label(126,249,'Nozzle',ink,'start')}
  </>),
  'example-3':drawing('Crossing in a uniform current',
    'Plan view of parallel banks 160 m apart. The destination is directly across from the departure marker. Water moves right at 3.0 m/s. The boat speed through the water is 5.0 m/s, with its heading to be chosen.',274,<>
    {hatch(27,26,367,12,10)}{hatch(27,225,367,12,10)}
    {axis(174,29,174,236)}
    {circle(174,38,5,red,red)}{circle(174,225,5,ink)}
    {label(191,64,'Opposite bank',ink,'start')}
    {arrow(65,85,143,85,motion)}{arrow(65,132,143,132,motion)}{arrow(65,179,143,179,motion)}
    {label(217,114,'Current',motion,'start')}{label(217,137,'3.0 m/s',motion,'start')}
    {label(174,259,'Start')}
    {path('M360 47V216M355 55L360 39L365 55M355 208L360 224L365 208',1,gray)}
    <g transform="translate(360 132) rotate(-90)">{label(0,5,'160 m')}</g>
  </>),
  'problem-3':drawing('Horizontal release from a vehicle',
    'At release the vehicle moves east at 5 m/s relative to the floor. The pod moves toward the rear at 2 m/s relative to the vehicle. It leaves 0.80 m above the floor. East points right.',245,<>
    {path('M163 164V69H302L326 94H355Q374 94 374 111V164Z',1.75,ink,wash)}
    {path('M298 78H274V111H330L319 99Z M172 77H261V112H172Z',1.25,ink,paper)}
    {path('M271 72V154M350 127H374M173 122H199',1,gray)}
    {hub(204,183,22)}{hub(330,183,22)}
    {hatch(27,205,366,12,12)}
    {circle(139,83,9)}{axis(139,97,139,205)}
    {arrow(222,42,372,42,motion)}
    {label(297,26,'5 m/s east',motion)}
    {arrow(121,83,61,83,motion)}
    {label(82,37,'2 m/s',motion)}
    {label(82,61,'relative',motion)}
    {path('M51 83H28M37 83V205M32 93L37 83L42 93M32 195L37 205L42 195',1,gray)}
    {label(80,153,'0.80 m')}
  </>)
} satisfies Figures
