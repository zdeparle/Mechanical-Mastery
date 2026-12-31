import {arrow,axis,drawing,gray,ink,label,motion,paper,path,rect,red,span,support,wash,type Drawing} from '../../Ink'

function rail(mass:boolean){
  return <>
    {support(42,119)}
    {support(378,119,true)}
    {rect(42,103,336,16,wash)}
    {axis(20,111,400,111)}
    {arrow(126,165,126,121,red)}
    {arrow(294,38,294,101,red)}
    {label(126,185,'+3.20 N',red)}
    {label(294,27,'−3.20 N',red)}
    {mass?<g>
      {rect(102,70,48,33,paper)}
      {label(126,58,'0.120 kg')}
    </g>:<>
      {rect(192,35,36,26)}
      {rect(201,61,18,10,paper)}
      {path('M210 72V102',1.4,motion,'none','4 4')}
      {label(210,24,'Probe')}
    </>}
    {label(126,mass?92:98,'L/4',ink,'middle',15)}
    {label(210,141,'L/2')}
    {label(294,141,'3L/4')}
    {path('M210 118V126 M294 118V126',1,gray)}
    {span(42,378,219,160,'L = 1.50 m')}
    {label(42,189,'0')}
    {arrow(317,177,365,177,ink)}
    {label(342,169,'x')}
  </>
}

export default {
  main:drawing('Opposed drives on the rail',
    'A 1.50 m simply supported rail has synchronous shakers at L/4 and 3L/4. Signed peak forces are +3.20 N upward at the left station and −3.20 N downward at the right. A noncontact probe observes the centre. The rail is shown undeformed.',236,rail(false)),
  transfer:drawing('Contact mass at the left drive',
    'A 0.120 kg instrument rides at L/4 on the same simply supported rail. The two signed shakers remain at L/4 and 3L/4 and oscillate at the original frequency. The rail is shown undeformed.',236,rail(true))
} satisfies {main:Drawing,transfer:Drawing}
