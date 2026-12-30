import {drawing,arrow,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Common shaft and electrical outlet",
    "At 6 kg/s the compressor requires 350 kJ/kg and the turbine supplies 530 kJ/kg. Both share the generator shaft. The generator is 95% efficient and its electrical output supplies the 60 kW auxiliaries as well as the export feed.",246,<>
    {path('M34 56L113 78V122L34 144Z M154 78L233 56V144L154 122Z',1.6,ink,wash)}
    {path('M113 97H154V103H113Z M233 97H277V103H233Z',1.5,ink,wash)}
    {circle(309,100,32,wash)}{label(309,106,'G')}
    {label(73,26,'350 kJ/kg')}{label(194,26,'530 kJ/kg')}
    {label(310,47,'95%')}
    {label(73,106,'C')}{label(194,106,'T')}
    {path('M135 107V154 M255 107V154 M135 154H255',1.1,gray)}{label(195,179,'Common shaft')}
    {arrow(342,100,404,100,ink,false,1.5)}{circle(367,100,3.3,ink)}
    {arrow(367,103,367,178,ink,false,1.5)}
    {label(376,85,'Out')}{label(357,204,'60 kW')}
    {label(208,232,'C compressor · T turbine · G generator',gray)}
  </>)
} satisfies PairDrawings
