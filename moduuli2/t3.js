const dogs = [];

for (let i = 0; i < 6; i++) {
    const input = prompt("Enter a dog name:");
    dogs.push(input);
}

dogs.sort((a, b) => b.localeCompare(a));

let page = "";
for (let j = 0; j < dogs.length; j++) {
    page  += `<li>${dogs[j]}</li>`;
}

document.querySelector("#dogs").innerHTML = page;