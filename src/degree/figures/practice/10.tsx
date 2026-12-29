import {drawing,arrow,label,path,rect,gray,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("The grant and the two resource uses",
    "A single boundary includes the regional agency and the city. A USD 75,000 grant flows from the agency to the city. Separate lines identify USD 3000 in additional administrative work and USD 200,000 in project resources. Agency balances are open.",257,<>
    {label(210,21,'Societal boundary',gray)}
    {path('M12 34H408V221H12Z',1.2,gray,'none','4 4')}
    {rect(34,62,112,45,wash)}{rect(274,62,112,45,wash)}
    {label(90,90,'Region')}{label(330,90,'City')}
    {arrow(146,84,274,84,inside,true,1.6)}
    {label(210,69,'75000',inside)}{label(210,109,'Grant',inside,'middle',15)}
    {[90,330].map((x,i)=><g key={i}>
     {path(`M${x} 107V156`,1.25,gray)}
     {rect(x-67,156,134,54,paper)}
     {label(x,177,i?'Project':'Admin')}
     {label(x,200,i?'200000':'3000')}
    </g>)}
    {label(209,245,'All amounts in USD',gray,'middle',15)}
  </>),
} satisfies Figures
