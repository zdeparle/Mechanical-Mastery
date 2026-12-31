import {arrow,drawing,gray,hatch,ink,label,path,rect,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Exposed platen and contact pad',
    'The heater delivers 80 W for 45 s and then switches off for 105 s. The platen stores heat. Its 0.050 m² air exposure is distinct from its 0.0060 m² contact with the 2.00 mm pad. The pad touches the base. Air and base are held at 25 °C. Section is schematic.',245,<>
      {label(243,26,'Air at 25 °C')}
      {path('M131 58V66H369V58 M250 67V82',1,gray)}
      {label(250,53,'0.050 m² exposed')}
      {rect(131,83,238,49)}
      {label(250,101,'Aluminum platen')}
      {label(250,124,'360 J/K')}
      {arrow(25,107,127,107,red)}
      {label(73,96,'80 W',red)}
      {label(62,136,'45 s on')}
      {label(62,161,'105 s off')}
      {hatch(203,132,94,26,9)}
      {path('M249 145H328',1.3,ink)}
      {label(334,150,'Pad',ink,'start')}
      {path('M177 132H194 M177 158H194 M184 132V158',1,gray)}
      {path('M181 139l3 -7 3 7z M181 151l3 7 3 -7z',1,gray,gray)}
      {label(170,149,'2.00 mm',ink,'end',15)}
      {rect(118,158,264,38,wash)}
      {label(250,182,'Base at 25 °C')}
      {label(250,224,'Pad area 0.0060 m²')}
    </>)
} satisfies {main:Drawing}
