---
{
  "title": "A sum of your own",
  "description": "Unzip a molecule that you have not met, and then write all of thermodynamics on one page from memory.",
  "format": "workbook",
  "level": "advanced",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Set up and use a sum for a new system without guidance.",
    "Summarize thermodynamics as one sum with different contents."
  ],
  "prerequisites": [
    "The earlier stops of this pathway."
  ],
  "concepts": [
    "partition-function-and-thermal-response",
    "cooperative-binding"
  ],
  "labs": [
    "build-a-ladder"
  ],
  "checks": {
    "melt": [
      {
        "id": "t-melt",
        "label": "Temperature where x = 1 (K) · Absolute tolerance 0.5",
        "target": 358.7,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Set RT ln g = ε, with R ln g = 92 J/(mol K)."
      }
    ]
  }
}
---

Two strands are joined like a zipper by $N$ links. The zipper can open only from one end, link by link. To open a link costs the energy $\varepsilon$. But an open link flaps about freely and has $g$ states, where a closed one has a single state.

This is a rough picture of DNA in warm water. No page of this book has solved it for you. You have all you need.

## [guess] Guess first

You warm the zipper slowly. Does it open little by little, or all at once? Does the answer depend on its length?

### Solution

Think of the lone site and the crystal before you write down your guess.

## [list] List, weigh, add

Which states does the zipper have? Write the weight of a state with $s$ open links. Use the short form $x=g\,e^{-\varepsilon/k_BT}$ and add up.

### Solution

$s=0,1,\dots,N$, each with $g^s$ ways and the energy $s\varepsilon$. The weight is $x^s$ and

$$
Z=\sum_{s=0}^Nx^s=\frac{1-x^{N+1}}{1-x}.
$$

## [melt] Ask

Without any calculation: what does the zipper do for $x\ll1$ and for $x\gg1$? What is special at $x=1$? Typical values for DNA are $\varepsilon=33\,\mathrm{kJ/mol}$ and $R\ln g=92\,\mathrm{J/(mol\,K)}$. Find the temperature where $x=1$.

### Solution

For small $x$ only $s=0$ counts, and the zipper is closed. For large $x$ the last term wins, and it is open. At $x=1$ every state has the same weight. The zipper wanders over its whole length, and on average it is half open.

$T=\dfrac{\varepsilon}{R\ln g}=\dfrac{33000}{92}=358.7\,\mathrm K$, or $86\,^\circ\mathrm C$. It is $\Delta h/\Delta s$, as for ice.

## [length] The long and the short

The average open fraction follows from $\langle s\rangle=x\,\dfrac{\partial\ln Z}{\partial x}$. It has these values:

| Links | $5\,\mathrm K$ below | $1\,\mathrm K$ below | at $358.7\,\mathrm K$ | $1\,\mathrm K$ above | $5\,\mathrm K$ above |
|---|---|---|---|---|---|
| 1 | 0.46 | 0.49 | 0.50 | 0.51 | 0.54 |
| 20 | 0.25 | 0.44 | 0.50 | 0.56 | 0.74 |
| 200 | 0.03 | 0.16 | 0.50 | 0.84 | 0.97 |

Show how $\langle s\rangle$ follows from the sum. What do the three rows remind you of?

### Solution

$x\,\dfrac{\partial}{\partial x}x^s=s\,x^s$. So the slope multiplies each term by its own $s$, and dividing by $Z$ gives the average. It is the crank for a new handle.

One link is the lone site. Two hundred links come close to a crystal that melts at a sharp temperature. A sharp change does not need a sharp cause. It needs many parts that act together.

## [doubt] Attack your model

Name two things that real DNA can do and your zipper cannot. For each, say what you would change in the list of states.

### Solution

It can open in the middle and form a bubble: add states with two boundaries. It can separate completely into two strands, which then have the whole tube for themselves: add the states of translation, and the result will depend on the concentration. Links differ, and G with C holds more firmly than A with T: give each link its own $\varepsilon$. Water and ions change $\varepsilon$ and $g$.

In every case you change the *list*. The rest of the method stays.

## [ledger] One page

Take an empty page and draw four columns: what the textbook gives you, what goes into the sum, what comes out, and what the model misses. Fill it for as many stops as you can remember. Only then open the solution.

### Solution

| Textbook law | In the sum | Out of the sum |
|---|---|---|
| Heat runs downhill | all divisions of the energy | equal slopes of $\ln\Omega$, temperature |
| Air on a mountain | $mgh$ | $e^{-mgh/k_BT}$ |
| $dU=T\,dS-P\,dV$ | any levels | changes of chances and of levels |
| $PV=nRT$, $PV^{5/3}$ | levels as $V^{-2/3}$ | $Z\propto VT^{3/2}$ |
| Entropy of a gas, $\mu$ | atoms without names | $-k_BT\ln(q/N)$ |
| Heat capacity, sound | turning and bending | $\gamma$ |
| $1-T_c/T_h$ | any levels with a knob | unchanged chances |
| Vapor pressure | sites with addresses | $e^{-u_0/k_BT}$ against many states |
| Langmuir | $1+$ one more term | $P/(P+P_{1/2})$ |
| $K$ of a reaction | states of partners | a ratio of sums |
| $B(T)$ | one pair | room lost minus lingering |
| Boiling | $V-Nb$ and $a/V$ | a hump and a ruler |
| Freezing point, Raoult, osmosis | places for strangers | $RT\ln x$ |
| Blue sky | a window for particles | variance and compressibility |

## [close] Say it with everything closed

A friend says: "Statistical mechanics is an extra chapter for people who like mathematics." Answer in three sentences. Then name two questions about the world that no sum of this kind can answer.

### Solution

Your answer could say that the laws are the results, and the list of states is the reason for them. It could add that the reason also predicts numbers nobody has measured yet, and shows where a law will fail.

The sum does not say *how fast*. Diamond should turn into graphite, and it does not in your lifetime. And it does not cover what is held away from equilibrium, like the weather or a living cell. It tells you where they would end if you left them alone.

Now choose any [article](../textbook/index.html) of the book, and look for its list of states before you read. Or bring [a question of your own](a-question-of-your-own.html).
