"use strict";

//Task 22//
function polyMultiply(a, b) {
  const res = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      res[i + j] += a[i] * b[j];
    }
  }
  return res;
}

function polyAdd(a, b) {
  const n = Math.max(a.length, b.length);
  const c = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    c[i] = (a[i] || 0) + (b[i] || 0);
  }
  return c;
}

function polyScale(a, s) {
  return a.map((v) => v * s);
}

function lagrangePolynomialCoefficients(points) {
  const n = points.length;
  let P = new Array(1).fill(0);
  for (let k = 0; k < n; k++) {
    const xk = points[k][0];
    const yk = points[k][1];
    let numer = [1];
    let denom = 1;
    for (let j = 0; j < n; j++) {
      if (j === k) continue;
      numer = polyMultiply(numer, [-points[j][0], 1]);
      denom *= xk - points[j][0];
    }
    const scalar = yk / denom;
    const term = polyScale(numer, scalar);
    P = polyAdd(P, term);
  }
  return P.map((c) => (Math.abs(c) < 1e-12 ? 0 : c));
}

function lagrangeEvaluate(points, x) {
  const n = points.length;
  let Px = 0;
  for (let k = 0; k < n; k++) {
    let Lk = 1;
    for (let j = 0; j < n; j++) {
      if (j === k) continue;
      Lk *= (x - points[j][0]) / (points[k][0] - points[j][0]);
    }
    Px += points[k][1] * Lk;
  }
  return Px;
}

function polynomialToString(coeffs) {
  const terms = [];
  for (let i = coeffs.length - 1; i >= 0; i--) {
    const c = coeffs[i];
    if (Math.abs(c) < 1e-12) continue;
    const sign = c >= 0 ? (terms.length ? " + " : "") : " - ";
    const mag = Math.abs(c);
    const coefStr = Math.abs(mag - 1) < 1e-12 && i !== 0 ? "" : mag.toFixed(6);
    const pow = i === 0 ? "" : i === 1 ? "x" : `x^${i}`;
    terms.push(`${sign}${coefStr}${pow}`);
  }
  return terms.length ? terms.join("") : "0";
}

(function main() {
  const pts = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 5],
  ];
  console.log("Points: ", pts);

  const xs = [0, 0.5, 1, 2.5, 3];
  xs.forEach((x) => {
    const val = lagrangeEvaluate(pts, x);
    console.log(`P(${x}) = ${val.toFixed(8)}`);
  });

  const coeffs = lagrangePolynomialCoefficients(pts);
  console.log("Polynomial coefficients (c0 + c1 x + c2 x^2 + ...):");
  console.log(coeffs.map((c) => Number(c.toFixed(8))));
  console.log("Polynomial (pretty):");
  console.log(polynomialToString(coeffs));
})();
