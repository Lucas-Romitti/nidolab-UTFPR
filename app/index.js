async function setActiveLink(activeID) {
    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        link.classList.remove("active", "fw-semibold");
        link.classList.add("text-secondary");
    });
    
    const activeLink = document.getElementById(activeID);

    activeLink.classList.add("active", "fw-semibold");
    activeLink.classList.remove("text-secondary");
}

async function loadComponent(elementId, componentPath) {
    const response = await fetch(componentPath);
    const html = await response.text();

    document.getElementById(elementId).innerHTML = html;
}
