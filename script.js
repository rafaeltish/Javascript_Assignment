// -------------------------
// Part 1: Variables, Data Types, Conditionals
// -------------------------
document.getElementById("checkAgeBtn").addEventListener("click", function() {
  let age = parseInt(document.getElementById("ageInput").value);
  
  if (age >= 18) {
    document.getElementById("ageResult").textContent = "✅ You are eligible to vote!";
  } else {
    document.getElementById("ageResult").textContent = "❌ You are too young to vote.";
  }
});

// -------------------------
// Part 2: Functions
// -------------------------

// Function 1: Greeting
function greetUser(name) {
  return "Hello, " + name + "! 👋";
}

document.getElementById("greetBtn").addEventListener("click", function() {
  document.getElementById("greetResult").textContent = greetUser("Student");
});

// Function 2: Sum calculator
function calculateSum(a, b) {
  return a + b;
}

document.getElementById("sumBtn").addEventListener("click", function() {
  let result = calculateSum(5, 10);
  document.getElementById("sumResult").textContent = "5 + 10 = " + result;
});

// -------------------------
// Part 3: Loops
// -------------------------

// Example 1: Loop through an array
document.getElementById("listFruitsBtn").addEventListener("click", function() {
  let fruits = ["Apple", "Banana", "Mango", "Orange"];
  let list = document.getElementById("fruitsList");
  list.innerHTML = ""; // clear list first

  for (let i = 0; i < fruits.length; i++) {
    let li = document.createElement("li");
    li.textContent = fruits[i];
    list.appendChild(li);
  }
});

// Example 2: Countdown with while loop
document.getElementById("countdownBtn").addEventListener("click", function() {
  let result = "";
  let count = 5;
  while (count > 0) {
    result += count + " ";
    count--;
  }
  result += "Blast Off 🚀";
  document.getElementById("countdownResult").textContent = result;
});

// -------------------------
// Part 4: DOM Manipulation
// -------------------------

// Example 1: Toggle background color
document.getElementById("toggleColorBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// Example 2: Change text content dynamically
document.getElementById("toggleColorBtn").addEventListener("click", function() {
  let msg = document.getElementById("dynamicMessage");
  if (msg.textContent.includes("change")) {
    msg.textContent = "🌟 Text has been updated dynamically!";
  } else {
    msg.textContent = "Click the button to change my text!";
  }
});

// Example 3: Add element dynamically
let newPara = document.createElement("p");
newPara.textContent = "✅ This paragraph was added using JavaScript!";
document.body.appendChild(newPara);
