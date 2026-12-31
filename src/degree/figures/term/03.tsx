import {arrow,coil,drawing,gray,hatch,ink,label,path,rect,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
export default {
  a:drawing('Pull switch with the initial gap enlarged',
    'A 50.0 mm tie of area 10.0 mm² carries a 20 N pull. Its moving plate faces a fixed electrode. The initial separation of 0.400 mm is enlarged for clarity.',
    312,<>
      {hatch(23,74,23,92)}
      {rect(46,104,159,20)}
      {rect(205,92,12,148,wash)}
      {rect(330,158,12,82,wash)}
      {hatch(342,168,20,62)}
      {path('M46 67V33 M205 84V33 M46 40H205 M217 249V297 M330 249V297 M217 290H330',1.3,gray)}
      {path('M46 40l10 -3v6Z M205 40l-10 -3v6Z M217 290l10 -3v6Z M330 290l-10 -3v6Z',1,gray,gray)}
      {note(125,29,'50.0 mm')}
      {note(125,90,'tie')}
      {note(125,156,'10.0 mm²')}
      {arrow(217,114,376,114)}
      {note(328,97,'20 N',red)}
      {path('M150 203H205',1.4)}
      {note(93,210,'moving')}
      {note(274,276,'0.400 mm')}
    </>),
  b:drawing('Replacement tie under a step load',
    'A spring with modulus E = 500 MPa and a dashpot with viscosity η = 125 MPa·s share the fixed support and a common moving end. A 20 N step acts on that end.',
    264,<>
      {hatch(32,49,24,174)}
      {rect(282,56,15,160,wash)}
      {coil(56,78,282,8,15)}
      {path('M56 194H117 M225 172H117V216H225',2)}
      {rect(171,176,8,36)}
      {path('M179 194H282',2)}
      {arrow(297,136,396,136)}
      {note(347,119,'20 N',red)}
      {note(169,37,'E = 500 MPa')}
      {note(169,251,'η = 125 MPa·s')}
    </>),
} satisfies PairDrawings
