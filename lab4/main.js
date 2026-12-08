// Варіант 1
function calculateSum(n) {
  let acc = 0;
  for (let i = 1; i <= n; i++) acc += i;
  return acc;
}

const multiply = function (a, b) {
  return a * b;
};

const power = (a, b) => a ** b;

function harmonicSeries(n) {
  if (n <= 1) return 1;
  return 1 / n + harmonicSeries(n - 1);
}

function createMultiplier(factor) {
  return function (val) {
    return val * factor;
  };
}

function applyFunction(value, fn) {
  return fn(value);
}

function processSet(set, cb) {
  const arr = [];
  for (const x of set) arr.push(cb(x));
  return arr;
}

// Варіант 2
function findMax(a, b) {
  return a >= b ? a : b;
}

const subtract = function (a, b) {
  return a - b;
};

const sqrt = (n) => Math.sqrt(n);

function geometricProgression(n, a, r) {
  if (n <= 1) return a;
  return a * (r ** (n - 1)) + geometricProgression(n - 1, a, r);
}

function createDivider(divisor) {
  return function (val) {
    return val / divisor;
  };
}

function applyOperation(a, b, fn) {
  return fn(a, b);
}

const mul2 = createMultiplier(2);
const mul4 = createMultiplier(4);
const setOne = new Set([2, 4, 6, 8, 10]);

const div2 = createDivider(2);
const div5 = createDivider(5);
const setTwo = new Set([5, 10, 15, 20]);

console.log("=== Варіант 1 (Максим Сапіга, КН-310, #19) ===");
console.log("calculateSum(19):", calculateSum(19));
console.log("multiply(19, 3):", multiply(19, 3));
console.log("power(2, 7):", power(2, 7));
console.log("harmonicSeries(7):", harmonicSeries(7).toFixed(4));
console.log("createMultiplier(2)(19) / (4)(19):", mul2(19), "/", mul4(19));
console.log("applyFunction(19, x => x + 100):", applyFunction(19, (x) => x + 100));
console.log("processSet(setOne, x => x * 3):", processSet(setOne, (x) => x * 3));

console.log("\n=== Варіант 2 ===");
console.log("findMax(19, 34):", findMax(19, 34));
console.log("subtract(50, 19):", subtract(50, 19));
console.log("sqrt(169):", sqrt(169));
console.log("geometricProgression(4, 2, 4):", geometricProgression(4, 2, 4));
console.log("createDivider(2)(50) / (5)(50):", div2(50), "/", div5(50));
console.log("applyOperation(19, 11, (a,b) => a + b):", applyOperation(19, 11, (a, b) => a + b));
console.log("processSet(setTwo, x => x / 5):", processSet(setTwo, (x) => x / 5));

if (typeof document !== "undefined") {
  const fill = (id, rows) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = rows
      .map(
        ([k, expr, res]) => `
      <div class="res-line">
        <div><strong>${k}</strong> <code>${expr}</code></div>
        <span class="res-val">${res}</span>
      </div>`
      )
      .join("");
  };

  fill("v1-box", [
    ["1. Сума 1..n", "calculateSum(19)", calculateSum(19)],
    ["2. Множення", "multiply(19, 3)", multiply(19, 3)],
    ["3. Степінь", "power(2, 7)", power(2, 7)],
    ["4. Гармонічний ряд", "harmonicSeries(7)", harmonicSeries(7).toFixed(4)],
    ["5. Замикання-множник", "mul2(19) / mul4(19)", `${mul2(19)} / ${mul4(19)}`],
    ["6. applyFunction", "applyFunction(19, x => x + 100)", applyFunction(19, (x) => x + 100)],
    ["7*. processSet", "processSet({2,4,6,8,10}, x => x*3)", `[${processSet(setOne, (x) => x * 3).join(", ")}]`]
  ]);

  fill("v2-box", [
    ["1. Найбільше число", "findMax(19, 34)", findMax(19, 34)],
    ["2. Віднімання", "subtract(50, 19)", subtract(50, 19)],
    ["3. Квадратний корінь", "sqrt(169)", sqrt(169)],
    ["4. Геом. прогресія", "geometricProgression(4, 2, 4)", geometricProgression(4, 2, 4)],
    ["5. Замикання-дільник", "div2(50) / div5(50)", `${div2(50)} / ${div5(50)}`],
    ["6. applyOperation", "applyOperation(19, 11, a + b)", applyOperation(19, 11, (a, b) => a + b)],
    ["7*. processSet", "processSet({5,10,15,20}, x => x/5)", `[${processSet(setTwo, (x) => x / 5).join(", ")}]`]
  ]);

  const btn = document.getElementById("runCalc");
  if (btn) {
    btn.addEventListener("click", () => {
      const n = Math.max(1, Math.min(25, Number(document.getElementById("pN").value) || 5));
      const a = Number(document.getElementById("pA").value) || 2;
      const b = Number(document.getElementById("pB").value) || 3;
      document.getElementById("calcTerm").textContent = [
        `calculateSum(${n})                -> ${calculateSum(n)}`,
        `harmonicSeries(${n})              -> ${harmonicSeries(n).toFixed(5)}`,
        `multiply(${a}, ${b})               -> ${multiply(a, b)}`,
        `power(${a}, ${b})                  -> ${power(a, b)}`,
        `findMax(${a}, ${b})                -> ${findMax(a, b)}`,
        `geometricProgression(${n}, ${a}, ${b}) -> ${geometricProgression(n, a, b)}`
      ].join("\n");
    });
  }
}
