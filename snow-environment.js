const snowParallax={sky:0,far:.08,farAlt:.12,near:.20,forest:.30,hills:.45,crags:.50,valley:.40,close:.70,ground:1,foreground:1.15}
const snowLandscape={
 far:{id:'CN01',crop:snowCrops.CN01[0],height:151,anchor:268,vertical:.035,overlap:.025,
  windows:[[0,1],[0,.255],[.70,1]],opacity:1,solidSeams:true,
  tint:['#c3d9e72e','#3d54758a']},
 farAlt:{id:'CN02',crop:snowCrops.CN02[0],height:157,anchor:299,vertical:.045,overlap:.025,
  windows:[[0,1],[0,.27],[.65,1]],opacity:1,solidSeams:true,
  tint:['#bbd1e01c','#3a527081']},
 near:{id:'CN03',crop:snowCrops.CN03[0],height:145,anchor:292,vertical:.074,overlap:.13,
  windows:[[0,.82],[.43,1],[0,.49],[.10,1]],opacity:.89,
  tint:['#9ab4cb3b','#32496774']},
 forest:{id:'CN15',crop:[0,165,2172,384],height:109,anchor:314,vertical:.10,overlap:.028,
  windows:[[.038,1],[.038,.318],[.566,1]],opacity:1,solidSeams:true,
  tint:['#8baec438','#3a53766e']},
 hills:{id:'CN16',crop:[0,218,2172,481],height:128,anchor:368,vertical:.17,overlap:.028,
  windows:[[.027,1],[.027,.394],[.646,1]],opacity:1,solidSeams:true,
  tint:['#91a9bd28','#354e724f']},
 crags:{id:'CN17',crop:[0,77,2172,564],height:145,anchor:426,vertical:.21,overlap:.028,
  windows:[[.051,.794],[.051,.523],[.57,.794]],opacity:1,solidSeams:true,
  tint:['#93a8c234','#354a6e57']},
 valley:{id:'CN20',crop:[0,134,2172,587],height:170,anchor:444,vertical:.18,overlap:.028,
  windows:[[.025,1],[.025,.555],[.435,1]],opacity:1,solidSeams:true,
  tint:['#9cb5cd38','#3a537162']}
}
const snowFog={variant:'mixed',elevation:-137,heightRatio:.18,opacity:.45,scale:1}
const snowFogLayers=[
 {lift:.43,thickness:.61,density:.38,speed:7,period:37,offset:.16},
 {lift:.20,thickness:.76,density:.55,speed:12,period:29,offset:.36},
 {lift:0,thickness:.88,density:.88,speed:18,period:23,offset:0}
]
const snowFogPatterns=new Map()
const snowSectorConfig={length:2020,jitter:220,transition:340}
const snowEnvironment={
 close:{span:390,salt:237,dense:.82,counts:[1,2],height:[66,103],vertical:.28,
  open:{woodland:.21,rocky:.66,valley:.86,clear:.85},roots:{woodland:334,rocky:349,valley:366,clear:308},
  opacity:.96,palette:['#7795aa1e','#334b6861'],trim:2,kinds:['groups','groups','groups','pines']},
 groundTrees:{palette:['#0000','#334b6857'],trim:2},
 groundPlants:{palette:['#0000','#334b6857'],trim:2},
 signs:{palette:['#0000','#334b6857'],trim:2},
 cliffs:{palette:['#5d739512','#2e405c70'],trim:3},
 surface:{span:420,salt:383,open:.20,dense:.66,counts:[3,5],
  palette:['#94adbd18','#43597863'],trim:3,kinds:['plants','plants','plants','shrubs','rocks','wood']},
 foreground:{span:820,salt:587,open:.59,dense:1,counts:[1,1],height:[46,63],ground:412,vertical:.035,opacity:.86,
  palette:['#87a2ab18','#334b6857'],trim:2,kinds:['foreground']}
}
const snowEnvironmentArt={
 pines:[['CN05',0],['CN05',1],['CN05',2],['CN05',3],['CN05B',0],['CN05B',1],['CN05B',2]],
 groups:[['CN18',0],['CN18',1],['CN18',2],['CN18',3]],
 foreground:[['CN19',0],['CN19',1]],
 plants:[['CN06',6],['CN06',7],['CN06',8],['CN06',9],['CN06',10],['CN06',11],
  ['CN05B',9],['CN05B',10],['CN05B',14],['CN05B',15],['CN05B',16],['CN10A',16]],
 shrubs:[['CN06',3],['CN06',4],['CN05B',11],['CN05B',12],['CN05B',13]],
 rocks:[['CN06',0],['CN06',1],['CN05B',7],['CN09',11],['CN09',13]],
 wood:[['CN06',5],['CN06',15],['CN06',16],['CN05B',8]]
}
const snowSurfaceDecorationSize={plants:[.31,.43],shrubs:[.34,.47],rocks:[.23,.34],wood:[.24,.35]}
const snowEnvironmentCells=new Map()
const snowEnvironmentSprites=new Map()
const snowSectorBlocks=new Map()
const snowPanoramas={}

