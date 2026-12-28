// Crop coordinates use the dimensions of each in-game atlas.
const snowImages={}
const snowLayerLabels={
 sky:'Cielo',far:'Cordillera lejana · CN01',farAlt:'Cordillera lejana · CN02',near:'Montañas intermedias · CN03',
 forest:'Bosque lejano · CN15',hills:'Colinas · CN16',crags:'Roca ambiental · CN17',
 valley:'Valles · CN20',close:'Pinos cercanos',groundTrees:'Árboles del terreno · CN18',
 groundPlants:'Arbustos, plantas y hongos',signs:'Señalética · CN09',
 decoration:'Decoración',rock:'Roca',surface:'Nieve del sendero',cliffs:'Bordes de barrancos',
 obstacles:'Obstáculos',leia:'Leia',foreground:'Primer plano · CN19',
 fog:'Niebla de primer plano · CN14',weather:'Nevada · CN12',effects:'Efectos de juego',
 lighting:'Iluminación ambiental'
}
const snowActiveLayers=new Set(['sky','far','farAlt','forest','hills','crags','groundTrees','groundPlants','signs','rock','surface','cliffs','leia','fog','weather','lighting'])
const snowLayerControls=new Set([...snowActiveLayers,'valley'])
const snowLayers=Object.fromEntries(Object.keys(snowLayerLabels).map(name=>[name,snowActiveLayers.has(name)]))
const snowOptionalArt={CN01:'far',CN02:'farAlt',CN03:'near',CN05:'close',CN14:'fog',
 CN15:'forest',CN16:'hills',CN17:'crags',CN18:'groundTrees',CN19:'foreground',CN20:'valley'}
const snowBridgeInterval=6

function snowBridgeAt(section){
 if(section<=0)return section===0
 const block=Math.floor(section/snowBridgeInterval)
 if(block===0)return false
 const candidate=block*snowBridgeInterval+snowTerrainHash(block,2281)%3
 // Keep the regular wide ravines available for double jumps.
 return section===(candidate%5===3?candidate+1:candidate)
}

const snowBridgeDeck=[[110,103],[154,112],[199,119],[239,124],[280,124],[327,122],[366,115],[411,107],[442,103]]
const snowBridgeVerticalScale=.90

function snowBridgeDrop(progress){
 const [start,top]=snowBridgeDeck[0]
 const x=start+(snowBridgeDeck.at(-1)[0]-start)*progress
 for(let i=1;i<snowBridgeDeck.length;i++){
  const [right,y]=snowBridgeDeck[i]
  if(x>right)continue
  const [left,previousY]=snowBridgeDeck[i-1]
  return (previousY+(y-previousY)*(x-left)/(right-left)-top)*snowBridgeVerticalScale
 }
 return 0
}
// Ground anchor and lower silhouette measured in source pixels. Only suspended poses have clearance.
const snowRunFrames={
 14:{anchor:[365,528],clearance:10,sole:[[1,440],[11,463],[79,522],[90,528],[115,528],[697,453],[725,443]]},
 15:{anchor:[350,569],clearance:0,sole:[[4,465],[13,486],[26,498],[38,504],[553,569],[590,567],[719,542],[743,528],[753,503]]},
 16:{anchor:[340,515],clearance:0,sole:[[250,501],[267,512],[280,515],[471,514],[501,510],[520,497]]},
 17:{anchor:[310,511],clearance:7,sole:[[195,466],[215,481],[281,507],[298,511],[317,511],[335,506],[467,445],[494,422]]},
 18:{anchor:[328,571],clearance:0,sole:[[0,535],[6,551],[14,560],[26,567],[42,571],[82,571],[192,559]]},
 19:{anchor:[373,545],clearance:9,sole:[[0,452],[8,477],[18,487],[97,541],[123,545],[726,443]]},
 20:{anchor:[405,587],clearance:4,sole:[[1,529],[13,556],[38,573],[192,587],[721,575],[849,549],[863,540],[873,520]]},
 21:{anchor:[397,602],clearance:0,sole:[[173,503],[196,525],[443,600],[491,602],[651,597],[665,594],[678,587],[687,573]]}
}
let snowRunAngle=0

function snowSurfaceAngle(position,radius){
 const center=terrainHeight(position)
 if(center===null)return 0
 const left=terrainHeight(position-radius),right=terrainHeight(position+radius)
 const span=(left===null?0:radius)+(right===null?0:radius)
 return span?Math.atan2((left??center)-(right??center),span):0
}

function snowSurfaceSpan(position,radius){
 const chunk=terrainChunk(Math.floor(position/terrainLength))
 if(chunk.bridge)return [-radius,radius]
 return [
  position>=chunk.start+chunk.farEdge?Math.max(-radius,chunk.start+chunk.farEdge-position):-radius,
  position<=chunk.start+chunk.gap?Math.min(radius,chunk.start+chunk.gap-position):radius
 ]
}

function snowRunPose(frame,position,floor,scale,grounded,limit,dt){
 const target=grounded?Math.max(-limit,Math.min(limit,snowSurfaceAngle(position,24))):0
 snowRunAngle+=(target-snowRunAngle)*(1-Math.exp(-14*dt))
 snowRunAngle=Math.max(-limit,Math.min(limit,snowRunAngle))
 if(!frame)return

 const [ax,ay]=frame.anchor
 const angle=snowRunAngle,cos=Math.cos(angle),sin=Math.sin(angle)
 let support=-Infinity
 if(grounded){
  const [left,right]=snowSurfaceSpan(position,Math.max(ax,frame.sole.at(-1)[0]-ax,ay)*scale)
  const sole=frame.sole.map(([x,y])=>[
   ((x-ax)*cos-(y-ay)*sin)*scale,
   ((x-ax)*sin+(y-ay)*cos)*scale
  ])
  // Sample between contour vertices as well, so a crest between the paws is accounted for.
  for(let i=0;i<sole.length;i++){
   const [fromX,fromY]=sole[Math.max(0,i-1)], [toX,toY]=sole[i]
   const steps=Math.max(1,Math.ceil(Math.abs(toX-fromX)/3))
   for(let step=1;step<=steps;step++){
    const progress=step/steps
    const dx=fromX+(toX-fromX)*progress
    if(dx<left||dx>right)continue
    const surface=terrainHeight(position+dx)
    if(surface!==null)support=Math.max(support,fromY+(toY-fromY)*progress+surface-floor)
   }
  }
 }
 // Let the paw outline overlap the snow rim slightly during contact.
 const correction=Number.isFinite(support)?support-.75:0
 const airClearance=frame.clearance*scale/.23
 return {ax:ax*scale,ay:ay*scale,angle,lift:correction+airClearance,airClearance}
}

