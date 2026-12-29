import {drawing, ink, red, gray, path, label, span, type Figures} from '../Ink'

export default {
  'example-2': drawing("A timing offset between channels",
    "A common timing event is recorded on the force reference first. The displacement channel timestamps the same event 2 ms later. The test runs at 25 Hz. Schematic timing marks do not represent the oscillation.", 193, <>
    {path('M157 52H393 M157 112H393',1.2,gray)}
    {label(142,58,'Force',ink,'end')}{label(142,118,'Displacement',ink,'end')}
    {path('M218 37V67 M303 97V127',3.2,red)}
    {path('M218 67V148 M303 127V148',1,gray,'none','5 4')}
    {span(218,303,160,142,'2 ms')}
    {label(280,25,'Same timing event',red)}
    {label(86,168,'25 Hz test')}{label(367,168,'NTS',gray)}
  </>),
} satisfies Figures
