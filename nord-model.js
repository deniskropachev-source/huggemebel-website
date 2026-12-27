import * as THREE from 'https://esm.sh/three@0.170.0';
import {RoundedBoxGeometry} from 'https://esm.sh/three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js';
export const NORD_BASE=Object.freeze({width:2000,depth:800,height:800});
export const NORD_MODULES=Object.freeze({
 back:[{name:'Nord',height:.51,tilt:0,seams:0},{name:'Низкая',height:.40,tilt:0,seams:0},{name:'Высокая',height:.62,tilt:0,seams:0},{name:'Вертикальные швы',height:.51,tilt:0,seams:3},{name:'Наклонная',height:.51,tilt:-.12,seams:0}],
 arm:[{name:'Nord',width:.12,height:.48,profile:'round'},{name:'Узкие',width:.095,height:.46,profile:'round'},{name:'Широкие',width:.22,height:.48,profile:'round'},{name:'Скруглённые',width:.14,height:.48,profile:'round'},{name:'Наклонные',width:.14,height:.48,profile:'taper'}],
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
export function createNordModel({width=2000,depth=800,color='#164b3c',maxAnisotropy=8,back=0,arm=0,seat=0}={}){
const validation=inspectNordGeometry({width,depth,back,arm,seat});if(!validation.valid)throw new RangeError(validation.issues.join(' '));
const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=128;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#888';ctx.fillRect(0,0,128,128);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){ctx.fillStyle=(x+y)%4?'#999':'#777';ctx.fillRect(x,y,1,2);}const weave=new THREE.CanvasTexture(textureCanvas);weave.wrapS=weave.wrapT=THREE.RepeatWrapping;weave.repeat.set(18,18);weave.anisotropy=Math.min(8,maxAnisotropy);const fabric=new THREE.MeshStandardMaterial({color,roughness:.88,bumpMap:weave,bumpScale:.0012});const seam=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.72),roughness:1});const wood=new THREE.MeshStandardMaterial({color:0x9b6336,roughness:.55});const metal=new THREE.MeshStandardMaterial({color:0x87939b,metalness:.82,roughness:.3});const darkMetal=new THREE.MeshStandardMaterial({color:0x39434a,metalness:.65,roughness:.4});
const sofa=new THREE.Group();const W=width/1000,D=depth/1000,backSpec=NORD_MODULES.back[back]||NORD_MODULES.back[0],armSpec=NORD_MODULES.arm[arm]||NORD_MODULES.arm[0],seatSpec=NORD_MODULES.seat[seat]||NORD_MODULES.seat[0],inner=W-2*armSpec.width,deltaD=D-.8;
function mesh(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;sofa.add(o);return o;}
function box(w,h,d,r,x,y,z,m=fabric){return mesh(new RoundedBoxGeometry(w,h,d,5,r),m,x,y,z);}
box(inner,.15,D-.05,.018,0,.215,0);const backMesh=box(inner,backSpec.height,.115,.025,0,.14+backSpec.height/2,-D/2+.0575);backMesh.rotation.x=backSpec.tilt;for(const x of [-W/2+armSpec.width/2,W/2-armSpec.width/2])box(armSpec.width,armSpec.height,D,.025,x,.14+armSpec.height/2,0);
box(inner,.145,D-.11,.038,0,seatSpec.low?.325:.355,.047);
const cushionCount=seatSpec.count,cushionW=(inner-.04-(cushionCount-1)*.018)/cushionCount;
for(let i=0;i<cushionCount;i++){const x=(i-(cushionCount-1)/2)*(cushionW+.018);const h=seatSpec.low?.32:.37;const g=new RoundedBoxGeometry(cushionW,h,.19,8,.048);const pos=g.attributes.position;for(let j=0;j<pos.count;j++){const px=pos.getX(j),py=pos.getY(j),pz=pos.getZ(j);const bulge=Math.max(0,1-(px/(cushionW/2))**2)*Math.max(0,1-(py/(h/2))**2);pos.setXYZ(j,px,py-.014*Math.max(0,py/(h/2))*Math.max(0,1-(px/(cushionW/2))**2),pz+Math.sign(pz)*.021*bulge);}g.computeVertexNormals();const cushion=mesh(g,fabric,x,.603,-.21-deltaD/2);cushion.rotation.x=-.19;if(seatSpec.stitched){for(let k=-1;k<=1;k++){mesh(new THREE.BoxGeometry(.003,h*.72,.003),seam,x+k*cushionW*.22,.608,-.21-deltaD/2+.095);}}}
for(const x of [-W/2+.21,W/2-.21]){const roll=mesh(new THREE.CylinderGeometry(.07,.07,.24,64),fabric,x,.495,.12);roll.rotation.x=Math.PI/2;const ring=mesh(new THREE.TorusGeometry(.065,.0024,8,64),seam,x,.495,.241);}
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
piping(0,seatSpec.low?.325:.355,D/2-.007,inner-.04,.11,.025);for(let i=0;i<cushionCount;i++){const x=(i-(cushionCount-1)/2)*(cushionW+.018);piping(x,.603,-.107-deltaD/2,cushionW-.048,.32,.035);}if(backSpec.seams){for(let i=1;i<=backSpec.seams;i++){const x=-inner/2+inner*i/(backSpec.seams+1);mesh(new THREE.BoxGeometry(.003,backSpec.height*.72,.004),seam,x,.14+backSpec.height/2,-D/2+.115);}}


const geometryAudit=analyzeNordMeshBounds(sofa);return {sofa,fabric,seam,weave,grain,hardware,geometryAudit,modules:{back:backSpec.name,arm:armSpec.name,seat:seatSpec.name}};
}
{width=2000,depth=800,back=0,arm=0,seat=0}={}) {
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
 return {valid:issues.length===0,issues,checks,clearances:{innerWidthMm:Math.round(inner*1000),seatModuleWidthMm:Math.round(seatW*1000),armWidthMm:Math.round(a.width*1000),backHeightMm:Math.round(b.height*1000),fixedProductHeightMm:NORD_BASE.height}};
}
export function createNordModel({width=2000,depth=800,color='#164b3c',maxAnisotropy=8,back=0,arm=0,seat=0}={}){
const validation=inspectNordGeometry({width,depth,back,arm,seat});if(!validation.valid)throw new RangeError(validation.issues.join(' '));
const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=128;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#888';ctx.fillRect(0,0,128,128);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){ctx.fillStyle=(x+y)%4?'#999':'#777';ctx.fillRect(x,y,1,2);}const weave=new THREE.CanvasTexture(textureCanvas);weave.wrapS=weave.wrapT=THREE.RepeatWrapping;weave.repeat.set(18,18);weave.anisotropy=Math.min(8,maxAnisotropy);const fabric=new THREE.MeshStandardMaterial({color,roughness:.88,bumpMap:weave,bumpScale:.0012});const seam=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.72),roughness:1});const wood=new THREE.MeshStandardMaterial({color:0x9b6336,roughness:.55});
const sofa=new THREE.Group();const W=width/1000,D=depth/1000,backSpec=NORD_MODULES.back[back]||NORD_MODULES.back[0],armSpec=NORD_MODULES.arm[arm]||NORD_MODULES.arm[0],seatSpec=NORD_MODULES.seat[seat]||NORD_MODULES.seat[0],inner=W-2*armSpec.width,deltaD=D-.8;
function mesh(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;sofa.add(o);return o;}
function box(w,h,d,r,x,y,z,m=fabric){return mesh(new RoundedBoxGeometry(w,h,d,5,r),m,x,y,z);}
box(inner,.15,D-.05,.018,0,.215,0);const backMesh=box(inner,backSpec.height,.115,.025,0,.14+backSpec.height/2,-D/2+.0575);backMesh.rotation.x=backSpec.tilt;for(const x of [-W/2+armSpec.width/2,W/2-armSpec.width/2])box(armSpec.width,armSpec.height,D,.025,x,.14+armSpec.height/2,0);
box(inner,.145,D-.11,.038,0,seatSpec.low?.325:.355,.047);
const cushionCount=seatSpec.count,cushionW=(inner-.04-(cushionCount-1)*.018)/cushionCount;
for(let i=0;i<cushionCount;i++){const x=(i-(cushionCount-1)/2)*(cushionW+.018);const h=seatSpec.low?.32:.37;const g=new RoundedBoxGeometry(cushionW,h,.19,8,.048);const pos=g.attributes.position;for(let j=0;j<pos.count;j++){const px=pos.getX(j),py=pos.getY(j),pz=pos.getZ(j);const bulge=Math.max(0,1-(px/(cushionW/2))**2)*Math.max(0,1-(py/(h/2))**2);pos.setXYZ(j,px,py-.014*Math.max(0,py/(h/2))*Math.max(0,1-(px/(cushionW/2))**2),pz+Math.sign(pz)*.021*bulge);}g.computeVertexNormals();const cushion=mesh(g,fabric,x,.603,-.21-deltaD/2);cushion.rotation.x=-.19;if(seatSpec.stitched){for(let k=-1;k<=1;k++){mesh(new THREE.BoxGeometry(.003,h*.72,.003),seam,x+k*cushionW*.22,.608,-.21-deltaD/2+.095);}}}
for(const x of [-W/2+.21,W/2-.21]){const roll=mesh(new THREE.CylinderGeometry(.07,.07,.24,64),fabric,x,.495,.12);roll.rotation.x=Math.PI/2;const ring=mesh(new THREE.TorusGeometry(.065,.0024,8,64),seam,x,.495,.241);}
const grainCanvas=document.createElement('canvas');grainCanvas.width=128;grainCanvas.height=256;const gc=grainCanvas.getContext('2d');gc.fillStyle='#bd9368';gc.fillRect(0,0,128,256);for(let i=0;i<85;i++){gc.strokeStyle=i%3?'#a77b51':'#d5af83';gc.lineWidth=1+(i%3)*.4;gc.beginPath();const x=i*1.53;gc.moveTo(x,0);gc.bezierCurveTo(x+3,80,x-3,170,x+1,256);gc.stroke();}const grain=new THREE.CanvasTexture(grainCanvas);grain.colorSpace=THREE.SRGBColorSpace;wood.map=grain;wood.color.set(0xffffff);
for(const x of [-W/2+.17,W/2-.17])for(const z of [-D/2+.11,D/2-.11])mesh(new THREE.CylinderGeometry(.028,.017,.14,32),wood,x,.07,z);
function piping(x,y,z,w,h,r){const shape=new THREE.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const pts=shape.getPoints(12).map(p=>new THREE.Vector3(p.x,p.y,0));const curve=new THREE.CatmullRomCurve3(pts.slice(0,-1),true,'centripetal');mesh(new THREE.TubeGeometry(curve,128,.0025,8,true),seam,x,y,z);}
piping(0,seatSpec.low?.325:.355,D/2-.007,inner-.04,.11,.025);for(let i=0;i<cushionCount;i++){const x=(i-(cushionCount-1)/2)*(cushionW+.018);piping(x,.603,-.107-deltaD/2,cushionW-.048,.32,.035);}if(backSpec.seams){for(let i=1;i<=backSpec.seams;i++){const x=-inner/2+inner*i/(backSpec.seams+1);mesh(new THREE.BoxGeometry(.003,backSpec.height*.72,.004),seam,x,.14+backSpec.height/2,-D/2+.115);}}


return {sofa,fabric,seam,weave,grain,modules:{back:backSpec.name,arm:armSpec.name,seat:seatSpec.name}};
}
