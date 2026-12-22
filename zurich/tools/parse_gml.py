"""swissBUILDINGS3D 3.0 CityGML -> pickled triangle soups in game metres (x east, y up from 406 m, z south)."""
import sys,re,zipfile,pickle,time,collections
import numpy as np, mapbox_earcut as ec
src,out=sys.argv[1:3]; t0=time.time()
E0,N0,H0=2683000,1247500,406
X0,X1,Z0,Z1=-5500,5000,-6000,5000
RS=re.compile(r'<bldg:(\w+Surface) gml:id.*?</bldg:\1>',re.S); PG=re.compile(r'<gml:Polygon.*?</gml:Polygon>',re.S)
PL=re.compile(r'<gml:posList[^>]*>([^<]+)<'); ID=re.compile(r'gml:id="ID_([^"]+)"')
AT=re.compile(r'name="(OBJEKTART|GEBAEUDE_NUTZUNG|DACH_MAX|GELAENDEPUNKT|NAME_KOMPLETT|EGID|GESAMTHOEHE)">\s*<gen:value>([^<]*)<')
def tris(pg):
    rings=[np.fromstring(r,sep=' ').reshape(-1,3)[:-1] for r in PL.findall(pg)]
    if not rings or len(rings[0])<3: return None
    v=np.vstack(rings); v=np.c_[v[:,0]-E0,v[:,2]-H0,-(v[:,1]-N0)]
    if len(rings)==1 and len(v)==3: return v[None]
    a=v[:len(rings[0])]; n=np.zeros(3); b=np.roll(a,-1,0)
    c=a-a[0]; d=b-a[0]; n=np.cross(c,d).sum(0); ax=int(np.argmax(abs(n)))
    if n[ax]==0: return None
    k=[i for i in range(3) if i!=ax]; p=v[:,k].astype(np.float64)
    idx=ec.triangulate_float64(p-p[0],np.cumsum([len(r) for r in rings]).astype(np.uint32)).reshape(-1,3)
    if not len(idx): return None
    T=v[idx]; tn=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); f=(tn@n)<0; T[f]=T[f][:,::-1]; return T
B=[];kinds=collections.Counter();arts=collections.Counter()
z=zipfile.ZipFile(src); f=z.open(z.infolist()[0]); buf=''
def do(m):
    i=ID.search(m); 
    q=PL.search(m)
    if not i or not q: return
    p=q.group(1).split()[:2]; x=float(p[0])-E0; zz=N0-float(p[1])
    if not(X0<x<X1 and Z0<zz<Z1): return
    at=dict(AT.findall(m)); S={}
    for s in RS.finditer(m):
        k=s.group(1); kinds[k]+=1
        if k=='GroundSurface': continue
        for pg in PG.findall(s.group(0)):
            t=tris(pg)
            if t is not None: S.setdefault(k,[]).append(t)
    arts[at.get('OBJEKTART')]+=1
    if S: B.append((i.group(1),at,{k:np.concatenate(v).astype(np.float32) for k,v in S.items()}))
while True:
    c=f.read(1<<24)
    if not c: break
    buf+=c.decode('utf8','replace'); parts=buf.split('</core:cityObjectMember>'); buf=parts.pop()
    for m in parts: do(m)
pickle.dump(B,open(out,'wb'),4)
print(src[-11:],len(B),'bldgs',sum(sum(len(t) for t in b[2].values()) for b in B),'tris',dict(kinds),dict(arts),round(time.time()-t0),'s',flush=True)
