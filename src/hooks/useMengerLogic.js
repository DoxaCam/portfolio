import { useMemo } from 'react';
import * as THREE from 'three';

export const useMengerLogic = (iteration) => {
  return useMemo(() => {
    let currentBoxes = [{ pos: new THREE.Vector3(0, 0, 0), size: 100 }];

    for (let i = 0; i < iteration; i++) {
      const nextGen = [];
      currentBoxes.forEach((parent) => {
        const nextSize = parent.size / 3;
        for (let x = -1; x <= 1; x++) {
          for (let y = -1; y <= 1; y++) {
            for (let z = -1; z <= 1; z++) {
              // Menger Sponge Logic
              if (Math.abs(x) + Math.abs(y) + Math.abs(z) > 1) {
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
        }
      });
      currentBoxes = nextGen;
    }
    return currentBoxes;
  }, [iteration]);
};
