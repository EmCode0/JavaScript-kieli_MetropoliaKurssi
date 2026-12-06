const numbers = [];

while (true) {
    const input = prompt("Enter a number (0 to stop):");

    if (input === null) {
        break;
    }

    const number = parseInt(input);

    if (isNaN(number)) {
        continue;
    }

    if (number === 0) {
        break;
    }

    numbers.push(number);
}

numbers.sort((a, b) => b - a);
console.log(numbers);