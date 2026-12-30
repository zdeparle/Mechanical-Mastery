import {drawing,circle,hatch,label,path,rect,ink,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Bonded rectangular section",
    "The upper material has a higher modulus than the lower one. Both occupy equal thicknesses and extend across the full width.",190,<>
    {hatch(63,25,139,70,11)}{rect(63,95,139,70)}{path('M63 95H202',2)}
    {label(221,56,'upper',ink,'start')}{label(221,79,'larger modulus',ink,'start')}{label(221,137,'lower',ink,'start')}
  </>),
  b:drawing("Material centroids from the base",
    "Marks locate the two material centroids above a shared base. Each row identifies the corresponding area and elastic modulus. The section outline is unspecified.",196,<>
    {path('M49 163H370 M116 24V163',1.5)}
    {circle(116,37,5,ink)}{circle(116,127,5,ink)}
    {label(103,43,'14 mm',ink,'end')}{label(103,133,'4 mm',ink,'end')}
    {label(147,43,'100 mm², 210 GPa',ink,'start')}{label(147,133,'300 mm², 70 GPa',ink,'start')}
    {label(217,187,'base')}
  </>)
} satisfies PairDrawings
