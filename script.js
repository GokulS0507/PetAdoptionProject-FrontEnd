// Use localhost URL for your backend
const backendURL = "http://localhost:8080/pets";  // changed to localhost

// Fallback pets with fixed images

const fallbackPets = [
  // Dogs (placedog.net — fully static, guaranteed to work)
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
  { "id": 11, "name": "Bella", "type": "Dog", "breed": "Shih Tzu", "age": 3, "imageURL": "https://placedog.net/500/400?id=111" },
  { "id": 12, "name": "Sadie", "type": "Dog", "breed": "Cocker Spaniel", "age": 4, "imageURL": "https://placedog.net/500/400?id=112" },
  { "id": 13, "name": "Toby", "type": "Dog", "breed": "Jack Russell Terrier", "age": 2, "imageURL": "https://placedog.net/500/400?id=113" },
  { "id": 14, "name": "Zoe", "type": "Dog", "breed": "Boxer", "age": 3, "imageURL": "https://placedog.net/500/400?id=114" },
  { "id": 15, "name": "Sophie", "type": "Dog", "breed": "Beagle", "age": 2, "imageURL": "https://placedog.net/500/400?id=115" },
  { "id": 16, "name": "Buddy", "type": "Dog", "breed": "Chihuahua", "age": 3, "imageURL": "https://placedog.net/500/400?id=116" },
  { "id": 17, "name": "Rocky", "type": "Dog", "breed": "German Shepherd", "age": 5, "imageURL": "https://placedog.net/500/400?id=117" },
  { "id": 18, "name": "Buster", "type": "Dog", "breed": "Bull Terrier", "age": 4, "imageURL": "https://placedog.net/500/400?id=118" },
  { "id": 19, "name": "Duke", "type": "Dog", "breed": "Doberman Pinscher", "age": 6, "imageURL": "https://placedog.net/500/400?id=119" },
  { "id": 20, "name": "Harley", "type": "Dog", "breed": "Rottweiler", "age": 5, "imageURL": "https://placedog.net/500/400?id=120" },
  { "id": 21, "name": "Lilly", "type": "Dog", "breed": "Yorkshire Terrier", "age": 2, "imageURL": "https://placedog.net/500/400?id=121" },
  { "id": 22, "name": "Maggie", "type": "Dog", "breed": "English Bulldog", "age": 4, "imageURL": "https://placedog.net/500/400?id=122" },
  { "id": 23, "name": "Jackie", "type": "Dog", "breed": "Shih Tzu", "age": 3, "imageURL": "https://placedog.net/500/400?id=123" },
  { "id": 24, "name": "Rosie", "type": "Dog", "breed": "Poodle", "age": 1, "imageURL": "https://placedog.net/500/400?id=124" },
  { "id": 25, "name": "Samson", "type": "Dog", "breed": "Great Dane", "age": 6, "imageURL": "https://placedog.net/500/400?id=125" }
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
