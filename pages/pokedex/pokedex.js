const pokemonSearch = document.getElementById("pokemonSearch");
const invalidInput = document.getElementById("invalidInput")
const regex = /^([\p{L}\p{M} '.-]+|[0-9]{1,4})$/u;

console.log(regex.test("Pikachu"));
console.log(regex.test("Pik4chu123"));
console.log(regex.test("0025"));
console.log(regex.test("00025"));

pokemonSearch.addEventListener("input", () => {
    if (regex.test(pokemonSearch.value.trim())) {
        invalidInput.classList.add("d-none")
    } 
    else {
        invalidInput.classList.remove("d-none");
    }
})