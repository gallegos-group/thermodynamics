import {
  binaryCorrelation, collectiveSD, constrainedProbabilities, equallySpaced, freeEnergyTrial,
  meanEnergyDistribution, relativeEntropy, unevenSpectrum
} from "../assets/js/statistical/variational-models.js";

const sum = values => values.reduce((total, value) => total + value, 0);
const close = (a, b, tolerance = 1e-10) => Math.abs(a-b) < tolerance;
const check = (condition, message) => { if (!condition) throw new Error(message); };
const shannon = p => -sum(p.filter(value => value > 0).map(value => value*Math.log(value)));

export function runVariationalChecks() {
  const optimum = meanEnergyDistribution(equallySpaced, 1);
  // The ratio r=e^-b satisfies 2r^3 + r^2 = 1 at mean 1 for this spectrum.
  const r = optimum.masses[1]/optimum.masses[0];
  check(close(2*r**3+r**2, 1), "Four-state optimum satisfies the independent polynomial");
  const vertices = [[0,0,[0,1,0,0]],[0,1,[.5,0,.5,0]],[1,.5,[2/3,0,0,1/3]]];
  for (const [a,b,expected] of vertices) {
    check(constrainedProbabilities(a,b).every((p,i)=>close(p,expected[i])), "Feasible triangle vertex");
  }
  let feasible = 0;
  let seed = 2026;
  const random = () => {
    seed = (Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/2**32;
  };
  function testFeasible(a,b) {
    const p=constrainedProbabilities(a,b);
    check(p.every(value=>value>=0) && close(sum(p),1), "Feasible normalization");
    check(close(p[1]+2*p[2]+3*p[3],1), "Feasible mean");
    check(shannon(p)<=optimum.entropy+1e-12, "Maximum bounds the feasible entropy");
    check(close(relativeEntropy(p,optimum.masses),shannon(optimum.masses)-shannon(p)), "Exact constrained entropy gap");
    feasible++;
  }
  for(let a=0;a<=200;a++)for(let b=0;b<=200;b++)testFeasible(a/200,b/200);
  for(let i=0;i<2000;i++)testFeasible(random(),random());

  let residual = 0;
  let inverseCases = 0;
  for(const levels of [equallySpaced,unevenSpectrum]) {
    const mean=sum(levels)/levels.length;
    const uniform=meanEnergyDistribution(levels,mean);
    check(uniform.b===0&&uniform.masses.every(p=>p===.25),"Exact uniform limit");
    let previous=Infinity;
    for(let k=1;k<300;k++) {
      const target=k/100;
      const v=meanEnergyDistribution(levels,target);
      const raw=levels.map(e=>Math.exp(-v.b*e));
      const direct=raw.map(w=>w/sum(raw));
      const actual=sum(direct.map((p,i)=>p*levels[i]));
      const variance=sum(direct.map((p,i)=>p*(levels[i]-actual)**2));
      residual=Math.max(residual,Math.abs(actual-target));
      check(close(actual,target)&&close(variance,v.variance),"Mean and variance from independent normalized weights");
      check(v.b<previous && Math.sign(v.b)===Math.sign(mean-target),"Multiplier monotonicity and sign");
      check(v.masses.every(p=>p>0)&&close(sum(v.masses),1),"Interior probabilities");
      previous=v.b;
      inverseCases++;
    }
  }

  for(let i=-100;i<=100;i++){
    const c=i/100;
    const v=binaryCorrelation(c);
    const mean=v.energy[1]+2*v.energy[2];
    check(close(sum(v.joint),1)&&close(mean,1),"Joint normalization and mean");
    check(close(v.joint[0]+v.joint[1],.5)&&close(v.joint[0]+v.joint[2],.5),"Fair marginals");
    check(close(v.covariance,v.joint[3]-(v.joint[2]+v.joint[3])*(v.joint[1]+v.joint[3])),"Signed covariance from joint weights");
    check(close(v.energy[1]+4*v.energy[2]-mean**2,v.variance),"Grouped energy variance");
    check(close(shannon(v.joint),v.jointEntropy)&&close(v.information,Math.log(4)-v.jointEntropy),"Entropy and information");
  }
  check(binaryCorrelation(-1).energy[1]===1&&binaryCorrelation(-1).variance===0,"Anticorrelated endpoint");
  check(binaryCorrelation(1).variance===1&&close(binaryCorrelation(1).jointEntropy,Math.LN2),"Correlated endpoint");
  check(binaryCorrelation(0).information===0,"Independent endpoint");

  for(const c of [0,.02,.2,.6,1]){
    let previous=Infinity;
    for(const n of [10,100,1000,10000,100000,1000000]){
      const direct=Math.sqrt((n+n*(n-1)*c)/n**2);
      const sd=collectiveSD(n,c);
      check(close(sd,direct)&&sd<=previous+1e-12,"Collective scale and monotonicity");
      if(c===0)check(close(sd,1/Math.sqrt(n)),"Independent scaling");
      if(c===1)check(sd===1,"Fully correlated scaling");
      previous=sd;
    }
  }

  let gapError=0;
  let freeCases=0;
  for(const b of [-4,-1,-.001,0,.001,1/3,1,4,20]){
    const equilibrium=1/(1+Math.exp(b));
    const eq=freeEnergyTrial(equilibrium,b);
    check(eq.gap<1e-13&&eq.divergence<1e-13,"Exact equilibrium");
    for(let i=0;i<=100;i++){
      const x=i/100;
      const trial=freeEnergyTrial(x,b);
      gapError=Math.max(gapError,Math.abs(trial.gap-trial.divergence));
      check(trial.gap>=0&&trial.divergence>=0&&close(trial.gap,trial.divergence),"Independent KL and dimensionless identity");
      if(b===0)check(trial.freeEnergy===null&&close(trial.gap,Math.LN2-shannon([x,1-x])),"Zero inverse temperature");
      else {
        const tau=1/b;
        const f=value=>value-tau*shannon([value,1-value]);
        check(close(trial.freeEnergy,f(x))&&close(trial.excess,f(x)-f(equilibrium)),"Physical F independently calculated");
        check(close(trial.excess,tau*trial.divergence,2e-10)&&trial.excess*b>=-1e-13,"Signed free-energy identity");
        if(i>0&&i<100){
          const h=1e-6;
          check(close((f(x+h)-f(x-h))/(2*h),1+tau*Math.log(x/(1-x)),3e-5),"Free-energy derivative");
        }
      }
      freeCases++;
    }
  }
  check(relativeEntropy([1,0],[0,1])===Infinity,"True reference zero");
  check(relativeEntropy([0,1],[0,1])===0,"Shared support zero");
  check(close(relativeEntropy([.5,.5],[.05,.95]),.8303656,1e-7),"Bernoulli KL forward");
  check(close(relativeEntropy([.05,.95],[.5,.5]),.4946319,1e-7),"Bernoulli KL reverse");
  return { feasible, inverseCases, residual, correlationCases:201, freeCases, gapError,
    optimumB:optimum.b, optimumEntropy:optimum.entropy };
}
