---
{
  "title": "Two programs, one histogram",
  "description": "Have an AI write a small simulation, then find out whether you can believe it.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Test a program on a case that you can count by hand.",
    "Explain why a hidden choice changes which arrangements appear."
  ],
  "prerequisites": [
    "Playing with probability, or the exponential distribution of energy."
  ],
  "concepts": [
    "testing-an-ai",
    "stochastic-energy-exchange"
  ],
  "labs": [
    "compare-two-programs"
  ],
  "checks": {
    "known": [
      {
        "id": "empty-by-hand",
        "label": "Chance that a unit is empty (%) · Absolute tolerance 0.5",
        "target": 50,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Choose one unit and count the arrangements in which it holds nothing."
      }
    ],
    "why": [
      {
        "id": "empty-in-b",
        "label": "Chance that a unit is empty in program B (%) · Absolute tolerance 0.3",
        "target": 44.44,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "The arrangement (1,1,0) appears twice as often as (2,0,0). Weight the six arrangements, then divide by the total weight."
      }
    ]
  }
}
---

You will need a way to run a short Python program and, if you like, an AI. Two finished programs are supplied, [program A](../downloads/working-with-ai/energy_exchange_a.py) and [program B](../downloads/working-with-ai/energy_exchange_b.py). They were written for this workbook, and the experiment runs both rules in your browser. So you can do everything without an AI as well.

The model: units hold whole quanta of energy. At each move, a unit chosen at random gives one quantum to another unit.

## [known] First, a case you can count

Do this before you ask anybody for a program. Three units share two quanta. List all arrangements. If they are equally likely, what is the chance that a chosen unit is empty?

### Hint: Two kinds of arrangement

Both quanta can be on one unit, or on two different units.

### Solution

There are six: $(2,0,0)$, $(0,2,0)$, $(0,0,2)$, $(1,1,0)$, $(1,0,1)$, and $(0,1,1)$. The first unit is empty in $(0,2,0)$, $(0,0,2)$, and $(0,1,1)$. The chance is $3/6=50\%$. This number is your test, and you have fixed it before seeing any program.

## [brief] Write the brief

Ask an AI for the program. Describe the model so that a stranger could write it. Then read your own text again. Which question about the rule have you left open?

### Hint: Follow one unlucky move

What happens if the unit that should give has nothing?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. N units share Q quanta of energy. At each move, pick two different units at random, and the first gives one quantum to the second. Count, after every move, how many units hold 0, 1, 2, ... quanta, and print the average shares. Let me set N, Q, the number of moves, and the seed. Before you write the program, list every choice that my description leaves open.

The open question is the empty giver. You can let the move pass without any change, or you can draw again until you find a giver that has energy. Program A does the first and program B the second. Both sound harmless. If your AI did not mention this choice, it made the choice for you. Look for the line.

## [run] Look at a large crowd

Run your program, or A and B, with $50$ units and $100$ quanta. Would you accept the result?

### Solution

Both draw a falling exponential. The share of empty units comes out near $33\%$ in both. With all arrangements equally likely it is $(N-1)/(N+Q-1)=49/149=32.9\%$. By eye you would accept either program.

## [small] Use your test

Now run three units with two quanta, for at least $100\,000$ moves. Compare with your count. Repeat it with another seed.

### Solution

Program A gives $50\%$ and program B gives $44\%$. Another seed changes the first decimals, but not the difference. So it is not noise. One extra line in the program has changed the answer.

## [why] Find the reason

Program B is wrong by a definite amount, so there must be a definite reason. Ask your AI what the difference is, or think it through yourself. Then calculate the $44\%$.

### Hint: Think of waiting

In program A, how many moves on average does it take to leave $(2,0,0)$? How many to leave $(1,1,0)$?

### Hint: Weights

Program B counts an arrangement once for each successful move. Program A also counts the moves on which nothing happened.

### Solution

In $(2,0,0)$ only one unit of three can give, so program A waits three moves on average. In $(1,1,0)$ two of three can give, and it waits $1.5$ moves. Program B skips the waiting and counts each visit once. So it gives $(2,0,0)$ too little weight. An arrangement in B has a weight proportional to the number of units that can give.

The three arrangements like $(2,0,0)$ have weight $1$, and the three like $(1,1,0)$ have weight $2$. The sum is $9$. The first unit is empty in two of the first kind and one of the second, so the chance is $(1+1+2)/9=4/9=44.4\%$.

**The moves on which nothing happens carry information.** They tell you that an arrangement is hard to leave.

## [large] Why did the large crowd not notice?

The same mistake is in program B with $50$ units. Why is it invisible there?

### Solution

The weight is the number of units that can give. In a large crowd at equilibrium this number is almost always the same, about $34$ of $50$, and it fluctuates by only a few. If all arrangements have nearly the same weight, the mistake cancels. In a small crowd the number jumps between $1$ and $2$.

This is the opposite of what people expect. They test a program on the big, impressive case. The small one is much more sensitive, and it is the one that you can check by hand.

## [interrogate] Question the AI

Ask your AI: "Is it a problem to draw again when the giver is empty?" Do not hint at the answer. Then judge the reply with what you now know. What would a good reply contain?

### Solution

A good reply says that the redraw changes the probabilities of the arrangements, because it removes the waiting. A better one adds that the error becomes small in large crowds. A reply such as "it only makes the program more efficient" is wrong for this purpose, and you can prove it with one run. If the reply is right, you had to know the answer to see that it is right. That is why you did the count first.

## [close] Close everything

Close the AI, the programs, and this page. In five sentences, explain to a classmate what program B gets wrong. Then predict: three units now share $30$ quanta. Does program B still fail visibly?

### Hint: Who can give?

How often is a unit empty when there is plenty of energy?

### Solution

With plenty of energy, almost every unit can give at every moment, so there is little waiting to forget. The gap becomes smaller. An exact count gives $6.25\%$ empty units for A and $4.30\%$ for B, so the gap falls from $5.6$ to $1.9$ percentage points. You can still see it with enough moves. If you predicted a smaller gap and could say why, your picture works.

A good explanation mentions three things: which arrangements are hard to leave, that B does not count the waiting, and that the count by hand showed it. If you missed one, go back to that part.
