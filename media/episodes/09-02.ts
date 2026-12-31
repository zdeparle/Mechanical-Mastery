import { strokeCuts } from '../art/film-cylinder'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const cool={process:0,ratio:2}
const level={...cool,process:1}
const insulated={...cool,process:2}
const compression={...cool,ratio:.6}
const episode:Episode={
  illustrations:strokeCuts,
  id:'09-02',title:'One piston stroke, three amounts of work',poster:[0,.6],
  checks:[
    {set:cool,t:0,expect:{work:0,pressure:103.9307827,volume:1.2,temperature:300}},
    {set:cool,expect:{work:86.44719482,heat:86.44719482,stored:0,temperature:300}},
    {set:level,expect:{work:124.7169393,temperature:600,heat:436.5092875,stored:311.7923482}},
    {set:insulated,expect:{work:75.49793446,temperature:300*2**(-.4),stored:-75.49793446,heat:0}},
    {set:compression,expect:{work:-63.7086083,heat:-63.7086083}},
    {set:{...level,ratio:1},expect:{heat:0,stored:0,work:0}},
  ],
  scenes:[
    {
      title:'Three strokes of equal length',
      description:'A sealed charge of 0.050 mol of ideal gas starts at 300 K and 1.20 L. Three slow piston motions double the volume. One fixes temperature, one fixes pressure and one prevents heat exchange.',
      shots:[machine(0,cool),machine(2,level),machine(3,insulated)],
      lines:[
        'Pull the piston through the same stroke three times.',
        'Reset the gas to the same state before each run.',
        'Hold temperature steady on the first run and pressure steady on the second.',
        'For the last run, insulate the cylinder and let it expand reversibly.',
        'Which path keeps the highest pressure after the piston starts moving?',
      ],decision:ask('predict','Which path delivers the greatest expansion work for the same increase in volume? Explain using pressure.',insulated),
    },
    {
      title:'A narrow strip of work',
      description:'Gas force on a frictionless piston equals absolute pressure times face area. Face area times a small outward displacement is the volume increase. Work by the gas is positive in expansion.',
      shots:[diagram(0,cool,0,.25),detail(2,'strip',cool),trace(4,0,cool,true,[0])],
      lines:[
        'Focus on a short step of the piston.',
        'Multiply the gas pressure by the piston area to find the outward force.',
        'Multiply again by the small distance moved.',
        'Area times distance gives the increase in volume.',
        'On a pressure against volume plot, each thin strip represents work by the gas.',
        'Assume a sealed charge of ideal gas and a slow stroke.',
        'All three paths begin at the same pressure. Compare them at equal volumes.',
      ],
    },
    {
      title:'The rectangle',
      description:'At constant pressure the graph forms a rectangle 103.93 kPa high and 1.20 L wide. A kilopascal times a liter is one joule. Sealed mass and constant pressure require heating as volume grows.',
      shots:[trace(0,0,level,true,[1]),diagram(3,level,0,1)],
      lines:[
        'At constant pressure the strips all have the same height.',
        say('Multiply about 104 kPa by the 1.20 liter change.', 'Multiply about a hundred and four kilopascals by the one point two liter change.'),
        'A kilopascal times a liter gives one joule.',
        'How much work do you get?',
        'What must happen to the absolute temperature as the sealed gas doubles in volume?',
      ],decision:ask('calculate','Find the constant-pressure work and final temperature, starting at 300 K. The amount of gas is fixed.',level,'diagram'),
    },
    {
      title:'The temperature held fixed',
      description:'Constant pressure gives 124.72 J and a final temperature of 600 K. At fixed temperature the pressure is inversely proportional to volume, so the smaller area is nRT ln 2 or 86.45 J.',
      shots:[diagram(0,level,1,1),detail(2,'logarithm',cool),trace(4,1,cool)],
      lines:[
        say('The rectangle gives about 125 joules.', 'The rectangle gives about a hundred and twenty five joules.'),
        say('Temperature doubles to 600 kelvin.', 'Temperature doubles to six hundred kelvin.'),
        'Hold temperature fixed instead and pressure falls as volume grows.',
        'Integrating one over volume gives the natural logarithm of the volume ratio.',
        say('Multiply that by the initial pressure and volume. We get about 86 joules.', 'Multiply that by the initial pressure and volume. We get about eighty six joules.'),
        'Heat enters throughout to keep the temperature steady.',
      ],
    },
    {
      title:'No heat enters',
      description:'For a reversible adiabatic expansion the gas supplies the work from stored energy. With heat capacity ratio 1.4 its temperature falls to 227.36 K. It delivers 75.50 J.',
      shots:[detail(0,'insulated',insulated),trace(2,1,insulated),trace(4,0,insulated,false,[0,1,2])],
      lines:[
        'Finally, insulate the cylinder and let it expand reversibly.',
        'The work has to come from the gas’s internal energy.',
        'Its temperature falls. Its pressure drops faster than in the constant temperature run.',
        say('We get about 75.5 joules, the smallest area.', 'We get about seventy five point five joules, the smallest area.'),
        'Equal piston travel gave us three different amounts of work.',
      ],
    },
    {
      title:'Reverse the stroke',
      description:'Isothermal compression to 60% of the original volume gives −63.71 J of work by the gas. A free expansion into a vacuum would require a different analysis.',
      shots:[machine(0,compression),trace(2,1,compression),diagram(3,compression,1,1),detail(4,'vacuum',compression)],
      lines:[
        'Reverse the motion and compress the gas at constant temperature.',
        'Volume decreases, so work by the gas changes sign.',
        'The surroundings now supply the work.',
        'Our curves assume a slowly moving piston and a well defined gas pressure.',
        'Would they describe a sudden release into an empty chamber?',
        'A free expansion into a vacuum does no work against an outside pressure.',
      ],
    },
  ],
}
export default episode
