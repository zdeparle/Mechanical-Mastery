import {drawing,label,path,circle,rect,support,ink,paper,red,gray,wash,type PairDrawings} from '../Ink'

// No external support reactions are drawn. The body is shown at the same starting angle.
function vane(){
  return <>
    {path('M77 75V20 M237 75V20 M77 32H237 M85 29l-8 3 8 3Z M229 29l8 3 -8 3Z',1,gray)}
    {label(157,24,'0.400 m')}
    {rect(60,87,312,34,wash,ink,5)}
    {rect(65,92,302,24,paper,gray,3)}
    {support(77,104)}
    {circle(237,104,7,paper)}
    {path('M237 97A7 7 0 0 1 244 104H237V111A7 7 0 0 1 230 104H237Z',.7,ink,ink)}
    {path('M237 89V58H263',1,gray)}
    {label(271,64,'mass center',ink,'start')}
  </>
}

export default {
  a:drawing('Vane held on its stop','Side view. The horizontal vane has its mass center 0.400 m right of the pin. A smooth stop touches the underside 0.600 m right of the pin.',223,<>
    {vane()}
    {circle(317,132,11)}
    {path('M299 144H335 M303 145l-5 6 M311 145l-5 6 M319 145l-5 6 M327 145l-5 6 M335 145l-5 6',1.4)}
    {label(350,163,'stop')}
    {path('M77 140V211 M317 156V211 M77 204H317 M85 201l-8 3 8 3Z M309 201l8 3 -8 3Z',1,gray)}
    {label(197,197,'0.600 m')}
    {label(47,146,'pin')}
  </>),
  b:drawing('Drive at the instant of release','The stop is clear. The vane starts horizontal with the same mass center 0.400 m to the right of the pin. The curved arrow represents the counterclockwise drive couple.',211,<>
    {vane()}
    {path('M68 62.036A42.92 42.92 0 0 0 77 146.92',2,red)}
    {path('M67 143L77 146.92L66 151Z',1.3,red,red)}
    {path('M237 114V148H279',1,gray)}
    {label(289,154,'0.720 kg·m²',ink,'start')}
    {label(91,184,'18.0 N·m',red)}
  </>)
} satisfies PairDrawings
