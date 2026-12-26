<!-- The mathematics you will use | Six skills from algebra, calculus, and chance, each with a picture, an example, and the mistake to avoid. -->
**Play first.** Fold a sheet of paper in half, then again, and again. After seven folds it hardly folds any more. Suppose you could go on. How many folds until the stack is taller than you? Guess before you read. The answer is in the first section.

## In plain words

This page is a toolbox, not a chapter. Take the [self-check](../workbooks/ready-for-thermodynamics.html) first and read only the sections that it sends you to.

All six skills answer everyday questions.

- *How many times did it double?* That is a logarithm.
- *How fast is it changing right now?* That is a slope.
- *How much has it added up to?* That is an area.
- *What if I change only one thing?* That is a partial derivative.
- *What should I expect, and how far off could I be?* That is an average and a spread.
- *Where do these two curves meet?* That is an equation that you solve with a picture.

## Logarithms and exponentials {#logarithms}

Paper is about $0.1\,\mathrm{mm}$ thick. Each fold doubles it, so after $n$ folds the stack is $0.1\,\mathrm{mm}\times2^n$. You reach $1.7\,\mathrm m$ when $2^n=17\,000$. A logarithm answers the question "which $n$?":

$$
n=\frac{\ln 17\,000}{\ln 2}=\frac{9.74}{0.693}=14.1 .
$$

Fifteen folds are enough. Multiplying again and again gets out of hand quickly, and the logarithm brings it back to a number that you can count on your fingers.

**The picture.** An exponential multiplies when you add. A logarithm adds when you multiply. Everything else follows from this:

$$
e^{a+b}=e^ae^b,\qquad \ln(ab)=\ln a+\ln b,\qquad \ln\frac ab=\ln a-\ln b,\qquad \ln a^n=n\ln a .
$$

The two undo each other: $\ln e^x=x$, and $e^{\ln x}=x$ for positive $x$. Three values are worth remembering: $\ln1=0$, $\ln2\approx0.693$, and $\ln10\approx2.303$.

**A falling exponential loses the same fraction in each step, not the same amount.** When $x$ grows by one, $e^{-x}$ falls to $37\%$ of what it was. It does so between $0$ and $1$, and again between $10$ and $11$.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| $e^{-x}$ | 1 | 0.37 | 0.14 | 0.050 | 0.018 |

**The usual mistake** is $\ln(a+b)=\ln a+\ln b$. Test it with $a=b=1$. The left side is $\ln2=0.69$, and the right side is $0$. Another is to forget that $e^{-x}$ needs a pure number in the exponent. If you see $e^{-E/k_BT}$, then $E/k_BT$ has no units, and this tells you that $k_BT$ is an energy.

**Try it.** A medicine loses half of what is left every 6 hours. What fraction remains after one day? And after how many hours is only $1\%$ left?

<details><summary>Compare your reasoning</summary>

One day is four halvings, so $(1/2)^4=1/16$, or about $6\%$. For $1\%$ we need $(1/2)^n=0.01$, so $n=\ln100/\ln2=4.61/0.693=6.6$ halvings. That is $40$ hours.

</details>

More practice: [logarithmic properties](https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties) in OpenStax *Precalculus*.

## Slopes {#slopes}

Walk uphill on a smooth hill. The slope under your feet says how much you climb for each step forward. Where the slope is zero, you stand on a top, in a valley, or on a level place on the way. A derivative is this slope:

$$
\frac{df}{dx}\approx\frac{f(x+\Delta x)-f(x)}{\Delta x}\qquad\text{for a small step }\Delta x .
$$

You need only a few rules.

| Function | Slope |
|---|---|
| $x^n$ | $nx^{n-1}$ |
| $e^{ax}$ | $a\,e^{ax}$ |
| $\ln x$ | $1/x$ |
| $f\,g$ | $f'g+fg'$ |
| $f(g(x))$ | $f'(g)\,g'(x)$ |

**Look at the slope of the logarithm.** It is $1/x$, so it is always positive and always shrinking. The logarithm grows forever, but each further unit adds less. A gift of 100 dollars changes the life of someone who has nothing, and a millionaire does not notice it. This one sentence will explain why heat flows from hot to cold.

**An example.** For which $x$ is $f(x)=x(10-x)$ largest? The slope is $10-2x$. It is zero at $x=5$. Before that it is positive, and after that it is negative, so $x=5$ is a top and not a valley. If you fence a rectangle with $20\,\mathrm m$ of fence, the best shape is a square.

**The usual mistake** is to mix up the *value* and the *slope*. A bank account can be large and shrinking. A graph can be high and level. When someone says that two bodies in contact come to an equal temperature, they are speaking about equal slopes, and not about equal amounts.

**Try it.** The slope of $f(x)=\ln x-x/4$ is zero somewhere. Where? Is it a top or a valley?

<details><summary>Compare your reasoning</summary>

