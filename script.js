const displayWindow = document.getElementById('display');
let buttonNumber = document.getElementById('btn-number');
let operator = '';
let numberWindow1;

function addToDisplay(element) {
    displayWindow.value += element

    if (typeof(element) == 'string') {
        operator = element
        numberWindow1 = parseInt(((displayWindow.value).slice(0,-1)),10)
        displayWindow.value = ''
    }
}

function clearDisplay() {
    displayWindow.value = ""
}

function calculate() {
    let numberWindow2 = parseInt(displayWindow.value,10);
    let resultado;

    if (operator=="+") {
        resultado = numberWindow1+numberWindow2
        console.log(resultado)
    } else if (operator=="-") {
        resultado = numberWindow1-numberWindow2
    } else if (operator=="*") {
        resultado = numberWindow1*numberWindow2
    } else if (operator=="/") {
        resultado = numberWindow1/numberWindow2
    }

    displayWindow.value = resultado
}