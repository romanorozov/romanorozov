"""The agent roster. Writes roster.json: one record per agent, positions in game metres."""
import json
from pyproj import Transformer
T=Transformer.from_crs(4326,2056,always_xy=True)
A=[]
def team(t,rows):
    for r in rows:
        id,name,job=r[:3]; ll=r[3:5]
        a=dict(id=id,name=name,team=t,job=job)
        if len(ll)==2:
            e,n=T.transform(ll[1],ll[0]); a|=dict(x=round(e-2683000),z=round(1247500-n))
        A.append(a)
team('landmark',[
('grossmuenster','Grossmünster','Twin towers with their Gothic crowns, portals and the Zwingli door',47.3701,8.54398),
('fraumuenster','Fraumünster','Slender green spire, cloister and the Chagall windows',47.36972,8.54121),
('st-peter','St. Peter','The church with the largest clock face in Europe, showing the real time',47.3711,8.54072),
('wasserkirche','Wasserkirche and Helmhaus','The late Gothic church on the river and its arcaded hall',47.36964,8.5432),
('predigerkirche','Predigerkirche','High choir, slim neo-Gothic tower and Predigerplatz',47.3739,8.54546),
('hauptbahnhof','Hauptbahnhof','The 1871 triumphal arch front, Alfred Escher fountain and train hall',47.3779,8.5403),
('landesmuseum','Landesmuseum','Fairy-tale castle by Gull and the angular concrete wing of 2016',47.37926,8.54021),
('opernhaus','Opernhaus','Neo-baroque opera front with columns, statues and lamps',47.36495,8.54684),
('sechselaeutenplatz','Sechseläutenplatz','Vals quartzite square, loose chairs, water jets and the Böögg',47.3658,8.5458),
('bellevue','Bellevue','Oval tram shelter, Café Odeon corner and Sternen Grill',47.36715,8.5452),
('kunsthaus','Kunsthaus','Moser building, Chipperfield extension and Heimplatz',47.3706,8.5485),
('eth','ETH main building','Semper front, Gull dome and the Polyterrasse view',47.37637,8.54774),
('uzh','University of Zurich','Karl Moser tower with its stepped cap',47.3745,8.5487),
('polybahn','Polybahn','Red funicular climbing over Seilergraben, moving',47.3767,8.5452),
('rathaus','Rathaus and Rathausbrücke','Renaissance town hall standing in the Limmat',47.37151,8.54267),
('zunfthaeuser','Guild houses','Zunfthaus zur Meisen, Zimmerleuten, Rüden and Saffran',47.3708,8.5430),
('lindenhof','Lindenhof','Lime trees, big chess, the fountain and the old town view',47.3730,8.5408),
('paradeplatz','Paradeplatz','Tram shelter, Savoy, Sprüngli and the bank fronts',47.36975,8.53895),
('buerkliplatz','Bürkliplatz','Ship landing stage, Ganymed, music pavilion and flea market',47.3666,8.5409),
('quaibruecke','Quaibrücke','The lake bridge: flags, railings, tram tracks and lamps',47.3668,8.5430),
('altstadt-bridges','Old town bridges','Münsterbrücke, Rudolf-Brun-Brücke and Bahnhofbrücke railings and arches',47.3699,8.5424),
('frauenbad','River baths','Art nouveau Frauenbad and Männerbad am Schanzengraben',47.36846,8.54212),
('urania','Urania observatory','The domed tower, Jules Verne bar and the Urania parking ramp',47.3744,8.5396),
('bahnhofstrasse','Bahnhofstrasse','Lime tree avenue, flagships, Jelmoli and tram wires',47.3742,8.5383),
('lucy','Lucy, the Christmas lights','Thousands of falling lights above Bahnhofstrasse',47.3725,8.5387),
('prime-tower','Prime Tower','Green glass facets that widen as it rises, and its Annexe buildings',47.3861,8.51726),
('freitag','Freitag tower','Rusty stacked shipping containers',47.38566,8.51943),
('viadukt','Im Viadukt','Stone railway arches with shops, market hall and the path on top',47.3877,8.5262),
('letten','Letten river bath','Oberer Letten decks, lifeguard hut, bridge jumpers and power station',47.3871,8.5328),
('swissmill','Swissmill and Löwenbräu','The 118 m bare concrete grain silo and the red brewery',47.3896,8.5265),
('schiffbau','Schiffbau and Puls 5','Old shipbuilding halls, foundry and Turbinenplatz',47.3893,8.5186),
('toni','Toni-Areal and Hardbrücke','Dairy turned arts university, ramps, and the raised Hardbrücke',47.3899,8.5118),
('mobimo','Mobimo and Technopark','Mobimo Tower, Renaissance hotel and Technopark',47.38815,8.51434),
('hardau','Hardau and Lochergut','Four brown Hardau towers and the stepped Lochergut slab',47.38102,8.50967),
('letzigrund','Letzigrund stadium','Rust-red bowl with its leaning floodlight masts',47.3827,8.5038),
('europaallee','Europaallee and Sihlpost','Google blocks, Sihlpost tower and Negrellisteg bridge',47.3779,8.5345),
('stadelhofen','Stadelhofen station','Calatrava ribs, concrete canopy and the old station',47.3666,8.5485),
('kreis4','Volkshaus and Helvetiaplatz','Volkshaus, Helvetiaplatz, Langstrasse neon and St. Jakob',47.3755,8.52746),
('enge','Enge','Kirche Enge on its hill and the curved Bahnhof Enge',47.3634,8.5304),
('rote-fabrik','Rote Fabrik','Red brick lakeside factory covered in murals',47.3438,8.5362),
('seefeld','Zürichhorn','Pavillon Le Corbusier, China Garden and Tinguely’s Heureka',47.3553,8.5517),
('botanic','Botanical Garden','Three plexiglass domes on the slope',47.35892,8.56009),
('zoo','Zoo Zürich','Masoala rainforest hall, elephant park roof and flamingos',47.38466,8.57877),
('dolder','Dolder','Grand Hotel with its turrets and Foster wings, and the Dolderbahn',47.3729,8.5735),
('fifa','FIFA','FIFA headquarters and its flags on the Zürichberg',47.38159,8.57496),
('oerlikon','Hallenstadion and Messe','Hallenstadion, Messeturm and the open racing track',47.41145,8.55169),
('mfo-park','MFO-Park','Giant steel pergola overgrown with vines',47.4131,8.5400),
('andreasturm','Oerlikon towers','Andreasturm, Franklinturm and Oerlikon station',47.41304,8.54725),
('uetliberg','Uetliberg','Lookout tower, TV mast and red summit railway',47.34954,8.49136),
('sihlcity','Sihlcity','Paper mill chimney, mall and the Sihl motorway overhead',47.3585,8.5229),
])
team('quarter',[(i,n,'Shop fronts, colours, small scenes and a test ride through '+n,a,b) for i,n,a,b in [
('q-rathaus','Rathaus / Niederdorf',47.3728,8.5442),('q-hochschulen','Hochschulen',47.3725,8.5495),('q-lindenhof','Lindenhof',47.3718,8.5400),('q-city','City',47.3735,8.5345),
('q-wollishofen','Wollishofen',47.3435,8.5310),('q-leimbach','Leimbach',47.3340,8.5170),('q-enge','Enge',47.3610,8.5300),('q-altwiedikon','Alt-Wiedikon',47.3660,8.5170),
('q-friesenberg','Friesenberg',47.3610,8.5010),('q-sihlfeld','Sihlfeld',47.3735,8.5120),('q-werd','Werd',47.3718,8.5255),('q-langstrasse','Langstrasse',47.3775,8.5270),
('q-hard','Hard',47.3828,8.5090),('q-gewerbeschule','Gewerbeschule',47.3850,8.5320),('q-escherwyss','Escher Wyss',47.3905,8.5180),('q-fluntern','Fluntern',47.3800,8.5610),
('q-hottingen','Hottingen',47.3700,8.5620),('q-hirslanden','Hirslanden',47.3620,8.5720),('q-witikon','Witikon',47.3580,8.5920),('q-seefeld','Seefeld',47.3590,8.5530),
('q-muehlebach','Mühlebach',47.3615,8.5560),('q-weinegg','Weinegg',47.3540,8.5690),('q-albisrieden','Albisrieden',47.3750,8.4850),('q-altstetten','Altstetten',47.3890,8.4860),
('q-hoengg','Höngg',47.4025,8.4980),('q-wipkingen','Wipkingen',47.3940,8.5250),('q-unterstrass','Unterstrass',47.3870,8.5400),('q-oberstrass','Oberstrass',47.3870,8.5500),
('q-affoltern','Affoltern',47.4180,8.5120),('q-oerlikon','Oerlikon',47.4100,8.5450),('q-seebach','Seebach',47.4220,8.5450),('q-saatlen','Saatlen',47.4090,8.5670),
('q-schwamendingen','Schwamendingen-Mitte',47.4045,8.5720),('q-hirzenbach','Hirzenbach',47.4030,8.5860)]])
team('vehicle',[
('tram-cobra','Cobra tram','The rounded blue and white low-floor tram, seven sections'),
('tram-2000','Tram 2000','The angular 1980s tram with its folding doors'),
('tram-flexity','Flexity tram','The newest long tram'),
('bus-trolley','Trolleybus and buses','Swisstrolley with its poles on the wires, and city buses'),
('train-sbahn','S-Bahn and trains','Red double-deck S-Bahn, long-distance trains and the red SZU'),
('ship-lake','Lake ships','Paddle steamer Stadt Zürich and the Panta Rhei'),
('boat-limmat','Limmat boats','Glass-roofed river boats, pedalos and sailing boats'),
('cars','Cars','Hatchbacks, estates, an electric taxi and Zurich plates'),
('vans','Vans and trucks','Yellow post vans, delivery trucks and the bin lorry'),
('emergency','Police, ambulance and fire','Stadtpolizei, Schutz & Rettung, with two-tone horns'),
('bike-player','Your bicycle','The bike-share bike in full detail: handlebars, bell, display'),
('bikes-parked','Bikes and scooters','Parked bikes, cargo bikes, e-scooters and docks'),
])
team('street',[
('trees','Trees','Lime, plane, horse chestnut, spruce and bare winter crowns'),
('fountains','Fountains','Some of the 1,200 drinking fountains, from stone basins to iron posts'),
('tram-stops','Tram stops','Shelters, blue line boards, ticket machines and live departures'),
('street-lamps','Street lamps','Hanging wire lamps, old town lanterns and modern masts'),
('traffic-lights','Traffic lights','Swiss signals, bicycle lights and zebra crossings'),
('signs','Street signs','Blue name plates, yellow hiking signs and red cycle route signs'),
('overhead-wires','Overhead wires','Tram and trolleybus wires, span wires and masts'),
('benches-bins','Benches and bins','Green benches, Abfallhai bins, recycling points and post boxes'),
('kiosks','Kiosks and stands','Sausage stands, marroni huts, newspaper kiosks and terraces'),
('cobbles','Paving','Cobbles, granite setts, Vals quartzite, asphalt and tram bed'),
('facades','Facades','Shutters, bay windows, old town plaster, glass and concrete'),
('roofs','Roofs','Clay tiles, dormers, chimneys, solar panels and roof terraces'),
('railings-walls','Railings and walls','River railings, retaining walls, stairs and hedges'),
('christmas-market','Christmas market','Huts, the singing tree at Werdmühleplatz and mulled wine'),
])
team('life',[
('pedestrians','People','Walkers, shoppers, bankers, students and skiers on the way home'),
('cyclists','Cyclists','Commuters, couriers and cargo bikes with children'),
('birds','Birds','Swans, ducks, coots, gulls and pigeons that scatter'),
('dogs-cats','Dogs and cats','Dogs on leads and cats with cat ladders'),
('voices','What people say','Things people call out in Swiss German, High German and English'),
('river-swimmers','Bathers','Summer swimmers in the Limmat and winter dippers'),
])
team('system',[
('riding','Riding feel','Leaning, wheelies, hops, skids and tram track wobble'),
('traffic-brain','Traffic brain','Cars, trams and right of way on the real street network'),
('sky-weather','Sky and weather','Sun over Zurich, high fog, rain, snow and alpenglow'),
('night','Night','Lit windows, lamps, reflections and shop light'),
('water','Water','Lake and Limmat: ripples, reflections and wakes'),
('alps','Alps and horizon','The Glarus Alps beyond the lake, from true elevation'),
('sound','Sound','Freewheel, bell, trams, church bells on the hour, water'),
('city-map','City map','The camera climbs until Zurich lies below; click to land'),
('display','Display','Speed, street name, round map and finds'),
('finds','Finds','The collection book, hints and stamps'),
('docks','Bike docks','Take and return bikes at the real stations'),
('touch','Phone controls','Hold to pedal, slide to steer'),
('photo','Photo mode','Free camera, lenses and postcards'),
('opening','Opening','The first ten seconds: flight over the lake to your bike'),
])
team('tester',[
('t-old-town','Old town tester','Rides every lane between Central and Bellevue'),
('t-lake','Lakeside tester','Rides both lake shores'),
('t-west','Zürich West tester','Rides Kreis 4 and 5'),
('t-hills','Hill tester','Climbs Zürichberg, Dolder and Uetliberg'),
('t-north','North tester','Rides Oerlikon, Seebach and Affoltern'),
('t-speed','Frame rate tester','Finds and fixes what is slow'),
('t-seams','Seam tester','Hunts for gaps, floating things and flicker'),
('t-facts','Fact checker','Checks names, places and claims against sources'),
('t-german','Language checker','Checks German and Swiss German spelling'),
('t-newcomer','First-time player','Plays with no instructions and reports what confuses'),
])
if __name__=='__main__':
    ids=[a['id'] for a in A]; assert len(ids)==len(set(ids))
    json.dump(A,open(__file__.replace('.py','.json'),'w'),ensure_ascii=False,indent=0)
    import collections; print(len(A),collections.Counter(a['team'] for a in A))
