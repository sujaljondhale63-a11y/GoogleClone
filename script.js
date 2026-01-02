const searchInput = document.querySelector(".search-box input");
const buttons = document.querySelectorAll(".buttons button");
const micIcon = document.querySelectorAll(".icon")[1];

// Search function
function googleSearch() {
  const query = searchInput.value.trim();
  if (query !== "") {
    window.location.href =
      "https://www.google.com/search?q=" + encodeURIComponent(query);
  }
}

// Google Search button
buttons[0].addEventListener("click", googleSearch);

// Enter key support
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    googleSearch();
  }
});

// I'm Feeling Lucky
buttons[1].addEventListener("click", () => {
  window.location.href = "https://www.google.com/doodles";
});

// Mic icon demo
micIcon.addEventListener("click", () => {
  alert("Voice search not available in this clone 😄");
});
