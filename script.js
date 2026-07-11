

// TODO:    #2 - When result is displayed, pressing a new digit should clear the result and start a new calculation
const display = document.querySelector('#display');
const buttons = document.querySelector('#buttons');
let inputArr = ["0"];
let awaiting_clear = false;

buttons.addEventListener('click', (e) => {
    if ( e.target.tagName !== `BUTTON`) return;

    const value = e.target.textContent;
    handleInput(value);
})

function updateDisplay(){
    display.textContent = inputArr.join('');
}

function handleInput(value){
    if (isNaN(value) && value !== "=" && value !== 'C') {
        awaiting_clear = false;
        if (isNaN(inputArr[inputArr.length - 1])) inputArr.pop(); // does not allow consecutive operators
        inputArr.push(value);

    } else if (value === '=') {
        awaiting_clear = true;
        inputArr = convertToPostFix(inputArr); 
        inputArr = calculate(inputArr);

    } else if (value === 'C'){
        clear();

    } else if (isZero(value)){
        // 1. 00 -> 0
        // 2. 0010 -> 10
        // 3. 100 -> 100
        if (isNaN(inputArr[inputArr.length - 1])) return;
        if (inputArr[0] === "0" && inputArr.length === 1) return;
        inputArr.push(value);

    } else { // numbers aside zero
        if (awaiting_clear) {
            clear(); 
            awaiting_clear = false;
        }
        if (inputArr.length === 1 && isZero(inputArr[0])) inputArr.pop();
        inputArr.push(value);
    }

    updateDisplay();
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
        inputArr = ["Undefined"];
        throw new Error("Undefined");
    }
    return num1 / num2;
}

function clear(){
    inputArr = ["0"];
}

function convertToPostFix(arr){
    let tokens = [];
    let currentNum = '';

    for (let item of arr){
        if (!isNaN(item)){
            currentNum += item;
            console.log(`currentNum: ${currentNum} | tokens: ${tokens}`);
        } else {
            if (currentNum) {tokens.push(currentNum); currentNum = '';}
            tokens.push(item);
            console.log(`currentNum: ${currentNum} | tokens: ${tokens}`);
        }
    }
    if (currentNum) tokens.push(currentNum);

    console.log(`tokens: ${tokens}`);
    let stack = [];
    let res = [];
    console.log(`stack.length: ${stack.length}`);
    for (let i = 0 ; i < tokens.length ; i++){
        let c = tokens[i];

        if (!isNaN(c)){
            res.push(c);
            console.log(`${c} is pushed into res.`)
        } else {
            while (stack.length > 0 && 
                   prec(stack[stack.length - 1]) >= prec(c)){
                    console.log(`${stack[stack.length - 1]} is pushed into res.`)
                    res.push(stack.pop());
                    
            }
            stack.push(c);
            console.log(`stack: ${stack}`);
            
        }
        console.log(`res: ${res} | stack: ${stack}`);
    }


    while (stack.length > 0) {
        console.log(`before: stack.length: ${stack.length}`);
        res.push(stack.pop()); 
        console.log(`after: stack.length: ${stack.length}`);
    }
    
    return res;
}

function prec(c){
    if (c === '/' || c === '*') return 2; 
    else if (c === '+' || c === '-') return 1;
    else return -1
}

function calculate(arr){
    let stack = [];
    console.log(arr);
    for (let token of arr){
        if (!isNaN(token)){
            stack.push(parseFloat(token));
        } else {
            let val1 = stack.pop();
            let val2 = stack.pop();
            let res = operate(token, val2, val1);
            let clean_res = handleDecimals(res);
            stack.push(clean_res);
        }
        console.log(stack);
    }
    return stack;

}