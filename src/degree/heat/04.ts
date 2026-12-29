import figures from '../figures/heat/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Extended surfaces and heat sinks',
  question:'A long aluminum fin looks like extra cooling area. How much of that area operates near the base temperature?',
  goals:['Derive the one-dimensional fin equation from a slice balance.','Compute the heat rate and efficiency of a straight fin with an insulated tip.','Account for displaced base area and compare two fin designs.'],
  needs:['Series thermal resistances and convection.','Constant-coefficient second-order equations and hyperbolic functions.'],workshop:'11-02',
  onPaper: {
    after:"Compare the entire sink with the bare base",
    title:"Can more fin length make up for a poor joint?",
    ask:"A plate stays 36.0 K above air. Its only cooling path is a joint with resistance 2.00 K/W followed by a straight fin with an insulated tip. For this steady one-dimensional fin take m = 20.0 m⁻¹ and conductivity times cross-sectional area equal to 0.0200 W·m/K. Can any finite length remove at least 8.00 W? For a 50.0 mm fin, what joint resistance would meet that requirement?",
    steps:[
      {text:"The fin responds to the temperature of its own root. If the joint carries heat at rate Q, its temperature drop is QR. The fin sees only the remaining rise. Write G for fin conductance in W/K and L in meters.",
        math:"G=0.400\\tanh(20L),\\qquad Q=G(36-QR)"},
      {text:"Isolate Q. Even an infinitely long fin only approaches 0.400 W/K. For every finite length and the present joint, the heat rate stays strictly below the requirement.",
        math:"Q=\\frac{36}{R+1/G}<\\frac{36}{2.00+2.50}=8.00\\ \\mathrm W"},
      {text:"At 50.0 mm the fin alone gives about 0.30464 W/K. Requiring the whole thermal resistance to be at most 4.50 K/W sets the upper boundary for the joint.",
        math:"R\\le\\frac{36}{8}-\\frac{1}{0.400\\tanh(1)}\\approx1.2174\\ \\mathrm{K/W}"},
      {text:"A 1.20 K/W joint meets the target. With the original 2.00 K/W joint the same fin would remove only about 6.81 W."},
    ],
    verify:"At exactly 8.00 W with the original joint, 16 K is lost across the joint. That would leave just 20 K at the root, calling for the full limiting conductance of 0.400 W/K.",
  },
  sections:[
    s('Balance a differential strip',
      t('A straight fin carries heat from its base at x = 0 toward a tip at x = L. Its sides release heat to a fluid at T∞. Let Ac be the cross section normal to conduction and P the perimeter exposed to convection. Assume uniform k, h and geometry with negligible lateral temperature variation.'),
      t('Take the heat conducted into a slice, subtract the heat conducted out, then subtract the convective loss hP dx (T − T∞). At steady state with no generation, the excess temperature θ follows a linear equation.',String.raw`\frac{d}{dx}\left(k A_c\frac{d\theta}{dx}\right)-hP\theta=0,\qquad \theta=T-T_\infty,\quad m=\sqrt{\frac{hP}{k A_c}}`),
      t('The length 1/m measures how far a temperature disturbance penetrates along a long fin. A large conductivity or conduction area keeps more of the fin warm. A large exposed perimeter or convection coefficient steepens the axial temperature decrease.')),
    s('Close the equation at the tip',
      t('Prescribe θb at the base. At an ideal insulated tip the temperature slope vanishes. This also approximates a tip whose convective area contributes very little. Write the general excess temperature as a sum of cosh and sinh terms with argument m(L − x). At the tip, cosh has zero slope and sinh has slope −m. Insulation therefore removes the sinh term. Setting the remaining coefficient from θ(0) = θb gives the profile.',String.raw`\frac{\theta(x)}{\theta_b}=\frac{\cosh[m(L-x)]}{\cosh(mL)}`),
      t('At x = 0 the derivative is −mθb tanh(mL). Multiply by −kAc to find the heat supplied at the base. Fin efficiency divides the actual rate by the rate if all the exposed fin area were at base temperature.',String.raw`\dot Q_f=mkA_c\theta_b\tanh(mL),\qquad \eta_f=\frac{\dot Q_f}{hPL\theta_b}=\frac{\tanh(mL)}{mL}`),
      t('For mL much smaller than one, tanh(mL) approaches mL and the fin is nearly isothermal. For large mL the heat rate approaches a ceiling. Another centimetre adds little while the material requirement continues to grow.')),
    {title:'How much does a stronger fan buy on one fin?',steps:[
      {text:'A straight fin has an insulated tip, length 50 mm, perimeter 44 mm, section 40 mm² and k = 200 W/(m·K). Air is at 25 °C. The base stays at 75 °C and the tip reads 55 °C. Assume steady one-dimensional conduction, uniform h and negligible radiation.'},
      {text:'The tip retains 30/50 of the base temperature excess. Invert the profile using the positive length. For z ≥ 1, the inverse of cosh is the logarithm below.',
        math:'\\cosh(mL)=5/3,\\quad mL=\\ln(z+\\sqrt{z^2-1})\\big|_{z=5/3}=\\ln 3'},
      {text:'Recover the coefficient using SI dimensions. The efficiency is about 0.728 and the fin transfers 7.03 W.',
        math:'h=\\frac{kA_c}{P}\\left(\\frac{\\ln 3}{L}\\right)^2\\approx87.8\\ \\mathrm{W/(m^2\\,K)}'},
      {text:'If a new fan doubles h, then mL grows by √2. Efficiency falls to 0.589. Integrating convection through the effective area gives 11.37 W. Doubling the coefficient cannot keep the fin as warm along its length.'}
    ]},
    s('Compare the entire sink with the bare base',
      t('Fin effectiveness compares its heat transfer with what the same footprint could have rejected as bare base. With the same h, effectiveness is ηf PL/Ac. An efficient but very short fin may add little useful area.'),
      t('For N identical fins on a base of total area Ab, remove each occupied footprint before adding its effective fin area. Assume a uniform base temperature and the same h on all exposed surfaces.',String.raw`\dot Q_{\rm sink}=h\theta_b\left[(A_b-NA_c)+N\eta_f PL\right]`),
      t('Closely spaced fins can impede flow and lower h. The base may spread heat imperfectly, and the interface between sink and package adds resistance. Compare sinks under the same fan and mounting conditions.'))
  ],
  worked:[
    ex('Read a temperature profile','A fin has mL = 1.50 and a base 60 K above the surrounding air. Assume an insulated tip. Find its tip rise and fin efficiency.',[
      t('The tip rise is 60/cosh(1.50) ≈ 25.51 K.'),
      t('Efficiency is tanh(1.50)/1.50 ≈ 0.6034. The fin transfers about 60.3% of the heat that an isothermal surface of equal area could transfer.')],
      'The mean excess temperature implied by efficiency is between the base and tip values.'),
    ex('Compare lengths','A fin has m = 50 m⁻¹. Hold the cross section, k, h and base-to-air temperature difference fixed. Increasing its length from 20 to 40 mm doubles the lateral area. What happens to the heat rate if the same insulated-tip model applies?',[
      t('The dimensionless lengths are 1 and 2. All factors before tanh stay fixed.'),
      t('The heat-rate ratio is tanh(2)/tanh(1) ≈ 1.266. Doubling length gains only about 26.6% in rate.')],
      'Efficiency falls because the new area sits toward the cooler tip.'),
    ex('Subtract the footprints','A 0.010 m² base has ten fins, each covering 0.00010 m². Each fin exposes 0.0030 m² with efficiency 0.80. Use h = 20 W/(m²·K) and θb = 30 K. Find the heat rate for the fins and exposed base together.',[
      t('Exposed base area is 0.0090 m². The effective fin area is 10 × 0.80 × 0.0030 = 0.0240 m².'),
      t('The heat rate is 20 × 30 × 0.0330 = 19.8 W.')],
      'The bare base alone would transfer 6 W at this h and temperature rise.')
  ],
  practice:[
    num('A straight fin has h = 20 W/(m²·K), exposed perimeter 0.040 m, k = 200 W/(m·K) and section area 10 mm². Find the characteristic length 1/m.','Characteristic length','mm',50,.01,'Convert the section to square metres before taking the square root. Then invert m.',[
      t('Area is 10⁻⁵ m². The ratio hP/(kAc) is 400 m⁻², giving m = 20 m⁻¹. The corresponding length is 0.050 m, or 50 mm.')],
      'Length times m must be dimensionless.',[[20,'That is the fin parameter in inverse metres. Its reciprocal is a length.']]),
    num('The lateral area of an insulated-tip fin is 0.010 m². Fin efficiency is 0.80, h = 25 W/(m²·K) and the base rise is 40 K. Find the heat rate.','Heat rate','W',8,.005,'Multiply the ideal isothermal rate by the efficiency.',[
      t('The ideal rate is 25 × 0.010 × 40 = 10 W. The actual rate is 8 W.')],
      'The mean surface temperature rise is 32 K.'),
    num('An insulated-tip fin removes 6 W. The bare patch it covers would remove 12 W per square metre per kelvin over 0.00020 m² at a 50 K rise. Find the fin effectiveness.','Effectiveness','',50,.01,'Divide the measured fin heat rate by hAcθb.',[
      t('The footprint alone would remove 0.12 W. Effectiveness is 6/0.12 = 50.')],
      'Effectiveness can exceed one. Efficiency for a passive fin in this model cannot.'),
    decide('A designer predicts that adding more and more identical fins must increase heat rejection in direct proportion to their number. Which missing effect most directly challenges the assumed convection coefficient?',[
      ['Closer spacing can restrict airflow through the channels.','The fan operating point and local velocity can change.'],['The fin material has a fixed density.','Density affects mass and transient storage, but it does not set the air-side coefficient.'],['The formula contains a hyperbolic tangent.','That limits additional length on one fin. The question concerns changes to the air flow.']],0,'Think about how the fluid reaches the added area.',[
      t('Measure pressure drop and volume flow with the actual fan. The extra area may receive less flow and a smaller effective h.')],
      'Also check that the base can supply heat to every fin.')
  ],
  assignment:assignment('Compare two heat sinks on the same fan','A 0.012 m² base operates 35 K above air. Design A has ten fins, each covering 0.00010 m² and exposing 0.0030 m² with efficiency 0.85. Design B has sixteen fins with the same footprint and exposed area per fin and efficiency 0.88. Supplied air-side coefficients for the installed fan are 28 W/(m²·K) for A and 18 W/(m²·K) for B. Each applies to its fins and exposed base. Ignore radiation and contact resistance.',
    ['Find both effective areas and heat rates.','Determine the minimum h for B to equal A if its stated efficiency were unchanged.','Explain why the threshold is provisional. Identify an independent test of the installed choice.'],
    [t('A has effective area 0.012 − 0.001 + 10 × 0.85 × 0.003 = 0.0365 m² and transfers 35.77 W. B has effective area 0.012 − 0.0016 + 16 × 0.88 × 0.003 = 0.05264 m² and transfers 33.16 W.'),
     t('The equal-rate coefficient for B is 35.77/(35 × 0.05264) ≈ 19.41 W/(m²·K). The supplied 18 falls below it.'),
     t('A change in h also changes m and the efficiency. Compare steady base-to-air temperature rises under the same controlled electrical power, fan setting and interface. Recheck the airflow distribution before inferring a uniform coefficient.')]),
  readings:[reading("MIT Unified Engineering · 18.2 Heat Transfer From a Fin","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node128.html",'Recover the base heat rate by differentiating the excess temperature.'),reading("MIT Unified Engineering · 17.2 Combined Conduction and Convection","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node123.html",'Match a finned convection boundary to the solid feeding it.')]
} satisfies Week
