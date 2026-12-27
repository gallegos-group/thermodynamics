---
{
  "title": "Can you send them home?",
  "description": "Let molecules spread through a box, reverse every velocity, and measure how much knowledge the way back needs.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Molecular simulation",
  "objectives": [
    "Explain why a law without a direction of time leads to spreading.",
    "Measure how fast a tiny error grows in a crowd of molecules."
  ],
  "prerequisites": [
    "Newton’s laws and the count of arrangements."
  ],
  "concepts": [
    "molecular-dynamics",
    "entropy-and-statistical-irreversibility"
  ],
  "labs": [
    "molecules-in-motion"
  ],
  "checks": {
    "error": [
      {
        "id": "tenfold-time",
        "label": "Time in which an error becomes ten times larger (ps) · Absolute tolerance 0.2",
        "target": 2.39,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Count the powers of ten between the first and the last row."
      }
    ],
    "digits": [
      {
        "id": "digits-needed",
        "label": "Digits needed for a wait of 1 ns if the error grows on the way out and back · Absolute tolerance 60",
        "target": 837,
        "abs_tol": 60,
        "rel_tol": 0,
        "feedback": "The film runs forward and back, so the error has twice the time to grow."
      }
    ]
  }
}
---

Newton's laws have no arrow. A film of two colliding balls looks right in both directions. Yet a drop of ink never gathers again. Here you can run a whole crowd backward and see what stands in the way.

## [guess] Before you press anything

$120$ molecules start in the left third of a box. After a while you reverse every velocity. What will happen? And what will happen if you wait twice as long before you reverse?

{{notebook:guess|My two predictions, and my reasons}}

### Solution

Common guesses are that they all come back, that they come back only halfway, and that nothing special happens. Keep your reason. It matters more than the guess.

## [measure] Send them home

Press *Start in the left third, left alone*, and then *Play*. Pause after about $15\,\mathrm{ps}$ and press *Reverse every velocity*. Let it run for the same time again and read how many gold molecules are in the left third. Repeat with $25$, $30$, $40$ and $50\,\mathrm{ps}$.

{{experiment:molecules-in-motion}}

{{notebook:measure|My readings: waiting time, and how many came home}}

### Solution: What we found

| Waited (ps) | In the left third before reversing | Came home |
|---:|---:|---:|
| $10.8$ | $77$ | $120$ |
| $21.5$ | $72$ | $120$ |
| $26.9$ | $75$ | $120$ |
| $32.3$ | $73$ | $114$ |
| $37.6$ | $71$ | $100$ |

Your numbers can differ by a little, because you cannot stop at exactly the same picture. The limit near $30\,\mathrm{ps}$ will be there.

## [meaning] Did entropy fall?

For a moment all molecules were back in one third of the box. Which law forbids that? What did you have to do to achieve it?

### Solution

No law of motion forbids it. The arrangement on the way back is one of the ordinary-looking ones, but a very special one: every velocity is exactly right for a meeting at home. Among all arrangements that look the same, such ones are extremely rare. You did not find it by chance. You *made* it, by using complete knowledge of $240$ velocity components.

## [error] How fast does an error grow?

Two boxes start identically, except that one velocity differs by one part in a trillion. We followed both. The table gives the average distance between a molecule and its twin.

| Time after the change (ps) | Distance (σ) |
|---:|---:|
| $5.4$ | $1.8\times10^{-12}$ |
| $10.8$ | $2.6\times10^{-10}$ |
| $16.1$ | $1.5\times10^{-8}$ |
| $21.5$ | $3.8\times10^{-6}$ |
| $26.9$ | $1.9\times10^{-3}$ |

In what time does the error grow by a factor of ten?

### Hint: Count the zeros

How many powers of ten lie between the first and the last row?

### Solution

From $1.8\times10^{-12}$ to $1.9\times10^{-3}$ there are nine powers of ten, in $21.5\,\mathrm{ps}$. That is $2.4\,\mathrm{ps}$ for each. Round molecules act like curved mirrors. A small difference in the aim becomes a larger difference in the direction, at every collision.

## [digits] How much must you know?

The computer keeps about $16$ digits. Use your result to explain the limit near $30\,\mathrm{ps}$. Then calculate: how many digits would you need to bring the molecules home after a wait of one nanosecond?

### Solution

The error grows on the way out and on the way back. After waiting $30\,\mathrm{ps}$ it has grown for $60\,\mathrm{ps}$, but on the way back it starts from the tiny size that it had when you reversed. The rounding at the turning point matters most: $16$ digits last for about $16\times2.4=38\,\mathrm{ps}$. Rounding happens at every step and adds up, so trouble begins a little earlier.

If you take the safe estimate that the error grows for the whole film of $2\,\mathrm{ns}$, you need $2000/2.39\approx840$ digits for every coordinate. If only the way back counts, it is half of that. In both cases no measurement of anything has ever come close, and real molecules are also disturbed from outside.

## [attack] Is it only the computer?

A friend says: "So irreversibility is a rounding error. A perfect computer would have none." What do you answer?

{{notebook:attack|My answer to the friend}}

### Solution

A perfect computer would bring the molecules home if somebody reversed them perfectly. But look at the way *out*. The spreading happened without any rounding problem and without a trick. It happens from nearly every start, because nearly all arrangements are spread out. Rounding only destroyed the very special state that you had prepared. It did not make the spreading. The arrow comes from the start and from the count.

## [close] Close everything

Close the page. Explain why molecules that obey a law without an arrow spread and stay spread. Use the words *start*, *count*, and *knowledge*. Then predict: would it be easier to send home molecules that do not collide with each other at all?

### Solution

A good explanation says that the start was special, that spread arrangements outnumber gathered ones by far, and that the way back exists but needs knowledge that nobody has.

Without collisions errors grow only in proportion to time, and not by a factor of ten every few picoseconds. Then going home is easy. A similar thing is done with spinning nuclei in a magnet. They get out of step, a pulse turns them around, and an echo returns. It works because each nucleus hardly notices the others.
