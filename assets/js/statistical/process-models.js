import { binaryEntropy, population, slope, spectrum, twoState } from "./thermal-models.js";
import { relativeEntropy } from "./variational-models.js";

const mix = (a,b,f) => a+(b-a)*f;
const bernoulli = x => [x,1-x];

export function state(x,e) {
  return {x,e,t:e/slope(x),s:binaryEntropy(x),u:e*x,force:-x};
}

export function stroke(from,to,q,w) {
  return {from,to,q,w,du:to.u-from.u,ds:to.s-from.s};
}

export function accumulate(strokes,stage=strokes.length) {
  const path=strokes.slice(0,stage);
  if (!path.length) return {q:0,w:0,du:0,ds:0};
  const first=path[0].from,last=path.at(-1).to;
  return {
    q:path.reduce((sum,step)=>sum+step.q,0),
    w:path.reduce((sum,step)=>sum+step.w,0),
    du:last.u-first.u,ds:last.s-first.s
  };
}

export function rectangularPaths(x1,x2,e1,e2) {
  const a=state(x1,e1), b=state(x2,e1), c=state(x2,e2), d=state(x1,e2);
  const pathA=[stroke(a,b,e1*(x2-x1),0),stroke(b,c,0,x2*(e2-e1))];
  const pathB=[stroke(a,d,0,x1*(e2-e1)),stroke(d,c,e2*(x2-x1),0)];
  const reverse=steps=>[...steps].reverse().map(step=>stroke(step.to,step.from,-step.q,-step.w));
  const cycle=[...pathA,...reverse(pathB)];
  return {a,b,c,d,pathA,pathB,cycle,reverseCycle:reverse(cycle),area:Math.abs((x2-x1)*(e2-e1))};
}

export function reservoirTransfer(hot,cold,q) {
  const donor=-q/hot, recipient=q/cold;
  return {donor,recipient,generated:donor+recipient};
}

export function relaxation(x0,tau,progress) {
  const eq=population(1/tau);
  const x=progress===1?eq:mix(x0,eq,progress);
  const q=x-x0, ds=binaryEntropy(x)-binaryEntropy(x0), bath=-q/tau;
  const kl=relativeEntropy(bernoulli(x0),bernoulli(eq))-relativeEntropy(bernoulli(x),bernoulli(eq));
  return {eq,x,q,ds,bath,generated:ds+bath,kl};
}

export function processPoint(mode,x0,e0,fraction,endGap=3) {
  const initial=state(x0,e0);
  const e=mode==="fixed-gap"?e0:mix(e0,endGap,fraction);
  let x=x0,w=0;
  if(mode==="isothermal"){
    x=population(e/initial.t);
    w=initial.t*(twoState(e0/initial.t).logZ-twoState(e/initial.t).logZ);
  } else if(mode==="adiabatic"){
    w=x0*(e-e0);
  } else if(mode==="fixed-gap"){
    x=mix(x0,.48,fraction);
  } else {
    x=initial.u/e;
    w=initial.u*Math.log1p((e-e0)/e0);
  }
  const current=state(x,e);
  const q=mode==="adiabatic"?0:current.u-initial.u-w;
  return stroke(initial,current,q,w);
}

// Compare a frozen-population gap change followed by relaxation at the
// same reservoir temperature with an existing reversible isothermal stroke.
export function compareSuddenWork(isothermal) {
  const {from,to,w: reversibleWork,ds}=isothermal;
  const suddenWork=from.x*(to.e-from.e);
  const relaxationHeat=to.e*(to.x-from.x);
  return {
    suddenWork,reversibleWork,relaxationHeat,
    excessWork:suddenWork-reversibleWork,
    generated:ds-relaxationHeat/from.t,
    kl:relativeEntropy(bernoulli(from.x),bernoulli(to.x))
  };
}

