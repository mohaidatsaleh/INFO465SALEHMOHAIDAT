// mean_median.js
// This program reads integers from the user until they enter 'q'.
// It stores the integers in an array, then calculates and displays
// the mean (average) and median of the numbers entered.

const readline = require("readline");

// Create an interface for reading user input from the console
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Array to store user-entered integers
let numbers = [];

// Function to calculate the mean (average)
function calculateMean(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum / arr.length;
}

// Function to calculate the median
function calculateMedian(arr) {
  // Create a sorted copy of the array
  let sorted = [...arr].sort((a, b) => a - b);
  let middle = Math.floor(sorted.length / 2);

  // If the array length is odd, return the middle value
  if (sorted.length % 2 !== 0) {
    return sorted[middle];
  }

  // If the array length is even, return the average of the two middle values
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

// Function to repeatedly ask the user for input
function askForInput() {
  rl.question("Enter an integer (or q to quit): ", (input) => {
    let trimmedInput = input.trim();

    // If user enters 'q', stop input and calculate results
    if (trimmedInput.toLowerCase() === "q") {
      if (numbers.length === 0) {
        console.log("No numbers were entered. Program ending.");
      } else {
        let mean = calculateMean(numbers);
        let median = calculateMedian(numbers);

        console.log("\nNumbers entered:", numbers);
        console.log("Mean (average):", mean);
        console.log("Median:", median);
      }
      rl.close();
      return;
    }

    // Convert input to a number
    let value = Number(trimmedInput);

    // Error handling: input must be an integer
    if (!Number.isInteger(value)) {
      console.log("Invalid input. Please enter a valid integer.");
    } else {
      numbers.push(value);
      console.log(`Added ${value} to the list.`);
    }

    // Ask for the next input
    askForInput();
  });
}

// Start the program
console.log("Mean and Median Calculator");
askForInput();
