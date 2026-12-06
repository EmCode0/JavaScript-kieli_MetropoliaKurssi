async function getTVInfo() {
  try {
    const response = await fetch("https://api.tvmaze.com/search/shows");
    const text = document.querySelector("#tvinfo");
    if (response.ok) {
      const data = await response.json();
      const p = document.createElement("p");
      p.textContent = data.value;
      text.appendChild(p);
      console.log("TV Show:", data.value);
    } else {
      console.log("TV Show not found");
    }
  } catch (error) {
    text.textContent = "TV Show not found"
  }
}

getTVInfo();