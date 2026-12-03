---
{
  "title": "An engine with three thermal reservoirs",
  "description": "Test a work-output claim using the separate energy and entropy balances of a three-reservoir engine.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamic cycles, laws and kinetics",
  "objectives": [
    "Derive a reversible work bound for prescribed shares of heat received from different sources."
  ],
  "prerequisites": [
    "First- and second-law balances for cyclic devices."
  ],
  "concepts": [
    "engines-refrigeration-and-property-diagrams",
    "thermodynamic-laws-and-kinetic-limits"
  ],
  "labs": [
    "cyclic-engine-feasibility"
  ],
  "checks": {
    "claim": [
      {
        "id": "claim-rejection",
        "label": "Heat rejection required for the claimed output (J) · Absolute tolerance 0.5",
        "target": 700,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Subtract the work output from the total heat input."
      },
      {
        "id": "claim-generation",
        "label": "Entropy generation for the claimed output (J/K) · Absolute tolerance 0.002",
        "target": -0.416666667,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Include the entropy losses of both heat sources."
      }
    ],
    "bound": [
      {
        "id": "max-work",
        "label": "Maximum permissible work output (J) · Absolute tolerance 0.5",
        "target": 675,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Use the minimum rejection compatible with zero entropy generation."
      }
    ],
    "alternative": [
      {
        "id": "actual-generation",
        "label": "Entropy generated at 600 J output (J/K) · Absolute tolerance 0.002",
        "target": 0.25,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the rejection required by the first law at the alternative output."
      },
      {
        "id": "actual-efficiency",
        "label": "Efficiency at 600 J output (decimal) · Absolute tolerance 0.002",
        "target": 0.4,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Use the total heat from both sources."
      },
      {
        "id": "lost-work",
        "label": "Work lost relative to the reversible reference (J) · Absolute tolerance 0.5",
        "target": 75,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Compare actual and maximum output at the same heat inputs."
      }
    ]
  }
}
---

A closed cyclic working substance receives $1200\,\mathrm J$ from a $600\,\mathrm K$ reservoir and $300\,\mathrm J$ from a $400\,\mathrm K$ reservoir. It rejects heat to a $300\,\mathrm K$ sink. Apart from these transfers and delivered work, there are no net effects. Heat and work are positive into the substance. Use $Q_L$ for the positive rejection magnitude and $W_{\rm out}=-W$ for net work output.

## [claim] Check the claimed output

A designer claims $800\,\mathrm J$ of work output per cycle. Find the heat rejection required by the first law and test the second law separately.

### Hint: Use all three reservoirs

The substance returns to its initial energy and entropy. Write the entropy changes with signs appropriate to each reservoir.

### Solution

The first law gives $Q_L=1500-W_{\rm out}=700\,\mathrm J$. The net entropy generation is

$$
S_{\rm gen}=\frac{Q_L}{300}-\frac{1200}{600}-\frac{300}{400}
=\frac{700}{300}-2.75=-\frac5{12}\,\mathrm{J/K}.
$$

Energy balances, but the negative result violates the second law.

## [bound] Derive the best possible output for this heat split

Find the maximum work for the specified heat inputs. Explain why a Carnot factor based only on the extreme temperatures is looser.

### Hint: Preserve both inputs at the reversible reference

Set the total entropy generation to zero while retaining both source heats.

### Solution

$Q_L\ge 300(2.75)=825\,\mathrm J$, so $W_{\rm out}\le675\,\mathrm J$. Equivalently, two ideal reversible engines delivering to the shared sink can in principle give $1200(1-300/600)+300(1-300/400)=675\,\mathrm J$. The maximum efficiency for this split is $675/1500=0.45$. The extreme-temperature factor $1-300/600=0.5$ would apply that larger factor to all input heat. Heat supplied at $400\,\mathrm K$ has lower reversible work potential per joule.

## [alternative] Evaluate a first- and second-law-consistent claim

For $600\,\mathrm J$ of output, calculate the entropy generation, efficiency and lost work relative to the reversible reference. Do these balances establish a practical engine?

### Hint: Keep the prescribed heat shares

First calculate the new rejection. Compare total work at the same source inputs and sink temperature.

### Solution

The rejection is $900\,\mathrm J$, giving $S_{\rm gen}=900/300-2.75=0.25\,\mathrm{J/K}$. The efficiency is $600/1500=0.4$, and lost output is $675-600=75\,\mathrm J=300 S_{\rm gen}$. Satisfying the balances constrains possible devices but supplies no mechanism, size, rate, or practical existence proof. The linked lab tests feasibility for two reservoirs; this third source is an analytical extension.