function snowParallaxOffset(worldLeft,plane){
 return worldLeft*snowParallax[plane]/(snowParallax.ground||1)
}

function snowSectorStart(index){
 const {length,jitter}=snowSectorConfig
 return index*length+jitter*(2*snowTerrainHash(index,613)/0xffffffff-1)
}

function snowSectorAt(position){
 let index=Math.floor(position/snowSectorConfig.length)
 if(position<snowSectorStart(index))index--
 else if(position>=snowSectorStart(index+1))index++
 return index
}

function snowSectorKind(index){
 const block=Math.floor(index/4)
 let kinds=snowSectorBlocks.get(block)
 if(!kinds){
  kinds=['woodland','rocky','valley','clear'].map((kind,i)=>({kind,order:snowTerrainHash(block,631+i)}))
   .sort((a,b)=>a.order-b.order).map(({kind})=>kind)
  const start=snowSectorStart(block*4),end=snowSectorStart(block*4+4)
  for(let section=Math.floor(start/terrainLength);section<=Math.floor(end/terrainLength);section++){
   const chunk=terrainChunk(section)
   if(chunk.farEdge-chunk.gap<250)continue
   const center=chunk.start+(chunk.farEdge+chunk.gap)/2
   if(center<start||center>=end)continue
   const destination=snowSectorAt(center)-block*4
   const source=kinds.indexOf('valley')
   ;[kinds[source],kinds[destination]]=[kinds[destination],kinds[source]]
   break
  }
  if(snowSectorBlocks.size>=32)snowSectorBlocks.delete(snowSectorBlocks.keys().next().value)
  snowSectorBlocks.set(block,kinds)
 }
 return kinds[snowModulo(index,4)]
}

function snowEnvironmentCell(plane,cell){
 const key=plane+':'+cell
 const cached=snowEnvironmentCells.get(key)
 if(cached)return cached
 const config=snowEnvironment[plane],start=cell*config.span
 const random=salt=>snowTerrainHash(cell,config.salt+salt)/0x100000000
 const rate=snowParallaxOffset(1,plane==='surface'?'ground':plane)
 const region=(start+config.span/2)/(rate||1)
 const biome=plane==='close'?snowSectorKind(snowSectorAt(region)):null
 const density=random(1)+.23*snowCutNoise(region,1600,7)
 const open=plane==='close'?config.open[biome]:config.open
 const count=density<open?0:config.counts[Number(density>=config.dense)]
 const center=config.span*(.33+.34*random(2))
 const radius=Math.min(config.span*.37,32+count*16)
 const neighbors=plane==='surface'&&count?[...snowObstaclesAlong(start-200,start+config.span+200)]:[]
 const items=[]
 let previous
 for(let i=0;i<count;i++){
  const pick=salt=>random(10+i*11+salt)
  const kind=config.kinds[Math.floor(pick(0)*config.kinds.length)]
  const choices=snowEnvironmentArt[kind]
  let choice=Math.floor(pick(1)*choices.length)
  if(choices[choice]===previous)choice=(choice+1)%choices.length
  const [id,index]=choices[choice]
  previous=choices[choice]
  const crop=snowCrops[id][index]
  const [min,max]=config.height??snowSurfaceDecorationSize[kind].map(size=>size*snowLeiaHeight)
  const height=(min+(max-min)*pick(2))*(plane==='close'&&kind==='pines'?.88:1)
  const width=height*crop[2]/crop[3]
  const spread=count===1?0:(2*i/(count-1)-1+(pick(3)-.5)*.46)*radius
  const inset=width/2+(plane==='surface'?9:0)
  const position=start+Math.max(inset,Math.min(config.span-inset,center+spread))
  const flip=plane==='surface'&&pick(4)<.5
  if(plane!=='surface'){
   const root=plane==='close'?config.roots[biome]+(pick(5)-.5)*8:config.ground
   items.push({id,index,position,width,height,flip,root})
   continue
  }
  if(nearTerrainGap(position,width/2+35))continue
  if(neighbors.some(o=>Math.abs(o.position-position)<(width+snowObstacleWidth(o.sticker))/2+60))continue
  if(items.some(o=>Math.abs(o.position-position)<(width+o.width)/2+13))continue
  const floor=terrainHeight(position)
  if(floor===null)continue
  const {angle,drop}=snowGroundPose(position,width,kind==='rocks'||kind==='wood'?.16:.08,.11,5)
  items.push({id,index,position,width,height,flip,angle,bottomOffset:drop-floor})
 }
 if(snowEnvironmentCells.size>=96)snowEnvironmentCells.delete(snowEnvironmentCells.keys().next().value)
 snowEnvironmentCells.set(key,items)
 return items
}

