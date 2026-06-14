import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { GlossyObject } from './GlossyObject';

interface Scene3DProps {
  scrollProgress: React.MutableRefObject<number>;
}

export default function Scene3D({ scrollProgress }: Scene3DProps) {
  return (
    <div className="scene-3d">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting rig */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
        <directionalLight position={[-4, 3, -5]} intensity={0.4} color="#FFE4E1" />
        <pointLight position={[0, -2, 4]} intensity={0.3} color="#C41E3A" />
        <spotLight
          position={[0, 6, 3]}
          angle={0.3}
          penumbra={0.8}
          intensity={0.6}
          color="#ffffff"
        />

        {/* Environment for glossy reflections */}
        <Environment preset="studio" />

        <GlossyObject scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
