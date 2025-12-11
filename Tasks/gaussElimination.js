"use strict";

//Task 16//
function deepCopy(mat) {
  return mat.map((row) => row.slice());
}

function forwardElimination(A, b) {
  const n = A.length;
  const M = A.map((row, i) => row.concat(b[i]));
  for (let k = 0; k < n - 1; k++) {
    let maxRow = k;
    let maxVal = Math.abs(M[k][k]);
    for (let i = k + 1; i < n; i++) {
      const val = Math.abs(M[i][k]);
      if (val > maxVal) {
        maxVal = val;
        maxRow = i;
      }
    }
    if (maxRow !== k) {
      const tmp = M[k];
      M[k] = M[maxRow];
      M[maxRow] = tmp;
    }
    const pivot = M[k][k];
    if (Math.abs(pivot) < 1e-12) {
      throw new Error(
        "Matrix is singular or nearly singular during elimination."
      );
    }
    for (let i = k + 1; i < n; i++) {
      const factor = M[i][k] / M[k][k];
      for (let j = k; j <= n; j++) {
        M[i][j] -= factor * M[k][j];
      }
    }
  }
  return M;
}

function backSubstitution(U) {
  const n = U.length;
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = U[i][n];
    for (let j = i + 1; j < n; j++) s -= U[i][j] * x[j];
    if (Math.abs(U[i][i]) < 1e-12)
      throw new Error("Zero diagonal element on back substitution.");
    x[i] = s / U[i][i];
  }
  return x;
}

function solveGauss(A, b) {
  if (A.length !== A[0].length) throw new Error("Matrix A must be square");
  if (A.length !== b.length) throw new Error("Incompatible dimensions");
  const U = forwardElimination(deepCopy(A), b.slice());
  return backSubstitution(U);
}

(function main() {
  const A = [
    [3, 1, -1],
    [2, 4, 5],
    [-1, 2, 6],
  ];
  const b = [2, 25, 19];

  console.log("Matrix A:");
  console.table(A);
  console.log("Vector b:", b);

  try {
    const x = solveGauss(A, b);
    console.log("Solution x:");
    console.log(x.map((v) => Number(v.toFixed(8))));
  } catch (err) {
    console.error("Error:", err.message);
  }
})();
