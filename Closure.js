// count() // 1
// count() // 2
// count() // 3
// count.reset() // 0
// count() // 1
// count() // 2
// count() // 3


const count=(()=>{
    let counter = 0;
    function inner(){
        counter++;
        console.log(counter)
        return counter
    }
    inner.reset  = function(){
        counter = 0
    }
    return inner
    
})()

count()
count()
count()
count.reset()
count()
// -----------------------------------------------------
## Module Pattern in JavaScript

**Definition:**
The Module Pattern is a design pattern used to create private and public variables and functions. It uses an IIFE (Immediately Invoked Function Expression) and closures to achieve data privacy.

**Why use it?**
- To keep variables and functions private.
- To avoid global scope pollution.
- To expose only required methods.

### Example: Module Pattern using IIFE

```javascript
const counter = (function () {
  let count = 0; // Private variable

  function increment() {
    count++;
    return count;
  }

  function decrement() {
    count--;
    return count;
  }

  function getCount() {
    return count;
  }

  // Exposing public methods
  return {
    increment,
    decrement,
    getCount
  };
})();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.getCount());  // 1

console.log(counter.count); // undefined (Private variable)
```

### How does it work?

1. **IIFE:** Executes immediately when defined.
2. **Private variable:** `count` cannot be accessed directly from outside.
3. **Return:** Returns an object containing public methods.
4. **Closure:** Returned methods remember the outer lexical environment, so they can access `count` even after the IIFE finishes executing.

**Important:** The Module Pattern works because of IIFE + Closures.

### Video Reference

[JavaScript Module Pattern - Watch Video](https://youtu.be/sZjlEKbaykc?si=OqZlFd6Ay4fhdani)

# JavaScript Closures – Important Examples

## 1. Lexical Scope / Shadowing

```javascript
let count = 0;

(function printCount() {
  if (count === 0) {
    let count = 1; // Shadowing the outer count
    console.log(count); // 1
  }

  console.log(count); // 0
})();
```

// Output:
// 1
// 0

// Explanation:
// The inner `let count` shadows the outer variable inside the if block.
// Outside the if block, the outer count is accessed.
// This demonstrates lexical scope and variable shadowing.

---

## 2. Create Base Function (Closure)

```javascript
function createBase(num) {
  return function (innerNum) {
    console.log(innerNum + num);
  };
}

var addSix = createBase(6);

addSix(10); // 16
addSix(21); // 27
```

// Output:
// 16
// 27

// Explanation:
// The inner function remembers the `num` variable from its outer function.
// Even after createBase() finishes execution, the inner function can still access num.
// This is called a Closure.

---

## 3. Time Optimization Using Closure

```javascript
function find() {
  let a = [];

  for (let i = 0; i < 1000000; i++) {
    a[i] = i * i;
  }

  return function (index) {
    console.log(a[index]);
  };
}

const closure = find();

closure(6); // 36
closure(12); // 144
```

// Output:
// 36
// 144

// Explanation:
// The find() function creates an array and calculates squares only once.
// The returned function remembers the array through closure.
// We can access any calculated value directly using its index.
// This avoids recreating the array every time we need a value.

---

## 4. setTimeout + Block Scope (let vs var)

```javascript
// Using let fixes the issue because let is block-scoped.

for (let i = 0; i < 3; i++) {
  setTimeout(function log() {
    console.log(i);
  }, i * 1000);
}
```

// Output (with 1-second intervals):
// 0  -> Immediately
// 1  -> After 1 second
// 2  -> After 2 seconds

// Explanation:
// let creates a separate binding for each loop iteration.
// Each setTimeout callback remembers its own value of i through closure.
// If we use var instead, all callbacks share the same variable and print 3.

---

## 5. Private Counter Using Closure (Module Pattern)

```javascript
function counter() {
  var _counter = 0; // Private variable

  return {
    add: function (inc) {
      _counter += inc;
    },

    retrieve: function () {
      return "Counter = " + _counter;
    }
  };
}

const c = counter();

c.add(5);
c.add(10);

console.log(c.retrieve()); // Counter = 15
```

// Output:
// Counter = 15

// Explanation:
// _counter is a private variable and cannot be accessed directly from outside.
// The returned add() and retrieve() methods can access it through closure.
// This is an example of the Module Pattern.
// It provides data privacy and controlled access to variables.

---

## 6. Once Function (Polyfill)

```javascript
function once(func, context) {
  let ran;

  return function () {
    if (func) {
      ran = func.apply(context || this, arguments);
      func = null;
    }

    return ran;
  };
}

function greeting(name) {
  console.log("Hello " + name);
  return "Executed";
}

const onceGreeting = once(greeting);

console.log(onceGreeting("Yash"));
console.log(onceGreeting("John"));
```

// Output:
// Hello Yash
// Executed
// Executed

// Explanation:
// once() ensures that the original function executes only once.
// After the first execution, func is set to null.
// The closure remembers the value of ran and the updated func variable.
// Subsequent calls return the previous result without executing the original function again.

---

## 7. Memoization Using Closure

```javascript
function myMemoize(fn, context) {
  const res = {};

  return function (...args) {
    var argsCache = JSON.stringify(args);

    if (!res[argsCache]) {
      res[argsCache] = fn.call(context || this, ...args);
    }

    return res[argsCache];
  };
}

function square(num) {
  console.log("Calculating...");
  return num * num;
}

const memoizedSquare = myMemoize(square);

console.log(memoizedSquare(5));
console.log(memoizedSquare(5));
console.log(memoizedSquare(6));
```

// Output:
// Calculating...
// 25
// 25
// Calculating...
// 36

// Explanation:
// Memoization is an optimization technique that stores previously calculated results.
// The res object acts as a cache.
// Before executing the function, we check whether the result already exists.
// If it exists, we return the cached result.
// Otherwise, we calculate and store the result.
// Closure allows the returned function to remember the cache between calls.

// Note:
// This implementation uses a truthiness check, so falsy results like 0, false, or undefined
// can be recalculated. Using Object.hasOwn(res, argsCache) would handle those cases better.
// For production use, consider Map and account for object arguments and cache size.


                                          
