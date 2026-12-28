
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useControls } from 'leva';

import { MengerSponge } from '../components/fractals/MengerSponge';
import { CantorCube } from '../components/fractals/CantorCube';
import { JerusalemCube } from '../components/fractals/JerusalemCube';
import Article from '../components/article/Article';

function FractalPage() {
  const [controls, set] = useControls(() => ({
    fractalType: {
      value: 'Menger',
      options: ['Menger', 'Cantor', 'Jerusalem Cube'],
      label: 'Fractal Type'
    },
    iteration: { value: 0, min: 0, max: 4, step: 1, label: 'Level' },
    animate: { value: true, label: 'Enable Rotation' },
    rotationSpeed: { value: 0.0015, min: 0, max: 0.015, step: 0.0001, label: 'Speed' },
    autoAdvance: { value: false, label: 'Auto-Cycle Levels' }
  }));


  useEffect(() => {
    let interval;
    if (controls.autoAdvance) {
      interval = setInterval(() => {
        set({ iteration: controls.iteration >= 3 ? 0 : controls.iteration + 1 });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [controls.autoAdvance, controls.iteration, set]);

  return (
    /* Main wrapper: display flex + column direction forces vertical stacking */
    <div style={{
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#050505'
    }}>

      {/* TOP SECTION: The Canvas */}
      {/* Plain scrolling moves the page; only Ctrl + scroll (or pinch) reaches OrbitControls to zoom */}
      <div className="fractal-canvas" onWheelCapture={(e) => { if (!e.ctrlKey) e.stopPropagation(); }} style={{
        width: '100%',
        height: '100vh',
        position: 'relative',
        flexShrink: 0
      }}>
        <Link to="/" className="back-link">← Back to home</Link>
        <Canvas camera={{ position: [160, 160, 160], fov: 60 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[100, 100, 100]} />

          {controls.fractalType === 'Menger' && (
            <MengerSponge iteration={controls.iteration} speed={controls.rotationSpeed} animate={controls.animate} />
          )}
          {controls.fractalType === 'Cantor' && (
            <CantorCube iteration={controls.iteration} speed={controls.rotationSpeed} animate={controls.animate} />
          )}
          {controls.fractalType === 'Jerusalem Cube' && (
            <JerusalemCube iteration={controls.iteration} speed={controls.rotationSpeed} animate={controls.animate} />
          )}

          <OrbitControls makeDefault />
        </Canvas>
        <div className="canvas-hint">Drag to rotate · Ctrl + scroll or pinch to zoom</div>
      </div>

      {/* BOTTOM SECTION: The Article */}
      <div style={{
        width: '100%',
        position: 'relative',
        backgroundColor: 'black',
        zIndex: 1 // High z-index here is fine as long as the div is physically below
      }}>

      </div>
      <Article />

    </div>
  );
}
export default FractalPage;
