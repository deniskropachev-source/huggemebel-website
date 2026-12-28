import * as THREE from 'https://esm.sh/three@0.170.0';
import {RoundedBoxGeometry} from 'https://esm.sh/three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js';
export const NORD_BASE=Object.freeze({width:2000,depth:800,height:800});
export const NORD_MODULES=Object.freeze({
 back:[{name:'Nord',height:.44,tilt:0,seams:0},{name:'Низкая',height:.40,tilt:0,seams:0},{name:'Высокая',height:.62,tilt:0,seams:0},{name:'Вертикальные швы',height:.51,tilt:0,seams:3},{name:'Наклонная',height:.51,tilt:-.12,seams:0}],
 arm:[{name:'Nord',width:.10,height:.47,profile:'rect'},{name:'Узкие',width:.095,height:.46,profile:'round'},{name:'Широкие',width:.22,height:.48,profile:'round'},{name:'Скруглённые',width:.14,height:.48,profile:'round'},{name:'Наклонные',width:.14,height:.48,profile:'taper'}],
 seat:[{name:'Nord',count:1,stitched:false},{name:'Две подушки',count:2,stitched:false},{name:'Три подушки',count:3,stitched:false},{name:'Стёжка',count:2,stitched:true},{name:'Низкий профиль',count:2,stitched:false,low:true}]
});
export function validateNordConfig({width=2000,depth=800,back=0,arm=0,seat=0}={}) {
 const errors=[];
 if(!Number.isInteger(width)||width<1600||width>2600||width%100) errors.push("Ширина: допустимо 1600–2600 мм с шагом 100 мм.");
 if(!Number.isInteger(depth)||depth<800||depth>1100||depth%100) errors.push("Глубина: допустимо 800–1100 мм с шагом 100 мм.");
 if(!Number.isInteger(back)||!NORD_MODULES.back[back]) errors.push("Неизвестный модуль спинки.");
 if(!Number.isInteger(arm)||!NORD_MODULES.arm[arm]) errors.push("Неизвестный модуль подлокотников.");
 if(!Number.isInteger(seat)||!NORD_MODULES.seat[seat]) errors.push("Неизвестный модуль сиденья.");
 const aw=NORD_MODULES.arm[arm]?.width??.12, count=NORD_MODULES.seat[seat]?.count??1;
 if(width/1000-2*aw<.7) errors.push("Недостаточная внутренняя ширина для выбранных подлокотников.");
 if((width/1000-2*aw-.04-(count-1)*.018)/count<.25) errors.push("Выбранное сиденье не помещается между подлокотниками.");
 return {valid:errors.length===0,errors,height:NORD_BASE.height};
}
export const NORD_INTERFACES=Object.freeze({
 back:{id:"BACK_RAIL",mount:"rear-rail",count:2,offsetX:0,offsetY:.215,offsetZ:-.34,toleranceMm:2},
 arm:{id:"ARM_SIDE",mount:"side-rail",count:4,offsetY:.215,toleranceMm:2},
 seat:{id:"SEAT_BED",mount:"seat-base",count:4,offsetY:.29,toleranceMm:3}
});
export function getNordAttachmentPoints({width=2000,depth=800,back=0,arm=0,seat=0}={}) {
 const W=width/1000,D=depth/1000,a=NORD_MODULES.arm[arm],b=NORD_MODULES.back[back],c=NORD_MODULES.seat[seat];
 if(!a||!b||!c)return {valid:false,points:[],errors:["Неизвестный модуль для построения интерфейсов."]};
 const x=W/2-a.width/2,z=D/2-.06;
 const points=[
  {id:"BACK_L",interface:NORD_INTERFACES.back.id,component:"back",x:-W/2+a.width,y:NORD_INTERFACES.back.offsetY,z:-D/2+.115},
  {id:"BACK_R",interface:NORD_INTERFACES.back.id,component:"back",x:W/2-a.width,y:NORD_INTERFACES.back.offsetY,z:-D/2+.115},
  ...[-1,1].flatMap(side=>[-1,1].map(front=>({id:"ARM_"+(side<0?"L":"R")+"_"+(front<0?"REAR":"FRONT"),interface:NORD_INTERFACES.arm.id,component:"arm",x:side*x,y:NORD_INTERFACES.arm.offsetY,z:front*D/2*.72}))),
  ...[-1,1].flatMap(side=>[-1,1].map(front=>({id:"SEAT_"+(side<0?"L":"R")+"_"+(front<0?"REAR":"FRONT"),interface:NORD_INTERFACES.seat.id,component:"seat",x:side*(W/2-a.width-.06),y:NORD_INTERFACES.seat.offsetY,z:front*(D/2-.13)})))
 ];
 return {valid:true,points,units:"m",toleranceMm:{back:2,arm:2,seat:3}};
}
export function auditNordConnections({width=2000,depth=800,back=0,arm=0,seat=0}={}) {
 const result=getNordAttachmentPoints({width,depth,back,arm,seat});
 if(!result.valid)return {valid:false,checks:[],issues:result.errors||["Не удалось построить интерфейсы."]};
 const groups=["BACK_RAIL","ARM_SIDE","SEAT_BED"];
 const checks=groups.map(name=>{const points=result.points.filter(p=>p.interface===name);const unique=points.length===new Set(points.map(p=>p.id)).size;const finite=points.every(p=>[p.x,p.y,p.z].every(Number.isFinite));const inside=points.every(p=>Math.abs(p.x)<=width/2000+.001&&Math.abs(p.z)<=depth/2000+.001&&p.y>=0&&p.y<=.8);return {interface:name,count:points.length,unique,finite,inside,passed:unique&&finite&&inside};});
 const issues=checks.filter(c=>!c.passed).map(c=>"Ошибка расположения крепёжных интерфейсов: "+c.interface+".");
 return {valid:issues.length===0,checks,issues,units:"m"};
}
export function inspectNordGeometry({width=2000,depth=800,back=0,arm=0,seat=0}={}) {
 const config=validateNordConfig({width,depth,back,arm,seat});
 const issues=[...config.errors],W=width/1000,D=depth/1000;
 const a=NORD_MODULES.arm[arm],b=NORD_MODULES.back[back],c=NORD_MODULES.seat[seat];
 if(!config.valid)return {valid:false,issues,checks:{dimensions:false,seatClearance:false,backClearance:false,supportFootprint:false}};
 const inner=W-2*a.width,seatW=(inner-.04-(c.count-1)*.018)/c.count;
 const footInsetX=.17,footInsetZ=.11,footRadius=.028;
 const checks={
  dimensions:W>=1.6&&W<=2.6&&D>=.8&&D<=1.1,
  seatClearance:seatW>=.25&&inner>2*a.width,
  backClearance:Math.abs(b.tilt)<.2&&b.height<=.62,
  supportFootprint:W/2-footInsetX>footRadius&&D/2-footInsetZ>footRadius
 };
 if(!checks.seatClearance)issues.push("Недостаточный зазор для подушек сиденья.");
 if(!checks.backClearance)issues.push("Нарушен допустимый наклон или высота спинки.");
 if(!checks.supportFootprint)issues.push("Опоры выходят за допустимый контур основания.");
 const interfaces=getNordAttachmentPoints({width,depth,back,arm,seat});const audit=auditNordConnections({width,depth,back,arm,seat});const interfaceCheck=interfaces.valid&&interfaces.points.length===10&&new Set(interfaces.points.map(p=>p.id)).size===10;checks.attachmentInterfaces=interfaceCheck;checks.connectionBounds=audit.valid;if(!interfaceCheck)issues.push("Не удалось сформировать уникальные точки крепления модулей.");issues.push(...audit.issues);return {valid:issues.length===0,issues,checks,interfaces,audit,clearances:{innerWidthMm:Math.round(inner*1000),seatModuleWidthMm:Math.round(seatW*1000),armWidthMm:Math.round(a.width*1000),backHeightMm:Math.round(b.height*1000),fixedProductHeightMm:NORD_BASE.height}};
}
export function analyzeNordMeshBounds(root,{minClearanceMm=2}={}) {
 const meshes=[];root.updateMatrixWorld(true);
 root.traverse(o=>{if(o.isMesh&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);meshes.push({name:o.name||o.userData?.component||"mesh",box});}});
 const invalid=meshes.filter(m=>![m.box.min.x,m.box.min.y,m.box.min.z,m.box.max.x,m.box.max.y,m.box.max.z].every(Number.isFinite));
 const overlaps=[];
 for(let i=0;i<meshes.length;i++)for(let j=i+1;j<meshes.length;j++){
  const a=meshes[i].box,b=meshes[j].box;
  const dx=Math.min(a.max.x,b.max.x)-Math.max(a.min.x,b.min.x);
  const dy=Math.min(a.max.y,b.max.y)-Math.max(a.min.y,b.min.y);
  const dz=Math.min(a.max.z,b.max.z)-Math.max(a.min.z,b.min.z);
  if(dx>minClearanceMm/1000&&dy>minClearanceMm/1000&&dz>minClearanceMm/1000)overlaps.push({first:meshes[i].name,second:meshes[j].name,overlapMm:{x:Math.round(dx*1000),y:Math.round(dy*1000),z:Math.round(dz*1000)}});
 }
 return {meshCount:meshes.length,finiteBounds:invalid.length===0,invalidBounds:invalid.length,potentialOverlaps:overlaps.length,overlaps:overlaps.slice(0,40),method:"axis-aligned bounding boxes; conservative screening, not exact solid intersection"};
}
export function createNordModel({width=2000,depth=800,color='#164b3c',fabricType='velour',maxAnisotropy=8,back=0,arm=0,seat=0}={}){
const validation=inspectNordGeometry({width,depth,back,arm,seat});if(!validation.valid)throw new RangeError(validation.issues.join(' '));
const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=256;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#888';ctx.fillRect(0,0,256,256);const seed=(x,y)=>(Math.sin(x*127.1+y*311.7)*43758.5453)%1;const noise=(x,y)=>Math.abs(seed(x,y));
if(fabricType==='velour'){for(let y=0;y<256;y++)for(let x=0;x<256;x++){const n=noise(x,y);const stripe=((x+Math.floor(y*.08))%5)/5;const v=Math.round(112+stripe*24+n*14);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.fillRect(x,y,1,1);}}
else if(fabricType==='chenille'){for(let y=0;y<256;y+=3)for(let x=0;x<256;x+=3){const v=Math.round(105+noise(x,y)*65);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.beginPath();ctx.ellipse(x+1.5,y+1.5,1.3,1.8,noise(y,x)*Math.PI,0,Math.PI*2);ctx.fill();}}
else if(fabricType==='boucle'){for(let y=2;y<256;y+=7)for(let x=2;x<256;x+=7){const r=2+noise(x,y)*1.3;ctx.strokeStyle=noise(y,x)>.5?'#aaa':'#666';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();}}
else if(fabricType==='eco-leather'){for(let y=0;y<256;y+=4)for(let x=0;x<256;x+=4){const v=Math.round(126+noise(x,y)*12);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.fillRect(x,y,3,3);}for(let i=0;i<180;i++){const x=noise(i,1)*256,y=noise(i,2)*256;ctx.fillStyle='rgba(55,55,55,.35)';ctx.beginPath();ctx.arc(x,y,.6,0,Math.PI*2);ctx.fill();}}
else if(fabricType==='matting'){for(let y=0;y<256;y+=4)for(let x=0;x<256;x+=4){const v=Math.round(((x/4+y/4)%2===0?145:90)+noise(x,y)*18);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.fillRect(x,y,4,4);}ctx.strokeStyle='#555';ctx.lineWidth=1;for(let i=0;i<256;i+=8){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();}}
else{for(let y=0;y<256;y+=3)for(let x=0;x<256;x+=3){const v=Math.round(115+noise(x,y)*40);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.fillRect(x,y,2,2);}}
const weave=new THREE.CanvasTexture(textureCanvas);weave.wrapS=weave.wrapT=THREE.RepeatWrapping;weave.repeat.set(fabricType==='eco-leather'?5:12,fabricType==='boucle'?8:12);weave.anisotropy=Math.min(8,maxAnisotropy);const textureSettings={velour:{roughness:.94,bump:.0028},chenille:{roughness:.96,bump:.0018},boucle:{roughness:1,bump:.0028},'eco-leather':{roughness:.48,bump:.00012},matting:{roughness:.94,bump:.0022}};const fabricPreset=textureSettings[fabricType]||textureSettings.velour;const fabric=new THREE.MeshStandardMaterial({color,roughness:fabricPreset.roughness,bumpMap:weave,bumpScale:fabricPreset.bump});const seam=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.88),roughness:1});const wood=new THREE.MeshStandardMaterial({color:0x9b6336,roughness:.55});const metal=new THREE.MeshStandardMaterial({color:0x87939b,metalness:.82,roughness:.3});const darkMetal=new THREE.MeshStandardMaterial({color:0x39434a,metalness:.65,roughness:.4});
const sofa=new THREE.Group();const W=width/1000,D=depth/1000,backSpec=NORD_MODULES.back[back]||NORD_MODULES.back[0],armSpec=NORD_MODULES.arm[arm]||NORD_MODULES.arm[0],seatSpec=NORD_MODULES.seat[seat]||NORD_MODULES.seat[0],inner=W-2*armSpec.width;
function mesh(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;sofa.add(o);return o;}
function box(w,h,d,r,x,y,z,m=fabric){return mesh(new RoundedBoxGeometry(w,h,d,8,r),m,x,y,z);}
function softBox(w,h,d,r,x,y,z,bulge=.022){const g=new RoundedBoxGeometry(w,h,d,10,r);const p=g.attributes.position;for(let i=0;i<p.count;i++){let px=p.getX(i),py=p.getY(i),pz=p.getZ(i);const across=Math.max(0,1-(px/(w/2))**2),vertical=Math.max(0,1-(py/(h/2))**2),depth=Math.max(0,1-(pz/(d/2))**2);if(Math.abs(pz)>=d/2-r*.4)pz+=Math.sign(pz)*bulge*across*vertical;if(Math.abs(py)>=h/2-r*.4)py+=Math.sign(py)*bulge*.55*across*depth;p.setXYZ(i,px,py,pz);}g.computeVertexNormals();return mesh(g,fabric,x,y,z);}
box(W-.04,.17,D-.04,.028,0,.225,0);const backMesh=softBox(inner,backSpec.height,.16,.06,0,.80-backSpec.height/2,-D/2+.08,.026);backMesh.rotation.x=backSpec.tilt;for(const x of [-W/2+armSpec.width/2,W/2-armSpec.width/2])softBox(armSpec.width,armSpec.height,D,.05,x,.14+armSpec.height/2,0,.018);
box(inner,.10,D-.12,.035,0,.30,.02);
const seatDepth=D-.20,seatZ=.05,seatCenterY=seatSpec.low?.41:.43;
const cushionCount=seatSpec.count,cushionW=(inner-.04-(cushionCount-1)*.018)/cushionCount;
for(let i=0;i<cushionCount;i++){const x=(i-(cushionCount-1)/2)*(cushionW+.018);const h=seatSpec.low?.16:.18;const g=new RoundedBoxGeometry(cushionW,h,seatDepth,8,.035);const pos=g.attributes.position;for(let j=0;j<pos.count;j++){const px=pos.getX(j),py=pos.getY(j),pz=pos.getZ(j);const bulge=Math.max(0,1-(px/(cushionW/2))**2)*Math.max(0,1-(py/(h/2))**2);const topBulge=py>h*.35?.018*Math.max(0,1-(px/(cushionW/2))**2)*Math.max(0,1-(pz/(seatDepth/2))**2):0;pos.setXYZ(j,px,py+topBulge,pz+Math.sign(pz)*.012*bulge);}g.computeVertexNormals();const cushion=mesh(g,fabric,x,seatCenterY,seatZ);cushion.rotation.x=-.05;if(seatSpec.stitched){for(let k=-1;k<=1;k++){mesh(new THREE.BoxGeometry(.003,h*.72,.003),seam,x+k*cushionW*.22,seatCenterY,D/2-.045);}}}

