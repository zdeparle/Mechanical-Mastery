import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("The cabinet outlet and compressor inlet",
    "Flow at 0.20 kg/s passes the valve outlet at 235 kJ/kg, leaves the cabinet at 375, gains enthalpy along the suction line to reach 385 at the compressor inlet and leaves the compressor at 430.",225,<>
    {rect(88,72,110,105,paper,gray)}
    {label(143,57,'Cabinet')}
    {path('M8 120H106V89H181V109H116V131H181V151H106V164H190V120H280',1.85,inside)}
    {arrow(35,120,75,120,inside,true,1.8)}
    {arrow(201,120,274,120,inside,true,1.8)}
    {label(44,104,'235',inside)}
    {circle(198,120,3,inside,inside)}
    {label(222,103,'375',inside)}
    {path('M280 84L344 100V140L280 156Z',1.7,ink,wash)}
    {label(307,126,'C')}
    {label(270,72,'385',inside)}
    {path('M269 78V114',1,gray)}
    {arrow(344,120,406,120,inside,true,1.8)}
    {label(375,104,'430',inside)}
    {label(316,175,'Compressor')}
    {label(218,22,'Refrigerant flow 0.20 kg/s',gray)}
    {label(212,212,'Enthalpy, kJ/kg',gray)}
  </>),
  'problem-3':drawing("Outlet pressure and saturation limits",
    "Liquid enters the valve at 250 kJ/kg. Its outlet equilibrates at a lower pressure. A separate enthalpy scale at that pressure marks saturated liquid at 190 and saturated vapor at 390 kJ/kg. No outlet state is plotted.",227,<>
    {arrow(21,63,178,63,ink,true,1.7)}
    {path('M178 39L242 87V39L178 87Z',1.65,ink,wash)}
    {arrow(242,63,401,63,ink,true,1.7)}
    {label(92,48,'250 kJ/kg')}{label(326,48,'Exit ?')}
    {label(210,24,'Valve',gray)}
    {label(212,124,'At outlet pressure',gray)}
    {path('M18 152H402 M62 141V164 M358 141V164',1.5,gray)}
    {path('M62 152H358',3.4,inside)}
    {label(62,185,'190',inside)}{label(358,185,'390',inside)}
    {label(62,208,'Liquid')}{label(358,208,'Vapor')}
    {label(210,181,'kJ/kg',gray)}
  </>),
  'assignment':drawing("Liquid cooling outside the cold store",
    "The compressor receives 400 and discharges 450 kJ/kg. Liquid reaches the valve at 250 kJ/kg in the original unit or 230 after added cooling. The added fan is outside the 60 kW store. Motor input and refrigerant flow remain unknown.",295,<>
    {rect(117,46,150,46,wash)}
    {label(192,74,'High side')}
    {path('M117 69H62V218H126 M261 218H320V69H267',1.7)}
    {arrow(306,69,267,69,ink,true,1.5)}
    {label(331,53,'450')}
    {arrow(62,87,62,118,ink,true,1.5)}
    {path('M44 120H80L44 156H80Z',1.55,ink,wash)}
    {label(145,115,'250 or 230')}{label(106,144,'Valve',ink,'start')}
    {path('M344 169H296L304 112H336Z',1.75,ink,wash)}
    {label(320,147,'C')}
    {arrow(392,139,341,139,red)}
    {label(370,120,'Motor',red)}
    {arrow(320,210,320,170,ink,true,1.5)}
    {label(349,205,'400')}
    {arrow(78,218,125,218,ink,true,1.5)}
    {path('M99 189H284V265H99Z',1.1,gray,'none','6 4')}
    {rect(126,200,135,36,paper,inside)}
    {label(193,223,'Evaporator',inside)}
    {label(193,256,'60 kW store')}
    {label(194,25,'Added fan 3.0 kW',red)}
    {label(310,284,'States in kJ/kg',gray,'middle',15)}
  </>),
} satisfies Figures
