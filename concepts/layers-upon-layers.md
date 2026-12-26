<!-- Layers upon layers | Let molecules pile up on a surface, derive the equation of Brunauer, Emmett, and Teller, and ask why it works better than it should. -->
**What to bring.** [Sites that fill](sites-that-fill.html) and the [weights of an open system](matter-crossing-a-boundary.html#a-small-system-open-to-a-reservoir).

## In plain words

You have to find the area of a strange wall, full of folds and holes. You cannot reach into them with a ruler. But you have paint, and you know that one liter covers ten square meters. So paint the wall, and see how much paint is gone.

A powder is such a wall, and a gas is such a paint. One nitrogen molecule covers $0.162\ \mathrm{nm^2}$. Suppose that a gram of powder needs $100\ \mathrm{cm^3}$ of nitrogen gas, measured at 0 °C and one atmosphere, for one full coat. That is 0.00446 mol, or $2.7\times10^{21}$ molecules. Together they cover

$$
2.7\times10^{21}\times0.162\times10^{-18}\ \mathrm{m^2}\approx435\ \mathrm{m^2}.
$$

**One gram of powder has the area of a basketball court.** No wonder that it can clean gases and speed up reactions.

There is one difficulty. Paint does not stop when the wall is covered. You can put a second coat on the first, and a third. The molecules do the same. So how do you know when *one* coat was complete? This article answers that question, and then doubts the answer.

## How large is a spoonful of powder?

A catalyst works at its surface. In the 1920s Paul Emmett studied the iron that makes ammonia from nitrogen and hydrogen, and he [needed to know how much surface the iron had](https://www.nationalacademies.org/read/4894/chapter/7). A ruler does not help. The surface is hidden in cracks and pores.

Here is an idea: cover the surface with molecules and count them. A nitrogen molecule in a dense layer takes about $0.16\,\mathrm{nm^2}$. If you know how many molecules fill one layer, you know the area.

[Langmuir's curve](sites-that-fill.html#one-guest-per-site) levels off when the layer is full, so the count should be easy. The measured curves did not level off. They bent, and then they rose again.

**Before you read on:** cold nitrogen gas is close to condensing. What will a molecule do that arrives at a place that is already taken?

## A pile on every site

It lands on top. Its neighbor below is another nitrogen molecule, so it is held about as well as in liquid nitrogen. Let each site carry a pile of any height. Two different bonds appear:

- The first molecule touches the wall and gains the energy $\varepsilon_1$.
- Every later molecule touches nitrogen and gains the energy $\varepsilon_L$ of the liquid.

Each molecule in the pile multiplies the weight by $e^{(\mu-\varepsilon)/(k_BT)}$. For the later ones this factor has a simple meaning. It reaches one exactly when the gas condenses, because then a molecule does not care whether it joins the liquid. For a dilute gas the factor is therefore

$$
x=\frac{P}{P_0},
$$

where $P_0$ is the saturation pressure. The first molecule has the weight $cx$, with

$$
c\approx e^{(\varepsilon_L-\varepsilon_1)/(k_BT)} .
$$

The constant $c$ compares the wall with the liquid. A pile of height $n$ has the weight $c\,x^n$, and an empty site has the weight one.

## Add up all piles

The total weight is a geometric series:

$$
\Xi=1+c\,(x+x^2+x^3+\dots)=1+\frac{cx}{1-x}.
$$

The average height follows from the derivative, as for every open system, $\langle n\rangle=x\,d\ln\Xi/dx$:

$$
\boxed{\frac{N}{N_{\rm layer}}=\frac{c\,x}{(1-x)\,(1-x+c\,x)}}.
$$

This is the equation of Stephen Brunauer, Paul Emmett, and Edward Teller, published in 1938 and known as BET. Brunauer did the experiments, and Teller supplied the theory.

<details class="scientific-extension">
<summary>Mathematics: the derivative, and a finite number of layers</summary>

Write $\Xi=(1-x+cx)/(1-x)$. Then $\ln\Xi=\ln(1-x+cx)-\ln(1-x)$, and

$$
x\frac{d\ln\Xi}{dx}=\frac{x(c-1)}{1-x+cx}+\frac{x}{1-x}=\frac{x\left[(c-1)(1-x)+1-x+cx\right]}{(1-x)(1-x+cx)}=\frac{cx}{(1-x)(1-x+cx)} .
$$

If piles can have at most $m$ molecules, use the finite sums $\sum_{n=1}^m x^n$ and $\sum_{n=1}^m n\,x^n$. For $m=1$ the result is $cx/(1+cx)$, which is Langmuir's curve.

</details>

Read the ends, as always. For $x\to0$ the uptake is $c\,x$, Henry's law again. For $x\to1$ it grows without limit, because the piles turn into liquid. In between, a strong wall ($c\gg1$) finishes the first layer early and shows a clear bend.

{{experiment:one-layer-or-many}}

## Measure an area

The equation can be rearranged into a straight line. Plot $x/[N(1-x)]$ against $x$. The slope and intercept give $N_{\rm layer}$ and $c$. Multiply $N_{\rm layer}$ by $0.162\,\mathrm{nm^2}$ and you have an area.

**Worked example.** One gram of a silica takes up $2.6\,\mathrm{mmol}$ of nitrogen in the first layer.

1. **Estimate.** A mole of nitrogen molecules laid side by side covers $6\times10^{23}\times0.16\,\mathrm{nm^2}\approx10^5\,\mathrm{m^2}$.
2. **Calculate.** $2.6\times10^{-3}\times6.022\times10^{23}\times0.162\times10^{-18}=254\,\mathrm{m^2}$.
3. **Judge.** A tennis court has $261\,\mathrm{m^2}$. The spoonful contains almost a full court, folded up.

## The same equation, on trial

Now look at what we assumed.

- **Sites that do not talk.** A pile of ten may stand next to an empty site. A liquid would never do this, since a tower without neighbors gives up most of its bonds.
- **Second layer equals liquid.** The wall still pulls on the second layer.
- **One kind of site.** Real surfaces have edges, steps, and scratches.

With such assumptions the fit should fail. In fact it often gives a fine straight line, for $x$ between about $0.05$ and $0.30$. Does a straight line prove the picture behind it?

We can test this in a way that no laboratory can. Build a surface on the computer, so that its area is known exactly. Calculate the nitrogen uptake with a much better theory, which the next four articles develop. Then hand the curve to BET and compare its answer with the truth.

{{experiment:is-the-area-true}}

On perfectly smooth graphite the uptake climbs in steps, one for each layer, because molecules in a layer help each other. The usual fit gives $1.5$ times the true area. It has counted a part of the second layer.

Now make the surface patchy. Each patch fills at its own pressure. The steps smear out, the curve looks like the BET equation, and the area comes out within $10$ percent. Yet the reason for the smooth curve has nothing to do with the piles of the theory. **The answer is right, and the explanation is wrong.**

Our better theory also has a flaw. It treats attraction on average, and this makes steps sharper than in nature. So the number $1.5$ is a warning and not a correction factor.

## What laboratories do about it

In a recent comparison, [61 laboratories received the same 18 measured curves](https://collaborate.princeton.edu/en/publications/how-reproducible-are-surface-areas-calculated-from-the-bet-equati/) and calculated BET areas. The results varied widely, mainly because each fit involves choices. Two rules help: use only the range where $N(1-x)$ still rises, and reject any fit with a negative $c$. In very narrow pores, layers and [pore filling](condensation-in-a-pore.html) cannot be separated, and many authors now speak of an ["apparent" area](https://pubs.rsc.org/en/content/getauthorversionpdf/D1TA08021K).

## What is missing

Every site had the same energy, and we put it in by hand. A real molecule near a wall feels a landscape. It can sit close or far, and the pull changes smoothly with distance. To derive the uptake instead of fitting it, we need a gas in a field.

## Test your intuition

Answer each question in words before opening the reply.

**What does the curve look like for a wall that attracts nitrogen less than nitrogen attracts itself?**

<details><summary>Compare your reasoning</summary>

Then $c<1$. Little adsorbs until the pressure comes close to saturation, and there is no bend. Molecules gather where other molecules already are. The surface area cannot be read from such a curve.

</details>

**Why is nitrogen used at $77\,\mathrm K$ and not at room temperature?**

<details><summary>Compare your reasoning</summary>

At room temperature the thermal energy exceeds the pull of most walls, and nitrogen is above its critical temperature. There is no liquid, no $P_0$, and no complete layer.

</details>

**A fit gives a perfect straight line. Which further test would convince you that the area is right?**

<details><summary>Compare your reasoning</summary>

Use an independent measurement. Emmett tested the method on [carbon blacks and glass spheres](https://www.nationalacademies.org/read/4894/chapter/7), whose size can be seen under a microscope. You could also repeat the measurement with another gas, since a true area cannot depend on the probe.

</details>
