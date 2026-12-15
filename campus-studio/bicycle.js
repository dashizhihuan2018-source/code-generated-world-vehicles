import * as T from 'three'
import {kit,tau} from './details.js'
const {cos,sin}=Math
const ink=0x181a1b, rubber=0x212425, metal=0x1a2a8a6, enamel=0x1175756, brass=0x1dfaf68, black=0x12c3035, saddle=0x75412c
export const crankHeight=.303,arm=.16,radius=.34
function wheel(){
 const {rod,ring,box,finish}=kit('700C / 32 spoke')
 const o=[0,0,0]
 ring(rubber,o,.319,.021,96,16)
 ring(black,o,.296,.0095,96)
 rod(metal,[-.041,0,0],[.041,0,0],.016,.016,24)
 for(const s of [-1,1]){
  rod(black,[s*.031,0,0],[s*.035,0,0],.026,.026,24)
  ring(0x9c754e,[s*.016,0,0],.312,.0048,96)
  ring(metal,[s*.009,0,0],.297,.0016,96)
  for(let i=0;i<16;i++){
   const a=(i+(s+1)*.25)*tau/16,b=a+(i%2?.89:-.89)
   rod(metal,[s*.034,.021*cos(b),.021*sin(b)],[0,.294*cos(a),.294*sin(a)],.00105,.001,5)
  }
 }
 for(let i=0;i<96;i++){
  const a=i*tau/96
  box(ink,[0,.339*cos(a),.339*sin(a)],.023,.003,.006,0,a,i%2?.05:-.05)
 }
 rod(brass,[0,-.268,.017],[0,-.29,.019],.0027)
 box(0xffb44f,[0,.219,.03],.009,.022,.065,.004,.14)
 return finish()
}
export function bicycle(){
 const {rod,tube,box,oval,ring,finish}=kit('Touring / 54')
 const rear=[0,radius,-.445],front=[0,radius,.625],bb=[0,crankHeight,0],seat=[0,.758,-.134],head=[0,.848,.433],crown=[0,.709,.481]
 rod(enamel,bb,crown,.022,.025,24)
 rod(enamel,bb,seat,.018,.019,20)
 rod(enamel,seat,[0,.823,.442],.017,.019,20)
 rod(enamel,crown,head,.027,.027,24)
 rod(black,[-.049,...bb.slice(1)],[.049,...bb.slice(1)],.035,.035,24)
 rod(metal,seat,[0,.885,-.171],.014,.014,20)
 rod(black,[0,.743,-.13],seat,.021,.021,24)
 for(const t of [.3,.33,.74,.76,.78])rod(brass,[0,.303+t*.406,t*.481],[0,.303+(t+.012)*.406,(t+.012)*.481],.025,.025,24)
 rod(metal,crown,[0,.929,.405],.018,.018)
 rod(black,head,[0,.867,.426],.023)
 rod(enamel,[0,.921,.407],[0,.954,.513],.017)
 rod(black,[-.025,.954,.513],[.025,.954,.513],.024)
 tube(metal,[[-.314,1.061,.477],[-.16,1.061,.477],[-.078,.968,.513],[0,.954,.513],[.078,.968,.513],[.16,1.061,.477],[.314,1.061,.477]],.012,48,12)
 for(const s of [-1,1]){
  const v=(x,y,z)=>[s*x,y,z]
  rod(enamel,v(.052,radius,-.445),v(.032,.303,0),.008,.014)
  rod(enamel,v(.052,radius,-.445),v(.014,.738,-.128),.008,.011)
  tube(enamel,[v(.052,radius,.625),v(.052,.398,.589),v(.05,.644,.493),v(.015,.699,.486)],.013,20,12)
  for(const [x,y,z] of [rear,front]){
   rod(metal,v(.037,y,z),v(.068,y,z),.008,.008,8)
   rod(black,v(.054,y,z),v(.06,y,z),.016,.016,6)
  }
  // Brake calipers, levers and cable housing
  for(const [z,y] of [[-.248,.564],[.5,.606]]){
   rod(black,v(.043,y,z),v(.016,y+.067,z-.02),.007)
   rod(ink,v(.044,y,z),v(.01,y,z),.009)
  }
  rod(saddle,v(.183,1.061,.477),v(.307,1.061,.477),.0148,.0153,24)
  for(let i=0;i<12;i++)rod(0x583121,v(.19+i*.009,1.061,.477),v(.192+i*.009,1.061,.477),.0156,.0156,16)
  rod(brass,v(.305,1.061,.477),v(.312,1.061,.477),.016)
  rod(black,v(.158,1.061,.477),v(.183,1.061,.477),.02)
  tube(metal,[v(.17,1.061,.47),v(.18,1.045,.535),v(.246,1.031,.54),v(.276,1.029,.532)],.005)
  tube(ink,[v(.172,1.051,.512),v(.13,.944,.617),v(.045,.837,.595),v(.027,.754,.502),v(.043,.67,.489)],.0027)
  tube(metal,[v(.039,.895,-.26),v(.024,.868,-.206),v(.015,.875,-.109),v(.006,.9,-.07)],.004)
 }
 tube(ink,[[.17,1.05,.52],[.13,.91,.635],[-.03,.803,.502],[-.022,.8,.36],[-.021,.746,-.1],[-.026,.629,-.263]],.0024,42)
 oval(brass,[.153,1.089,.477],.025,.018,.025)
 oval(black,[0,.904,-.211],.083,.027,.084)
 oval(saddle,[0,.913,-.211],.087,.026,.089)
 oval(saddle,[0,.91,-.131],.042,.021,.11)
 box(ink,[0,.834,-.183],.053,.043,.039)
 box(0xcd2c1d,[0,.834,-.205],.046,.032,.011)
 rod(black,[0,.935,.526],[0,.935,.58],.029,.023,24)
 rod(0xfff3cf,[0,.935,.58],[0,.935,.587],.021,.021,24)
 // Rear cassette and chain links
 for(let i=0;i<5;i++)rod(i%2?black:metal,[-.036-i*.004,.34,-.445],[-.04-i*.004,.34,-.445],.064-i*.006,.064-i*.006,32)
 for(const s of [-1,1]){
  const a=new T.Vector3(-.053,.34+s*.04,-.445),b=new T.Vector3(-.053,.303+s*.093,0)
  rod(black,a.toArray(),b.toArray(),.004)
  for(let i=0;i<36;i++)rod(metal,a.clone().lerp(b,i/36).toArray(),a.clone().lerp(b,(i+.63)/36).toArray(),.0042,.0042,6)
 }
 ring(black,[-.053,.34,-.445],.041,.004)
 const frame=finish(),rearWheel=wheel(),frontWheel=rearWheel.clone()
 frame.add(rearWheel,frontWheel);rearWheel.position.set(...rear);frontWheel.position.set(...front)
 const crank=kit('Crankset'),pedals=[]
 crank.ring(metal,[-.053,0,0],.088,.008)
 crank.ring(black,[-.053,0,0],.094,.004)
 for(let i=0;i<5;i++)crank.rod(black,[-.053,0,0],[-.053,.088*cos(i*tau/5),.088*sin(i*tau/5)],.012,.006)
 for(const s of [-1,1]){
  crank.rod(black,[s*.064,0,0],[s*.067,s*arm,0],.016,.012)
  crank.rod(metal,[s*.067,s*arm,0],[s*.137,s*arm,0],.007)
  const p=kit('Platform')
  p.box(ink,[0,0,0],.095,.019,.079)
  for(const z of [-.041,.041])p.box(0xf89833,[0,0,z],.061,.011,.005)
  const m=p.finish();m.position.set(s*.12,s*arm,0);pedals.push(m)
 }
 const gear=crank.finish();gear.position.set(...bb);frame.add(gear);gear.add(...pedals)
 frame.userData.drive=(angle,spin)=>{
  rearWheel.rotation.x=frontWheel.rotation.x=spin;gear.rotation.x=angle
  for(const p of pedals)p.rotation.x=-angle
 }
 return frame
}
