import { useMemo } from 'react';
import * as THREE from 'three';

export const useJCubeLogic = (iteration) => {
  return useMemo(() => {
    const sqrtTwoMinOne = Math.sqrt(2) - 1;
    const sqrtTwoMinOneSquared = sqrtTwoMinOne * sqrtTwoMinOne;

    // Generation 0
    let currentBoxes = [{ pos: new THREE.Vector3(0, 0, 0), size: 250 }];

    for (let i = 0; i < iteration; i++) {
      const nextGen = [];

      currentBoxes.forEach((parent) => {
        const a = sqrtTwoMinOne * parent.size;
        // Puts each corner cube flush with the parent's corner
        const cornerOffset = (parent.size - a) / 2;
        const xd = parent.pos.x;
        const yd = parent.pos.y;
        const zd = parent.pos.z;

        // 1. The Corner/Loop Logic (sum > 2)
        for (let ix = -1; ix < 2; ix++) {
          for (let iy = -1; iy < 2; iy++) {
            for (let iz = -1; iz < 2; iz++) {
              if (Math.abs(ix) + Math.abs(iy) + Math.abs(iz) > 2) {
                nextGen.push({
                  pos: new THREE.Vector3(
                    xd + (ix * cornerOffset),
                    yd + (iy * cornerOffset),
                    zd + (iz * cornerOffset)
                  ),
                  size: a
                });
              }
            }
          }
        }

        // 2. The 12 Specific Offset Children
        const childSize = parent.size * sqrtTwoMinOneSquared;
        const offsets = [
          [-a, a, 0], [a, a, 0], [a, -a, 0], [-a, -a, 0], // XY plane
          [0, -a, a], [0, a, -a], [0, a, a], [0, -a, -a], // YZ plane
          [a, 0, a], [a, 0, -a], [-a, 0, a], [-a, 0, -a]  // XZ plane
        ];

        offsets.forEach(([ox, oy, oz]) => {
          nextGen.push({
            pos: new THREE.Vector3(xd + ox, yd + oy, zd + oz),
            size: childSize
          });
        });
      });

      currentBoxes = nextGen;
    }
    return currentBoxes;
  }, [iteration]);
};
