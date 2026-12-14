import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Original procedural reconstruction of a silver MacBook Pro-style workstation.
// This is a physical-product study, not an Apple-supplied CAD model.
const smooth = THREE.MathUtils.smoothstep;
function canvasTexture(w, h, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    draw(canvas.getContext("2d"), w, h);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
}
function rounded(ctx,x,y,w,h,r) {
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.closePath();
}
function makeDeck() {
    return canvasTexture(1600,1040,(ctx,w,h)=>{
        const aluminum = ctx.createLinearGradient(0,0,w,h);
        aluminum.addColorStop(0,"#b7b9ba"); aluminum.addColorStop(.5,"#a5a8aa"); aluminum.addColorStop(1,"#c5c6c6");
        ctx.fillStyle=aluminum;ctx.fillRect(0,0,w,h);
        ctx.fillStyle="#343639";rounded(ctx,183,52,1234,493,28);ctx.fill();
        const rows = [
            ["esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","●"],
            ["~","1","2","3","4","5","6","7","8","9","0","-","=","delete"],
            ["tab","Q","W","E","R","T","Y","U","I","O","P","[","]","\\ "],
            ["caps","A","S","D","F","G","H","J","K","L",";","'","return"],
            ["shift","Z","X","C","V","B","N","M",",",".","/","shift"],
            ["fn","control","option","⌘"," ","⌘","option","◀","▼","▶"],
        ];
        rows.forEach((row,r)=>{
            const weights = row.map((key,i)=>key===" "?5.0:([ "shift","return","delete","caps","tab"].includes(key)?1.5: (r===5&&i<4?1.15:1)));
            const total = weights.reduce((n,x)=>n+x,0), gap=7, unit=(1202-(row.length-1)*gap)/total;
            let x=200;
            row.forEach((key,i)=>{
                const kw=unit*weights[i]; const y=65+r*77;
                ctx.fillStyle="#111214"; rounded(ctx,x,y,kw,64,8); ctx.fill();
                let grad=ctx.createLinearGradient(x,y,x,y+64);grad.addColorStop(0,"#34363a");grad.addColorStop(1,"#17181a");
                ctx.fillStyle=grad;rounded(ctx,x+2,y+2,kw-4,59,7);ctx.fill();
                ctx.fillStyle="#e9e9eb";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font=(key.length>2?"16":"22")+"px Arial";ctx.fillText(key,x+kw/2,y+32);
                x+=kw+gap;
            });
        });
        // Speaker grilles, trackpad, and fine-machined perimeter.
        for(const start of [46,1451]) for(let row=0;row<49;row++)for(let col=0;col<10;col++){
            ctx.fillStyle=row%2?"#4b4e51":"#56595b";ctx.beginPath();ctx.arc(start+col*10,71+row*9.3,1.8,0,Math.PI*2);ctx.fill();
        }
        ctx.strokeStyle="#777b80";ctx.lineWidth=3;rounded(ctx,490,566,620,430,23);ctx.stroke();
        ctx.fillStyle="#b5b8ba";rounded(ctx,494,570,612,422,20);ctx.fill();
    });
}
function makeDisplay() {
    return canvasTexture(1600,1000,(ctx,w,h)=>{
        const g=ctx.createLinearGradient(0,0,w,h);
        g.addColorStop(0,"#10151e");g.addColorStop(.44,"#253748");g.addColorStop(1,"#11121a");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
        // Original abstract desktop wallpaper, no replica of a proprietary OS.
        for(let i=0;i<7;i++){
            ctx.save();ctx.translate(w*.57,h*.54);ctx.rotate(-.85+i*.17);
            const a=ctx.createLinearGradient(-540,0,520,150);
            a.addColorStop(0,"#101a29");a.addColorStop(.48,i%2?"#63849c":"#344e6d");a.addColorStop(.8,i%2?"#d69775":"#627d97");a.addColorStop(1,"#202d3d");
            ctx.fillStyle=a;ctx.beginPath();ctx.ellipse(0,0,730-i*54,245-i*19,0,0,Math.PI*2);ctx.fill();ctx.restore();
        }
        const shade=ctx.createLinearGradient(0,h*.4,0,h);shade.addColorStop(0,"#080a1000");shade.addColorStop(1,"#080a1090");ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
        ctx.fillStyle="#ffffffd9";ctx.textAlign="center";ctx.font="500 29px Arial";ctx.fillText("S A M E E R   A H M E D   G",w/2,h*.78);
        ctx.fillStyle="#d7e3eaaa";ctx.font="17px Arial";ctx.fillText("S O F T W A R E   /   S Y S T E M S   /   I N T E L L I G E N C E",w/2,h*.835);
    });
}
function makeMark() {
    return canvasTexture(256,256,(ctx)=>{
        ctx.fillStyle="#35383b";ctx.translate(128,125);
        ctx.beginPath();ctx.moveTo(4,-46);ctx.bezierCurveTo(-22,-64,-58,-48,-61,-7);ctx.bezierCurveTo(-65,30,-37,72,-17,73);
        ctx.bezierCurveTo(-7,73,0,66,10,67);ctx.bezierCurveTo(25,69,30,78,43,64);ctx.bezierCurveTo(57,48,68,25,70,11);
        ctx.bezierCurveTo(42,0,39,-27,60,-43);ctx.bezierCurveTo(43,-58,22,-61,4,-46);ctx.fill();
        ctx.beginPath();ctx.moveTo(4,-52);ctx.bezierCurveTo(0,-77,23,-96,43,-94);ctx.bezierCurveTo(44,-75,27,-53,4,-52);ctx.fill();
    });
}

