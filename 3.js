let number = 5674;

function multiplyDigits(num) {
    let digits = num.toString().split('');
    let result = 1;
    for (let digit of digits) {
        result *= parseInt(digit);
    }
    console.log(`Результат множення цифр: ${result}`);
}

multiplyDigits(number);