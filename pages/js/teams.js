const form = document.getElementById("createTeamForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.classList.remove("d-none")
})