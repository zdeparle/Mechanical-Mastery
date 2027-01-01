import {green,hatch,drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export const model={edition:'4b51d2fe9322', ...drawing('Power paths at a stationary plate',
  'Incident power W travels to the right. Part is reflected directly backward and part passes through. The plate absorbs power P as heat and feels an axial force F. Rays are offset vertically for clarity. Arrow lengths do not encode power.',198,<>
  {hatch(195,32,23,135)}
  {arrow(38,75,194,75,green)}{label(102,62,'incident W',green)}
  {arrow(194,122,38,122,red)}{label(110,146,'reflected',red)}
  {arrow(219,75,382,75,green)}{label(305,62,'transmitted',green)}
  {arrow(219,122,296,122,ink)}{label(308,128,'F')}
  {label(206,20,'plate')}{label(206,188,'absorbed P')}
</>)}

export default {
  assignment:drawing('Energy paths at the opaque target',
    'A uniform plane wave falls normally on a 10 cm² target. The RMS electric field is 200 V/m. The target reflects 30 percent of the incident power, absorbs 70 percent and transmits none. The outgoing and incoming rays are offset for clarity.',212,<>
    {hatch(268,30,18,147)}
    {[49,84,119,154].map(x=><g key={x}>{path(`M${x} 44V99`,1.4,green)}</g>)}
    {arrow(169,73,265,73,green)}{label(133,26,'200 V/m RMS',green)}
    {arrow(266,140,63,140,red)}{label(159,165,'30% reflected',red)}
    {path('M278 102L317 76H341',1.1)}{label(352,66,'70%')}{label(353,94,'absorbed')}
    {label(268,199,'10 cm²')}
  </>),
  'example-1':drawing('Looking into the capacitor gap',
    'An axial view into the gap of a circular vacuum capacitor. The plate edge lies at radius 30 mm. A dashed concentric circle marks the contour of radius 10 mm. The charging current is 0.12 A.',295,<>
    {circle(155,139,117,wash)}
    <circle cx="155" cy="139" r="39" stroke={inside} fill={paper} strokeWidth="1.8" strokeDasharray="6 4"/>
    {path('M155 139H272M262 136L272 139L262 142',1.2)}
    {label(235,128,'30 mm')}
    {path('M155 139V100M152 110L155 100L158 110M155 96L195 53H330',1.15,inside)}
    {circle(155,139,3,ink,ink)}
    {label(336,44,'10 mm',inside)}{label(334,79,'Contour',inside)}
    {path('M248.6 209.2L279 232H327',1.05,gray)}
    {label(333,253,'Plate edge',gray)}
    {label(150,282,'I = 0.12 A')}
  </>),
  'example-3':drawing('Incidence at a detector face',
    'In side view the detector face is horizontal. The 100 W/m² beam approaches from the upper left at 60° to the outward normal. Detector area is 4 mm², with 75 percent absorption.',262,<>
    {rect(67,176,292,14,wash)}
    {path('M68 176H358',3,red)}
    {arrow(235,176,235,22,gray,true,1.55)}
    {label(253,32,'Normal',gray,'start')}
    {arrow(38.412,62.5,235,176,inside)}
    {arrow(247.345,120,344.34,176,inside)}
    {arrow(32.756,106,154,176,inside)}
    {path('M172.646 140A72 72 0 0 1 235 104',1.15,gray)}
    {label(206,132,'60°')}
    {label(86,36,'100 W/m²',inside)}
    {label(211,219,'4 mm² detector',red)}
    {label(211,246,'75% absorbed')}
  </>),
  'problem-4':drawing('A field pair at one instant',
    'Right-handed axes, x to the right and y up. The electric field points out of the page along +z, indicated by a dot in a circle. The magnetic field points right along +x.',224,<>
    {axis(36,135,393,135)}{axis(129,23,129,202)}
    {label(110,29,'+y',gray)}{label(391,157,'+x',gray)}
    {arrow(129,135,339,135,inside,true)}
    {label(283,115,'B',inside)}
    {circle(129,135,16,paper,red,2)}
    {circle(129,135,4,red,red)}
    {path('M141 123L196 68H256',1.2,red)}
    {label(265,58,'E out (+z)',red)}
  </>)
} satisfies Figures
