//Task18//

function dot(a, b) {
  return a.reduce((s, v, i) => s + v * b[i], 0);
}

function norm(v) {
  return Math.sqrt(dot(v, v));
}

function scalarMultiply(v, s) {
  return v.map((x) => x * s);
}

function subtract(a, b) {
  return a.map((v, i) => v - b[i]);
}

function qrDecomposition(A) {
  const n = A.length;
  const m = A[0].length;

  let a = [];
  for (let j = 0; j < m; j++) {
    a.push(A.map((row) => row[j]));
  }

  let e = [];
  let R = Array.from({ length: m }, () => Array(m).fill(0));

  for (let i = 0; i < m; i++) {
    let u = a[i].slice();
    for (let k = 0; k < i; k++) {
      const r = dot(e[k], a[i]);
      R[k][i] = r;
      u = subtract(u, scalarMultiply(e[k], r));
    }
    const normu = norm(u);
    R[i][i] = normu;
    e[i] = scalarMultiply(u, 1 / normu);
  }

  const Q = A.map((_, r) => e.map((col) => col[r]));

  return { Q, R };
}

const A = [
  [1, 1],
  [1, 2],
  [1, 3],
];

const { Q, R } = qrDecomposition(A);
console.log("Q =");
console.table(Q);
console.log("R =");
console.table(R);
