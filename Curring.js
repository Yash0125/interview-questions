// What is currying function in JavaScript ?

// It is a technique in functional programming, that transforms the function of multiple arguments into
// several functions of a single argument in sequence.

// It helps us to create a higher-order function
// It reduces the chances of error in our function by dividing it into multiple smaller functions that can handle one responsibility.
// It is very useful in building modular and reusable code
// It helps us to avoid passing the same variable multiple times
// It makes the code more readable

function calculateVolume(length, breadth, height) {
  return length * breadth * height;
}
console.log(calculateVolume(4, 5, 6)); //120

// This example explains the currying technique with the help of closures.

function calculateVolume(length) {
  return function (breadth) {
    return function (height) {
      return length * breadth * height;
    };
  };
}
console.log(calculateVolume(4)(5)(6));

// Que - 1 get sum(1)(2)(3)().....

let sum = function (a) {
  return function (b) {
    if (b) {
      return sum(a + b);
    } else {
      return a;
    }
  };
};

console.log(sum(1)(2)(3)(4)());

// ==========================================
// CURRYING IN JAVASCRIPT
// ==========================================

// What is Currying in JavaScript?

// It is a technique in functional programming that transforms a function
// with multiple arguments into a sequence of functions, each accepting one argument.

// It helps us create higher-order functions.
// It makes code reusable and modular.
// It helps us avoid passing the same arguments repeatedly.
// It improves code readability.
// It uses closures to remember previously passed arguments.

// ------------------------------------------
// Basic Example: Normal Function
// ------------------------------------------

function calculateVolume(length, breadth, height) {
  return length * breadth * height;
}

console.log(calculateVolume(4, 5, 6)); // 120

// ------------------------------------------
// Basic Example: Using Currying
// ------------------------------------------

function calculateVolume(length) {
  return function (breadth) {
    return function (height) {
      return length * breadth * height;
    };
  };
}

console.log(calculateVolume(4)(5)(6)); // 120

// Explanation:
// Each function accepts one argument and returns another function.
// The inner functions remember previous arguments using closures.

// ==========================================
// Q1. Basic Currying Implementation
// ==========================================

// Question:
// Convert a normal function f(a, b) into f(a)(b).

function f(a) {
  return function (b) {
    console.log(a, b);
  };
}

f(10)(20); // 10 20

// Explanation:
// The outer function accepts a and returns an inner function.
// The inner function accepts b.
// Closure allows the inner function to remember the value of a.

// ==========================================
// Q2. Currying for Sum
// ==========================================

// Question:
// Implement sum(2)(6)(1) using currying.

function sum(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(sum(2)(6)(1)); // 9
console.log(sum(1)(2)(3)); // 6

// Explanation:
// Each function accepts one argument.
// The final function adds all three arguments.
// Previous arguments are remembered using closures.

// ==========================================
// Q3. Reusing Variables (Evaluate)
// ==========================================

// Question:
// Create an evaluate function that accepts an operation
// and two numbers, and performs the required operation.

function evaluate(operation) {
  return function (a) {
    return function (b) {

      if (operation === "sum") return a + b;

      else if (operation === "multiply") return a * b;

      else if (operation === "subtract") return a - b;

      else if (operation === "divide") return a / b;

    };
  };
}

console.log(evaluate("sum")(4)(2));      // 6
console.log(evaluate("multiply")(4)(2)); // 8
console.log(evaluate("subtract")(4)(2));// 2
console.log(evaluate("divide")(4)(2));   // 2

// Explanation:
// The first function accepts the operation.
// The second function accepts the first number (a).
// The third function accepts the second number (b).
// We can reuse the same function for different operations.

// ==========================================
// Q4. Infinite Currying
// ==========================================

// Question:
// Implement an add function that supports infinite chained calls.
// Example: add(1)(2)(3)(4)()

function add(a) {
  return function (b) {

    if (b) {
      return add(a + b);
    }

    return a;
  };
}

console.log(add(1)(2)(3)());       // 6
console.log(add(1)(2)(3)(4)());    // 10
console.log(add(5)(10)());         // 15

// Explanation:
// The inner function keeps accepting new arguments.
// Each call adds b to a and calls add() again with the updated sum.
// When no argument is passed, b becomes undefined and the final sum is returned.
// Closure helps remember the accumulated value.

// ==========================================
// Q5. DOM Manipulation Using Currying
// ==========================================

// Question:
// Create a function that updates an HTML element's text content.
// Initialize the element ID once and reuse the function.

function updateElementText(id) {
  return function (content) {
    document.querySelector("#" + id).textContent = content;
  };
}

const updateHeader = updateElementText("heading");

updateHeader("Welcome to JavaScript");

// Explanation:
// The outer function accepts the element ID.
// The inner function accepts the text content.
// Closure remembers the element ID.
// We can reuse updateHeader() to update the same element with different text.

// Example HTML:
// <h1 id="heading">Hello</h1>

// ==========================================
// Q6. Generic Curry Implementation
// ==========================================

// Question:
// Create a reusable curry() function that converts
// a normal function into a curried function.

function curry(func) {
  return function curriedFunc(...args) {

    if (args.length >= func.length) {
      return func(...args);
    }

    return function (...next) {
      return curriedFunc(...args, ...next);
    };

  };
}

function sum(a, b, c, d) {
  return a + b + c + d;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)(4));    // 10
console.log(curriedSum(1, 2)(3, 4));    // 10
console.log(curriedSum(1, 2, 3)(4));    // 10
console.log(curriedSum(1, 2, 3, 4));    // 10

// Explanation:
// func represents the original function.
// func.length gives the number of parameters expected by the original function.
// ...args collects the arguments passed so far.
// If all required arguments are received, the original function executes.
// Otherwise, another function is returned to collect more arguments.
// ...next collects the next arguments.
// [...args, ...next] are combined and passed again to curriedFunc.
// Closure remembers the previously collected arguments.

// ==========================================
// IMPORTANT CONCEPTS TO REMEMBER
// ==========================================

// 1. Currying: Converts multiple arguments into nested single-argument functions.
// 2. Closure: Remembers variables from the outer function.
// 3. Higher-Order Function: A function that accepts or returns another function.
// 4. Rest Parameter (...args): Collects multiple arguments into an array.
// 5. Spread Operator (...args): Expands array elements into individual arguments.
// 6. func.length: Returns the number of parameters in a function.
