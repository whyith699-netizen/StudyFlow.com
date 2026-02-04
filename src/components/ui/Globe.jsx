import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GlobeMesh() {
  const globeRef = useRef();
  const atmosphereRef = useRef();
  const pointsRef = useRef();
  
  const globeRadius = 1.2;
  
  // Custom shader material
  const globeMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0x1d4ed8) },
        uColor2: { value: new THREE.Color(0x3b82f6) },
        uColor3: { value: new THREE.Color(0x60a5fa) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;
        
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        
        float noise(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }
        
        void main() {
          vec3 viewDirection = normalize(cameraPosition - vPosition);
          float fresnel = pow(1.0 - dot(viewDirection, vNormal), 2.5);
          
          float latitude = vUv.y;
          vec3 baseColor = mix(uColor1, uColor2, latitude);
          
          float gridX = step(0.02, mod(vUv.x * 30.0 + uTime * 0.1, 1.0));
          float gridY = step(0.02, mod(vUv.y * 30.0, 1.0));
          float grid = 1.0 - (1.0 - gridX) * (1.0 - gridY);
          
          float n = noise(vUv * 10.0 + uTime * 0.05);
          float landmass = smoothstep(0.4, 0.6, n);
          
          vec3 finalColor = mix(baseColor, uColor3, landmass * 0.5);
          finalColor = mix(finalColor, uColor3, grid * 0.15);
          finalColor += vec3(0.3, 0.5, 1.0) * fresnel * 0.8;
          
          float alpha = 1.0 - fresnel * 0.3;
          
          gl_FragColor = vec4(finalColor, alpha * 0.9);
        }
      `,
      transparent: true,
      side: THREE.FrontSide
    });
  }, []);
  
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {},
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          gl_FragColor = vec4(0.3, 0.6, 1.0, 0.3) * intensity;
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });
  }, []);
  
  // Connection points
  const points = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 50; i++) {
      const phi = Math.acos(-1 + (2 * i) / 50);
      const theta = Math.sqrt(50 * Math.PI) * phi;
      
      const x = globeRadius * 1.01 * Math.sin(phi) * Math.cos(theta);
      const y = globeRadius * 1.01 * Math.cos(phi);
      const z = globeRadius * 1.01 * Math.sin(phi) * Math.sin(theta);
      
      positions.push({ x, y, z });
    }
    return positions;
  }, []);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002;
      globeMaterial.uniforms.uTime.value = time;
    }
    
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += 0.001;
    }
    
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;
    }
  });
  
  return (
    <group>
      {/* Main Globe */}
      <mesh ref={globeRef} material={globeMaterial}>
        <sphereGeometry args={[globeRadius, 64, 64]} />
      </mesh>
      
      {/* Atmosphere */}
      <mesh ref={atmosphereRef} material={atmosphereMaterial}>
        <sphereGeometry args={[globeRadius * 1.15, 64, 64]} />
      </mesh>
      
      {/* Connection Points */}
      <group ref={pointsRef}>
        {points.map((pos, i) => (
          <mesh key={i} position={[pos.x, pos.y, pos.z]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshBasicMaterial color={0x60a5fa} transparent opacity={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Globe({ className = '' }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <GlobeMesh />
      </Canvas>
      
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] w-[600px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.3)_0%,transparent_60%)] pointer-events-none z-[1]" />
      
      {/* Bottom Mask */}
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-slate-50 to-transparent pointer-events-none z-[5]" />
    </div>
  );
}
