"""Geometry in millimetre-scale drawing coordinates shared with roadster-profile.ts.
(x, y, depth) maps right, down and towards the camera. One metre spans 370 units.
Run the scene from the project root. No interactive session or saved Blender file is needed.
"""
import math
import os
import re
from math import cos, sin, radians, sqrt, atan2, tau, pi
from collections import defaultdict
import bpy
import bmesh
from mathutils import Vector

SCALE = 370
C = (708, 477)
def point(v):
    return Vector(((v[0]-C[0])/SCALE, -v[2]/SCALE, (C[1]-v[1])/SCALE))

def V(t):
    return Vector(t)
def plus(a,b):
    return V(a)+V(b)
def mix(a,b,u):
    return (1-u)*V(a)+u*V(b)
def length(a,b):
    return (V(a)-V(b)).length
def polar(center, d, angle):
    return V(center)+V((d*cos(angle),d*sin(angle),0))
def along(a,b,t,d=0):
    line=V(b)-V(a)
    z=V((-line.y,line.x,0)).normalized()
    return V(a)+line*t+z*d
def normalize(a):
    return V(a).normalized()
def perp(a):
    return normalize(V(a).cross(V((0,0,1)) if abs(a[2])<.9 else V((0,1,0))))
def normal(a):
    A=normalize(a)
    B=perp(A)
    return B,A.cross(B)
def tone(hexadecimal):
    h=hexadecimal.strip('#')
    values=tuple(int(h[j:j+2],16)/255 for j in (0,2,4))
    return tuple((v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for v in values)+(1,)
def inputOrValue(nt,socket,v):
    if hasattr(v,'node'): nt.links.new(v,socket)
    else: socket.default_value=v
def mat(name,albedo,metal=0,rough=.36,coat=0,emission=0,color=None,grain=None,transmit=0):
    m=bpy.data.materials.new(name)
    if hasattr(m,'use_nodes'):m.use_nodes=True
    nt=m.node_tree
    nt.nodes.clear()
    bs=nt.nodes.new('ShaderNodeBsdfPrincipled')
    out=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(bs.outputs[0],out.inputs[0])
    bs.inputs['Base Color'].default_value=tone(albedo)
    bs.inputs['Metallic'].default_value=metal
    bs.inputs['Roughness'].default_value=rough
    bs.inputs['Coat Weight'].default_value=coat
    bs.inputs['Coat Roughness'].default_value=.14
    if transmit:
        bs.inputs['Transmission Weight'].default_value=transmit
        bs.inputs['IOR'].default_value=1.52
    if emission>0:
        bs.inputs['Emission Color'].default_value=tone(color or albedo)
        bs.inputs['Emission Strength'].default_value=emission
    if grain:
        scale,amount,depth=grain
        tex=nt.nodes.new('ShaderNodeTexCoord')
        noise=nt.nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value=scale
        noise.inputs['Detail'].default_value=3
        noise.inputs['Roughness'].default_value=.73
        nt.links.new(tex.outputs['Object'],noise.inputs['Vector'])
        bump=nt.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value=amount
        bump.inputs['Distance'].default_value=depth
        nt.links.new(noise.outputs['Fac'],bump.inputs['Height'])
        nt.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
        factor=nt.nodes.new('ShaderNodeMapRange')
        factor.inputs['To Min'].default_value=rough*.57
        factor.inputs['To Max'].default_value=rough*1.35
        nt.links.new(noise.outputs['Fac'],factor.inputs['Value'])
        nt.links.new(factor.outputs[0],bs.inputs['Roughness'])
    return m

def palette():
    global chrome,nickel,alloy,iron,black,engine,gasket,brass,rubber,leather,leatherTop,paint,coach,linen,tail,glass,bulb,groove,ceramic,grip,wall,oxide,reflector
    chrome=mat('Polished chromium','dfdeda',1,.119,.22)
    nickel=mat('Turned and plated','b4b4af',.98,.229,.16,grain=(1280,.13,.00005))
    alloy=mat('Aluminium casting','918f8b',.91,.206,.15,grain=(670,.61,.00051))
    iron=mat('Gunmetal','414141',.91,.29,grain=(840,.26,.00011))
    black=mat('Enamelled tubing','14171b',.42,.192,.67)
    engine=mat('Cylinder body','292827',.67,.36,grain=(1120,.23,.00014))
    gasket=mat('Dark gasket','1e1c1c',.12,.55)
    brass=mat('Oxidized brass','aa8452',.89,.32,grain=(680,.12,.00006))
    rubber=mat('Tread','1c1b1a',.08,.595,grain=(920,.46,.00029))
    wall=mat('Tyre sidewall','202121',.09,.47,grain=(970,.38,.00016))
    grip=mat('Moulded grips','151719',.05,.38,grain=(690,.45,.00018))
    groove=mat('Cut tread','0b0c0d',.12,.84)
    leather=mat('Seat flank','131517',.06,.43,.12,grain=(650,.69,.0011))
    leatherTop=mat('Tuck and roll','181617',.08,.377,.11,grain=(560,.6,.0008))
    paint=mat('Vermilion lacquer','c91f08',.24,.215,.84,grain=(1240,.06,.000025))
    coach=mat('Coachline','f7c581',.51,.23,.69)
    linen=mat('Contrast seam','b29667',.15,.41)
    tail=mat('Rear lamp','860605',.24,.172,.81,.42,'de1007')
    glass=mat('Fluted glass','d3ebff',.17,.12,.65,transmit=.49)
    bulb=mat('Lamp filament','ffe0a4',.08,.21,.35,3.8)
    ceramic=mat('Porcelain','f3f0e5',0,.29,.33)
    oxide=mat('Hot pipe steel','a6835a',1,.18,.18)
    reflector=mat('Amber','e24b08',.14,.28,.55,.12)

groups=defaultdict(lambda:[[],[]])
def mesh(coords,faces,material,smooth=True):
    vs,fs=groups[material.name,smooth]
    idx=len(vs)
    vs.extend(map(point,coords))
    fs.extend(tuple(idx+i for i in face) for face in faces)

def flush(prefix):
    for (name,smooth),(vs,fs) in groups.items():
        me=bpy.data.meshes.new(prefix+' · '+name)
        me.from_pydata(vs,[],fs)
        me.materials.append(bpy.data.materials[name])
        me.validate()
        me.update()
        b=bmesh.new()
        b.from_mesh(me)
        bmesh.ops.recalc_face_normals(b,faces=list(b.faces))
        b.to_mesh(me)
        b.free()
        me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons))
        ob=bpy.data.objects.new(me.name,me)
        bpy.context.collection.objects.link(ob)
    print(prefix, sum(len(m[0]) for m in groups.values()),'vertices',flush=True)
    groups.clear()

def grid(frames,material,cap=False,loop=False,around=True,smooth=True):
    N,L=len(frames[0]),len(frames)
    if N<2 or L<2:return
    faces=[]
    for i in range(L if loop else L-1):
        a=i*N
        b=((i+1)%L)*N
        for j in range(N if around else N-1):
            h=(j+1)%N
            faces.append((a+j,a+h,b+h,b+j))
    if cap:
        faces.append(tuple(range(N))[::-1])
        faces.append(tuple(range((L-1)*N,L*N)))
    mesh([v for row in frames for v in row],faces,material,smooth)
def circle(x,y,z,r,n=48,ang=0):
    return [(x+cos(i*tau/n+ang)*r,y+sin(i*tau/n+ang)*r,z) for i in range(n)]

