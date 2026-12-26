---
{
  "title": "The pressure that went missing",
  "description": "Have an AI calculate an ammonia yield, and let one sum reveal which question the program really answered.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Use a balance to test a reaction calculation.",
    "Tell a real-gas effect from a mistake that has the same direction."
  ],
  "prerequisites": [
    "Reaction equilibrium in ideal gases."
  ],
  "concepts": [
    "testing-an-ai",
    "reaction-balance",
    "reaction-pressure"
  ],
  "labs": [
    "balance-of-a-reaction"
  ],
  "checks": {
    "known": [
      {
        "id": "low-yield",
        "label": "Ammonia in the gas at 1 bar (%) · Absolute tolerance 0.005",
        "target": 0.24,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "With so little reaction, take the partial pressures of the feed, 0.25 and 0.75 bar."
      }
    ],
    "sum": [
      {
        "id": "pressure-sum",
        "label": "Sum of the partial pressures in the program at 200 bar (bar) · Absolute tolerance 1.5",
        "target": 162.5,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "Four moles of feed lose one mole for each mole of ammonia. The program divides by four in every case."
      }
    ]
  }
}
---

Nitrogen and hydrogen, mixed one to three, react at $450\,^\circ\mathrm C$ to form ammonia:

$$
\tfrac12\,{\rm N_2}+\tfrac32\,{\rm H_2}\rightleftharpoons{\rm NH_3},\qquad K=0.00738 .
$$

You want the share of ammonia in the gas at pressures from $1$ to $1000\,\mathrm{bar}$, when the pressure is held constant while the reaction runs. Treat the gas as ideal.

If you do not use an AI, take [this program](../downloads/working-with-ai/ammonia_yield.py). It was written for this workbook.

## [expect] What do you expect?

Does the yield rise or fall with pressure? How far can it go at very high pressure in this model?

### Solution

Two molecules become one, so squeezing helps, and the yield rises. In an ideal gas nothing stops it, and at an extreme pressure the reaction would run almost to the end.

## [known] A case you can do by hand

At $1\,\mathrm{bar}$ almost nothing reacts. Use this to calculate the share of ammonia without solving an equation.

### Hint: Who has changed?

The partial pressures of nitrogen and hydrogen are practically those of the feed.

### Solution

$P_{\rm NH_3}\approx0.00738\times0.25^{1/2}\times0.75^{3/2}=0.0024\,\mathrm{bar}$, or $0.24$ percent.

## [brief] Write the brief

Ask an AI for the program. What must a stranger know about the experiment besides the reaction, the temperature, and the pressure?

### Hint: What is held fixed?

The number of molecules changes. What happens to the volume and to the pressure?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. Calculate the ideal-gas equilibrium of 1/2 N2 + 3/2 H2 = NH3 for a feed of 1 mol N2 and 3 mol H2. The total pressure is held constant during the reaction, and the volume adjusts. The equilibrium constant is 0.00738 with a standard pressure of 1 bar. Print the conversion, the mole fraction of ammonia, the number of nitrogen and hydrogen atoms, and all partial pressures with their sum, for five pressures. Before you write it, list what my description leaves open.

The sentence about constant pressure is the important one.

## [run] Run it

The supplied program prints this. Which checks does it pass?

| $P$ (bar) | Ammonia in the gas (%) | N atoms | H atoms |
|---|---|---|---|
| $1$ | $0.24$ | $2.000$ | $6.000$ |
| $10$ | $2.24$ | $2.000$ | $6.000$ |
| $50$ | $9.08$ | $2.000$ | $6.000$ |
| $200$ | $23.06$ | $2.000$ | $6.000$ |
| $1000$ | $46.61$ | $2.000$ | $6.000$ |

### Solution

It agrees with your value at $1\,\mathrm{bar}$, the yield rises with pressure, and all the atoms are there. The balance of atoms is a strong test. Here it tells you that the reaction was written correctly, and no more.

