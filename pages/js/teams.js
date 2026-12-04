const form = document.getElementById("createTeamForm");
const teamName = document.getElementById("teamName");
const teamGenre = document.getElementsByName("teamGenre")
const doubles = document.getElementById("doubles");
const singles = document.getElementById("singles");
const teamFormat = document.getElementById("teamFormat");
const teamMark = document.getElementById("teamMark")
const successMessage = document.getElementById("successMessage");

function getFormats() {
    if (doubles.checked) {
        teamFormat.removeAttribute("disabled")
        teamFormat.innerHTML ='<option value="regG">VGC · REG G</option>\n<option value="regD">VGC · REG D</option>\n<option value="regI">VGC · REG I</option>';
    }
    else if (singles.checked){
        teamFormat.removeAttribute("disabled")
        teamFormat.innerHTML ='<option value="ubers">Ubers</option>\n<option value="ou">OU</option>\n<option value="uu">UU</option>';
    }
}

function setTeam() {
    const name = teamName.value;
    const format = teamFormat.value;
    let genre, mark = false;

    if (doubles.checked) {
        genre = doubles.value;
    }
    else if (singles.checked) {
        genre = singles.value;
    }

    if(teamMark.checked){
        mark = true;
    }

    const team = {
        Name: name,
        Genre: genre,
        Format: format,
        Favorite: mark
    };

    console.log(team);
    return team
}

function createTeam(team) {
    let teams = JSON.parse(localStorage.getItem("teams")) || [];
    teams.push(team);
    localStorage.setItem("teams", JSON.stringify(teams))
}

//função para dar o feedback de conclusão (+ fade out)
function getSuccessAlert() {
    const modalElement = document.getElementById("createTeamModal");
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();


    successMessage.classList.remove("d-none");

    setTimeout(() => {
        successMessage.classList.add("fade-out");

        setTimeout(() => {
            successMessage.classList.add("d-none");
            successMessage.classList.remove("fade-out");
        }, 500)

    },2000)
}

teamGenre.forEach((teamGenre) => {
    teamGenre.addEventListener("change", getFormats)
})
form.addEventListener("submit", (event) => {
    event.preventDefault();
    createTeam(setTeam());
    console.log(JSON.parse(localStorage.getItem("teams")))
    getSuccessAlert();
})