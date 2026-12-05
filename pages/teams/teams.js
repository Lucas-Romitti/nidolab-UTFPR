const form = $("#createTeamForm");
const teamName = $("#teamName");
const teamGenre = $("input[name='teamGenre']")
const doubles = $("#doubles");
const singles = $("#singles");
const teamFormat = $("#teamFormat");
const teamMark = $("#teamMark")
const successMessage = $("#successMessage");
const teamsError = $("#teamsError")

function validateTeamName() {
    const input = teamName[0];

    if (input.validity.valueMissing) {
        input.setCustomValidity("Por favor, informe o nome da equipe.");
    }
    else if (input.validity.tooShort) {
        input.setCustomValidity("O nome precisa ter pelo menos 3 caracteres.");
    }
    else if (input.validity.tooLong) {
        input.setCustomValidity("O nome pode ter no máximo 30 caracteres.");
    }
    else {
        input.setCustomValidity("");
    }
}

function getFormats() {
    if (doubles.prop("checked")) {
        teamFormat.prop("disabled", false)
        teamFormat.html(`   
            <option value="regA">VGC · REG A</option>
            <option value="regB">VGC · REG B</option>
            <option value="regC">VGC · REG C</option>
            <option value="regD">VGC · REG D</option>
            <option value="regE">VGC · REG E</option>
            <option value="regF">VGC · REG F</option>
            <option value="regG">VGC · REG G</option>
            <option value="regH">VGC · REG H</option>
            <option value="regI">VGC · REG I</option>
            <option value="regJ">VGC · REG J</option>
            <option value="regMA">VGC · REG M-A</option>
            <option value="regMB">VGC · REG M-B</option>
            <option value="regMC">VGC · REG M-C</option>
            <option value="regMD">VGC · REG M-D</option>
            `)
    }
    else if (singles.prop("checked")){
        teamFormat.prop("disabled", false)
        teamFormat.html(`
            <option value="ubers">Ubers</option>
            <option value="ou">OU</option>
            <option value="uu">UU</option>
            `);
    }
}

function setTeam() {
    const name = teamName.val();
    const format = teamFormat.val();
    let genre, mark = false;

    if (doubles.prop("checked")) {
        genre = doubles.val();
    }
    else if (singles.prop("checked")) {
        genre = singles.val();
    }

    if(teamMark.prop("checked")){
        mark = true;
    }

    const team = {
        Name: name,
        Genre: genre,
        Format: format,
        Favorite: mark,
        Pokemon: []
    };

    console.log(team);
    return team
}

async function postTeam(team) {
    const response = await fetch("http://localhost:3000/teams", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(team)
    });

    if (!response.ok) {
        throw new Error("Erro na requisição: " + response.status)
    }

    return await response.json();
}

async function getTeams() {
    try {
        const response = await fetch("http://localhost:3000/teams");
        if (!response.ok) {
            throw new Error("Erro ao buscar equipes: " + response.status);
        }

        const teams = await response.json();
        return teams;

    } catch (error) {
        console.error(error);
        teamsError.removeClass("d-none");
        teamsError.addClass("d-flex")
        return null;
    }
}
async function renderTeams(teams) {
    const teamsContainer = $("#teamsContainer");
    
    teamsContainer.empty();

    teams.forEach(team => {
        const formats = {
            regA: "VGC · REG A",
            regB: "VGC · REG B",
            regC: "VGC · REG C",
            regD: "VGC · REG D",
            regE: "VGC · REG E",
            regF: "VGC · REG F",
            regG: "VGC · REG G",
            regH: "VGC · REG H",
            regI: "VGC · REG I",
            regJ: "VGC · REG J",
            regMA: "VGC · REG M-A",
            regMB: "VGC · REG M-B",
            regMC: "VGC · REG M-C",
            regMD: "VGC · REG M-D",
            ubers: "Ubers",
            ou: "OU",
            uu: "UU"
        }
        const card = `
            <div class="col-12 col-lg-6">
                <div class="card card-lab p-3 p-md-4 shadow-sm h-100">

                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="badge badge-lab">${formats[team.Format]}</span>
                            <h5 class="fw-bold mb-0 mt-1">${team.Name}</h5>
                        </div>

                        <button class="btn btn-sm btn-outline-danger" title="Excluir equipe">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>

                    <div class="row row-cols-6 g-1 my-3 text-center">
                        ${Array.from({ length: 6 }, () => `
                            <div class="col">
                                <div class="p-1 bg-light rounded">
                                    <small style="font-size: 0.65rem;">Vazio</small>
                                </div>
                            </div>
                        `).join("")}
                    </div>

                    <div class="d-flex gap-2 mt-auto">
                        <a href="/nidolab-UTFPR/pages/builder/builder.html"
                           class="btn btn-primary-lab btn-sm w-100">
                            <i class="bi bi-play-circle me-1"></i> Carregar Time
                        </a>

                        <button class="btn btn-outline-lab btn-sm">
                            <i class="bi bi-share"></i>
                        </button>
                    </div>

                </div>
            </div>
        `;

        teamsContainer.append(card)
    });
}

function getSuccessAlert() {
    const modalElement = $("#createTeamModal");
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();

    successMessage
        .removeClass("d-none")
        .hide()
        .fadeIn(500)

    setTimeout(() => {
        successMessage.fadeOut(500, function(){
        successMessage.addClass("d-none");
        });

    },2000)
}

$(document).ready(async function(){
    teamFormat.select2({
        width: "100%" ,
        dropdownParent: $("#createTeamModal")
    });

    try {
        const teams = await getTeams();
        renderTeams(teams);
    } catch (error) {
        
    }

})
teamName.on("input", validateTeamName)
teamGenre.on("change", getFormats)
form.on("submit", async function(event){
    event.preventDefault();
    const team = setTeam();
    try {
        await postTeam(team);
        getSuccessAlert();
    } catch (error) {
        console.error("Erro ao cadastrar equipe: ", error)
        alert("Não foi possível cadastrar a Equipe")
    }
});