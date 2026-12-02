<!-- Ideal-gas isotherms and work | Derive the pressure–volume relation at fixed temperature and use it to calculate reversible expansion work. -->
## Equation of state

For an ideal gas with amount $n$ in moles and absolute temperature $T$, the pressure at volume $V$ is

$$
P(V) = \frac{nRT}{V}.
$$

At constant $n$ and $T$, doubling $V$ halves $P$. The slope is negative everywhere on the isotherm.

## Reversible isothermal work

Use the convention that work done **by** the system is positive. In the reversible limit, the boundary pressure equals the system pressure, so expansion from $V_1$ to $V_2$ gives

$$
W_{\mathrm{by}} = \int_{V_1}^{V_2} P(V)\,\mathrm{d}V
= nRT \ln\!\left(\frac{V_2}{V_1}\right).
$$

### Worked example

For $n=1.00\,\mathrm{mol}$ at $T=300\,\mathrm{K}$ expanding from $10.0$ to $20.0\,\mathrm{L}$, the gas does approximately $1.73\,\mathrm{kJ}$ of work. For an ideal gas, internal energy depends only on temperature, so the gas absorbs the same amount of heat during the isothermal expansion.

Explore the pressure–volume curve in the [Computational Laboratory](../lab/ideal-gas.html), or [download the Python example](../downloads/ideal_gas.py).
