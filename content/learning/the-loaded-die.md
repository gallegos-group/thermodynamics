---
{
  "title": "The loaded die",
  "description": "Bet with as little prejudice as possible, then use a failure as a clue.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Playing with probability and evidence",
  "objectives": [
    "Assign probabilities from an average.",
    "Treat a failed prediction as information."
  ],
  "prerequisites": [
    "Averages and logarithms."
  ],
  "concepts": [
    "maximum-entropy-by-play",
    "entropy-as-freedom"
  ],
  "labs": [
    "shape-a-distribution"
  ],
  "checks": {
    "mirror": [
      {
        "id": "one",
        "label": "Probability of a one · Absolute tolerance 0.003",
        "target": 0.347,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "Exchange each face with the opposite one: 1 with 6, 2 with 5, 3 with 4."
      }
    ],
    "lists": [
      {
        "id": "states",
        "label": "Faces in play, eᴴ · Absolute tolerance 0.1",
        "target": 5.0,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "The entropy is the same as for the mirrored die."
      }
    ],
    "odds": [
      {
        "id": "pay",
        "label": "Fair payment for a bet of 1 on a six · Absolute tolerance 0.05",
        "target": 2.88,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "A fair bet pays back 1/p in total."
      }
    ]
  }
}
---

A casino has three suspicious dice. You know only their averages.

## [first] Before any calculation

Die A has the average $4.5$. Write down the six probabilities that you would bet on. Sketch them as bars.

### Solution

Compare your sketch with the experiment. Bars that rise smoothly claim little. Any extra bump in your sketch is a claim. Can you defend it?

## [odds] Fair odds

For die A the least prejudiced probabilities are $0.054$, $0.079$, $0.114$, $0.165$, $0.240$, and $0.347$. You bet one coin on a six. How many coins in total should a fair casino hand you when you win?

### Solution

$1/0.347=2.88$ coins. For a fair die it would be $6$.

## [mirror] A die that likes low faces

Die B has the average $2.5$. What is the probability of a one? You do not need to calculate anything new.

### Hint: Look in a mirror

Opposite faces of a die add up to seven. An average of $4.5$ becomes $2.5$ when you read the bottom instead of the top.

### Solution

$0.347$. Die B is die A read from below.

## [lists] How much freedom is left?

Calculate $H=-\sum p\ln p$ for die B, and from it the number of faces that are in play.

### Solution

$H=1.61$ and $e^H=5.0$. The average has removed one face's worth of freedom.

## [clue] A clue

You roll die C one thousand times. The average is $4.5$, as you were told. The fractions are $0.02$, $0.20$, $0.03$, $0.03$, $0.40$, and $0.32$. The prediction has failed. What do you conclude about the die? Suggest a physical cause and a test for it.

### Hint: Compare neighbors

Which faces are too common, and which are too rare? Where do they lie on a real die?

### Solution

Faces $2$ and $5$ are both too common for the smooth curve, and they are opposite each other. A weight would favor one face and punish the opposite one. So a weight alone cannot explain it. A die that is a little too short along the $2$–$5$ direction would land on these two faces more often. The test is a caliper. If the three thicknesses agree, look for another cause.

## [step] Make it your own

Invent a die with a secret, and calculate or guess $1000$ rolls. Give a friend the numbers only. Can they find the secret? Which secrets cannot be found from the fractions, even with a million rolls?

### Solution

The order of the rolls is lost in the fractions. A die that remembers its last result can have perfectly fair fractions. To catch it you must look at pairs of rolls.