function snowVisibleEnvironment(plane,left,width,draw){
 const span=snowEnvironment[plane].span
 for(let cell=Math.floor((left-36)/span);cell<=Math.floor((left+width+36)/span);cell++){
  for(const item of snowEnvironmentCell(plane,cell)){
   if(item.position+item.width/2>=left&&item.position-item.width/2<=left+width)draw(item)
  }
 }
}

function snowEnvironmentSprite(plane,id,index){
 const key=plane+':'+id+':'+index
 if(snowEnvironmentSprites.has(key))return snowEnvironmentSprites.get(key)
 const source=snowImages[id]
 if(!source.naturalWidth)return
 const crop=snowCrops[id][index],width=crop[2],height=crop[3]
 const silhouette=document.createElement('canvas')
 silhouette.width=width
 silhouette.height=height
 const base=silhouette.getContext('2d')
 const mask=snowSpriteMasks[id+':'+index]
 if(mask)base.clip(new Path2D(mask))
 base.drawImage(source,...crop,0,0,width,height)
 const {trim,palette}=snowEnvironment[plane]
 const day=document.createElement('canvas')
 day.width=width
 day.height=height
 const paint=day.getContext('2d')
 paint.drawImage(silhouette,0,0)
 // Intersect shifted alpha masks to trim the baked perimeter, without reading pixel data.
 paint.globalCompositeOperation='destination-in'
 for(let i=0;i<8;i++){
  const angle=i*Math.PI/4
  paint.drawImage(silhouette,trim*Math.cos(angle),trim*Math.sin(angle))
 }
 if(plane==='foreground'){
  const edges=paint.createLinearGradient(0,0,width,0)
  edges.addColorStop(0,'#0000')
  edges.addColorStop(.16,'#000')
  edges.addColorStop(.84,'#000')
  edges.addColorStop(1,'#0000')
  paint.fillStyle=edges
  paint.fillRect(0,0,width,height)
 }
 const night=document.createElement('canvas')
 night.width=width
 night.height=height
 const shade=night.getContext('2d')
 shade.drawImage(day,0,0)
 for(const [ctx,tint] of [[paint,palette[0]],[shade,palette[1]]]){
  ctx.globalCompositeOperation='source-atop'
  ctx.fillStyle=tint
  ctx.fillRect(0,0,width,height)
 }
 const art={day,night}
 snowEnvironmentSprites.set(key,art)
 return art
}

for(const [plane,kind] of [['close','groups'],['groundTrees','groups'],['foreground','foreground']]){
 if(!snowLayers[plane])continue
 const id=snowEnvironmentArt[kind][0][0]
 const image=snowImages[id]
 const prepare=()=>{
  for(const [sheet,index] of snowEnvironmentArt[kind])snowEnvironmentSprite(plane,sheet,index)
 }
 if(image.complete&&image.naturalWidth)prepare()
 else image.addEventListener('load',prepare,{once:true})
}

function drawSnowEnvironmentSprite(plane,item,x,bottom,night){
 const art=snowEnvironmentSprite(plane,item.id,item.index)
 if(!art)return
 const {width,height,angle=0,flip}=item
 c.save()
 c.globalAlpha*=snowEnvironment[plane].opacity??1
 c.translate(x,bottom)
 if(angle)c.rotate(angle)
 if(flip)c.scale(-1,1)
 c.drawImage(night===1?art.night:art.day,-width/2,-height,width,height)
 if(night>0&&night<1){
  c.globalAlpha*=night
  c.drawImage(art.night,-width/2,-height,width,height)
 }
 c.restore()
}