export function ottoCycle(th,tc,eh,ec) {
  const bh=eh/th, bc=ec/tc;
  const gapDifference=bc-bh;
  // Decimal controls and the divisions can round equal reduced gaps in
  // opposite directions. Treat only machine-scale differences as zero.
  const roundoff=4*Number.EPSILON*Math.max(Math.abs(bh),Math.abs(bc));
  const mismatch=Math.abs(gapDifference)<=roundoff?0:gapDifference;
  const xh=population(bh), xc=mismatch===0?xh:population(bc), dx=xh-xc;
  const states=[state(xc,eh),state(xh,eh),state(xh,ec),state(xc,ec)];
  const [a,b,c,d]=states;
  const steps=[stroke(a,b,eh*dx,0),stroke(b,c,0,xh*(ec-eh)),
    stroke(c,d,-ec*dx,0),stroke(d,a,0,xc*(eh-ec))];
  const generated=dx*mismatch;
  const kl=relativeEntropy(bernoulli(xc),bernoulli(xh))+relativeEntropy(bernoulli(xh),bernoulli(xc));
  return {states,steps,xh,xc,generated,kl,workOut:(eh-ec)*dx,
    mode:dx>0?"Engine":dx<0?"Refrigerator":"Zero output",
    efficiency:dx>0?1-ec/eh:null,cop:dx<0?ec/(eh-ec):null,
    engineBound:1-tc/th,refrigeratorBound:tc/(th-tc), a:mismatch,
    nearBoundary:dx>0?{
      efficiencyDeficit:(tc/th)*mismatch/bh,
      leadingWork:(th-tc)*bh*xh*(1-xh)*mismatch,
      leadingEntropy:xh*(1-xh)*mismatch*mismatch
    }:null};
}

export function carnotCycle(th,tc,xa,xb) {
  const states=[state(xa,th*slope(xa)),state(xb,th*slope(xb)),
    state(xb,tc*slope(xb)),state(xa,tc*slope(xa))];
  const ds=binaryEntropy(xb)-binaryEntropy(xa);
  const qh=th*ds,qc=tc*ds;
  const steps=states.map((from,i)=>{
    const to=states[(i+1)%states.length];
    const q=[qh,0,-qc,0][i];
    return stroke(from,to,q,to.u-from.u-q);
  });
  return {states,steps,qh,qc,workOut:qh-qc,efficiency:1-tc/th,
    generated:qc/tc-qh/th};
}

export function engineBudget(th,tc,qh,fraction) {
  const minimumRejection=qh*tc/th, reversible=qh-minimumRejection;
  const extra=fraction*reversible, work=reversible-extra, qc=minimumRejection+extra;
  return {minimumRejection,reversible,extra,work,qc,generated:extra/tc,efficiency:work/qh};
}

export function refrigeration(tc,th,fraction,work) {
  const limit=tc/(th-tc), cop=fraction*limit, qc=work*cop, qh=work+qc;
  return {limit,cop,heatPumpCop:1+cop,qc,qh,generated:qh/th-qc/tc};
}

export function degenerateLevels(g0,g1,tau) {
  if(tau===0) return {x:0,ground:1/g0,excited:0,entropy:Math.log(g0),capacity:0};
  const b=1/tau;
  if(!Number.isFinite(b)||b>745) return degenerateLevels(g0,g1,0);
  const excitedWeight=Math.exp(-b);
  const {masses}=spectrum([0,1],[g0,g1],b);
  const x=masses[1];
  return {x,ground:masses[0]/g0,excited:x/g1,entropy:Math.log(g0)+Math.log1p(g1/g0*excitedWeight)+b*x,
    capacity:b*b*x*(1-x)};
}

export function demagnetization(t0,e0,ratio) {
  const x=population(e0/t0), t=t0*ratio, e=e0*ratio;
  return {x,t,e,physicalWork:(x-.5)*(e-e0),shiftedWork:x*(e-e0),
    s:binaryEntropy(x),physicalInitial:e0*(x-.5),physicalFinal:e*(x-.5)};
}

export function engineFeasibility(qh,qc,work) {
  return {residual:qh-qc-work,reservoirEntropy:qc/300-qh/600};
}

export function kineticPoint(b,x0,tau,time) {
  const equilibrium=population(b), up=equilibrium/tau, down=(1-equilibrium)/tau;
  const x=time===0?x0:equilibrium+(x0-equilibrium)*Math.exp(-time/tau);
  const reference=bernoulli(equilibrium);
  const deficit=relativeEntropy(bernoulli(x),reference);
  const generated=relativeEntropy(bernoulli(x0),reference)-deficit;
  const productionRate=(x-equilibrium)*(slope(equilibrium)-slope(x))/tau;
  return {equilibrium,up,down,x,deficit,generated,productionRate};
}