function drawSnowLeiaShadow(x,y,position,clearance,scale){
 const distance=Math.max(0,clearance)
 const proximity=Math.exp(-distance/58)
 const width=(38-9*proximity)*scale
 const [left,right]=snowSurfaceSpan(position,width)
 c.save()
 c.beginPath()
 c.rect(x+left,y-width*2,right-left,width*4)
 c.clip()
 c.translate(x,y+1)
 c.rotate(snowSurfaceAngle(position,12))
 c.scale(width,(5+2*proximity)*scale)
 const shadow=c.createRadialGradient(0,0,0,0,0,1)
 shadow.addColorStop(0,`rgba(30,47,70,${.28*proximity})`)
 shadow.addColorStop(1,'rgba(30,47,70,0)')
 c.fillStyle=shadow
 c.fillRect(-1,-1,2,2)
 c.restore()
}

function drawSnowRunDebug(x,baseline,position,anchorY,angle){
 c.save()
 c.lineWidth=1.5
 c.strokeStyle='#147786'
 if(terrainHeight(position)!==null){
  const [left,right]=snowSurfaceSpan(position,96)
  c.beginPath()
  c.moveTo(x+left,baseline-terrainHeight(position+left))
  for(let dx=left+3;dx<right;dx+=3)c.lineTo(x+dx,baseline-terrainHeight(position+dx))
  c.lineTo(x+right,baseline-terrainHeight(position+right))
  c.stroke()
 }
 c.translate(x,anchorY)
 c.save()
 c.rotate(angle)
 c.strokeStyle='#c02972'
 c.beginPath()
 c.moveTo(-23,0);c.lineTo(23,0)
 c.moveTo(0,-6);c.lineTo(0,6)
 c.stroke()
 c.restore()
 c.font='bold 12px system-ui'
 c.lineWidth=3
 c.strokeStyle='#fff'
 c.fillStyle='#88204d'
 const label=`${(-angle*180/Math.PI).toFixed(1)}°`
 c.strokeText(label,26,-9)
 c.fillText(label,26,-9)
 c.restore()
}

