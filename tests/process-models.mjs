import {
  accumulate, carnotCycle, compareSuddenWork, degenerateLevels, demagnetization, engineBudget, engineFeasibility,
  kineticPoint, ottoCycle, processPoint, rectangularPaths, refrigeration, relaxation, reservoirTransfer, state
} from "../assets/js/statistical/process-models.js";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function simpson(f,a,b,n=2048) {
  const h=(b-a)/n;
  let total=f(a)+f(b);
  for(let i=1;i<n;i++)total+=(i%2?4:2)*f(a+i*h);
  return h*total/3;
}

const h = x => (x > 0 ? -x*Math.log(x) : 0)+(x < 1 ? -(1-x)*Math.log1p(-x) : 0);
const xeq = b => 1/(1+Math.exp(b));
const entropySlope = x => Math.log((1-x)/x);
const tolerance = 1e-10;

export function runProcessChecks() {
  let maxBalance=0,maxQuadrature=0,maxKL=0;
  const close=(a,b,message,tol=tolerance)=>assert(Math.abs(a-b)<=tol,message+": "+a+" versus "+b);
  const balance=p=>{
    const residual=Math.abs(p.q+p.w-p.du);
    maxBalance=Math.max(maxBalance,residual);
    close(p.q+p.w,p.du,"First-law closure");
  };

  const base=state(.3,1), shifted=state(.3,2.5), thermal=state(1,1);
  close(base.u,.3,"A reference u");close(base.s,h(.3),"A reference s");
  close(shifted.u-base.u,.45,"A gap-only change");close(shifted.s,base.s,"A fixed entropy");
  close(thermal.u,1,"A x=1 endpoint");close(thermal.s,0,"A zero entropy endpoint");
  close(state(0,.4).s,0,"A ground endpoint");

  let rectangles=0;
  for(const [a,b,e1,e2] of [[.1,.4,1,2],[.2,.2,1,2],[.1,.4,2,2],[.49,.01,3,.25],[.01,.49,.25,3]]){
    const paths=rectangularPaths(a,b,e1,e2);
    const [A,B,forward,reverse]=[paths.pathA,paths.pathB,paths.cycle,paths.reverseCycle].map(p=>accumulate(p));
    for(const p of [A,B,forward,reverse])balance(p);
    close(A.du,e2*b-e1*a,"B path A Δu");close(B.du,A.du,"B same Δu");
    close(A.q,simpson(()=>e1,a,b),"B heat on path A");close(B.q,simpson(()=>e2,a,b),"B heat on path B");
    close(A.w,simpson(()=>b,e1,e2),"B work on path A");close(B.w,simpson(()=>a,e1,e2),"B work on path B");
    close(forward.du,0,"B cycle closure");close(reverse.q,-forward.q,"B reversal heat");
    close(reverse.w,-forward.w,"B reversal work");close(paths.area,Math.abs(forward.w),"B area");
    for(const e of [e1,e2]){
      const integral=simpson(x=>e/(e/entropySlope(x)),a,b);
      maxQuadrature=Math.max(maxQuadrature,Math.abs(integral-A.ds));
      close(integral,A.ds,"B reversible entropy by quadrature");
    }
    if(a===.1&&b===.4&&e1===1){close(A.q,.3,"B stated QA");close(A.w,.4,"B stated WA");close(B.q,.6,"B stated QB");close(B.w,.1,"B stated WB");}
    rectangles++;
  }

  const reservoir=reservoirTransfer(600,300,1000);
  close(reservoir.donor,-5/3,"C donor");close(reservoir.recipient,10/3,"C recipient");close(reservoir.generated,5/3,"C generation");
  close(reservoirTransfer(600,600,1000).generated,0,"C equal temperatures");
  let relaxations=0;
  for(const t of [.1,.3,1,3])for(const x0 of [0,.15,.5,1,xeq(1/t)]){
    let previous=-Infinity;
    for(let i=0;i<=100;i++){
      const p=relaxation(x0,t,i/100),xx=x0+(xeq(1/t)-x0)*i/100;
      close(p.q,xx-x0,"D heat");close(p.ds,h(xx)-h(x0),"D system entropy");
      close(p.bath,-p.q/t,"D reservoir entropy");
      close(p.generated,p.kl,"D independent KL agreement");
      maxKL=Math.max(maxKL,Math.abs(p.generated-p.kl));
      assert(p.generated>=previous-tolerance&&p.generated>=-tolerance,"D monotone nonnegative generation");
      previous=p.generated;
      if(i===100)close(p.x,p.eq,"D final equilibrium");
      relaxations++;
    }
  }
  assert(relaxation(.5,.3,1).ds<0&&relaxation(0,1,1).ds>0,"D heating and cooling");

  let quenchCases=0;
  for(const t of [.3,1,2])for(const e0 of [.2,1,3])for(const e1 of [.1,e0,4]){
    const x0=xeq(e0/t), x1=xeq(e1/t);
    const p=processPoint("isothermal",x0,e0,1,e1);
    const trial=compareSuddenWork(p);
    const directKL=x0*Math.log(x0/x1)+(1-x0)*Math.log((1-x0)/(1-x1));
    close(trial.suddenWork,x0*(e1-e0),"Quench frozen-population work");
    close(trial.reversibleWork,simpson(e=>xeq(e/t),e0,e1),"Quench reference work by quadrature");
    close(trial.relaxationHeat,e1*(x1-x0),"Quench heat at fixed final gap");
    close(trial.suddenWork+trial.relaxationHeat,e1*x1-e0*x0,"Quench first law");
    close(trial.kl,directKL,"Quench relative entropy");
    close(trial.excessWork,t*directKL,"Quench excess work");
    close(trial.generated,directKL,"Quench entropy balance");
    assert(trial.excessWork>=-tolerance,"Quench work bound in either direction");
    quenchCases++;
  }

  let processCases=0;
  for(const x of [.05,.25,.45])for(const e of [.5,1,2.5])
  for(const mode of ["isothermal","adiabatic","fixed-gap","isoenergetic"])for(const f of [0,.2,.5,1]){
    const p=processPoint(mode,x,e,f);
    balance(p);
    const gap=g=>e+(3-e)*g;
    const probability=g=>mode==="isothermal"?xeq(entropySlope(x)*gap(g)/e)
      :mode==="isoenergetic"?x*e/gap(g):x;
    const numerical=simpson(probability,0,f)*(mode==="fixed-gap"?0:3-e);
    maxQuadrature=Math.max(maxQuadrature,Math.abs(numerical-p.w));
    close(numerical,p.w,"E/J independent work");
    assert(p.to.x>0&&p.to.x<.5,"E positive temperature branch");
    if(mode==="isothermal")close(p.to.t,p.from.t,"E fixed temperature");
    if(mode==="adiabatic"){close(p.to.s,p.from.s,"E fixed entropy");close(p.q,0,"E zero heat");}
    if(mode==="fixed-gap"){close(p.to.e,p.from.e,"E fixed gap");close(p.w,0,"E zero work");}
    if(mode==="isoenergetic"){close(p.to.u,p.from.u,"E fixed energy");close(p.q,-p.w,"E opposite signed transfers");}
    close(p.to.u,p.to.x*p.to.e,"J energy coordinates");
    close(p.to.s,h(p.to.x),"J entropy coordinates");
    close(p.to.force,-p.to.x,"J force coordinates");
    processCases++;
  }
  for(const t of [.3,1,2])for(const mode of ["isothermal","adiabatic"]){
    const p=processPoint(mode,xeq(.5/t),.5,1);
    close(p.from.t,t,"J initial temperature");
    close(p.to.t,mode==="isothermal"?t:6*t,"J end temperature");
  }

  let cycles=0;
  for(const [th,tc,eh,ec] of [[3,1,2,1],[2,1,3,1],[2,1,2,1],[5,.2,4,.3],[1.1,1,4,.3]]){
    const c=ottoCycle(th,tc,eh,ec), net=accumulate(c.steps);
    for(const p of c.steps)balance(p);
    balance(net);
    close(net.du,0,"F cycle closes");
    close(-net.w,c.workOut,"F work sign");
    close(c.generated,-c.steps[0].q/th-c.steps[2].q/tc,"F reservoir entropy");
    close(c.generated,c.kl,"F entropy vs independent KL");
    maxKL=Math.max(maxKL,Math.abs(c.generated-c.kl));
    assert(c.generated>=-tolerance,"F nonnegative generation");
    if(c.mode==="Engine")assert(c.efficiency<c.engineBound,"F engine below Carnot");
    if(c.mode==="Refrigerator")assert(c.cop<c.refrigeratorBound,"F refrigerator below Carnot");
    if(c.mode==="Zero output")assert(c.efficiency===null&&c.cop===null&&c.workOut===0&&c.nearBoundary===null,"F no defined performance at zero output");
    if(th===3){close(c.efficiency,.5,"F stated efficiency");close(c.engineBound,2/3,"F stated Carnot bound");}
    if(th===2&&eh===3){close(c.cop,.5,"F stated COP");close(c.refrigeratorBound,1,"F stated reversible COP");}
    cycles++;
  }
  for(const a of [.01,.001,.0001]){
    const c=ottoCycle(2,1,2,1+a), leading=c.nearBoundary;
    close(leading.efficiencyDeficit,c.engineBound-c.efficiency,"Otto exact efficiency deficit");
    close(c.workOut/leading.leadingWork,1,"Otto linear work scaling",2*a);
    close(c.generated/leading.leadingEntropy,1,"Otto quadratic entropy scaling",a);
  }
  // Both decimal slider pairs satisfy eH*tC = eC*tH exactly.
  const roundedBoundaries = [[2.09,.38],[2.31,.42]];
  for (const [eh,ec] of roundedBoundaries) {
    const c = ottoCycle(1.1,.2,eh,ec);
    assert(c.mode === "Zero output", "Otto equal reduced gaps give zero output");
    assert(c.a === 0 && c.xh === c.xc, "Otto boundary has a shared population");
    assert(c.steps[0].q === 0 && c.steps[2].q === 0 && c.workOut === 0 && c.generated === 0,
      "Otto boundary has zero heat, net work and entropy generation");
    assert(c.efficiency === null && c.cop === null && c.nearBoundary === null,
      "Otto performance is undefined at the rounded boundary");
    assert(ottoCycle(1.1,.2,eh,ec+.01).mode === "Engine", "Otto adjacent engine");
    assert(ottoCycle(1.1,.2,eh,ec-.01).mode === "Refrigerator", "Otto adjacent refrigerator");
  }

  const budget=engineBudget(600,300,1000,.25);
  close(budget.reversible,500,"G stated reversible work");close(budget.work,375,"G stated work");
  close(budget.qc,625,"G stated rejected heat");close(budget.generated,125/300,"G stated generation");
  for(const f of [0,.25,.5,1]){
    const a=engineBudget(450,400,5000,f);
    close(a.qc+a.work,5000,"G energy budget");
    close(a.generated,a.qc/400-5000/450,"G independent entropy accounting");
  }
  for(const [th,tc,a,b] of [[3,1,.1,.4],[2,1.9,.24,.25],[5,.5,.01,.49]]){
    const c=carnotCycle(th,tc,a,b), net=accumulate(c.steps);
    for(const p of c.steps){
      balance(p);
      const lo=p.from.x,hi=p.to.x;
      const w=lo===hi?lo*(p.to.e-p.from.e):simpson(x=>-p.from.t/(1-x),lo,hi);
      maxQuadrature=Math.max(maxQuadrature,Math.abs(p.w-w));
      close(w,p.w,"H direct parameter-work integral");
    }
    close(net.du,0,"H cycle energy closure");close(net.ds,0,"H cycle entropy closure");
    close(-net.w,c.workOut,"H net signed work");
    const polygon=c.states.reduce((total,s,i)=>{
      const next=c.states[(i+1)%4];return total+s.t*next.s-next.t*s.s;
    },0)/2;
    close(polygon,c.workOut,"H temperature-entropy polygon area");
    close(c.efficiency,1-tc/th,"H Carnot efficiency");close(c.generated,0,"H reversible generation");
    close(c.steps.at(-1).to.e,c.steps[0].from.e,"H gap closes");
    close(c.steps.at(-1).to.x,c.steps[0].from.x,"H population closes");
    cycles++;
  }
  for(const tc of [230,273,295])for(const th of [300,303,360])for(const f of [.1,.5,1]){
    const r=refrigeration(tc,th,f,1000);
    close(r.qh,r.qc+1000,"I energy closure");close(r.heatPumpCop,r.cop+1,"I COP relation");
    assert(r.generated>=-tolerance,"I nonnegative generation");
    if(f===1)close(r.generated,0,"I reversible limit");
  }

  let calorimetry=0;
  for(const g0 of [1,2,4])for(const g1 of [1,2,4]){
    const zero=degenerateLevels(g0,g1,0);
    close(zero.entropy,Math.log(g0),"K residual entropy");close(zero.capacity,0,"K zero capacity");
    close(zero.ground,1/g0,"K microstate probability");
    const high=degenerateLevels(g0,g1,1e8);
    close(high.ground,1/(g0+g1),"K high-T ground probability",3e-9);
    close(high.excited,1/(g0+g1),"K high-T excited probability",3e-9);
    close(high.entropy,Math.log(g0+g1),"K high-T entropy");
    for(const tau of [.1,.3,1,3]){
      const current=degenerateLevels(g0,g1,tau);
      assert(current.capacity>=0,"K nonnegative heat capacity");
      close(g0*current.ground+g1*current.excited,1,"K Boltzmann normalization");
      const b=1/tau;
      const integral=simpson(v=>{
        const p=1/(1+(g0/g1)*Math.exp(v));
        return v*p*(1-p);
      },b,b+55,8192);
      maxQuadrature=Math.max(maxQuadrature,Math.abs(integral-(current.entropy-zero.entropy)));
      close(integral,current.entropy-zero.entropy,"K independent calorimetric integral");
      calorimetry++;
    }
  }
  for(const r of [.01,.25,.6,1]){
    const d=demagnetization(2,2,r);
    close(d.e/d.t,1,"L gap-to-temperature ratio");
    close(d.x,xeq(1),"L fixed population");
    close(d.physicalFinal-d.physicalInitial,d.physicalWork,"L Zeeman Δu");
    close(d.shiftedWork-d.physicalWork,(d.e-2)/2,"L difference between references");
    if(r===1)close(d.physicalWork,0,"L identity at unit field ratio");
    else assert(d.physicalWork>0&&d.shiftedWork<0,"L opposite work signs");
  }
  for(const [qc,w,re,ds] of [[300,700,0,-2/3],[650,350,0,.5],[500,500,0,0],[300,600,100,-2/3]]){
    const result=engineFeasibility(1000,qc,w);
    close(result.residual,re,"M energy residual");close(result.reservoirEntropy,ds,"M entropy feasibility");
  }
  for(const b of [.1,1,3])for(const tau of [.5,1,5,10]){
    const start=kineticPoint(b,.9,tau,0), one=kineticPoint(b,.9,tau,tau);
    close(start.x,.9,"N initial condition");
    close(one.x-one.equilibrium,(.9-one.equilibrium)/Math.E,"N e-fold time");
    close(one.up/one.down,Math.exp(-b),"N detailed-balance rate ratio");
    close(one.equilibrium,kineticPoint(b,.9,.5,0).equilibrium,"N common equilibrium");
    const e=1e-5,d=(kineticPoint(b,.9,tau,tau+e).x-kineticPoint(b,.9,tau,tau-e).x)/(2*e);
    close(d,one.up*(1-one.x)-one.down*one.x,"N ODE derivative",2e-9);
    const deficitDerivative=(kineticPoint(b,.9,tau,tau+e).deficit-kineticPoint(b,.9,tau,tau-e).deficit)/(2*e);
    close(one.productionRate,-deficitDerivative,"N entropy production rate",2e-9);
    close(one.generated,h(one.x)-h(start.x)-b*(one.x-start.x),"N entropy balance with bath");
    close(kineticPoint(b,.9,tau,30*tau).generated,start.deficit,"N complete production independent of rate");
  }
  for(const x0 of [0,1]){
    const point=kineticPoint(1,x0,1,0);
    assert(point.productionRate===Infinity&&Number.isFinite(point.deficit)&&point.generated===0,"N endpoint rate and continuous entropy");
    assert(Number.isFinite(kineticPoint(1,x0,1,.1).productionRate),"N finite rate after leaving endpoint");
  }
  const stationary=kineticPoint(1,kineticPoint(1,.9,1,0).equilibrium,1,5);
  assert(stationary.productionRate===0&&stationary.deficit===0&&stationary.generated===0,"N stationary preparation");
  return {tolerance,rectangles,relaxations,quenchCases,processCases,cycles,
    roundedOttoBoundaries:roundedBoundaries.length,calorimetry,maxBalance,maxQuadrature,maxKL};
}
