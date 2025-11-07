
// Example 1


async function getNumber() {
  const promise = Promise.resolve(2003);      
  const result = await promise;            // waits until promise resolves
  console.log(result);             // Output: 2003
}

getNumber();



// Example 2


async function fetchData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const post = await response.json();

  // Modify properties as needed

  
  post.title = "Tharun Kumar";
  post.body = "This code is presented by student of Madan and his Name as Tharun.";

  console.log(post);
  return post;           // returns a promise resolved with "Fetched Data!"
}

fetchData();


 // waits until promise resolves
  return result; // returns a promise resolved with "Fetched Data!"