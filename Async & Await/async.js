

// Example 1

async function greet() {
  return "Hello, world!";
}

greet().then(message => console.log(message));     // Output: Hello, world!



// Example 2


async function delayedGreeting() {
  return new Promise(resolve =>  
                
     // waits until promise resolves  

    setTimeout(() => resolve("Misard Academy"), 2000)       // promise resolves after 1 second
  );}
delayedGreeting().then(message => console.log(message));  

// Output (after 2 seconds): Misard Academy
