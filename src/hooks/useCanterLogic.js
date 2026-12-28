import { useMemo } from 'react';
import * as THREE from 'three';

export const useCantorCubeLogic = (iteration) => {
  return useMemo(() => {
    // Generation 0: One big cube
    let currentBoxes = [{ pos: new THREE.Vector3(0, 0, 0), size: 100 }];

    for (let i = 0; i < iteration; i++) {
      const nextGen = [];

      currentBoxes.forEach((parent) => {
        const nextSize = parent.size / 3;

        // We only care about the corners: 
        // x, y, z can only be -1 or 1 (we skip 0, the middle)
        for (let x = -1; x <= 1; x += 2) {
          for (let y = -1; y <= 1; y += 2) {
            for (let z = -1; z <= 1; z += 2) {
              nextGen.push({
                pos: new THREE.Vector3(
                  parent.pos.x + x * nextSize,
                  parent.pos.y + y * nextSize,
                  parent.pos.z + z * nextSize
                ),
                size: nextSize
              });
            }
          }
        }
      });
      currentBoxes = nextGen;
    }
    return currentBoxes;
  }, [iteration]);
};
