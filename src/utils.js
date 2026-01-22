// computeRegression -> simple least-squares on [x,y] pairs
export function computeRegression(pairs) {
  if (!pairs || pairs.length < 2) return null;
  const n = pairs.length;
  const xs = pairs.map(p => p[0]);
  const ys = pairs.map(p => p[1]);
  const xMean = xs.reduce((s,x)=>s+x,0)/n;
  const yMean = ys.reduce((s,y)=>s+y,0)/n;
  let num = 0, den = 0;
  for (let i=0;i<n;i++){
    num += (xs[i]-xMean)*(ys[i]-yMean);
    den += (xs[i]-xMean)*(xs[i]-xMean);
  }
  const slope = den === 0 ? 0 : num/den;
  const intercept = yMean - slope*xMean;
  return { slope, intercept };
}

// optional: moving average
export function movingAverage(arr, window=5) {
  if (!arr.length) return [];
  const res = [];
  for (let i=0;i<arr.length;i++){
    const start = Math.max(0, i-window+1);
    const slice = arr.slice(start, i+1);
    res.push(slice.reduce((s,x)=>s+x,0)/slice.length);
  }
  return res;
}
