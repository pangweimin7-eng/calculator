
// TODO:    #1 - Only runs an operation when supplied with two numbers and an operator by the user
// TODO:    #2 - When result is displayed, pressing a new digit should clear the result and start a new calculation
// TODO:    #3 - Evaluate the entire expression all at once. Tailing operators are ignored;
const display = document.querySelector('#display');
const buttons = document.querySelector('#buttons');
let inputArr = ["0"];

buttons.addEventListener('click', (e) => {
    if ( e.target.tagName !== `BUTTON`) return;

    const value = e.target.textContent;
    handleInput(value);
})

function updateDisplay(){
    display.textContent = inputArr.join('');
}

function handleInput(value){
    if (isOperator(value)) {
        if (isOperator(inputArr[inputArr.length - 1])) inputArr.pop(); // does not allow consecutive operators
        inputArr.push(value);
    } else if (value === ' = ') {
        operate()
    } else if (value === ' AC '){
        clear();
    } else if (isZero(value)){
        // 1. 00 -> 0
        // 2. 0010 -> 10
        // 3. 100 -> 100
        if (isOperator(inputArr[inputArr.length - 1])) return;
        if (inputArr[0] === "0" && inputArr.length === 1) return;
        inputArr.push(value);

    } else { // numbers aside zero
        if (inputArr.length === 1 && isZero(inputArr[0])) inputArr.pop();
        inputArr.push(value);
    }


    console.log(inputArr);

    updateDisplay();

    

      /*   // ? Maybe a function here to check for Todo #1
        // implementation: check if operator is an operator

        let res = operate(operator, num1, num2);

        // ? Maybe initialise var res outside. and check on res: 
        // - if it has a value, then if the digits is pressed, clear it. 
        // - else if is an operator, continue as normal.
*/
}

function isOperator(value){
    if (value === ' + '|| value === ' - ' || value === ' / '    || value === ' * ')  return true;
    return false;
}

function isZero(value){
    return (value === "0") ? true : false;
}

function handleDecimals(num){
    if (num % 1 === 0) return num;

    let dp = precision(num);
    if (dp > 3) return num.toFixed(3);
    
    return num;
}

function precision(a){
    if (!isFinite(a)) return 0; 
    let e = 1; 
    let p = 0; 

    while (Math.round(a * e) / e !== a) { e *= 10; p++ };
    return p;
}

function operate(operator, num1, num2){
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);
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
        display.textContent = "Undefined";
        throw new Error("Undefined");
    }
    return num1 / num2;
}

function clear(){
    inputArr = ["0"];
}