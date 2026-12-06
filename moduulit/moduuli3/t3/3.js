'use strict';
const names = ['John', 'Paul', 'Jones'];
const target = document.querySelector("#target");

for (const name of names) {
    const li = document.createElement("li");
    li.textContent = name;
    target.appendChild(li);
}
