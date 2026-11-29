function rollDice() {
    const randomdice = Math.floor(Math.random() * 6) + 1;
    return randomdice
}

const list = document.querySelector("#dice");

let roll;

do {
    roll = rollDice();
    const li = document.createElement("li");
    li.textContent = roll;
    list.appendChild(li);
} while (roll !== 6);