function loadSnowImage(name){
 const image=snowImages[name]
 if(!image.src)image.src='assets/cerro-nevado/'+name+'.webp'
}
for(const name of ["CN01","CN02","CN03","CN04","CN05","CN05B","CN06","CN07","CN07-2","CN08","CN09","CN10A","CN10B","CN12","CN13","CN14","CN15","CN16","CN17","CN18","CN19","CN20","EFECTOS","P02"]){
 snowImages[name]=new Image()
 if(!snowOptionalArt[name]||snowLayers[snowOptionalArt[name]])loadSnowImage(name)
}
const snowCrops={
 "CN01":[[0,100,1086,181]],
 "CN02":[[0,81,1086,205]],
 "CN03":[[0,62,1086,235]],
 "CN05":[[42,2,250,359],[330,68,207,293],[592,131,199,230],[843,94,208,267]],
 "CN05B":[[2,0,215,260],[202,15,133,177],[335,76,103,120],[440,75,249,114],[696,30,175,161],[840,4,246,344],[210,197,141,80],[357,196,168,77],[533,197,159,93],[702,197,102,87],[808,181,116,105],[1,258,176,101],[183,274,172,83],[367,272,148,85],[523,278,123,79],[656,281,102,74],[763,275,110,78]],
 "CN06":[[7,6,260,132],[270,46,180,86],[453,6,180,128],[637,33,158,101],[802,49,133,86],[937,18,140,117],[14,142,147,94],[171,144,148,92],[328,141,151,95],[486,142,114,94],[608,146,133,90],[748,139,136,97],[891,183,96,41],[993,191,81,33],[10,247,316,108],[338,241,213,115],[568,239,278,116],[860,228,204,128]],
 "CN07":[[0,97,1086,232]],
 "CN08":[[3,8,315,102],[333,6,293,106],[641,7,215,109],[908,3,164,105],[3,112,283,121],[301,115,271,119],[581,131,234,108],[829,135,251,108],[7,244,364,113],[383,245,336,110],[725,258,151,92],[881,275,109,69],[995,291,86,49]],
 "CN09":[[0,0,548,148],[573,7,513,138],[22,146,121,122],[150,145,155,123],[326,156,255,105],[600,153,281,115],[894,147,155,130],[1,266,306,94],[315,266,100,96],[409,266,102,96],[504,266,105,96],[602,269,199,89],[800,288,152,67],[956,295,130,58]],
 "CN10A":[[0,2,263,138],[266,5,135,134],[408,2,90,134],[505,5,164,134],[674,10,205,128],[880,3,205,137],[3,140,302,133],[303,139,141,122],[446,167,192,100],[638,137,91,148],[728,137,90,148],[814,137,90,146],[923,142,163,213],[2,277,275,81],[270,263,283,94],[557,285,134,67],[695,297,82,56],[777,283,145,71]],
 "CN12":[[23,65,216,236],[283,104,152,165],[485,131,111,122],[648,112,145,164],[846,141,100,103],[1001,165,59,59]],
 "CN13":[[8,4,477,229],[602,4,478,229],[8,235,523,117],[544,271,526,83]],
 "CN14":[[22,16,2132,260],[18,289,2136,246],[18,566,2137,138]],
 "CN18":[[13,59,548,621],[569,140,492,535],[1085,143,543,551],[1637,173,530,516]],
 "CN19":[[0,160,935,547],[1305,193,867,514]],
 "P02":[[8,7,231,123],[236,8,199,116],[426,4,199,120],[636,8,161,115],[807,24,114,85],[926,6,141,108],[8,124,223,132],[236,125,198,126],[444,136,146,108],[608,136,148,102],[757,140,165,101],[926,133,148,103],[10,248,222,108],[233,259,153,93],[375,270,112,77],[495,243,222,114],[723,264,157,83],[883,253,196,95]],
}
// Isolated alpha silhouettes for crops where neighboring stickers enter the rectangle.
const snowSpriteMasks={
 "CN05B:0": "M98,0 93,4 83,22 75,32 62,42 49,49 44,55 42,62 42,70 46,80 49,83 44,87 25,96 20,104 20,119 30,132 21,141 6,151 0,160 0,176 2,180 8,186 17,190 3,205 2,219 4,223 7,226 15,229 34,230 35,234 38,237 45,240 75,241 74,252 77,256 97,260 122,260 137,258 144,255 146,251 146,245 144,240 172,239 182,235 184,231 199,230 209,227 215,219 215,207 212,202 199,189 208,180 208,163 199,152 188,145 182,139 190,129 189,112 162,86 170,79 173,73 173,56 168,49 145,34 138,25 128,6 121,0Z",
 "CN05B:1": "M57,0 47,7 36,28 16,51 15,65 20,74 9,86 6,93 7,107 13,113 0,129 0,145 3,149 10,153 21,155 29,161 38,163 39,171 42,174 51,176 83,176 90,174 93,171 93,165 104,163 112,157 123,156 128,154 133,148 133,133 119,114 124,104 123,91 117,82 109,74 114,66 113,50 92,29 81,8 71,0Z",
 "CN05B:4": "M108,0 103,4 101,11 77,12 72,15 70,19 70,28 75,38 20,39 16,43 15,52 21,68 12,70 7,74 7,86 14,91 25,94 55,97 62,101 70,110 29,112 19,116 9,124 0,142 0,155 4,158 21,160 70,160 114,159 125,157 128,154 128,142 126,138 115,129 114,126 114,107 117,97 124,86 140,71 167,56 175,50 175,37 173,35 159,33 158,24 153,20 127,19 126,5 119,0Z",
 "CN05B:5": "M171,0 166,2 161,9 126,11 122,15 121,19 68,20 64,22 61,26 60,35 62,43 68,52 53,54 50,58 50,69 59,80 69,87 32,88 25,91 23,94 23,109 33,127 9,128 5,129 0,134 0,149 10,159 21,165 31,168 72,171 83,175 90,179 101,189 109,202 111,209 111,225 105,257 98,278 78,284 56,297 45,309 38,327 38,335 45,342 88,344 110,344 126,342 224,340 228,338 231,334 231,324 229,318 222,308 207,297 193,290 178,285 174,266 174,248 179,226 184,216 195,202 205,194 232,183 246,174 246,160 242,157 235,156 239,151 244,139 244,133 240,125 236,123 191,122 206,103 231,88 238,82 239,71 236,67 223,65 225,59 225,50 222,44 218,42 181,41 189,18 189,9 185,2 180,0Z",
 "CN05B:6": "M61,0 36,5 28,9 22,15 19,24 18,40 13,47 4,52 0,56 0,69 7,73 59,75 67,79 88,79 95,76 137,73 141,70 141,58 136,52 128,46 124,33 124,21 117,11 104,4 79,0Z",
 "CN05B:8": "M48,0 27,5 14,12 7,20 6,25 0,36 0,63 3,70 10,78 14,80 61,83 116,93 125,93 135,91 144,86 153,77 157,69 159,62 159,41 158,36 150,21 139,12 127,7 89,5 65,0Z",
 "CN05B:10": "M38,1 31,6 28,16 6,17 3,19 1,24 1,32 5,47 7,51 18,60 4,62 0,67 1,79 6,84 21,93 29,103 38,105 65,105 77,103 80,97 89,89 114,78 116,76 116,65 111,60 101,58 107,52 109,47 109,34 104,27 99,25 63,24 63,16 60,9 55,3 51,1Z",
 "CN05B:14": "M56,1 50,6 47,11 14,13 11,18 11,24 13,29 17,33 7,35 0,40 1,52 18,61 18,72 20,75 31,78 95,78 102,76 104,74 105,69 123,62 123,49 115,44 106,42 114,34 114,24 110,20 103,18 74,17 74,6 69,1Z",
 "CN05B:15": "M44,0 40,2 38,6 38,12 21,13 16,15 14,19 14,25 16,29 4,30 0,33 0,45 12,54 9,58 9,66 11,70 20,73 83,73 90,69 91,60 102,53 102,42 92,37 92,30 90,28 92,24 92,18 88,13 64,11 56,1 53,0Z",
 "CN05B:16": "M39,1 35,5 35,14 37,18 25,19 20,22 20,27 3,29 0,32 1,46 12,54 6,62 7,73 12,76 36,78 79,78 93,77 101,73 102,63 101,60 95,54 95,52 109,40 110,27 107,23 102,21 73,20 64,8 53,1Z",
 "CN06:17": "M86,0 69,4 56,11 47,18 39,28 38,34 33,42 33,54 35,58 30,60 21,69 18,75 18,81 15,87 15,93 17,98 7,105 0,114 0,123 3,126 10,127 197,127 201,126 204,123 204,114 193,101 183,95 186,89 186,81 183,73 183,68 179,60 172,53 157,46 157,42 153,35 151,27 137,13 120,4 104,0Z",
 "CN09:9": "M17,0 11,2 6,7 6,20 12,28 12,72 1,80 0,91 3,94 8,95 39,95 48,94 51,92 51,82 48,79 36,73 34,71 34,67 85,66 91,62 92,54 101,45 102,35 94,28 82,22 69,19 53,10 37,8 32,2 27,0Z",
 "CN09:10": "M17,0 11,2 6,8 6,19 12,27 12,72 1,80 0,92 2,94 9,95 40,95 48,94 51,90 51,85 49,81 34,72 34,67 82,66 86,64 89,60 89,55 98,48 104,40 105,28 100,23 80,21 60,10 38,8 33,2 28,0Z",
 "CN09:11": "M103,1 88,6 68,19 57,21 41,29 32,39 30,43 29,53 27,55 20,56 10,60 2,68 0,72 0,83 4,87 8,88 166,88 189,85 194,83 196,81 195,71 199,66 199,58 195,55 184,54 183,42 166,40 164,37 164,30 162,24 159,19 148,9 139,4 128,1Z",
 "CN10A:13": "M94,0 44,4 13,11 6,14 1,19 0,31 8,52 14,63 19,68 31,70 36,75 71,76 101,80 113,80 228,77 250,74 252,71 252,63 250,59 259,57 266,48 275,27 275,13 273,10 263,6 224,0Z",
 "CN10A:14": "M93,1 78,9 68,18 62,27 41,28 31,31 23,36 11,49 9,58 0,72 0,85 3,88 9,90 89,94 146,94 269,89 278,87 283,83 283,70 277,61 277,54 275,50 268,44 260,33 246,24 239,22 181,21 175,16 167,14 157,6 139,4 133,1Z"
}
const snowBreakRows=[
 [[149,0,125,94],[302,0,126,94],[436,0,180,94],[626,0,166,94],[802,33,137,61]],
 [[142,94,122,102],[290,95,116,101],[410,94,186,101],[597,96,169,98],[779,111,162,83]],
 [[145,195,136,81],[296,195,137,81],[437,195,164,80],[615,196,152,79],[779,198,158,77]],
 [[132,276,153,83],[291,276,149,83],[431,276,171,83],[597,276,177,83],[778,305,162,54]]
]
function snowObstacle(id,index,width,halfHitbox,clearance,extra={}){
 return {image:snowImages[id],crop:snowCrops[id][index],width,halfHitbox,clearance,snow:true,...extra}
}
function snowBreakable(row,material,width,halfHitbox,clearance){
 const breakFrames=snowBreakRows[row]
 return {image:snowImages.CN10B,breakFrames,material,width,halfHitbox,clearance,snow:true}
}
const snowLow=[
 snowObstacle('CN08',11,104,30,44),
 snowObstacle('CN10A',8,114,39,49),
 snowObstacle('CN08',12,91,28,43),
 snowObstacle('CN06',14,132,48,42)
]
const snowHigh=[
 snowObstacle('CN08',10,181,49,108),
 snowObstacle('CN06',2,163,47,110),
 snowObstacle('CN10A',7,155,38,105)
]
const snowGates=[
 snowObstacle('CN08',8,238,43,81,{gate:'arch'}),
 snowObstacle('CN06',16,204,49,105,{gate:'branch'})
]
const snowBreakables=[
 snowBreakable(2,'ice',121,36,51),snowBreakable(3,'snowRock',144,49,58),
 snowBreakable(0,'snowWood',115,35,64),snowBreakable(1,'snowWood',106,32,67)
]
function snowModulo(value,length){return ((value%length)+length)%length}
function* snowObstaclesAlong(from,to){
 for(let index=Math.max(0,Math.floor(from/terrainLength));index<=Math.floor(to/terrainLength);index++){
  const chunk=terrainChunk(index)
  const placements=[[276,snowBreakables[index%4]]]
  if(chunk.farEdge-chunk.gap<200){
   const variant=Math.floor(index/2)
   const afterGap=index%2===0?snowGates[variant%2]:
    index%4===1?snowHigh[variant%3]:snowLow[variant%4]
   placements.push([chunk.farEdge+154,afterGap],[1266,snowBreakables[(index+1)%4]])
  }else placements.push([chunk.farEdge+134,snowLow[index%4]])
  for(const [at,sticker] of placements){
   const position=chunk.start+at
   if(position>=from&&position<=to&&!nearTerrainGap(position,sticker.halfHitbox+55))yield {position,sticker}
  }
 }
}
function isRoadGate(sticker){return Boolean(sticker.front||sticker.gate)}
// The standing frame is alpha-trimmed to 571 px. Gameplay renders it at .25 ? .9.
const snowLeiaSpriteScale=.70
const snowLeiaHeight=571*.25*.9
function snowObstacleWidth(sticker){
 const crop=sticker.breakFrames?.[0]??sticker.crop
 const ratio=crop[2]/crop[3]
 if(sticker.gate==='arch')return 366
 if(sticker.gate==='branch')return 238
 const high=sticker.clearance>=100
 const height=Math.min(snowLeiaHeight*(high?1.02:.67),sticker.clearance*(high?1.14:1.20))
 return Math.min(sticker.width*1.13,height*ratio)
}
function snowGroundPose(position,width,footprint,maxTilt,inset=5){
 const floor=terrainHeight(position)??0
 const radius=Math.max(3,width*footprint)
 const before=terrainHeight(position-radius)??floor
 const after=terrainHeight(position+radius)??floor
 const angle=Math.max(-maxTilt,Math.min(maxTilt,Math.atan2(before-after,radius*2)))
 const reach=radius*Math.cos(angle),rise=radius*Math.sin(angle)
 const left=terrainHeight(position-reach)??floor
 const right=terrainHeight(position+reach)??floor
 // Sink only enough for both ends of the visible base to meet the snow.
 const drop=inset+Math.max(0,floor-left+rise,floor-right-rise)
 return {angle,drop}
}
function snowObstaclePose(sticker,position,width){
 const maxTilt=sticker.material==='snowWood'?.24:.46
 return snowGroundPose(position,width,.35,maxTilt,9)
}
function clipAboveSnow(position,x,y,extent){
 const ground=terrainHeight(position)??0
 c.beginPath()
 c.moveTo(x-extent,y-550)
 c.lineTo(x+extent,y-550)
 const steps=Math.ceil(extent*2/7)
 for(let i=0;i<=steps;i++){
  const dx=extent-i*extent*2/steps
  const floor=terrainHeight(position+dx)??ground
  c.lineTo(x+dx,y+ground-floor+3)
 }
 c.closePath()
 c.clip()
}
function drawSnowObstacleShadow(sticker,x,y,position){
 const width=snowObstacleWidth(sticker)
 const {angle}=snowObstaclePose(sticker,position,width)
 c.save()
 c.translate(x,y)
 c.rotate(angle)
 oval(0,1,width*.34,3,'#384c6a4c')
 c.restore()
}
function drawSnowObstacle(sticker,x,y,position,night){
 const crop=sticker.breakFrames?.[0]??sticker.crop
 const width=snowObstacleWidth(sticker),height=width*crop[3]/crop[2]
 const {angle,drop}=snowObstaclePose(sticker,position,width)
 c.save()
 clipAboveSnow(position,x,y,width*.65)
 c.translate(x,y+drop)
 c.rotate(angle)
 drawSnowOutlined(sticker.image,crop,-width/2,-height,width,night)
 c.restore()
}
const snowArchRearPath=new Path2D('M -24 -24 H 111 L 105 12 112 31 105 48 116 62 109 73 124 82 133 96 133 148 H -24 Z')
const snowBranchRearPath=new Path2D('M -24 -24 H 134 L 127 56 141 83 132 105 150 119 141 141 157 166 148 190 167 219 164 251 260 293 V 388 H -24 Z')
function clipSnowGateSide(rearPath,left,top,scale,width,height,foreground){
 const shape=new Path2D()
 if(foreground)shape.rect(left-12,top-12,width+24,height+24)
 // The rear overlaps the cut slightly. Only the complete silhouette gets a white edge.
 const overlap=foreground?0:1.15
 shape.addPath(rearPath,new DOMMatrix([scale,0,0,scale,left+overlap,top]))
 c.clip(shape,'evenodd')
}
function drawSnowGate(sticker,x,y,position,foreground,night){
 const {image,crop}=sticker
 if(!image.naturalWidth)return
 const width=snowObstacleWidth(sticker),scale=width/crop[2]
 c.save()
 clipAboveSnow(position,x,y,width*.7)
 if(sticker.gate==='arch'){
  // Like the paper-valley arch, the far footing goes behind Leia. The lintel
  // and the near footing stay together in front, with no horizontal cut.
  const shift=20,center=position+shift
  const base=terrainHeight(center)??terrainHeight(position)
  const {angle,drop}=snowGroundPose(center,width,.34,.53,8)
  const height=crop[3]*scale
  c.translate(x+shift,y+(terrainHeight(position)??base)-base+drop)
  c.rotate(angle)
  clipSnowGateSide(snowArchRearPath,-width/2,-height,scale,width,height,foreground)
  drawSnowOutlined(image,crop,-width/2,-height,width,night)
 }else{
  // Use the branches of the standing tree itself, with one trunk planted in the terrain.
  const dx=-65,root=position+dx
  const floor=terrainHeight(position)??0
  const base=terrainHeight(root)??floor
  const tree=snowCrops.CN05B[5],height=snowLeiaHeight*2
  const treeWidth=height*tree[2]/tree[3]
  const {drop}=snowGroundPose(root,treeWidth,.14,0,8)
  const rootX=x+dx,rootY=y+floor-base+drop
  const left=rootX-treeWidth*.40,top=rootY-height
  clipSnowGateSide(snowBranchRearPath,left,top,treeWidth/tree[2],treeWidth,height,foreground)
  c.translate(left+treeWidth,top)
  c.scale(-1,1)
  drawSnowOutlined(snowImages.CN05B,tree,0,0,treeWidth,night,snowSpriteMasks['CN05B:5'])
 }
 c.restore()
}
function drawSnowObstacleLayer(obstacles,y,foreground,night){
 if(!snowLayers.obstacles)return
 drawRoadObstacles(obstacles,y,foreground,night)
}

