// Freezing point (°C) of solutions in water against mass fraction, from the correlations for measured data by Å. Melinder in CoolProp.
export const freezingCurves = {
  salt: [[0.02, -1.2], [0.04, -2.42], [0.06, -3.71], [0.08, -5.07], [0.1, -6.55], [0.12, -8.17], [0.14, -9.94], [0.16, -11.9], [0.18, -14.06], [0.2, -16.46], [0.22, -19.1]],
  calcium: [[0.03, -1.37], [0.06, -2.93], [0.09, -5.01], [0.12, -7.71], [0.15, -11.05], [0.18, -15.09], [0.2, -18.26], [0.22, -21.97], [0.24, -26.44], [0.26, -31.97], [0.28, -38.98], [0.3, -48.01]],
  glycol: [[0.05, -1.58], [0.1, -3.36], [0.15, -5.44], [0.2, -7.95], [0.25, -10.97], [0.3, -14.58], [0.35, -18.84], [0.4, -23.81], [0.45, -29.52], [0.5, -35.99]]
};
// Naphthalene and cyclohexane at 1 bar: mole fraction of cyclohexane and the temperature (K) at which the first crystal is in balance.
// Measured: Yokoi and others, Fluid Phase Equilib. 420 (2016) 14, https://trc.nist.gov/ThermoML/10.1016/j.fluid.2015.11.035.html
export const naphthaleneLine = [[0, 353.07], [.308, 337.34], [.51, 326.32], [.731, 310.68], [.821, 300.33], [.913, 283.43]];
export const cyclohexaneLine = [[.956, 269.1], [.978, 273.61], [1, 279.4]];
// Mole fraction of naphthalene in a saturated solution near 25 °C, as listed in IUPAC Solubility Data Series 59, preface, Table II.
// Ethanol is converted from 0.558 mol/L (https://trc.nist.gov/ThermoML/10.1021/je7005049.html) with additive volumes.
export const naphthaleneIn = [["Trichloromethane", .339], ["Dichloromethane", .33], ["Chlorobenzene", .311], ["Benzene", .292], ["Toluene", .292], ["Ethylbenzene", .289],
  ["Carbon disulfide", .283], ["Tetrachloromethane", .255], ["Cyclohexane", .147], ["Octane", .142], ["Heptane", .13], ["Hexane", .122], ["Ethanol", .034]];
// Acetic acid between water and 3,3-dimethyl-2-butanone at 298.15 K, mass fractions. Measured: Liu and others, J. Chem. Eng. Data 60 (2015) 3187,
// https://trc.nist.gov/ThermoML/10.1021/acs.jced.5b00370.html. Each row: acid and ketone in the ketone layer, acid and ketone in the water layer.
export const acidBetweenLayers = [[0, .9829, 0, .0147], [.045, .9334, .0287, .0359], [.0744, .9024, .049, .0473], [.1289, .8442, .0865, .0628], [.2004, .7621, .1448, .0861],
  [.2378, .717, .1886, .1001], [.2573, .688, .2239, .1186], [.2912, .6485, .2538, .1373], [.3169, .6035, .2829, .1642], [.3618, .5325, .3286, .1972]];