function prepareSnowPanorama(plane){
 const config=snowLandscape[plane],image=snowImages[config.id]
 const detail=2
 const height=Math.round(config.height*detail)
 const crops=config.crops??config.windows.map(([left,right])=>{
  const [sx,sy,sw,sh]=config.crop
  return [sx+Math.round(sw*left),sy,Math.round(sw*(right-left)),sh]
 })
 const widths=crops.map(([, ,cropWidth,cropHeight])=>Math.round(cropWidth*height/cropHeight))
 const overlapBasis=config.crop?config.crop[2]*height/config.crop[3]:Math.min(...widths)
 const overlap=Math.round(overlapBasis*config.overlap)
 const strides=widths.map(width=>width-overlap)
 const levels=config.levels??[0,5,2,7]
 const band=document.createElement('canvas')
 band.width=strides.reduce((total,stride)=>total+stride,0)
 band.height=height+8*detail
 const paint=band.getContext('2d')
 paint.globalCompositeOperation='lighter'
 const day=config.solidSeams?document.createElement('canvas'):band
 if(config.solidSeams){
  day.width=band.width
  day.height=band.height
 }
 const dayPaint=day.getContext('2d')
 // Bake distinct windows once. The two edges in each overlap contribute complementary alpha.
 let x=-strides.at(-1)
 for(let i=-1;i<crops.length;i++){
  const variant=snowModulo(i,crops.length)
  const width=widths[variant],stride=strides[variant]
  const tile=document.createElement('canvas')
  tile.width=width
  tile.height=height
  const brush=tile.getContext('2d')
  brush.drawImage(image,...crops[variant],0,0,width,height)
  const y=config.solidSeams?0:levels[variant]*detail
  if(config.solidSeams){
   const cut=Math.floor(overlap/2)
   dayPaint.drawImage(tile,cut,0,stride,height,x+cut,y,stride,height)
  }
  brush.globalCompositeOperation='destination-in'
  const mask=brush.createLinearGradient(0,0,width,0)
  mask.addColorStop(0,'#0000')
  mask.addColorStop(overlap/width,'#000')
  mask.addColorStop(1-overlap/width,'#000')
  mask.addColorStop(1,'#0000')
  brush.fillStyle=mask
  brush.fillRect(0,0,width,height)
  paint.drawImage(tile,x,y)
  x+=stride
 }
 if(config.solidSeams){
  // Blend the seam colors inside the cut silhouettes without adding translucent peaks.
  dayPaint.globalCompositeOperation='source-atop'
  dayPaint.drawImage(band,0,0)
 }
 const night=document.createElement('canvas')
 night.width=band.width
 night.height=band.height
 const shade=night.getContext('2d')
 shade.drawImage(day,0,0)
 for(const [ctx,tint] of [[dayPaint,config.tint[0]],[shade,config.tint[1]]]){
  ctx.globalCompositeOperation='source-atop'
  ctx.fillStyle=tint
  ctx.fillRect(0,0,band.width,band.height)
 }
 snowPanoramas[plane]={day,night,detail}
}

for(const [plane,{id}] of Object.entries(snowLandscape)){
 if(!snowLayerControls.has(plane))continue
 const image=snowImages[id]
 if(image.complete&&image.naturalWidth)prepareSnowPanorama(plane)
 else image.addEventListener('load',()=>prepareSnowPanorama(plane),{once:true})
}

function drawSnowPanorama(ctx,plane,from,to,worldLeft,elevation,night){
 const art=snowPanoramas[plane]
 if(!art||to<=from)return
 const config=snowLandscape[plane],detail=art.detail
 const period=art.day.width/detail
 const height=art.day.height/detail,top=config.anchor+elevation*config.vertical-height
 let source=snowModulo(snowParallaxOffset(worldLeft,plane)+from,period)
 ctx.save()
 const alpha=ctx.globalAlpha*config.opacity
 for(let x=from;x<to-1e-7;){
  const span=Math.min(to-x,period-source)
  const rectangle=[source*detail,0,span*detail,art.day.height,x,top,span,height]
  ctx.globalAlpha=alpha
  ctx.drawImage(night===1?art.night:art.day,...rectangle)
  if(night>0&&night<1){
   ctx.globalAlpha=alpha*night
   ctx.drawImage(art.night,...rectangle)
  }
  x+=span
  source=0
 }
 ctx.restore()
}