const grainCanvas=document.createElement('canvas');grainCanvas.width=128;grainCanvas.height=256;const gc=grainCanvas.getContext('2d');gc.fillStyle='#bd9368';gc.fillRect(0,0,128,256);for(let i=0;i<85;i++){gc.strokeStyle=i%3?'#a77b51':'#d5af83';gc.lineWidth=1+(i%3)*.4;gc.beginPath();const x=i*1.53;gc.moveTo(x,0);gc.bezierCurveTo(x+3,80,x-3,170,x+1,256);gc.stroke();}const grain=new THREE.CanvasTexture(grainCanvas);grain.colorSpace=THREE.SRGBColorSpace;wood.map=grain;wood.color.set(0xffffff);
for(const x of [-W/2+.17,W/2-.17])for(const z of [-D/2+.11,D/2-.11])mesh(new THREE.CylinderGeometry(.028,.017,.14,32),wood,x,.07,z);
const hardware=new THREE.Group();sofa.add(hardware);
function plate(x,y,z,w,h,d){const o=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,.006),metal);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;hardware.add(o);return o;}
function bolt(x,y,z,axis="z"){const o=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.008,16),darkMetal);o.position.set(x,y,z);if(axis==="z")o.rotation.x=Math.PI/2;else o.rotation.z=Math.PI/2;hardware.add(o);}
for(const side of [-1,1]){
 const x=side*(W/2-armSpec.width-.012);
 plate(x,.255,-D/2+.13,.035,.075,.012);
 plate(x,.255,D/2-.13,.035,.075,.012);
 bolt(x,.255,-D/2+.12);bolt(x,.255,D/2-.12);
 const bx=side*(W/2-armSpec.width/2);
 plate(bx,.27,-D/2+.12,armSpec.width*.55,.018,.065);
 plate(bx,.27,D/2-.12,armSpec.width*.55,.018,.065);
 bolt(bx,.27,-D/2+.12,"y");bolt(bx,.27,D/2-.12,"y");
}
for(const side of [-1,1]){
 const x=side*(W/2-armSpec.width-.055);
 plate(x,.30,-D/2+.115,.055,.012,.07);
 plate(x,.30,D/2-.115,.055,.012,.07);
 bolt(x,.31,-D/2+.115,"y");bolt(x,.31,D/2-.115,"y");
}