The slope is $1/x-1/4$, which is zero at $x=4$. For smaller $x$ it is positive, and for larger $x$ it is negative. So it is a top. The logarithm gains less and less, while the price $x/4$ rises steadily, and at $x=4$ the next bit gains just what it costs. You will meet this bargain again and again.

</details>

More practice: [defining the derivative](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative) in OpenStax *Calculus 1*.

## Areas {#areas}

A car drives at $20\,\mathrm{m/s}$ for $10\,\mathrm s$. It covers $200\,\mathrm m$, which is the area of a rectangle in a graph of speed against time. If the speed changes, cut the time into pieces so short that the speed hardly changes in any of them, and add up the thin rectangles. That sum is the integral:

$$
\int_a^b f(x)\,dx\approx\sum f(x)\,\Delta x .
$$

**The units come free.** A rectangle has the units of its height times the units of its width. The area under a curve of force against distance is in $\mathrm{N\,m}$, which is energy.

The one integral that this book uses more than any other is

$$
\int_a^b\frac{dx}{x}=\ln\frac ba .
$$

Only the ratio counts. Going from 1 to 2 gives the same area as going from 50 to 100. The second strip is fifty times as wide, but the curve there is fifty times lower.

**An example.** You pull a spring that resists with a force $F=kx$, where $k=50\,\mathrm{N/m}$, out to $0.2\,\mathrm m$. The graph is a straight line that ends at $10\,\mathrm N$, and the area is a triangle: $\tfrac12\times0.2\,\mathrm m\times10\,\mathrm N=1\,\mathrm J$. The integral gives $\int_0^{0.2}kx\,dx=\tfrac12k(0.2)^2$, which is the same.

**The usual mistake** is to multiply the *final* force by the distance. That gives $2\,\mathrm J$, twice too much, because the force was small for most of the way. Draw the area before you calculate it. The other mistake is to lose the sign. If you go from right to left, the integral changes sign.

**Try it.** Without a calculator, which is larger: the area under $1/x$ from 1 to 3, or from 3 to 10?

<details><summary>Compare your reasoning</summary>

Compare ratios. The first is $3$, and the second is $10/3=3.33$. So the second area is a little larger, $1.20$ against $1.10$.

</details>

