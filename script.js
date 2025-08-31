const apiKey = "6de887c7"; // Replace with your OMDb API key
const moviesContainer = document.getElementById("movies");
async function searchMovie() {
const movieName = document.getElementById("movieInput").value;
if (!movieName) {
alert("Please enter a movie name!");
return;
}
// Fetch data from OMDb API
const response = await fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=
${apiKey}`);
const data = await response.json();
// Clear old results
moviesContainer.innerHTML = "";
if (data.Response === "True") {
data.Search.forEach(movie => {
const movieCard = document.createElement("div");
movieCard.classList.add("movie");
movieCard.innerHTML = `
<img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}"
alt="${movie.Title}">
<h3>${movie.Title}</h3>
<p>Year: ${movie.Year}</p>
`;
moviesContainer.appendChild(movieCard);
});
} else {
moviesContainer.innerHTML = `<p>No movies found. Try again!</p>`;
}
}