export default function OrbitalCore({ reducedMotion = false, progressRef, fullscreenRef, onReady }) {
    const root=useRef(null), display=useRef(null);
    const ready=useRef(false);
    const turn=useRef(-.42), yaw=useRef(-.42), entryYaw=useRef(null);
    const lens=useRef({ center:new THREE.Vector3(), normal:new THREE.Vector3(), rotation:new THREE.Quaternion(), position:new THREE.Vector3(), target:new THREE.Vector3() });
    const assets=useMemo(()=>{
        const textures={deck:makeDeck(),display:makeDisplay(),mark:makeMark()};
        const mat={
            silver:new THREE.MeshStandardMaterial({color:"#aeb2b6",metalness:.78,roughness:.32,envMapIntensity:.9}),
            edge:new THREE.MeshStandardMaterial({color:"#8c9196",metalness:.87,roughness:.2}),
            black:new THREE.MeshStandardMaterial({color:"#0a0a0c",metalness:.18,roughness:.28}),
            glass:new THREE.MeshBasicMaterial({map:textures.display,toneMapped:false}),
            deck:new THREE.MeshBasicMaterial({map:textures.deck,toneMapped:false}),
            mark:new THREE.MeshBasicMaterial({map:textures.mark,transparent:true,depthWrite:false}),
        };
        const geo={lid:new RoundedBoxGeometry(3.46,2.22,.067,4,.045), bezel:new RoundedBoxGeometry(3.40,2.16,.025,4,.035),
            top:new RoundedBoxGeometry(3.5,.078,2.28,4,.075), bottom:new RoundedBoxGeometry(3.5,.10,2.28,4,.075)};
        return {textures,mat,geo};
    },[]);
    useEffect(()=>()=>{Object.values(assets.textures).forEach(t=>t.dispose());Object.values(assets.mat).forEach(m=>m.dispose());Object.values(assets.geo).forEach(g=>g.dispose());},[assets]);
    const {mat,geo}=assets;
    useFrame((state,delta)=>{
        if(!root.current)return;
        if(!ready.current){ready.current=true;requestAnimationFrame(()=>onReady?.());}
        const p=reducedMotion?0:progressRef?.current??0, dt=Math.min(delta,.05);
        const full=!!fullscreenRef?.current&&!reducedMotion;
        const opening=smooth(p,.035,.38);
        const center=full?smooth(p,.05,.30):0;
        const dive=full?smooth(p,.32,.68):0;
        const aspect=state.size.width/Math.max(1,state.size.height), compact=aspect<1;
        if(!reducedMotion && p <= .035){
            if(entryYaw.current !== null){turn.current=yaw.current;entryYaw.current=null;}
            turn.current=(turn.current+dt*.30)%(Math.PI*2);
        }
        if(p > .035 && entryYaw.current === null) entryYaw.current=Math.atan2(Math.sin(yaw.current),Math.cos(yaw.current));
        const targetYaw=reducedMotion?-.42:(entryYaw.current === null ? turn.current : entryYaw.current*(1-opening));
        yaw.current+=Math.atan2(Math.sin(targetYaw-yaw.current),Math.cos(targetYaw-yaw.current))*(1-Math.exp(-dt*9));
        root.current.rotation.set(.025*(1-center),yaw.current,-.025*(1-center));
        root.current.position.y=0;
        // Hinge axis remains attached to the back of the keyboard.
        display.current.rotation.x=THREE.MathUtils.lerp(.56,-.22,opening);
        root.current.updateWorldMatrix(true,true);
        const camera=state.camera;
        const fit=full?(compact?Math.max(9.4,4.1/(Math.max(.35,aspect)*.728*.82)):8.2):Math.max(6.9,3.95/(Math.max(.35,aspect)*.728*.87));
        const close=compact?Math.max(7.3,3.7/(Math.max(.35,aspect)*.728*.94)):6.25;
        const vectors=lens.current;
        // The camera follows the actual display plane, not a screen-space mockup.
        display.current.localToWorld(vectors.center.set(0,1.102,.038));
        display.current.getWorldQuaternion(vectors.rotation);
        vectors.normal.set(0,0,1).applyQuaternion(vectors.rotation);
        const distance=Math.min(2.015/(.728*1.12),3.29/(.728*Math.max(.35,aspect)*1.12));
        vectors.position.set(0,.72,THREE.MathUtils.lerp(fit,close,center));
        vectors.target.copy(vectors.center).addScaledVector(vectors.normal,distance);
        camera.position.copy(vectors.position).lerp(vectors.target,dive);
        vectors.target.set(0,.18,0).lerp(vectors.center,dive);
        camera.lookAt(vectors.target);
        if(camera.isPerspectiveCamera){
            const w=state.size.width,h=state.size.height;
            const offsetX=full&&!compact?-w*.235*(1-center):0;
            const offsetY=full&&compact?-h*.25*(1-center):0;
            if(w&&h)camera.setViewOffset(w,h,offsetX,offsetY,w,h);
        }
    });
    return <group ref={root}>
        <group ref={display} position={[0,-.47,-1.06]} rotation={[.56,0,0]}>
            <mesh geometry={geo.lid} material={mat.silver} position={[0,1.11,-.028]} castShadow receiveShadow />
            <mesh geometry={geo.bezel} material={mat.black} position={[0,1.11,.022]} castShadow />
            <mesh position={[0,1.102,.038]} material={mat.glass}><planeGeometry args={[3.29,2.015]} /></mesh>
            <mesh position={[0,2.084,.041]} material={mat.black}><boxGeometry args={[.34,.145,.01]} /></mesh>
            <mesh position={[0,2.11,.048]} material={mat.edge}><circleGeometry args={[.018,16]} /></mesh>
            <mesh position={[0,1.11,-.064]} rotation={[0,Math.PI,0]} material={mat.mark}><planeGeometry args={[.66,.66]} /></mesh>
        </group>
        <group position={[0,-.53,.03]}>
            <mesh geometry={geo.top} material={mat.silver} castShadow receiveShadow />
            <mesh rotation={[-Math.PI/2,0,0]} position={[0,.0405,0]} material={mat.deck}><planeGeometry args={[3.40,2.19]} /></mesh>
            <mesh position={[0,.015,-1.07]} material={mat.black}><boxGeometry args={[3.04,.055,.08]} /></mesh>
        </group>
        <group position={[0,-.61,.03]}>
            <mesh geometry={geo.bottom} material={mat.silver} castShadow receiveShadow />
            {[-1.52,1.52].flatMap(x=>[-.88,.88].map(z=><mesh key={x+":"+z} position={[x,-.055,z]} material={mat.black}><cylinderGeometry args={[.105,.105,.018,24]} /></mesh>))}
            {[-1.75,1.75].map(x=><group key={x} position={[x,0,-.55]}>
                {[0,.29,.60].map(z=><mesh key={z} position={[0,0,z]} material={mat.black}><boxGeometry args={[.009,.045,.17]} /></mesh>)}
            </group>)}
        </group>
    </group>;
}
