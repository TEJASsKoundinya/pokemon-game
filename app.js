const MAX_POKEMON_ID = 151; // Gen 1 mostly for nostalgia and simplicity

let currentPokemon = null;
let options = [];
let score = 0;
let isRevealed = false;

// DOM Elements
const pokemonImage = document.getElementById('pokemon-image');
const loadingSpinner = document.getElementById('loading');
const optionsContainer = document.getElementById('options-container');
const resultMessage = document.getElementById('result-message');
const nextBtn = document.getElementById('next-btn');
const scoreDisplay = document.getElementById('score');

// Helper: Get a random ID between 1 and MAX_POKEMON_ID
function getRandomPokemonId() {
    return Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
}

// Helper: Shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Fetch a single Pokémon by ID
async function fetchPokemon(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();
    return {
        name: data.name,
        // use the official artwork for better quality, fallback to front_default
        image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default
    };
}

// Start a new game round
async function loadNewRound() {
    isRevealed = false;
    pokemonImage.style.display = 'none';
    pokemonImage.className = 'hidden-pokemon';
    loadingSpinner.style.display = 'block';
    nextBtn.style.display = 'none';
    resultMessage.textContent = "Choose an option below!";
    resultMessage.style.color = "var(--light)";
    optionsContainer.innerHTML = '';
    
    try {
        // 1. Pick the correct Pokémon
        const correctId = getRandomPokemonId();
        currentPokemon = await fetchPokemon(correctId);
        
        // 2. Pick 3 random wrong names
        const wrongNames = new Set();
        while(wrongNames.size < 3) {
            const randomId = getRandomPokemonId();
            if (randomId !== correctId) {
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
                const data = await res.json();
                wrongNames.add(data.name);
            }
        }
        
        // 3. Assemble and shuffle options
        options = [currentPokemon.name, ...Array.from(wrongNames)];
        options = shuffleArray(options);
        
        // 4. Update UI
        pokemonImage.src = currentPokemon.image;
        
        // Wait for image to load before showing it
        pokemonImage.onload = () => {
            loadingSpinner.style.display = 'none';
            pokemonImage.style.display = 'block';
        };

        renderOptions();
        
    } catch (error) {
        console.error("Error loading Pokémon:", error);
        resultMessage.textContent = "Error loading data. Try again!";
    }
}

// Render the 4 buttons
function renderOptions() {
    optionsContainer.innerHTML = '';
    options.forEach(optionName => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = optionName;
        btn.onclick = () => handleGuess(optionName, btn);
        optionsContainer.appendChild(btn);
    });
}

// Handle user clicking an option
function handleGuess(guessedName, clickedBtn) {
    if (isRevealed) return; // Prevent multiple guesses
    isRevealed = true;
    
    // Reveal Pokémon
    pokemonImage.className = 'revealed-pokemon';
    
    // Disable all buttons and show correct answer
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach(btn => {
        btn.classList.add('disabled');
        if (btn.textContent === currentPokemon.name) {
            btn.classList.add('correct');
        }
    });
    
    // Check if correct
    if (guessedName === currentPokemon.name) {
        score++;
        scoreDisplay.textContent = score;
        resultMessage.textContent = "It's " + currentPokemon.name.charAt(0).toUpperCase() + currentPokemon.name.slice(1) + "!";
        resultMessage.style.color = "#4CAF50"; // Green
    } else {
        clickedBtn.classList.add('wrong');
        resultMessage.textContent = "Oops! It's " + currentPokemon.name.charAt(0).toUpperCase() + currentPokemon.name.slice(1) + ".";
        resultMessage.style.color = "#F44336"; // Red
    }
    
    // Show Next block
    nextBtn.style.display = 'block';
}

// Next button listener
nextBtn.addEventListener('click', loadNewRound);

// Initialize Game
loadNewRound();
