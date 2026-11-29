const form = document.querySelector("#tvform");
const input = document.querySelector("query");

async function getTVInfo(e) {
    e.preventDefault();
    const value = input.value;
    
    try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);

    if (response.ok) {
      const data = await response.json();
      console.log(data);
    } else {
      console.log("TV Show not found");
    }
  } catch (error) {
      console.log("Error", error);
  }
};

form.addEventListener("submit", getTVInfo); 