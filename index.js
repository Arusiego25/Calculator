// SELECT THE DISPLAY
let display = document.getElementById("display");

// APPEND NUMBERS AND OPERATORS
function appendValue(value) {
    display.value += value;
}

//  CLEAR THE SCREEN
function clearScreen() {
    display.value = "";
}

// CALCULATE RESULT
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}