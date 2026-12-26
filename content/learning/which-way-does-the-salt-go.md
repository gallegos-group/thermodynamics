---
{
  "title": "Which way does the salt go?",
  "description": "A theory fits the phase boundary of a charged droplet. Test the prediction that nobody had checked.",
  "format": "investigation",
  "level": "advanced",
  "audience": "graduate",
  "topic": "Charges in solution",
  "objectives": [
    "Distinguish a fit from a test.",
    "Trace a wrong prediction to an assumption."
  ],
  "prerequisites": ["The free energy of Voorn and Overbeek."],
  "concepts": ["voorn-overbeek", "complex-coacervation"],
  "labs": ["when-opposite-chains-meet"],
  "checks": {}
}
---

Two groups study the same droplets. Both use the theory of Voorn and Overbeek. Group A measures the total polymer content of the droplet. Group B measures the salt inside and outside.

## [fit] Group A fits

Use the experiment with chains of $300$ units. Suppose Group A finds that droplets disappear at $0.5\,\mathrm{mol/L}$ of salt. Which charge per unit describes this? Is it a test of the theory?

### Hint: Search by hand

Change the number of charges per unit and read the salt limit.

### Solution

A value near $0.21$ gives a limit of this size. One number was adjusted to one observation, so nothing has been tested. A test would be to predict the limit for another chain length with the same charge.

## [predict] Predict the salt

Without the plot: will salt prefer the droplet or the water, according to the clouds? And according to room?

### Solution

The clouds are denser in the droplet, and a salt ion lowers its free energy there. This draws salt in. The droplet is crowded with polymer, which leaves less room and pushes salt out. Two effects compete, and only numbers can decide.

## [read] What the theory says

Read the second plot. Then compare with the measurements of [Li and coworkers](https://experts.umn.edu/en/publications/phase-behavior-and-salt-partitioning-in-polyelectrolyte-complex-c/), who found more salt in the water than in the droplet.

### Solution

The theory predicts a ratio above one at all salt contents. The measured ratio is below one over a wide range. The sign is wrong, so no adjustment of the charge can repair it.

## [assumption] Find the guilty assumption

List three assumptions of the theory. For each one, say in which direction its removal would shift the salt.

### Solution

- *The polymer charges are free.* On a chain, neighboring charges are always close. Each polymer charge already has company, so extra salt ions gain less. Salt moves out.
- *All units have the size of a water molecule.* Real polymer units and hydrated ions are larger. Room in the droplet becomes more expensive, and salt moves out.
- *The cloud formula holds at any density.* It overestimates the gain at high charge density. A weaker cloud term also moves salt out.

All three point in the same direction. That is why the sign alone cannot tell which one is to blame.

## [separate] Separate the suspects

Propose an experiment or a simulation that distinguishes the first suspect from the second.

### Solution

In a simulation, cut the chains into single charges but keep all sizes. If salt still avoids the dense phase, crowding is enough. Or keep the chains and shrink the ions. In the laboratory, compare small and large salt ions of the same charge: crowding depends on their size, and chain connection hardly does.
