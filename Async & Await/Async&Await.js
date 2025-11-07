async function fetchUserData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await response.json();
    user.name = "Tharun Kumar" ;
    return `User name: ${user.name}`;
  } catch (error) {
    return `Error: ${error.message}`;
  }
}

fetchUserData().then(console.log);       // Output: User name: Tharun Kumar

