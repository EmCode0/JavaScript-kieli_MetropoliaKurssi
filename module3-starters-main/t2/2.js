const target = document.querySelector("#target");
let item1 = "First item";
let item2 = "Second item";
let item3 = "Third item";
const items = [item1, item2, item3]


for(const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    target.appendChild(li);
}