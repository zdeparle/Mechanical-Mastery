import {drawing,label,path,rect,circle,axis,ink,gray,wash,inside,type Figures} from '../Ink'

function grid(angle:number){
  return <g transform={'rotate('+(-angle)+')'}>
    {rect(45,-17,59,34,wash,ink,3)}
    {path('M46 -10H95Q100 -7.5 95 -5H54Q49 -2.5 54 0H95Q100 2.5 95 5H54Q49 7.5 54 10H100',1.55,inside)}
    {circle(47,-10,2,inside,inside)}{circle(99,10,2,inside,inside)}
  </g>
}

export default {
  'example-1':drawing('Three grids on one plate',
    'Gauge directions run horizontally, diagonally at 45 degrees and vertically. The 0 and 90 degree grids each read zero. The 45 degree grid reads +350 microstrain. Grid sizes and spacing are illustrative.',250,<>
    {axis(96,166,359,166)}{axis(141,27,141,185)}
    {path('M141 166L251 56',1,gray,'none','6 4')}
    <g transform="translate(141 166)">
      {grid(0)}{grid(45)}{grid(90)}{circle(0,0,3,ink)}
    </g>
    {label(141,26,'90° · 0')}
    {label(300,66,'45° · +350')}
    {label(293,152,'0° · 0')}
    {label(375,171,'x',gray)}
    {label(212,222,'Readings in microstrain',gray)}
  </>),
  'example-3':drawing('A rosette with sixty-degree spacing',
    'The grids are laid out at 0, 60 and 120 degrees counterclockwise from x. Total strains are +500, +200 and −100 microstrain in that order. The three values include the same thermal expansion. Grid positions are schematic.',273,<>
    {axis(25,171,376,171)}
    {path('M131 65.35L192 171L253 65.35',1,gray,'none','5 4')}
    <g transform="translate(192 171)">
      {grid(0)}{grid(60)}{grid(120)}{circle(0,0,3,ink)}
    </g>
    {label(95,50,'120° · −100')}
    {label(291,50,'60° · +200')}
    {label(344,145,'0° · +500')}
    {label(390,176,'x',gray)}
    {label(209,226,'Total strain in microstrain',gray,'middle',15)}
    {label(209,249,'Includes +200 thermal',gray,'middle',15)}
  </>)
} satisfies Figures
