// src/components/ModelLoader.jsx (Versión Robusta con Auto-Escala)
import { Suspense, useLayoutEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Stage, OrbitControls } from '@react-three/drei';

function Model({ path }) {
  // 1. Cargamos el modelo
  const { scene } = useGLTF(path);
  
  // 2. TRUCO DE INGENIERO: Forzamos el escalado base a 1 por si acaso
  useLayoutEffect(() => {
    scene.scale.set(1, 1, 1);
  }, [scene]);

  return <primitive object={scene} />;
}

export default function ModelLoader({ fileName, autoRotate = true }) {
  return (
    <div style={{ width: '100%', height: '100%', cursor: 'grab' }}>
      {/* 3. AÑADIMOS LUCES DIRECTAS AL CANVAS POR SI ACASO */}
      <Canvas dpr={[1, 2]} shadows camera={{ position: [0, 1.5, 4], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        
        <Suspense fallback={null}>
          {/* 4. Stage configura el escenario, luces de ambiente profesionales y sombras */}
          <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.4, blur: 2 }}>
            <Model path={`/${fileName}`} />
          </Stage>
        </Suspense>
        
        {/* OrbitControls nos permite interactuar */}
        <OrbitControls enableZoom={false} autoRotate={autoRotate} autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}