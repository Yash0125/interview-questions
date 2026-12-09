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
