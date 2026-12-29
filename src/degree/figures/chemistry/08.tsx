import {drawing,label,path,rect,circle,arrow,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

function vessel(){
  return <g>
    {rect(56,108,112,72,wash,'none')}
    {path('M56 108H168',1.6,inside)}
    {path('M56 60V180H168V60',2.1)}
    {path('M56 90H168',1.2,gray,'none','5 4')}
    {label(112,151,'8.00 L')}
  </g>
}

export default {
  'example-2':drawing('Two ways to lose the same volume',
    'Both containers begin at the dashed level, 10.0 L, with the same 0.020 mol/L solution. Both finish at 8.00 L. The first loses pure water. The second loses a representative sample of mixed solution. No concentration after loss is indicated.',255,<>
    {label(210,25,'Both start at 10.0 L')}
    {path('M210 52V241',1,gray)}
    {vessel()}<g transform="translate(178 0)">{vessel()}</g>
    {arrow(112,81,112,39,motion)}
    {path('M346 147H378',4,ink)}{arrow(378,147,404,147,motion)}
    {label(112,212,'Pure water')}{label(112,235,'lost')}
    {label(290,212,'Well-mixed')}{label(290,235,'leak')}
  </>),
  assignment:drawing('Order of changes in the loop',
    'At the first observation the loop holds 20.0 L at 0.100 mol/L. A well-mixed leak happens before pure solvent evaporates. An intermediate reading is missing. The final volume is 16.0 L at 0.1125 mol/L.',222,<>
    {rect(22,51,121,78,wash,ink,4)}
    {rect(277,51,121,78,wash,ink,4)}
    {label(82,79,'20.0 L')}{label(82,105,'0.100')}
    {label(337,79,'16.0 L')}{label(337,105,'0.1125')}
    {arrow(143,90,277,90,ink,true,1.5)}{label(78,152,'Initial',gray)}{label(337,152,'Final',gray)}
    {circle(210,90,5,paper,inside)}
    {arrow(168,90,168,35,red)}
    {arrow(251,90,251,147,red)}
    {label(168,22,'Mixed leak',red)}
    {label(251,169,'Solvent vapor',red)}
    {label(210,207,'Concentrations in mol/L',gray)}
  </>)
} satisfies Figures
