// ---------- DATA (all cards are built from this array) ----------
const pets = [
  { id: 0, name: "Buddy",  type: "Dog",    age: "Baby",  emoji: "🐶", text: "Playful and loves fetch." },
  { id: 1, name: "Luna",   type: "Cat",    age: "Young", emoji: "🐱", text: "Curious and very cuddly." },
  { id: 2, name: "Max",    type: "Dog",    age: "Adult", emoji: "🐕", text: "Calm and loves long walks." },
  { id: 3, name: "Coco",   type: "Rabbit", age: "Baby",  emoji: "🐰", text: "Tiny, fluffy and sweet." },
  { id: 4, name: "Oliver", type: "Cat",    age: "Adult", emoji: "😺", text: "Loves naps on the sofa." },
  { id: 5, name: "Snowy",  type: "Rabbit", age: "Adult", emoji: "🐇", text: "Gentle and quiet." }
];
const popular = [0, 1, 3];   // ids of the popular pets

// ---------- FAVOURITES (saved in localStorage) ----------
function getFavs() {
  return JSON.parse(localStorage.getItem("favs")) || [];
}
function toggleFav(id) {
  let favs = getFavs();
  if (favs.includes(id)) {
    favs = favs.filter(x => x !== id);   // remove
  } else {
    favs.push(id);                       // add
  }
  localStorage.setItem("favs", JSON.stringify(favs));
  showPets();
}

// ---------- PET CARDS + SEARCH + FILTER ----------
function showPets() {
  const word = document.getElementById("search").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const favs = getFavs();
  const grid = document.getElementById("petGrid");
  grid.innerHTML = "";
  for (const p of pets) {
    if (!p.name.toLowerCase().includes(word)) continue;   // search
    if (type !== "all" && p.type !== type) continue;      // filter
    grid.innerHTML += `
      <div class="card">
        <button class="heart" onclick="toggleFav(${p.id})">${favs.includes(p.id) ? "❤️" : "🤍"}</button>
        <div class="emoji">${p.emoji}</div>
        <h4>${p.name}</h4>
        <p>${p.text}</p>
      </div>`;
  }
  if (grid.innerHTML === "") grid.innerHTML = "<p>No pets found.</p>";
}
document.getElementById("search").oninput = showPets;
document.getElementById("typeFilter").onchange = showPets;
showPets();

// ---------- POPULAR PETS + FORM DROPDOWN ----------
const petChoice = document.getElementById("petChoice");
for (const p of pets) {
  petChoice.innerHTML += `<option>${p.name}</option>`;
}
for (const id of popular) {
  const p = pets[id];
  document.getElementById("popularGrid").innerHTML += `
    <div class="card">
      <div class="emoji">${p.emoji}</div>
      <h4>${p.name}</h4>
      <p>${p.type} - ${p.age}</p>
      <button class="btn" onclick="choosePet('${p.name}')">Adopt me</button>
    </div>`;
}
function choosePet(name) {
  petChoice.value = name;                                   // pre-select the pet
  document.getElementById("adopt").scrollIntoView();        // jump to the form
}

// ---------- "NEXT PET" BUTTON (random pet) ----------
document.getElementById("ideaBtn").onclick = () => {
  const p = pets[Math.floor(Math.random() * pets.length)];
  document.getElementById("idea").textContent = p.emoji + " How about " + p.name + "? " + p.text;
};

// ---------- ADOPTION FORM ----------
document.getElementById("sendBtn").onclick = () => {
  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  if (name === "" || date === "") {
    document.getElementById("msg").textContent = "Please enter your name and a visit date.";
    return;
  }
  document.getElementById("msg").textContent =
    "✅ Thanks " + name + "! We will see you and " + petChoice.value + " on " + date + ".";
};
