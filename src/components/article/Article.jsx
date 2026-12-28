import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';

import ImageRow from '../ImageRow';
import carp1 from '../../assets/carp.png';
import carp2 from '../../assets/carp1.png';
import carp3 from '../../assets/carp2.png';
import cross1 from '../../assets/cross1.png';
import cross2 from '../../assets/cross2.png';
import cross3 from '../../assets/cross3.png';
import dust1 from '../../assets/dust1.png';
import dust2 from '../../assets/dust2.png';
import dust3 from '../../assets/dust3.png';
import sponge1 from '../../assets/mengSponge.png';
import sponge2 from '../../assets/mengSponge1.png';
import sponge3 from '../../assets/mengSponge2.png';
import jerusalemCube from '../../assets/JCube.png';

import './article.css';

const iterations = (...images) =>
  images.map((src, i) => ({ src, label: `Iteration ${i + 1}` }));

export default function Article() {
  return (
    <article className="fractal-article">
      <h1>Exploring 2D and 3D Fractals</h1>

      <h2>Introduction</h2>
      <p>
        Fractals are mathematical objects that share the property of
        self-similarity. These objects are everywhere in nature. Think of a
        pinecone or a fern branch; both objects share self-similar structures.
        We can use the properties of fractals to find properties of objects in
        nature. We might think bigger. What might be the length of a coastline?
        In the famous coastline paradox [1], a rough outline of Great Britain is
        made. Each iteration of the fractal hugs the coastline tighter and
        tighter. The more iterations the fractal goes through, the better the
        estimate of the perimeter of Great Britain. In this paper, I will be
        evaluating 5 properties of various 2D and 3D fractals: perimeter, area,
        surface area, volume and Hausdorff dimensionality.
      </p>

      <h2>Calculating Fractal Perimeter</h2>
      <p>
        Take the example of the Sierpiński carpet. The carpet is constructed by
        dividing a unit square into 9 equal smaller squares with a scale of 1/3
        of the original square. Each iteration, we take a copy of the entire
        unit square, resize it, and place it in each square besides the middle:
      </p>
      <ImageRow items={iterations(carp1, carp2, carp3)} />
      <p>
        The construction of the fractal allows for the derivation of a formula
        to find the perimeter at each iteration. The unit
        square <InlineMath math="i_0" /> has a perimeter of 4. Each iteration
        then cuts new square holes, and the edges of those holes count as added
        perimeter. Iteration <InlineMath math="i_1" /> adds 1 hole with sides of
        1/3, <InlineMath math="i_2" /> adds 8 holes with sides of 1/9, and so on
        and so forth. A general pattern can be seen for the perimeter added at
        iteration <InlineMath math="n \ge 1" />:
      </p>
      <BlockMath math="p_n = 4 \cdot 8^{n-1}\left(\frac{1}{3}\right)^n = \frac{1}{2}\left(\frac{8}{3}\right)^n" />
      <p>
        We can add these to the original perimeter to get the total, and see if
        the sum converges or diverges:
      </p>
      <BlockMath math="P_n = 4 + \sum_{k=1}^{n}\frac{1}{2}\left(\frac{8}{3}\right)^k = 4 + \frac{4}{5}\left(\left(\frac{8}{3}\right)^n - 1\right)" />
      <p>
        A geometric series converges only
        if <InlineMath math="|r| < 1" />. Here <InlineMath math="r = 8/3" />, so
        the series diverges. As the iteration increases to infinity, the
        perimeter approaches <strong>infinity</strong>.
      </p>

      <h2>Calculating Fractal Area</h2>
      <p>
        Let&apos;s take the example of the Swiss carpet, the 2-D analog of the
        Jerusalem Cube [3]. Its construction cuts the unit square into 4 squares
        with a scale of <InlineMath math="\sqrt{2}-1" /> and 4 squares with a
        scale of <InlineMath math="(\sqrt{2}-1)^2" />. Each iteration puts a
        copy in the new squares constructed:
      </p>
      <ImageRow items={iterations(cross1, cross2, cross3)} />
      <p>
        We will denote the area removed in white and the area that remains in
        black. The fractal is split between large squares in the corners and
        small squares in the middle of the sides. After one iteration, the area
        of each part is:
      </p>
      <BlockMath math="A_{L} = 4(\sqrt{2}-1)^2 \approx 0.686" />
      <BlockMath math="A_{S} = 4\left((\sqrt{2}-1)^2\right)^2 = 4(\sqrt{2}-1)^4 \approx 0.118" />
      <p>
        Every remaining square, large or small, is then replaced by a scaled
        copy of this same pattern. So each iteration multiplies the total area
        by the same ratio:
      </p>
      <BlockMath math="A_L + A_S = 80 - 56\sqrt{2} \approx 0.804" />
      <BlockMath math="A_n = \left(80 - 56\sqrt{2}\right)^n" />
      <BlockMath math="\lim_{n\to\infty} \left(80 - 56\sqrt{2}\right)^n = 0" />
      <p>
        Because the ratio is less than 1, the area approaches 0 as the iteration
        approaches infinity.
      </p>

      <h2>Calculating Fractal Surface Area</h2>
      <p>
        Let&apos;s take the example of Cantor dust, made from the Cantor set.
        Its construction is in 3D space. Take a unit cube and cut it into 27
        equal cubes. Remove all smaller cubes besides the corners. Repeat the
        process with the remaining cubes each iteration:
      </p>
      <ImageRow items={iterations(dust1, dust2, dust3)} />
      <p>
        We can find a general form for the surface area by taking the surface
        area of a cube, then multiplying and scaling for each part of the model:
      </p>
      <BlockMath math="S_n = 8^n \cdot 6\left(\frac{1}{9}\right)^n = 6\left(\frac{8}{9}\right)^n" />
      <p>
        Where <InlineMath math="S_n" /> is the total surface area of the 3D
        fractal at any iteration <InlineMath math="n" />. We merely need to take
        the limit as <InlineMath math="n" /> approaches infinity:
      </p>
      <BlockMath math="\lim_{n\to\infty} 6\left(\frac{8}{9}\right)^n = 0" />
      <p>
        The limit is 0 because the ratio <InlineMath math="8/9" /> is less than
        1. As the iteration approaches infinity, the surface area approaches 0.
      </p>

      <h2>Calculating Fractal Volume</h2>
      <p>
        Let&apos;s take the example of the Menger sponge [2], a 3D analog of the
        Sierpiński carpet. Its construction is in 3D space. Take a unit cube and
        cut it into 27 equal cubes. Remove only the center of each face and the
        cube in the middle. Repeat the process with the remaining cubes each
        iteration:
      </p>
      <ImageRow items={iterations(sponge1, sponge2, sponge3)} />
      <p>
        We can find a general form for the volume by taking the volume of a
        cube, then multiplying and scaling for each part of the model:
      </p>
      <BlockMath math="V_n = 20^n\left(\frac{1}{27}\right)^n = \left(\frac{20}{27}\right)^n" />
      <p>
        Where <InlineMath math="V_n" /> is the total volume of the 3D fractal at
        any iteration <InlineMath math="n" />. We merely need to take the limit
        as <InlineMath math="n" /> approaches infinity:
      </p>
      <BlockMath math="\lim_{n\to\infty} \left(\frac{20}{27}\right)^n = 0" />
      <p>
        Similar to the surface area, the limit is 0 because the
        ratio <InlineMath math="20/27" /> is less than 1.
      </p>

      <h2>Hausdorff Dimensionality</h2>
      <p>
        This is a measure often calculated when analyzing fractals. The
        Hausdorff dimension of a fractal describes the fullness or jaggedness of
        the shape. We often think of objects in 1 dimension, 2 dimensions and 3
        dimensions. Fractals can live in between these dimensions. We can find
        the Hausdorff dimension <InlineMath math="d" /> using this form:
      </p>
      <BlockMath math="N = \left(\frac{1}{r}\right)^{d} \quad\text{or}\quad d = \frac{\log(N)}{\log\left(\frac{1}{r}\right)}" />
      <p>
        Let <InlineMath math="N" /> be the number of self-similar copies
        produced by the fractal, and <InlineMath math="r" /> the common ratio
        that each copy is scaled to. Let&apos;s find the Hausdorff dimension of
        the Jerusalem Cube:
      </p>
      <ImageRow items={[{ src: jerusalemCube, label: '3rd Iteration' }]} />
      <p>
        We first find how many copies are made. We need to take into account
        that each iteration makes both larger and smaller cubes: 8 cubes scaled
        by <InlineMath math="r = \sqrt{2}-1" /> and 12 cubes scaled
        by <InlineMath math="r^2" />. With more than one scale, the form above
        becomes <InlineMath math="\sum r_i^{\,d} = 1" />:
      </p>
      <BlockMath math="8(\sqrt{2}-1)^{d} + 12(\sqrt{2}-1)^{2d} = 1" />
      <p>
        Let <InlineMath math="x = (\sqrt{2}-1)^{d}" />. This gives a quadratic,
        and we keep the positive solution:
      </p>
      <BlockMath math="12x^2 + 8x - 1 = 0 \quad\Rightarrow\quad x = \frac{-2+\sqrt{7}}{6}" />
      <p>
        Solve for <InlineMath math="d" />:
      </p>
      <BlockMath math="d = \frac{\log\left(\frac{-2+\sqrt{7}}{6}\right)}{\log(\sqrt{2}-1)} \approx 2.529" />
      <p>
        The interpretation of this value would be that the Jerusalem Cube
        partially fills 3D space without fully covering it.
      </p>

      <h2>Summary</h2>
      <p>
        These exercises are by no means exhaustive, or rigorous, far from it.
        The choice of modeling these fractals was driven by the idea of
        emergence, how a small amount of logic gives way to these complex and
        beautiful structures. The most unexpected challenge was to take these
        structures and describe them in a mathematical context. And once in that
        mathematical context, using these mathematical tools to derive their
        properties. At its core, mathematics and its discoveries are driven by
        problems in nature. Mathematics is often taught in reverse. We develop
        theories and procedures to solve problems removed from real context.
        After mastery or understanding, students are then taught to apply these
        ideas to the real world. Research forces a student to do the reverse:
        find math that models the real world.
      </p>

      <h3>Readings and sources</h3>
      <p>
        [1] <a href="https://en.wikipedia.org/wiki/Coastline_paradox">https://en.wikipedia.org/wiki/Coastline_paradox</a>
      </p>
      <p>
        [2] <a href="https://en.wikipedia.org/wiki/Menger_sponge#Similar_fractals">https://en.wikipedia.org/wiki/Menger_sponge#Similar_fractals</a>
      </p>
      <p>
        [3] <a href="https://www.robertdickau.com/jerusalemcube.html">https://www.robertdickau.com/jerusalemcube.html</a>
      </p>
      <p>
        Code: <a href="https://github.com/DoxaCam/portfolio">https://github.com/DoxaCam/portfolio</a>
      </p>
      <p>All graphics are made by me and the code is on GitHub.</p>
    </article>
  );
}
