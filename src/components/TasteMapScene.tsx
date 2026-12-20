"use client";

import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Grid, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { Drink } from '../types';
import { drinks } from '../data/drinks';
import { flavourProfiles } from '../data/flavour';

interface TasteMapSceneProps {
  selectedName: string | null;
  onSelect: (drink: Drink | null) => void;
  isZh: boolean;
  matchSet: Set<string> | null; // null = no filter; otherwise only these drink names stay lit
}

interface ScenePoint {
  drink: Drink;
  position: [number, number, number]; // x = sweet(+)/sour(-), y = ABV, z = refreshing(+)/complex(-)
}

// Deterministic pseudo-random jitter so overlapping flavour coords separate
const jitter = (name: string, salt: number) => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i) + salt * 7) >>> 0;
  return ((h % 1000) / 1000 - 0.5) * 2; // -1..1
};

const SPREAD = 1.9; // widen the flavour plane so points don't clump

const scenePoints: ScenePoint[] = drinks.map((drink) => {
  const f = flavourProfiles[drink.name];
  const abv = parseFloat(drink.abv) || 0;
  return {
    drink,
    position: [
      (f ? f.sweet - f.sour : 0) * SPREAD + jitter(drink.name, 1) * 0.22,
      abv / 30 + jitter(drink.name, 2) * 0.06,
      (f ? f.refreshing - f.complex : 0) * SPREAD + jitter(drink.name, 3) * 0.22,
    ],
  };
});

const COCKTAIL_COLOR = '#C2703D';
const MOCKTAIL_COLOR = '#5E8C7B';

function DrinkNode({
  point,
  selected,
  dimmed,
  onSelect,
}: {
  point: ScenePoint;
  selected: boolean;
  dimmed: boolean;
  onSelect: (d: Drink | null) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const color = point.drink.category === 'mocktail' ? MOCKTAIL_COLOR : COCKTAIL_COLOR;
  const scale = dimmed ? 0.7 : selected ? 1.35 : hovered ? 1.2 : 1;
  const lit = !dimmed;

  return (
    <group position={point.position}>
      {/* Invisible larger hit area for easier clicking */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(selected ? null : point.drink);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[dimmed ? 0.1 : 0.17, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh
        scale={scale}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(selected ? null : point.drink);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={lit ? (selected ? 0.4 : hovered ? 0.22 : 0.07) : 0}
          roughness={0.28}
          metalness={0.12}
          clearcoat={0.8}
          clearcoatRoughness={0.3}
          transparent
          opacity={lit ? 1 : 0.18}
        />
      </mesh>
      {lit && (hovered || selected) && (
        <Html position={[0, 0.22, 0]} center distanceFactor={7} zIndexRange={[10, 0]}>
          <div className="px-2.5 py-1 bg-[#FDFBF7]/90 backdrop-blur-sm border border-amber-900/20 rounded-full shadow-md text-[10px] font-bold tracking-wide text-amber-950 whitespace-nowrap pointer-events-none">
            {point.drink.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// Slow-drifting dust motes for atmosphere
function Dust() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 1] = Math.random() * 3.2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.01;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#C9A227"
        transparent
        opacity={0.22}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Faint lines connecting flavour-similar drinks (constellation effect)
function Constellation({ filtered }: { filtered: boolean }) {
  const geometry = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < scenePoints.length; i++) {
      for (let j = i + 1; j < scenePoints.length; j++) {
        const a = scenePoints[i].position;
        const b = scenePoints[j].position;
        const dist = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        if (dist < 1.15) {
          pts.push(...a, ...b);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
    return g;
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#B45309" transparent opacity={filtered ? 0.04 : 0.09} />
    </lineSegments>
  );
}

export default function TasteMapScene({ selectedName, onSelect, isZh, matchSet }: TasteMapSceneProps) {

  const axisGeo = useMemo(() => {
    const L = 2.0;
    const positions = new Float32Array([
      -L, 0, 0,  L, 0, 0,
      0, 0, 0,  0, 1.3, 0,
      0, 0, -L,  0, 0, L,
    ]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  const axisLabelClass =
    'px-2 py-0.5 bg-[#FDFBF7]/85 backdrop-blur-sm border border-amber-900/15 rounded-full shadow-sm text-[10px] font-bold tracking-wide text-amber-900 whitespace-nowrap pointer-events-none';

  return (
    <Canvas
      camera={{ position: [4.4, 2.8, 6.2], fov: 42 }}
      dpr={[1, 2]}
      onPointerMissed={() => onSelect(null)}
      style={{ background: 'transparent' }}
    >
      <fog attach="fog" args={['#EDE4D2', 8, 19]} />

      <ambientLight intensity={0.32} />
      <directionalLight position={[5, 8, 4]} intensity={0.7} />
      <directionalLight position={[-4, 3, -5]} intensity={0.25} />
      <pointLight position={[0, 2.5, 0]} intensity={0.25} color="#FDE68A" />

      {/* Studio environment reflections */}
      <Environment resolution={256}>
        <group>
          <Lightformer intensity={1.1} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} color="#FFF7ED" />
          <Lightformer intensity={0.6} position={[-5, 1.5, -1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#FDE68A" />
          <Lightformer intensity={0.5} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#E7E5D8" />
          <Lightformer intensity={0.4} position={[0, 1.5, -6]} scale={[8, 2, 1]} color="#FFFFFF" />
        </group>
      </Environment>

      {/* Floor grid at ABV = 0 */}
      <Grid
        position={[0, 0, 0]}
        args={[3, 3]}
        cellSize={0.25}
        cellThickness={0.5}
        cellColor="#E3D5B8"
        sectionSize={1}
        sectionThickness={0.8}
        sectionColor="#C9A227"
        fadeDistance={13}
        fadeStrength={2.5}
        infiniteGrid
      />

      {/* Axis lines */}
      <lineSegments geometry={axisGeo}>
        <lineBasicMaterial color="#92400E" transparent opacity={0.4} />
      </lineSegments>

      {/* Axis labels */}
      <Html position={[-2.2, 0, 0]} center distanceFactor={8} zIndexRange={[5, 0]}>
        <div className={axisLabelClass}>{isZh ? '酸 Sour' : 'Sour'}</div>
      </Html>
      <Html position={[2.2, 0, 0]} center distanceFactor={8} zIndexRange={[5, 0]}>
        <div className={axisLabelClass}>{isZh ? '甜 Sweet' : 'Sweet'}</div>
      </Html>
      <Html position={[0, 1.45, 0]} center distanceFactor={8} zIndexRange={[5, 0]}>
        <div className={axisLabelClass}>ABV ↑</div>
      </Html>
      <Html position={[0, 0, -2.2]} center distanceFactor={8} zIndexRange={[5, 0]}>
        <div className={axisLabelClass}>{isZh ? '複雜 Complex' : 'Complex'}</div>
      </Html>
      <Html position={[0, 0, 2.2]} center distanceFactor={8} zIndexRange={[5, 0]}>
        <div className={axisLabelClass}>{isZh ? '清爽 Refreshing' : 'Refreshing'}</div>
      </Html>

      <Constellation filtered={matchSet !== null} />
      <Dust />

      {/* Drink nodes */}
      {scenePoints.map((p) => (
        <DrinkNode
          key={p.drink.name}
          point={p}
          selected={selectedName === p.drink.name}
          dimmed={matchSet !== null && !matchSet.has(p.drink.name)}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={18}
        maxPolarAngle={Math.PI / 2.08}
        autoRotate
        autoRotateSpeed={0.5}
        enableDamping
        dampingFactor={0.06}
      />
    </Canvas>
  );
}
