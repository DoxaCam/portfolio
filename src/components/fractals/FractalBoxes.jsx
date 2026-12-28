import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Draws every box of a fractal in one instanced draw call.
export function FractalBoxes({ boxes, speed, animate, scale = 1 }) {
  const group = useRef();
  const mesh = useRef();

  useLayoutEffect(() => {
    const matrix = new THREE.Matrix4();
    boxes.forEach(({ pos, size }, i) => {
      matrix.makeScale(size, size, size).setPosition(pos);
      mesh.current.setMatrixAt(i, matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  }, [boxes]);

  useFrame(() => {
    if (!animate) return;
    group.current.rotation.x += speed;
    group.current.rotation.y += speed;
    group.current.rotation.z += speed;
  });

  return (
    <group ref={group} scale={scale}>
      {/* the key rebuilds the mesh when the instance count changes */}
      <instancedMesh key={boxes.length} ref={mesh} args={[null, null, boxes.length]}>
        <boxGeometry />
        <meshNormalMaterial />
      </instancedMesh>
    </group>
  );
}
