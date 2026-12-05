import { useId } from "react";

export default function TechnicalFallback({ color = "#ff5733", mode = "hero" }) {
  const id = useId();
  return <svg className="cinema-fallback" viewBox="0 0 400 400" aria-hidden="true">
    <defs><linearGradient id={id} x2="1" y2="1"><stop stopColor="#d8d8d2"/><stop offset="1" stopColor="#596260"/></linearGradient></defs>
    <g className="cinema-fallback__object" strokeLinecap="round" strokeLinejoin="round">
      {mode === "waresync" ? <>
        <path d="M70 245 200 177 330 245 200 313Z" fill="#374547" stroke="#929d9a"/>
        {[110,270].map(x=><ellipse key={x} cx={x} cy="271" rx="21" ry="34" fill="#121719" stroke="#bfc4c6"/>)}
        <path d="M70 216 200 148 330 216 330 245 200 313 70 245Z" fill={color}/><path d="M70 216 200 282 330 216" fill="none" stroke="#263438" strokeWidth="3"/>
        <path d="M149 135 217 103 278 135 278 199 217 232 149 199Z" fill="#aa865e" stroke="#e0c9a2"/><path d="M149 135 217 169 278 135 M217 169V232" fill="none" stroke="#e0c9a2"/>
        <ellipse cx="121" cy="205" rx="18" ry="8" fill="#202829" stroke={color}/>
      </> : mode === "procureflow" ? <>
        <path d="M115 80 254 80 292 105 292 314 254 334 115 334Z" fill="#424c50" stroke="#b5bdbb"/>
        {Array.from({length:5},(_,i)=><g key={i} transform={`translate(0 ${98+i*44})`}><rect x="127" y="0" width="119" height="37" rx="2" fill="#232c30" stroke="#89938e"/>{Array.from({length:5},(_,j)=><rect key={j} x={137+j*17} y="12" width="9" height="9" fill={i===j?color:"#687477"}/>)}<circle cx="231" cy="18" r="3" fill={color}/></g>)}
      </> : mode === "signalweave" ? <>
        <rect x="53" y="106" width="294" height="188" rx="12" fill="#424f53" stroke="#c3cac6" strokeWidth="3"/>
        <rect x="70" y="125" width="213" height="149" rx="5" fill="#122e28" stroke="#8dafa5"/>
        {Array.from({length:7},(_,i)=><line key={i} x1={78+i*32} x2={78+i*32} y1="131" y2="267" stroke="#57766e"/>)}
        {Array.from({length:5},(_,i)=><line key={i} x1="76" x2="277" y1={136+i*32} y2={136+i*32} stroke="#57766e"/>)}
        <polyline points={Array.from({length:101},(_,i)=>`${78+i*1.98},${200+26*Math.sin(i*.15)+11*Math.sin(i*.44)}`).join(" ")} stroke={color} fill="none" strokeWidth="3"/>
        {[150,201,248].map((y,i)=><circle key={i} cx="315" cy={y} r={i===0?16:11} fill={i===0?"#c6cbc4":color} stroke="#253233"/>)}
      </> : mode === "roadguard" ? <>
        <path d="M75 278 200 221 334 278 200 339Z" fill="#3e4547" stroke="#aeb5b0"/>
        <path d="M113 292 259 245" stroke="#ded9c8" strokeWidth="3" strokeDasharray="12 9"/>
        <path d="M122 264V110H210" fill="none" stroke="#aab4b2" strokeWidth="12"/>
        <g transform="rotate(20 238 140)"><rect x="192" y="107" width="98" height="52" rx="6" fill={`url(#${id})`} stroke="#d6d8d2"/><ellipse cx="290" cy="133" rx="15" ry="24" fill="#283739" stroke={color} strokeWidth="4"/></g>
        <rect x="228" y="267" width="38" height="27" fill="none" stroke={color} strokeWidth="3"/>
      </> : mode === "aerosim" ? <>
        <circle cx="200" cy="200" r="122" fill="#354047" stroke="#c1c9cc" strokeWidth="12"/>
        {Array.from({length:16},(_,i)=><path key={i} transform={`rotate(${i*22.5} 200 200)`} d="M200 188 177 87 204 84 220 182Z" fill={i%4===0?color:`url(#${id})`} stroke="#323d42"/>)}
        <circle cx="200" cy="200" r="35" fill="#8c9799" stroke="#e6e6de" strokeWidth="5"/><circle cx="200" cy="200" r="13" fill="#273235"/>
      </> : <>
        <g transform="rotate(-18 200 200)">
        <rect x="72" y="83" width="256" height="235" rx="9" fill="#173e39" stroke="#709b90" strokeWidth="3"/>
        {Array.from({length:10},(_,i)=><g key={i} stroke="#b18a57" fill="none" opacity=".9"><path d={`M${130+i*14} 100 V${142+i%3*8} H200`}/><path d={`M${130+i*14} 300 V${260-i%3*8} H200`}/></g>)}
        <rect x="140" y="139" width="120" height="120" rx="7" fill="#1d2425" stroke="#c3ae82" strokeWidth="3"/><rect x="151" y="150" width="98" height="98" rx="4" fill={`url(#${id})`}/><rect x="176" y="175" width="48" height="48" rx="3" fill={color}/>
        {[97,112].map(x=><rect key={x} x={x} y="115" width="10" height="152" rx="2" fill="#1b2529" stroke="#9aa69d"/>)}
        {[112,169,226,282].map(x=><rect key={x} x={x-15} y="291" width="31" height="20" rx="2" fill="#bbc4bb"/>)}
        </g>
      </>}
    </g>
  </svg>;
}