def turning(a,axis,profile,m,n=36,cap=True,loop=False,smooth=True):
    d=normalize(axis)
    u,w=normal(d)
    radii=[u*cos(i*tau/n)+w*sin(i*tau/n) for i in range(n)]
    A=V(a)
    grid([[A+d*t+q*r for q in radii] for t,r in profile],m,cap and not loop,loop,True,smooth)
def spool(x,y,depth,profile,m,n=64,cap=True,loop=False):
    turning((x,y,depth),(0,0,1),profile,m,n,cap,loop)
def rod(a,b,r,m,n=18,bevel=0,r2=None,flat=False):
    size=length(a,b)
    if size<.005:return
    out=r if r2 is None else r2
    e=min(bevel,size*.44,r*.84,out*.84)
    if e:
        profile=[(0,r-e),(0,r-e*.91),(.32*e,r-.25*e),(e,r),(size-e,out),(size-.3*e,out-.27*e),(size,out-e*.91),(size,out-e)]
    elif flat:profile=[(0,r),(size,out)]
    else:
        d=min(size*.04,r*.055,out*.055)
        profile=[(0,r-d),(0,r),(d,r),(size-d,out),(size,out),(size,out-d)]
    turning(a,V(b)-V(a),profile,m,n,smooth=not flat)
def cyl(x,y,d1,d2,r,m,n=40,e=.32):
    rod((x,y,d1),(x,y,d2),r,m,n,e)
def ring(p,axis,r,wire,m,n=48,steps=9):
    prof=[(sin(k*tau/steps)*wire,r+cos(k*tau/steps)*wire) for k in range(steps)]
    turning(p,axis,prof,m,n,False,True)
def hoop(x,y,d,r,wire,m,n=80,steps=8):
    ring((x,y,d),(0,0,1),r,wire,m,n,steps)
