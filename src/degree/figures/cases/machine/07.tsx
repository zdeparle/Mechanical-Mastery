import {arrow,axis,circle,drawing,gray,ink,label,paper,path,red,wash,type Drawing} from '../../Ink'

// Pad centers use a common scale of 1.75 units per millimetre.
function plate(y:number){
  return <>
    {path(`M94 ${y-109}h180l9 9v207l-8 8H93l-8-8V${y-100}Z`,1.6,ink,wash)}
    {axis(60,y,352,y)}{axis(184,y-113,184,y+121)}
    {label(331,y+20,'+x',gray)}{label(159,y-89,'+y',gray,'end')}
    {[[184,y-84],[121,y+42],[247,y+42]].map(([cx,cy])=><g key={cx}>
      {circle(cx,cy,15,paper)}{circle(cx,cy,9,wash,gray,1)}
      {path(`M${cx-19} ${cy}h38 M${cx} ${cy-19}v38`,1,gray)}
    </g>)}
    {circle(184,y,8,paper,red)}{circle(184,y,2.3,red,red)}
    {label(168,y+23,'O',ink,'end')}
  </>
}

export default {
  main:drawing('The pull below the pad centerline',
    'Plan view in millimetres. Pad centers are at (0, 48), (−36, −24) and (36, −24) about O. A centered 9.00 kN force pulls the plate out of the page. A cable pulls 2.10 kN to the right on the line y = −60 mm.',256,<>
    {plate(120)}
    {label(211,41,'(0,48)',ink,'start',15)}
    {path('M105 166L76 179H39 M263 166L289 184H305',1,gray)}
    {label(79,200,'(−36,−24)',ink,'end',15)}
    {label(308,189,'(36,−24)',ink,'start',15)}
    {path('M192 115L238 77H291',1.15,red)}
    {label(299,82,'9.00 kN out',red,'start')}
    {path('M63 225H282',1.1,red,'none','6 4')}{arrow(283,225,400,225)}
    {label(60,232,'−60',ink,'end')}{label(344,246,'2.10 kN',red)}
    {label(398,32,'mm',gray,'end')}
  </>),
  transfer:drawing('The upper cable guide',
    'The same three pad centers and centered separating load remain. The cable still pulls to the right. Its line can be placed anywhere between the horizontal centerline and a parallel line 60 mm above it. The illustrated intermediate height is arbitrary.',264,<>
    {plate(136)}
    {path('M284 31H381 M284 136H381 M377 31V136 M372 31h10 M372 136h10',1,gray)}
    {path('M86 87H283',1,red,'none','6 4')}{arrow(283,87,366,87)}
    {label(324,74,'2.10 kN',red)}
    {path('M250 87v49 M247 95l3-8 3 8 M247 128l3 8 3-8',1,gray)}
    {label(236,117,'y')}
    {label(360,24,'60 mm',gray,'end')}
    {label(350,213,'0 ≤ y ≤ 60 mm',ink)}
    {path('M176 139L102 154L77 172',1,red)}
    {label(70,179,'9.00 kN',red,'end')}{label(70,205,'out',red,'end')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
