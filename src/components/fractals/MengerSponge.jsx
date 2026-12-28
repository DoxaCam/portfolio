import { useMengerLogic } from '../../hooks/useMengerLogic';
import { FractalBoxes } from './FractalBoxes';

export function MengerSponge({ iteration, speed, animate }) {
  const boxes = useMengerLogic(iteration);
  return <FractalBoxes boxes={boxes} speed={speed} animate={animate} />;
}
