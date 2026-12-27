import * as THREE from 'https://esm.sh/three@0.170.0';
import {RoundedBoxGeometry} from 'https://esm.sh/three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js';
export const NORD_BASE=Object.freeze({width:2000,depth:800,height:800});
export function createNordModel({width=2000,depth=800,color='#164b3c',maxAnisotropy=8}={}){
if(!Number.isFinite(width)||!Number.isFinite(depth)||width<=240||depth<=200)throw new RangeError('Invalid Nord dimensions');
const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=128;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#888';ctx.fillRect(0,0,128,128);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){ctx.fillStyle=(x+y)%4?'#999':'#777';ctx.fillRect(x,y,1,2);}const weave=new THREE.CanvasTexture(textureCanvas);weave.wrapS=weave.wrapT=THREE.RepeatWrapping;weave.repeat.set(18,18);weave.anisotropy=Math.min(8,maxAnisotropy);const fabric=new THREE.MeshStandardMaterial({color,roughness:.88,bumpMap:weave,bumpScale:.0012});const seam=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.72),roughness:1});const wood=new THREE.MeshStandardMaterial({color:0x9b6336,roughness:.55});
const sofa=new THREE.Group();const W=width/1000,D=depth/1000,inner=W-.24,deltaD=D-.8;
function mesh(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;sofa.add(o);return o;}
function box(w,h,d,r,x,y,z,m=fabric){return mesh(new RoundedBoxGeometry(w,h,d,5,r),m,x,y,z);}
box(inner,.15,D-.05,.018,0,.215,0);box(inner,.51,.115,.025,0,.395,-D/2+.0575);for(const x of [-W/2+.06,W/2-.06])box(.12,.48,D,.025,x,.38,0);
box(inner,.145,D-.11,.038,0,.355,.047);
const cushionW=(inner-.224)/2;for(const x of [-cushionW/2-.001,cushionW/2+.001]){const g=new RoundedBoxGeometry(cushionW,.37,.19,8,.048);const pos=g.attributes.position;for(let i=0;i<pos.count;i++){const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i);const bulge=Math.max(0,1-(px/(cushionW/2))**2)*Math.max(0,1-(py/.185)**2);pos.setXYZ(i,px,py-.014*Math.max(0,py/.185)*Math.max(0,1-(px/(cushionW/2))**2),pz+Math.sign(pz)*.021*bulge);}g.computeVertexNormals();const b=mesh(g,fabric,x,.603,-.21-deltaD/2);b.rotation.x=-.19;}
for(const x of [-W/2+.21,W/2-.21]){const roll=mesh(new THREE.CylinderGeometry(.07,.07,.24,64),fabric,x,.495,.12);roll.rotation.x=Math.PI/2;const ring=mesh(new THREE.TorusGeometry(.065,.0024,8,64),seam,x,.495,.241);}
const grainCanvas=document.createElement('canvas');grainCanvas.width=128;grainCanvas.height=256;const gc=grainCanvas.getContext('2d');gc.fillStyle='#bd9368';gc.fillRect(0,0,128,256);for(let i=0;i<85;i++){gc.strokeStyle=i%3?'#a77b51':'#d5af83';gc.lineWidth=1+(i%3)*.4;gc.beginPath();const x=i*1.53;gc.moveTo(x,0);gc.bezierCurveTo(x+3,80,x-3,170,x+1,256);gc.stroke();}const grain=new THREE.CanvasTexture(grainCanvas);grain.colorSpace=THREE.SRGBColorSpace;wood.map=grain;wood.color.set(0xffffff);
for(const x of [-W/2+.17,W/2-.17])for(const z of [-D/2+.11,D/2-.11])mesh(new THREE.CylinderGeometry(.028,.017,.14,32),wood,x,.07,z);
function piping(x,y,z,w,h,r){const shape=new THREE.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const pts=shape.getPoints(12).map(p=>new THREE.Vector3(p.x,p.y,0));const curve=new THREE.CatmullRomCurve3(pts.slice(0,-1),true,'centripetal');mesh(new THREE.TubeGeometry(curve,128,.0025,8,true),seam,x,y,z);}
piping(0,.355,D/2-.007,inner-.04,.11,.025);for(const x of [-cushionW/2-.001,cushionW/2+.001]){piping(x,.603,-.107-deltaD/2,cushionW-.048,.32,.035);}


return {sofa,fabric,seam,weave,grain};
}
