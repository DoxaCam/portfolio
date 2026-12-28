import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useControls } from 'leva';

// Import your fractal components
import { MengerSponge } from './components/fractals/MengerSponge';
import { CantorCube } from './components/fractals/CantorCube';
import { JerusalemCube } from './components/fractals/JerusalemCube';
import Article from './components/article/Article';

export default function App() {
  // 1. UI Controls
  const [controls, set] = useControls(() => ({
    fractalType: {
      value: 'Menger',
      options: ['Menger', 'Cantor', 'Jerusalem Cube'],
      label: 'Fractal Type'
    },
    iteration: { value: 0, min: 0, max: 5, step: 1, label: 'Level' },
    animate: { value: true, label: 'Enable Rotation' },
    rotationSpeed: { value: 0.0015, min: 0, max: 0.015, step: 0.0001, label: 'Speed' },
    autoAdvance: { value: false, label: 'Auto-Cycle Levels' }
  }));

  // 2. Auto-Advance Logic
  useEffect(() => {
    let interval;
    if (controls.autoAdvance) {
      interval = setInterval(() => {
        set({
          iteration: controls.iteration >= 3 ? 0 : controls.iteration + 1
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [controls.autoAdvance, controls.iteration, set]);

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#050505', margin: 0, padding: 0 }}>

      {/* 3. FRACTAL HERO SECTION */}
      {/* This occupies the top of the page. Once the user scrolls past 80vh, it disappears upward. */}
      <div style={{
        width: '100%',
        height: '80vh', // Adjust this to change how much of the screen the fractal takes up initially
        position: 'relative',
        background: '#000'
      }}>
        <Canvas camera={{ position: [160, 160, 160], fov: 60 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[100, 100, 100]} />

          {controls.fractalType === 'Menger' && (
            <MengerSponge
              iteration={controls.iteration}
              speed={controls.rotationSpeed}
              animate={controls.animate}
            />
          )}

          {controls.fractalType === 'Cantor' && (
            <CantorCube
              iteration={controls.iteration}
              speed={controls.rotationSpeed}
              animate={controls.animate}
            />
          )}

          {controls.fractalType === 'Jerusalem Cube' && (
            <JerusalemCube
              iteration={controls.iteration}
              speed={controls.rotationSpeed}
              animate={controls.animate}
            />
          )}

          <OrbitControls makeDefault />
        </Canvas>
      </div>

      {/* 4. ARTICLE SECTION */}
      {/* This sits naturally underneath the canvas in the document flow */}
      <div style={{
        width: '100%',
        padding: '40px 0',
        background: '#050505', // Matching background so the transition is seamless
        color: '#fff'
      }}>
        <Article />
      </div>

    </div>
  );
}





































































































