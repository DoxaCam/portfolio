import { useJCubeLogic } from '../../hooks/useJCubeLogic';
import { FractalBoxes } from './FractalBoxes';

export function JerusalemCube({ iteration, speed, animate }) {
  const boxes = useJCubeLogic(iteration);
  // The hook builds a 250-unit cube; scale it to match the other two (100).
  return <FractalBoxes boxes={boxes} speed={speed} animate={animate} scale={0.4} />;
}
