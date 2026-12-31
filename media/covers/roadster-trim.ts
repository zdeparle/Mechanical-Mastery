import { blend, ink, ivory, limit, paper, rectangle, roundrect, sample, shade, type XY } from './rail-engrave'
import { orange, origin, oval, oxide, spacing, vermilion, type RoadPen } from './roadster-pen'
import { coverPath, lampStay, seatPath, tankPath } from './roadster-profile'
import { course } from './roadster-tube'

const rust='#651E12'
const scarlet='#D73815'

function filler(b:RoadPen){
  b.fill(oval([663.7,146.22],18.76,3.45),ink,1.12)
  b.fill(roundrect(origin,645.91,138.53,35.83,6.11,1.86),paper,1.34)
  b.fill(oval([663.8,138.78],17.74,2.14),ivory,1.26)
  b.tip([653.23,139.17],[676,138.61],.57)
  b.fill(rectangle(origin,661.51,137.47,4.17,1.71,.77),shade,.63)
  b.edge([647.1,142.81],[680.61,142.81],.62)
  for(let i=0;i<18;i++){
    const x=647.41+1.82*i
    b.tip([x,140.11],[x+.54,144.43],.64+.33*Math.cos(.43*i))
  }
}

function tank(b:RoadPen){
  filler(b)
  b.shape(tankPath,vermilion,2.02)
  const rnd=spacing(581)
  b.clipped(tankPath,()=>{
    // The pressed edge and its inward return around the lower seam.
    b.shape('M580 183 C584 210 592 217 620 217 C687 217 758 216 784 221 L785 211 L790 210 L789 230 L579 230 Z',rust,0)
    b.shape('M582 183 Q583 215 617 216 C680 216 759 214 783 220 L778 224 L674 221 L589 222 Z',oxide,0)
    b.shape('M582 191 Q582 180 590 169 Q598 161 614 155 L607 171 Q586 194 607 212 Q589 208 582 191 Z',scarlet,0)
    // A rolled shoulder. The light area is reserved paper, interrupted
    // by punctures of vermilion as the surface curves away from it.
    b.shape('M592 176 C612 149 661 151 690 154 C731 156 757 164 771 179 C744 163 711 160 681 163 C654 164 641 182 637 194 Q626 189 612 185 Q593 193 597 202 Q585 195 592 176 Z',ivory,0)
    b.shape('M634 156.2 Q659 153.8 698 157.37 Q675 155.83 652 156.62 Q645 156.76 634 156.2 Z',orange,0)
    b.shape('M641 209 Q635 190 654 175 C672 156 714 160 748 172 Q776 184 781 214 L661 214 Z',orange,0)
    for(let j=0;j<12;j++){
      const y=157.58+j*1.81
      const shift=j%2?.81:0
      for(let i=0;i<58;i++){
        const x=592.6+i*1.91+shift
        const h=limit((x-596)/31),fall=limit((690-x)/32)
        const f=limit((y-161.36+1.3*Math.cos(x*.14))*.08+.21)
        if(rnd()<f*.88) b.mark([x+.38*rnd(),y+.34*rnd()],.18+f*(.21+.31*rnd())*(1.29-.29*h),scarlet)
        if(rnd()<.38-.13*fall)b.mark([x+.62,y+.62*rnd()],.2+.26*rnd(),ivory)
      }
    }
    // Long curved cuts around the rolled leading end of the tank.
    const flank='M588 186 Q602 166 648 166 L681 162 Q636 173 643.8 213 L614 213 Q587 212 588 186Z'
    b.clipped(flank,()=>{
      for(let i=0;i<35;i++){
        const a=i/34
        const line=sample(39,t=>[
          588+67*a+17*(1-t)**2-7*Math.sin(t*Math.PI)+5.8*t*t,
          163.5+51*t-1.61*a,
        ])
        b.line(line,1.46+rnd()*.46,ivory)
        const span=Math.floor(12+3.48*Math.sin(a*5.88)+3.3*rnd())
        const end=39-Math.round(1.31*rnd())
        b.line(line.slice(span,end),.86+Math.sin(a*3)*.42,vermilion)
        for(let k=span-9;k<=span+1;k++){
          if(k>0&&rnd()<.88){
            const t=(k-span+9)/10
            b.mark(line[k],.14+.49*t+.12*rnd(),scarlet)
          }
        }
        for(let k=2;k<=15;k++)if(rnd()<.58)b.mark([line[k][0]+.84,line[k][1]+rnd()],.21+.12*rnd(),scarlet)
        if(i>28)b.line(line.slice(26,36),.79,ivory)
      }
    })
    // Punched shadows on the broad convex side. Follow the reflected
    // sweep of the shoulder rather than a rectangular halftone screen.
    const knee='M647 211 Q638 188 659 174 C678 159 712 160 747 171 Q779 183 781 216 Q712 213 647 211 Z'
    b.clipped(knee,()=>{
      b.shape(knee,vermilion,0)
      for(let i=0;i<74;i++){
        const x=644+i*1.94
        const u=i/73
        for(let k=0;k<32;k++){
          const v=k/31
          const a=x+7.4*v*v-3.4*Math.sin(v*2.79)+.63*(k%2)
          const h=160+k*1.76+4.53*(u-.34)**2+1.17*Math.sin(3*u)
          const black=limit(.58+.36*v+.29*Math.sin(u*2.44+.56))
          if(rnd()<black){
            const p:XY=[a+.36*rnd(),h+.38*rnd()]
            b.tip(p,[p[0]+.57+.73*rnd(),p[1]-.84-1.1*rnd()],.48+.54*black,rnd()>.3?rust:oxide)
          }
          if(rnd()<.24)b.mark([a-.14,h+.52],.11+.22*rnd(),ivory)
        }
      }
      b.stroke('M647 192 C662 161 704 161 754 175',.59,oxide)
      b.stroke('M647 201 Q644 188 658 180',.78,oxide)
    })
    b.stroke('M643.64 212 Q635 191 656.8 174 C674 159.7 719 158.2 755 175',1.43,ivory)
    b.stroke('M646.4 212 Q637 191 661 173.4',.72,paper)
    b.stroke('M592 181 Q587.3 197 600 206 Q607 212 626 212 Q759 211 776.7 216',.88,ivory)
    b.stroke('M589 179 Q583 203 603 211 C614 216 665 214 691 214 L775 217',1.05,ivory)
    b.stroke('M586.7 180 Q581 198 594.6 211 Q602 217 626.3 217 L777 220',.72,rust)
    for(let i=0;i<87;i++){
      const x=598+2.09*i
      b.tip([x,217.13],[x-.17,219.87+.89*rnd()],.55+.16*rnd(),rust)
      if(rnd()<.73)b.mark([x,216.26+.34*rnd()],.28,ivory)
    }
    // Pinstripe and the sliver of reflected sky parallel to the seam.
    b.stroke('M585 178 C596 150 642 148.4 675 148.83 C742 150 779 166 783.17 201 Q785 221.52 777.7 220.35',1.13,ivory)
    b.stroke('M590 173 Q614.5 148 675 151 C716 152 754 160 773 180',.79,paper)
    b.stroke('M608 164 Q618 153 660 153',.64,scarlet)
    b.stroke('M671 154 Q728 154 760 172',.72,scarlet)
    for(let n=0;n<51;n++){
      const x=609.8+2.19*n
      const y=149.6+.00244*(x-660)**2
      b.tip([x,y],[x-.06,y+1.78],.43+rnd()*.36,oxide)
    }
    b.stroke('M583.3 191 Q585.3 216 606.4 218 Q660 220 763 221',.84,paper)
  })
  b.shape(tankPath,'',1.53,ink)
}

