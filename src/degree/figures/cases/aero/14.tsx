import {arrow,circle,drawing,gray,ink,label,motion,paper,path,span,wash,type Drawing} from '../../Ink'

export default {
  transfer:drawing('A ground course in a headwind',
    'Side view. The aircraft is moving to the right relative to the air at speed V. The air moves to the left at 6.00 m/s relative to the ground. The start and finish markers on the ground are 1.000 km apart. The arrows show directions only.',224,<>
    {arrow(211,43,51,43,motion,true)}
    {label(131,27,'Wind 6.00 m/s',motion)}
    {path('M72 101L92 101L129 128L181 128L205 119H222Q233 119 245 130Q273 130 284 141L277 147H153L91 133L96 126Z',1.6,ink,wash)}
    {path('M173 142L201 138L213 140L169 157H135Z',1.4,ink,paper)}
    {path('M210 123H221L235 131H213Z M76 128L121 128L124 131H76Z',1.1,ink,ink)}
    {arrow(254,87,387,87,motion,true)}
    {label(320,71,'Airspeed V',motion)}
    {path('M15 175H405 M38 175V145h16l-16 9 M382 175V145h16l-16 9',1.4,gray)}
    {circle(38,175,2,ink)}{circle(382,175,2,ink)}
    {span(38,382,211,178,'1.000 km on ground')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
