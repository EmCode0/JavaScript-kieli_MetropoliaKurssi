const numbers = [];

while (true) {
    const input = prompt("Enter a number:");
    const number = parseInt(input);

        if (number === 0) {
            break;
        }

        numbers.push(number);
    }

numbers.sort((a, b) => b - a);
console.log(numbers);