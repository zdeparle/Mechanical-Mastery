import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("A gauge below the pressure tap",
    "A static fill column with density 1000 kg/m³ descends 0.50 m from the tap to the gauge sensing level. The sensor reads 45.000 kPa gauge. Ambient pressure is 98.000 kPa absolute.", 249, <>
    {path('M33 36H280 M33 66H136V191H246M280 66H150V177H246',2)}
    {path('M143 66V184H245',2,green)}
    {circle(143,66,3.5,green,green)}
    {path('M143 66H72M136 184H72 M83 66V184 M83 66l-3 9h6ZM83 184l-3 -9h6Z',1,gray,gray)}
    {rect(246,156,150,56,wash,ink,5)}
    {label(321,178,'45.000 kPa',red)}
    {label(321,201,'gauge')}
    {label(144,25,'Tap')}
    {label(47,130,'0.50 m')}
    {label(206,113,'1000 kg/m³',green)}
    {arrow(330,56,330,106,ink)}
    {label(351,83,'g')}
    {label(210,238,'Ambient 98.000 kPa absolute',gray)}
  </>),
  'example-2': drawing("A static drop to the throat",
    "In plan view, flow enters from the left through the 20 mm section and passes a 10 mm throat. A differential reading from the upstream tap to the throat is 3.00 kPa. The two sections share a horizontal axis. Both taps are at the same elevation.", 225, <>
    {path('M48 93H166L239 120H339L380 103 M48 201H166L239 174H339L380 191',2.2)}
    {axis(18,147,403,147)}
    {path('M132 93V51H182 M281 120V51H232',1.6)}
    {circle(207,51,25,paper,ink)}
    {label(207,57,'Δp')}
    {label(164,42,'+',red)}{label(251,42,'−',red)}
    {label(323,34,'3.00 kPa')}
    {path('M72 93V201 M72 93l-3 9h6ZM72 201l-3 -9h6Z M298 120V174 M298 120l-3 9h6ZM298 174l-3 -9h6Z',1,gray,gray)}
    {label(120,127,'20 mm')}
    {label(259,141,'10 mm')}
    {arrow(113,169,182,169,motion)}
    {circle(132,93,3.1,ink,ink)}{circle(281,120,3.1,ink,ink)}
  </>),
  'problem-2': drawing("Different static leg heights",
    "Each pressure tap has the same static pressure. The line leading to the positive port drops from an elevated tap. The negative line is level with its own tap. There is no flow in either line. The drawing does not specify the reading.", 193, <>
    {path('M55 45H112V135H182 M238 135H365',10,ink)}
    {path('M55 45H112V135H182 M238 135H365',6,paper)}
    {circle(55,45,6,paper,ink,2)}{circle(365,135,6,paper,ink,2)}
    {circle(210,135,28,wash,ink,2)}
    {label(210,141,'Δp')}{label(168,122,'+',red)}{label(252,122,'−',red)}
    {label(56,26,'Tap 1')}{label(365,115,'Tap 2')}
    {label(238,57,'Equal tap pressures')}
    {arrow(44,86,44,147,gray,true,1.4)}
    {label(63,127,'g',gray)}
  </>),
} satisfies Figures