const snowNightAtlases=[new WeakMap(),new WeakMap()]
function snowNightAtlas(image,decoration){
 const cache=snowNightAtlases[Number(decoration)]
 let shade=cache.get(image)
 if(!shade){
  shade=document.createElement('canvas')
  shade.width=image.naturalWidth??image.width
  shade.height=image.naturalHeight??image.height
  const ctx=shade.getContext('2d')
  ctx.drawImage(image,0,0)
  ctx.globalCompositeOperation='source-atop'
  ctx.fillStyle=decoration?'#40567558':'#52678737'
  ctx.fillRect(0,0,shade.width,shade.height)
  cache.set(image,shade)
 }
 return shade
}
function drawSnowLit(image,night,decoration,...rectangle){
 if(!night||image.complete===false){
  c.drawImage(image,...rectangle)
  return
 }
 const shade=snowNightAtlas(image,decoration)
 if(night<1){
  c.drawImage(image,...rectangle)
  c.save()
  c.globalAlpha*=night
  c.drawImage(shade,...rectangle)
  c.restore()
 }else c.drawImage(shade,...rectangle)
}
const snowOutline=3
const outlinedSnowArt=new WeakMap()
function drawSnowOutlined(image,crop,left,top,width,night,mask){
 if(!image.complete||!image.naturalWidth)return
 const scale=width/crop[2],height=crop[3]*scale
 let frames=outlinedSnowArt.get(image)
 if(!frames){
  frames=new Map()
  outlinedSnowArt.set(image,frames)
 }
 function draw(nightFrame){
  const key=[...crop,width,nightFrame,mask??''].join(':')
  let layer=frames.get(key)
  if(!layer){
   const source=nightFrame?snowNightAtlas(image,false):image
   const path=mask?new Path2D(mask):null
   const paint=(ctx,x,y)=>{
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(scale,scale)
    if(path)ctx.clip(path)
    ctx.drawImage(source,...crop,0,0,crop[2],crop[3])
    ctx.restore()
   }
   layer=makeOutlinedSprite(width,height,snowOutline,paint)
   frames.set(key,layer)
  }
  c.drawImage(layer,left-snowOutline,top-snowOutline,layer.width/2,layer.height/2)
 }
 if(night<1)draw(false)
 if(night>0){
  c.save()
  c.globalAlpha*=night
  draw(true)
  c.restore()
 }
}
const snowCropCanvases=new Map()
function snowSprite(id,index,x,bottom,width,flip=false,night=0,angle=0){
 const source=snowImages[id],crop=snowCrops[id][index]
 if(!source.complete||!source.naturalWidth)return
 const key=id+':'+index
 const mask=snowSpriteMasks[key]
 let image=source,rectangle=crop
 if(mask){
  image=snowCropCanvases.get(key)
  if(!image){
   image=document.createElement('canvas')
   image.width=crop[2]
   image.height=crop[3]
   const ctx=image.getContext('2d')
   ctx.clip(new Path2D(mask))
   ctx.drawImage(source,...crop,0,0,image.width,image.height)
   snowCropCanvases.set(key,image)
  }
  rectangle=[0,0,image.width,image.height]
 }
 const height=width*crop[3]/crop[2]
 if(flip||angle){
  c.save()
  c.translate(x,bottom)
  c.rotate(angle)
  if(flip)c.scale(-1,1)
  drawSnowLit(image,night,true,...rectangle,-width/2,-height,width,height)
  c.restore()
 }else drawSnowLit(image,night,true,...rectangle,x-width/2,bottom-height,width,height)
}
function highlandBackground(w,worldLeft,seconds,cameraElevation,zoom,baseline){
 const phase=skyPhase(seconds)
 const night=snowLayers.lighting?phase.nightBlend:0
 if(snowLayers.sky)drawSky(w,phase,snowParallaxOffset(worldLeft,'sky'))
 else{
  c.fillStyle='#263449'
  c.fillRect(0,0,w,400)
 }
 const elevation=Math.max(-12,Math.min(105,cameraElevation))
 drawSnowLandscape(w,worldLeft,elevation,night,zoom,baseline)
 return night
}

