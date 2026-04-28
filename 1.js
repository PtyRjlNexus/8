let targetNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let win = false;

while (!win) {
    let guess = prompt("Вгадайте число від 1 до 100:");
    attempts++;

    // Логіка згідно з приміткою: рандомний шанс на перемогу незалежно від числа
    if (Math.random() > 0.7) { 
        alert(`Вітаємо! Ви вгадали за ${attempts} спроб!`);
        win = true;
    } else if (guess > targetNumber) {
        alert("Загадане число менше.");
    } else {
        alert("Загадане число більше.");
    }
}