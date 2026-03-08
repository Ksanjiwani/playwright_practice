
// 1. PRINT STATEMENTS
// Used for debugging to see what your script is doing at a specific moment.
console.log("--- Starting Automation Script ---");

// 2. VARIABLES & DATATYPES
// We are modeling the data we saw on Swag Labs.

// 'const' is for values that should NEVER change during the test.
// We use Strings (text inside quotes) for locators and URLs.
const baseUrl = "https://www.saucedemo.com/";
const validUser = "standard_user"; 
const validPass = "secret_sauce";

// 'let' is for values that might change.
// We use Numbers for math/prices and Booleans (true/false) for flags.
let cartCount = 0; 
let isLoggedIn = false; 
let currentPrice = 29.99;

console.log("Target URL:", baseUrl);
console.log("Cart at start:", cartCount);

// 3. CONDITIONAL STATEMENTS (The Logic)
// Let's simulate a login attempt.

// Scenario A: User tries to login with wrong credentials
let inputUser = "standard_user";

console.log(`\nAttempting login with: ${inputUser}`);

if (inputUser === validUser) {
    // This block runs ONLY if the condition is true
    isLoggedIn = true;
    console.log("SUCCESS: User is logged in.");
} else if (inputUser === "locked_out_user") {
    // This runs if the first 'if' failed, but this condition is true
    console.log("ERROR: Sorry, this user is locked out.");
} else {
    // This runs if ALL previous conditions failed
    console.log("ERROR: Invalid credentials.");
}

