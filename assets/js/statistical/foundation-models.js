import { binomial, equilibrium, logChoose } from "./models.js";
import { allocationEntropy, binaryEntropy, entropy } from "./thermal-models.js";

export function entropyDecomposition(a, b, n, allocation, preparation) {
  const shell = equilibrium(a, b, n);
  const shellEntropy = logChoose(a+b,n);
  const singleAllocation = preparation === "allocation" || preparation === "microstate";
  const uniformConditionals = preparation === "shell" || preparation === "allocation";
  const rows = shell.mass.map((weight, i) => {
    const k = shell.min+i;
    const p = singleAllocation ? Number(k === allocation) : weight;
    const logCount = allocationEntropy(a,b,n,k);
    const conditional = uniformConditionals ? logCount : 0;
    return { k, p, logCount, conditional };
  });
  const macroEntropy = entropy(rows.map(row => row.p));
  const conditionalEntropy = rows.reduce((total,row) => total+row.p*row.conditional,0);
  const gibbs = -rows.reduce((total,row) => row.p > 0
    ? total+row.p*(Math.log(row.p)-row.conditional) : total,0);
  return { rows, macroEntropy, conditionalEntropy, gibbs, shellEntropy,
    allocationEntropy: allocationEntropy(a,b,n,allocation) };
}

export function threeSystemShell(sizes, populations) {
  const total = populations.reduce((sum,n)=>sum+n,0);
  const size = sizes.reduce((sum,n)=>sum+n,0);
  const [a,b,c] = sizes;
  const denominator = logChoose(size,total);
  const rows = [];
  for (let i=0;i<=a;i++) {
    for(let j=Math.max(0,total-i-c);j<=Math.min(b,total-i);j++) {
      const k=total-i-j;
      const logMass=logChoose(a,i)+logChoose(b,j)+logChoose(c,k)-denominator;
      rows.push({ allocation:[i,j,k], mass:Math.exp(logMass), logMass });
    }
  }
  const maximum = Math.max(...rows.map(row=>row.logMass));
  return { total, fraction:total/size, rows,
    means:sizes.map(n=>n*total/size),
    modes:rows.filter(row=>Math.abs(row.logMass-maximum)<1e-10).map(row=>row.allocation) };
}

export function finiteCorrections(size, count) {
  const x=count/size, leading=size*binaryEntropy(x), exact=logChoose(size,count);
  if(count===0||count===size) return {x,exact,leading,logCorrected:null,refined:null};
  const logCorrected=leading-.5*Math.log(2*Math.PI*size*x*(1-x));
  return { x,exact,leading,logCorrected,refined:logCorrected+(1-1/x-1/(1-x))/(12*size) };
}

export function ensembleComparison(size, count, block) {
  const p=count/size;
  const shell=equilibrium(block,size-block,count);
  const canonical=binomial(block,p);
  const micro=canonical.map((_,k)=>shell.mass[k-shell.min]??0);
  const variance=block*p*(1-p);
  const logShell=p===0||p===1 ? 0 : logChoose(size,count)+count*Math.log(p)+(size-count)*Math.log1p(-p);
  return {p,micro,canonical,mean:block*p,microVariance:shell.variance,canonicalVariance:variance,
    localDistance:micro.reduce((total,value,k)=>total+Math.abs(value-canonical[k]),0)/2,
    shellMass:Math.exp(logShell),globalDistance:-Math.expm1(logShell),
    canonicalTotalSD:Math.sqrt(size*p*(1-p)) };
}