// Interior swatches exclude the snow, sticker outlines and transparency around each rock.
const snowRockSwatches={
 CN07:[[253,274,152,43],[449,267,124,35],[714,269,138,31],[862,266,67,53]],
 'CN07-2':[[275,277,45,58],[383,274,91,58],[674,276,85,61],[804,274,78,43]],
 CN08:[[153,174,91,43],[384,184,93,31],[673,64,126,22]]
}
const snowPaperSwatches={
 CN04:[[140,20,43,10],[515,119,43,10],[290,220,43,10],[365,291,43,10]],
 CN07:[[265,207,74,16],[554,211,55,16]],
 'CN07-2':[[392,230,58,16],[839,232,56,15]]
}

function snowTerrainHash(x,y){
 let value=Math.imul(x^terrainSeed,0x9e3779b1)^Math.imul(y,0x85ebca6b)
 value=Math.imul(value^(value>>>16),0x7feb352d)
 return (value^(value>>>15))>>>0
}

function snowTerrainSwatch(image,rectangle){
 const [, ,width,height]=rectangle
 const patch=document.createElement('canvas')
 patch.width=width
 patch.height=height
 const paint=patch.getContext('2d')
 paint.drawImage(image,...rectangle,0,0,width,height)
 paint.globalCompositeOperation='destination-in'
 for(const [x,y] of [[width,0],[0,height]]){
  const fade=paint.createLinearGradient(0,0,x,y)
  fade.addColorStop(0,'#0000')
  fade.addColorStop(.20,'#000')
  fade.addColorStop(.80,'#000')
  fade.addColorStop(1,'#0000')
  paint.fillStyle=fade
  paint.fillRect(0,0,width,height)
 }
 return patch
}

