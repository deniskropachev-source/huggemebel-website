import * as THREE from 'https://esm.sh/three@0.170.0';
import {RoundedBoxGeometry} from 'https://esm.sh/three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js';
import {OrbitControls} from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';

const designs={
 luna:{color:0xc9bca6,legs:0x79543b,width:2.25,seats:3,round:.13,arms:.23,back:.29},
 'straight-home':{color:0x17616a,legs:0xa27850,width:1.9,seats:2,round:.10,arms:.17,back:.32},
 'corner-01':{color:0x657154,legs:0x30332b,width:2.35,seats:3,round:.055,arms:.20,back:.28,chaise:1},
 'corner-02':{color:0xa9664f,legs:0x916345,width:2.32,seats:3,round:.16,arms:.26,back:.33,chaise:-1},
 'corner-home':{color:0x334a6a,legs:0xa17b55,width:2.27,seats:3,round:.09,arms:.19,back:.31,chaise:1},
 'modular-01':{color:0xc3b7a3,legs:0x333333,width:2.42,seats:3,round:.045,arms:0,back:.27},
 'modular-02':{color:0x90a18a,legs:0x74533f,width:2.55,seats:4,round:.16,arms:.18,back:.29,chaise:-1},
 'modular-home':{color:0xe1d6c3,legs:0xa17b55,width:2.35,seats:3,round:.12,arms:.16,back:.30,ottoman:true}
};
const query=new URLSearchParams(location.search),key=query.get('model')||'luna',design=designs[key]||designs.luna;
if(query.has('capture'))document.body.classList.add('capture');
const scene=new THREE.Scene();scene.background=new THREE.Color(0xf6f5f1);
const camera=new THREE.PerspectiveCamera(36,innerWidth/innerHeight,.1,100);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;document.body.append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xffffff,0x99978c,2));const light=new THREE.DirectionalLight(0xffffff,2.4);light.position.set(-3,6,5);light.castShadow=true;light.shadow.mapSize.set(2048,2048);light.shadow.camera.left=-5;light.shadow.camera.right=5;light.shadow.camera.top=5;light.shadow.camera.bottom=-5;scene.add(light);
const fabric=new THREE.MeshStandardMaterial({color:design.color,roughness:.92}),seam=new THREE.MeshStandardMaterial({color:new THREE.Color(design.color).multiplyScalar(.82),roughness:1}),wood=new THREE.MeshStandardMaterial({color:design.legs,roughness:.75}),floor=new THREE.MeshStandardMaterial({color:0xf6f5f1,roughness:1});
function box(w,h,d,x,y,z,material=fabric,r=design.round){const mesh=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/3,h/3,d/3)),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh;}
const W=design.width,D=.91,A=design.arms,inner=W-2*A,n=design.seats,seatW=(inner-.025*(n-1))/n;
box(W,.24,D,0,.24,0,fabric,.075);
for(let i=0;i<n;i++){const x=-inner/2+seatW/2+i*(seatW+.025);box(seatW-.015,.17,.72,x,.43,.075);box(seatW-.018,.32,.20,x,.68,-.35);box(seatW-.025,.012,.67,x,.518,.075,seam,.005);}
box(W,.49,design.back,0,.68,-D/2+design.back/2);
if(A){for(const side of [-1,1])box(A,.57,D,side*(W/2-A/2),.53,0);}
for(const side of [-1,1])for(const front of [-1,1])box(.065,.17,.065,side*(W/2-.16),.09,front*(D/2-.14),wood,.015);
if(design.chaise){const x=design.chaise*(W/2-.45);box(.78,.24,.92,x,.24,.88);box(.76,.17,.94,x,.43,.88);box(.065,.17,.065,x,.09,1.22,wood,.015);}
if(design.ottoman){box(.66,.27,.68,W/2+.52,.26,.4);box(.63,.16,.65,W/2+.52,.47,.4);}
const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),floor);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const angles=[[3.4,1.9,4.7],[0,1.4,5.5],[4.8,1.7,1.5],[4.3,1.6,-3.3],[0,1.4,-5.5],[-4.3,1.6,-3.3],[-4.8,1.7,1.5],[-3.4,1.9,4.7],[2.5,4.5,3.8]];
const index=Math.max(0,Math.min(8,Number(query.get('angle')||0)));camera.position.set(...angles[index]);camera.lookAt(0,.35,0);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.35,0);controls.enableDamping=true;controls.minDistance=2.2;controls.maxDistance=10;controls.update();
function draw(){requestAnimationFrame(draw);controls.update();renderer.render(scene,camera)}draw();window.__sofaReady=true;
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