function riderPad(b:RoadPen){
  const rnd=spacing(1037)
  // Knotted top seams become closer together as the saddle turns up.
  const top:XY[]=[[787,203],[796,197.7],[808,197],[820,197],[833,196.75],[847,196.39],[861,195.85],[875,195.04],[888,193.8],[900,191.6],[911,189.17],[920,185.49],[926,180.13],[931,172.92],[937.2,168.43],[945,165.01],[950.28,164.72],[954.86,164.51]]
  const bottom:XY[]=[[788,208],[802.7,207],[815.8,207],[828,206.87],[841.2,206.59],[855,206],[869.49,205.31],[883.51,204.4],[896.12,202.77],[907.86,200.54],[917.6,197.94],[925.53,194.11],[933.55,190.07],[939,183.33],[943.6,175.9],[948.34,170.82],[951.63,168.11],[953,167.73]]
  for(let k=0;k<top.length-1;k++){
    const point=(t:number,u:number)=>{
      const p=blend(blend(top[k],top[k+1],t),blend(bottom[k],bottom[k+1],t),u)
      const bow=Math.sin(Math.PI*u)
      return [p[0]+1.13*bow,p[1]-.73*Math.sin(Math.PI*t)] as XY
    }
    const strip=(u:number)=>sample(13,t=>point(t,u))
    b.line(strip(.13),.83,ivory)
    b.line(strip(.29),.44,ivory)
    b.line(strip(.82),.34,shade)
    for(let j=0;j<8;j++){
      const t=(j+.49)/8
      if(j<6)b.tip(point(t,.08),point(t+.04,.44+.33*rnd()),.54,paper)
      b.mark(point(t,.4+rnd()*.48),.22+.15*rnd(),paper)
    }
    b.line(sample(18,t=>point(0,t)),1.5,ink)
    b.line(sample(18,t=>point(.1,t)),.7,paper)
  }
  b.stroke('M787 207.4 C856 207 902 206 927 194 Q938 188.9 943.1 178 Q948.6 166.9 952.2 166.8',1.39,paper)
  b.stroke('M787 209.23 C856 209 905 208.27 928 195.34 Q939 189.8 944.3 178.94',.53,ivory)
}

