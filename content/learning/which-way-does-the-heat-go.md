---
{
  "title": "Which way does the heat go?",
  "description": "A tempting rule about energy passes the first test. Count arrangements to find out what really becomes equal.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Predict the direction of heat from numbers of arrangements.",
    "Tell apart equal temperature and equal energy per unit."
  ],
  "prerequisites": [
    "Counting arrangements and the logarithm."
  ],
  "concepts": [
    "testing-an-ai",
    "thermal-equilibrium-and-temperature"
  ],
  "labs": [
    "thermal-contact"
  ],
  "checks": {
    "known": [
      {
        "id": "gain-of-one-step",
        "label": "Factor by which the arrangements grow · Absolute tolerance 0.03",
        "target": 2.05,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "A loses one upper unit: 10/91. B gains one: 950/51. Multiply."
      }
    ],
    "rival": [
      {
        "id": "two-quanta-step",
        "label": "Factor for one step from B to A · Absolute tolerance 0.05",
        "target": 3.19,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "A gains two upper units: (90 × 89)/(11 × 12). B loses one: 50/951."
      }
    ]
  }
}
---

Two bodies touch. Heat flows until something is equal on both sides. You have a word for it, *temperature*. But what is it that becomes equal?

For a short reading, take [temperature in plain words](../concepts/thermal-equilibrium-and-temperature.html#in-plain-words). If you do not use an AI, take [this program](../downloads/working-with-ai/thermal_contact.py). It was written for this workbook.

The bodies are made of units that are either down or up. A unit that is up holds one quantum of energy. Body A has $100$ units, and $10$ are up. Body B has $1000$ units, and $50$ are up.

## [guess] Guess first

B holds five times as much energy as A. The two bodies touch. Which way does the energy flow, and when does it stop? Give a rule that you could tell a friend.

### Solution

Keep your rule, word for word. Two rules are popular: "from more energy to less" and "until every unit has the same share of the energy". Both will be tested.

## [known] Move one quantum by hand

One quantum moves from A to B. By which factor does the total number of arrangements change?

### Hint: One unit at a time

When one of $10$ upper units among $100$ goes down, the number of arrangements of A changes by the factor $10/91$. There were $10$ ways to go down, and there will be $91$ ways to come back.

### Hint: Body B

One of $950$ lower units goes up, and afterwards $51$ could come down.

### Solution

A changes by $10/91=0.110$ and B by $950/51=18.6$. Together this is $2.05$. There are twice as many arrangements after the move. The other direction gives $\tfrac{90}{11}\cdot\tfrac{50}{951}=0.43$.

So the energy flows from A to B, from the body with *less* energy to the body with more. The rule "from more to less" is dead after one line of arithmetic.

## [brief] Write the brief

Ask an AI for a program that finds the split of the energy with the most arrangements. What does it need to know?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. Body A has 100 units, body B has 1000. Each unit is down (energy 0) or up. An upper unit holds 1 quantum in A and g quanta in B, where g is a setting. The total energy is fixed. For every possible split, calculate the logarithm of the number of arrangements. Print the best split, the average split when all arrangements are equally likely, and the energy per unit in both bodies. Before you write it, list what my description leaves open.

Ask for the logarithm. The numbers themselves are far too large.

## [run] Run it

Start with $10$ units up in A and $50$ in B, one quantum each. The program finds an average of $5.45$ units up in A and $54.55$ in B. A text about this result could say:

> Energy flows until every unit holds the same share. Here it is 0.0545 quanta per unit in both bodies. Equal energy per unit is what we call equal temperature.

This text was written for the workbook. Is it right?

### Solution

The number is right. $60$ quanta over $1100$ units are $0.0545$. The explanation fits everything that you have seen so far. That does not make it true. Both bodies are made of the same kind of unit, so anything that depends only on the units would be equal in both. To test the rule you must make the bodies different.

## [rival] Give the rule a chance to fail

Now an upper unit in B holds *two* quanta. Start with $10$ units up in A and $50$ in B as before. Now both bodies hold $0.1$ quanta per unit. The rule says that nothing happens. Let one unit of B go down and give its two quanta to A. By which factor does the number of arrangements change?

### Hint: Two units go up in A

First $90$ can go up and $11$ could come back, then $89$ and $12$.

### Solution

$$
\frac{90\cdot89}{11\cdot12}\cdot\frac{50}{951}=60.7\times0.0526=3.19 .
$$

The arrangements triple, so energy flows although the energy per unit was equal. The rule is wrong.

## [equal] What does become equal?

Run the program with two quanta for B. It gives on average $18.05$ units up in A and $45.98$ in B. Calculate $\epsilon/\ln\left(\frac{\text{down}}{\text{up}}\right)$ for both bodies, with $\epsilon=1$ for A and $\epsilon=2$ for B.

### Solution

A gives $1/\ln(81.95/18.05)=0.661$ and B gives $2/\ln(954.0/45.98)=0.660$. The energies per unit are $0.18$ and $0.09$ and are not equal at all.

The quantity that agrees is $k_BT$. The ratio down/up is the factor that one more quantum step brings, and its logarithm per quantum is the slope of the entropy. **At equilibrium, one more quantum would buy the same number of new arrangements in both bodies.** The small difference in the last digit comes from the finite size of A.

## [question] Ask well

Suppose an AI had given you the explanation in quotation marks. Which question would let it find its own mistake?

### Solution

For example: "Try two bodies whose units need different energies to go up. Does your rule still hold?" A rule should be tested where its rivals disagree with it. With identical units, all the rivals agree.

## [close] Close everything

Close the AI and this page. In five sentences, explain what temperature is without using the word "hot". Then predict: a gram of helium and a gram of water at the same temperature. Do they hold the same energy per gram? If they touch, does anything flow?

### Solution

They hold very different energies, and nothing flows. Water has many more ways to store energy. What agrees is the gain in arrangements for one more joule.

A complete explanation says that energy goes where it buys more arrangements, that the trade stops when both sides pay the same price, and that the price is $1/T$.
