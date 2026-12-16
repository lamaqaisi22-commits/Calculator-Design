
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";

function updateDisplay() {
    display.value = currentInput;
}

function calculate() {
    try {
        let expression = currentInput
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        currentInput = String(
            Number(result.toFixed(10))
        );

    } catch {
        currentInput = "خطأ";
    }

    updateDisplay();
}

function handleInput(value) {

    if (value === "C") {
        currentInput = "0";
    }

    else if (value === "⌫") {
        currentInput = currentInput.slice(0, -1) || "0";
    }

    else if (value === "=") {
        calculate();
        return;
    }

    else {
        if (currentInput === "خطأ") {
            currentInput = "0";
        }

        if (currentInput === "0" && /[0-9]/.test(value)) {
            currentInput = value;
        } else {
            currentInput += value;
        }
    }

    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.textContent);
    });
});

document.addEventListener("keydown", event => {

    const key = event.key;

    if (/[0-9.]/.test(key)) {
        handleInput(key);
    }

    else if (key === "+") {
        handleInput("+");
    }

    else if (key === "-") {
        handleInput("−");
    }

    else if (key === "*") {
        handleInput("×");
    }

    else if (key === "/") {
        event.preventDefault();
        handleInput("÷");
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Escape") {
        handleInput("C");
    }

    else if (key === "Backspace") {
        handleInput("⌫");
    }

});
