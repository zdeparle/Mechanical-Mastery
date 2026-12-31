import type {Bridge} from './author'
import {decide} from '../teaching'

const statics='https://engineeringstatics.org/'

export default [
  {
    id:'06-01',
    title:'Can one point load predict bending inside a loaded tray?',
    scene:'A simply supported tray spans 2.40 m. Its only load rises linearly from zero at the left to 300 N/m downward at the right. A calculation replaces it by one equivalent force. Does that give the correct midspan bending moment?',
    estimate:'The replacement force sits right of center. A cut at midspan still leaves some of the real load on the left piece.',
    steps:[
      'The triangle has area ½ × 2.40 × 300 = 360 N. Its center lies one third of the span from the heavy end. Moment balance gives 360/3 = 120 N at the left support.',
      'Cut at 1.20 m. The left triangle rises to 150 N/m and carries 90 N acting 0.40 m left of the cut.',
      'The sagging moment is 120 × 1.20 − 90 × 0.40 = 108 N·m.',
    ],
    check:'The replacement preserves the reactions but predicts 120 × 1.20 = 144 N·m here. It omits the smaller triangle’s 36 N·m contribution.',
    pivot:decide(
      'Move the cut from midspan toward the heavy end. Where does the real bending moment peak?',
      'About 1.39 m from the left.',
      'At the replacement force, 1.60 m from the left.',
      'Shear reaches zero when the left triangle carries 120 N. Its area grows with the square of distance x, so (x/2.40)² = 120/360. A genuine point force at 1.60 m would put the peak there.',
      'At midspan the first triangle carries 90 N. How much more load must the cut pass to cancel the left reaction?',
    ),
    source:{label:'Engineering Statics §7.8, triangular loads and equivalent forces',url:statics+'distributed-loads.html'},
    connection:'02-03',
  },
  {
    id:'06-02',
    title:'How much bending stiffness does an offset duct cost?',
    scene:'An extrusion measures 18 mm wide by 36 mm tall. A rectangular duct runs along it, centered horizontally, with width 12 mm and height 18 mm. The duct center moves from 18 to 24 mm above the base. Find the change in horizontal centroidal I for the same material.',
    estimate:'Removing material higher up should move the balance line down and cost more stiffness.',
    steps:[
      'The full rectangle has area 648 mm². Treat the 216 mm² passage as negative area. The new center height is (648 × 18 − 216 × 24)/(648 − 216) = 15 mm.',
      'Use bh³/12 + Ad² about this same line for both rectangles. The outer part gives 69,984 + 648 × 3² = 75,816 mm⁴.',
      'Subtract the passage contribution of 5,832 + 216 × 9² = 23,328 mm⁴. The net I is 52,488 mm⁴.',
    ],
    check:'A centered duct gives 64,152 mm⁴. Losing 11,664 mm⁴ costs about 18.2% of the original bending stiffness despite unchanged area.',
    pivot:decide(
      'Turn the offset extrusion upside down. What changes about the horizontal centroidal axis?',
      'Its height becomes 21 mm above the new base and I stays the same.',
      'Its height becomes 21 mm and I increases.',
      'Every area element changes sides at the same distance from the balance line. Squaring that distance erases the sign. I about the new bottom edge would increase because the centroid now sits farther above that edge.',
      'Compare the distance of each small piece from the centroid before and after the flip.',
    ),
    source:{label:'Engineering Statics §10.3, parallel axis theorem',url:statics+'parallel-axis-theorem-section.html'},
    connection:'05-01',
  },
  {
    id:'06-03',
    title:'Can the same support readings hide a change in sag?',
    scene:'A shelf test allows 0.75 mm of extra midspan sag from a 192 N payload. Compare a central point load with the same weight spread uniformly across the full 1.20 m span. Model a slender, simply supported shelf in linear elastic bending with constant EI = 7,200 N·m².',
    estimate:'Each support gains 96 N in either test. Spreading the weight puts some of it close to the supports, where it causes little bending.',
    steps:[
      'For a central force W, midspan sag is WL³/(48EI). Substitution gives 0.00096 m, or 0.96 mm. The concentrated load produces too much sag.',
      'The spread load has intensity W/L = 192 N / 1.20 m = 160 N/m. For uniform loading use 5WL³/(384EI) with W as total weight. The result is 0.60 mm, within the limit.',
    ],
    check:'The ratio is 5 × 48/384 = 5/8. Using 192 N as a load per meter would change the total weight.',
    pivot:decide(
      'Zero the gauge after spreading the 192 N. Add a 96 N point load at the center. How far below the bare shelf is the center now?',
      '1.08 mm',
      '0.48 mm',
      'Half the original point load adds 0.48 mm. That is what the reset gauge shows. Linear bending lets us add the 0.60 mm already present to recover the drop from the bare shelf.',
      'Which deflection was already present when the gauge was reset?',
    ),
    source:{label:'University of Illinois, Shi Lab, simple beams, cases 1 and 7',url:'https://www.shitaoshi.web.illinois.edu/resources/tools/01-simple-beams.html'},
    connection:'06-01',
  },
  {
    id:'06-04',
    title:'Which way will a post bow after one brace is fitted?',
    scene:'A straight, slender 2.40 m post has pinned ends and centered compression. Bending stiffness EI is 1.20 kN·m² for sideways bowing and 2.88 kN·m² for front-to-back bowing. An ideal brace at half height blocks sideways movement alone and permits rotation. Which elastic buckling mode occurs first?',
    estimate:'The weaker direction now has a shorter free length. Compare both directions before choosing the lower load.',
    steps:[
      'Use the Euler load π²EI/L² between lateral restraints. The brace holds the midpoint on the original centerline for sideways motion. The lowest admissible sideways mode has two half waves, each spanning 1.20 m.',
      'Sideways buckling requires π² × 1.20/1.20² ≈ 8.22 kN. Front-to-back bowing still uses 2.40 m and requires π² × 2.88/2.40² ≈ 4.93 kN.',
    ],
    check:'The front-to-back mode governs. The brace multiplies the sideways threshold by four, more than the stiffness ratio of 2.4. These are ideal instability loads.',
    pivot:decide(
      'Rotate the brace so it blocks only front-to-back motion. What happens to the first buckling load?',
      'It drops to about 2.06 kN.',
      'It stays at about 4.93 kN.',
      'The sideways mode can bow over the full 2.40 m again. Its threshold falls to one quarter of 8.22 kN. Keeping the original sideways restraint alone would preserve the 4.93 kN result.',
      'For each direction, can the midpoint now move away from the original straight line?',
    ),
    source:{label:'Jönköping University, Applied Mechanics §9.19, bracing and buckling modes',url:'https://mechanics.ju.se/SolidMechanics/Buckling.html'},
    connection:'06-02',
  },
] satisfies Bridge[]