The experiment [from a sum to an integral](../lab/gas-of-particles.html#from-a-sum-to-an-integral) shows how the thin rectangles turn into a smooth area. More practice: [the definite integral](https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral), and [integrals with exponentials and logarithms](https://openstax.org/books/calculus-volume-1/pages/5-6-integrals-involving-exponential-and-logarithmic-functions).

## One knob at a time {#one-knob-at-a-time}

If your class in several variables is still ahead of you, this section is enough to begin.

A shower has two knobs. To find out what the hot one does, leave the cold one alone. That is all a partial derivative is. For a function $f(x,y)$, the symbol $(\partial f/\partial x)_y$ means the slope in the direction of $x$ while $y$ stays the same. You calculate it with the ordinary rules, and treat $y$ as if it were a number.

**An example.** Take $f=x^2y$. With $y$ held fixed, the slope with $x$ is $2xy$. With $x$ held fixed, the slope with $y$ is $x^2$. At $x=2$, $y=3$ these are $12$ and $4$. The same function at the same point has two slopes, because you asked two questions.

When both knobs turn a little, add the two effects:

$$
df=\left(\frac{\partial f}{\partial x}\right)_y dx+\left(\frac{\partial f}{\partial y}\right)_x dy .
$$

**A shortcut with percentages.** When quantities multiply, small percentages add. When they divide, small percentages subtract. A box whose length grows by $1\%$ and whose width shrinks by $3\%$ has a floor that shrinks by about $2\%$. This works because $\ln(ab)=\ln a+\ln b$, and a small change of a logarithm is a fractional change.

**The usual mistake** is to forget to say what stays fixed. "How does the pressure of a gas change with temperature?" has no answer yet. In a closed bottle it rises. In a balloon that is free to grow, it hardly changes. The subscript on the derivative tells you which experiment is meant.

**Try it.** For $f=x/y$ with $x=6$ and $y=2$, find both slopes. Then use them to estimate $f$ at $x=6.1$, $y=1.9$.

<details><summary>Compare your reasoning</summary>

The slope with $x$ is $1/y=0.5$. The slope with $y$ is $-x/y^2=-1.5$. The estimate is $3+0.5(0.1)-1.5(-0.1)=3.20$. The exact value is $6.1/1.9=3.21$.

</details>

The [ideal-gas experiment](../lab/ideal-gas.html) has two knobs, one for temperature and one for volume. Turn one at a time and predict each change of pressure first. [Mathematics for many particles](mathematics-for-many-particles.html#what-does-a-partial-derivative-ask) goes further when you need it. More practice: [partial derivatives](https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives) in OpenStax *Calculus 3*.

## Chance, averages, and spread {#chance}

Throw two coins. There are four equally likely results: HH, HT, TH, and TT. Two of the four have one head, so the chance of one head is $1/2$, and not $1/3$. Most of the statistics in this book is careful counting of this kind.

Three rules carry you a long way.

- **All chances add up to one.** Something must happen. So the chance of "at least one" is one minus the chance of "none".
- **Independent chances multiply.** Two dice both show six with chance $\tfrac16\times\tfrac16=\tfrac1{36}$.
- **An average weighs each value by its chance:** $\langle x\rangle=\sum_i p_i x_i$.

If you know only *weights*, such as 6 to 3 to 1, divide each by their sum to get chances: $0.6$, $0.3$, $0.1$. Keep this step in mind. The sum that you divide by will become the most important quantity in the book.

**An example.** A molecule has energy 0, 1, or 2 units with chances $0.6$, $0.3$, and $0.1$. Its average energy is $0.6(0)+0.3(1)+0.1(2)=0.5$. No molecule ever has this energy. The average belongs to the crowd.

**The spread** tells you how far a typical value lies from the average. Take the distance of each value from the average, square it, average the squares, and take the root:

$$
\sigma=\sqrt{\langle(x-\langle x\rangle)^2\rangle}=\sqrt{\langle x^2\rangle-\langle x\rangle^2} .
$$

For our molecule $\langle x^2\rangle=0.3(1)+0.1(4)=0.7$, so $\sigma=\sqrt{0.7-0.25}=0.67$.

**The usual mistake** is to believe that chance has a memory. After five heads in a row the next coin is still fair. The *fraction* of heads comes close to one half in the long run because the five are drowned by thousands of later throws, and not because tails are owed.

**Try it.** You throw one die four times. What is the chance of at least one six?

<details><summary>Compare your reasoning</summary>

The chance of no six in four throws is $(5/6)^4=0.48$. So the chance of at least one is $0.52$. Adding $\tfrac16$ four times would give $0.67$. For ten throws that method would give more than one, so it cannot be right.

</details>

More practice: [expected value and standard deviation](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) in OpenStax *Introductory Statistics*.

## Graphs and stubborn equations {#graphs}

**Read a graph in this order:** what is on each axis, in which units, and where is zero? Then ask which way the curve goes, where it is steep, and what it does at the ends. Only then read off numbers.

**A straight line is the easiest thing to recognize,** so people choose axes that turn a curve into one. If $y=Ae^{-bx}$, then $\ln y=\ln A-bx$. Draw $\ln y$ against $x$, and the points fall on a line whose slope is $-b$. If $y=Ax^n$, draw $\ln y$ against $\ln x$, and the slope is $n$.

**Some equations have no neat solution.** Try to find $x$ in

$$
x+e^x=4 .
$$

No rearrangement will help. Turn the question into a picture instead: where does the curve $x+e^x$ cross the height 4? At $x=1$ it is $3.72$, which is too low. At $x=1.2$ it is $4.52$, which is too high. So the answer lies between. Try the middle, keep the half that contains the crossing, and repeat:

| Try $x$ | $x+e^x$ | |
|---:|---:|---|
| 1.10 | 4.104 | too high |
| 1.05 | 3.908 | too low |
| 1.075 | 4.005 | a little too high |
| 1.074 | 4.001 | close enough |

This always works if the curve is smooth and you have caught the crossing between two guesses. A calculator, a spreadsheet, or a few lines of a program do the same thing faster.

**The usual mistake** is to accept the first solution. A curve can cross a height more than once. Later, a single equation for a fluid will give you three volumes at one pressure. One belongs to the liquid, one to the vapor, and one to neither. You will see this only if you draw the curve.

**Try it.** Solve $x\ln x=2$ to two decimals.

<details><summary>Compare your reasoning</summary>

At $x=2$ the left side is $1.39$, and at $x=3$ it is $3.30$. Trying values in between leads to $x=2.35$, where it is $2.008$, and $x=2.34$, where it is $1.989$. The crossing is at $x=2.346$, so $2.35$.

</details>

More practice: [Newton's method](https://openstax.org/books/calculus-volume-1/pages/4-9-newtons-method), a faster way to close in on a crossing.

## Test your intuition

**A pond weed doubles its area every day and covers the whole pond on day 30. On which day did it cover half?**

<details><summary>Compare your reasoning</summary>

On day 29. On day 25 it covered only $1/32$ of the pond, or about $3\%$, and nobody was worried. Exponential growth looks harmless until shortly before the end.

</details>

**Two classes have the same average on an exam. Does it matter which class you teach?**

<details><summary>Compare your reasoning</summary>

It may matter a great deal. In one, everybody is near the average. In the other, half know everything and half know nothing, and nobody is average. An average without a spread hides this. Later you will meet a heat capacity that *is* a spread, seen from outside.

</details>

**The slope of a curve is zero at a point. Is the curve there at its highest or lowest?**

<details><summary>Compare your reasoning</summary>

Not necessarily. The curve $x^3$ is level at $x=0$ and goes on rising. And a top can be a small hill beside a mountain. Always look to both sides. Matter does get stuck on small hills and in small valleys, and this is how water can be colder than $0\,^\circ\mathrm C$ and still be liquid.

</details>
