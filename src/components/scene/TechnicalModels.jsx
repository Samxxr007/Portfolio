// Procedural exhibition models; these are illustrative hardware, not CAD exports.
const steel = "#bfc4c6", dark = "#242c31", copper = "#bf8956";
function Block({ at = [0,0,0], size, color = steel, rotation, glow = false }) {
  return <mesh position={at} rotation={rotation}><boxGeometry args={size}/><meshStandardMaterial color={color} metalness={glow ? .15 : .65} roughness={.35} emissive={glow ? color : "#000000"} emissiveIntensity={glow ? .65 : 0}/></mesh>;
}
function Cylinder({ at, radius, height, color = steel, rotation, innerRadius }) {
  return <mesh position={at} rotation={rotation}>{innerRadius ? <torusGeometry args={[radius, innerRadius, 16, 64]}/> : <cylinderGeometry args={[radius,radius,height,32]}/>}<meshStandardMaterial color={color} metalness={.65} roughness={.3}/></mesh>;
}
function trace(x,y,z, axis, length, key) {
  return <Block key={key} at={[x,y,z]} size={axis === "x" ? [length,.018,.025] : [.025,.018,length]} color={copper}/>;
}
function Motherboard({ color }) {
  return <group rotation={[.72,0,-.2]}>
    <Block size={[2.85,.13,2.65]} color="#173e39"/>
    <Block at={[0,.16,0]} size={[1.08,.14,1.08]} color="#253029"/>
    <Block at={[0,.41,0]} size={[.83,.16,.83]} color={steel}/>
    <Block at={[0,.57,0]} size={[.54,.09,.54]} color={color} glow/>
    {Array.from({length:10},(_,i)=> <group key={i}>
      {[-1,1].map(s=> <group key={s}>
        {trace(s*.9,.08,(i-4.5)*.105,"x",.74,"h")}
        {trace((i-4.5)*.105,.08,s*.91,"z",.75,"v")}
      </group>)}
    </group>)}
    {[-1.05,-.83].map(x=><group key={x} position={[x,.18,.07]}><Block size={[.14,.18,1.66]} color="#141816"/>{Array.from({length:7},(_,i)=><Block key={i} at={[0,.13,(i-3)*.21]} size={[.1,.1,.15]} color="#20272b"/>)}</group>)}
    {[.85,1.14].map(x=><Cylinder key={x} at={[x,.22,-.91]} radius={.1} height={.32} color="#818b87"/>)}
    {[-.8,-.25,.3,.85].map(x=><Block key={x} at={[x,.17,1.16]} size={[.34,.3,.24]} color={steel}/>)}
    {[-1.2,1.2].flatMap(x=>[-1.11,1.11].map(z=><Cylinder key={x+":"+z} at={[x,.084,z]} radius={.046} height={.04} color={copper}/>))}
    {[.72,.84,.96,1.08].map((x,i)=><Block key={i} at={[x,.15,.66]} size={[.08,.15,.4]} color={color} glow={i===0}/>)}
  </group>;
}
function Robot({ color }) {
  return <group rotation={[.3,0,.12]}>
    <Block size={[2.35,.3,1.7]} color="#545f60"/>
    <Block at={[0,.23,0]} size={[2.17,.36,1.55]} color={color}/>
    <Block at={[0,.45,0]} size={[1.72,.12,1.24]} color={dark}/>
    {[-.73,.73].flatMap(x=>[-.88,.88].map(z=><Cylinder key={x+":"+z} at={[x,-.2,z]} radius={.36} height={.24} rotation={[Math.PI/2,0,0]} color="#141819"/>))}
    {[-.65,.65].map(x=><Block key={x} at={[x,.52,.3]} size={[.22,.08,.75]} color={steel}/>)}
    <Cylinder at={[.5,.67,-.44]} radius={.21} height={.26} color={dark}/>
    <Cylinder at={[.5,.81,-.44]} radius={.21} height={.037} color={color}/>
    <Block at={[-.75,.52,.1]} size={[.42,.14,.55]} color={steel}/>
    <Block at={[0,.19,.87]} size={[1.25,.065,.025]} color="#8ef5ff" glow/>
    <Block at={[0,.87,.12]} size={[1.27,.64,.86]} color="#ad8152"/>
    <Block at={[0,1.2,.12]} size={[.16,.025,.87]} color="#dbcba8"/>
  </group>;
}
function Server({ color }) {
  return <group rotation={[.12,0,-.1]}>
    {[-1.12,1.12].map(x=><Block key={x} at={[x,0,0]} size={[.1,2.62,1.55]} color={steel}/>)}
    {[-1.33,1.33].map(y=><Block key={y} at={[0,y,0]} size={[2.35,.12,1.55]} color={dark}/>)}
    {Array.from({length:5},(_,i)=><group key={i} position={[0,(i-2)*.49,0]}>
      <Block size={[2.05,.39,1.38]} color={i===2?color:dark}/>
      <Block at={[0,0,.71]} size={[1.99,.32,.055]} color="#4d5a61"/>
      {Array.from({length:6},(_,j)=><Block key={j} at={[-.77+j*.19,0,.755]} size={[.1,.09,.028]} color={j===i?color:"#252c2e"} glow={j===i}/>)}
      <Block at={[.79,0,.76]} size={[.062,.062,.028]} color={color} glow/>
    </group>)}
  </group>;
}
function SignalAnalyzer({ color }) {
  return <group rotation={[.12,0,-.08]}>
    <Block size={[2.72,1.65,.65]} color="#36464a"/>
    <Block at={[-.26,.04,.35]} size={[1.89,1.32,.08]} color="#171f23"/>
    <Block at={[-.26,.04,.4]} size={[1.7,1.1,.035]} color="#132c28"/>
    {Array.from({length:7},(_,i)=><Block key={i} at={[-1.08+i*.27,.04,.425]} size={[.014,1.04,.014]} color="#50736d"/>)}
    {Array.from({length:5},(_,i)=><Block key={i} at={[-.26,-.45+i*.245,.425]} size={[1.66,.012,.014]} color="#50736d"/>)}
    {Array.from({length:25},(_,i)=>{
      const x1=-1.07+i*.064, x2=x1+.064;
      const y1=.22*Math.sin(i*.49)+.14*Math.sin(i*1.23),y2=.22*Math.sin((i+1)*.49)+.14*Math.sin((i+1)*1.23);
      return <Block key={i} at={[(x1+x2)/2,(y1+y2)/2+.04,.453]} rotation={[0,0,Math.atan2(y2-y1,x2-x1)]} size={[Math.hypot(x2-x1,y2-y1)+.013,.025,.028]} color={color} glow/>;
    })}
    {[.43,-.09,-.54].map((y,i)=><Cylinder key={i} at={[.99,y,.42]} radius={i===0?.17:.11} height={.13} rotation={[Math.PI/2,0,0]} color={i===0?steel:color}/>)}
    {[-.89,-.35,.19,.73].map(x=><Block key={x} at={[x,-.9,0]} size={[.13,.2,.35]} color={dark}/>)}
  </group>;
}
function CameraModel({ color }) {
  return <group rotation={[.15,0,.05]}>
    <Block at={[0,-1.15,0]} size={[2.77,.12,1.55]} color="#383d3e"/>
    {[-.9,-.3,.3,.9].map(x=><Block key={x} at={[x,-1.08,0]} size={[.32,.015,.045]} color="#e6e4cf"/>)}
    <Cylinder at={[-.87,-.08,-.42]} radius={.07} height={2.1}/>
    <Block at={[-.45,.97,-.42]} size={[.94,.1,.12]}/>
    <group position={[.12,.75,-.42]} rotation={[.55,-.22,0]}>
      <Block size={[.68,.52,1.05]} color={steel}/>
      <Block at={[0,.27,.06]} size={[.8,.09,1.12]} color="#d5d8d5"/>
      <Cylinder at={[0,0,.58]} radius={.21} height={.15} rotation={[Math.PI/2,0,0]} color="#1e3035"/>
      <Cylinder at={[0,0,.68]} radius={.13} height={.04} rotation={[Math.PI/2,0,0]} color={color}/>
    </group>
    {[-.45,.55].map(x=><group key={x} position={[x,-1.07,.43]}><Block size={[.49,.025,.49]} color={color}/><Block at={[0,.025,0]} size={[.38,.03,.38]} color="#191b1c"/></group>)}
  </group>;
}
function Turbine({ color }) {
  return <group rotation={[.14,.22,.15]}>
    <Cylinder at={[0,0,0]} radius={1.05} innerRadius={.12} color={steel}/>
    <Cylinder at={[0,0,-.58]} radius={.83} innerRadius={.08} color={dark}/>
    <Cylinder at={[0,0,.1]} radius={.27} height={1.35} rotation={[Math.PI/2,0,0]} color={steel}/>
    {Array.from({length:16},(_,i)=><group key={i} rotation={[0,0,i*Math.PI/8]}><Block at={[0,.62,0]} size={[.27,.68,.11]} rotation={[0,.45,.24]} color={i%4===0?color:steel}/><Block at={[0,.52,-.58]} size={[.14,.54,.1]} rotation={[0,.5,-.23]} color="#696f73"/></group>)}
    {[.22,-.22].map(z=><Cylinder key={z} at={[0,0,z]} radius={.3} innerRadius={.06} color={copper}/>)}
    {Array.from({length:8},(_,i)=><group key={i} rotation={[0,0,i*Math.PI/4]}><Block at={[0,1.04,-.29]} size={[.12,.13,.58]} color={steel}/></group>)}
  </group>;
}
export default function TechnicalModels({ mode, color }) {
  if(mode==="waresync") return <Robot color={color}/>;
  if(mode==="procureflow") return <Server color={color}/>;
  if(mode==="signalweave") return <SignalAnalyzer color={color}/>;
  if(mode==="roadguard") return <CameraModel color={color}/>;
  if(mode==="aerosim") return <Turbine color={color}/>;
  return <Motherboard color={color}/>;
}
