import figures from '../figures/thermo/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Heat engines, refrigerators and reversible limits',
  question:'A heat pump delivers four kilowatts of heat for one kilowatt of electricity. Has it violated energy conservation?',
  goals:['Distinguish thermal efficiency from coefficients of performance.','Derive reversible bounds using reservoir temperatures.','Reject an impossible performance claim even when its energy balance closes.'],
  needs:['Cyclic energy accounting.','Absolute temperature and signed heat transfers.'],workshop:'09-04',
  sections:[
    s('Label the useful output',
      t('A heat engine receives heat from a hot reservoir, delivers net work and rejects heat to a cold reservoir. A reservoir exchanges heat at essentially fixed temperature. Use positive magnitudes QH, QL and W for these arrows and draw their directions before subtracting.',String.raw`W_{\rm out}=Q_H-Q_L,\qquad \eta_{\rm th}=\frac{W_{\rm out}}{Q_H}=1-\frac{Q_L}{Q_H}`),
      t('The cyclic working fluid stores no net energy over a complete cycle. The same relations apply to steady average rates. A proposed engine with QL = 0 could pass the first law, but converting heat from one reservoir completely into cyclic work as the sole effect violates the second law.'),
      t('A reversible engine can be run backward, undoing its effects on both system and surroundings. Irreversible losses such as friction and heat transfer over a finite temperature difference prevent that exact reversal.')),
    s('Read the same machine from two rooms',
      t('A work-driven refrigerator removes QL from the cold space. A heat pump supplies QH to the warm space. In both cases work input makes up the difference. The service determines which heat rate appears in the numerator.',String.raw`{\rm COP}_R=\frac{Q_L}{W_{\rm in}},\qquad {\rm COP}_{HP}=\frac{Q_H}{W_{\rm in}}={\rm COP}_R+1`),
      t('A heating COP of four means three units of heat moved from the source join one unit of supplied work. The identity between the two COPs assumes the same device boundary with just these three interactions. Include pumps, defrost and backup heating if the claim concerns a complete installation.'),
      t('The second law rules out a cycle whose sole effect is heat transfer from a colder reservoir to a hotter one. A refrigerator can do this with a work input or another compensating interaction.')),
    s('Use the reversible case as a ceiling',
      t('In a reversible cycle exchanging heat with two reservoirs, the magnitudes satisfy QH/TH = QL/TL. On a reversible isothermal leg the entropy change of the working fluid is the signed heat divided by reservoir temperature. Neither reversible adiabatic leg changes entropy. Since the fluid returns to its initial state, the two isothermal changes must sum to zero. The two reversible adiabatic steps connect their temperatures.'),
      t('Substitute the ratio into the three performance definitions. Use absolute temperatures and TH greater than TL.',String.raw`\eta_{\rm rev}=1-\frac{T_L}{T_H},\quad {\rm COP}_{R,\rm rev}=\frac{T_L}{T_H-T_L},\quad {\rm COP}_{HP,\rm rev}=\frac{T_H}{T_H-T_L}`),
      t('A smaller temperature lift raises the ideal heat pump COP. Infinite COP as the lift approaches zero is a limiting ratio. Real equipment still needs finite temperature differences, heat exchanger area and power for auxiliaries at useful throughput.')),
    {title:'Where does the shaft power go in a combined plant?',steps:[
      {text:'A reversible engine takes 30 kW of heat from a 600 K source and rejects heat to a 300 K room. It exports 5 kW of shaft power. The rest drives a reversible heat pump between a 250 K store and the same room. Take all temperatures as fixed. Ignore transmission losses.'},
      {text:'The engine converts half its input to work. The other half already heats the room. Subtract the exported power before sizing the pump.',
        math:'\\dot W_e=30(1-300/600)=15\\ \\mathrm{kW},\\qquad \\dot W_p=15-5=10\\ \\mathrm{kW}'},
      {text:'The heat pump delivers 60 kW, of which 50 kW comes from the store. The room receives 75 kW from the two machines together.',
        math:'{\\rm COP}_{HP}=\\frac{300}{300-250}=6'},
      {text:'Draw one boundary around both machines. Incoming heat totals 30 + 50 kW. Outgoing transfers are 75 kW of heat and 5 kW of work. The 10 kW shaft transfer stays inside.'}
    ]}
  ],
  worked:[
    ex('Disprove a generator claim','A cyclic engine receives 100 kW from a 500 K source, produces 50 kW and rejects 50 kW to a 300 K sink. Check both laws.',[
      t('The energy rates add correctly. The claimed efficiency is 50/100 = 0.50.'),
      t('The reversible maximum is 1 − 300/500 = 0.40. At most 40 kW is possible with these reservoirs and only the stated interactions.')],
      'A balanced energy ledger is necessary and still leaves a performance limit to check.'),
    ex('Compute both COPs','A heat pump draws 1.5 kW and supplies 6.0 kW to a building. Find the source heat extraction and both performance ratios.',[
      t('Energy conservation gives 6.0 − 1.5 = 4.5 kW extracted from the source.'),
      t('Heating COP is 6.0/1.5 = 4. Cooling COP is 4.5/1.5 = 3.')],
      'The two ratios differ by exactly one for this shared boundary.'),
    ex('Find the smallest possible input','A refrigerator must remove 8 kW at 260 K and reject heat at 300 K. Find the reversible work input.',[
      t('For each unit of cooling the reversible refrigerator rejects 300/260 units of heat. The difference must enter as work. Thus the ideal COP is 1/(300/260 − 1) = 260/(300 − 260) = 6.50.'),
      t('The minimum input is 8/6.50 = 1.231 kW. The hot reservoir receives 9.231 kW.')],
      'Raising the rejection temperature increases the ideal input for the same duty.')
  ],
  practice:[
    num('An engine cycle receives 540 kJ and rejects 360 kJ. Find thermal efficiency as a percentage.','Thermal efficiency','%',100/3,.01,'Use net work divided by heat received.',[
      t('Net work is 180 kJ. Divide by 540 and multiply by 100 to get 33.33%.')],
      'The rejected share accounts for the other two thirds.'),
    num('A refrigerator removes 2.40 kW from a cold box and takes 0.80 kW of work. Find its refrigeration COP.','Cooling COP','',3,.005,'Choose heat removed as the useful quantity.',[
      t('Divide 2.40 by 0.80 to obtain 3.00.')],
      'The heating COP for the same cycle would be 4.',[[4,'That ratio uses the heat delivered to the warm room.']]),
    num('An ideal reversible refrigerator runs between 270 and 310 K. Find its cooling COP.','Reversible cooling COP','',6.75,.005,'Divide cold absolute temperature by the temperature lift.',[
      t('The lift is 40 K. The ratio 270/40 is 6.75.')],
      'Using 310 K in the numerator gives the heating ratio.'),
    decide('A cyclic heat engine exchanges heat only with reservoirs at 600 and 300 K. It receives 80 kW, produces 48 kW and rejects 32 kW. Which conclusion follows?',[
      ['Both laws are satisfied because 48 + 32 = 80.','The reservoir temperatures impose a second test.'],['The second law fails because 60% exceeds the ceiling.','The claim is 60% efficient while the ceiling is 50%.'],['The first law fails because some heat is rejected.','Rejected heat belongs on the outgoing side of the balance.']],1,'Calculate the maximum possible output from 80 kW.',[
      t('At best, 80(1 − 300/600) = 40 kW could be delivered. The reported output exceeds that by 8 kW.')],
      'Check for omitted inputs or incorrect reservoir temperatures.')
  ],
  assignment:assignment('Read the small print on a heat pump','A heat pump supplies 9.0 kW to a 300 K reservoir while extracting heat from a 270 K reservoir. Its compressor consumes 2.0 kW. A separate external fan consumes 0.40 kW and dissipates its energy outside the useful heated space. Ignore other interactions. Compare the machine and installation boundaries.',
    ['Find the machine heating COP and evaporator heat input.','Calculate delivered heating per total electrical input and the reversible bound between the reservoirs.','Repeat the reversible comparison for a 250 K source. Can the measured compressor input be asserted to stay fixed?'],
    [t('The machine COP is 9/2 = 4.5 and the source contributes 7.0 kW. The fan rejects 0.40 kW outside the heated space. For the whole installation the incoming 7.0 kW from the source plus 2.40 kW of electricity balances 9.0 kW of delivered heat and 0.40 kW of rejected fan heat.'),
     t('The installation delivers 9/2.4 = 3.75 units of useful heat per unit of electricity. The reversible two-reservoir heating COP is 300/(300 − 270) = 10. At least 0.90 kW would be required for 9 kW of heat in the ideal cycle.'),
     t('At 250 K the ceiling drops to 300/50 = 6. The corresponding ideal minimum work rises to 1.5 kW. For the 250 K source a 2.0 kW input with 9.0 kW delivered would give COP 4.5, below the reversible bound of 6. This passes the two-reservoir consistency check. It cannot establish that this particular machine can deliver the same output at that input. Obtain the operating map at the new conditions.')]),
  readings:[reading("Engineering thermodynamics · 6.1 Heat engine","https://pressbooks.bccampus.ca/thermo1/chapter/6-1-heat-engine/",'Write a cycle balance using heat magnitudes and arrow directions.'),reading("Engineering thermodynamics · 6.2 Refrigerator and heat pump","https://pressbooks.bccampus.ca/thermo1/chapter/6-2-refrigerator-and-heat-pump/",'Decide which side supplies the service in each COP definition.'),reading("Engineering thermodynamics · 6.4 Carnot cycles","https://pressbooks.bccampus.ca/thermo1/chapter/6-4-carnot-cycles/",'Identify the four legs of a reversible Carnot cycle.')]
} satisfies Week
