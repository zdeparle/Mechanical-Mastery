import {drawing,ink,paper,wash,gray,path,rect,circle,label} from '../../Ink'

export default drawing('Coupons from separate cures',
  'Each outline encloses three distinct test coupons from a single cure. A second outline illustrates a separate cure. The sketch shows example groups only, with no thickness measurements, sample counts for future plans or plan preference.',212,<>
    {[24,229].map((x,i)=><g key={x}>
      {rect(x,57,167,115,paper,gray,9)}
      {label(x+83.5,36,i?'another batch':'one batch',ink,'middle',17)}
      {[19,66,113].map(u=><g key={u}>
        {rect(x+u,79,35,75,wash,ink,2)}
        {circle(x+u+17.5,91,3.5)}
        {path('M'+(x+u+7)+' 105h21',1.2,gray)}
      </g>)}
    </g>)}
    {label(210,198,'separate coupons',ink,'middle',17)}
  </>)
