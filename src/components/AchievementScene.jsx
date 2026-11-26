
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  ContactShadows,
  useTexture,
} from "@react-three/drei";
import { Suspense, useCallback, useRef } from "react";
import * as THREE from "three";

const INITIAL_CAMERA = new THREE.Vector3(0, 0.4, 4);
const INITIAL_TARGET = new THREE.Vector3(0, 0, 0);
const RETURN_SPEED = 4.5;

function Trophy() {
  return (
    <group>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.18, 0.65, 48, 1, true]} />
        <meshStandardMaterial
          color="#d8ad51"
          metalness={0.9}
          roughness={0.2}
          side={2}
        />
      </mesh>

      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.34, 0.24, 0.12, 48]} />
        <meshStandardMaterial
          color="#f5d783"
          metalness={0.95}
          roughness={0.18}
        />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.38, 0.65, 0]}
          rotation={[0, 0, side * 0.25]}
        >
          <torusGeometry args={[0.2, 0.045, 16, 40]} />
          <meshStandardMaterial
            color="#d8ad51"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      ))}

      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.1, 0.13, 0.65, 32]} />
        <meshStandardMaterial color="#d8ad51" metalness={0.8} />
      </mesh>

      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.34, 0.4, 0.16, 40]} />
        <meshStandardMaterial color="#b98b37" metalness={0.7} />
      </mesh>
    </group>
  );
}

function Medal() {
  return (
    <group>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.22, 0.8, 0.04]} />
        <meshStandardMaterial color="#8d2636" />
      </mesh>

      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.12, 64]} />
        <meshStandardMaterial
          color="#e3b74e"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function Certificate() {
  const certificateTexture = useTexture("/rise-to-champ-juara-2.png");
  certificateTexture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group rotation={[0, -0.1, 0]}>
      {/* Bingkai tipis memberi ketebalan saat piagam diputar. */}
      <mesh castShadow>
        <boxGeometry args={[2.12, 1.2, 0.08]} />
        <meshStandardMaterial
          color="#5273c7"
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>

      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[2.04, 1.15]} />
        <meshBasicMaterial map={certificateTexture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Plaque() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.25, 1.45, 0.16]} />
        <meshStandardMaterial color="#bd9445" metalness={0.75} />
      </mesh>

      <mesh position={[0, 0, 0.09]}>
        <boxGeometry args={[1.08, 1.27, 0.035]} />
        <meshStandardMaterial color="#182232" metalness={0.35} />
      </mesh>

      <mesh position={[0, 0.28, 0.12]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 48]} />
        <meshStandardMaterial
          color="#e4bd61"
          metalness={0.85}
        />
      </mesh>
    </group>
  );
}

function AwardModel({ type }) {
  if (type === "medal") return <Medal />;
  if (type === "certificate") return <Certificate />;
  if (type === "plaque") return <Plaque />;

  return <Trophy />;
}

function SmoothCamera({ controlsRef, returnRef }) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    if (!returnRef.current) return;

    const controls = controlsRef.current;
    if (!controls) return;

    // Mulai kembali ke posisi awal secara bertahap.
    const alpha = 1 - Math.exp(-RETURN_SPEED * delta);

    camera.position.lerp(INITIAL_CAMERA, alpha);
    controls.target.lerp(INITIAL_TARGET, alpha);
    camera.lookAt(controls.target);

    // Selesaikan animasi ketika posisi sudah mendekati titik awal.
    if (
      camera.position.distanceTo(INITIAL_CAMERA) < 0.005 &&
      controls.target.distanceTo(INITIAL_TARGET) < 0.005
    ) {
      camera.position.copy(INITIAL_CAMERA);
      controls.target.copy(INITIAL_TARGET);
      camera.lookAt(INITIAL_TARGET);

      // Sinkronkan kembali OrbitControls setelah animasi selesai.
      controls.update();
      controls.enabled = true;
      returnRef.current = false;
    }
  });

  return null;
}

function SceneControls({ controlsRef, returnRef }) {
  const handleStart = useCallback(() => {
    // Batalkan proses kembali jika interaksi baru dimulai.
    returnRef.current = false;

    if (controlsRef.current) {
      controlsRef.current.enabled = true;
    }
  }, [controlsRef, returnRef]);

  const handleEnd = useCallback(() => {
    // Langsung mulai animasi kembali saat interaksi berakhir.
    returnRef.current = true;

    // Hindari OrbitControls melawan animasi kamera.
    if (controlsRef.current) {
      controlsRef.current.enabled = false;
    }
  }, [controlsRef, returnRef]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom
      enableRotate
      enableDamping
      dampingFactor={0.08}
      minDistance={2}
      maxDistance={7}
      minPolarAngle={0.4}
      maxPolarAngle={Math.PI - 0.4}
      onStart={handleStart}
      onEnd={handleEnd}
    />
  );
}

export default function AchievementScene({ type = "trophy" }) {
  const controlsRef = useRef(null);
  const returnRef = useRef(false);

  return (
    <div className="scene">
      <Canvas
        camera={{ position: [0, 0.4, 4], fov: 40 }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#111925"]} />

        <ambientLight intensity={1.4} />

        <directionalLight
          position={[3, 5, 4]}
          intensity={3}
          color="#fff0c9"
        />

        <pointLight
          position={[-3, 1, 2]}
          intensity={20}
          color="#b9cfff"
        />

        <Suspense fallback={null}>
          <Float
            speed={1.2}
            rotationIntensity={0.08}
            floatIntensity={0.18}
          >
            <group scale={type === "certificate" ? 1.25 : 1}>
              <AwardModel type={type} />
            </group>
          </Float>
        </Suspense>

        <ContactShadows
          position={[0, -0.75, 0]}
          opacity={0.45}
          scale={4}
          blur={2.5}
        />

        <SceneControls
          controlsRef={controlsRef}
          returnRef={returnRef}
        />

        <SmoothCamera
          controlsRef={controlsRef}
          returnRef={returnRef}
        />
      </Canvas>
    </div>
  );
}
