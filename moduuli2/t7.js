const input = prompt("Enter a number:");
const sides = parseInt(input);

function rollDice(sides) {
    const randomdice = Math.floor(Math.random() * sides) + 1;
    return randomdice
}

const list = document.querySelector("#dice");

let roll;

do {
    roll = rollDice(sides);
    const li = document.createElement("li");
    li.textContent = roll;
    list.appendChild(li);
} while (roll !== sides);

