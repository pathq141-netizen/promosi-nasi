import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei'
import { useMemo, useRef, useState, useEffect } from 'react'
import * as THREE from 'three'

function HeroPlate() {
  const group = useRef<THREE.Group>(null!)
  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.12
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.12
  })
  return <group ref={group} position={[1.7, -1.5, -1.5]} rotation={[-0.16, 0, -0.12]}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[2.35, 2.15, 0.16, 96]} />
      <meshStandardMaterial color="#e8ddd0" metalness={0.18} roughness={0.28} />
    </mesh>
    <mesh position={[0, 0.09, 0]}>
      <torusGeometry args={[2.05, 0.045, 12, 96]} />
      <meshStandardMaterial color="#b58b62" metalness={0.65} roughness={0.25} />
    </mesh>
    <mesh position={[0, 0.22, 0]} scale={[1.68, 0.32, 1.26]}>
      <sphereGeometry args={[1, 48, 32]} />
      <meshStandardMaterial color="#a94413" roughness={0.85} />
    </mesh>
    {Array.from({length: 70}, (_,i) => {
      const a=i*2.399, r=0.35+((i*17)%100)/100*1.5
      return <mesh key={i} position={[Math.cos(a)*r,0.45+((i*7)%10)/100,Math.sin(a)*r*0.72]} rotation={[0,a,0]}>
        <sphereGeometry args={[0.035+(i%3)*0.012,7,6]}/>
        <meshStandardMaterial color={i%4===0?'#f4b84d':i%4===1?'#d56b27':i%4===2?'#f3dfad':'#47723a'} roughness={0.8}/>
      </mesh>
    })}
  </group>
}
function Orbs() {
  const refs = useRef<THREE.Mesh[]>([])
  const items = useMemo(()=>Array.from({length:22},(_,i)=>({
    p:[(Math.sin(i*9.3)*4.8), (Math.cos(i*4.7)*3.3), -2-(i%5)*1.2] as [number,number,number],
    s:0.035+(i%4)*0.025
  })),[])
  useFrame((state)=>{
    refs.current.forEach((m,i)=>{ if(m){m.position.y=items[i].p[1]+Math.sin(state.clock.elapsedTime*.45+i)*.22; m.rotation.x+=.002;}})
  })
  return <>{items.map((it,i)=><mesh key={i} ref={el=>{if(el)refs.current[i]=el}} position={it.p}>
    <sphereGeometry args={[it.s,10,10]}/><meshBasicMaterial color={i%3===0?'#ffd36a':'#ff6b35'} transparent opacity={0.75}/>
  </mesh>)}</>
}
export default function Scene(){
  const [webgl,setWebgl]=useState(true)
  useEffect(()=>{try{const c=document.createElement('canvas');const gl=c.getContext('webgl')||c.getContext('experimental-webgl');if(!gl)setWebgl(false)}catch{setWebgl(false)}},[])
  return <div className="scene-bg" aria-hidden="true">
    {!webgl ? <div className="scene-fallback"><i/><i/><i/><span/></div> : <Canvas dpr={[1,1.5]} camera={{position:[0,0,8],fov:46}} gl={{antialias:false,alpha:true,powerPreference:'low-power'}}>
      <ambientLight intensity={1.35}/>
      <pointLight position={[3,5,5]} intensity={70} color="#ff9a52"/>
      <pointLight position={[-5,2,-3]} intensity={36} color="#ff4b19"/>
      <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.16}><HeroPlate/></Float>
      <Orbs/>
      <Sparkles count={85} scale={[12,8,8]} size={2.4} speed={0.18} color="#ff9a52" opacity={0.65}/>
      <mesh position={[-4,2,-3]} scale={1.8}>
        <icosahedronGeometry args={[1,4]}/>
        <MeshDistortMaterial color="#8d2609" speed={0.6} distort={0.38} radius={1} transparent opacity={0.16}/>
      </mesh>
    </Canvas>}
  </div>
}