def sphere(P,r,m,n=24,Y=None,Z=None):
    A=V(P)
    Q=(r,Y or r,Z or r)
    def sample(a,b):
        return A+V((Q[0]*cos(b)*cos(a),Q[1]*cos(b)*sin(a),Q[2]*sin(b)))
    grid([[sample(i*tau/n,pi*(k/n*2-.5)*.9999) for i in range(n)]for k in range(n//2+1)],m,True)
def tube(coords,r,m,n=14,closed=False):
    p=[]
    for a in coords:
        if not p or length(a,p[-1])>.0001:p.append(V(a))
    if closed and length(p[0],p[-1])<.001:p.pop()
    if len(p)<2:return
    dirs=[normalize(p[(i+1)%len(p)]-p[i]) for i in range(len(p) if closed else len(p)-1)]
    rings=[]
    u=None
    for i,a in enumerate(p):
        d=normalize(dirs[i-1]+dirs[i%len(dirs)]) if closed or 0<i<len(p)-1 else dirs[0 if i==0 else -1]
        if u is None:u=perp(d)
        else:u=(u-d*u.dot(d)).normalized()
        w=d.cross(u)
        size=r(i/len(dirs)) if callable(r) else r
        rings.append([a+size*(u*cos(t*tau/n)+w*sin(t*tau/n)) for t in range(n)])
    grid(rings,m,not closed,closed)
def curve(s,n=10):
    data=re.findall(r'[MLCQZ]|-?\d+(?:\.\d+)?',s)
    ps=[]
    it=iter(data)
    def read():return V((float(next(it)),float(next(it))))
    for cmd in it:
        if cmd in ('M','L'):ps.append(read())
        elif cmd=='C':
            a,b,c,d=ps[-1],read(),read(),read()
            for i in range(1,n+1):
                t=i/n
                ps.append(a*(1-t)**3+b*3*t*(1-t)**2+c*3*t*t*(1-t)+d*t**3)
        elif cmd=='Q':
            a,b,c=ps[-1],read(),read()
            for i in range(1,n+1):
                t=i/n
                ps.append(a*(1-t)**2+b*2*t*(1-t)+c*t*t)
        elif cmd=='Z':
            if (ps[-1]-ps[0]).length<.01:ps.pop()
    return ps
def wire(s,d,r,m,n=12,steps=12):
    tube([(a.x,a.y,d) for a in curve(s,steps)],r,m,n,s.endswith('Z'))
def panel(path,d1,d2,m,rounding=1,steps=10):
    perimeter=curve(path,steps)
    cen=V((sum(a.x for a in perimeter)/len(perimeter),sum(a.y for a in perimeter)/len(perimeter)))
    def row(d,off):
        out=[]
        for i,p in enumerate(perimeter):
            q=(perimeter[(i+1)%len(perimeter)]-perimeter[i-1]).normalized()
            delta=V((-q.y,q.x))
            a=p+delta*off*(1 if delta.dot(cen-p)>0 else -1)
            out.append((a.x,a.y,d))
        return out
    r=min(abs(d2-d1)*.4,rounding)
    grid([row(d1,r),row(d1+.17*r,r*.43),row(d1+r,0),row(d2-r,0),row(d2-r*.3,r*.22),row(d2,r*.8),row(d2,1.05*r)],m,True)
def bolt(x,y,z,size=3.4,face=None):
    cyl(x,y,z-.55,z+.7,size*1.25,nickel,22,.22)
    rod((x,y,z+.6),(x,y,z+size*.73),size,face or chrome,6,.35,flat=True)
    cyl(x,y,z+size*.72,z+size*.74,size*.41,iron,6,.04)
def eye(x,y,z,size=4):
    cyl(x,y,z-size,z,size,iron,26,.8)
    bolt(x,y,z,size*.68)


def tyre(x,y,rear):
    w=20 if rear else 17.5
    # Arched cross section with a rounded shoulder, rim protection bead and raised tread blocks.
    side=[(0,121.6),(.2,121.45),(.46,120.4),(.66,118.6),(.8,116.6),(.91,114.15),
          (.96,112.4),(.986,110.9),(1,108.5),(1,106.5),(.98,104),(.91,100),(.80,96),(.78,93),(.69,91)]
    profile=[(w*z,r) for z,r in side]
    spool(x,y,0,[(-d,r) for d,r in profile[:0:-1]]+profile+[(w*.52,90.5),(-w*.52,90.5)],wall,164,False,True)
    for s in (-1,1):
        for d,r,wire in [(.78,94,.87),(.85,96.8,.28),(.90,99,.31),(.99,105,.19),(.99,110.7,.38),(.972,112.55,.56)]:
            hoop(x,y,w*d*s,r,wire,rubber,116,6)
        # Cord striations between the bead and sidewall.
        grid([[(x+cos(a)*r,y+sin(a)*r,s*w*d) for r,d in [(100,.928),(103,.98),(108,1.001),(111,.99)]] for a in [i*tau/190 for i in range(190)]],wall,False,True,False)
        def blockface(t,u,j,corner):
            z0,r0=side[j]; z1,r1=side[j+1]
            z=w*s*(z0+(z1-z0)*u)
            r=r0+(r1-r0)*u
            lift=(.98 if rear else .87)+corner
            a=t+s*.038*sin(pi*(z0+(z1-z0)*u))
            p=polar((x,y,z+s*(z0*lift)),r+(1.-z0*.6)*lift,a)
            p.y=min(p.y+.4,476.73)
            return p
        for k in range(64):
            angle=(k+s*.17)*tau/64
            for j1,j2 in [(0,3),(3,5),(5,7)]:
                frames=[]
                for j in range(j1,j2):
                    for u in ([.15,.42,.65,.93] if j1==j2-1 else [.13,.56,.953]):
                        if j>j1 and u<.2:continue
                        a0=angle+(.006 if j1==3 else .0)
                        a1=angle+tau/64-.014
                        frames.append([blockface(a0,u,j,-1.2),blockface(a0+.002,u,j,-.32),
                            blockface(a0+.005,u,j,0),blockface(a1-.005,u,j,0),
                            blockface(a1-.002,u,j,-.42),blockface(a1,u,j,-1.2)])
                grid(frames,rubber,True)
        for k in range(104):
            a=k*tau/104
            rod(polar((x,y,w*.924*s),100.4,a),polar((x,y,w*.987*s),103.8,a+.024),.125,rubber,6)
    flush('Tyre '+('R' if rear else 'F'))

def wheel(x,y,rear):
    tyre(x,y,rear)
    spool(x,y,0,[(-12,92),(-13,93.5),(-12.5,94.9),(-10,95.2),(10,95.2),(12.5,94.9),(13,93.5),(12,92),
       (9,91.8),(7.2,91.4),(5.5,89.2),(4,88.45),(-4,88.45),(-5.5,89.2),(-7.2,91.4),(-9,91.8)],chrome,148,False,True)
    for s in [-1,1]:
        hoop(x,y,12*s,93.9,.9,nickel,120)
        hoop(x,y,8.7*s,91.55,.59,chrome,118)
    radius=30.8 if rear else 42.3
    cyl(x,y,-22,21,radius-5,iron if rear else alloy,72,2)
    cyl(x,y,-23,23,18,nickel,42,1.1)
    for s in [-1,1]:
        for d,size,thick,material in [(15,radius,3.8,nickel),(19,radius-2.1,2,iron),(20,radius-4,3.4,alloy)]:
            cyl(x,y,d*s,(d+thick)*s,size,material,78,1)
        hoop(x,y,s*23.5,radius-7,.71,chrome)
        hoop(x,y,s*23.5,radius-9,.28,iron)
        spool(x,y,0,[(s*d,r) for d,r in [(22,radius-9),(24,radius-9.6),(24.9,radius-11),(26,17.2),(26.7,16.2),(27,14),(27.8,14),(28.8,13.2),(29,7)]],nickel,56)
        for j in range(6):
            a=j*tau/6
            bolt(*polar((x,y,24*s),radius-11.2,a),1.55)
        for i in range(18):
            a=tau*(2*i+(1 if s==1 else 0))/36+.046
            offset=(1 if i%2==0 else -1)
            b=a+offset*tau*3/18
            anchor=polar((x,y,s*(16.9+offset*1.6)),(29 if s==1 else 26) if rear else (39 if s==1 else 34),b)
            land=polar((x,y,s*3.1),89.16,a)
            rod(anchor,land,.696,nickel,9)
            sphere(anchor,1.28,nickel,10)
            rod(mix(land,anchor,.075),land,1.04,nickel,10,.16)
            rod(mix(land,anchor,.028),land,1.46,chrome,10,.11)
    rod((x,y,-32),(x,y,33),7,iron)
    hoop(x,y,31,9.2,.74,nickel)
    a=pi+.046+tau/72
    rod(polar((x,y,5.2),75.7,a),polar((x,y,5.2),89.8,a),1.48,grip,12,.42)
    flush('Wheel '+('R' if rear else 'F'))

def mudguard(x,y,r,d,a,b):
    def p(t,v):
        angle=radians(a*(1-t)+b*t)
        return polar((x,y,d*sin(v)),r-(1-cos(v))*d*.72,angle)
    grid([[p(k/70,-1.28+2.56*j/26) for j in range(27)] for k in range(71)],chrome,False,False,False)
    for v in (-1.26,1.26):
        tube([p(k/70,v) for k in range(71)],1.61,nickel,10)
    for u in [0,1]:
        tube([p(u,-1.26+2.52*j/30) for j in range(31)],1.41,chrome,10)
    # Internal liner.
    grid([[polar((x,y,d*sin(v)),r-2.7-(1-cos(v))*d*.72,radians(a+(b-a)*k/64))
        for v in [-1.26+2.52*j/18 for j in range(19)]] for k in range(65)],iron,False,False,False)

def chain():
    # The sprockets share a plane behind the silencer.
    a,b=(804,339,27),(965,354,27)
    # Solve the roller drive exactly as in the engraved plate.
    n,N,steps=17,43,27
    alpha=atan2(b[1]-a[1],b[0]-a[0])
    f1,f2=pi+8*pi/n,-24*pi/N
    k,K=.5/sin(pi/n),.5/sin(pi/N)
    dx,dy=K*cos(f2)-k*cos(f1),K*sin(f2)-k*sin(f1)
    S=steps**2-dx**2-dy**2
    pitch=length(a,b)*(dx+sqrt(dx*dx+S))/S
    Ra,Rb=k*pitch,K*pitch
    for p,r,count,start in [(a,Ra,n,f1),(b,Rb,N,f2)]:
        x,y,z=p
        for k in range(count):
            u=(k+.5)*tau/count+start+alpha
            rod(polar(p,r-3,u),polar(p,r+1.56,u),2.18,iron,9,.25,.91)
        spool(x,y,z,[(-2,r-1.2),(2,r-1.2),(2,r-7.3),(-2,r-7.3)],nickel,70,False,True)
        if p==b:
            cyl(x,y,z-1.7,z+2,20.98,iron,62,.42)
            hoop(x,y,z+1.94,20.37,.75,nickel)
            for k in range(8):
                t=k*tau/8+tau/16-.12
                rod(polar(p,17,t),polar(p,r-5.4,t),3.2,alloy,18,.38)
                bolt(*polar((x,y,z+2.9),26.41,t),2.31,chrome)
    pts=[]
    def span(n,fn):pts.extend(fn(i/n) for i in range(n))
    span(27,lambda t:mix(polar(a,Ra,alpha+f1),polar(b,Rb,alpha+f2),t))
    span(24,lambda t:polar(b,Rb,alpha+f2+tau*24*t/N))
    span(27,lambda t:mix(polar(b,Rb,alpha-f2),polar(a,Ra,alpha-f1),t))
    span(8,lambda t:polar(a,Ra,alpha-f1+tau*8*t/n))
    assert len(pts)==86 and max(abs(length(p,pts[(i+1)%86])-pitch) for i,p in enumerate(pts))<.001
    for i,P in enumerate(pts):
        D=V((0,0,1.54 if i%2==0 else 2.62))
        Q=pts[(i+1)%len(pts)]
        rod(P+D,Q+D,2.38,brass if i%2 else nickel,10,.37)
        rod(P-V((0,0,2.65)),P+V((0,0,4.46)),2.54,iron,12,.4)
        cyl(P.x,P.y,P.z+4.25,P.z+4.98,1.22,nickel,12,.2)
    flush('Roller chain')

def shock(sign):
    d=35*sign
    A,B=V((916,237,d)),V((961,340,d))
    n=normalize(V(B)-V(A))
    x,y=normal(n)
    at=lambda e: V(A)+e*n
    for p in (A,B):
        rod(p-V((0,0,9)),p+V((0,0,9)),9.3,nickel,28,.94)
        rod(p-V((0,0,10)),p+V((0,0,10)),6.2,gasket,24,.65)
        if sign>0:bolt(*plus(p,(0,0,10)),4)
    turning(A,n,[(6,5),(10,7),(11,9.3),(13,10.5),(17,10.5),(18,7.5),(26,6.9),(27,4.4),(73,4.4),
        (74,8.3),(78,9),(92,9),(95,8.7),(97,7.2),(101,6.1),(104,4.4)],chrome)
    for e in (16,21,91,98):ring(at(e),n,12.85,1.59,chrome,30)
    rod(at(26),at(83),6.22,black,18,.3)
    rod(at(82),at(94),10,iron,32,.7)
    for e in (84,87,89,94):ring(at(e),n,9.8,.59,nickel,30)
    spring=[at(12+76*t/360)+13.35*(x*cos(8*tau*t/360)+y*sin(8*tau*t/360)) for t in range(361)]
    tube(spring,2.85,chrome,14)


def interval(P,x):
    hits=[]
    for a,b in zip(P,P[1:]+[P[0]]):
        if (a.x<=x<b.x) or (b.x<=x<a.x):
            t=(x-a.x)/(b.x-a.x)
            hits.append(a.y+t*(b.y-a.y))
    return min(hits),max(hits)
def signed(z,q):
    return math.copysign(abs(z)**q,z)
def sampleLoft(path,width,material,top=None,exp=2.45,ribs=False):
    P=curve(path,30)
    left=min(p.x for p in P)
    right=max(p.x for p in P)
    L=right-left
    def section(x):
        lo,hi=interval(P,x)
        widthAt=width(x,(x-left)/L)
        return lo,hi,widthAt
    def ringAt(x,t):
        y1,y2,w=section(x)
        f=2/exp
        h=(y2-y1)/2
        s=math.sin(t)
        value=signed(s,f)
        if ribs and s<0:
            f1=min(1.,max(0,(930-x)/14))*min(1.,max(0,(x-790)/14))
            ridge=(.5+.5*math.cos((x-814)/14*tau))**5
            value+=.083*s*s*ridge*f1
        return x,(y1+y2)/2+h*value,w*signed(cos(t),f)
    def skin(x,y,side,embed=0):
        y1,y2,w=section(x)
        z=abs((y-(y1+y2)*.5)/((y2-y1)*.5))
        return (x,y,side*(w*max(0,1-z**exp)**(1/exp)+embed))
    N=290 if ribs else 120
    xs=[left+.008+(L-.016)*(.5-.5*cos(pi*i/N)) for i in range(N+1)]
    shape=[[ringAt(x,tau*j/56) for j in range(56)] for x in xs]
    grid(shape,material,True)
    return section,ringAt,skin

def tank():
    def width(x,u):
        return 55.5*max(.001,sin(pi*u))**.344*(1.16-.32*u)
    section,rim,skin=sampleLoft(paths['tankPath'],width,paint,exp=2.74)
    for side in [1,-1]:
        for dist,tint,thick in [(.86,coach,.55),(.815,coach,.24)]:
            line=[]
            for k in range(158):
                u=k*tau/158
                x=683+(104*dist)*signed(cos(u),.64)
                lo,hi,w=section(x)
                y=(lo+hi)/2+signed(sin(u),.72)*dist*.9*(hi-lo)/2
                line.append(skin(x,y,side,.15))
            tube(line,thick,tint,7,True)
        # Rolled, welded seam on the underside of the tank.
        tube([rim(590+i*1.55,1.375 if side>0 else 1.767) for i in range(125)],.89,paint,8)
    for y,d,r,m in [(149,7,15,iron),(146,2.1,20,chrome),(143.8,4.6,18,nickel),(139,1.8,17,chrome)]:
        rod((664,y,0),(664,y-d,0),r,m,64,1)
    for k in range(36):
        a=k*tau/36
        rod((664+cos(a)*18,142,18*sin(a)),(664+cos(a)*18,139.8,18*sin(a)),.36,chrome,7)
    flush('Fuel tank')

def seat():
    def width(x,u):
        return (41+10*sin(pi*u))*(1-.31*math.exp(-u*18))*(1-.55*math.exp(-(1-u)*9))
    section,rim,skin=sampleLoft(paths['seatPath'],width,leatherTop,exp=2.62,ribs=True)
    for side in [1,-1]:
        for a,r,m in [(.62,leather,1.3),(1.16,black,2.25),(1.35,chrome,1.1)]:
            tube([rim(788+247*k/121,a if side>0 else pi-a) for k in range(122)],m,r,9)
        seam=[skin(x,y,side,.72) for x,y in curve('M956 165 Q968 166 947 221',24)]
        tube(seam,1.11,linen,10)
        for a in [0,.15]:
            pts=[rim(x/2,a if side>0 else pi-a) for x in range(1584,1894)]
            tube(pts,.54,leather,8)
        for i in range(65):
            x=797+i*2.28
            a=skin(x,section(x)[0]+(section(x)[1]-section(x)[0])*.594,side,.2)
            b=skin(x+1.36,section(x+1.36)[0]+(section(x+1.36)[1]-section(x+1.36)[0])*.594,side,.2)
            rod(a,b,.235,brass,6)
    for x in range(800,928,14):
        tube([rim(x,-pi+k*pi/32) for k in range(33)],.66,grip,8)
    flush('Saddle')

def cycle():
    mudguard(451,354,133,23,-116,9)
    mudguard(965,354,145,27,-110,-38.37)
    for sign in (-1,1):
        z=sign*28
        rod((451,354,z),(578,355,z),2.6,nickel,14,.6)
        rod((578,355,z),(581,354,sign*16),3.07,iron,12,.4)
        eye(578,355,z+1,3.3)
        rod((451,354,z),(490,236,z),2.25,alloy)
        for key,size in [('cradle',7.2),('backbone',6.3),('seatTube',6.9),('arm',8.2),('diagonal',6.43)]:
            d=sign*(36 if key in ('arm','diagonal') else 21)
            wire(paths[key],d,size,black,18,18)
        wire('M597 218 L653 246',sign*15,5.5,black)
        wire('M921 231 C955 221 1034 201 1063 219 L1080 259',sign*26,2.41,chrome)
        shock(sign)
        cyl(965,354,z-12,z+14,11,nickel,25,2)
        if sign>0:
            hoop(965,354,44,10.25,.9,black,40)
            bolt(965,354,45,7)
        panel(paths['coverPath'],22*sign if sign>0 else -42,42*sign if sign>0 else -22,black,5,12)
        wire(paths['coverPath'],sign*41,1,iron,9)
        if sign>0:
            for x,y in [(805,246),(860,246),(824,292)]:bolt(x,y,42,2.63,nickel)
    for x,y in [(923,229),(786,235),(803,348),(785,396),(972,220)]:
        cyl(x,y,-33,33,6.7,black)
        bolt(x,y,34,4.1)
    panel(paths['lampStay'],-10,10,nickel,2,14)
    rod((1054,219,0),(1071,219,0),10,black,36,2)
    rod((1068,219,0),(1072,219,0),11.68,chrome,36,.51)
    rod((1071,219,0),(1081,219,0),10.61,tail,36,3.1,8.5)
    for i in [1072,1074,1076,1078]:
        ring((i,219,0),(1,0,0),10.9-(i-1072)*.27,.59,tail,48)
    flush('Frame and suspension')

def front():
    for s in (-1,1):
        z=s*31
        A=(451,354,z)
        B=(552,133,z)
        n=normalize(V(B)-V(A))
        u,v=normal(n)
        def at(d):return V(A)+n*d
        rod(A,B,7.28,nickel,26,.5)
        turning(A,n,[(-6,6),(-4,9.8),(0,10.27),(10,10.14),(37,9.2),(87,9.3),
                      (89,10.47),(94,10.5),(95,9.4),(103,8.1),(105,7.89)],alloy)
        turning(A,n,[(99,7),(103,8.5),(112,8.5),(114,7.84),(163,7.84),(166,11.9),
                       (198,11.9),(201,12.6),(224,12.6),(225,12),(235,11),(240,11)],chrome)
        for start in (17,89,94,115,160,166,191,200,221,237):
            ring(at(start),n,10.1 if start<114 else 12.49,1.38,iron if start in (94,166,200) else chrome,34)
        rod(at(117),at(161),10.63,grip,24,.3)
        for i in range(10):
            ring(at(118+i*4.5),n,11.53,2.17,grip,30,8)
        cyl(451,354,z-5,z+6,11.7,alloy,36,2)
        if s>0:
            bolt(451,354,z+6,6.1)
            bolt(493,255,z+9,3)
            wire(paths['trailingWire'],39,1.64,black,10,18)
            rod((484,335,39),(472,353,39),2.6,iron,10,.3)
            bolt(472,353,41,3.18)
        wire('M494 155 Q522 139 549 153 L548 171 Q527 174 503 164 Z',s*30,2.54,iron,10)
        wire('M550 160 C535 228 505 261 481 307 Q475 319 478 332',s*24,1.25,black)
        # Top and bottom fork crowns
        for h in (188,226):
            p=at(h)
            rod(p,(p.x+21,p.y+9,0),9.6,black,24,1.4)
            if s>0:bolt(p.x,p.y,42,3.7)
        rod((548,134,0),(566,130,29*s),5.55,chrome)
        rod((566,130,29*s),(574,152,73*s),4.12,chrome)
        start=(574,152,73*s)
        end=(606 if s>0 else 575,185 if s>0 else 142,114*s)
        rod(start,end,6.71,grip,25,1.28)
        for i in range(18):
            ring(mix(start,end,.12+.83*i/17),V(end)-V(start),6.84,.64,grip,20,6)
        rod(start,mix(start,end,.13),9.26,grip,24,1)
        ring(mix(start,end,.15),V(end)-V(start),8,.9,chrome,22)
        rod(mix(start,end,.96),end,7.94,chrome,22,.6)
        sphere(end,6.5,black,18)
    rod((604,295,31),(607,293,23),2.1,iron)
    rod((639,241,26),(640,239,16),2.8,iron)
    rod((537,176,0),(576,201,0),10.25,black,26,2.4)
    rod((546,139,0),(524,200,0),7,iron,24,.3)
    wire(paths['leverLoop'],89,2.06,chrome,10)
    wire('M567 144 Q562 112 527 134 Q504 149 542 197 Q584 248 596 324 L638 337',39,1.43,black,10)
    wire('M572 142 Q521 127 532 170 C542 195 584 203 597 231 L639 241',26,1.45,grip)
    wire('M561 151 C575 171 564 208 554 231 Q547 245 581 265 Q599 277 604 295',31,1.2,grip)
    for z,x in [(-12,566),(12,557)]:
        rod((x,135,z),(x+6,113,z),12,iron,28,2.66)
        rod((x+5,118,z),(x+7,111,z),12.6,chrome,36,.9)
        rod((x+7,111,z),(x+7.45,109.4,z),11.3,black,36,.5)
    turning((477,152,0),(1,0,0),[(3,31),(9,35.5),(17,35.35),(21,34.1),(29,31.25),(37,28),(46,23),
          (52,19),(59,13.4),(65,6.2),(66,4)],chrome,80)
    for t,r,m in [(4.4,33.2,chrome),(11.2,34,iron),(14.7,34.4,chrome)]:
        ring((477+t,152,0),(1,0,0),r,1.6,m,76)
    sphere((483,152,0),6.42,glass,42,33.3,33.3)
    for y in range(123,184,4):
        k=sqrt(max(0,1-((y-152)/33)**2))
        tube([(483-6.41*k*cos(i*pi/19),y,33*k*sin(i*pi/19)) for i in range(20)],.48,glass,6)
    cyl(517,155,25,32,5.32,iron)
    bolt(517,155,32,3.68)
    wire('M578 139 Q562 139 564 151 Q570 172 557 192',85,1.78,chrome)
    sphere((557,192,85),3.16,chrome)
    rod((564,146,85),(573,151,74),5.44,black,21,.84)
    bolt(564,146,87,2.4)
    rod((565,191,0),(552,141,0),11.4,black,26,1)
    sphere((523,145,29),4.72,iron)
    flush('Steering')


def motor():
    # Vertical pushrod single. The top edge of each cooling fin was turned bright.
    axis=(0,1,0)
    A=(675,252,0)
    turning(A,axis,[(-12,35),(-9,39),(-1,41),(6,42),(17,39),(41,28),(64,23),(77,25)],engine,78)
    for y,r in zip([249.32,253.64,257.56,261.73,265.72,270.04,274.27,278.49,282.55,286.41,290.12,293.78,297.69,301.32,304.68],
                   [46.69,47.27,46.95,46.22,45.69,45.62,43.83,40.32,37.01,34.63,32.22,29.92,27.38,25.78,24.22]):
        turning((675,y,0),axis,[(-1.66,r-5),(-1.08,r-.24),(-.65,r),(.64,r),(1.03,r-.21),(1.47,r-6)],iron,70)
        ring((675,y-.11,0),axis,r,.793,nickel,70)
    for level,rad,depth,m in [(314,29.6,5,alloy),(311,29,1.7,iron),(307,28,3.6,nickel)]:
        rod((675,level,0),(675,level+depth,0),rad,m,54,.61)
    for x in (650,701):
        for z in (-26,26):
            rod((x,250,z),(x,321,z),2.3,chrome,16,.2)
            for y,r,d in [(306,3.4,5),(309,4.2,2),(242,3.6,9)]:
                rod((x,y,z),(x,y+d,z),r,nickel,12,.3)
    # Rocker covers, spark plug, oil return and high tension lead.
    for x in (651,699):
        for y,d,m,r in [(245,4.5,alloy,22.7),(248,2.05,gasket,22.4),(250,2,nickel,23.1)]:
            rod((x,y,0),(x,y+d,0),r,m,42,.61)
        cyl(x,242,-23,26,16.9,alloy,43,2.4)
        spool(x,242,26,[(0,14.6),(1,14.4),(3,12),(3.8,9),(4.24,0)],nickel,64)
        for a in range(3):
            t=(a-.5)*pi/2
            bolt(x+cos(t)*10,242+sin(t)*9,29.8,1.34)
        bolt(x-16,249,19,2.13)
        bolt(x+16,249,19,2.13)
    lead=(680,261,38)
    for y,r,m,n in [(0,3.7,nickel,6),(4.7,2.3,ceramic,24),(9.4,3.7,rubber,24)]:
        rod(plus(lead,(.4*y,-y,0)),plus(lead,(.4*(y+5),-y-5,0)),r,m,n,.32)
    wire('M685 248 C688 231 728 242 756 223',38,1.89,rubber)
    wire('M690 278 L686 313 Q685 320 676 323',35,2.1,chrome)
    wire('M711 240 C735 291 702 285 718 322',27,1.64,brass)
    # Inlet manifold and slide carburetor.
    for x,L,r,m in [(709,10,14,chrome),(718,7,15,iron),(724,11,12.5,rubber),(732,6,14,nickel),(738,13,16,alloy),(751,6,17,chrome),(755,14,12.6,rubber),(768,31,13.2,iron)]:
        rod((x,261,0),(x+L,261,0),r,m,40,1.2)
    for x in (728,735,755,760,766):
        ring((x,261,0),(1,0,0),13.45,1.36,chrome,32)
    turning((746,261,0),axis,[(-24,8),(-22,10),(-14,9.5),(10,9.5),(12,13),(21,12),(23,9),(24,4)],alloy,36)
    for y in (239,244,273,278):ring((746,y,0),axis,10,1.2,nickel,33)
    eye(746,263,17,5.6)
    cyl(740,277,7,13,3.1,brass,16)
    wire('M751 274 C748 303 727 292 728 311',15,1.58,grip)
    wire('M740 249 L726 238 Q721 231 723 220',21,1.35,brass)
    # Cast lower cases and two gasketed joint lines.
    panel(paths['casePath'],-39,38,alloy,5.45,14)
    wire(paths['casePath'],36.5,1.92,nickel)
    panel(paths['crankPath'],31,51,alloy,4.14,16)
    wire(paths['crankPath'],44.5,1.28,engine,12,16)
    wire(paths['crankPath'],47.3,1.74,nickel,12,16)
    # Circular inspection cap and shallow bulge around clutch housing.
    spool(688,358,49.8,[(-.73,30),(0,29),(1.32,27.68),(2.36,26.9),(3.45,24),(4.64,19.6),(5.68,13),(6.2,.64)],alloy,78)
    for r,d,w,m in [(26.4,51.6,1.25,chrome),(11,55.7,.78,nickel),(8.9,55.9,.72,engine)]:
        hoop(688,358,d,r,w,m)
    cyl(688,358,55.6,57.5,8,chrome,40,.78)
    rod((683,359,57.49),(693,357,57.49),.57,iron,7)
    for x,y,d in [(661,345,51),(675,334,51),(698,329,51),(720,325,51),(744,322,51),(767,330,51),(773,352,51),(760,367,51),(733,375,51),(706,382,51),(678,383,51),(657,367,51),(644,376,38),(642,330,38),(648,349,38),(767,313,38)]:
        bolt(x,y,d,2.15,chrome)
    # Oil filler, timing plug, breather tube, gearbox and final-drive sprocket guard.
    rod((739,316,29),(736,301,29),7,alloy,20,1.2)
    rod((737,306,29),(736,302,29),8.41,chrome,14,.49)
    cyl(636,340,-33,36,6.81,nickel)
    bolt(636,340,36,4.28,iron)
    rod((677,389,0),(677,406,0),10,alloy,19,.7)
    rod((677,403,0),(677,416,0),7.32,iron,6,.8)
    rod((676,415,0),(676,418,0),6.52,chrome,6,.7)
    cyl(787,339,-36,28,24,engine,49,2.41)
    cyl(804,339,25,48,10.55,iron,48,.76)
    panel('M768 315 L803 315 Q812 315 816 323 L805 333 Q790 341 801 353 L810 364 L777 370 Z',44,49,black,2,11)
    bolt(794,321,49,2.49)
    bolt(797,360,49,2.49)
    wire('M754 312 C752 276 781 317 796 281',15,2.1,gasket)
    flush('Single and gearbox')
    # Header bends around the lower cradle and expands into a tapered silencer.
    header=[(x,y,59-33*max(0,(287-y)/19)) for x,y in curve(paths['headerPath'],21)]
    rod((644,268,10),header[0],9.65,oxide,42,.48)
    tube(header,9.05,chrome,40)
    for i in range(5):
        ring((629-i*1.72,268+i*.54,26+1.08*i),(-1,.31,.6),11.85,1.2,nickel,36)
    for x in (776,780,784):
        ring((x,409,59),(1,0,0),9.6,1.18,iron if x==780 else chrome,40)
    A,B=V((845,396,59)),V((1007,361,62))
    u=normalize(B-A)
    L=length(A,B)
    turning(A,u,[(-9,9),(-1,9.5),(1,11),(6,12),(84,18),(122,20.2),(137,20.5),(142,19.7),(L-3,14.1),(L,13.1),(L,7.9),(L-5,7.2)],chrome,78)
    for i,r,w,m in [(-7,11.25,1.54,nickel),(-3,11.6,1.35,chrome),(3,13,1.02,iron),(7,12.7,1.66,nickel),(138,20.77,.84,nickel),(159,13.7,.65,chrome)]:
        ring(A+i*u,u,r,w,m,56)
    rod(B-5*u,B+1.37*u,8.23,engine,30,.67)
    rod((902,354,44),(912,388,48),4,iron,14,.7)
    bolt(902,354,48,3.17)
    # Rear set, kick lever, pedal pad and link.
    eye(764,374,61,7)
    wire('M764 374 Q760 385 793 385 L838 352',61,2.83,chrome,16,13)
    bolt(803,373,65,4.11)
    rod((838,352,59),(838,352,83),4.39,nickel,20,.7)
    for k in range(9):cyl(838,352,65+k*2.5,66.6+k*2.5,5.54,grip,18,.28)
    panel('M795 371 Q798 356 809 364 L812 387 Q811 393 804 395 L786 395 Z',52,62,iron,2)
    wire('M791 390 L737 382 Q728 382 725 376',72,1.87,nickel)
    cyl(725,376,67,77,3.93,grip)
    for k in range(5):cyl(725,376,69+k*1.8,70+k*1.8,4.54,rubber,16,.16)
    cyl(794,388,57,73,4.38,iron)
    cyl(794,388,67,87,5.74,gasket)
    for k in range(8):cyl(794,388,67+k*2.65,68.8+k*2.65,6.37,grip,24,.3)
    bolt(794,388,87,4.17,nickel)
    flush('Exhaust and controls')


import random
def screen(x,y,d):
    return (733.5+(x-733.5)*d,166+(y-166)*d,6500*(1-d))
def shore(x,y):
    return V(screen(x,y,(476.68-166)/(y-166)))
def flat(name,hex_color,gain=1):
    m=bpy.data.materials.new(name)
    if hasattr(m,'use_nodes'):m.use_nodes=True
    nt=m.node_tree
    nt.nodes.clear()
    glow=nt.nodes.new('ShaderNodeEmission')
    out=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(glow.outputs[0],out.inputs['Surface'])
    glow.inputs['Color'].default_value=tone(hex_color)
    glow.inputs['Strength'].default_value=gain
    if hasattr(m,'cycles'):m.cycles.emission_sampling='NONE'
    return m,glow
def ramp(nt,f,keys,attr='Color'):
    r=nt.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.interpolation='EASE'
    nt.links.new(f,r.inputs[0])
    keys=sorted(keys)
    for i,(a,tint) in enumerate(keys):
        v=r.color_ramp.elements[i] if i<2 else r.color_ramp.elements.new(a)
        v.position=a
        v.color=tone(tint) if isinstance(tint,str) else (tint,tint,tint,1.)
    return r.outputs[attr]
def operation(nt,op,a,b):
    item=nt.nodes.new('ShaderNodeMath')
    item.operation=op
    inputOrValue(nt,item.inputs[0],a)
    inputOrValue(nt,item.inputs[1],b)
    return item.outputs[0]
def waves(nt,pos,scale,detail,vector=None):
    if vector:
        mul=nt.nodes.new('ShaderNodeVectorMath')
        mul.operation='MULTIPLY'
        nt.links.new(pos,mul.inputs[0])
        mul.inputs[1].default_value=vector
        pos=mul.outputs[0]
    noise=nt.nodes.new('ShaderNodeTexNoise')
    nt.links.new(pos,noise.inputs['Vector'])
    noise.inputs['Scale'].default_value=scale
    noise.inputs['Detail'].default_value=detail
    noise.inputs['Roughness'].default_value=.64
    return noise.outputs['Fac']

def waterfront():
    sky,emit=flat('Afterglow','ffffff',1.5)
    nt=sky.node_tree
    coords=nt.nodes.new('ShaderNodeTexCoord').outputs['Generated']
    sp=nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(coords,sp.inputs[0])
    altitude=sp.outputs['Z']
    cover=waves(nt,coords,4.1,6,(1.68,1,3.43))
    bands=operation(nt,'MULTIPLY',operation(nt,'SUBTRACT',cover,.5),.51)
    warm=ramp(nt,operation(nt,'ADD',altitude,bands),[((180-y)/166,h) for y,h in [
      (180,'394962'),(164,'98809c'),(155,'ff876b'),(143,'ff8350'),(136,'ffbe83'),(128,'ea8d70'),(120,'b06a66'),
      (113,'9d747e'),(106,'695e79'),(87,'425473'),(57,'283c64'),(15,'19222e')]])
    nt.links.new(warm,emit.inputs['Color'])
    mesh([screen(x,y,38) for x,y in [(117,180),(1421,180),(1421,14),(117,14)]],[(0,1,2,3)],sky,False)
    flush('Sky')
    rng=random.Random(45)
    profiles=[
      (33.2,'485473','222942',[(692,172),(769,171),(805,169),(817,165),(826,166),(851,148),(900,144),(914,139),(934,140),(956,129),(992,132),(1045,116),(1161,94),(1340,110)]),
      (29.5,'323c50','131f35',[(870,176),(898,162),(945,157),(962,147),(982,132),(1005,128),(1051,121),(1064,114),(1083,116),(1186,100),(1340,104)]),
      (24.6,'1e293b','141923',[(967,179),(998,176),(1048,160),(1096,152),(1126,135),(1154,132),(1340,108)]),
      (29,'524c68','25304d',[(123,83),(312,108),(376,123),(437,124),(471,132),(492,148),(541,145),(634,168),(729,175)])]
    for j,(depth,face,side,pts) in enumerate(profiles):
        hill,emit=flat('Headland '+str(j),face,.78)
        nt=hill.node_tree
        coords=nt.nodes.new('ShaderNodeTexCoord').outputs['Generated']
        texture=waves(nt,coords,4.8,5,(3.7,1,.79))
        nt.links.new(ramp(nt,texture,[(.22,side),(.74,face)]),emit.inputs[0])
        points=[]
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            for k in range(int(x1-x0)):
                x=x0+k
                y=y0+k*(y1-y0)/(x1-x0)+.67*sin(x*.68)+.94*sin(.197*x)+rng.uniform(-1.8,1.8)
                points.append((x,y))
        top=[screen(x,y,depth) for x,y in points]
        base=[screen(x,171.5+j*2,depth) for x,y in points]
        grid([top,base],hill,False,False,False,False)
        flush('Shore '+str(j))
    sea,emit=flat('Bay','465876',.82)
    nt=sea.node_tree
    coords=nt.nodes.new('ShaderNodeTexCoord').outputs['Generated']
    swell=waves(nt,coords,5,4,(2.8,1,5.1))
    nt.links.new(ramp(nt,swell,[(.18,'26334b'),(.6,'515e7b'),(.82,'ae91a2')]),emit.inputs[0])
    mesh([screen(x,y,35) for x,y in [(77,242),(1401,242),(1401,169),(77,169)]],[(0,1,2,3)],sea,False)
    flush('Bay')
    # Buildings on the far quay are seen through a long lens.
    lights=[flat('Cabin '+str(i),h,v)[0] for i,(h,v) in enumerate([('ff9955',3.1),('fcd280',8),('d6e4ff',5),('cc6143',1.8)])]
    for k in range(95):
        x=rng.uniform(927,1226)
        y=172-(x-920)*.035-rng.uniform(0,5.6)
        r=rng.uniform(.28,1.14)
        sphere(screen(x,y,21),21*r,rng.choice(lights),10)
    flush('Quayside')
    # Waterfront parapet, reflector strip and railing.
    parapet=mat('Sea wall','383849',.07,.66,grain=(82,.52,.001))
    curb=mat('Painted edge','c2aa8e',.026,.36)
    shutters=mat('Post paint','272732',.2,.36)
    run=[shore(x,y) for x,y in curve('M812 180 Q1026 181 1066 191 C1122 204 1176 215 1223 225',34)]
    grid([[p+V(q) for p in run] for q in [(0,0,12),(0,-63,14),(0,-68,-34),(0,0,-35)]],parapet,True)
    # Slender dark poles at equal intervals into the depth of the picture.
    for dy in [48,93]:
        tube([p+V((0,-dy,0)) for p in run],3,shutters,9)
    for a,b in zip(run,run[1:]):
        n=int(length(a,b)/440)+1
        for k in range(n):
            base=mix(a,b,k/n)
            rod(base,base+V((0,-96,0)),3,shutters,9)
    lamps,light=flat('Lamp glass','ffb263',26)
    trail=curve('M905 179 Q1064 184 1110 204 C1172 228 1153 251 1084 264',54)
    for r,v,m in [(0,7,curb),(11,8,paint)]:
        grid([[shore(x-vv,y)-V((0,3.7,0)) for x,y in trail]for vv in [r,r+v]],m,False,False,False,False)
    for i,(x,y,h) in enumerate([(1057,186,314),(1066,188,359),(1078,191,371),(1092,195,393),(1116,200,436),(1145,207,505),(1186,218,532)]):
        base=shore(x,y)
        top=base-V((0,h,0))
        rod(base,top,7,shutters,9,1.2,4.6)
        rod(base,base-V((0,62,0)),13,shutters,12)
        rod(top,top+V((0,36,0)),9,iron,11)
        sphere(top,29,lamps,15,22,27)
        sphere(top-V((0,17,0)),36,iron,12,13,31)
    for k in range(24):
        x=1054+k*6
        base=shore(x,185+(x-1054)*.208)
        p=base-V((0,134,0))
        rod(base,p,3.94,shutters,10)
        sphere(p,9.8,lamps,12)
    flush('Promenade')

def roadbed():
    # Aggregate, wet crevices and smooth pooled water have different normals.
    wet=mat('Wet stone','151c27',.125,.236,.32)
    nt=wet.node_tree
    bs=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    coords=nt.nodes.new('ShaderNodeTexCoord').outputs['Object']
    broad=waves(nt,coords,1.45,6)
    patches=waves(nt,coords,16,6)
    aggregate=waves(nt,coords,115,3)
    dust=waves(nt,coords,634,2)
    mix=lambda a,b,t:operation(nt,'ADD',operation(nt,'MULTIPLY',a,1-t),operation(nt,'MULTIPLY',b,t))
    depth=mix(mix(broad,patches,.42),aggregate,.37)
    rough=ramp(nt,depth,[(.34,.16),(.507,.225),(.573,.39),(.673,.49)])
    nt.links.new(rough,bs.inputs['Roughness'])
    nt.links.new(operation(nt,'MULTIPLY',rough,.84),bs.inputs['Coat Roughness'])
    nt.links.new(ramp(nt,mix(aggregate,broad,.38),[(.22,'10151e'),(.49,'172740'),(.67,'495777')]),bs.inputs['Base Color'])
    cell=nt.nodes.new('ShaderNodeTexVoronoi')
    nt.links.new(coords,cell.inputs['Vector'])
    cell.inputs['Scale'].default_value=171
    cell.feature='DISTANCE_TO_EDGE'
    chip=cell.outputs['Distance']
    relief=ramp(nt,chip,[(0,.22),(.068,.35),(.159,.46),(.411,.52)])
    height=mix(mix(mix(patches,aggregate,.65),dust,.192),relief,.41)
    # Small stones in the road pick up the vertical glints from the pier.
    pos=nt.nodes.new('ShaderNodeTexCoord').outputs['Window']
    split=nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(pos,split.inputs[0])
    line=split.outputs['X']
    stretch=split.outputs['Y']
    power=operation(nt,'MULTIPLY',ramp(nt,stretch,[(.0,.83),(.28,.6),(.51,.43),(.68,0)]),ramp(nt,chip,[(.035,.013),(.142,.029),(.178,.26),(.247,1.)]))
    streak=ramp(nt,operation(nt,'ADD',line,operation(nt,'MULTIPLY',operation(nt,'SUBTRACT',patches,.5),.148)),[(.48,'040208'),(.542,'170803'),(.569,'ff9344'),(.594,'241212'),(.668,'050506'),(.888,'10121b'),(.934,'211811'),(.982,'ffab56'),(.998,'ff8f4a')])
    nt.links.new(streak,bs.inputs['Emission Color'])
    nt.links.new(operation(nt,'MULTIPLY',power,13.84),bs.inputs['Emission Strength'])
    for strength,key in [(1.0,'Normal'),(.95,'Coat Normal')]:
        bump=nt.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value=strength
        bump.inputs['Distance'].default_value=.0066
        nt.links.new(height,bump.inputs['Height'])
        nt.links.new(bump.outputs['Normal'],bs.inputs[key])
    mesh([(-40000,477.55,7000),(40000,477.55,7000),(40000,477.55,-102000),(-40000,477.55,-102000)],[(0,1,2,3)],wet,False)
    # A shallow layer of aggregate. Flatten it locally where each wheel bears.
    from mathutils.noise import noise
    rng=random.Random(879)
    bed=[]
    for j in range(515):
        z=695-(j*4.09+max(0,j-198)**1.43*1.89)
        row=[]
        for i in range(438):
            x=70+i*3.09+rng.uniform(-.566,.566)
            smooth=min(1,math.hypot((x-451)/12,z/13),math.hypot((x-965)/12,z/13))
            rough=(.46*noise(V((x*.037,z*.033,1)))+.204*rng.uniform(-.67,1.23))
            row.append((x,476.67+rough*smooth,z+rng.uniform(-1.2,1.2)))
        bed.append(row)
    grid(bed,wet,False,False,False)
    flush('Road')


# The light probe is external, used solely for reflections and ambient light.
import sys
import hashlib
import argparse
from pathlib import Path

def setup():
    global paths,scene
    paths=dict(re.findall(r"export const (\w+)='([^']+)'",Path(__file__).with_name('roadster-profile.ts').read_text()))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    prefs=bpy.context.preferences.addons['cycles'].preferences
    if args.device!='CPU':
        prefs.compute_device_type=args.device
        prefs.refresh_devices()
        if not any(d.type==args.device for d in prefs.devices):
            raise RuntimeError("Selected device unavailable. Use --device CPU for a portable render.")
        for d in prefs.devices:d.use=(d.type==args.device)
        scene.cycles.device='GPU'
    scene.cycles.samples=args.samples
    scene.cycles.use_denoising=True
    scene.cycles.sample_clamp_indirect=14
    scene.cycles.max_bounces=9
    scene.cycles.glossy_bounces=6
    scene.cycles.diffuse_bounces=3
    scene.cycles.seed=613
    scene.render.resolution_x=round(args.resolution*853)
    scene.render.resolution_y=round(args.resolution*450)
    scene.render.resolution_percentage=100
    scene.render.threads_mode='FIXED'
    scene.render.threads=args.threads
    scene.render.image_settings.file_format='WEBP' if args.output.endswith('.webp') else 'PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.image_settings.quality=96
    scene.render.filepath=str(Path(args.output).resolve())
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=-.156
    scene.world=bpy.data.worlds.new('Dusk, looking east')
    world=scene.world
    if hasattr(world,'use_nodes'):world.use_nodes=True
    nt=world.node_tree
    nt.nodes.clear()
    bg=nt.nodes.new('ShaderNodeBackground')
    out=nt.nodes.new('ShaderNodeOutputWorld')
    nt.links.new(bg.outputs[0],out.inputs[0])
    env=nt.nodes.new('ShaderNodeTexEnvironment')
    probe=Path(args.probe).resolve()
    if hashlib.sha256(probe.read_bytes()).hexdigest()!='8ab772ee2db1a15c20d94ea8a27f7243277c6e9892226a05a523b1f864c306a0':raise ValueError('Unexpected light probe')
    env.image=bpy.data.images.load(str(probe))
    mp=nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Rotation'].default_value=(0,0,1.73)
    tc=nt.nodes.new('ShaderNodeTexCoord')
    nt.links.new(tc.outputs['Generated'],mp.inputs['Vector'])
    nt.links.new(mp.outputs['Vector'],env.inputs['Vector'])
    nt.links.new(env.outputs['Color'],bg.inputs['Color'])
    bg.inputs['Strength'].default_value=.245
    cam=bpy.data.cameras.new('Long lens')
    eye=bpy.data.objects.new('Side elevation',cam)
    bpy.context.collection.objects.link(eye)
    scene.camera=eye
    centre=point((733.5,282,0))
    origin=point((733.5,166,6500))
    distance=(centre-origin).length
    eye.location=origin
    eye.rotation_euler=(centre-origin).to_track_quat('-Z','Y').to_euler()
    cam.lens=distance*36*SCALE/853
    cam.sensor_width=36
    cam.clip_end=800
    cam.clip_start=.2
    cam.dof.use_dof=True
    cam.dof.focus_distance=distance-.06
    cam.dof.aperture_fstop=16
    cam.dof.aperture_blades=9

def area(name,loc,target,size,height,color,power,visible=True):
    light=bpy.data.lights.new(name,'AREA')
    light.shape='RECTANGLE'
    light.size=size
    light.size_y=height
    light.energy=power
    light.color=tone(color)[:3]
    ob=bpy.data.objects.new(name,light)
    bpy.context.collection.objects.link(ob)
    ob.location=V(loc)
    ob.rotation_euler=(V(target)-V(loc)).to_track_quat('-Z','Y').to_euler()
    if not visible:ob.visible_glossy=False
    return ob

def studio():
    area('Late sky',(-.81,-.93,2.79),(.17,0,.76),3.7,1.31,'c7dbff',59)
    area('Shore lamps',(2.61,.34,1.66),(.3,0,.66),.29,1.92,'ffb166',113)
    area('Window',(-2.75,-1,.86),(-.65,0,.6),1.65,1.04,'ffdebe',63)
    area('Sunset',(.18,1.3,.99),(0,0,.5),.35,.6,'ff9147',19)
    area('Low bounce',(.58,-1.8,.22),(-.08,0,.36),2.42,.124,'ffce9b',2.2)
    area('Blue hour',(.69,1.69,2.72),(.68,0,.63),3.6,1.3,'91bdff',121)

def render():
    setup()
    palette()
    wheel(451,354,False)
    wheel(965,354,True)
    chain()
    cycle()
    front()
    tank()
    seat()
    motor()
    studio()
    roadbed()
    waterfront()
    bpy.ops.render.render(write_still=True)

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--device',default='CPU',choices=['METAL','OPTIX','HIP','CPU','CUDA'])
    p.add_argument('--samples',default=128,type=int)
    p.add_argument('--resolution',default=3,type=float)
    p.add_argument('--threads',default=6,type=int)
    p.add_argument('--output',default='public/covers/roadster-dusk.webp')
    p.add_argument('--probe',default='proofs/salt_rock_beach_dusk_2k.hdr')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    render()
