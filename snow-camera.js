const snowCameraConfig={
 runnerX:.27,
 groundY:.70,
 verticalDeadZone:.10,
 horizontalResponse:9,
 verticalResponse:6.5,
 lookAhead:.20,
 lookAheadStrength:.55,
 zoomMin:.912,
 zoomMax:.96,
 dynamicZoom:true,
 zoomResponse:2.5,
 groundLimits:[.53,.82],
 jumpHeadroom:180
}
const snowViewportHeight=400
let snowCameraState

function resetSnowCamera(){
 snowCameraState=undefined
}

function snowCameraEase(current,target,response,dt){
 return current+(target-current)*(1-Math.exp(-response*dt))
}

function snowCameraLookAhead(position,distance,ground){
 let sum=0,weight=0,point=null
 const samples=12
 for(let i=1;i<=samples;i++){
  const x=position+distance*i/samples
  const elevation=terrainHeight(x)
  if(elevation===null)continue
  const influence=1-(i-1)/(2*samples)
  sum+=(elevation-ground)*influence
  weight+=influence
  point={x,elevation}
 }
 // Ease the preview out as solid terrain occupies less of the window.
 return {offset:sum/Math.max(samples/2,weight),point}
}

function updateSnowCamera(position,screenWidth,airHeight,dt){
 const config=snowCameraConfig
 const chunk=terrainChunk(Math.floor(position/terrainLength))
 const nearEdge=chunk.start+chunk.gap,farEdge=chunk.start+chunk.farEdge
 const ground=terrainHeight(position)??snowCameraState?.ground??chunk.slopes[0].at(-1)[1]
 const baseWidth=screenWidth/config.zoomMax
 const previewRange=baseWidth*config.lookAhead
 const distanceToGap=Math.max(0,nearEdge-position,position-farEdge)
 const approach=Math.max(0,1-distanceToGap/(previewRange*1.5))
 const wideGap=farEdge-nearEdge>250
 const zoomTarget=config.dynamicZoom&&wideGap
  ?config.zoomMax-(config.zoomMax-config.zoomMin)*approach**2
  :config.zoomMax

 const previous=snowCameraState
 const zoom=config.dynamicZoom&&previous
  ?snowCameraEase(previous.zoom,zoomTarget,config.zoomResponse,dt)
  :config.zoomMax
 const width=screenWidth/zoom
 const targetLeft=position-width*config.runnerX
 // Carry the normal world movement through immediately. Only framing changes need easing.
 const left=previous
  ?snowCameraEase(previous.left+position-previous.position,targetLeft,config.horizontalResponse,dt)
  :targetLeft

 const {offset,point}=snowCameraLookAhead(position,width*config.lookAhead,ground)
 const tracked=ground+offset*config.lookAheadStrength
 const current=previous?.elevation??ground
 const halfZone=snowViewportHeight*config.verticalDeadZone/2
 let targetElevation=Math.max(tracked-halfZone/zoom,Math.min(tracked+halfZone/zoom,current))
 const baseY=snowViewportHeight*config.groundY
 const [top,bottom]=config.groundLimits
 const lowest=ground+(snowViewportHeight*top-baseY)/zoom
 const highest=ground+(snowViewportHeight*bottom-baseY)/zoom
 targetElevation=Math.max(lowest,Math.min(highest,targetElevation))
 if(airHeight!==null){
  // Only the physical jump height can override the terrain composition.
  targetElevation=Math.max(targetElevation,airHeight+(config.jumpHeadroom-baseY)/zoom)
 }
 const elevation=snowCameraEase(current,targetElevation,config.verticalResponse,dt)

 snowCameraState={position,ground,left,targetLeft,zoom,width,elevation,targetElevation,tracked,point,baseY,halfZone}
 return snowCameraState
}

function drawSnowCameraDebug(ctx,screenWidth,camera){
 const {left,targetLeft,zoom,elevation,targetElevation,tracked,point,baseY,halfZone}=camera
 const targetX=screenWidth*snowCameraConfig.runnerX
 const targetY=baseY+(elevation-targetElevation)*zoom
 const lines=[
  `Cámara  X ${left.toFixed(0)}  Y ${elevation.toFixed(0)}`,
  `Objetivo  X ${targetLeft.toFixed(0)}  Y ${targetElevation.toFixed(0)}`,
  `Zoom ${(zoom*100).toFixed(1)} %`
 ]
 ctx.save()
 ctx.lineWidth=1.2
 ctx.fillStyle='#21778b26'
 ctx.fillRect(0,baseY-halfZone,screenWidth,halfZone*2)
 ctx.strokeStyle='#146e84'
 ctx.setLineDash([5,4])
 ctx.beginPath()
 ctx.moveTo(targetX,0);ctx.lineTo(targetX,snowViewportHeight)
 ctx.moveTo(0,baseY);ctx.lineTo(screenWidth,baseY)
 ctx.stroke()
 ctx.strokeStyle='#a02567'
 ctx.beginPath()
 ctx.moveTo(0,targetY);ctx.lineTo(screenWidth,targetY)
 ctx.stroke()
 ctx.setLineDash([])
 ctx.fillStyle='#146e84'
 ctx.fillRect(targetX-3,baseY+(elevation-tracked)*zoom-3,6,6)
 ctx.font='bold 12px system-ui'
 if(point){
  const x=(point.x-left)*zoom,y=baseY+(elevation-point.elevation)*zoom
  ctx.beginPath()
  ctx.arc(x,y,4,0,2*Math.PI)
  ctx.fill()
  ctx.fillText('Anticipación',x+8,y-7)
 }
 const width=Math.max(...lines.map(line=>ctx.measureText(line).width))+20
 ctx.fillStyle='#f6fbf4ed'
 ctx.fillRect(10,10,width,58)
 ctx.fillStyle='#173d49'
 lines.forEach((line,i)=>ctx.fillText(line,20,27+i*16))
 ctx.restore()
}
