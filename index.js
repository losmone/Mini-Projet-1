// Function that get the values from the input fields and output element
function getValues() {
    let num1 = Number(document.getElementById("first-number").value);
    let num2 = Number(document.getElementById("second-number").value);
    let output = document.getElementById("output");
    return { num1, num2, output };
}

// Function to display result
function displayResult(result, outputElement) {
    outputElement.innerHTML = String(result);

    if (result < 0) {
        outputElement.style.color = "red"; // Display in red if result is negative
    } else {
        outputElement.style.color = "#333333"; // Display in black/gray if positive
    }
}

// Addition
function addition() {
    let vals = getValues();
    let res = vals.num1 + vals.num2;
    displayResult(res, vals.output);
}

// Substraction
function subtraction() {
    let vals = getValues();
    let res = vals.num1 - vals.num2;
    displayResult(res, vals.output);
}

// Multiplication
function multiplication() {
    let vals = getValues();
    let res = vals.num1 * vals.num2;
    displayResult(res, vals.output);
}

// Division
function division() {
    let vals = getValues();
    
    if (vals.num2 === 0) {
        vals.output.innerHTML = "Error : Division by zero";
        vals.output.style.color = "red";
    } else {
        let res = vals.num1 / vals.num2;
        displayResult(res, vals.output);
    }
}

// Power
function power() {
    let vals = getValues();
    let res = 1;

    for (let i = 0; i < vals.num2; i++) {
        res = res * vals.num1;
    }
    
    displayResult(res, vals.output);
}

// Clear 
function clearFields() {

    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    
    let output = document.getElementById("output");
    output.innerHTML = "";
    
    output.style.color = "#333333";
    output.style.backgroundColor = "transparent";
}