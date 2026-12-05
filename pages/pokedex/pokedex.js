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
                renderPokemon(pokemon)
            }
        )
        }

    }
})