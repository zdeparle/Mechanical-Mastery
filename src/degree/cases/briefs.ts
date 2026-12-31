import type {Part} from './types'

// Start each paragraph where the apparatus, observations or constraints change.
// Keep the issued wording intact so that a saved attempt can always be compared.
const cuts:Record<string,[number[],number[]]>={
  '95920be6c05d':[[142,275],[178]], // calc2/07
  '4ba630ab1b6c':[[109],[91]], // calc2/14
  '155d6fa2c24a':[[170,362],[151]], // physics1/07
  '5b593ae7142f':[[168,388],[221]], // physics1/14
  '8753689608a9':[[214],[157]], // computing/07
  '6bbc05603ffc':[[226,338],[112]], // computing/14
  '263e6dc6dda4':[[233,390,489],[217]], // graphics/07
  '20572dec5358':[[242,406],[125]], // graphics/14
  '95b3d1c27e00':[[195,348],[187]], // calc3/07
  'a236fdac9e84':[[275],[134]], // calc3/14
  '7ada18618520':[[173,333],[161]], // linear/07
  '7435a2899cf9':[[164],[165]], // linear/14
  '62a8cefb1985':[[233,423,583],[152]], // chemistry/07
  '93b0d9e9004d':[[231,414],[122,241]], // chemistry/14
  'b6984acfb2bf':[[148,309],[168]], // statics/07
  '4e3671620117':[[134,375,459],[206]], // statics/14
  '65a8e76e72f8':[[193,481],[184]], // diffeq/07
  '90b14a861848':[[161,390],[256]], // diffeq/14
  '9a447a768b85':[[225,399],[200]], // physics2/07
  'fbe6ed6a9c35':[[223,395,493],[189]], // physics2/14
  '60fd703e7a81':[[184,268,474,589],[223]], // solids/07
  '94469ada4290':[[192,437,614],[157]], // solids/14
  '3ebfdd0839ee':[[196,385,512],[131]], // materials/07
  '6c2458259734':[[170,403,547],[213]], // materials/14
  '0dab454aebf9':[[210,367,509],[196]], // dynamics/07
  'acbfa73f935b':[[199,405,554],[189]], // dynamics/14
  '28b9bd9d843c':[[225,452],[236]], // thermo/07
  '6c8090a74b96':[[239,454],[171]], // thermo/14
  'fa928aba5774':[[158,384],[188]], // numerical/07
  '8e39f905e4a7':[[227,376],[156]], // numerical/14
  'b5bc10720ca1':[[280,358,503],[177]], // circuits/07
  '8366ddfed9e7':[[201,452],[145]], // circuits/14
  'dc13ec807ef6':[[213,377,544],[263]], // statistics/07
  'f19c3bc993be':[[145,301,476,654],[182,412]], // statistics/14
  'a8d2dc331e1c':[[276,432,590],[243]], // fluids/07
  'd75bfd573a74':[[258,454],[165]], // fluids/14
  '8106a952a3d4':[[276,472],[166]], // mechanisms/07
  '7ec0782d99f6':[[171,392,594],[103]], // mechanisms/14
  'bb8faa57d2dc':[[221,403,606],[166]], // measure/07
  'cd59d2c79c64':[[240,456,661],[270,422]], // measure/14
  '25651bb00326':[[216,453],[123]], // manufacture/07
  '539a70a8d6ae':[[158,381,540],[233]], // manufacture/14
  'f2a6373fa763':[[261,400],[88]], // heat/07
  '833b4c49e63f':[[235,475],[175]], // heat/14
  'd450ff6af1aa':[[271,502],[132]], // vibrations/07
  '8ecf7d50689d':[[250,387],[225]], // vibrations/14
  'd4ffca591b09':[[220,399,528],[209]], // controls/07
  'd150ba0404e6':[[204,414],[181]], // controls/14
  'ccc37ced1383':[[188,377,527,695],[162]], // machine/07
  '503e50491020':[[231,402,636],[154]], // machine/14
  'f69338e8d915':[[237,392],[146]], // fea/07
  '2bbfe8ea3ff4':[[254],[125]], // fea/14
  '3c7acfe5287a':[[292,477],[137]], // mechatronics/07
  '842d7aebbb24':[[114,328],[113]], // mechatronics/14
  '33eba4b1ab8e':[[204,380,563],[]], // energy/07
  '713cd2e338ba':[[249,506],[123]], // energy/14
  '5089ea5bb220':[[142,379],[152]], // practice/07
  '87cd60974ff9':[[147,450],[152]], // practice/14
  '17bd87391756':[[184,412,527],[185]], // capstone1/07
  'cdf16ceadcf6':[[168,298,513],[176]], // capstone1/14
  '76e9b2af5b1a':[[170,384],[150]], // robotics/07
  '175b6dfb9a70':[[266,422],[128,310]], // robotics/14
  '568e0072516e':[[263,392],[142]], // aero/07
  '0ff8bea60114':[[302],[166]], // aero/14
  '4e81c6f09d34':[[195,296,473],[139]], // fracture/07
  'cebbdb09b486':[[243,475,603],[166]], // fracture/14
  '7d3d0362683f':[[240,392,561],[143,335]], // capstone2/07
  '855d9b60f65e':[[259,500],[145]], // capstone2/14
}

export function caseParagraphs(edition:string,part:Part,brief:string){
  const breaks=cuts[edition]?.[part==='main'?0:1]
  if(!breaks?.length||breaks.some(n=>brief[n]!==' '))return [brief]
  return [0,...breaks.map(n=>n+1)].map((start,i)=>brief.slice(start,breaks[i]))
}