function piping(x,y,z,w,h,r){const shape=new THREE.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const pts=shape.getPoints(12).map(p=>new THREE.Vector3(p.x,p.y,0));const curve=new THREE.CatmullRomCurve3(pts.slice(0,-1),true,'centripetal');mesh(new THREE.TubeGeometry(curve,128,.0025,8,true),seam,x,y,z);}
piping(0,seatCenterY,D/2-.05,inner-.04,.12,.0018);for(let i=0;i<cushionCount;i++){const x=(i-(cushionCount-1)/2)*(cushionW+.018);piping(x,seatCenterY,D/2-.05,cushionW-.035,.12,.0018);}if(backSpec.seams){for(let i=1;i<=backSpec.seams;i++){const x=-inner/2+inner*i/(backSpec.seams+1);mesh(new THREE.BoxGeometry(.003,backSpec.height*.72,.004),seam,x,.14+backSpec.height/2,-D/2+.115);}}


const geometryAudit=analyzeNordMeshBounds(sofa);return {sofa,fabric,seam,weave,grain,hardware,geometryAudit,modules:{back:backSpec.name,arm:armSpec.name,seat:seatSpec.name}};
}

export function createNordEngineeringReport({width=2000,depth=800,back=0,arm=0,seat=0}={}) {
 const geometry=inspectNordGeometry({width,depth,back,arm,seat});
 const connections=auditNordConnections({width,depth,back,arm,seat});
 return {model:"Nord",dimensions:{widthMm:width,depthMm:depth,heightMm:NORD_BASE.height},modules:{back:NORD_MODULES.back[back]?.name,arm:NORD_MODULES.arm[arm]?.name,seat:NORD_MODULES.seat[seat]?.name},geometry,connections,status:geometry.valid&&connections.valid?"passed":"requires-review",limitations:["Пересечения оцениваются по AABB; это предварительный фильтр, не точная проверка твёрдых тел.","Крепёжные элементы являются визуальной геометрией и не являются производственной документацией."]};
}
