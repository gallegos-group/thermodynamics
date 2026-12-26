---
{
  "title": "Three machines for sale",
  "description": "You are the examiner, and the AI plays the inventor. Two balances are enough to judge machines that you have never seen.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Use energy and entropy balances to judge any cyclic machine.",
    "Explain why some heat must be given away."
  ],
  "prerequisites": [
    "Heat, work, and entropy."
  ],
  "concepts": [
    "testing-an-ai",
    "carnot-bound",
    "cycle-feasibility"
  ],
  "labs": [
    "cyclic-engine-feasibility"
  ],
  "checks": {
    "known": [
      {
        "id": "least-rejected-heat",
        "label": "Least heat to the cold body (J) · Absolute tolerance 2",
        "target": 500,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "The hot body loses 1000/600 J/K of entropy. How much heat at 300 K carries this much?"
      }
    ],
    "heatpump": [
      {
        "id": "least-pump-work",
        "label": "Least work for 10 000 J of heat (J) · Absolute tolerance 5",
        "target": 683,
        "abs_tol": 5,
        "rel_tol": 0,
        "feedback": "Multiply the delivered heat by 1 − 273/293."
      }
    ]
  }
}
---

Inventors come to your office. Each one has a sealed machine and big promises. You may not open the box. You know only what goes in and what comes out in one full cycle. Can you still tell who is wrong?

For a short reading, take [engines in plain words](../concepts/engines-refrigeration-and-property-diagrams.html#in-plain-words). Here an AI plays the inventor. If you do not use an AI, [this program](../downloads/working-with-ai/machines_for_sale.py) makes the offers. It was written for this workbook.

## [guess] Guess first

A machine takes $1000\,\mathrm J$ of heat from a body at $600\,\mathrm K$. It can give heat to a body at $300\,\mathrm K$. How much work can it deliver at best: all $1000\,\mathrm J$, or less? If less, who takes the rest, and why?

### Solution

Keep your number. If you wrote "less, because of friction", note that down. You will see whether friction has anything to do with it.

## [known] The drain

Heat $Q$ that leaves a body at $T$ takes the entropy $Q/T$ with it. Work carries none. The machine returns to its starting state after each cycle, so it cannot keep any entropy. How much heat must at least go to the body at $300\,\mathrm K$?

### Solution

With $1000\,\mathrm J$ from $600\,\mathrm K$ come $1.667\,\mathrm{J/K}$. The cold body must receive at least this much, and $300\,\mathrm K\times1.667\,\mathrm{J/K}=500\,\mathrm J$. So at most $500\,\mathrm J$ can become work. We assumed no friction at all. **The cold body is the drain for the entropy.**

## [examine] Three offers

Each machine takes $1000\,\mathrm J$ per cycle from a body at $600\,\mathrm K$. Judge them.

| Offer | Work delivered | Heat to a body at $300\,\mathrm K$ |
|---|---|---|
| A | $600\,\mathrm J$ | $400\,\mathrm J$ |
| B | $450\,\mathrm J$ | $450\,\mathrm J$ |
| C | $400\,\mathrm J$ | $600\,\mathrm J$ |

### Hint: Two questions for every offer

Is the energy balanced? Does the total entropy fall?

### Solution

- **A** balances its energy. But the cold body gains $1.333\,\mathrm{J/K}$ while the hot one loses $1.667$. The world would lose $0.333\,\mathrm{J/K}$ in every cycle. Impossible.
- **B** stays below $50\%$, so many people accept it. But $100\,\mathrm J$ are missing in every cycle. Impossible, or something has been hidden from you.
- **C** balances its energy and creates $0.333\,\mathrm{J/K}$. Possible. It is not the best machine, since it gives up $100\,\mathrm J$ of work that a perfect one would deliver.

A formula for the best efficiency catches A and misses B. You need both balances.

## [brief] Let the AI be the inventor

Ask an AI to make offers that try to deceive you. What must you forbid, so that you can still learn something?

### Solution

A brief could be:

> Play an inventor who sells sealed machines that run in cycles. Make me five offers, one at a time. Each offer names every body that the machine touches, its temperature in kelvin, and all heats and the work in joules per cycle. Some offers must be possible and some impossible, and an impossible one should look attractive. Do not tell me which is which. After I give my verdict and my reason, answer as the inventor would and defend your machine. Only when I say "open the box", give the energy balance and the total entropy change in numbers.

The program makes offers without the acting. Judge at least five.

## [judge] Judge the judge

The AI says "Correct!" or "Wrong!" at the end. Why should you calculate both balances yourself all the same?

### Solution

An AI can invent an offer that it believes to be impossible and slip in its arithmetic. It may also give in when you argue firmly, although you are wrong. Your two balances need four divisions and one sum, and they do not care who is more convincing.

If the AI and your numbers disagree, show it your balance and ask for the first wrong line. One of you will learn something.

## [twist] An offer that no formula covers

A machine takes $1000\,\mathrm J$ from $600\,\mathrm K$. It gives $300\,\mathrm J$ to a body at $400\,\mathrm K$ and $300\,\mathrm J$ to a body at $300\,\mathrm K$. It delivers $400\,\mathrm J$. Is it possible? Which temperature would you put into the formula $1-T_C/T_H$?

### Solution

The energy balances. The entropy changes by $\tfrac{300}{400}+\tfrac{300}{300}-\tfrac{1000}{600}=+0.083\,\mathrm{J/K}$. It is possible, and almost perfect. The formula has no place for two cold bodies. **Remember the balance and not the formula.** The formula is what the balance says in one special case.

## [heatpump] More out than in?

A heat pump takes heat from the winter air at $273\,\mathrm K$ and delivers $10\,000\,\mathrm J$ to a room at $293\,\mathrm K$. An inventor needs $1000\,\mathrm J$ of work for this. Fraud? Calculate the least work.

### Solution

The least work is $10\,000\times(1-273/293)=683\,\mathrm J$. The offer needs $1000\,\mathrm J$, so it is possible. Nine tenths of the heat come from the cold air. The work only lifts it. The offer would be impossible at $600\,\mathrm J$.

## [close] Close everything

Close the AI and this page. In five sentences, explain to an inventor why no clever design can turn all the heat into work. Then predict: the river that cools a power plant gets colder in winter. Does the same boiler deliver more or less work, and why?

### Solution

More. Each joule that goes to a colder river carries more entropy away, so fewer joules have to be given up.

A complete explanation says that heat brings entropy and work does not, that a cycle cannot store entropy, and that somebody must take it. If you still wrote that friction is the reason, go back to the second part. The limit holds without any friction.
