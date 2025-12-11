"use strict";

//Task 17//
function identity(n) {
  const I = new Array(n).fill(0).map(() => new Array(n).fill(0));
  for (let i = 0; i < n; i++) I[i][i] = 1;
  return I;
}

function prettyPrintMatrix(M) {
  return M.map((row) => row.map((v) => Number(v.toFixed(8))));
}

function gaussJordanInverse(A) {
  const n = A.length;
  if (!A.every((row) => row.length === n)) throw new Error("A must be square");

  const M = A.map((row, i) => row.slice().concat(identity(n)[i]));

  for (let col = 0; col < n; col++) {
    let maxRow = col;
    let maxVal = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(M[r][col]);
      if (v > maxVal) {
        maxVal = v;
        maxRow = r;
      }
    }
    if (maxRow !== col) {
      const tmp = M[col];
      M[col] = M[maxRow];
      M[maxRow] = tmp;
    }
    const pivot = M[col][col];
    if (Math.abs(pivot) < 1e-14)
      throw new Error("Matrix is singular or nearly singular");

    for (let j = 0; j < 2 * n; j++) M[col][j] /= pivot;

    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let j = 0; j < 2 * n; j++) {
        M[r][j] -= factor * M[col][j];
      }
    }
  }

  const Ainv = M.map((row) => row.slice(n, 2 * n));
  return Ainv;
}

(function main() {
  const A = [
    [3, 1, -1],
    [2, 4, 5],
    [-1, 2, 6],
  ];
  console.log("A:");
  console.table(A);
  try {
    const Ainv = gaussJordanInverse(A);
    console.log("A^{-1}:");
    console.table(prettyPrintMatrix(Ainv));
    const n = A.length;
    const prod = new Array(n).fill(0).map(() => new Array(n).fill(0));
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        for (let k = 0; k < n; k++) prod[i][j] += A[i][k] * Ainv[k][j];
    console.log("A * A^{-1} (should be identity):");
    console.table(prettyPrintMatrix(prod));
  } catch (err) {
    console.error("Error:", err.message);
  }
})();
