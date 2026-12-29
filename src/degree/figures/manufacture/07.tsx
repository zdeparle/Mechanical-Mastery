import {drawing, ink, wash, red, gray, path, label, arrow, span, type Figures} from '../Ink'

export default {
  'problem-2': drawing("Adjacent passes of a rounded tool",
    "The same nose radius R = 0.80 mm cuts two adjacent tracks. Successive centers are separated by the 0.16 mm feed per revolution. The two arcs intersect at the ideal ridge. Feed relative to radius is exaggerated so the height remains visible.", 233, <>
    {path('M58 97.187A99 99 0 0 0 210 154.639A99 99 0 0 0 362 97.187V191H58Z',1.8,ink,wash)}
    {path('M148 73H160M154 67V79 M260 73H272M266 67V79 M154 73L210 154.639L266 73',1.2,gray)}
    {span(154,266,37,61,'0.16 mm')}
    {arrow(154,73,94.6,152.2,ink,true,1.4)}
    {label(76,66,'R 0.80 mm')}
    {path('M210 154.639V121',1.5,red)}
    {label(210,110,'Ridge',red)}
    {label(210,217,'Feed exaggerated',gray)}
  </>),
  'example-3': drawing("Cutting speed during one sleeve",
    "One tool edge runs for 45 s at 100 m/min, immediately followed by 30 s at 150 m/min. Horizontal lengths represent the time on each cut. The sleeve ends at the right tick.", 198, <>
    {arrow(70,166,401,166,gray,true,1.4)}{arrow(70,166,70,17,gray,true,1.4)}
    {path('M70 86H250V46H370',2.7,red)}
    {path('M70 46H250M250 86V166M370 46V166',1,gray,'none','5 4')}
    {label(57,91,'100',ink,'end')}{label(57,51,'150',ink,'end')}
    {label(33,21,'m/min',gray)}
    {span(70,250,143,114,'45 s')}
    {span(250,370,143,114,'30 s')}
    {label(71,188,'Start')}{label(367,188,'End')}
  </>),
} satisfies Figures