function prepareSnowFog(variant){
 const image=snowImages.CN14
 const sequence=variant==='mixed'?[3,-3,1,3,2]:[Number(variant)]
 const height=Math.max(...snowCrops.CN14.map(([, , ,cropHeight])=>cropHeight))
 const widths=sequence.map(index=>{
  const [, ,cropWidth,cropHeight]=snowCrops.CN14[Math.abs(index)-1]
  return Math.round(cropWidth*height/cropHeight)
 })
 const overlap=Math.round(Math.min(...widths)*.30)
 const band=document.createElement('canvas')
 band.width=widths.reduce((total,width)=>total+width-overlap,0)
 band.height=height
 const paint=band.getContext('2d')
 paint.globalCompositeOperation='lighter'
 let x=overlap-widths.at(-1)
 for(let i=-1;i<sequence.length;i++){
  const index=snowModulo(i,sequence.length)
  const width=widths[index],strip=document.createElement('canvas')
  strip.width=width
  strip.height=height
  const brush=strip.getContext('2d')
  brush.save()
  if(sequence[index]<0)brush.setTransform(-1,0,0,1,width,0)
  brush.drawImage(image,...snowCrops.CN14[Math.abs(sequence[index])-1],0,0,width,height)
  brush.restore()
  const fade=brush.createLinearGradient(0,0,width,0)
  fade.addColorStop(0,'#0000')
  fade.addColorStop(overlap/width,'#000')
  fade.addColorStop(1-overlap/width,'#000')
  fade.addColorStop(1,'#0000')
  brush.globalCompositeOperation='destination-in'
  brush.fillStyle=fade
  brush.fillRect(0,0,width,height)
  paint.drawImage(strip,x,0)
  x+=width-overlap
 }
 const feather=paint.createLinearGradient(0,0,0,height)
 feather.addColorStop(0,'#0000')
 feather.addColorStop(.18,'#000')
 feather.addColorStop(.74,'#000')
 feather.addColorStop(1,'#0000')
 paint.globalCompositeOperation='destination-in'
 paint.fillStyle=feather
 paint.fillRect(0,0,band.width,height)
 const art={pattern:c.createPattern(band,'repeat-x'),width:band.width,height}
 snowFogPatterns.set(variant,art)
 return art
}

function drawSnowForegroundFog(w,worldLeft,baseline,night,seconds){
 const image=snowImages.CN14
 if(!snowLayers.fog||!image.complete||!image.naturalWidth)return
 const {variant,elevation,heightRatio,opacity,scale}=snowFog
 const art=snowFogPatterns.get(variant)??prepareSnowFog(variant)
 const depth=snowViewportHeight*heightRatio
 // Each layer drifts horizontally at a fixed world elevation.
 c.save()
 c.filter=night>0?`brightness(${1-.27*night})`:'none'
 c.fillStyle=art.pattern
 for(const layer of snowFogLayers){
  const height=depth*layer.thickness
  const artHeight=height*scale
  const factor=artHeight/art.height
  const phase=snowModulo((worldLeft+seconds*layer.speed)/factor+art.width*layer.offset,art.width)
  const pulse=Math.sin(2*Math.PI*(seconds/layer.period+layer.offset))
  const visible=Math.min(art.height,height/factor)
  c.save()
  c.globalAlpha=opacity*layer.density*(.83+.17*pulse)
  c.translate(-phase*factor,baseline-elevation-depth*layer.lift-artHeight)
  c.scale(factor,factor)
  c.fillRect(phase,art.height-visible,w/factor,visible)
  c.restore()
 }
 c.restore()
}

let snowSectorTransition
function drawSnowSectorTransition(previous,next,from,to,edge,span,worldLeft,elevation,night){
 if(to<=from||(!previous&&!next))return
 if(previous===next){
  drawSnowPanorama(c,next,from,to,worldLeft,elevation,night)
  return
 }
 const active=[previous,next].filter(plane=>snowPanoramas[plane])
 if(!active.length)return
 let top=400,bottom=0
 for(const plane of active){
  const config=snowLandscape[plane],art=snowPanoramas[plane]
  const base=config.anchor+elevation*config.vertical
  top=Math.min(top,base-art.day.height/art.detail)
  bottom=Math.max(bottom,base)
 }
 top=Math.max(0,Math.floor(top))
 bottom=Math.min(400,Math.ceil(bottom))
 if(bottom<=top)return
 const detail=(c.canvas?.height??400)/400
 if(snowSectorTransition?.detail!==detail){
  const layers=Array.from({length:2},()=>{
   const canvas=document.createElement('canvas')
   canvas.width=Math.ceil(snowSectorConfig.transition*detail)+2
   canvas.height=Math.ceil(400*detail)
   return canvas
  })
  snowSectorTransition={layers,detail}
 }
 const [mixed,masked]=snowSectorTransition.layers
 const blend=mixed.getContext('2d'),paint=masked.getContext('2d')
 const width=(to-from)*detail,height=(bottom-top)*detail
 blend.clearRect(0,0,Math.ceil(width),Math.ceil(height))
 blend.globalCompositeOperation='lighter'
 for(const [plane,leftAlpha,rightAlpha] of [[previous,'#000','#0000'],[next,'#0000','#000']]){
  if(!snowPanoramas[plane])continue
  paint.setTransform(1,0,0,1,0,0)
  paint.clearRect(0,0,Math.ceil(width),Math.ceil(height))
  paint.setTransform(detail,0,0,detail,-from*detail,-top*detail)
  paint.globalCompositeOperation='source-over'
  drawSnowPanorama(paint,plane,from,to,worldLeft,elevation,night)
  paint.globalCompositeOperation='destination-in'
  const fade=paint.createLinearGradient(edge-span/2,0,edge+span/2,0)
  fade.addColorStop(0,leftAlpha)
  fade.addColorStop(1,rightAlpha)
  paint.fillStyle=fade
  paint.fillRect(from,top,to-from,bottom-top)
  blend.drawImage(masked,0,0,width,height,0,0,width,height)
 }
 c.drawImage(mixed,0,0,width,height,from,top,to-from,bottom-top)
}