function createSnowTerrainPattern(swatches,cellWidth,cellHeight,columns,rows,color){
 const sheets=Object.entries(swatches)
 if(sheets.some(([id])=>!snowImages[id].naturalWidth))return
 const patches=sheets.flatMap(([id,crops])=>crops.map(crop=>snowTerrainSwatch(snowImages[id],crop)))
 const tile=document.createElement('canvas')
 tile.width=columns*cellWidth
 tile.height=rows*cellHeight
 const paint=tile.getContext('2d')
 paint.fillStyle=color
 paint.fillRect(0,0,tile.width,tile.height)
 // Copy the same overlapping cells across both edges so the Canvas repeat stays seamless.
 const margin=Math.ceil(Math.max(...patches.map(patch=>{
  const scale=1.8*Math.max(cellWidth/patch.width,cellHeight/patch.height)
  return Math.max(patch.width*scale/cellWidth,patch.height*scale/cellHeight)/2
 })))+1
 for(let row=-margin;row<rows+margin;row++){
  for(let column=-margin;column<columns+margin;column++){
   const hash=snowTerrainHash(snowModulo(column,columns),snowModulo(row,rows))
   const patch=patches[hash%patches.length]
   const scale=(1.55+(hash>>>24)/1020)*Math.max(cellWidth/patch.width,cellHeight/patch.height)
   const width=patch.width*scale,height=patch.height*scale
   const x=(column+.22+((hash>>>8)&255)/455)*cellWidth
   const y=(row+.22+((hash>>>16)&255)/455)*cellHeight
   paint.save()
   paint.translate(x,y)
   if(hash&1)paint.scale(-1,1)
   paint.drawImage(patch,-width/2,-height/2,width,height)
   paint.restore()
  }
 }
 return c.createPattern(tile,'repeat')
}

let snowRockPattern,snowSurfacePattern

const snowCliffArt={width:176,height:144,top:-8,faces:[]}

