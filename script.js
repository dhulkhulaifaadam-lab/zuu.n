let display = document.getElementById("display");


// Add numbers/operators to display
function addToDisplay(value) {

    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}


// Clear everything
function clearDisplay() {
    display.value = "0";
}


// Delete one character
function deleteNumber() {

    if (display.value.length === 1) {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }
}


// Calculate result
function calculate() {

    try {

        let expression = display.value;

        let result = eval(expression);

        display.value = result;

    } catch (error) {

        display.value = "Error";

    }
}


// Percentage
function percentage() {

    try {

        let value = parseFloat(display.value);

        display.value = value / 100;

    } catch (error) {

        display.value = "Error";

    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        addToDisplay(key);
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});