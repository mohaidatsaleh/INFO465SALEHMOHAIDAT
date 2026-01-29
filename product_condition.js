// product_condition.js
// This program reads integers from the user until they enter 'q' (or 'Q').
// It echoes the integers entered, then checks whether the product of any
// two entered integers equals a third entered integer.
// Example: 3, 27, 4, 9 -> Condition is met: 3 x 9 = 27
// If no such relationship exists, it prints: Condition was not met
// Error handling: if input is not an integer or q/Q, it shows an error message.

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let nums = [];

// Checks whether there exist a, b, c in the list such that a * b === c.
// Returns an object with details if found, otherwise returns null.
function findProductCondition(arr) {
  // We can brute force because the list is user-entered and likely small.
  // We will allow using different indexes. (Same value can appear multiple times.)
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i === j) continue; // use two different entries for the product
      const product = arr[i] * arr[j];

      // Look for a third integer equal to the product (k can be different from i and j)
      for (let k = 0; k < arr.length; k++) {
        if (k === i || k === j) continue;
        if (arr[k] === product) {
          return { a: arr[i], b: arr[j], c: arr[k] };
        }
      }
    }
  }
  return null;
}

function ask() {
  rl.question("Enter an integer (or q to quit): ", (input) => {
    const s = input.trim();

    // Quit condition (accepts q or Q)
    if (s.toLowerCase() === "q") {
      console.log("\nIntegers entered:", nums);

      // If fewer than 3 integers, condition cannot be met
      if (nums.length < 3) {
        console.log("Condition was not met");
        rl.close();
        return;
      }

      const match = findProductCondition(nums);

      if (match) {
        console.log(`Condition is met: ${match.a} x ${match.b} = ${match.c}`);
      } else {
        console.log("Condition was not met");
      }

      rl.close();
      return;
    }

    // Convert input to number and validate integer
    const n = Number(s);

    if (!Number.isInteger(n)) {
      console.log("Error: Please enter a valid integer or q to quit.");
    } else {
      nums.push(n);
      console.log(`You entered: ${n}`);
    }

    ask();
  });
}

console.log("Product Condition Checker");
ask();
