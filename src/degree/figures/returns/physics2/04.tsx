import {drawing,circle,label,path,rect,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Plates held at fixed voltage",
    "A source stays wired across two parallel plates. A dielectric fills the full space between the plates. No charge or energy is assigned.",191,<>
    {path('M91 63V27H278V69 M91 137V168H278V126',2)}
    {circle(91,100,37)}{path('M82 86H100 M91 77V95 M82 116H100',2)}
    {rect(201,70,154,54,wash,wash)}
    {path('M199 69H357 M199 126H357',4)}
    {label(278,104,'dielectric')}{label(111,155,'source',ink,'start')}{label(199,52,'fixed voltage')}
  </>)
} satisfies PairDrawings
