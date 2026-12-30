import {drawing,arrow,label,path,rect,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Moist air and the condensate drain",
    "A cooling coil receives 2.040 kg/s of moist air. Inlet and outlet humidity ratios are 0.020 and 0.008 kilograms of water per kilogram of dry air. Liquid water leaves through a separate drain.",220,<>
    {rect(147,50,114,86,wash,ink,6)}
    {path('M181 37V113a8 8 0 0 0 16 0V73a8 8 0 0 1 16 0V113a8 8 0 0 0 16 0V37',1.9)}
    {arrow(24,93,146,93,ink,false,1.55)}{arrow(262,93,393,93,ink,false,1.55)}
    {label(78,55,'Moist air')}{label(78,79,'2.040 kg/s')}
    {label(78,122,'0.020')}{label(332,122,'0.008')}
    {label(78,146,'kg/kg dry air')}{label(332,146,'kg/kg dry air')}
    {arrow(204,137,204,180,ink,false,1.55)}
    {label(204,205,'Condensate')}
  </>)
} satisfies PairDrawings