function seat(b:RoadPen){
  const rnd=spacing(955)
  b.shape(seatPath,ink,1.89)
  b.clipped(seatPath,()=>{
    // The leather grain is subdued near the piping and black at the
    // underside. Pale lines along the bolster turn into stipples.
    for(let j=0;j<38;j++){
      const y=164.3+j*1.66
      for(let i=0;i<143;i++){
        const x=786+i*1.76+.86*(j%2)
        const limitY=209.19-.000331*(x-811)**2-.00168*Math.max(0,x-895)**2
        const light=x<947?limit(.88-.063*(y-limitY)):limit(1.04-.0022*(x-986)**2*.2-.031*(y-169))
        if(rnd()>light)continue
        const a:XY=[x+.54*rnd(),y+.44*rnd()]
        if(rnd()>.5)b.tip(a,[a[0]+.47,a[1]-.66],.41+.18*light,ivory)
        else b.mark(a,.15+.18*light+.09*rnd(),ivory)
      }
    }
    riderPad(b)
    b.stroke('M955 165.2 Q1011 161 1027.73 190.5',.72,paper)
    b.stroke('M988.74 168.7 Q1022 171.28 1033.8 200.67',1.12,paper)
    b.stroke('M1012.1 176.7 Q1026.91 184.66 1030 202.88',.51,ivory)
    b.stroke('M786 225 Q915 230 987 214.48 L1037 202.34',1,paper)
    b.stroke('M930 222 Q1000 214.35 1034.47 201',.63,shade)
    // Strap edge and a row of tiny stitches rise over the hump.
    const path='M943.4 223.3 Q949.4 203 955.13 175.6 Q957.58 165.3 952.6 164.5'
    b.stroke(path,6.48,ink)
    b.stroke(path,3.84,ivory)
    b.stroke(path,1.92,ink)
    const strap=course(path)
    for(let i=0;i<22;i++)b.mark(strap.point((i+.4)/22,.07),.36,ivory)
    const edge=course('M793 223 Q970 223.53 1033 200')
    for(let j=0;j<60;j++)b.tip(edge.point(j/60),edge.point((j+.44)/60),.42,ivory)
  })
  b.shape(seatPath,'',1.19)
}

