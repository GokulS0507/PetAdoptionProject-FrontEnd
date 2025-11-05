// Use localhost URL for your backend
const backendURL = "http://localhost:8080/pets";  // changed to localhost

// Fallback pets with fixed images
const fallbackPets = [
  { "id": 1, "name": "Buddy", "type": "Dog", "breed": "Labrador", "age": 3, "imageURL": "https://placedog.net/500/400?id=101" },
  { "id": 2, "name": "Max", "type": "Dog", "breed": "Golden Retriever", "age": 2, "imageURL": "https://placedog.net/500/400?id=102" },
  { "id": 3, "name": "Charlie", "type": "Dog", "breed": "Beagle", "age": 4, "imageURL": "https://placedog.net/500/400?id=103" },
  { "id": 4, "name": "Rocky", "type": "Dog", "breed": "German Shepherd", "age": 5, "imageURL": "https://placedog.net/500/400?id=104" },
  { "id": 5, "name": "Jack", "type": "Dog", "breed": "Bulldog", "age": 3, "imageURL": "https://placedog.net/500/400?id=105" },
  { "id": 6, "name": "Cooper", "type": "Dog", "breed": "Poodle", "age": 2, "imageURL": "https://placedog.net/500/400?id=106" },
  { "id": 7, "name": "Daisy", "type": "Dog", "breed": "Pug", "age": 1, "imageURL": "https://placedog.net/500/400?id=107" },
  { "id": 8, "name": "Milo", "type": "Dog", "breed": "Border Collie", "age": 4, "imageURL": "https://placedog.net/500/400?id=108" },
  { "id": 9, "name": "Bailey", "type": "Dog", "breed": "Siberian Husky", "age": 5, "imageURL": "https://placedog.net/500/400?id=109" },
  { "id": 10, "name": "Luna", "type": "Dog", "breed": "Dalmatian", "age": 2, "imageURL": "https://placedog.net/500/400?id=110" },
  // Add more pets if needed, using Picsum/lock or PlaceDog/Kitten for fixed images
];

const petsContainer = document.getElementById("petsContainer");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const modal = document.getElementById("adoptModal");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("adoptForm");
const petNameInput = document.getElementById("petName");

let petsData = [];

// Load pets from backend or fallback
async function loadPets() {
  try {
    const res = await fetch(backendURL);
    if (!res.ok) throw new Error("Backend unavailable");
    petsData = await res.json();
  } catch {
    petsData = fallbackPets;
  }
  displayPets(petsData);
}

function displayPets(pets) {
  petsContainer.innerHTML = "";
  pets.forEach(pet => {
    const card = document.createElement("div");
    card.className = "pet-card";
    card.innerHTML = `
      <img src="${pet.imageURL}" alt="${pet.name}">
      <div class="pet-info">
        <h3>${pet.name}</h3>
        <p>${pet.breed} - ${pet.type}</p>
        <p>Age: ${pet.age} years</p>
        <button class="adopt-btn" onclick="openAdoptModal('${pet.name}')">Adopt</button>
      </div>
    `;
    petsContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", filterPets);
typeFilter.addEventListener("change", filterPets);

function filterPets() {
  const searchText = searchInput.value.toLowerCase();
  const selectedType = typeFilter.value;
  const filtered = petsData.filter(pet =>
    (selectedType === "All" || pet.type === selectedType) &&
    (pet.name.toLowerCase().includes(searchText) || pet.breed.toLowerCase().includes(searchText))
  );
  displayPets(filtered);
}

// Modal Logic
function openAdoptModal(petName) {
  modal.style.display = "block";
  petNameInput.value = petName;
}
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target == modal) modal.style.display = "none"; }

form.onsubmit = e => {
  e.preventDefault();
  alert(`🎉 Congratulations ${form.userName.value}! You adopted ${form.petName.value}!`);
  modal.style.display = "none";
  form.reset();
};

loadPets();
