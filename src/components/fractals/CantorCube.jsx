import { useCantorCubeLogic } from '../../hooks/useCanterLogic';
import { FractalBoxes } from './FractalBoxes';

export function CantorCube({ iteration, speed, animate }) {
  const boxes = useCantorCubeLogic(iteration);
  return <FractalBoxes boxes={boxes} speed={speed} animate={animate} />;
}