function tail(b:RoadPen){
  b.shape(lampStay,paper,1.17)
  b.stroke('M1038 216 L1054 214 Q1063 214 1062.53 218 L1060.8 229 L1055 225 L1052 217 L1039 218Z',.81)
  b.stroke('M1057 217 L1058.5 225',1.7)
  b.stroke('M1040 219 L1054 226',.6)
  b.stroke('M1035 215 L1049 217 L1057 229',.86)
  b.stroke('M1042 218 L1052 223',.66)
  b.hex([1052,220.54],2.16)
  b.shape('M1064 207 L1075 207.4 Q1082 208 1082 217.4 Q1082 227 1077 228.5 L1065 229 Z',scarlet,1.46)
  b.shape('M1066 217.44 L1080 217.82 Q1081 226 1075.62 227 L1066 227 Z',rust,0)
  b.stroke('M1067 208.8 L1075 209.12 Q1079 209.2 1079.83 214.81',.82,paper)
  for(let j=0;j<4;j++){
    const x=1068.48+j*2.94
    b.tip([x,210.88],[x+.74,215.62],.72,ivory)
    b.tip([x,218.21],[x+.76,225.52],.82,vermilion)
    b.mark([x,219.4],.48,paper)
    b.mark([x+.96,222.03],.46,paper)
  }
  b.stroke('M1065 216.66 L1080 216.71',.63,paper)
  b.fill(roundrect(origin,1060.72,206.65,6.28,23.3,2.53),ivory,1.13)
  b.edge([1063.6,207.38],[1063.61,229.17],1.03)
  for(let k=0;k<9;k++)b.tip([1061.26,215+k*1.48],[1066,215+k*1.48],.63)
}

function sidePanel(b:RoadPen){
  b.shape(coverPath,ink,1.27,paper)
  b.stroke('M790 251 Q787.6 239.6 803 239.4 L866 239.4 Q882.6 238 876 250 L855.4 285 Q848.9 298 833 298 L812 298 Q805 298 801 290 Z',.81,paper)
  b.stroke('M791.2 252 L804 288 Q807 296 813 296 L842 295 Q849 294 855.5 281',.63,ivory)
  b.stroke('M792 249 Q795 242 804 242 L862 242 Q874 242 874 246',.52,paper)
  b.stroke('M794 248 C803 245 860 244.6 871 246.2 C863 249 808 250 794 248Z',.61,ivory)
  b.stroke('M800 247.56 Q838 245 865 247',1.1,ivory)
  const rnd=spacing(788)
  for(let j=0;j<21;j++){
    const y=249+j*1.89
    for(let k=0;k<43;k++){
      const x=794+k*1.83+.91*(j%2)
      if(x>873-j*1.34||x<795+j*.66)continue
      const count=limit(1.13-.088*j+.13*Math.sin(.11*x))
      if(rnd()<count)b.tip([x,y],[x+.59,y-.81],.28+.2*count,ivory)
    }
  }
  for(let j=0;j<13;j++){
    const x=803.61+.61*j,y=278+j*1.13
    b.tip([x,y],[x+.62+1.49*Math.sin(.22*j),y-.61],.42,ivory)
    if(j%3===1)b.mark([x+2.72,y+.59],.33,paper)
  }
  b.disc([796.55,246.01],1.61,ink,.51,paper)
  b.disc([874.2,245.62],1.61,ink,.51,paper)
}

export function trim(b:RoadPen){
  sidePanel(b)
  tank(b)
  tail(b)
  seat(b)
}
