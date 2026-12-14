
let display = document.getElementById("display");

function appendValue(value) {
    display.value = display.value + value;
}

function clearDisplay() {
    display.value = "";
}

function deleteNumber() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);

        if (display.value === "Infinity" || display.value === "NaN") {
            display.value = "Error";
        }
    } catch {
        display.value = "Error";
    }
}
