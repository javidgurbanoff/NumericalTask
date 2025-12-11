//Task23//
function f(x) {
  return x * x * x - 3 * x + 1;
}

function df(x) {
  return 3 * x * x - 3;
}

function newtonMethod(x0, iterations = 5) {
  let x = x0;
  console.log("Newton Method Iterations:");
  for (let i = 0; i < iterations; i++) {
    const fx = f(x);
    const dfx = df(x);
    const xNext = x - fx / dfx;
    console.log(`x${i + 1} = ${xNext}`);
    x = xNext;
  }
  return x;
}

const root = newtonMethod(1.0, 6);
console.log("Approx root =", root);
