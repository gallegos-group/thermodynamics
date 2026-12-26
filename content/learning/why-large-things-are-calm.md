---
{
  "title": "Why large things are calm",
  "description": "Throw a crowd of coins with an AI’s program, and find out how many of the coins really decide for themselves.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Predict how fluctuations grow with the size of a crowd.",
    "Use the size of a fluctuation to count independent parts."
  ],
  "prerequisites": [],
  "concepts": [
    "testing-an-ai",
    "counting-and-fluctuations"
  ],
  "labs": [
    "macroscopic-predictability"
  ],
  "checks": {
    "known": [
      {
        "id": "miss-of-four",
        "label": "Typical miss of four coins (coins) · Absolute tolerance 0.01",
        "target": 1.0,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Square the miss of each of the 16 arrangements, average the squares, and take the root."
      }
    ],
    "deciders": [
      {
        "id": "number-of-deciders",
        "label": "Number of coins that decide for themselves · Absolute tolerance 0.5",
        "target": 10,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "For n independent coins the miss is a share 1/(2√n) of all coins. Set this equal to 0.158."
      }
    ]
  }
}
---

A glass of water holds more molecules than there are stars in the sky, and every one of them moves at random. Yet the water is perfectly calm. Why does so much chaos add up to so much order?

For a short reading, take [the coins in plain words](../concepts/counting-and-fluctuations.html#in-plain-words). If you do not use an AI, take [this program](../downloads/working-with-ai/steady_crowds.py). It was written for this workbook.

## [guess] Guess first

Throw $100$ coins. By how many heads will you typically miss $50$? Now throw $10\,000$ coins. By how many will you typically miss $5000$? Write down both numbers and a reason.

### Solution

Keep your numbers for now. You will test them yourself in a few minutes. Did you make the second miss a hundred times larger than the first, because there are a hundred times as many coins? Or equal? The truth is between the two.

## [known] A crowd that you can count

Take four coins. List how many of the $16$ arrangements have $0$, $1$, $2$, $3$, and $4$ heads. How far does a throw typically miss two heads? Use the root of the average square of the miss.

### Hint: Squares

One arrangement has no heads and misses by $2$, so its square is $4$. How many arrangements miss by $1$?

### Solution

The numbers are $1$, $4$, $6$, $4$, $1$. The squares of the miss add up to $1\cdot4+4\cdot1+6\cdot0+4\cdot1+1\cdot4=16$. Divided by $16$ arrangements this is $1$, and its root is $1$. **Four coins typically miss by one coin.** This is the case that every program must pass.

A single coin always misses its average by one half. If four coins miss by $1$, and not by $2$, the pushes must partly cancel. In general the miss is $\tfrac12\sqrt N$.

## [brief] Write the brief

Ask an AI for a program that throws a crowd many times and reports the average share of heads and the typical miss. What must your text say so that a stranger would write the same program?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. It throws N fair coins at once, many times. Every coin must be decided independently of all others in the same throw. Print the average share of heads, and the root of the average square of (heads − N/2), for N = 4, 10, 100, and 1000. Before you write it, list every choice that my description leaves open.

The sentence about independence looks unnecessary. Remember it.

## [run] Run it

The supplied program prints this table. Which test does it pass, and what surprises you?

| Coins | Share of heads | Typical miss | Miss in % |
|---|---|---|---|
| $4$ | $0.501$ | $1.00$ | $25.0$ |
| $10$ | $0.499$ | $1.58$ | $15.8$ |
| $100$ | $0.499$ | $15.81$ | $15.8$ |
| $1000$ | $0.498$ | $159.30$ | $15.9$ |

### Solution

It passes your test with four coins. The share of heads is right for every crowd. But from $10$ coins on, the miss in percent no longer falls. With this program a crowd of a million would be as restless as a crowd of ten. Your rule predicts $5$ for a hundred coins, and the program says $15.8$.

## [deciders] How many coins decide?

Read the table like a detective, before you read the program. A crowd of $n$ independent coins misses by a share $1/(2\sqrt n)$. The large crowds miss by $15.8\%$. How many independent coins would do that?

### Hint: Solve for n

$2\sqrt n=1/0.158$.

### Solution

$n=1/(2\times0.158)^2=10$. The thousand coins behave like ten. Now look at the program. To save time it draws only $10$ fresh random numbers for each throw and uses them in turn. Coin $11$ always copies coin $1$. A crowd of a hundred is ten clumps of ten.

**The average could not notice it, and four coins could not notice it either.** A coin that copies its neighbor still shows heads half of the time. The scatter tells you how many deciders there are.

Set `POOL` to a number larger than the crowd, and the miss becomes $5.0$ for $100$ coins and about $15.6$ for $1000$.

## [question] Ask well

Suppose that an AI had given you this program. Write one question that would lead it to the mistake without naming it.

### Solution

For example: "Which coins in one throw could influence each other, and how would your table show it?" Or: "Does the miss in percent fall as it should from $10$ to $1000$ coins?" The question "Is the average right?" gets an honest yes and leads nowhere.

## [close] Close everything

Close the AI and this page. In five sentences, explain why a glass of water is calm. Then predict: near its critical point, the molecules of a fluid move in clumps. Take a million molecules that move in clumps of a thousand. By how many percent does the number in the left half of the box typically miss one half?

### Hint: Who decides?

Count the clumps and not the molecules.

### Solution

A thousand clumps decide, so the miss is $1/(2\sqrt{1000})=1.6\%$. Independent molecules would miss by only $0.05\%$. Such a fluid is so restless that it scatters light and turns milky. You can see this in [near the critical point](../concepts/near-the-critical-point.html).

A complete explanation says that each molecule pushes a little, that most pushes cancel, that the miss grows as $\sqrt N$ while the crowd grows as $N$, and that this holds only if the molecules do not follow each other.
