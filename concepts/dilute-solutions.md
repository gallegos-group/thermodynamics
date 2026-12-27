<!-- Dilute solutions | Explain fizzy drinks, salted roads, kidneys, and desalination with one logarithm. -->
**Play first.** One glass of water holds sugar, another the same number of moles of table salt. Which one freezes at the lower temperature? Would a different sugar change anything? [Try it](../lab/mixtures.html#strangers-in-a-crowd) before you read why.

## In plain words

Put 2 strangers among 98 water molecules, and let the strangers be of a kind that cannot leave the liquid. At the surface, two of a hundred places are now held by somebody who never evaporates. Fewer water molecules leave. The vapor pressure falls by 2%.

Notice what you did *not* need to know. Not what the strangers are, and not whether they are large or small. **You only counted heads.**

The same count explains more than a glass of sugar water. Ice in contact with the solution gets fewer visitors from the liquid, while its own molecules leave as before. So it melts, unless you cool it. One mole of particles in a kilogram of water lowers the freezing point by 1.86 °C. Seawater contains about 1.1 moles of ions per kilogram, and so you expect it to freeze near −2 °C. It does.

And if two solutions are separated by a wall that lets only water pass, the water goes to the side with more strangers. It pushes with a pressure that you can calculate by treating the strangers as an ideal gas. For the sea this is 27 bar. It is the least pressure you need to press fresh water out of it.

## A few strangers in a crowd

A liter of seawater contains about $35\,\mathrm g$ of salt. That is about two salt particles for every hundred water molecules. How much can so few strangers do?

Quite a lot. They stop water from freezing at $0\,^\circ\mathrm C$. They can hold up a column of water $280$ meters high. And we will find that it does not matter much who they are. It matters how many.

## Two simple limits

Near purity life is simple for both partners.

**The solvent.** Nearly every neighbor of a water molecule is still water. Its activity coefficient is one, and Raoult's law holds: $\mu_1=\mu_1^*+RT\ln x_1$.

**The solute.** Every stranger is surrounded by solvent only. Doubling their number doubles their pressure without changing their surroundings. So the partial pressure is proportional to the amount, with a constant that depends on the pair:

$$
y_iP=H_i\,x_i,\qquad H_i=\gamma_i^\infty P_i^{\rm sat}.
$$

This is **Henry's law**. The constant describes a molecule alone in a foreign liquid. For a gas such as oxygen, far above its critical temperature, there is no $P^{\rm sat}$, and $H$ is measured directly. [Large compilations](https://acp.copernicus.org/articles/23/10901/2023/acp-23-10901-2023.html) exist for water.

The Gibbs–Duhem equation ties the two limits together. Where the solute follows Henry's law, the solvent must follow Raoult's law.

**Fizzy water.** Carbon dioxide dissolves to about $0.033\,\mathrm{mol/L}$ per bar at $25\,^\circ\mathrm C$. A bottle at $4\,\mathrm{bar}$ holds $0.13\,\mathrm{mol/L}$, almost six grams per liter. Open it, and the gas above the liquid is air with almost no carbon dioxide. The solution is suddenly supersaturated. Bubbles form where a scratch helps them to start. Warm soda goes flat faster, because dissolving releases energy and heating favors the escaped state.

## Properties that only count heads

Add solute that stays in the liquid. The chemical potential of the solvent falls by $RT\ln x_1\approx-RTx_2$. This small drop has several visible effects. They are called **colligative**, because they depend on the number of solute particles and not on their kind.

**Freezing.** Ice consists of pure water and is not affected. The liquid has become more comfortable, so ice must be colder to compete. The freezing point falls by

$$
\Delta T_{\rm fus}\approx\frac{RT_{\rm fus}^2}{\Delta h_{\rm fus}}\,x_2 .
$$

For water this is $1.86\,\mathrm K$ for each mole of particles per kilogram.

**Boiling.** The vapor also contains only water. The liquid must be hotter to match it, by $0.51\,\mathrm K$ for each mole per kilogram. This is smaller, because boiling has a larger entropy change than melting, and the same drop in $\mu$ is made up over a smaller range of temperature.

**Osmosis.** Separate pure water from a solution by a membrane that only water can cross. Water flows into the solution, where its chemical potential is lower. It stops when extra pressure on the solution makes up the difference.

$$
v_1\,\Pi=-RT\ln x_1\approx RTx_2\qquad\Longrightarrow\qquad\boxed{\Pi\approx cRT}.
$$

Here $c$ is the concentration of dissolved particles. This **osmotic pressure** has the form of the ideal-gas law. Jacobus van 't Hoff noticed it in the 1880s. Is it a coincidence? No. Dilute solute particles move independently, just as gas molecules do. The solvent takes the place of empty space, and both pressures count independent movers.

{{experiment:strangers-in-a-crowd}}

## Worked example: fresh water from the sea

How much work does it take to press fresh water out of the sea?

1. **Count.** Seawater has about $1.1\,\mathrm{mol}$ of dissolved ions per liter.
2. **Pressure.** $\Pi=1.1\times0.0831\times298=27\,\mathrm{bar}$. A pump must push harder than this.
3. **Least work.** Pressing a cubic meter through the membrane at $27\,\mathrm{bar}$ takes $2.7\,\mathrm{MJ}$, or $0.76\,\mathrm{kWh}$.
4. **A more realistic target.** The remaining brine becomes saltier. If half of the seawater is recovered, the average is $0.76\times2\ln2=1.05\,\mathrm{kWh}$.
5. **Test.** A published analysis gives [about $1\,\mathrm{kWh/m^3}$ as the minimum at this recovery, and $3$ to $4.5$ for modern plants](https://dspace.mit.edu/bitstream/1721.1/121018/1/LIENHARD-Entropy-desalination-IMECE-2018-pdfA2b.pdf). Compare evaporation. Boiling a cubic meter takes about $630\,\mathrm{kWh}$ of heat. This explains why membranes replaced simple stills.

## Cells, trees, and polymers

A red blood cell holds about $0.3\,\mathrm{mol/L}$ of dissolved particles, which corresponds to about $7.5\,\mathrm{bar}$. Put it in pure water, and it swells and bursts. This is why infusions contain salt. Drinking seawater makes thirst worse, because the body must use more water than it gains to remove the salt.

Osmotic pressure can also weigh molecules. One gram of a polymer with a molar mass of $100{,}000\,\mathrm{g/mol}$ in $100\,\mathrm{mL}$ lowers the freezing point by an unmeasurable $0.0002\,\mathrm K$. Its osmotic pressure is $2.5\,\mathrm{mbar}$, or $2.5\,\mathrm{cm}$ of water. A ruler is enough.

## Where the simple limits end

As the strangers become more numerous they begin to meet. The osmotic pressure then has a [virial expansion](pairs-and-the-virial-expansion.html) like a gas, with a second coefficient that describes pairs of solute particles in the solvent:

$$
\frac{\Pi}{RT}=c+B_2c^2+\dots
$$

For salts the ideal law fails much earlier. Ions feel each other over long distances. That is the next article.

## Right for the wrong reason?

**You see:** the freezing point falls in proportion to the number of dissolved particles.

**A rival:** the solute attracts the water and holds it back.

Then sugar, urea, and alcohol should differ, because they hold water with different strength. At equal numbers they agree in the dilute limit. Counting explains this, and holding does not. The rival returns at higher concentration, where the substances do begin to differ. The deviation is where the attraction can be seen. You can watch it happen in [a strong brine](how-crystals-dissolve.html#salt-on-the-road).

## Test your intuition

Answer each question in words before opening the reply.

**Which lowers the freezing point of a kilogram of water more: a mole of sugar or a mole of table salt?**

<details><summary>Compare your reasoning</summary>

Salt, by almost a factor of two. It separates into two ions, and the effect counts particles. It is slightly less than a factor of two, because the ions attract each other.

</details>

**Fish suffocate in warm water, although fish and water are otherwise unharmed. Why?**

<details><summary>Compare your reasoning</summary>

Oxygen is less soluble at higher temperature, because dissolving releases energy. Less oxygen is available while the metabolism of the fish needs more.

</details>

**Why does the osmotic pressure not depend on the kind of membrane?**

<details><summary>Compare your reasoning</summary>

It is fixed by the chemical potentials on both sides. If two membranes gave different pressures, connecting them would create a flow that runs forever.

</details>
