import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
const up=new T.Vector3(0,1,0),vec=a=>new T.Vector3(...a)
export const tau=Math.PI*2
// Batch fixed details, keeping indexed vertices and independent mechanical parts.
export function kit(name) {
 const sets=new Map()
 function place(c,g,p,q) {
  const key=c>0xffffff?1:0
  if(!sets.has(key))sets.set(key,{P:[],N:[],C:[],I:[]})
  const {P,N,C,I}=sets.get(key),col=new T.Color(c&0xffffff),offset=P.length/3
  if(q)g.applyQuaternion(q)
  if(p)g.translate(...p)
  const {position,normal}=g.attributes
  for(let i=0;i<position.count;i++){
   P.push(position.getX(i),position.getY(i),position.getZ(i));N.push(normal.getX(i),normal.getY(i),normal.getZ(i));C.push(col.r,col.g,col.b)
  }
  for(let i=0;i<(g.index?.count??position.count);i++)I.push(offset+(g.index?g.index.getX(i):i))
  g.dispose()
 }
 function rod(c,a,b,r,r2=r,n=12){
  const d=vec(b).sub(vec(a)),len=d.length()
  place(c,new T.CylinderGeometry(r2,r,len,n),vec(a).lerp(vec(b),.5).toArray(),new T.Quaternion().setFromUnitVectors(up,d.normalize()))
 }
 function tube(c,pts,r,n=24,s=7){
  place(c,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(vec)),n,r,s))
 }
 function ring(c,p,r,w,n=72,s=8){
  place(c,new T.TorusGeometry(r,w,s,n).rotateY(Math.PI/2),p)
 }
 function oval(c,p,x,y,z){
  place(c,new T.SphereGeometry(1,20,12).scale(x,y,z),p)
 }
 function box(c,p,x,y,z,r=.004,ax=0,az=0){
  place(c,(r?new RoundedBoxGeometry(x,y,z,1,r):new T.BoxGeometry(x,y,z)).rotateX(ax).rotateZ(az),p)
 }
 function finish(){
  const root=new T.Group();root.name=name
  for(const [key,{P,N,C,I}] of sets){
   const g=new T.BufferGeometry()
   for(const [key,data] of [['position',P],['normal',N],['color',C]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
   g.setIndex(I)
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:key?.33:.77,metalness:key?.55:.02})
   const mesh=new T.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;mesh.name=name+(key?' hardware':' textile');root.add(mesh)
  }
  return root
 }
 return {place,rod,tube,ring,box,oval,finish}
}
export function pack(){
 const {rod,tube,box,finish}=kit('A3 / field pack')
 const navy=0x182d33,edge=0x0c1a1f,cloth=0x25444a,leather=0x824932,thread=0xb9865a,chrome=0x1b9b4a4
 // All measurements in avatar bind space.
 box(navy,[0,1.239,-.193],.32,.459,.157,.075)
 box(cloth,[0,1.24,-.212],.319,.456,.153,.06)
 box(navy,[0,1.165,-.289],.273,.254,.07,.033)
 box(leather,[0,1.043,-.235],.309,.083,.164,.04)
 tube(edge,[[-.06,1.44,-.18],[-.048,1.493,-.184],[.048,1.493,-.184],[.06,1.44,-.18]],.009)
 for(const s of [-1,1]){
  const a=(x,y,z)=>[s*x,y,z]
  // Padded shoulder harness, webbing, adjustment slides
  for(let i=-4;i<=4;i++){
   const d=i*.0055
   tube(i===-4||i===4?cloth:navy,[a(.094+d,1.42,-.185),a(.115+d,1.495,-.084),a(.123+d,1.511,-.017),a(.12+d,1.475,.068-d*.52),a(.115+d,1.377,.12-d*.45),a(.137+d,1.272,.118-d*.42),a(.158+d,1.22,.087)],.0058,24,6)
  }
  for(let i=-2;i<=2;i++)tube(edge,[a(.152+i*.005,1.24,.101),a(.17+i*.005,1.159,.048),a(.17+i*.005,1.12,-.059),a(.13+i*.005,1.08,-.173)],.004)
  box(edge,a(.157,1.221,.093),.053,.039,.018,.004,.51)
  box(cloth,a(.157,1.225,.102),.041,.015,.008,.002,.51)
  for(const z of [-.207,-.221]){
   tube(edge,[a(.158,1.14,z),a(.16,1.36,z),a(.148,1.429,z),a(.106,1.465,z),a(0,1.468,z)],.0033)
  }
  tube(cloth,[a(0,1.291,-.301),a(.104,1.291,-.301),a(.135,1.27,-.301),a(.135,1.103,-.301)],.003)
  for(const y of [1.148,1.336])box(edge,a(.16,y,-.212),.009,.024,.139)
  box(leather,a(.092,1.28,-.323),.014,.054,.006,.002,0,s*.13)
  rod(chrome,a(.092,1.3,-.313),a(.092,1.3,-.33),.005)
 }
 box(leather,[0,1.364,-.29],.078,.043,.008)
 for(let i=-3;i<=3;i++)rod(thread,[i*.007,1.354,-.295],[i*.007,1.374-Math.abs(i)*.004,-.295],.0017)
 tube(edge,[[-.107,1.244,-.325],[0,1.247,-.325],[.107,1.244,-.325]],.002)
 box(chrome,[-.096,1.233,-.329],.009,.028,.005,.002,0,-.24)
 // Pocket piping, brass stitch line and pencil sleeve
 for(const s of [-1,1]){
  tube(0x3c5858,[[.132*s,1.099,-.306],[.132*s,1.244,-.306],[.113*s,1.28,-.314],[0,1.28,-.319]],.0016)
  tube(0x3c5858,[[.154*s,1.185,-.244],[.154*s,1.39,-.244],[.128*s,1.438,-.244],[0,1.456,-.244]],.002)
  for(let i=0;i<15;i++){
   const x=(.003+i*.007)*s
   rod(0x61706a,[x,1.227,-.325],[x+.004*s,1.227,-.325],.00065,.00065,4)
  }
 }
 box(navy,[.161,1.16,-.217],.035,.168,.09,.015)
 for(let i=0;i<3;i++){
  const z=-.199-.02*i
  rod([0xa36e33,0x10252b,0xb6894a][i],[.168,1.224,z],[.168,1.3+i*.012,z],.006,.006,8)
  rod(chrome,[.168,1.296+i*.012,z],[.168,1.303+i*.012,z],.0064,.0064,10)
 }
 box(0x355155,[.178,1.23,-.218],.008,.012,.088,.003)
 // Diagonal telescoping drawing tube. Slightly offset from the back pocket.
 const A=new T.Vector3(-.217,1.002,-.332),B=new T.Vector3(.214,1.56,-.332),at=t=>A.clone().lerp(B,t).toArray()
 rod(0x303637,at(.01),at(1),.043,.043,32)
 for(const [d,e,c,r] of [[0,.048,edge,.046],[.046,.055,chrome,.045],[.735,.759,edge,.045],[.75,.929,0x212a2d,.044],[.92,.943,0xb17235,.046],[.942,1.01,edge,.047]]){
  rod(c,at(d),at(e),r,r,32)
 }
 for(let i=0;i<5;i++)rod(0x394042,at(.952+i*.01),at(.956+i*.01),.0475,.0475,32)
 for(const t of [.26,.65]){
  rod(leather,at(t-.023),at(t+.023),.046,.046,28)
  const [x,y]=at(t);box(chrome,[x,y,-.379],.042,.024,.007,.003,0,-.66)
  box(leather,[x,y,-.384],.034,.014,.005,.002,0,-.66)
  box(edge,[x,y,-.29],.041,.028,.067,.003,0,-.66)
 }
 return finish()
}

// Warm metal, square optical frames, thin temples and separate bridge.
export function specs(){
 const {rod,tube,finish}=kit('Reading frames')
 const bronze=0x15d493a, graphite=0x1332a25
 for(const s of [-1,1]){
  const v=(x,y,z)=>[s*x,y,z]
  const a=v(.01,1.688,.133)
  tube(graphite,[a,v(.016,1.699,.132),v(.056,1.70,.123),v(.067,1.695,.12),v(.062,1.667,.12),v(.05,1.663,.122),v(.022,1.663,.13),v(.014,1.669,.132),a],.00142,48,8)
  tube(bronze,[v(.063,1.694,.121),v(.076,1.694,.115),v(.085,1.692,.076),v(.093,1.686,.027),v(.091,1.676,-.009)],.00165)
  rod(bronze,v(.01,1.689,.133),v(.009,1.673,.124),.001)
 }
 tube(bronze,[[-.011,1.688,.133],[0,1.691,.136],[.011,1.688,.133]],.00145,12)
 return finish()
}
