        const numbers = [];
        for (let i = 0; i < 5; i++) {
                const input = prompt("Enter a number:");
                numbers.push(input);
        }

        for (let j = numbers.length; j >= 0; j--) {
            console.log(numbers[j]);
        }