function drawSnowSectorBands(w,worldLeft,elevation,night,zoom,select){
 const half=snowSectorConfig.transition/2
 const first=snowSectorAt(worldLeft-half),last=snowSectorAt(worldLeft+w/zoom+half)
 const screen=world=> (world-worldLeft)*zoom
 let previous=select(snowSectorKind(first-1))
 for(let sector=first;sector<=last;sector++){
  const left=snowSectorStart(sector),right=snowSectorStart(sector+1)
  const current=select(snowSectorKind(sector))
  const from=Math.max(0,screen(left-half)),to=Math.min(w,screen(left+half))
  drawSnowSectorTransition(previous,current,from,to,screen(left),2*half*zoom,worldLeft,elevation,night)
  if(current)drawSnowPanorama(c,current,Math.max(0,screen(left+half)),Math.min(w,screen(right-half)),worldLeft,elevation,night)
  previous=current
 }
}

const snowNearPlane=kind=>snowLayers.near&&kind==='clear'?'near':null

function drawSnowRavineBackdrops(w,worldLeft,night,zoom,baseline){
 const first=Math.floor(worldLeft/terrainLength),last=Math.floor((worldLeft+w/zoom)/terrainLength)
 const upper=[137-86*night,174-94*night,199-87*night].map(Math.round).join(',')
 const lower=[88-57*night,127-74*night,168-81*night].map(Math.round).join(',')
 for(let index=first;index<=last;index++){
  const chunk=terrainChunk(index)
  const near=chunk.start+chunk.gap,far=chunk.start+chunk.farEdge
  // Extend behind the cliff faces, whose painted sides recede from the playable edges.
  const from=Math.max(0,(near-worldLeft-56)*zoom)
  const to=Math.min(w,(far-worldLeft+56)*zoom)
  const rim=(baseline-Math.max(chunk.slopes[0].at(-1)[1],chunk.slopes[1][0][1]))*zoom
  if(to<=from||rim>=400)continue
  const start=rim-22,height=400-start
  const depth=c.createLinearGradient(0,start,0,400)
  depth.addColorStop(0,`rgba(${upper},0)`)
  depth.addColorStop(22/height,`rgb(${upper})`)
  depth.addColorStop(1,`rgb(${lower})`)
  c.fillStyle=depth
  c.fillRect(from,start,to-from,height)
 }
}

function drawSnowLandscape(w,worldLeft,elevation,night,zoom,baseline){
 drawSnowRavineBackdrops(w,worldLeft,night,zoom,baseline)
 if(snowLayers.far)drawSnowPanorama(c,'far',0,w,worldLeft,elevation,night)
 if(snowLayers.farAlt)drawSnowPanorama(c,'farAlt',0,w,worldLeft,elevation,night)
 if(snowLayers.near)drawSnowSectorBands(w,worldLeft,elevation,night,zoom,snowNearPlane)
 if(snowLayers.forest)drawSnowPanorama(c,'forest',0,w,worldLeft,elevation,night)
 if(snowLayers.hills)drawSnowPanorama(c,'hills',0,w,worldLeft,elevation,night)
 if(snowLayers.crags)drawSnowPanorama(c,'crags',0,w,worldLeft,elevation,night)
 if(snowLayers.valley)drawSnowPanorama(c,'valley',0,w,worldLeft,elevation,night)
 if(snowLayers.close){
  const left=snowParallaxOffset(worldLeft,'close'),rise=elevation*snowEnvironment.close.vertical
  snowVisibleEnvironment('close',left,w,item=>{
   drawSnowEnvironmentSprite('close',item,item.position-left,item.root+rise,night)
  })
 }
}

