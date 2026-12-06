const target = document.querySelector("#target");
target.classList.add("my-list");

const items = ["First item", "Second item", "Third item"]; 


for(const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    target.appendChild(li);
}