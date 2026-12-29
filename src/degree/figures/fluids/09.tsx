import {drawing, ink, wash, gray, motion, path, label, axis, arrow, span, type Figures} from '../Ink'

export default {
  'assignment': drawing("Two submerged bodies at different scales",
    "The geometrically similar outline is shown at 2 m and 0.50 m. The full-size body travels at 1.2 m/s in water. The model travels through a different liquid with a facility limit of 8 m/s. The actual body shape is unspecified.", 232, <>
    {path('M61 78C61 46 151 41 230 63L317 78L230 93C151 115 61 110 61 78Z',1.8,ink,wash)}
    {axis(31,78,335,78)}{arrow(149,78,41,78,motion)}
    {label(216,86,'1.2 m/s',motion)}
    {span(61,317,35,58,'2 m')}
    {path('M61 179C61 171 83.5 169.75 103.25 175.25L125 179L103.25 182.75C83.5 188.25 61 187 61 179Z',1.6,ink,wash)}
    {axis(38,179,144,179)}{span(61,125,155,170,'0.50 m')}
    {label(163,164,'Different liquid',gray,'start')}
    {label(163,189,'Speed limit 8 m/s',ink,'start')}
    {label(214,220,'Illustrative shape',gray)}
  </>),
} satisfies Figures
