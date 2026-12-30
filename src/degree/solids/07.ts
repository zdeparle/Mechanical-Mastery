import figures from '../figures/solids/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Transverse shear and shear flow',
  question:'If two pieces are to bend as one beam, how much force must each connector transfer?',
  goals:['Derive longitudinal shear flow from the changing axial force in part of a beam.','Distinguish a flow per unit length from stress at a cut and force in a connector.','Locate high shear in a web and choose a fastener pitch under an explicit load-sharing assumption.'],
  needs:['Shear and bending moment diagrams','First and second moments of area','Elastic flexure about a principal axis'],
  onPaper: {
    after: 'Recover stress where the material is',
    title: 'Shear across a flange seam',
    ask: 'What happens to shear flow and width-averaged stress where a 50 mm flange meets a 5 mm web? In a fully bonded beam of one material the isolated top flange has area 500 mm² and centroid 30 mm above the neutral axis. Take I = 1.5 × 10⁶ mm⁴, shear magnitude 3 kN and elementary beam theory.',
    steps: [
      {
        text: 'Move a horizontal cut toward the junction from each side. The extra sliver of web below the seam contributes vanishing area in the limit. Both cuts therefore approach the same first moment.',
        math: 'Q=(500)(30)=15{,}000\\ \\mathrm{mm^3}',
      },
      {
        text: 'The transferred force per unit beam length is continuous in this model.',
        math: '|q|=\\frac{|V|Q}{I}=\\frac{3000(15{,}000)}{1.5\\times10^6}=30\\ \\mathrm{N/mm}',
      },
      {
        text: 'Use the local width on each side. The narrower web carries the same flow across one tenth of the width.',
        math: '\\begin{aligned}|\\bar\\tau_f|&=\\frac{30}{50}=0.60\\ \\mathrm{MPa}\\\\|\\bar\\tau_w|&=\\frac{30}{5}=6.0\\ \\mathrm{MPa}\\end{aligned}',
      },
    ],
    verify:
      'Over 10 mm of beam length, either average predicts 300 N transferred. This change in width averages cannot establish the pointwise stress at the corner.',
  },
  sections:[
    {title:'Isolate one layer over a short length',steps:[
      {text:'Take a homogeneous prismatic beam and mark a horizontal cut. Above it is an area A′. Use y from the neutral axis, positive upward. Integrating the axial bending stress over just that area gives a horizontal force, even though the whole cross section has zero net axial force.',math:String.raw`Q=\int_{A'}y\,dA=A'\bar y,\qquad N'=-\frac{M Q}{I}`},
      {text:'At a neighboring station the moment has changed. Some force along the cut must balance the change in N′. With dM/dx = V, divide by the short length and take the limit. The result is shear flow q. For example, take V and Q positive. The upper layer is more strongly compressed on the right face of the short slice than on its left. The web must pull the layer to the right along their interface. The upper layer pulls the web to the left.',math:String.raw`|q|=\left|\frac{dN'}{dx}\right|=\frac{|VQ|}{I}`},
      {text:'Here Q uses only the part whose axial force you are tracking. I uses the whole section. Choosing the complementary part reverses the signed first moment and the traction on its face, preserving the magnitude.'},
    ]},
    {title:'Which way does the web pull the flange?',steps:[
      {text:'Consider the upper flange of a homogeneous beam. Write N′ for its axial resultant, positive in tension, and Q for its positive first moment. Over 150 mm the positive bending moment drops uniformly from 600 to 300 N·m. Let Q = 16000 mm³ and I = 3.20 × 10⁶ mm⁴.'},
      {text:'Since N′ = −MQ/I, the flange force changes from −3000 to −1500 N. Compression has eased. Its signed change per length is +10 N/mm. Does that mean the web pushes this piece to the right?'},
      {text:'On the short piece the left cut contributes −N′ at the left station, while the right cut contributes +N′ at the right station. Together they push 1500 N to the right. With no other axial loading the web must act to the left.',
        math:'q_{\\rm web\\ on\\ flange}=-\\frac{\\Delta N\'}{\\Delta x}=-10\\,\\mathrm{N/mm}'},
      {text:'The shear here is V = ΔM/Δx = −2000 N, so VQ/I agrees with the rightward-positive web traction. If a transfer record instead counts an increase in the tensile flange force as positive, its reported rate is +10 N/mm.'},
      {text:'Label the body and positive arrow before integrating a signed flow. Either description gives the same 1500 N transfer magnitude over this interval.'}
    ]},
    {title:'Recover stress where the material is',steps:[
      {text:'At a cut through width b the average longitudinal shear stress there is q/b. Moment equilibrium of a small material element gives a complementary shear stress on the transverse face. Within elementary beam theory the two magnitudes agree.',math:String.raw`|\tau|=\frac{|VQ|}{I b}`},
      {text:'For a rectangle of width b and depth h, the strip above height y has area b(h/2 − y). Its centroid lies halfway between y and h/2. Substitution gives a parabola with maximum at the neutral axis.',math:String.raw`Q(y)=\frac b2\left(\frac{h^2}4-y^2\right),\qquad |\tau(y)|=\frac{3|V|}{2bh}\left(1-\frac{4y^2}{h^2}\right)`},
      {text:'At a broad flange joined to a narrow web, nearly the same shear flow has to pass through much less width just inside the web. The elementary result is a width average. A junction corner or a concentrated load can have a more complicated local stress field.'},
    ]},
    {title:'Allocate a tributary length to a connector',steps:[
      {text:'A continuous bond must transfer q along a seam. For connectors distributed at pitch s, integrate that flow across a pitch. With nearly constant flow and m identical rows at the same interface sharing equally, the force per connector follows directly.',math:String.raw`F_{\rm row}=\frac{1}{m}\int_{x}^{x+s}q(\xi)\,d\xi\approx\frac{qs}{m}`},
      {text:'Two rows across the same seam might share the flow. The bottom seam of a symmetric I section is a different interface with its own flow. Count only the rows that can transfer the axial force of the part isolated.'},
      {text:'This model assumes small slip so full-section flexure is a useful approximation. Check spacing, bearing and local failure separately. If a seam lies in a region of constant moment, the ongoing flow can vanish while a large axial force remains in each layer.'},
    ]},
  ],
  worked:[
    {title:'Check a rectangular timber model',prompt:'A homogeneous rectangular beam is 50 mm wide and 120 mm deep. At one section |V| = 8 kN. Compare the peak shear stress with the stress 30 mm above the neutral axis.',steps:[
      {text:'The average over the whole area is 8000/6000 = 1.333 MPa. The peak is 1.5 times this value, or 2.00 MPa.'},
      {text:'At y = 30 mm the distance is half the extreme distance. The parabolic multiplier is 1 − 0.5² = 0.75, giving 1.50 MPa.'},
    ],check:'The shear stress drops to zero at the free top face. Integrating the parabola over the area recovers 8 kN.'},
    {title:'Integrate a changing flow',prompt:'A seam has shear flow decreasing linearly from 52 to 28 N/mm across an 80 mm interval. Two parallel connector rows share the interval equally. Estimate the force allocated to one connector per row.',steps:[
      {text:'The average flow over the interval is 40 N/mm. Multiply by 80 mm to find a net transfer of 3200 N.'},
      {text:'Equal sharing gives 1600 N per connector. Using 52 N/mm over the entire interval would instead give an upper estimate of 2080 N each.'},
    ],check:'Dividing the peak flow by the row count still has units of N/mm. A tributary length is necessary to find force.'},
    {
      title:"How much of a round bar exceeds the shear screen?",
      prompt:"A solid circular beam has radius R = 20 mm and carries vertical shear 6π kN. Use the elementary horizontal-strip estimate VQ/(Ib) for the mean vertical shear stress across each chord. An illustrative screen flags strip averages above 18 MPa. Derive the profile and identify the flagged heights y measured from the centroid. Ignore concentrated-load regions.",
      steps:[
        {text:"Take the first moment of the area above the cut. At height z the chord width is twice the half-width of the circle.",math:"Q(y)=\\int_y^R 2z\\sqrt{R^2-z^2}\\,dz=\\tfrac23(R^2-y^2)^{3/2}"},
        {text:"Divide by the local width before setting y near the boundary. Both Q and b approach zero there. Use the area moment about a diameter.",math:"b=2\\sqrt{R^2-y^2},\\quad I=\\pi R^4/4,\\quad \\tau(y)=\\frac{4V}{3\\pi R^2}\\left(1-\\frac{y^2}{R^2}\\right)"},
        {text:"The area average is 15 MPa. The center strip reaches 20 MPa. Solving 20(1 − y²/400) > 18 gives |y| < √40 mm, about 6.325 mm on either side of the center."},
        {text:"The profile estimates a width average. The variation of shear traction along any one chord would require a more detailed stress solution."},
      ],
      check:"Integrating the profile over the disk gives 20(A − I/R²) in newtons. For disk area A, I/R² = A/4 and the result is 15A = 6000π N, exactly the applied shear.",
    },
  ],
  practice:[
    {kind:'number',prompt:'An isolated flange has area 480 mm². Its centroid is 35 mm above the neutral axis. The full section has I = 2.10 × 10⁶ mm⁴. Find the interface flow magnitude at V = −7500 N.',label:'Shear flow',unit:'N/mm',value:60,abs:.03,
      hint:'Compute the first moment of the whole isolated flange about the beam neutral axis.',slips:[{value:-60,feedback:'The sign would require an oriented face. The requested quantity is the magnitude.'}],
      solution:[{text:'The first moment is 480(35) = 16800 mm³.'},{text:'Multiply by 7500 N and divide by the full I. The transfer is 60.0 N/mm.'}],check:'The dimensions reduce to a force per length before any seam width enters.'},
    {kind:'number',prompt:'At a cut through a single 6 mm thick web the calculated shear flow is 84 N/mm. Find the mean shear stress across this width.',label:'Mean stress',unit:'MPa',value:14,abs:.01,
      hint:'A strip one millimeter long has area equal to that length times the web thickness.',slips:[{value:504,feedback:'Multiplying flow by width gives a force. Divide by width to recover stress.'}],
      solution:[{text:'A 1 mm length transfers 84 N over a 6 mm² surface.'},{text:'The stress is 84/6 = 14.0 N/mm², or 14.0 MPa.'}],check:'At fixed flow a thicker web would reduce the mean stress.'},
    {kind:'number',prompt:'Two rows of equally loaded connectors transfer a constant 72 N/mm across one interface. Each connector has an illustrative force limit of 1.8 kN. Find the largest continuous pitch allowed by transfer alone.',label:'Maximum pitch',unit:'mm',value:50,abs:0,context:'length limit',
      hint:'Write the force transferred across one pitch and set it equal to the capacity of both rows.',slips:[{value:25,feedback:'This would fit one row carrying the entire interface flow. Both rows contribute here.'}],
      solution:[{text:'At a given pitch s the two connectors together carry 72s N.'},{text:'Equate this to 3600 N. The maximum pitch is 50 mm.'}],check:'Using a closer spacing reduces the force allocated to each connector.'},
    {kind:'choice',prompt:'A uniform beam of two fully bonded layers carries a constant nonzero pure bending moment. Far from the ends, what does elementary theory predict for the top layer and the bond?',
      options:[{text:'Zero axial force and zero shear flow.',feedback:'The top layer still carries axial compression or tension under bending.'},{text:'Varying axial force and nonzero shear flow.',feedback:'A changing axial resultant would require a moment gradient or a change of section.'},{text:'Constant nonzero axial force and zero shear flow.',feedback:'Transfer is needed where axial force changes. The stress profile here repeats at successive stations.'}],correct:2,
      hint:'Relate shear flow to the derivative of the layer force.',
      solution:[{text:'The top layer has a constant nonzero axial force. For one material it is −MQ/I. For different elastic moduli use the transformed Q and I about the elastic neutral axis.'},{text:'Its derivative is zero, so no longitudinal transfer is required within this segment.'}],check:'Entry and exit regions can still need substantial transfer to establish the layer force.'},
  ],
  assignment:{title:'Detail a built-up beam',brief:'A symmetric I beam of one material has two flanges 60 mm wide by 10 mm thick and a centered web 10 mm wide by 80 mm high between them. In a constant-shear region |V| = 9.0 kN. Each flange is joined to the web by two equal rows of ideal connectors with an illustrative limit of 2.0 kN per connector. Available pitches are 35, 40, 45 and 50 mm. Assume full composite action and ignore holes.',
    deliverables:['Compute I and the first moments at one flange seam and the neutral axis.','Find the flow per seam, the mean shear stress just inside the web and the web stress at the neutral axis.','Choose the largest listed pitch that passes. Repeat the connector check with one row ineffective and identify an assumption that now deserves review.'],
    review:[
      {text:'Each flange contributes 5000 + 600(45²) mm⁴ and the web contributes 10(80³)/12. The total is 2.867 × 10⁶ mm⁴. For the top seam Q = 600(45) = 27000 mm³. At mid-depth include the upper half of the web as well. Its first moment is 10(40)(20) = 8000 mm³, giving 35000 mm³ in total.'},
      {text:'Each seam transfers 84.77 N/mm. Inside the web the mean shear there is 8.48 MPa, rising to 10.99 MPa at mid-depth.'},
      {text:'At each seam the two connectors per pitch carry q times the pitch between them. Thus s ≤ 2(2000)/q, about 47.19 mm. The rows on the opposite flange transfer a separate flow. Select 45 mm for about 1.907 kN per connector. One row at that pitch would face about 3.815 kN under the same assumed flow.'},
      {text:'Even 35 mm exceeds the single-row bound of 23.59 mm. Slip or eccentric transfer could also invalidate the original full-interaction model.'},
    ]},
  readings:[
    {title:'University of Illinois, transverse shear and built-up members',url:'https://mechref.engr.illinois.edu/sol/transverse.html',lookFor:'Locate the area used in Q and distinguish separate seams from rows sharing one seam.'},
    {title:'MIT 3.11, stresses in beams',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bstress/',lookFor:'Check how a longitudinal force imbalance generates shear in a beam.'},
  ],
} satisfies Week
