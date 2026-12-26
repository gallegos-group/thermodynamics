"""Where does a steam power plant lose its work?

Belongs to the workbook "Find the leak".
Run it with: python plant_audit.py
All values are for one kilogram of steam, in kJ/kg and kJ/(kg K).
"""
SURROUNDINGS = 298.0     # K
FLAME = 1500.0           # K, one temperature that stands for the hot gas in the boiler

# enthalpy and entropy: before the pump, before the boiler, before the turbine, before the condenser
STATES = {"pump": (191.8, 0.6492), "boiler": (199.9, 0.6492), "turbine": (3399.5, 6.7266), "condenser": (2320.6, 7.3235)}


def audit(flame=FLAME, surroundings=SURROUNDINGS, states=STATES):
    """Return the work, the energy given to the surroundings, and the work lost in each machine."""
    (h1, s1), (h2, s2), (h3, s3), (h4, s4) = states.values()
    heat, rejected = h3 - h2, h4 - h1
    created = {
        "pump": s2 - s1,
        "boiler": s3 - s2 - heat / flame,
        "turbine": s4 - s3,
        "condenser": s1 - s4 + rejected / surroundings,
    }
    return {
        "heat": heat,
        "rejected": rejected,
        "work": heat - rejected,
        "available": heat * (1 - surroundings / flame),
        "lost": {name: surroundings * entropy for name, entropy in created.items()},
    }


if __name__ == "__main__":
    result = audit()
    print(f"heat from the flame   {result['heat']:7.0f}")
    print(f"heat to the river     {result['rejected']:7.0f}")
    print(f"net work              {result['work']:7.0f}")
    print(f"work that the heat could have given {result['available']:7.0f}")
    for name, lost in result["lost"].items():
        print(f"  lost in the {name:10s}{lost:7.0f}   {lost / result['available']:.0%}")
