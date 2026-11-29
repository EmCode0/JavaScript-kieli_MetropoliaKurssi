async function getJoke() {
  try {
    const response = await fetch("https://api.chucknorris.io/jokes/random");
    const text = document.querySelector("#joke");
    if (response.ok) {
      const data = await response.json();
      const p = document.createElement("p");
      p.textContent = data.value;
      text.appendChild(p);
      console.log("Chuck joke:", data.value);
    } else {
      console.log("Joke not found");
    }
  } catch (error) {
    text.textContent = "Joke not found"
  }
}

getJoke();