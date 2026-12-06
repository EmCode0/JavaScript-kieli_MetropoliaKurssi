const form = document.querySelector("#jokeform");
const input = document.querySelector("#query");
const results = document.querySelector("#results");

async function getJoke(e) {
    e.preventDefault();
    const value = input.value;
    
    try {
    const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${value}`);
      
    if (response.ok) {
      const data = await response.json();
      
      for (const joke of data.result) {
          const article  = document.createElement("article");
          article.textContent = joke.value;
          results.appendChild(article);
      }
      console.log(data);
    } else {
      console.log("Joke not found");
    }
  } catch (error) {
      console.log("Error", error);
  }
};

form.addEventListener("submit", getJoke); 