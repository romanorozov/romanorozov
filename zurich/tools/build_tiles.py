"""Zurich world builder. Reads the raw layers in $RAW, writes data/b_<cx>_<cz>.bin (gzip) per 1 km block and data/city.bin.
Game metres: x = E-2683000, z = 1247500-N, y = altitude-406 (lake level).
Block file: u32 headerLength, JSON header (padded to 4), then the typed arrays the header lists [name,type,byteOffset,length]."""
import os,sys,json,gzip,pickle,glob,collections,math,struct,time
import numpy as np, pyarrow.parquet as pq, tifffile, shapely
from shapely import from_wkb,STRtree,LineString,Point,box,unary_union
from shapely.ops import substring
from pyproj import Transformer
from multiprocessing import Pool
RAW=os.environ['RAW']; OUT=os.path.join(os.path.dirname(__file__),'../data')
E0,N0,H0=2683000,1247500,406; BX=range(-6,5); BZ=range(-6,5); K=1000
TR=Transformer.from_crs(4326,2056,always_xy=True)
def loc(g):
    def f(c): e,n=TR.transform(c[:,0],c[:,1]); return np.c_[np.asarray(e)-E0,N0-np.asarray(n)]
    return shapely.transform(shapely.force_2d(g),f)
def rd(n,cols): return pq.read_table(f'{RAW}/ov/{n}.parquet',columns=cols).to_pylist()
# ---------- terrain: one big 2.5 m grid ----------
GX0,GZ0,GS=-6000,-6000,2.5; GN=int(11000/GS)+1
def terrain():
    big=np.full((5500,5500),np.nan,np.float32)  # 2 m cells, row = z, col = x
    for f in glob.glob(RAW+'/alti/*.tif'):
        e,n=map(int,os.path.basename(f)[:-4].split('-')); x=(e*1000-E0-GX0)//2; z=(N0-(n*1000+1000)-GZ0)//2
        a=tifffile.imread(f); a=np.where(a<100,np.nan,a)
        x0,z0=max(x,0),max(z,0); x1,z1=min(x+500,5500),min(z+500,5500)
        if x1>x0 and z1>z0: big[z0:z1,x0:x1]=a[z0-z:z1-z,x0-x:x1-x]
    # gaps (outside swissALTI selection): terrarium
    if np.isnan(big).any():
        from PIL import Image
        zz=14;n=2**zz; inv=Transformer.from_crs(2056,4326,always_xy=True)
        iz,ix=np.where(np.isnan(big)); lon,lat=inv.transform(ix*2+1+GX0+E0,N0-(iz*2+1+GZ0))
        px=(lon+180)/360*n*256; py=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n*256
        cache={}; tx=(px//256).astype(int); ty=(py//256).astype(int); out=np.zeros(len(ix),np.float32)
        for k in set(zip(tx.tolist(),ty.tolist())):
            m=(tx==k[0])&(ty==k[1]); fn=f'{RAW}/dem/14_{k[0]}_{k[1]}.png'
            if not os.path.exists(fn): out[m]=450; continue
            im=np.asarray(Image.open(fn).convert('RGB')).astype(np.float32); h=im[...,0]*256+im[...,1]+im[...,2]/256-32768
            out[m]=h[(py[m]%256).astype(int),(px[m]%256).astype(int)]
        big[iz,ix]=out
    g=np.arange(GN)*GS; p=np.clip(g/2-.5,0,5498.999); i=p.astype(int); f=(p-i).astype(np.float32)
    r=big[i]*(1-f)[:,None]+big[i+1]*f[:,None]; r=r[:,i]*(1-f)+r[:,i+1]*f
    return r-H0
def hAt(H,x,z):
    p=np.clip((np.asarray(x)-GX0)/GS,0,GN-1.001);q=np.clip((np.asarray(z)-GZ0)/GS,0,GN-1.001);i=p.astype(int);j=q.astype(int);f=p-i;g=q-j
    return (H[j,i]*(1-f)+H[j,i+1]*f)*(1-g)+(H[j+1,i]*(1-f)+H[j+1,i+1]*f)*g
# ---------- streets ----------
CL=['motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street','service','pedestrian','cycleway','footway','path','steps','track','tram','rail','funicular']
WD=dict(motorway=10.5,trunk=9.5,primary=11,secondary=9,tertiary=7.5,unclassified=6,residential=5.8,living_street=5,service=3.6,pedestrian=6,cycleway=2.4,footway=2.2,path=1.6,steps=2.4,track=3,tram=2.6,rail=2.8,funicular=2.4)
DRIVE=set(CL[:9])
def flags(r):
    S=collections.defaultdict(list)
    for k in('road_flags','rail_flags'):
        for f in r[k] or []:
            for v in f['values']: S[v].append(tuple(f['between'] or (0,1)))
    return S
def streets(H):
    out=[]; conn={}
    for r in rd('segment',['id','class','subclass','road_flags','rail_flags','level_rules','width_rules','road_surface','access_restrictions','names','geometry','connectors']):
        c=r['class']; c={'standard_gauge':'rail','narrow_gauge':'rail','unknown':'service','bridleway':'path'}.get(c,c)
        if c not in WD: continue
        F=flags(r)
        if any(k in F for k in('is_abandoned','is_disused','is_under_construction','is_indoor')): continue
        g=loc(from_wkb(r['geometry'])); L=g.length
        if L<.5: continue
        w=WD[c]; one=any(a['access_type']=='denied' and (a['when'] or {}).get('heading')=='backward' and not (a['when'] or {}).get('mode') for a in r['access_restrictions'] or [])
        if one and c in('primary','secondary','tertiary','trunk'): w*=.62
        for q in r['width_rules'] or []:
            if q['value'] and 1<q['value']<30: w=float(q['value'])
        sf=(r['road_surface'] or [{'value':''}])[0]['value']; nm=(r['names'] or {}).get('primary') or ''
        lv=max([q['value'] or 0 for q in r['level_rules'] or []]+[0])
        cuts=sorted({0,1,*[x for k in('is_bridge','is_tunnel') for b in F[k] for x in b]})
        cn=sorted((q['at'],q['connector_id']) for q in r['connectors'] or [])
        for a,b in zip(cuts,cuts[1:]):
            if (b-a)*L<.3: continue
            m=(a+b)/2; br=any(p<=m<=q for p,q in F['is_bridge']); tn=any(p<=m<=q for p,q in F['is_tunnel'])
            s=substring(g,a,b,normalized=True)
            if s.geom_type!='LineString': continue
            out.append(dict(c=c,w=round(w,1),one=one,name=nm,sf=sf,br=br,tn=tn,lv=lv,sub=r['subclass'],g=s,L=L,cn=[((t-a)/(b-a),i) for t,i in cn if a-1e-6<=t<=b+1e-6]))
    # bridge heights: harmonic between the abutments, lifted for clearance over streets and rails
    B=[s for s in out if s['br'] and not s['tn']]; G=[s for s in out if not s['br'] and not s['tn'] and s['c'] in DRIVE|{'rail','tram'}]
    tree=STRtree([s['g'] for s in G]); key=lambda p:(round(p[0],1),round(p[1],1))
    ends={key(p) for s in out if not s['br'] and not s['tn'] for p in s['g'].coords}
    idx={}; pts=[]; nb=collections.defaultdict(list)
    for s in B:
        n=max(1,int(s['g'].length/4)); ds=sorted({*np.linspace(0,s['g'].length,n+1).tolist(),*[s['g'].project(Point(p)) for p in s['g'].coords]}); ids=[]
        for d in ds:
            p=s['g'].interpolate(d).coords[0]; k=key(p)
            if k not in idx: idx[k]=len(pts); pts.append(p)
            if not ids or ids[-1]!=idx[k]: ids.append(idx[k])
        s['ids']=ids
        for a,b in zip(ids,ids[1:]):
            d=max(.2,math.dist(pts[a],pts[b])); nb[a].append((b,d)); nb[b].append((a,d))
    P=np.array(pts); gnd=hAt(H,P[:,0],P[:,1]); anch=np.array([key(p) in ends or len(nb[i])==1 for i,p in enumerate(pts)])
    import heapq
    dist=np.full(len(P),1e9); q=[(0.,i) for i in np.where(anch)[0]]; dist[anch]=0; heapq.heapify(q)
    while q:
        d,i=heapq.heappop(q)
        if d>dist[i]: continue
        for j,e in nb[i]:
            if d+e<dist[j]: dist[j]=d+e; heapq.heappush(q,(d+e,j))
    import scipy.sparse as sp, scipy.sparse.linalg as sl
    I,J,V=[],[],[]; rhs=np.zeros(len(P))
    for i in range(len(P)):
        if anch[i] or dist[i]>1e8: I.append(i);J.append(i);V.append(1);rhs[i]=gnd[i];continue
        t=0
        for j,e in nb[i]: I.append(i);J.append(j);V.append(-1/e);t+=1/e
        I.append(i);J.append(i);V.append(t)
    h=sl.spsolve(sp.csr_matrix((V,(I,J)),shape=(len(P),)*2),rhs)
    need=np.full(len(P),-1e9)
    for s in B:
        if s['g'].length<12 and s['c'] not in DRIVE: continue
        for k in tree.query(s['g'],predicate='crosses'):
            o=G[k]; x=s['g'].intersection(o['g'])
            for p in getattr(x,'geoms',[x]):
                if p.geom_type!='Point': continue
                c=(6.2 if o['c']=='rail' else 4.8)+float(hAt(H,p.x,p.y))
                for i in s['ids']:
                    if not anch[i]: need[i]=max(need[i],min(c-.05*max(0,math.dist(pts[i],(p.x,p.y))-6),gnd[i]+9))
    cap=np.array([max((gnd[j] for j in [i]),default=0) for i in range(len(P))])+.075*np.minimum(dist,400)+.3
    h=np.maximum(h,np.minimum(need,np.maximum(cap,h)))
    for _ in range(12):
        n2=h.copy()
        for i in range(len(P)):
            if not anch[i] and nb[i]: n2[i]=max(h[i]*.5+.5*np.mean([h[j] for j,_ in nb[i]]),min(need[i],cap[i]))
        h=n2
    for s in B: s['h']=[round(float(h[i]),2) for i in s['ids']]; s['p']=[pts[i] for i in s['ids']]
    return out
AR={'lake':1,'river':1,'canal':1,'reservoir':1,'water':1,'basin':1,'pond':1,'swimming_pool':1,'reflecting_pool':1,'fishpond':1,'ditch':0,'forest':2,'wood':2,'scrub':3,'shrubbery':3,'park':4,'grass':4,'meadow':4,'garden':4,'recreation_ground':4,'village_green':4,'farmland':5,'orchard':5,'vineyard':5,'allotments':6,'pitch':7,'track':8,'playground':9,'pedestrian':10,'plaza':10,'parking':11,'parking_space':11,'cemetery':12,'flowerbed':13,'beach':14,'sand':14,'grassland':4,'railway':15,'construction':16,'industrial':17,'commercial':17,'retail':17,'platform':18,'pier':19,'school':17,'schoolyard':17,'golf_course':4,'fairway':4,'green':4,'heath':4,'wetland':3}
PT=['tree','street_lamp','bench','waste_basket','fire_hydrant','drinking_water','fountain','bicycle_parking','bicycle_rental','traffic_signals','crossing','bus_stop','post_box','recycling','vending_machine','bollard','artwork','information','parking','stop','give_way','toilets','street_cabinet','flagpole','tram_stop','atm','shrub','viewpoint','power_pole','motorcycle_parking','kiosk_place']
SH=['food','cafe','bar','clothing','grocery','bakery','beauty','health','bank','hotel','book','sport','home','jewelry','office','other']
def shopcat(c):
    c=c or ''
    for k,ws in dict(cafe='cafe coffee tea_room',bar='bar pub lounge night_club',bakery='bakery confection chocol ice_cream',grocery='grocery supermarket convenience food_store butcher cheese wine',food='restaurant pizza kebab sushi fast_food food_',clothing='cloth shoe fashion boutique',beauty='beauty hair barber nail spa',health='pharmacy dentist doctor optic health clinic medic',bank='bank financial atm insur',hotel='hotel hostel accommod',book='book station news',sport='sport bicycle bike gym fitness',jewelry='jewel watch',home='furniture home florist hardware electron',office='profession lawyer consult agency software company').items():
        if any(w in c for w in ws.split()): return SH.index(k)
    return 15
def layers():
    A=[];P=[]
    for f in('water','land','land_use','infrastructure'):
        has=pq.read_schema(f'{RAW}/ov/{f}.parquet').names
        for r in rd(f,['class','subtype','geometry','level']+(['source_tags'] if 'source_tags' in has else [])):
            c=r['class']; g=None
            if c in PT:
                g=loc(from_wkb(r['geometry'])); 
                if g.geom_type=='Point' and (r['level'] or 0)>=0:
                    v=0; tg=dict(r.get('source_tags') or [])
                    if c=='tree': v={'needleleaved':1}.get(tg.get('leaf_type'),0) or {'Platanus':2,'Tilia':3,'Aesculus':4,'Acer':5,'Betula':6,'Prunus':7}.get((tg.get('genus') or tg.get('species') or '').split(' ')[0],0)
                    P.append((PT.index(c),g.x,g.y,v))
            if c in AR and AR[c] and (r['level'] or 0)>=0:
                g=g if g is not None else loc(from_wkb(r['geometry']))
                if g.geom_type.endswith('Polygon'): A.append((AR[c],shapely.make_valid(g)))
    S=[]
    for r in rd('place',['basic_category','geometry','confidence']):
        if (r['confidence'] or 0)<.5: continue
        g=loc(from_wkb(r['geometry'])); S.append((shopcat(r['basic_category']),g.x,g.y))
    return A,P,S
def buildings(H):
    B={}
    for f in sorted(glob.glob(RAW+'/bpk/*.pk')):
        for i,at,s in pickle.load(open(f,'rb')):
            if at.get('OBJEKTART')=='Unterirdisches Gebaeude': continue
            B.setdefault(i,(at,s))
    ov=rd('building',['names','class','subtype','height','num_floors','facade_color','roof_color','geometry']); og=[loc(from_wkb(r['geometry'])) for r in ov]; T=STRtree(og)
    R=[]; ids=list(B)
    C=np.array([np.concatenate(list(B[i][1].values())).reshape(-1,3).mean(0) for i in ids])
    q=T.query(shapely.points(C[:,0],C[:,2]),predicate='intersects'); m=dict(zip(q[0].tolist(),q[1].tolist()))
    for k,i in enumerate(ids): R.append((i,*B[i],C[k],ov[m[k]] if k in m else None))
    return R
OLD=None
def cls(at,o,c,h):
    a=at.get('OBJEKTART') or ''; k=(o or {}).get('class') or ''; s=(o or {}).get('subtype') or ''
    if 'Sakral' in a or a=='Kapelle' or k in('church','chapel','cathedral','synagogue'): return 5
    if a in('Flugdach','Offenes Gebaeude') or k=='roof': return 8
    if a in('Hochkamin','Lagertank','Turm','Mauer gross'): return 9
    if a=='Treibhaus' or k=='greenhouse': return 10
    x,z=c[0],c[2]
    if -420<x<520 and -950<z<900 and (x-60)**2/430**2+(z+150)**2/800**2<1: return 1
    if a=='Hochhaus' and h>30 or s=='commercial' and h>16 or k in('office','commercial') : return 2
    if s=='industrial' or k in('industrial','warehouse','factory','hangar','train_station'): return 3
    if k in('house','detached','semidetached_house','terrace','bungalow','farm'): return 4
    if k in('garage','garages','shed','allotment_house','hut','carport') or h<4: return 6
    if s in('education','civic','medical','entertainment') or k in('school','university','hospital','public'): return 7
    return 0
def hexc(s):
    try: return int(s.lstrip('#'),16) if s and s.startswith('#') and len(s)==7 else 0
    except: return 0
def poly_out(g,x0,z0):
    out=[]
    for p in getattr(g,'geoms',[g]):
        if p.geom_type!='Polygon' or p.area<1: continue
        out.append([[int(round(v*10)) for x,z in list(r.coords)[:-1] for v in(x-x0,z-z0)] for r in [p.exterior,*p.interiors]])
    return out
def block(a):
    cx,cz=a; x0,z0=cx*K,cz*K; D=W; H=D['H']; bx=box(x0-2,z0-2,x0+K+2,z0+K+2); arr=[]; hd=dict(cx=cx,cz=cz)
    j,i=int((z0-GZ0)/GS),int((x0-GX0)/GS); t=H[j:j+401,i:i+401]; lo=float(t.min()); q=np.round((t-lo)*50).astype(np.int32)
    d=np.diff(q,axis=1,prepend=0); d[1:,0]=np.diff(q[:,0]); hd['tmin']=lo; arr.append(('terrain','Int16',d.astype(np.int16).ravel()))
    V,I,M=[],[],[]; nv=0;ni=0; names=[]; byl=min(float(t.min())-20,-20); hd['by']=byl
    for id_,at,s,c,o in D['Bk'].get(a,[]):
        wall=s.get('WallSurface',np.zeros((0,3,3),np.float32)); roof=np.concatenate([v for k,v in s.items() if k!='WallSurface'] or [np.zeros((0,3,3),np.float32)])
        al=np.concatenate([wall,roof]).reshape(-1,3).astype(np.float64); y0,y1=al[:,1].min(),al[:,1].max(); eave=float(roof[...,1].min()) if len(roof) else y1
        qz=np.c_[np.round((al[:,0]-x0+100)*50),np.round((al[:,1]-byl)*50),np.round((al[:,2]-z0+100)*50)].clip(0,65535).astype(np.uint16)
        u,inv=np.unique(qz,axis=0,return_inverse=True); inv=inv.reshape(-1,3); nw=len(wall)
        bad=(inv[:,0]==inv[:,1])|(inv[:,1]==inv[:,2])|(inv[:,0]==inv[:,2]); nw-=int(bad[:nw].sum()); inv=inv[~bad]
        nm=((o or {}).get('names') or {}).get('primary') or ''; 
        if nm: names.append([len(M),nm])
        g=float(hAt(H,c[0],c[2]))
        M.append([nv,ni,nw,len(inv)-nw,round(float(c[0]-x0),1),round(float(c[2]-z0),1),round(float(y0),2),round(float(y1),2),round(float(eave),2),round(g,2),cls(at,o,c,y1-g),int((o or {}).get('num_floors') or 0),hexc((o or {}).get('facade_color')),hexc((o or {}).get('roof_color')),id_[:8]])
        V.append(u);I.append(inv.astype(np.uint16) if len(u)<65536 else inv[:1].astype(np.uint16));nv+=len(u);ni+=len(inv)
    arr.append(('bv','Uint16',np.concatenate(V).ravel() if V else np.zeros(0,np.uint16))); arr.append(('bi','Uint16',np.concatenate(I).ravel() if I else np.zeros(0,np.uint16)))
    hd['b']=M; hd['bn']=names
    # streets clipped to the block
    rs=[];car=[]
    for k in D['St'].query(bx):
        s=D['S'][k]; 
        if s['tn']: continue
        g=s['g'].intersection(bx)
        if s['br']:
            m=s['g'].interpolate(.5,normalized=True)
            if not(x0<=m.x<x0+K and z0<=m.y<z0+K): continue
            rs.append([CL.index(s['c']),s['w'],s['name'],1|(2 if s['one'] else 0),[round(v,1) for p in s['p'] for v in(p[0]-x0,p[1]-z0)],s['h'],s['sf'][:3],s['lv']]); continue
        for l in getattr(g,'geoms',[g]):
            if l.geom_type!='LineString' or l.length<.5: continue
            l=l.simplify(.12); rs.append([CL.index(s['c']),s['w'],s['name'],(2 if s['one'] else 0)|(4 if s['sub']=='sidewalk' else 0)|(8 if s['sub']=='crosswalk' else 0),[round(v,1) for p in l.coords for v in(p[0]-x0,p[1]-z0)],0,s['sf'][:3],0])
            if s['c'] in DRIVE and s['c']!='service': car.append(l.buffer(s['w']/2,quad_segs=3))
    hd['r']=rs
    kb=[]
    if car:
        u=unary_union(car).intersection(box(x0,z0,x0+K,z0+K)); e=box(x0,z0,x0+K,z0+K).exterior
        l=u.boundary.difference(e.buffer(.05))
        for p in getattr(l,'geoms',[l]):
            if p.geom_type=='LineString' and p.length>2: kb.append([int(round(v*10)) for q in p.simplify(.1).coords for v in(q[0]-x0,q[1]-z0)])
    hd['k']=kb
    hd['a']=[]
    for k in D['At'].query(bx):
        c,g=D['A'][k]; 
        try: g=g.intersection(bx).simplify(.25)
        except Exception: continue
        for p in poly_out(g,x0,z0): hd['a'].append([c,p])
    def pts(L,n):
        r=[]
        for p in L:
            if not(x0<=p[1]<x0+K and z0<=p[2]<z0+K): continue
            ang=0; near=D['Dt'].query_nearest(Point(p[1],p[2]),max_distance=40)
            if len(near):
                g=D['Dg'][near[0]]; d=g.project(Point(p[1],p[2])); q=g.interpolate(d); e=g.interpolate(min(d+1,g.length)); f=g.interpolate(max(d-1,0))
                ang=math.atan2(q.x-p[1],q.y-p[2]) if math.dist((q.x,q.y),(p[1],p[2]))>.6 else math.atan2(e.x-f.x,e.y-f.y)+math.pi/2
            r+= [p[0],int((p[1]-x0)*10),int((p[2]-z0)*10),int(ang/math.pi*127)]+([p[3]] if n==5 else [])
        return np.array(r,np.int16)
    arr.append(('p','Int16',pts(D['P'],5))); arr.append(('s','Int16',pts(D['Sh'],4)))
    write(f'{OUT}/b_{cx}_{cz}.bin',hd,arr); return a,len(M),ni,os.path.getsize(f'{OUT}/b_{cx}_{cz}.bin')
def write(fn,hd,arr):
    off=0; hd['arr']=[]; bufs=[]
    for n,t,a in arr:
        b=a.tobytes(); hd['arr'].append([n,t,off,len(a)]); b+=b'\0'*(-len(b)%4); off+=len(b); bufs.append(b)
    j=json.dumps(hd,separators=(',',':'),ensure_ascii=False,default=lambda v:round(float(v),2)).encode(); j+=b' '*(-len(j)%4)
    open(fn,'wb').write(gzip.compress(struct.pack('<I',len(j))+j+b''.join(bufs),7,mtime=0))
def city():
    """whole-town overview: 50 m terrain, one box per building, street graph, rails"""
    H=W['H']; t=H[::20,::20]; hd=dict(x0=GX0,z0=GZ0,step=50,n=t.shape[0]); bb=[]
    for L in W['Bk'].values():
        for id_,at,s,c,o in L:
            v=np.concatenate(list(s.values())).reshape(-1,3); p=np.unique(np.round(v[:,[0,2]],1),axis=0)
            if len(p)<3: continue
            r=shapely.minimum_rotated_rectangle(shapely.multipoints(p))
            if r.geom_type!='Polygon' or r.area<30: continue
            q=np.array(r.exterior.coords); e=q[1]-q[0]; f=q[2]-q[1]; g=float(hAt(H,c[0],c[2])); m=q[:4].mean(0)
            hh=shapely.convex_hull(shapely.multipoints(p)).area/r.area; y1=v[:,1].max(); fl=1 if 'RoofSurface' in s and np.ptp(s['RoofSurface'][...,1])>2 and y1-g<28 else 0
            sc=math.sqrt(max(.5,min(1,hh)))
            bb+=[int(m[0]*4),int(m[1]*4),int(g*10),int((y1-g)*10),int(np.hypot(*e)*sc*10),int(np.hypot(*f)*sc*10),int(math.atan2(e[1],e[0])/math.pi*32000),fl*16+cls(at,o,c,y1-g)]
    nodes={}; edges=[]; NN=[]
    def node(i,p):
        if i not in nodes: nodes[i]=len(NN); NN.append([round(p.x,1),round(p.y,1)])
        return nodes[i]
    names={}; rails=[]
    for s in W['S']:
        if s['c'] in('tram','rail','funicular'): rails.append([CL.index(s['c']),(1 if s['br'] else 0)|(2 if s['tn'] else 0)|(4 if s['one'] else 0),[round(v,1) for p in s['g'].simplify(.2).coords for v in p]]); continue
        if s['tn'] or s['c'] not in DRIVE or s['c']=='service': continue
        c=s['cn']; g=s['g']
        c=[(0,('a',round(g.coords[0][0],1),round(g.coords[0][1],1)))]*(not c or c[0][0]>1e-6)+list(c)+[(1,('a',round(g.coords[-1][0],1),round(g.coords[-1][1],1)))]*(not c or c[-1][0]<1-1e-6)
        for (t0,i),(t1,j) in zip(c,c[1:]):
            if t1-t0<1e-6: continue
            q=substring(g,t0,t1,normalized=True)
            if q.geom_type!='LineString': continue
            a=node(i,Point(q.coords[0]));b=node(j,Point(q.coords[-1])); edges.append([a,b,CL.index(s['c']),s['w'],(1 if s['br'] else 0)|(2 if s['one'] else 0),names.setdefault(s['name'],len(names)),[round(v,1) for p in list(q.simplify(.3).coords)[1:-1] for v in p]])
    hd.update(nodes=NN,edges=edges,rails=rails,names=list(names))
    hd['water']=[p for c,g in W['A'] if c==1 and g.area>3000 for p in poly_out(g.simplify(2),0,0)]
    hd['woods']=[p for c,g in W['A'] if c==2 and g.area>4000 for p in poly_out(g.simplify(4),0,0)]
    hd['parks']=[p for c,g in W['A'] if c in(4,12) and g.area>4000 for p in poly_out(g.simplify(4),0,0)]
    write(OUT+'/city.bin',hd,[('t','Int16',np.round(t*20).astype(np.int16).ravel()),('bb','Int16',np.array(bb,np.int32).clip(-32768,32767).astype(np.int16))])
    return len(bb)//8,len(edges),len(rails),os.path.getsize(OUT+'/city.bin')
def cached(n,f):
    p=f'{RAW}/cache_{n}.pk'
    if os.path.exists(p) and '--fresh' not in sys.argv: return pickle.load(open(p,'rb'))
    t=time.time(); v=f(); pickle.dump(v,open(p,'wb'),4); print(n,round(time.time()-t),'s',flush=True); return v
if __name__=='__main__':
    H=cached('H',terrain); step=sys.argv[1] if len(sys.argv)>1 else 'all'
    jobs=dict(S=lambda:streets(H),L=layers,B=lambda:buildings(H))
    if step in jobs: cached(step,jobs[step]); sys.exit()
    S=cached('S',jobs['S']); A,P,Sh=cached('L',jobs['L']); B=cached('B',jobs['B'])
    Dg=[s['g'] for s in S if s['c'] in DRIVE|{'pedestrian','footway'} and not s['tn']]
    Bk=collections.defaultdict(list)
    for b in B: Bk[(math.floor(b[3][0]/K),math.floor(b[3][2]/K))].append(b)
    W=dict(H=H,S=S,St=STRtree([s['g'] for s in S]),A=A,At=STRtree([g for _,g in A]),P=P,Sh=Sh,Dg=Dg,Dt=STRtree(Dg),Bk=Bk)
    todo=[(x,z) for x in BX for z in BZ] if step!='one' else [(0,0),(-1,0),(0,-1),(-1,-1)]
    with Pool(4) as p:
        c=p.apply_async(city); tot=0
        for a,n,t,sz in p.imap_unordered(block,todo): tot+=sz; print(a,n,t,sz//1024,'KB',flush=True)
        print('city',c.get(),'total MB',round(tot/1e6,1))
