import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, support, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two sliders on crossing rails",
    "The origin lies at the crossing of two guides. A 0.50 m bar joins pins 0.30 m right and 0.40 m above it. The horizontal slider moves right at 0.20 m/s.", 248, <>
    {path('M96 13V181H80 M112 13V181H391 M80 197H391',1.8)}
    {axis(104,12,104,205)}{axis(80,189,389,189)}
    {rect(88,14,32,46,wash,ink,4)}{rect(195,173,46,32,wash,ink,4)}
    {path('M104 37L218 189',17)}{path('M104 37L218 189',13,wash)}
    {circle(104,37,6,paper,red,2)}{circle(218,189,6,paper,red,2)}
    {path('M161 113L189 87H213',1,gray)}{label(220,92,'0.50 m',ink,'start')}
    {path('M78 37H44M78 189H44M50 37V189',1,gray)}
    {path('M47 46L50 37L53 46Z M47 180L50 189L53 180Z',1,gray,gray)}
    {label(50,119,'0.40 m',ink,'middle',15)}{span(104,218,232,209,'0.30 m')}
    {arrow(245,189,365,189,motion)}{label(305,173,'0.20 m/s',motion)}
    {circle(104,189,2,ink)}{label(88,216,'O',gray)}
  </>),
  'example-2': drawing("Three changing cable spans",
    "A cable starts on the carriage, runs up over a fixed pulley, down around the carriage pulley, back up to a second fixed guide and out to a free end on the right. Positive y is down. The free end moves right at 0.90 m/s.", 247, <>
    {hatch(118,9,171,10)}{rect(143,19,14,41,paper)}{rect(243,19,14,41,paper)}
    {hub(150,58,24)}{hub(250,58,24)}{hub(200,148,26)}
    {path('M194 148V198H206V148a6 6 0 0 0-12 0Z',1.5,ink,wash)}
    {circle(200,148,3,ink)}
    {path('M126 199V58A24 24 0 0 1 174 58V148A26 26 0 0 0 226 148V58A24 24 0 0 1 250 34H331',2.4,red)}
    {circle(126,198,4,red,red)}{circle(331,34,3.5,red,red)}
    {arrow(337,34,399,34,motion)}{label(348,59,'0.90 m/s',motion)}
    {rect(100,198,154,35,wash,ink,3)}{label(177,221,'Carriage')}
    {path('M90 98V239M97 98V239',1.5)}
    {arrow(62,119,62,195,motion)}{label(62,108,'+y',motion)}
    {label(318,111,'Fixed guide',gray)}
    {path('M264 77L281 92H339',1,gray)}
  </>),
  'example-3': drawing("A common pin above two anchors",
    "Two telescoping struts meet 0.80 m above the midpoint of pins spaced 1.20 m apart. The left strut extends at 0.30 m/s while the right shortens at the same rate. A possible guide runs horizontally through the common pin.", 262, <>
    {axis(59,51,359,51)}{label(210,21,'Proposed guide',gray)}
    {axis(210,48,210,198)}{path('M59 183H361',1,gray,'none','3 4')}
    {path('M111 183L210 51L309 183',11)}{path('M111 183L210 51L309 183',8,wash)}
    <g transform="translate(111 183) rotate(-53.1301)">{rect(-1,-11,83,22,wash,ink,5)}{rect(74,-12,9,24,paper)}{path('M12 0H67',1.2,red)}</g>
    <g transform="translate(309 183) rotate(-126.8699)">{rect(-1,-11,83,22,wash,ink,5)}{rect(74,-12,9,24,paper)}{path('M12 0H67',1.2,red)}</g>
    {support(111,183)}{support(309,183)}{hub(210,51,11)}
    {label(210,137,'0.80 m',gray)}
    {arrow(106,144,145,92,motion)}{label(88,85,'+0.30 m/s',motion)}
    {arrow(275,92,314,144,motion)}{label(332,85,'−0.30 m/s',motion)}
    {span(111,309,247,214,'1.20 m')}
  </>),
  'problem-4': drawing("The pins in horizontal alignment",
    "Two perpendicular slides meet at the left pin. At this instant the left pin moves up at 1.20 m/s and the right pin is 0.80 m away on a horizontal link. Slider B at the right pin travels in a horizontal guide.", 197, <>
    {path('M91 13V144 M109 13V104H398 M109 122H398',1.6,gray)}
    {axis(100,10,100,154)}{axis(34,113,397,113)}
    {rect(82,90,36,46,wash,ink,4)}{rect(304,96,48,34,wash,ink,4)}
    {path('M100 113H328',18)}{path('M100 113H328',14,paper)}
    {circle(100,113,6,paper,red,2)}{circle(328,113,6)}
    {arrow(100,84,100,23,motion)}{label(124,44,'1.20 m/s',motion,'start')}
    {label(328,81,'Slider B',ink)}
    {span(100,328,181,143,'0.80 m')}
  </>),
} satisfies Figures
