<!-- Heat and yield of reactions | Trace the heat of a reaction to its bonds, predict a flame, and see how temperature forces a compromise. -->
**Play first.** A flame needs oxygen. So give it twice as much air. Does it become hotter, colder, or stay the same? Guess, then [open the damper](../lab/reactions.html#how-hot-is-a-flame).

## In plain words

Burning is a trade. You sell weak bonds and buy strong ones, and the difference is paid out to you in heat.

For one mole of methane the profit is 802 kJ. Who gets it? Nobody but the gas that is there: the carbon dioxide and water that have just formed, and the nitrogen that came along with the air. Together that is about 10.5 moles. Each mole needs about 38 J to become one kelvin warmer. Share the money:

$$
\frac{802{,}000}{10.5\times38}\approx2000\ \mathrm K.
$$

This is the temperature rise of the flame, on the back of an envelope.

Now open the damper and give the fire twice the air that it needs. The profit is the same, but there are 20 moles to share it. Each gets about half. The flame is far colder. **Extra air does not feed a flame that already has enough. It has to be heated.** You can also turn it around: take the nitrogen away and burn in pure oxygen, and only three moles share. This is how welders melt steel.

## Where does the heat of a fire come from?

A flame does not release the energy "stored in the fuel". Breaking the bonds of methane *costs* energy. Oxygen has a weak double bond for its size. The products, carbon dioxide and water, have strong ones. The heat is the difference between what the new bonds return and what the old bonds cost.

At constant pressure the heat equals the change in enthalpy. Enthalpy is a property of the state, so the path does not matter. This gives a great simplification. Imagine taking the reactants apart into elements and building the products from them:

$$
\boxed{\Delta H^\circ=\sum_i\nu_i\,\Delta_fH_i^\circ}.
$$

You need one number for each substance, its **enthalpy of formation**, instead of one for each reaction. Germain Hess found this rule in 1840, before the first law was accepted.

| Substance (gas, $298\,\mathrm K$) | $\Delta_fH^\circ$ (kJ/mol) |
|---|---:|
| Methane | $-74.9$ |
| Carbon monoxide | $-110.5$ |
| Carbon dioxide | $-393.5$ |
| Water vapor | $-241.8$ |
| Ammonia | $-45.9$ |

For methane burning to vapor, $\Delta H^\circ=-393.5-2(241.8)+74.9=-802\,\mathrm{kJ/mol}$.

## How hot is a flame?

Let methane burn in air so quickly that no heat escapes. The energy has only one place to go: into the products. This gives the highest temperature that the flame can reach.

$$
H_{\rm reactants}(T_{\rm in})=H_{\rm products}(T_{\rm flame}).
$$

Estimate it first. Each mole of methane needs two moles of oxygen, which bring $7.5$ moles of nitrogen with them. The products are about $10.5$ moles of gas. At high temperature each has a heat capacity of about $38\,\mathrm{J/(mol\,K)}$, because [vibrations have opened](molecular-rotation-and-vibration.html). The rise is about $802{,}000/(10.5\times38)\approx2000\,\mathrm K$.

{{experiment:how-hot-is-a-flame}}

The full calculation gives $2338\,\mathrm K$. [Published values](https://en.wikipedia.org/wiki/Adiabatic_flame_temperature) are about $100\,\mathrm K$ lower. Our calculation assumed that every molecule burns completely. At such temperatures some carbon dioxide breaks into carbon monoxide and oxygen. **One molecule becomes one and a half, and heat favors more movers.** The equilibrium takes back part of the heat.

**Why does nitrogen matter?** It does not burn, but it must be heated. In pure oxygen the flame is much hotter, which is why welding torches use it. Extra air cools a flame. This is a useful control, because the hottest flames also turn some nitrogen into harmful oxides.

## How K moves with temperature

Differentiate $\ln K=-\Delta G^\circ/(RT)$ with respect to temperature. The same steps gave the [Clapeyron equation](why-a-fluid-splits-in-two.html#why-does-the-vapor-pressure-rise-so-steeply) at low pressure, and the result has the same form:

$$
\boxed{\frac{d\ln K}{dT}=\frac{\Delta H^\circ}{RT^2}}.
$$

This is the van 't Hoff equation. Evaporation is in fact a reaction, liquid ⇌ vapor, and its $K$ is the vapor pressure. If a reaction absorbs heat, heating promotes it. If it releases heat, heating opposes it. A graph of $\ln K$ against $1/T$ measures the heat of a reaction without a calorimeter.

<details class="scientific-extension">
<summary>Mathematics: deriving the van 't Hoff equation</summary>

Write $\ln K=-\sum_i\nu_i\mu_i^\circ/(RT)$. For any substance

$$
\frac{d}{dT}\left(\frac{\mu^\circ}{T}\right)=\frac1T\frac{d\mu^\circ}{dT}-\frac{\mu^\circ}{T^2}=-\frac{s^\circ}{T}-\frac{h^\circ-Ts^\circ}{T^2}=-\frac{h^\circ}{T^2}.
$$

Sum over the species with the factor $-\nu_i/R$.

</details>

## The compromise in every reactor

An exothermic reaction has a built-in conflict. Low temperature gives a high yield at equilibrium. High temperature gives speed. Worse, the reaction heats itself. In a reactor without cooling, the temperature climbs as the reaction proceeds, and the equilibrium yield falls to meet it.

Draw both curves in a diagram of conversion against temperature. The equilibrium curve falls. The energy balance rises in a straight line with the slope $C_P/(-\Delta H)$. The gas can go no farther than their crossing. Engineers therefore cool the gas and send it into a second bed, and then a third. Sulfuric acid and ammonia plants work this way.

## Worked example: hydrogen from methane

Most hydrogen today comes from methane and steam: ${\rm CH_4+H_2O\rightleftharpoons CO+3H_2}$. Choose the conditions.

1. **Reason.** Two molecules become four and the reaction absorbs much heat, $\Delta H^\circ=206\,\mathrm{kJ/mol}$. It wants high temperature and low pressure.
2. **At $1100\,\mathrm K$ and $1\,\mathrm{bar}$** with equal amounts, $93$ percent of the methane reacts.
3. **At $25\,\mathrm{bar}$** only $45$ percent reacts. Yet plants work at such pressures, because the gas is needed compressed, and compressing methane costs less than compressing four times as many molecules afterwards.
4. **Repair the yield.** Use three parts of steam for each part of methane. The conversion rises to $74$ percent. Extra steam also prevents carbon from depositing on the catalyst.
5. **Cool and shift.** In a second reactor, ${\rm CO+H_2O\rightleftharpoons CO_2+H_2}$ releases a little heat and gives more hydrogen at lower temperature.

Every kilogram of hydrogen made in this way brings at least $5.5\,\mathrm{kg}$ of carbon dioxide with it. That number follows from the atoms alone.

## What to watch for

- **State of the water.** If the steam condenses, the heat of burning methane is $890$ instead of $802\,\mathrm{kJ/mol}$. A condensing boiler collects the difference.
- **Temperature dependence of $\Delta H$.** It changes slowly, by the difference of heat capacities. Over a few hundred kelvins a constant value is often good enough.
- **More than one reaction.** Real mixtures choose among many products. One can also let a computer search for the lowest total Gibbs energy with fixed numbers of atoms, without writing any reactions.

## Right for the wrong reason?

**You see:** the yield of an exothermic reaction *rises* when you heat the reactor.

**A rival to "the theory is wrong":** you were not at equilibrium.

When it is cold, the reaction is limited by speed, and heat helps. When it is hot, it is limited by balance, and heat hurts. The yield has a peak between the two. Double the time in the reactor. On the cold side the yield grows, and on the hot side it does not.

## Test your intuition

Answer each question in words before opening the reply.

**Why does a candle flame go out in air with $15$ percent oxygen, although plenty of oxygen is left?**

<details><summary>Compare your reasoning</summary>

More nitrogen must be heated for each unit of fuel. The flame becomes cooler, and the reactions become too slow to sustain it.

</details>

**Two reactions have the same $\Delta H^\circ$, but one produces more gas molecules. Compare the slopes of $\ln K$ against $1/T$.**

<details><summary>Compare your reasoning</summary>

The slopes are equal, because they depend only on $\Delta H^\circ$. The curves are shifted by the entropy change.

</details>

**A reactor is cooled more strongly. An exothermic reaction then stops almost completely. Does this contradict the van 't Hoff equation?**

<details><summary>Compare your reasoning</summary>

No. The equilibrium yield has risen, but the reaction has become too slow to reach it. Equilibrium tells where a mixture would go and not how fast.

</details>
