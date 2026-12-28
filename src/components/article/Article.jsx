import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';

import ImageRow from '../ImageRow';
import carp0 from '../../assets/carp.png';
import carp1 from '../../assets/carp1.png';
import carp2 from '../../assets/carp2.png';
import cross1 from '../../assets/cross1.png';
import cross2 from '../../assets/cross2.png';
import cross3 from '../../assets/cross3.png';
import dust1 from '../../assets/dust1.png';
import dust2 from '../../assets/dust2.png';
import dust3 from '../../assets/dust3.png';

import './article.css';

const row = (...images) =>
  images.map((src, i) => ({ src, label: `Iteration ${i + 1}` }));

// Rebuilt from the "Research Paper" draft.
// TODO: Introduction, Volume, Hausdorff Dimensionality, Summary and Sources
// have no text in the draft, and Surface Area stops after the construction.
export default function Article() {
  return (
    <article className="fractal-article">
      <h1>Exploring 3D Fractals</h1>

      <h2>Calculating Fractal Perimeter</h2>
      <p>
        Take the example of the Sierpiński carpet. The carpet is constructed by
        dividing a unit square into 9 equal smaller squares with a scale of 1/3
        of the original square. Each iteration, we take a copy of the entire
        unit square, resize it, and place it in each square besides the middle.
      </p>
      <ImageRow items={row(carp0, carp1, carp2)} />
      <p>
        The construction of the fractal allows for the derivation of a formula
        to find the perimeter at each iteration. For the purpose of this
        exercise, we will count each square added as added perimeter. So
        iteration <InlineMath math="I_0" /> has a perimeter of 1,{' '}
        <InlineMath math="I_1" /> has 8 small squares of size 1/3, and so on. A
        general pattern can be seen:
      </p>
      <BlockMath math="P_n = \left(\frac{8}{3}\right)^n" />
      <p>We can take the sum and test to see if it converges:</p>
      <BlockMath math="\sum_{n=0}^{\infty} \left(\frac{8}{3}\right)^n" />
      <p>
        Because <InlineMath math="r = 8/3 > 1" />, the series diverges, and the
        perimeter approaches infinity as the iteration approaches infinity.
      </p>

      <h2>Calculating Fractal Area</h2>
      <p>
        Take the example of the 2-D analog of the Jerusalem cube. Its
        construction cuts the unit square into 4 squares with a scale
        of <InlineMath math="\sqrt{2}-1" /> and 4 squares with a scale
        of <InlineMath math="(\sqrt{2}-1)^2" />. Each iteration puts a copy in
        the new squares constructed.
      </p>
      <ImageRow items={row(cross1, cross2, cross3)} />
      <p>The fraction of the area kept by the larger squares is:</p>
      <BlockMath math="4(\sqrt{2}-1)^2 \approx 0.686" />
      <p>And by the smaller squares:</p>
      <BlockMath math="4(\sqrt{2}-1)^4 \approx 0.118" />
      <p>Adding the two parts gives the area at each iteration:</p>
      <BlockMath math="A_n = \left(4(\sqrt{2}-1)^2 + 4(\sqrt{2}-1)^4\right)^n \approx 0.804^n" />
      <p>
        Because the ratio is less than one, the area approaches 0 as the
        iteration approaches infinity.
      </p>

      <h2>Calculating Fractal Surface Area</h2>
      <p>
        Take the example of Cantor dust, made from the Cantor set. Its
        construction is in 3D. Take a unit cube and cut it into 27 equal cubes.
        Remove all the smaller cubes besides the corners. Repeat the process
        with the remaining cubes each iteration.
      </p>
      <ImageRow items={row(dust1, dust2, dust3)} />
    </article>
  );
}
