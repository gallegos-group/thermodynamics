<!-- Energy, entropy, and fugacity of real fluids | Turn the forces on gradually to find how interactions change energy, entropy, and escaping tendency, then predict what happens in a valve. -->
**Play first.** Gas rushes through a valve. Nobody heats it and nobody cools it. Does it come out warmer, colder, or the same? Choose a gas and [open the valve](../lab/real-fluids.html#throttling-a-real-gas). Then look for a case that does the opposite.

## In plain words

You are at a party with good friends, and it is late. Leaving costs you something. In an empty hall with strangers you would be gone at once.

A molecule in a dense gas is among friends. This one fact has three consequences.

- **Its energy is lower** than if it were alone.
- **It is less eager to leave.** Carbon dioxide at 320 K and 60 bar pushes toward the exit as if the pressure were only 46 bar. This corrected pressure is called the *fugacity*, and it is nothing more mysterious than an honest measure of the wish to leave.
- **If you pull the friends apart, somebody has to pay.** When a gas expands through a valve, the molecules pay with their own motion, and the gas gets colder.

How much colder? For argon near room temperature, about 0.37 K for each bar. Let it fall from 50 bar to 1 bar, and you expect $49\times0.37\approx18$ K. An accurate calculation gives 18 K as well. You feel it when you hold the valve: molecular attraction, with your bare hand.

## Why does a gas cool in a valve?

Open the valve on a carbon dioxide cylinder and frost forms at the outlet. No heat is removed and no work is extracted. If the gas were ideal its temperature would not change at all. Helium does the opposite and warms slightly.

You can already explain this. As the gas expands, molecules move apart. Pulling them out of each other's attraction costs energy, and the only source is their own motion. So the gas should cool. In helium the attraction is feeble, and what matters is the relief of crowding, which releases energy. The equation of state holds the size of both effects. This article extracts them.

## Compare with an ideal gas

The [ideal-gas properties](molecular-rotation-and-vibration.html) of a substance follow from its molecules one at a time. What remains is the effect of the forces. Define a residual property as the difference between the real fluid and the same substance as an ideal gas at the same $T$ and $P$:

$$
M^r(T,P)=M(T,P)-M^{ig}(T,P).
$$

Predict the signs for a gas in which attraction dominates.

- **Energy.** Molecules sit in each other's wells, so $U^r<0$.
- **Entropy.** Molecules avoid some places and prefer others, so there are fewer typical arrangements and $S^r<0$.
- **Tendency to escape.** Each molecule is held back by its neighbors, so it is less eager to leave than in an ideal gas.

## Turn on the density gradually

Start with the molecules so far apart that forces do not matter. Real and ideal are then the same. Now squeeze both at constant temperature to the final volume. The free energy rises by the work done. The real fluid needs a different amount of work because its pressure is different. With molar density $\rho=1/v$ and $dF=-P\,dv$ at constant temperature, the difference at the same $T$ and $v$ is

$$
\boxed{\frac{F-F^{ig}}{RT}=\int_0^\rho\frac{\mathcal Z-1}{\rho'}\,d\rho'}.
$$

<details class="scientific-extension">
<summary>Mathematics: where the integral comes from</summary>

At constant temperature $dF=-P\,dv$. Use the density instead of the volume. Since $v=1/\rho$, $dv=-d\rho/\rho^2$ and $dF=P\,d\rho/\rho^2$. With $P=\mathcal Z\rho RT$ this becomes

$$
\frac{dF}{RT}=\frac{\mathcal Z}{\rho}\,d\rho .
$$

For the ideal gas $\mathcal Z=1$. Subtract the two and integrate from zero density, where the real and ideal gases are the same. Each integral alone would be infinite, because it takes unlimited work to compress a gas from zero density. The difference is finite, since $\mathcal Z-1$ vanishes in proportion to $\rho$.

</details>

Everything follows from this one integral. For the van der Waals fluid it can be done by hand:

$$
F-F^{ig}=-RT\ln(1-b\rho)-a\rho .
$$

The two terms are the two ideas that built the equation. Differentiate with respect to temperature to separate energy and entropy at the same $T$ and $v$:

$$
U-U^{ig}=-\frac av,\qquad S-S^{ig}=R\ln\frac{v-b}{v}.
$$

To see this, use $S=-(\partial F/\partial T)_v$ on the first line. Only the term with $RT$ depends on temperature, so it alone gives entropy. Then $U=F+TS$ cancels that term and leaves $-a\rho$.

Attraction appears only in the energy. Lost room appears only in the entropy. For real fluids the separation is not this clean, because lingering also orders the molecules, but the picture is a good guide.

### Convert to the same pressure

Engineers compare at the same pressure, not the same volume. The energy of an ideal gas does not depend on volume, so $U^r$ is unchanged. Its entropy does, and an ideal gas at the same $T$ and $P$ occupies $RT/P$. The results are

$$
H^r=-\frac av+Pv-RT,\qquad
S^r=R\ln\frac{v-b}{RT/P}.
$$

The entropy formula has a simple reading. It compares the room that a molecule has with the room it would have in an ideal gas at the same pressure.

### Worked example: carbon dioxide at 320 K and 60 bar

1. **Reason.** $T_r=1.05$ and $P_r=0.81$, so attraction is strong. Both residuals should be clearly negative. The energy scale for a molecule with several neighbors at a distance is around $RT=2.7\,\mathrm{kJ/mol}$.
2. **Calculate.** Peng–Robinson gives $\mathcal Z=0.695$, $H^r=-2.80\,\mathrm{kJ/mol}$, and $S^r=-6.4\,\mathrm{J/(mol\,K)}$.
3. **Test.** The reference equation gives $H^r=-2.73\,\mathrm{kJ/mol}$.
4. **Judge.** Heating carbon dioxide by $70\,\mathrm K$ as an ideal gas takes about $2.7\,\mathrm{kJ/mol}$. Ignoring the forces would be like getting the temperature wrong by $70\,\mathrm K$.

## Flow through a valve

Follow one mole of gas through an insulated valve in steady flow. The gas behind pushes it in with work $P_1v_1$. It pushes the gas ahead out of the way with work $P_2v_2$. No heat enters and nothing else does work. If kinetic energy is negligible,

$$
u_1+P_1v_1=u_2+P_2v_2,\qquad\text{so}\qquad \boxed{h_1=h_2}.
$$

The [enthalpy](molecular-rotation-and-vibration.html#heating-at-constant-pressure) is the energy that a flowing mole carries, including the push. For an ideal gas $h$ depends only on $T$, so the temperature is unchanged. For a real gas the residual part changes, and the temperature must adjust to compensate.

Near ideal conditions the change per unit pressure is

$$
\left(\frac{\partial T}{\partial P}\right)_h=\frac1{C_P}\left(T\frac{dB}{dT}-B\right)\approx\frac{1}{C_P}\left(\frac{2a}{RT}-b\right).
$$

<details class="scientific-extension">
<summary>Mathematics: the temperature change in a valve</summary>

Near ideal conditions $\mathcal Z=1+BP/(RT)$, so the molar volume is $v=RT/P+B$. At constant temperature the free energy $G=H-TS$ changes by $v\,dP$, and its residual part is therefore $G^r=BP$. Since $S=-(\partial G/\partial T)_P$, the residual entropy is $S^r=-P\,dB/dT$, and

$$
H^r=G^r+TS^r=P\left(B-T\frac{dB}{dT}\right).
$$

Constant enthalpy along the flow means that the ideal and residual changes cancel. To first order in $P$,

$$
C_P\,dT+\left(B-T\frac{dB}{dT}\right)dP=0 .
$$

With $B\approx b-a/(RT)$, the derivative term is $T\,dB/dT=a/(RT)$, and the attraction counts twice.

</details>

The two terms are our two ideas once more. Attraction cools the gas on expansion, and crowding warms it. They balance at the inversion temperature, where the van der Waals form predicts $T=2a/(Rb)$, twice its Boyle temperature. Below the inversion temperature gases cool in a valve. Room temperature is far below that of argon, nitrogen, and carbon dioxide, and above that of helium and hydrogen.

For argon at $298\,\mathrm K$ the pair model with $\varepsilon/k_B=120\,\mathrm K$ and $\sigma=0.34\,\mathrm{nm}$ predicts cooling of $0.369\,\mathrm K$ per bar. The reference equation gives $0.367$. Two numbers that describe one pair of atoms predict the behavior of a valve.

{{experiment:throttling-a-real-gas}}

### From a small effect to an industry

For air near room temperature the cooling is only about a quarter of a kelvin per bar. Expanding from $100\,\mathrm{bar}$ cools it by a few tens of kelvins, far short of the $80\,\mathrm K$ or so at which air liquefies. The solution is to let the cooling build on itself. Send the cold expanded gas back past the incoming gas and cool it before it reaches the valve. Each round starts colder than the last, and colder gas is stickier, so the valve works better.

Carl von Linde used a coiled double tube $100$ meters long for this exchange. After three days of cooling, on 29 May 1895, his apparatus [produced about three liters of liquid air per hour](https://www.thechemicalengineer.com/features/cewctw-carl-von-linde-and-william-hampson-cool-inventions/). The oxygen in hospitals and the nitrogen in laboratories come from an industry that grew out of this experiment. The attraction between molecules did the cooling.

## Fugacity: the eagerness to leave

[Chemical potential](matter-crossing-a-boundary.html) decides where molecules go. For an ideal gas it is

$$
\mu=\mu^\circ(T)+RT\ln\frac{P}{P^\circ}
$$

per mole. A real gas does not obey this formula, but the formula is too useful to abandon. Keep its form and replace the pressure by whatever number makes it true:

$$
\boxed{\mu=\mu^\circ(T)+RT\ln\frac{f}{P^\circ}},\qquad f=\phi P .
$$

Gilbert N. Lewis [introduced this quantity in 1901](https://www.chemistry.as.miami.edu/_assets/pdf/murthy-group/gn-lewis-jensen.pdf). The number $f$ is the fugacity, from a Latin word for fleeing. It is the pressure that an ideal gas would need for its molecules to be equally eager to leave. The ratio $\phi$ is the fugacity coefficient.

- $\phi<1$: neighbors hold the molecule back. Attraction dominates.
- $\phi>1$: neighbors squeeze it out. Crowding dominates.
- $\phi\to1$ as $P\to0$: there are no neighbors.

At constant temperature $d\mu=v\,dP$. For the real gas $v=\mathcal ZRT/P$ and for the ideal gas $v=RT/P$. Subtracting the ideal gas and integrating from zero pressure gives

$$
\boxed{\ln\phi=\int_0^P\frac{\mathcal Z-1}{P'}\,dP'},\qquad
\ln\phi\approx\frac{BP}{RT}\ \text{at low pressure}.
$$

For carbon dioxide at $320\,\mathrm K$ and $60\,\mathrm{bar}$, Peng–Robinson gives $\phi=0.75$ and the reference equation gives $0.77$. The molecules press to leave as if the pressure were about $46\,\mathrm{bar}$.

Return to the door between two boxes. If both sides are at the same temperature and hold the same substance, equal chemical potential now means equal fugacity. This holds for any fluid on either side, however dense.

## What we have built

The path from the ideal gas to a real fluid used one method throughout. Score the arrangements, take the logarithm, and differentiate.

| Step | Idea | Result |
|---|---|---|
| No forces | Every arrangement counts equally | $\mathcal Z=1$ |
| One pair | Crowding against lingering | $\mathcal Z=1+B/v$ |
| Many neighbors | Room and average pull | van der Waals equation |
| Real fluids | Repair the averages | Cubic equations of state |
| All properties | Turn on density gradually | $H^r$, $S^r$, and $\phi$ |

One question has appeared three times without an answer. Below the critical temperature, squeezing a uniform fluid would lower its pressure. The cubic equation offers two volumes. And a door between a dense fluid and a thin one would balance when their fugacities match. All three describe the same event. A substance can split into two parts, liquid and vapor, that coexist. That is where phase equilibrium begins.

## Right for the wrong reason?

**You see:** a gas cools when it passes through a valve.

**Your explanation:** its molecules had to be pulled apart.

**A rival:** it cools because it expands, and expanding gases always cool.

**What would decide?** The rival's rule is true if the gas does work on something. Behind a valve it does not. Test it with helium at room temperature. Helium becomes slightly *warmer*. So expansion alone is not the cause. The molecules cool because they climb out of their attraction, and in helium at room temperature crowding matters more.

## Test your intuition

Answer each question in words before opening the reply.

**A gas is throttled at its inversion temperature. Do its molecules still attract each other?**

<details><summary>Compare your reasoning</summary>

Yes. The cost of pulling them apart equals the energy released by relieving their crowding, so the temperature does not change. A hotter gas would warm and a colder gas would cool.

</details>

**A gas expands into a vacuum inside an insulated, rigid container. Does a gas described by the van der Waals equation warm or cool?**

<details><summary>Compare your reasoning</summary>

It always cools. No work is done, so its energy is constant. Molecules move apart, the attractive energy rises by $a(1/v_1-1/v_2)$, and the kinetic energy must fall by the same amount. Crowding does not enter, because it affects entropy and not energy in this model.

</details>

**Two tanks at the same temperature hold the same substance. One is at $60\,\mathrm{bar}$ with $\phi=0.75$ and the other at $50\,\mathrm{bar}$ with $\phi=0.95$. A valve between them allows slow molecular exchange through a tight plug. Is the comparison of pressures or fugacities the right one for deciding which way molecules tend to go, and what does it say?**

<details><summary>Compare your reasoning</summary>

Compare fugacities, because they carry the chemical potential. They are $45$ and $47.5\,\mathrm{bar}$, so molecules would tend to move from the low-pressure tank to the high-pressure one. That cannot happen for a single stable fluid, because $d\mu=v\,dP$ and $v>0$ make fugacity rise with pressure. At least one of the reported coefficients must be wrong.

</details>
