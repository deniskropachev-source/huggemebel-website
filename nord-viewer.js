import * as THREE from 'https://esm.sh/three@0.170.0';
import {OrbitControls} from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'https://esm.sh/three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js';
export function mountNord(stage,color='#164b3c'){
const scene=new THREE.Scene();scene.background=new THREE.Color(0xf1f0ed);
const camera=new THREE.PerspectiveCamera(38,1,.01,100);camera.position.set(3,1.8,3.8);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;stage.replaceChildren(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.42,0);controls.enableDamping=true;controls.minDistance=1.5;controls.maxDistance=8;controls.update();
scene.add(new THREE.HemisphereLight(0xffffff,0x777777,2.1));const light=new THREE.DirectionalLight(0xfff4e5,3);light.position.set(-3,5,4);light.castShadow=true;light.shadow.mapSize.set(1024,1024);scene.add(light);
const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=128;const ctx=textureCanvas.getContext('2d');ctx.fillStyle='#888';ctx.fillRect(0,0,128,128);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){ctx.fillStyle=(x+y)%4?'#999':'#777';ctx.fillRect(x,y,1,2);}const weave=new THREE.CanvasTexture(textureCanvas);weave.wrapS=weave.wrapT=THREE.RepeatWrapping;weave.repeat.set(18,18);weave.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const fabric=new THREE.MeshStandardMaterial({color,roughness:.92,bumpMap:weave,bumpScale:.0018});const seam=new THREE.MeshStandardMaterial({color:new THREE.Color(color).multiplyScalar(.72),roughness:1});const wood=new THREE.MeshStandardMaterial({color:0x9b6336,roughness:.55});
const sofa=new THREE.Group();scene.add(sofa);
function mesh(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;sofa.add(o);return o;}
function box(w,h,d,r,x,y,z,m=fabric){return mesh(new RoundedBoxGeometry(w,h,d,5,r),m,x,y,z);}
box(1.76,.19,.72,.035,0,.235,0);box(1.76,.36,.15,.035,0,.52,-.325);for(const x of [-.94,.94])box(.12,.48,.8,.035,x,.38,0);
box(1.75,.15,.66,.045,0,.405,.055);
for(const x of [-.438,.438]){const b=box(.865,.39,.18,.065,x,.605,-.22);b.rotation.x=-.10;const roll=mesh(new THREE.CylinderGeometry(.085,.085,.23,48),fabric,x<0?-.79:.79,.49,.055);roll.rotation.x=Math.PI/2;}
for(const x of [-.83,.83])for(const z of [-.29,.29])mesh(new THREE.CylinderGeometry(.034,.022,.15,24),wood,x,.075,z);
function piping(x,y,z,w,h,r){const shape=new THREE.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const pts=shape.getPoints(12).map(p=>new THREE.Vector3(p.x,p.y,0));const curve=new THREE.CatmullRomCurve3(pts.slice(0,-1),true,'centripetal');mesh(new THREE.TubeGeometry(curve,128,.0025,8,true),seam,x,y,z);}
piping(0,.405,.386,1.70,.115,.035);for(const x of [-.438,.438])piping(x,.605,-.118,.81,.34,.045);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0xe9e7e2,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.003;floor.receiveShadow=true;scene.add(floor);
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
return {setColor(hex){fabric.color.set(hex);seam.color.set(hex).multiplyScalar(.72);},rotate(on){controls.autoRotate=on;controls.autoRotateSpeed=1.5;},reset(){camera.position.set(3,1.8,3.8);controls.target.set(0,.42,0);controls.update();},dispose(){renderer.setAnimationLoop(null);ro.disconnect();controls.dispose();weave.dispose();scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});renderer.dispose();stage.replaceChildren();}};
}