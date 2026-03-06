const inputHero = document.getElementById("inputHero");
const hasil = document.getElementById("hasil");
const filterAlignment = document.getElementById("filterAlignment");

let allHeroes = [];

fetch("https://akabab.github.io/superhero-api/api/all.json")
  .then(res => res.json())
  .then(data => {
    allHeroes = data;
  });

function cariHero() {
  const nama = inputHero.value.toLowerCase().trim();
  const filter = filterAlignment.value;

  if (!nama) return;

  hasil.innerHTML = "";

  const results = allHeroes.filter(hero => {
    const matchNama = hero.name.toLowerCase().includes(nama);
    const matchFilter = filter === "all" || hero.biography.alignment === filter;
    return matchNama && matchFilter;
  });

  results.slice(0, 30).forEach(hero => {
    hasil.innerHTML += `
      <div class="card">
        <h3>${hero.name}</h3>
        <p>ID: ${hero.id}</p>
        <p>${hero.biography.publisher}</p>
        <img src="${hero.images.md}">
        <button onclick="seeDetails(${hero.id})">See Details</button>
        <div id="detail-${hero.id}" class="details"></div>
      </div>
    `;
  });
}

function seeDetails(id) {
  const hero = allHeroes.find(h => h.id === id);
  const detailDiv = document.getElementById(`detail-${id}`);

  detailDiv.innerHTML = `
    Intelligence: ${hero.powerstats.intelligence}<br>
    Strength: ${hero.powerstats.strength}<br>
    Speed: ${hero.powerstats.speed}<br>
    Durability: ${hero.powerstats.durability}<br>
    Power: ${hero.powerstats.power}<br>
    Combat: ${hero.powerstats.combat}
  `;

  detailDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function hapusData() {
  hasil.innerHTML = "";
  inputHero.value = "";
}

inputHero.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    cariHero();
  }
});