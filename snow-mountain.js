// Cerro Nevado uses the same 1086 ? 362 canvas atlas coordinates for each source.
const snowImages={}
const snowLayerLabels={
 sky:'Cielo',far:'Cordillera lejana',near:'Cordillera intermedia',
 decoration:'Decoración',rock:'Roca',surface:'Nieve del sendero',cliffs:'Bordes de barrancos',
 obstacles:'Obstáculos',leia:'Leia',fog:'Niebla',weather:'Copos y viento',effects:'Efectos de juego',
 lighting:'Iluminación ambiental'
}
const snowLayers=Object.fromEntries(Object.keys(snowLayerLabels).map(name=>[name,true]))
for(const name of ["CN01","CN02","CN03","CN04","CN05","CN05B","CN06","CN07","CN07-2","CN08","CN09","CN10A","CN10B","CN12","CN13","CN14","EFECTOS","P02"]){
 const image=new Image()
 image.src="assets/cerro-nevado/"+name+".webp"
 snowImages[name]=image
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
 "CN14":[[10,8,1068,132],[10,145,1068,124],[10,283,1068,70]],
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
const snowLipSamples=[21,19,17,17,17,18,19,19,20,20,20,19,18,18,17,18,19,20,21,21,21,21,20,19,18,18,17,18,19,19,20,20,19,19,18,18,17,17,17,17,17,17,17,18,18,18,18,19,19,19,20,21,21,21,21,21,20,19,18,18,17,17,17,17,18,18,19,19,19,19,19,18,18,17,17,17,18,18,19,19,19,19,19,18,17,18,18,19,20,20,20,19,19,18,17,17,17,17,17,18,18,18,19,19,20,20,19,19,18,17,17,17,18,18,19,19,19,18,17,16,16,15,15,16]

let snowSurfacePattern
function getSnowSurfacePattern(){
 if(snowSurfacePattern||!snowImages.CN04.naturalWidth)return snowSurfacePattern
 const width=(snowLipSamples.length-1)*8
 const strip=document.createElement('canvas')
 strip.width=width
 strip.height=12
 const paint=strip.getContext('2d')
 // Sample only the paper snow in CN04. The procedural path defines its shape.
 for(let x=0;x<width;x++){
  const i=Math.floor(x/8)
  const top=Math.round(snowLipSamples[i]+(snowLipSamples[i+1]-snowLipSamples[i])*(x%8)/8)
  paint.drawImage(snowImages.CN04,48+x,top+3,1,12,x,0,1,12)
 }
 const tile=document.createElement('canvas')
 tile.width=width*2
 tile.height=24
 const ctx=tile.getContext('2d')
 for(let i=0;i<4;i++){
  const mirrorX=i%2,mirrorY=i>=2
  ctx.save()
  ctx.translate(mirrorX?tile.width:0,mirrorY?tile.height:0)
  ctx.scale(mirrorX?-1:1,mirrorY?-1:1)
  ctx.drawImage(strip,0,0)
  ctx.restore()
 }
 snowSurfacePattern=c.createPattern(tile,'repeat')
 return snowSurfacePattern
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

const snowMountainLayers={}
for(const [id,haze] of [['CN01',.42],['CN02',.19],['CN03',.23]]){
 const image=snowImages[id]
 const prepare=()=>{
  const crop=snowCrops[id][0],width=crop[2],height=crop[3]
  // Slide a single window across the strip. Mirrored edges meet without overlap.
  const strip=document.createElement('canvas')
  strip.width=width*3
  strip.height=height
  const ctx=strip.getContext('2d')
  for(let i=0;i<3;i++){
   ctx.save()
   ctx.translate((i+i%2)*width,0)
   if(i===1)ctx.scale(-1,1)
   ctx.drawImage(image,...crop,0,0,width,height)
   ctx.drawImage(image,...crop,0,0,width,height)
   ctx.restore()
  }
  ctx.globalCompositeOperation='source-atop'
  ctx.fillStyle=`rgba(202,221,233,${haze})`
  ctx.fillRect(0,0,strip.width,height)
  const night=document.createElement('canvas')
  night.width=strip.width
  night.height=height
  const shade=night.getContext('2d')
  shade.drawImage(strip,0,0)
  shade.globalCompositeOperation='source-atop'
  shade.fillStyle=id==='CN01'?'#3e557798':'#314b71a6'
  shade.fillRect(0,0,night.width,height)
  snowMountainLayers[id]={strip,night,width,height}
 }
 if(image.complete&&image.naturalWidth)prepare()
 else image.addEventListener('load',prepare,{once:true})
}
function drawSnowMountain(id,w,offset,bottom,width,night){
 const layer=snowMountainLayers[id]
 if(!layer)return
 const scale=Math.max(width,w+1)/layer.width
 const sourceX=snowModulo(offset/scale,layer.width*2)
 const height=layer.height*scale
 const window=[sourceX,0,w/scale,layer.height,0,bottom-height,w,height]
 if(night<1)c.drawImage(layer.strip,...window)
 if(night>0){
  c.save()
  c.globalAlpha=night
  c.drawImage(layer.night,...window)
  c.restore()
 }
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
function snowPanorama(id,index,w,offset,bottom,width,alpha=1){
 const from=Math.floor(offset/width)
 const to=Math.floor((offset+w)/width)
 c.save()
 c.globalAlpha=alpha
 for(let i=from;i<=to;i++)snowSprite(id,index,(i+.5)*width-offset,bottom,width+1,i%2!==0)
 c.restore()
}

const snowDecorationGroups={
 plants:[['CN06',[6,7,8,9,10,11]],['CN05B',[9,10,14,15,16]],['CN10A',[16]]],
 shrubs:[['CN06',[3,4,5,17]],['CN05B',[11,12,13]]],
 rocks:[['CN06',[0,1,2,12,13]],['CN05B',[3,7]],['CN08',[10,11,12]],['CN09',[11,12,13]],['CN10A',[15,17]]],
 trees:[['CN05',[0,1,2,3]],['CN05B',[0,1,2,4,5]]],
 landmarks:[['CN09',[0,1,2,3,4,5,6,7,8,9,10]],['CN10A',[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]],['CN05B',[6,8]],['CN06',[14,15,16]]]
}
const snowDecorationSprites=Object.fromEntries(Object.entries(snowDecorationGroups).map(([kind,groups])=>
 [kind,groups.flatMap(([id,indices])=>indices.map(index=>({id,index})))]))
const snowDecorationSizes={
 plants:[.23,.34],shrubs:[.34,.49],rocks:[.34,.46],trees:[1.5,1.83],landmarks:[.46,.66]
}
const snowDecorationSequence=['plants',null,'shrubs','rocks',null,'trees','plants',null,'landmarks','shrubs',null,'plants']
function drawSnowDecorations(w,worldLeft,baseline,night){
 const spacing=218
 const first=Math.floor((worldLeft-180)/spacing)
 const last=Math.floor((worldLeft+w+180)/spacing)
 const neighbors=[...snowObstaclesAlong(worldLeft-330,worldLeft+w+330)]
 for(let cell=first;cell<=last;cell++){
  const kind=snowDecorationSequence[snowModulo(cell,snowDecorationSequence.length)]
  if(!kind)continue
  const hash=Math.imul(cell^terrainSeed,0x9e3779b1)>>>0
  const variation=(hash>>>8)%101/100
  const position=cell*spacing+68+variation*82
  const sprites=snowDecorationSprites[kind]
  const {id,index}=sprites[hash%sprites.length]
  const crop=snowCrops[id][index]
  const [min,max]=snowDecorationSizes[kind]
  const height=snowLeiaHeight*(min+(max-min)*variation)
  const width=height*crop[2]/crop[3]
  if(nearTerrainGap(position,width*.5+35))continue
  if(neighbors.some(obstacle=>Math.abs(obstacle.position-position)<(width+snowObstacleWidth(obstacle.sticker))/2+55))continue
  const floor=terrainHeight(position)
  if(floor===null)continue
  const built=kind==='landmarks'||kind==='rocks'
  const {angle,drop}=snowGroundPose(position,width,built?.32:.14,built?.35:.11)
  snowSprite(id,index,position-worldLeft,baseline-floor+drop,width,variation>.53,night,angle)
 }
}

function highlandBackground(w,offset,seconds){
 const phase=skyPhase(seconds)
 const night=snowLayers.lighting?phase.nightBlend:0
 if(snowLayers.sky)drawSky(w,phase)
 else{
  c.fillStyle='#263449'
  c.fillRect(0,0,w,400)
 }
 const elevation=Math.max(-12,Math.min(105,terrainCamera))
 const distance=c.createLinearGradient(0,244,0,395)
 distance.addColorStop(0,'#bfd4e100')
 const horizon=[178-118*night,199-114*night,216-101*night].map(Math.round)
 distance.addColorStop(1,`rgb(${horizon.join(',')})`)
 c.fillStyle=distance
 c.fillRect(0,244,w,156)
 if(snowLayers.far)drawSnowMountain('CN01',w,offset*.071,287+elevation*.045,1040,night)
 const near=(terrainSeed&1)?'CN02':'CN03'
 if(snowLayers.near)drawSnowMountain(near,w,offset*.19,340+elevation*.09,1000,night)
 return night
}

let snowRockPattern
function getSnowRockPattern(){
 if(snowRockPattern||!snowImages['CN07-2'].naturalWidth)return snowRockPattern
 const tile=document.createElement('canvas')
 tile.width=648
 tile.height=180
 const ctx=tile.getContext('2d')
 ctx.fillStyle='#6a657a'
 ctx.fillRect(0,0,tile.width,tile.height)
 // Wrap staggered samples so the pattern has no tile seam in either direction.
 const samples=[[99,276,116,22],[275,276,335,23],[666,277,215,23],[927,276,64,24]]
 const patches=samples.map(crop=>{
  const patch=document.createElement('canvas')
  patch.width=crop[2]
  patch.height=80
  const paint=patch.getContext('2d')
  paint.drawImage(snowImages['CN07-2'],...crop,0,0,patch.width,patch.height)
  paint.globalCompositeOperation='destination-in'
  for(const [width,height] of [[patch.width,0],[0,patch.height]]){
   const fade=paint.createLinearGradient(0,0,width,height)
   fade.addColorStop(0,'#0000')
   fade.addColorStop(.14,'#000')
   fade.addColorStop(.86,'#000')
   fade.addColorStop(1,'#0000')
   paint.fillStyle=fade
   paint.fillRect(0,0,patch.width,patch.height)
  }
  return patch
 })
 for(let row=0;row<3;row++){
  const y=row*60-14
  let x=(row*137)%tile.width-32
  for(let i=0;i<patches.length;i++){
   const patch=patches[(i+row)%patches.length]
   for(const dx of [-tile.width,0,tile.width]){
    for(const dy of [-tile.height,0,tile.height])ctx.drawImage(patch,x+dx,y+dy)
   }
   x+=patch.width-34
  }
 }
 snowRockPattern=c.createPattern(tile,'repeat')
 return snowRockPattern
}

const snowCliffFaces=[]
snowImages.CN13.addEventListener('load',()=>{
 // Use the inside of each rock face, away from the white sticker perimeter.
 for(const [index,crop] of [[0,[966,89,72,65]],[1,[30,78,53,81]]]){
  const layer=document.createElement('canvas')
  layer.width=80
  layer.height=144
  const ctx=layer.getContext('2d')
  ctx.drawImage(snowImages.CN13,...crop,0,0,80,144)
  ctx.globalCompositeOperation='destination-in'
  const lateral=ctx.createLinearGradient(index?80:0,0,index?0:80,0)
  lateral.addColorStop(0,'#000')
  lateral.addColorStop(1,'#0000')
  ctx.fillStyle=lateral
  ctx.fillRect(0,0,80,144)
  const vertical=ctx.createLinearGradient(0,0,0,144)
  vertical.addColorStop(0,'#0000')
  vertical.addColorStop(.15,'#000')
  vertical.addColorStop(.62,'#000')
  vertical.addColorStop(1,'#0000')
  ctx.fillStyle=vertical
  ctx.fillRect(0,0,80,144)
  snowCliffFaces[index]=layer
 }
})
function drawSnowCliffs(left,top,right,bottom){
 if(snowCliffFaces.length!==2)return
 c.save()
 c.globalAlpha=.65
 c.drawImage(snowCliffFaces[0],left,top+27)
 c.drawImage(snowCliffFaces[1],right-80,bottom+27)
 c.restore()
}
function snowTerrainPaths(w,worldLeft,baseline){
 const first=Math.floor(worldLeft/terrainLength)
 const last=Math.floor((worldLeft+w)/terrainLength)
 const rock=new Path2D(),snow=new Path2D(),lip=new Path2D()
 const cliffs=[]
 for(let index=first-1;index<=last;index++){
  const chunk=terrainChunk(index),next=terrainChunk(index+1)
  const ridge=chunk.slopes[1].map(([x,level])=>[chunk.start+x-worldLeft,baseline-level])
  ridge.push(...next.slopes[0].slice(1).map(([x,level])=>[next.start+x-worldLeft,baseline-level]))
  const [left,top]=ridge[0],[right,bottom]=ridge.at(-1)
  if(right<0||left>w)continue
  cliffs.push([left,top,right,bottom])
  for(const path of [rock,snow,lip]){
   path.moveTo(left,top)
   for(let i=1;i<ridge.length;i++)path.lineTo(...ridge[i])
  }
  // Only the rim is part of the collision path. Below it the rock recedes naturally.
  rock.bezierCurveTo(right,bottom+29,right-18,bottom+63,right-21,bottom+100)
  rock.bezierCurveTo(right-26,bottom+157,right-46,bottom+192,right-38,720)
  rock.lineTo(left+38,720)
  rock.bezierCurveTo(left+46,top+192,left+26,top+157,left+21,top+100)
  rock.bezierCurveTo(left+18,top+63,left,top+29,left,top)
  rock.closePath()
  for(const [path,thickness,amplitude] of [[snow,26,3.5],[lip,7,1.8]]){
   path.lineTo(right,bottom+thickness)
   for(let i=ridge.length-1;i>0;i--){
    const [x,y]=ridge[i-1],[end,finish]=ridge[i]
    const steps=Math.max(1,Math.ceil((end-x)/11))
    for(let j=steps-1;j>=0;j--){
     const fraction=j/steps,px=x+(end-x)*fraction
     const edge=Math.min(1,(px-left)/18,(right-px)/18)
     const scallop=Math.sin((worldLeft+px)*.079)*amplitude+Math.sin((worldLeft+px)*.143)*amplitude*.33
     path.lineTo(px,y+(finish-y)*fraction+thickness+edge*scallop)
    }
   }
   path.closePath()
  }
 }
 return {rock,snow,lip,cliffs,first,last}
}
function paintSnowTexture(path,pattern,color,w,worldLeft,baseline,scale=1){
 c.save()
 c.clip(path)
 c.translate(-worldLeft,baseline)
 c.scale(scale,scale)
 c.fillStyle=pattern??color
 c.fillRect(worldLeft/scale,-680/scale,w/scale,1300/scale)
 c.restore()
}
function highlandRoad(w,offset,runnerX,baseline,night){
 const worldLeft=offset-runnerX
 const {rock,snow,lip,cliffs,first,last}=snowTerrainPaths(w,worldLeft,baseline)
 if(snowLayers.rock)paintSnowTexture(rock,getSnowRockPattern(),'#615b72',w,worldLeft,baseline,1.54)
 if(snowLayers.rock||snowLayers.cliffs){
  c.save()
  c.clip(rock)
  if(snowLayers.cliffs)for(const cliff of cliffs)drawSnowCliffs(...cliff)
  if(snowLayers.rock){
   const shadow=c.createLinearGradient(0,baseline-80,0,baseline+230)
   shadow.addColorStop(0,`rgba(37,45,66,${.04+night*.23})`)
   shadow.addColorStop(.54,`rgba(42,51,76,${.29+night*.19})`)
   shadow.addColorStop(1,'#273349cb')
   c.fillStyle=shadow
   c.fillRect(0,0,w,700)
  }
  c.restore()
 }
 if(snowLayers.surface){
  c.save()
  c.clip(rock)
  c.fillStyle='#b0c9de'
  c.fill(snow)
  c.save()
  c.globalAlpha=.68
  paintSnowTexture(snow,getSnowSurfacePattern(),'#d9e8f2',w,worldLeft,baseline,1.25)
  c.restore()
  c.fillStyle='#f1f6f8bf'
  c.fill(lip)
  if(night){
   c.globalAlpha=night*.31
   c.fillStyle='#53739a'
   c.fill(snow)
  }
  c.restore()
 }

 // Shade the open air of the gap below the playable edges.
 if(!snowLayers.fog)return
 for(let index=first;index<=last;index++){
  const chunk=terrainChunk(index)
  const x=chunk.start+chunk.gap-worldLeft
  const span=chunk.farEdge-chunk.gap
  const y=baseline-Math.min(chunk.slopes[0].at(-1)[1],chunk.slopes[1][0][1])
  if(x>w||x+span<0)continue
  c.save()
  const depth=c.createLinearGradient(0,y+82,0,y+236)
  depth.addColorStop(0,'#789cbc00')
  depth.addColorStop(1,night?'#607c9b66':'#789fb677')
  c.fillStyle=depth
  c.fillRect(x,y+82,span,517)
  c.restore()
 }
}

function highlandForeground(w,offset){
 if(snowLayers.fog)snowPanorama('CN14',2,w,offset*.61+skyElapsed*14,420,680,.085)
}
function drawSnowWeather(w,offset,seconds,night){
 const cols=27
 c.save()
 const gust=Math.sin(seconds*.91)*9
 for(let i=0;i<cols;i++){
  const speed=13+(i%7)*5
  const x=snowModulo(i*149.38+seconds*(speed*.39+6)+gust*Math.sin(i*.2)-offset*(.09+i%4*.035),w+48)-24
  const y=snowModulo(i*97.17+seconds*speed,430)-16
  const size=2.6+(i%6)*.72
  c.globalAlpha=(.24+i%5*.07)*(1-night*.17)
  snowSprite('CN12',i%6,x,y,size)
 }
 c.restore()
 const gustPhase=seconds%13
 if(gustPhase<2.4){
  const progress=gustPhase/2.4
  drawSnowMotion('windAlt',w*(-.15+1.3*progress),132,70,.87+.13*progress,true)
 }
}

const snowMotionCrops={
 land:[16,15,218,128],wind:[237,17,221,121],dash:[456,41,250,100],
 spiral:[715,4,217,138],glint:[936,4,125,136],
 iceImpact:[22,143,207,115],cracks:[230,176,225,81],
 run:[869,140,207,110],slide:[21,271,420,77],
 puff:[425,271,208,75],windAlt:[635,253,205,92],iceCluster:[850,250,201,106]
}
function drawSnowMotion(effect,x,y,width,age,weather=false){
 if(!weather&&!snowLayers.effects)return
 const image=snowImages.EFECTOS
 if(!image.naturalWidth)return
 const crop=snowMotionCrops[effect]
 const height=width*crop[3]/crop[2]
 c.save()
 c.globalAlpha=Math.max(0,1-age)*.88
 c.drawImage(image,...crop,x-width*.5,y-height,width,height)
 c.restore()
}
