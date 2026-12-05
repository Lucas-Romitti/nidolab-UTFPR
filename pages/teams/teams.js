const form = $("#createTeamForm");
const teamName = $("#teamName");
const teamGenre = $("input[name='teamGenre']")
const doubles = $("#doubles");
const singles = $("#singles");
const teamFormat = $("#teamFormat");
const teamMark = $("#teamMark")
const successMessage = $("#successMessage");

function getFormats() {
    if (doubles.prop("checked")) {
        teamFormat.prop("disabled", false)
        teamFormat.html(`   
            <option value="regI">VGC · REG A</option>
            <option value="regI">VGC · REG B</option>
            <option value="regI">VGC · REG C</option>
            <option value="regI">VGC · REG D</option>
            <option value="regI">VGC · REG E</option>
            <option value="regI">VGC · REG F</option>
            <option value="regG">VGC · REG G</option>
            <option value="regD">VGC · REG D</option>
            <option value="regI">VGC · REG J</option>
            <option value="regI">VGC · REG C</option>
            <option value="regI">VGC · REG M-A</option>
            <option value="regI">VGC · REG M-B</option>
            <option value="regI">VGC · REG M-C</option>
            <option value="regI">VGC · REG M-D</option>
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
        Favorite: mark
    };

    console.log(team);
    return team
}

function createTeam(team) {
    let teams = JSON.parse(localStorage.getItem("teams")) || [];
    teams.push(team);
    localStorage.setItem("teams", JSON.stringify(teams))
    console.log(teams)
}
//função para dar o feedback de conclusão (+ fade out)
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

teamGenre.on("change", getFormats)
$(document).ready(function(){
    teamFormat.select2({
        width: "100%" ,
        dropdownParent: $("#createTeamModal")
    });
})
form.on("submit", function(event){
    event.preventDefault();
    createTeam(setTeam());
    getSuccessAlert();
})