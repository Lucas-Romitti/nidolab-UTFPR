const pokemonSearch = $("#pokemonSearch");
const invalidInput = $("#invalidInput")
const regex = /^([\p{L}\p{M} '.-]+|[0-9]{1,4})$/u;

console.log(regex.test("Pikachu"));
console.log(regex.test("Pik4chu123"));
console.log(regex.test("0025"));
console.log(regex.test("00025"));

function validInput(){
    const inputValue = pokemonSearch.val().trim()
    if (regex.test(inputValue) || inputValue === "") {
        invalidInput.addClass("d-none")
    } 
    else {
        invalidInput.removeClass("d-none");
    }
}

pokemonSearch.on("input", function() {
    validInput();
})