## [colleague] A good explanation

The [article](../concepts/when-molecules-react.html#worked-example-the-problem-haber-faced) finds $26$ percent at $200\,\mathrm{bar}$ with the same ideal-gas model. Somebody who does not notice "the same model" says: "At $200\,\mathrm{bar}$ the gas is not ideal. Its fugacity coefficients shift the result toward ammonia. That is the missing part." Is this a good explanation?

### Hint: Two questions

Is the statement true? Can it explain *this* gap?

### Solution

The statement is true. It has the right direction and even a reasonable size. It cannot explain this gap, because both numbers come from an ideal gas.

If you had compared the program with a measurement, you would not have had this protection. The mistake and a real effect point the same way, and the true physics would have covered up the mistake. So compare a model with *the same model* first and with nature second.

## [sum] One more balance

At $200\,\mathrm{bar}$ the extent of the reaction in the program is $0.750\,\mathrm{mol}$. Add up its partial pressures.

### Hint: How the program does it

It calculates $P_i=n_iP/4$, where $4$ is the number of moles in the feed.

### Solution

After the reaction $4-0.750=3.250$ moles are left. The sum is $200\times3.250/4=162.5\,\mathrm{bar}$. The rest of the pressure, $37.5\,\mathrm{bar}$, has gone missing. Partial pressures must add up to the pressure. This balance is as simple as the balance of atoms, and it finds what the other one cannot.

At $1\,\mathrm{bar}$ the number of moles hardly changes, so the hand calculation did not notice. A reaction such as ${\rm H_2+D_2\rightleftharpoons2HD}$ would not have noticed at any pressure.

## [other] A right answer to another question

The program is wrong for a vessel at constant pressure. Is there an experiment for which every one of its numbers is right?

### Hint: Four moles

When does $P_i=n_iP/4$ hold? Write the ideal-gas law for one species, before and after.

### Solution

Yes. $P_i=n_iRT/V$ with a constant volume. Fill a **rigid** vessel to $200\,\mathrm{bar}$ at $450\,^\circ\mathrm C$ and let it react. Molecules disappear, and the pressure falls to $162.5\,\mathrm{bar}$. At this lower pressure the equilibrium contains less ammonia, $23$ percent instead of $26$.

So the program is not nonsense. It quietly answers a different question, and nobody told it which one was meant, or it did not listen. For a flow reactor at constant pressure, change one line: divide by the number of moles that are present now.

## [repair] Check the repair

After the repair the program gives $26.15$ percent at $200\,\mathrm{bar}$. Name two checks that this new number must pass.

### Solution

The partial pressures add up to $200\,\mathrm{bar}$. And with them, $P_{\rm NH_3}/(P_{\rm N_2}^{1/2}P_{\rm H_2}^{3/2})$ gives $K$ again: the pressures are $52.3$, $36.9$, and $110.8\,\mathrm{bar}$, and the ratio is $0.0074$. You can do this with a pocket calculator, without knowing how the program found the answer. To *check* a solution is often much easier than to find it. Look for such checks whenever an AI has done the finding.

## [close] Close everything

Close the AI and this page. In five sentences, explain why the atoms balanced although the program was wrong. Then predict: the same mistake is made for ${\rm CH_4+H_2O\rightleftharpoons CO+3H_2}$, where two molecules become four. Does the program now give too much or too little hydrogen?

### Hint: Think of the rigid vessel

What happens to the pressure in it while this reaction runs? Does that help the reaction or hinder it?

### Solution

Too little again. In the rigid vessel the pressure *rises*, because molecules are created. A higher pressure hinders a reaction that creates molecules. Many people expect the opposite sign, because the change in the number of molecules has the opposite sign. But the effect of pressure on the reaction has changed its sign as well. In a rigid vessel the pressure always moves against the reaction.

Your explanation is complete if it says that atoms are counted correctly in both cases, that the number of molecules changes, and that the pressure must be shared among those that are present.
