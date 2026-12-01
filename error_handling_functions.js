// ==========================================
// 1. Function that validates user input
// ==========================================
function validateUserInput(username, age) {
  try {
    if (typeof username !== "string" || username.trim() === "") {
      throw new Error("Validation Error: Username must be a non-empty string.");
    }
    if (typeof age !== "number" || isNaN(age)) {
      throw new TypeError("Validation Error: Age must be a valid number.");
    }
    if (age < 18 || age > 120) {
      throw new RangeError("Validation Error: Age must be between 18 and 120.");
    }

    return `Valid input: Welcome, ${username.trim()} (Age: ${age})`;
  } catch (error) {
    return `${error.name} - ${error.message}`;
  }
}

// ==========================================
// 2. Function demonstrating multiple error types
// ==========================================
function demonstrateErrors(errorType) {
  try {
    if (errorType === "reference") {
      // Triggers a ReferenceError
      console.log(undeclaredVariable);
    } else if (errorType === "type") {
      // Triggers a TypeError
      const num = 42;
      num.toUpperCase();
    } else if (errorType === "range") {
      // Triggers a RangeError
      const arr = new Array(-5);
    } else {
      // Custom generic Error
      throw new Error("CustomError: Unknown error type requested.");
    }
  } catch (error) {
    if (error instanceof ReferenceError) {
      console.error(`Caught a ReferenceError: ${error.message}`);
    } else if (error instanceof TypeError) {
      console.error(`Caught a TypeError: ${error.message}`);
    } else if (error instanceof RangeError) {
      console.error(`Caught a RangeError: ${error.message}`);
    } else {
      console.error(`Caught a General Error: ${error.message}`);
    }
  } finally {
    console.log(`Finished error check for: "${errorType}"\n`);
  }
}

// ==========================================
// 3. Helper functions for string manipulation
// ==========================================
const stringHelpers = {
  capitalize(str) {
    if (typeof str !== "string" || str.length === 0) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  reverse(str) {
    if (typeof str !== "string") return "";
    return str.split("").reverse().join("");
  },

  countWords(str) {
    if (typeof str !== "string" || str.trim() === "") return 0;
    return str.trim().split(/\s+/).length;
  }
};

// ==========================================
// 4. Helper functions for array operations
// ==========================================
const arrayHelpers = {
  getSum(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return arr.reduce((total, num) => total + num, 0);
  },

  removeDuplicates(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return [...new Set(arr)];
  },

  findMax(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
      throw new Error("Expected a non-empty array.");
    }
    return Math.max(...arr);
  }
};

// ==========================================
// Demonstration & Console Output
// ==========================================
console.log("--- 1. Input Validation ---");
console.log(validateUserInput("Thabo", 22));
console.log(validateUserInput("", 22));
console.log(validateUserInput("Thabo", "twenty"));
console.log(validateUserInput("Thabo", 15));

console.log("\n--- 2. Multiple Error Types ---");
demonstrateErrors("reference");
demonstrateErrors("type");
demonstrateErrors("range");
demonstrateErrors("other");

console.log("--- 3. String Helpers ---");
console.log("Capitalize:", stringHelpers.capitalize("jAvAsCrIpT"));
console.log("Reverse:", stringHelpers.reverse("hello"));
console.log("Word Count:", stringHelpers.countWords("Error handling in JS"));

console.log("\n--- 4. Array Helpers ---");
const sampleNumbers =;
console.log("Sum:", arrayHelpers.getSum(sampleNumbers));
console.log("Unique:", arrayHelpers.removeDuplicates(sampleNumbers));
console.log("Max:", arrayHelpers.findMax(sampleNumbers));
