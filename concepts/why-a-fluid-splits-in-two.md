<!-- Why a fluid splits in two | Follow a cold fluid that cannot stay uniform, find what its two parts share, and predict vapor pressure and boiling. -->
**Play first.** A sealed tube holds liquid and vapor. You push in more molecules at the same temperature. Does the liquid become denser? Does the vapor? Decide, then [change the overall density](../lab/phase-equilibrium.html#splitting-a-fluid) and watch which numbers move and which refuse to.

## In plain words

Would you like to live in the city or in the country? In the city you have many people close by. In the country you have room. Many people like one or the other. What few want is a place where the houses stand too close for a garden and too far apart for a café.

Molecules in a cold fluid have the same problem. Close together, they gain from attraction. Far apart, they gain room. Halfway, they get neither. So they do not live halfway. **Some of them build a city, and the rest move to the country.** We call the city a liquid and the country a vapor.

One consequence surprises people. Take a 10 L bottle of propane at 25 °C. The liquid always has 492 g in each liter, and the vapor 21 g. Fill in 3.0 kg, and simple counting tells you that 5.9 L are liquid. Use the bottle until 1.5 kg are left. Now 2.7 L are liquid. What does the pressure gauge say? In both cases, 9.5 bar.

You took away half of the propane, and the gauge did not move. The densities of city and country are fixed. Only their *sizes* have changed. To know how full the bottle is, you must weigh it.

## The question we left open

Take the van der Waals fluid, cool it below its critical temperature, and set its density in the middle of the forbidden range. Squeezing a small region lowers its pressure, so the surroundings push in more molecules, and the region becomes denser still. Next to it, a thinner region empties out. The fluid cannot stay as it is. What does it become?

Think about what the molecules want. They can lower their energy by crowding together. They can gain room by spreading out. At high temperature room wins, and at low temperature energy wins. In between, a uniform fluid of medium density is a poor compromise. Its molecules have lost most of their room and have not gained most of the attraction.

A fluid can do better by not compromising. Part of it becomes dense and collects the attraction. The rest becomes thin and collects the room. That is a liquid and its vapor.

## A splitting that lowers the free energy

Turn this into a calculation. Hold the temperature, the volume, and the number of molecules fixed. The [Helmholtz free energy](helmholtz-variational-equilibrium.html) then has its minimum at equilibrium. Let $f(\rho)$ be the free energy per volume of a uniform fluid of density $\rho$.

Suppose a fluid of overall density $\rho$ separates into a part with density $\rho_g$ and a part with density $\rho_l$. If the dense part fills a fraction $\phi$ of the volume, counting molecules gives

$$
\rho=(1-\phi)\rho_g+\phi\rho_l .
$$

The free energy per volume is the same average, $(1-\phi)f(\rho_g)+\phi f(\rho_l)$. Draw the curve $f(\rho)$ and connect the two chosen points with a straight line. As $\phi$ goes from zero to one, the free energy of the split fluid moves along that line.

This gives a rule that you can apply by eye. **If a straight line can be drawn below the curve, the fluid lowers its free energy by splitting.** Above the critical temperature the curve bends upward everywhere, any line between two of its points lies above it, and the fluid stays uniform. Below the critical temperature the curve has a hump.

The best split uses the lowest possible line. That line touches the curve at two points without crossing it. It is the common tangent.

{{experiment:splitting-a-fluid}}

## What do the two parts share?

The common tangent has one slope and one intercept, so the two parts share two quantities. The slope of $f(\rho)$ is the chemical potential, and the intercept is minus the pressure. The temperature was equal from the start. Therefore

$$
\boxed{T_l=T_g,\qquad P_l=P_g,\qquad \mu_l=\mu_g}.
$$

You could have written these conditions without drawing anything. The boundary between liquid and vapor is a door and a movable wall at the same time. Molecules cross it until the [chemical potential](matter-crossing-a-boundary.html) is equal. It moves until the pressure is equal. Energy crosses it until the temperature is equal.

<details class="scientific-extension">
<summary>Mathematics: why the tangent gives pressure and chemical potential</summary>

The free energy of a uniform fluid is $F=Vf(\rho)$ with $\rho=N/V$. Change $N$ at fixed $V$, and then $V$ at fixed $N$:

$$
\mu=\left(\frac{\partial F}{\partial N}\right)_V=f'(\rho),\qquad
P=-\left(\frac{\partial F}{\partial V}\right)_N=\rho f'(\rho)-f(\rho).
$$

The line tangent to the curve at $\rho_0$ is $f(\rho_0)+f'(\rho_0)(\rho-\rho_0)$. At $\rho=0$ it equals $f(\rho_0)-\rho_0f'(\rho_0)=-P$. Two points on one tangent line have the same $\mu$ and the same $P$.

</details>

### The equal-area rule

The same answer can be read from the pressure curve. Along an isotherm of the equation of state, $d\mu=v\,dP$. If the chemical potential is equal at both ends, the total of $v\,dP$ along the curve from liquid to vapor must vanish. The horizontal line at the coexistence pressure therefore cuts off equal areas above and below the wiggle. James Clerk Maxwell gave this rule in [a lecture in 1875](https://web.lemoyne.edu/GIUNTA/maxwell1.html), two years after van der Waals published his equation.

This settles the question from the previous part. At a given pressure the cubic equation may offer a liquid volume and a gas volume. **Nature chooses the one with the lower chemical potential**, which is the one with the lower [fugacity](energy-entropy-and-fugacity-of-real-fluids.html#fugacity-the-eagerness-to-leave). When the two fugacities are equal, both are present.

### How much of each?

The overall density decides only the amounts. Move the density slider in the experiment. The densities of the two parts, their pressure, and their chemical potential do not change. Only the share of each part does. This is why the pressure in a cylinder of liquefied gas stays constant while gas is drawn off at constant temperature. The gauge starts to fall only when the last drop of liquid is gone.

## Why does the vapor pressure rise so steeply?

A molecule leaving the liquid must climb out of the attraction of its neighbors. That costs energy, which we call $\Delta u$ per mole. The vapor offers room in return. Compare with the atoms choosing between [two boxes](matter-crossing-a-boundary.html#add-an-energy-cost). The liquid is the crowded, cheap box and the vapor is the roomy, expensive one. We should expect the density of the vapor to contain a factor like $e^{-\Delta u/(RT)}$.

The exact statement follows from equal chemical potentials. Move along the coexistence line by $dT$ and $dP$. Both chemical potentials change, and they must stay equal. For one mole $d\mu=-s\,dT+v\,dP$, so

$$
-s_l\,dT+v_l\,dP=-s_g\,dT+v_g\,dP .
$$

Collect the terms:

$$
\boxed{\frac{dP}{dT}=\frac{\Delta s}{\Delta v}=\frac{\Delta h}{T\,\Delta v}}.
$$

This is the Clapeyron equation. It is exact for any two coexisting phases of a pure substance. The second form uses $\Delta h=T\Delta s$, which holds because $\mu=h-Ts$ is equal in the two phases.

At low pressure the liquid volume is negligible and the vapor is nearly ideal, so $\Delta v\approx RT/P$ and

$$
\frac{d\ln P}{dT}=\frac{\Delta h}{RT^2},\qquad
P\approx P_0\exp\!\left[-\frac{\Delta h}{R}\left(\frac1T-\frac1{T_0}\right)\right].
$$

The expected exponential has appeared. A plot of $\ln P$ against $1/T$ is nearly straight, and its slope measures the energy of escape.

### Worked example: boiling water on a mountain

At an altitude of about $3000\,\mathrm m$ the air pressure is about $0.70\,\mathrm{bar}$. At what temperature does water boil there?

1. **Reason.** Water boils when its vapor pressure equals the pressure around it. A lower pressure is reached at a lower temperature. The vapor pressure is steep, so a change of thirty percent in pressure should need only a small change in temperature.
2. **Estimate.** Near $373\,\mathrm K$ the relative slope is $\Delta h/(RT^2)$. With $\Delta h=40.7\,\mathrm{kJ/mol}$ this is $0.035$ per kelvin, or $3.5$ percent per kelvin. The logarithm of the pressure must fall by $0.37$, which needs about $10\,\mathrm K$.
3. **Calculate.** The exponential formula, starting from $1.013\,\mathrm{bar}$ at $373.1\,\mathrm K$, gives $363\,\mathrm K$, or $90\,^\circ\mathrm C$.
4. **Test.** The reference equation for water gives $363.1\,\mathrm K$.

Food cooks more slowly there, because the boiling water is colder. A pressure cooker works the other way. At $2\,\mathrm{bar}$ water boils near $120\,^\circ\mathrm C$.

## What boiling reveals about the liquid

Divide the heat of vaporization at the normal boiling point by the temperature. The result is the entropy gained when one mole leaves the liquid.

| Substance | Boiling point (K) | $\Delta h$ (kJ/mol) | $\Delta h/T$ (J/(mol K)) |
|---|---:|---:|---:|
| Nitrogen | $77.4$ | $5.58$ | $72$ |
| Argon | $87.3$ | $6.44$ | $74$ |
| Methane | $111.7$ | $8.20$ | $73$ |
| Water | $373.1$ | $40.65$ | $109$ |

The first three are nearly equal, although their boiling points differ. This is corresponding states again. It is close to an old observation known as Trouton's rule.

**How cramped is a molecule in a liquid?** In the van der Waals picture the entropy gained is $R\ln(\text{room in the gas}/\text{room in the liquid})$. For argon $74/8.31=8.9$, so the room grows by a factor of $e^{8.9}\approx7000$. A mole of the vapor fills about $7000\,\mathrm{cm^3}$. The room left in the liquid must be about $1\,\mathrm{cm^3}$ out of a total of $29$. Atoms in liquid argon rattle in tight cages made by their neighbors. We learned this from a heat of boiling.

**Water does not fit.** Its entropy of vaporization is half again as large. Water molecules in the liquid are not only close together. They are also held in particular orientations by hydrogen bonds, so the liquid is more ordered than crowding alone can explain. No model with round molecules can show this. We will need molecules with sticky spots.

## Test the equations of state

An equation fitted to the critical point now makes predictions that it was never shown. Set the fugacities equal at each temperature and compute the vapor pressure and the two volumes.

{{experiment:vapor-pressure-from-an-equation-of-state}}

The van der Waals equation predicts a vapor pressure that is far too high at low temperature. Its liquid is too roomy, so escaping gains too little entropy and costs too little energy. Peng–Robinson follows the vapor pressure of simple fluids, carbon dioxide, and even water within a few percent over most of the range.

That success is partly built in. The [acentric factor](equations-of-state-for-real-fluids.html#two-repairs) is defined from the vapor pressure at $T=0.7\,T_c$:

$$
\omega=-1-\log_{10}\!\left(\frac{P^{\rm sat}}{P_c}\right)_{T=0.7T_c}.
$$

For argon the ratio is close to one tenth, so $\omega\approx0$. A fluid with stronger or more directional attraction has a steeper curve, a smaller ratio, and a larger $\omega$. The equation was told where the curve must pass at one temperature and carried it well to the others.

Now look at the liquid volume. At the normal boiling point, Peng–Robinson makes the volume of liquid argon $12$ percent too small and that of water about $20$ percent too large. It was not told anything about the liquid. The averages that describe a gas do not know how molecules pack.

## Living on the wrong side of the line

The common tangent says which state has the lowest free energy. It does not say that a fluid gets there. Two boundaries matter.

- **Coexistence.** Beyond it a split fluid would have lower free energy.
- **The limit of stability.** Beyond it squeezing lowers the pressure, and a uniform fluid falls apart at once.

Between the two lies a range in which the uniform fluid resists small disturbances but would gain from a large one. It is metastable. To escape, it must first build a droplet or a bubble, and a small one is mostly surface. The molecules at a surface have lost neighbors, and that costs energy. Until a large enough bubble appears by chance or with help from a scratch or a speck of dust, the fluid stays where it is.

**Seeing particles.** Donald Glaser filled a chamber with a liquid held above its boiling point without boiling. A fast charged particle passing through leaves ions, and bubbles form along its path. [A photograph then shows the track](https://nobelprize.org/prizes/physics/1960/ceremony-speech). The bubble chamber earned the 1960 Nobel Prize in Physics.

**Drinking through a tree.** A liquid can even be stretched. Its molecules hold together by attraction, so it can sustain a negative pressure, as the wiggle of the van der Waals curve allows at low temperature. Water in the vessels of plants is pulled up in this state. [Experiments on intact stems](https://www.nature.com/articles/378715a0) showed that the water columns of some species survive tensions beyond $-3\,\mathrm{MPa}$, about thirty atmospheres of pull. The same attraction that makes a gas easier to compress lifts water to the leaves.

## What this picture leaves out

- **The interface.** We treated the boundary as having no thickness and no cost. For large amounts of fluid this is accurate. For droplets, films, and pores it is not.
- **Fluctuations near the critical point.** As $T\to T_c$ the two densities approach each other. The van der Waals equation predicts that their difference closes as $(T_c-T)^{1/2}$. Real fluids follow a power [closer to one third](https://arxiv.org/pdf/1002.2985).
- **The structure of the liquid.** We described a liquid by one number, its density. Whether two liquids mix, how a chain molecule packs, and why water is unusual all depend on how molecules arrange themselves around each other.

The last item is the way forward. A better theory of phase equilibrium needs a better theory of liquids. The next step is to stop asking how many neighbors a molecule has on average and to look at where they are.

## Right for the wrong reason?

**You see:** the logarithm of a vapor pressure is nearly a straight line against $1/T$.

**A rival to "the heat of vaporization is constant":** two errors cancel.

The heat of vaporization falls as you approach the critical point. The volume and $\mathcal Z$ of the vapor fall too. The slope contains the *ratio* $\Delta H/\Delta\mathcal Z$, which changes little. So a straight line does not prove that $\Delta H$ is constant. Measure the heat directly, and you will see it fall to zero at the critical point.

## Test your intuition

Answer each question in words before opening the reply.

**A sealed, rigid tank holds liquid propane and its vapor. You open the valve and slowly use half of the liquid at constant temperature. What does the pressure gauge show, and how would you find out how much is left?**

<details><summary>Compare your reasoning</summary>

The gauge does not change while both phases are present. The pressure depends only on temperature. Weigh the tank, or find the liquid level.

</details>

**At a given temperature and pressure an equation of state gives three volumes. The liquid-like root has a fugacity of $12\,\mathrm{bar}$ and the gas-like root $9\,\mathrm{bar}$. Which state is stable? Is the pressure above or below the vapor pressure?**

<details><summary>Compare your reasoning</summary>

The gas, because its molecules are less eager to leave. The pressure is below the vapor pressure. Raising it increases the fugacity of the gas much faster than that of the liquid, until they meet.

</details>

**Two liquids have the same boiling point, and one needs twice as much energy to vaporize. Which vapor pressure falls faster on cooling?**

<details><summary>Compare your reasoning</summary>

The one that needs more energy. Its molecules pay a higher price to escape, so the Boltzmann factor is more sensitive to temperature.

</details>

**Water in a very clean, smooth cup can be heated in a microwave oven above its boiling point without boiling. Why can this be dangerous?**

<details><summary>Compare your reasoning</summary>

The water is metastable and has no easy place to start a bubble. A spoon or a grain of sugar provides one, and much of the stored energy goes into sudden boiling.

</details>
