console.log("Hello from TypeScript!");
/* Four ways to sum a list of numbers:
   - for-loop
   - while-loop
   - recursion
   - functional (Array.reduce)
*/

export function sumFor(nums: number[]): number {
  let total = 0;
  for (let i = 0; i < nums.length; i += 1) {
    total += nums[i];
  }
  return total;
}

export function sumWhile(nums: number[]): number {
  let total = 0;
  let i = 0;
  while (i < nums.length) {
    total += nums[i];
    i += 1;
  }
  return total;
}

export function sumRecursion(nums: number[]): number {
  if (nums.length === 0) return 0;
  const [head, ...tail] = nums;
  return head + sumRecursion(tail);
}

export function sumTheFunctionalWay(nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

// ---- Demo output (check in browser console) ----
const demo = [1, 2, 3, 4]; // expected 10
// You can add more tests: [], [5], [-1, 1], [10, -3, 2]

/* eslint-disable no-console */
console.log('sumFor:', sumFor(demo));
console.log('sumWhile:', sumWhile(demo));
console.log('sumRecursion:', sumRecursion(demo));
console.log('sumTheFunctionalWay:', sumTheFunctionalWay(demo));
/* eslint-enable no-console */