function drawSnowDecorations(w,worldLeft,baseline,night){
 snowVisibleEnvironment('surface',worldLeft,w,item=>{
  drawSnowEnvironmentSprite('surface',item,item.position-worldLeft,baseline+item.bottomOffset,night)
 })
}

function* snowFlatGroundRuns(ridge){
 for(let i=1;i<ridge.length;i++){
  const start=i-1
  const [left,level]=ridge[start]
  if(ridge[i][1]!==level)continue
  while(i+1<ridge.length&&ridge[i+1][1]===level)i++
  const from=left+(start===0?34:14)
  const to=ridge[i][0]-(i===ridge.length-1?34:14)
  if(to>from)yield {start,from,to,level}
 }
}

function snowFlatTreeGroups(runs,section){
 const groups=[]
 for(const {start,from,to,level} of runs){
  const hash=snowTerrainHash(section,977+start)
  if((hash>>>24)<48)continue
  const [id,index]=snowEnvironmentArt.groups[hash%snowEnvironmentArt.groups.length]
  const [, ,cropWidth,cropHeight]=snowCrops[id][index]
  const height=Math.min(154+((hash>>>16)&31),(to-from)*cropHeight/cropWidth)
  if(height<124)continue
  const width=height*cropWidth/cropHeight
  const position=from+width/2+(to-from-width)*((hash>>>8)&255)/255
  groups.push({id,index,position,level,width,height})
 }
 return groups
}

const snowGroundPlantArt=[
 ['CN06',6,39],['CN06',7,39],['CN06',8,43],['CN06',9,42],['CN06',10,40],['CN06',11,42],
 ['CN05B',9,38],['CN05B',10,42],['CN05B',11,32],['CN05B',12,32],['CN05B',13,32],
 ['CN05B',14,38],['CN05B',15,38],['CN05B',16,38]
]
const snowGroundMushrooms=['CN06',17,47]

function snowScatteredPlants(ridge,section,occupied){
 const plants=[]
 const from=ridge[0][0]+42,to=ridge.at(-1)[0]-42
 const count=Math.ceil((to-from)/205)
 const slotWidth=(to-from)/count
 const mushroomSlot=snowTerrainHash(section,3343)%4
 const neighbors=[...occupied]
 for(let slot=0;slot<count;slot++){
  const hash=snowTerrainHash(section,3539+slot)
  const [id,index,minHeight]=slot%4===mushroomSlot?snowGroundMushrooms:snowGroundPlantArt[hash%snowGroundPlantArt.length]
  const [, ,cropWidth,cropHeight]=snowCrops[id][index]
  const height=minHeight+((hash>>>24)&15)
  const width=height*cropWidth/cropHeight
  const jitter=.22+.56*((hash>>>16)&255)/255
  for(const offset of [jitter,.25,.75]){
   const position=from+(slot+offset)*slotWidth
   if(position-width/2<from||position+width/2>to)continue
   if(neighbors.some(item=>Math.abs(item.position-position)<(width+item.width)/2+30))continue
   const radius=width*.4
   const floor=terrainHeight(position),left=terrainHeight(position-radius),right=terrainHeight(position+radius)
   if(floor===null||left===null||right===null)continue
   if(Math.max(Math.abs(floor-left),Math.abs(floor-right))>radius*.72)continue
   const {angle,drop}=snowGroundPose(position,width,.4,.50,4)
   const plant={id,index,position,level:drop-floor,width,height,angle}
   plants.push(plant)
   neighbors.push(plant)
   break
  }
 }
 return plants
}

function snowSign(index,position,level){
 const [, ,cropWidth,cropHeight]=snowCrops.CN09[index]
 const height=index===2?61:67
 return {id:'CN09',index,position,level,height,width:height*cropWidth/cropHeight}
}

function snowBridgeSigns(chunk){
 if(!chunk.bridge)return []
 const level=-chunk.slopes[0].at(-1)[1]
 return [
  snowSign(2,chunk.start+chunk.gap-120,level),
  snowSign(3,chunk.start+chunk.farEdge+96,level)
 ]
}

function snowFlatSigns(runs,section){
 if(snowModulo(section,3)!==1)return []
 const run=runs.find(({from,to})=>to-from>=120)
 return run?[snowSign(2+snowTerrainHash(section,809)%2,(run.from+run.to)/2,run.level)]:[]
}

const snowGroundDecorations=[
 {plane:'groundTrees',base:8},
 {plane:'groundPlants',base:0},
 {plane:'signs',base:4}
]

