const display = document.querySelector('#display');
const buttons = document.querySelector('#buttons');

buttons.addEventListener('click', (e) => {
    if ( e.target.tagName !== `BUTTON`) return;

    const value = e.target.textContent;
    handleInput(value);
})



function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}
function multiply(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    if (num2 === 0){
        throw new Error("Undefined");
    }
    return num1 / num2;
}

function clear(){
    display.textContent = "";
}

function handleInput(value){
    if (value === ' = '){
        console.log('=');
    } else if (value === ' AC '){
        clear();
    } else {
        showDisplay(value);
    }
}

function showDisplay(value){
    display.textContent += value;
   
}

function operate(operator, num1, num2){
    if (operator === "add"){
        add(num1, num2);
    } else if (operator === "subtract"){
        subtract(num1, num2);
    } else if (operator === "multiply"){
        multiply(num1, num2);
    } else {
        divide(num1, num2);
    }
}