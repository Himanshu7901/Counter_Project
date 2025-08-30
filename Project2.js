// DOM Elements
const counterValue = document.getElementById("counterValue");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const clearBtn = document.getElementById("clearBtn");
const errorMsg = document.getElementById("errorMsg");

// Counter variable
let count = 0;

// Increment Function
incrementBtn.addEventListener("click", () => {
  count++;
  counterValue.innerHTML = count;

  // Hide error when incrementing
  errorMsg.style.display = "none";

  // Show clear button if count > 0
  if (count > 0) {
    clearBtn.style.display = "inline-block";
  }
});

// Decrement Function
decrementBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    counterValue.innerHTML = count;

    // Hide error if valid
    errorMsg.style.display = "none";

    // Hide clear if count = 0
    if (count === 0) {
      clearBtn.style.display = "none";
    }
  } else {
    // Show error if trying to go below 0
    errorMsg.style.display = "block";
  }
});

// Clear Function
clearBtn.addEventListener("click", () => {
  count = 0;
  counterValue.innerHTML = count;

  // Hide clear button & error
  clearBtn.style.display = "none";
  errorMsg.style.display = "none";
});