function drawSnowGroundVegetation(w,worldLeft,baseline,night){
 const first=Math.floor(worldLeft/terrainLength),last=Math.floor((worldLeft+w)/terrainLength)
 for(let section=first-1;section<=last;section++){
  const chunk=terrainChunk(section),next=terrainChunk(section+1)
  if(chunk.start+chunk.farEdge>worldLeft+w||next.start+next.gap<worldLeft)continue
  const mesh=snowTerrainPaths(chunk,next)
  mesh.flatRuns??=[...snowFlatGroundRuns(mesh.ridge)]
  mesh.groundTrees??=snowFlatTreeGroups(mesh.flatRuns,section)
  mesh.signs??=snowFlatSigns(mesh.flatRuns,section)
  if(snowLayers.groundPlants){
   mesh.groundPlants??=snowScatteredPlants(mesh.ridge,section,[
    ...mesh.groundTrees,...mesh.signs,...snowBridgeSigns(chunk),...snowBridgeSigns(next)
   ])
  }
  for(const {plane,base} of snowGroundDecorations){
   if(!snowLayers[plane])continue
   for(const item of mesh[plane]){
    const x=item.position-worldLeft
    if(x+item.width/2<0||x-item.width/2>w)continue
    drawSnowEnvironmentSprite(plane,item,x,baseline+item.level+base,night)
   }
  }
 }
}

function drawSnowBridges(w,worldLeft,baseline,night){
 const first=Math.max(0,Math.floor(worldLeft/terrainLength)),last=Math.floor((worldLeft+w)/terrainLength)
 for(let section=first;section<=last;section++){
  const chunk=terrainChunk(section)
  if(chunk.bridge)drawSnowBridge(chunk,w,worldLeft,baseline,night)
 }
}

function drawSnowBridge(chunk,w,worldLeft,baseline,night){
 const left=chunk.start+chunk.gap-worldLeft,right=chunk.start+chunk.farEdge-worldLeft
 const level=-chunk.slopes[0].at(-1)[1]
 if(snowLayers.signs){
  for(const sign of snowBridgeSigns(chunk)){
   drawSnowEnvironmentSprite('signs',sign,sign.position-worldLeft,baseline+sign.level+4,night)
  }
 }
 const image=snowImages.CN09
 const cap=96
 if(!image.complete||!image.naturalWidth||left-cap>w||right+cap<0)return
 const [sx,sy,width,height]=snowCrops.CN09[0]
 const [deckStart,deckY]=snowBridgeDeck[0]
 const [deckEnd]=snowBridgeDeck.at(-1)
 const top=baseline+level-deckY*snowBridgeVerticalScale
 const artHeight=height*snowBridgeVerticalScale
 // Fit the deck to the crossing while keeping the posts and banks at their own scale.
 drawSnowLit(image,night,true,sx,sy,deckStart,height,left-cap,top,cap,artHeight)
 drawSnowLit(image,night,true,sx+deckStart,sy,deckEnd-deckStart,height,left,top,right-left,artHeight)
 drawSnowLit(image,night,true,sx+deckEnd,sy,width-deckEnd,height,right,top,cap,artHeight)
}

function drawSnowForegroundVegetation(w,worldLeft,baseline,zoom,runnerX,night,elevation){
 const left=snowParallaxOffset(worldLeft,'foreground')
 const rise=Math.max(-20,Math.min(110,elevation))*snowEnvironment.foreground.vertical
 snowVisibleEnvironment('foreground',left,w,item=>{
  const x=item.position-left
  const clearance=Math.abs(x-runnerX)-Math.max(w*.15,100)-item.width/2
  if(clearance<=0)return
  const position=worldLeft+x/zoom
  const halfWidth=item.width/(2*zoom)
  const chunk=terrainChunk(Math.floor(position/terrainLength))
  const near=chunk.start+chunk.gap,far=chunk.start+chunk.farEdge
  if(position>near&&position<far)return
  const neighbor=terrainChunk(chunk.index+(position<=near?-1:1))
  const edge=position<=near
   ?Math.min(near-position,position-neighbor.start-neighbor.farEdge)
   :Math.min(position-far,neighbor.start+neighbor.gap-position)
  const edgeClearance=edge-halfWidth-48
  if(edgeClearance<=0)return
  const floors=[terrainHeight(position-halfWidth),terrainHeight(position),terrainHeight(position+halfWidth)]
  if(floors.includes(null))return
  const bottom=item.root+rise
  const depth=bottom-item.height-(baseline-Math.min(...floors))*zoom-10
  if(depth<=0)return
  c.save()
  c.globalAlpha*=Math.min(1,clearance/40,depth/20,edgeClearance/32)
  drawSnowEnvironmentSprite('foreground',item,x,bottom,night)
  c.restore()
 })
}
