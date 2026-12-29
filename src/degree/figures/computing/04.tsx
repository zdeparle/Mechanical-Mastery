import {drawing,label,path,rect,span,arrow,hatch,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('One step from the starting extension',
    'Two aligned rows start at the same extension. The full correction would cover the distance to an exact balance. The proposed first update is 125 percent as long. The starting point is 128 N short of balance. No later steps or forces are given.',229,<>
    {path('M58 52V178M282 52V178',1,gray,'none','4 4')}
    {label(58,35,'Start')}{label(282,35,'Balance')}
    {arrow(58,82,282,82,inside,true)}
    {label(169,68,'100%',inside)}
    {arrow(58,152,338,152,motion)}
    {label(198,137,'125%',motion)}
    {label(207,207,'Correction to extension',gray)}
  </>),
  'example-3':drawing('Signed force errors in order',
    'Four separate vertical bars show force residuals 40, −20, 10 and −5 N in order. The zero line is common to all four. No value is shown between updates.',285,<>
    {path('M43 139H390',1.4)}
    {[40,-20,10,-5].map((v,i)=>{
      const x=87+i*83
      return <g key={v}>
        {rect(x-15,Math.min(139,139-2.25*v),30,2.25*Math.abs(v),wash,inside)}
        {label(x,139-2.25*v+(v>0?-11:23),String(v).replace('-','−'),inside)}
        {label(x,237,String(i))}
      </g>
    })}
    {label(28,145,'0')}{label(293,26,'Residual (N)')}{label(204,267,'Record index',gray,'middle',15)}
  </>),
  assignment:drawing('Compression from first contact',
    'A moving jaw advances right from first contact against a deformable specimen resting on a fixed face. A broken outline marks the starting jaw. Compression x is measured from the first contact face to the advanced face. No force curve or target extension is drawn.',225,<>
    {hatch(351,52,16,126)}
    {rect(205,75,146,83,wash)}

    {rect(181,52,24,126,paper,ink)}
    {path('M97 52H121V178H97Z',1.2,gray,'none','5 5')}
    {arrow(44,116,172,116,motion)}
    {label(280,123,'Specimen')}
    {span(121,205,33,49,'x')}
    {label(108,208,'First contact',gray)}
    {label(279,208,'Schematic',gray)}
  </>)
} satisfies Figures
