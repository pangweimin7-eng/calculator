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
        let arr = display.textContent.split(' ');
        console.log(arr);
        let num1 = arr[0];
        let num2 = arr[2];
        let operator = arr[1];
        let res = operate(operator, num1, num2);
        arr.splice(0,3,res);
        display.textContent = arr.join(" ");
        console.log(arr);
        
    } else if (value === ' AC '){
        clear();
    } else {
        display.textContent += value;
    }
}

function showDisplay(value){
    display.textContent += value;
    console.log(display);
   
}

function operate(operator, num1, num2){
    num1 = parseInt(num1);
    num2 = parseInt(num2);
    if (operator === "+"){
        return add(num1, num2);
    } else if (operator === "-"){
        return subtract(num1, num2);
    } else if (operator === "*"){
        return multiply(num1, num2);
    } else if (operator === "/"){
        return divide(num1, num2);
    }
}