function prepareSnowCliffFace(index){
 const art=snowEnvironmentSprite('cliffs','CN13',index)
 if(!art)return
 const {width,height}=snowCliffArt
 const fadeFace=source=>{
  const layer=document.createElement('canvas')
  layer.width=2*width
  layer.height=2*height
  const paint=layer.getContext('2d')
  paint.scale(2,2)
  paint.drawImage(source,0,0,width,height)
  paint.globalCompositeOperation='destination-in'
  // The inner end and the lower rock dissolve into the existing terrain.
  const inward=paint.createLinearGradient(index?0:width,0,index?width:0,0)
  inward.addColorStop(0,'#000')
  inward.addColorStop(.42,'#000')
  inward.addColorStop(1,'#0000')
  paint.fillStyle=inward
  paint.fillRect(0,0,width,height)
  const down=paint.createLinearGradient(0,0,0,height)
  down.addColorStop(0,'#0000')
  down.addColorStop(.12,'#000')
  down.addColorStop(.48,'#000')
  down.addColorStop(.90,'#0000')
  paint.fillStyle=down
  paint.fillRect(0,0,width,height)
  return layer
 }
 return {day:fadeFace(art.day),night:fadeFace(art.night)}
}

function drawSnowCliffFace(index,rim,y,night){
 const {width,height,top,faces}=snowCliffArt
 if(!snowImages.CN13.complete||!snowImages.CN13.naturalWidth)return
 const face=faces[index]??=prepareSnowCliffFace(index)
 if(!face)return
 const x=index?rim:rim-width
 c.drawImage(night===1?face.night:face.day,x,y+top,width,height)
 if(night>0&&night<1){
  c.save()
  c.globalAlpha*=night
  c.drawImage(face.night,x,y+top,width,height)
  c.restore()
 }
}
const snowTerrainMeshCache=new Map()

function snowCutNoise(x,spacing,salt){
 const cell=Math.floor(x/spacing),fraction=x/spacing-cell
 const left=snowTerrainHash(cell,salt)/0xffffffff
 const right=snowTerrainHash(cell+1,salt)/0xffffffff
 return 2*(left+(right-left)*fraction*fraction*(3-2*fraction))-1
}

function snowTerrainPaths(chunk,next){
 const cached=snowTerrainMeshCache.get(chunk.index)
 if(cached)return cached
 // One ridge per solid landmass. The boundary between chunks is an ordinary vertex.
 const ridge=chunk.slopes[1].map(([x,level])=>[chunk.start+x,-level])
 ridge.push(...next.slopes[0].slice(1).map(([x,level])=>[next.start+x,-level]))
 const [left,top]=ridge[0],[right,bottom]=ridge.at(-1)
 const rock=new Path2D(),snow=new Path2D(),paper=new Path2D(),lip=new Path2D(),cliffClip=new Path2D()
 const outerShadow=new Path2D(),innerShadow=new Path2D()
 const cuts=[[outerShadow,36,3.3],[innerShadow,30,3],[snow,25,2.8],[paper,17,2.2],[lip,6,1.2]]
 for(const path of [rock,cliffClip,...cuts.map(([path])=>path)]){
  path.moveTo(left,top)
  for(let i=1;i<ridge.length;i++)path.lineTo(...ridge[i])
 }
 // The snow lip starts at the physical edge. The rock recedes beneath the hanging ice.
 rock.bezierCurveTo(right,bottom+17,right-8,bottom+36,right-32,bottom+54)
 rock.bezierCurveTo(right-71,bottom+83,right-72,bottom+127,right-78,500)
 rock.lineTo(left+78,500)
 rock.bezierCurveTo(left+72,top+127,left+71,top+83,left+32,top+54)
 rock.bezierCurveTo(left+8,top+36,left,top+17,left,top)
 rock.closePath()
 // Clip the top to the ridge and let icicles hang past the receding rock.
 cliffClip.lineTo(right,500)
 cliffClip.lineTo(left,500)
 cliffClip.closePath()

 for(const [path,thickness] of cuts)path.lineTo(right,bottom+thickness)
 for(let i=ridge.length-1;i>0;i--){
  const [x,y]=ridge[i-1],[end,finish]=ridge[i]
  const steps=Math.max(1,Math.ceil((end-x)/9))
  for(let j=steps-1;j>=0;j--){
   const fraction=j/steps,px=x+(end-x)*fraction,py=y+(finish-y)*fraction
   const edge=Math.min(1,(px-left)/18,(right-px)/18)
   const depthScale=1+edge*(Math.min(1.22,1/Math.cos(snowSurfaceAngle(px,12)))-1)
   const grain=.68*snowCutNoise(px,36,17)+.32*snowCutNoise(px,14,41)
   for(const [path,thickness,amplitude] of cuts){
    path.lineTo(px,py+thickness*depthScale+grain*amplitude*edge)
   }
  }
 }
 for(const [path] of cuts)path.closePath()
 const mesh={ridge,rock,snow,paper,lip,outerShadow,innerShadow,cliffClip,cliffs:[left,top,right,bottom]}
 if(snowTerrainMeshCache.size>=12)snowTerrainMeshCache.delete(snowTerrainMeshCache.keys().next().value)
 snowTerrainMeshCache.set(chunk.index,mesh)
 return mesh
}

