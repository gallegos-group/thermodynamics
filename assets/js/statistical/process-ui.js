import { colors, number } from "./ui.js";

export const { blue, crimson, gold } = colors;
export const samples = (count=100) => Array.from({length:count+1},(_,i)=>i/count);
export const dot = (x,y,color=crimson) => ({points:[[x,y]],style:"points",color});
export const line = (points,color=blue,extra={}) => ({points,color,...extra});
export const transferStats = step => [["Signed heat q",step.q],["Signed work w",step.w],["Internal energy change Δu",step.du],["Entropy change Δs",step.ds]];
export const populationDrawing = x => Uint8Array.from({length:20},(_,i)=>i<Math.round(20*x));
export const stageRange = count => Array.from({length:count+1},(_,i)=>[i,i===0?"0 · Initial state":i+" · Stroke completed"]);
export const stagePresets = count => [["Next stroke",({stage})=>({stage:Math.min(count,Number(stage)+1)})],["Reset traversal",{stage:0}]];

export function coordinates(series,xLabel,yLabel,padding=0.09) {
  const values=series.flatMap(item=>item.points);
  const extent=items=>{
    const low=Math.min(...items),high=Math.max(...items);
    const margin=Math.max(0.025,(high-low)*padding);
    return [low-margin,high+margin];
  };
  const [yMin,yMax]=extent(values.map(point=>point[1]));
  return {series,domain:extent(values.map(point=>point[0])),yMin,yMax,xLabel,yLabel};
}

export function levelPlot(entries,stageLabel) {
  const series=entries.flatMap(({at,ground,excited,x,color}) => [
    line([[at-.25,ground],[at+.25,ground]],color),
    line([[at-.25,excited],[at+.25,excited]],color),
    dot(at,ground,color),dot(at,excited,x>0?crimson:blue)
  ]);
  return {...coordinates(series,stageLabel,"Level energy / E*"),xTicks:entries.map(item=>item.at)};
}

export function stackChart(segments,count,maximum,xLabel,yLabel) {
  const base=Array(count).fill(0);
  const series=segments.map(({amounts,color})=>({
    style:"stack",color,points:amounts.map((amount,index)=>{
      const bottom=base[index];
      base[index]+=amount;
      return [index,amount,bottom];
    })
  }));
  return {series,domain:[-.5,count-.5],xTicks:base.map((_,i)=>i),yMax:maximum*1.1,xLabel,yLabel};
}

export const signed = value => value>0?"+"+number(value):number(value);
