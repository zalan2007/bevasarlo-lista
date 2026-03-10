const categorySelect = document.getElementById("categorySelect");
const jokeBtn = document.getElementById("jokeBtn");
const jokeDiv = document.getElementById("joke");

// Kategóriák betöltése
async function loadCategories() {
    try {
        const response = await fetch("https://api.chucknorris.io/jokes/categories");
        const categories = await response.json();

        categorySelect.innerHTML = "";

        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });

    } catch (error) {
        categorySelect.innerHTML = "<option>Hiba történt</option>";
    }
}

// Fordítás angolról magyarra
async function translateToHungarian(text) {
    const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|hu`
    );

    const data = await response.json();
    return data.responseData.translatedText;
}

// Vicc lekérése és fordítása
async function getJoke() {
    const selectedCategory = categorySelect.value;

    try {
        jokeDiv.textContent = "Betöltés és fordítás...";

        // 1. Angol vicc lekérése
        const jokeResponse = await fetch(
            `https://api.chucknorris.io/jokes/random?category=${selectedCategory}`
        );
        const jokeData = await jokeResponse.json();

        // 2. Fordítás
        const translatedJoke = await translateToHungarian(jokeData.value);

        // 3. Kiírás
        jokeDiv.textContent = translatedJoke;

    } catch (error) {
        jokeDiv.textContent = "Hiba történt a vicc lekérése vagy fordítása során.";
    }
}

jokeBtn.addEventListener("click", getJoke);
loadCategories();