function highlandRoad(w,offset,runnerX,baseline,night){
 const worldLeft=offset-runnerX
 const first=Math.floor(worldLeft/terrainLength)
 const last=Math.floor((worldLeft+w)/terrainLength)
 c.save()
 c.translate(-worldLeft,baseline)
 let depth
 if(snowLayers.rock){
  snowRockPattern??=createSnowTerrainPattern(snowRockSwatches,80,52,32,10,'#62556d')
  depth=c.createLinearGradient(0,-125,0,245)
  depth.addColorStop(0,`rgba(38,43,62,${.02+night*.13})`)
  depth.addColorStop(.52,`rgba(38,43,62,${.10+night*.19})`)
  depth.addColorStop(1,`rgba(35,42,62,${.32+night*.20})`)
 }
 if(snowLayers.surface)snowSurfacePattern??=createSnowTerrainPattern(snowPaperSwatches,55,20,36,5,'#dce8f6')
 for(let index=first-1;index<=last;index++){
  const chunk=terrainChunk(index),next=terrainChunk(index+1)
  if(chunk.start+chunk.farEdge>worldLeft+w+24||next.start+next.gap<worldLeft-24)continue
  const {rock,snow,paper,lip,outerShadow,innerShadow,cliffClip,cliffs}=snowTerrainPaths(chunk,next)
  if(snowLayers.rock){
   c.fillStyle=snowRockPattern??'#62556d'
   c.fill(rock)
  }
  c.save()
  c.clip(rock)
  if(depth){
   c.fillStyle=depth
   // Use the clip for the depth wash without applying the rock silhouette twice.
   c.fillRect(worldLeft,-400,w,1000)
  }
  if(snowLayers.surface){
   if(snowLayers.rock){
    c.fillStyle='#20243c12'
    c.fill(outerShadow)
    c.fillStyle='#20243c1a'
    c.fill(innerShadow)
   }
   c.fillStyle='#aec8e0'
   c.fill(snow)
   c.fillStyle=snowSurfacePattern??'#dce8f6'
   c.fill(paper)
   c.fillStyle='#edf4fc70'
   c.fill(lip)
   if(night){
    c.globalAlpha=night*.31
    c.fillStyle='#53739a'
    c.fill(snow)
   }
  }
  c.restore()
  if(snowLayers.cliffs){
   const [left,top,right,bottom]=cliffs
   c.save()
   c.clip(cliffClip)
   if(left>=worldLeft-snowCliffArt.width)drawSnowCliffFace(1,left,top,night)
   if(right<=worldLeft+w+snowCliffArt.width)drawSnowCliffFace(0,right,bottom,night)
   c.restore()
  }
 }
 c.restore()

}

const snowFlurryLayers={
 distant:{salt:1361,density:.117,size:[1.25,4.3],fall:[20,37],drift:[3,8],opacity:[.36,.62],blur:0,flakes:[]},
 middle:{salt:1487,density:.053,size:[2.7,8.4],fall:[32,57],drift:[5,12],opacity:[.43,.72],blur:.085,flakes:[],sprites:[]},
 near:{salt:1637,density:.021,size:[5.2,14],fall:[42,74],drift:[8,17],opacity:[.34,.57],blur:.17,flakes:[],sprites:[]}
}
const snowFlurryShapes=[5,5,4,5,2,5,1,4]

function snowFlurryParticle(index,layer){
 const random=channel=>snowTerrainHash(index+1,layer.salt+channel)/0x100000000
 const range=([min,max],channel)=>min+(max-min)*random(channel)
 const [minSize,maxSize]=layer.size
 // Favor the smaller flakes while allowing a few large flakes across each plane.
 const size=minSize+(maxSize-minSize)*random(2)**1.35
 return {
  x:random(0),y:random(1),size,fall:range(layer.fall,3),
  drift:range(layer.drift,4),opacity:range(layer.opacity,5),sway:random(6)*2*Math.PI,
  shape:snowFlurryShapes[Math.floor(random(7)*snowFlurryShapes.length)]
 }
}

function prepareSnowFlurrySprite(image,shape,blur){
 const crop=snowCrops.CN12[shape]
 const width=48,height=Math.round(width*crop[3]/crop[2])
 const radius=width*blur,padding=Math.ceil(radius*3)
 const sprite=document.createElement('canvas')
 sprite.width=width+2*padding
 sprite.height=height+2*padding
 const paint=sprite.getContext('2d')
 // Bake the soft edges once per shape so the falling particles need no live blur.
 paint.filter=`blur(${radius}px)`
 paint.drawImage(image,...crop,padding,padding,width,height)
 return {sprite,width,padding}
}

function drawSnowWeather(w,seconds,night,plane){
 const image=snowImages.CN12
 if(!image.complete||!image.naturalWidth)return
 const layer=snowFlurryLayers[plane]
 const count=Math.ceil(w*layer.density)
 const margin=24,width=w+2*margin,height=snowViewportHeight+2*margin
 const breeze=Math.sin(seconds*.42)*10
 c.save()
 for(let i=0;i<count;i++){
  const flake=layer.flakes[i]??=snowFlurryParticle(i,layer)
  const sway=Math.sin(seconds*.95+flake.sway)*4
  const x=snowModulo(flake.x*width+seconds*flake.drift+sway+breeze,width)-margin
  const y=snowModulo(flake.y*height+seconds*flake.fall,height)-margin
  c.globalAlpha=flake.opacity*(1-night*.24)
  if(layer.blur){
   const {sprite,width,padding}=layer.sprites[flake.shape]??=prepareSnowFlurrySprite(image,flake.shape,layer.blur)
   const scale=flake.size/width
   c.drawImage(sprite,x-sprite.width*scale/2,y-(sprite.height-padding)*scale,sprite.width*scale,sprite.height*scale)
  }else snowSprite('CN12',flake.shape,x,y,flake.size)
 }
 c.restore()
}

const snowMotionCrops={
 land:[16,15,218,128],wind:[237,17,221,121],dash:[456,41,250,100],
 spiral:[715,4,217,138],glint:[936,4,125,136],
 iceImpact:[22,143,207,115],cracks:[230,176,225,81],
 run:[869,140,207,110],slide:[21,271,420,77],
 puff:[425,271,208,75],iceCluster:[850,250,201,106]
}
function drawSnowMotion(effect,x,y,width,age){
 if(!snowLayers.effects)return
 const image=snowImages.EFECTOS
 if(!image.naturalWidth)return
 const crop=snowMotionCrops[effect]
 const height=width*crop[3]/crop[2]
 c.save()
 c.globalAlpha=Math.max(0,1-age)*.88
 c.drawImage(image,...crop,x-width*.5,y-height,width,height)
 c.restore()
}
