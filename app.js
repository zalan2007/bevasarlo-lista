// Állandók az oldal főbb elemeihez
const urlap = document.querySelector("form");
const ujelem = document.getElementById("uj-elem");
const lista = document.getElementById("lista");

/**
 * Új listaelem létrehozása
 * @param {string} szoveg - az elem neve
 */
function letrehoz(szoveg) {
    const elem = document.createElement("div");
    elem.className = "lista-elem";

    // szöveg
    const span = document.createElement("span");
    span.textContent = szoveg;

    // törlés gomb
    const torolGomb = document.createElement("button");
    torolGomb.textContent = "X";
    torolGomb.addEventListener("click", () => torol(elem));

    // szerkesztés gomb
    const szerkesztGomb = document.createElement("button");
    szerkesztGomb.textContent = "✏️";
    szerkesztGomb.addEventListener("click", () => szerkeszt(elem));

    elem.appendChild(torolGomb);
    elem.appendChild(szerkesztGomb);
    elem.appendChild(span);

    lista.appendChild(elem);
    ment();
}

/**
 * Elem törlése
 * @param {HTMLElement} elem - a törlendő listaelem
 */
function torol(elem) {
    lista.removeChild(elem);
    ujelem.focus();
    ment();
}

/**
 * Elem szerkesztése
 * @param {HTMLElement} elem - a szerkesztendő listaelem
 */
function szerkeszt(elem) {
    const szoveg = elem.querySelector("span").textContent;
    ujelem.value = szoveg;
    lista.removeChild(elem);
    ujelem.focus();
    ment();
}

/**
 * Lista mentése Local Storage-ba
 */
function ment() {
    localStorage.setItem("bevasarlolista", lista.innerHTML);
}

/**
 * Lista betöltése Local Storage-ból
 */
function betolt() {
    const tarolt = localStorage.getItem("bevasarlolista");
    lista.innerHTML = tarolt ? tarolt : "";

    // eseménykezelők újrakötése
    lista.querySelectorAll(".lista-elem").forEach(elem => {
        const gombok = elem.querySelectorAll("button");
        gombok[0].addEventListener("click", () => torol(elem));
        gombok[1].addEventListener("click", () => szerkeszt(elem));
    });
}

// Form submit eseménykezelő
urlap.addEventListener("submit", function (e) {
    e.preventDefault(); // oldal újratöltésének megakadályozása

    const szoveg = ujelem.value.trim();
    if (szoveg === "") return; // üres elem ne kerüljön fel

    letrehoz(szoveg);
    ujelem.value = "";
    ujelem.focus();
});

// oldal betöltésekor
window.addEventListener("load", () => {
    betolt();
    ujelem.focus();
});
