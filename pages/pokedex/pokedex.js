const pokemonSearch = $("#pokemonSearch");
const invalidInput = $("#invalidInput")
const regex = /^([\p{L}\p{M} '.-]+|[0-9]{1,4})$/u;
const pokemonId = $("#pokemonId");
const pokemonName = $("#pokemonName");
const pokemonTypes = $("#pokemonTypes");
const typeSpans = pokemonTypes.find("span");
const pokemonImage = $("#pokemonImage");
const pokemonMeasurements = $("#pokemonMeasurements");
const pokemonStats = $("#pokemonStats");
const pokemonAbilitys = $("#pokemonAbilitys");
const historyContainer = $("#historyContainer");
const pokemonError = $("#pokemonError");

console.log(regex.test("Pikachu"));
console.log(regex.test("Pik4chu123"));
console.log(regex.test("0025"));
console.log(regex.test("00025"));

function validInput(){
    const inputValue = pokemonSearch.val().trim()
    if (regex.test(inputValue) || inputValue === "") {
        invalidInput.addClass("d-none")
        return true
    } 
    else {
        invalidInput.removeClass("d-none");
        return false
    }
}

async function searchPokemon() {
    const inputValue = pokemonSearch.val().trim();

    if(!validInput() || inputValue === ""){
        return;
    }

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${inputValue.toLowerCase()}`)
        if(!response.ok) {
            throw new Error("Erro ao buscar Pokemon: " + response.status);
        }

        const pokemon = await response.json();
        if (!pokemon){
            return
        }
        return pokemon;

    } catch (error){
        console.error(error);
        pokemonError.removeClass("d-none");
        return null
    }
}

function renderPokemon(pokemon){
    const height = pokemon.height / 10;
    const weight = pokemon.weight / 10;

    pokemonId.text(`#${pokemon.id} · POKÉDEX`);

    pokemonName.text(pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1));

    typeSpans.hide();
    pokemon.types.forEach((type, index) => {
        const typeName = type.type.name;
        const typeElement = typeSpans.eq(index);

        typeElement.text(typeName.toUpperCase()).css("background-color", `var(--type-${typeName})`).show();
    });

    pokemonImage.attr("src", pokemon.sprites.other["official-artwork"].front_default);

    pokemonImage.attr("alt", pokemon.name);

    pokemonMeasurements.text(`${height}m / ${weight}kg`)

    pokemonStats.empty();
    pokemon.stats.forEach(stat => {
        const statName = stat.stat.name;
        const statValue = stat.base_stat;
        const percentage = (statValue / 250) * 100;
        const statShorten = {
            hp : "HP",
            attack: "ATK",
            defense: "DEF",
            "special-attack": "SPA",
            "special-defense": "SPD",
            speed: "SPE"
        }

        pokemonStats.append(`
            <div class="row align-items-center small mb-1">
                <div class="col-3 text-muted">${statShorten[statName]}</div>

                <div class="col-2 fw-bold text-end">${statValue}</div>

                <div class="col-7">
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width: ${percentage}%;"></div>
                    </div>
                </div>
            </div>
        `);
            
    })

    pokemonAbilitys.empty();
    pokemon.abilities.forEach(ability => {
        const abilityName = ability.ability.name;

        pokemonAbilitys.append(`
            <div>
            ${abilityName.replaceAll("-", " ").charAt(0).toUpperCase() + abilityName.replaceAll("-", " ").slice(1)}
            `)
    })

}

function getSearchHistory(){
    const history = localStorage.getItem("PokemonHistory");

    return history ? JSON.parse(history) : []
}

function saveSearchHistory(pokemon){
    const history = getSearchHistory();
    const updatedHistory = [
        pokemon,...history.filter(item => item.id !== pokemon.id)
    ].slice(0, 5);

    localStorage.setItem("PokemonHistory", JSON.stringify(updatedHistory));
}

function renderSearchHistory(){
    const history = getSearchHistory();

    historyContainer.empty();
    if(history.length === 0){
        historyContainer.append(
            `<small class="text-muted">Nenhum Pokémon pesquisado recentemente.<small>`
        );
        return;
    }

    history.forEach(pokemon => {
        const pokemonId = pokemon.id;
        const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
        const pokemonImage = pokemon.sprites.other["official-artwork"].front_default;
        const pokemonTypes = pokemon.types.map(({ type }) => `
        <span class="badge text-white" style="background-color: var(--type-${type.name}); font-size: 0.6rem;">
            ${type.name.toUpperCase()}
        </span>
        `).join("");
        const card = `
        <div class="col-12">

        <div class="d-flex flex-column gap-2">
          <!-- ${pokemonName} -->
          <div class="card card-lab p-3 border-2">
            <div class="d-flex align-items-center justify-content-between">
              <div class="d-flex align-items-center gap-3">
                <div class="rounded-3 bg-white p-2 border">
                  <img
                src="${pokemonImage}"
                alt="${pokemonName}"
                width="52"
                height="52"
              >
                </div>
                <div>
                  <div class="d-flex align-items-center gap-2 mb-1">
                    <h6 class="fw-bold mb-0">${pokemonName}</h6>
                    <span class="badge bg-dark" style="font-size: 0.65rem;">${"#"+pokemonId}</span>
                  </div>
                  <div class="d-flex gap-1">
                    ${pokemonTypes}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `

        historyContainer.append(card)
    })

}

$(document).ready(async function () {
    renderSearchHistory()
})
pokemonSearch.on("input", function() {
    validInput();
})
pokemonSearch.on("keydown", function(event) {
    if (event.key === "Enter") {
        if (validInput()) {
            searchPokemon().then(pokemon => {
                if (!pokemon) {
                    return
                }
                renderPokemon(pokemon);
                saveSearchHistory(pokemon);
                renderSearchHistory();
            }
        )
        }

    }
})