const url = "https://yesno.wtf/api";
const domandaUtente = document.querySelector("#domandaUtente");
const rispostaTxt = document.querySelector("#risposta");
const rispostaImg = document.querySelector("#immagine");
const bottone = document.querySelector("#bottone");

bottone.addEventListener("click", () => {
    if (domandaUtente.value.trim() === "") {
        alert("Fai prima una domanda");
        return;
    }

    fetch(url)
        .then(res => res.json())
        .then(data => {

            const risposta = {
                decisione: data.answer === "yes",
                immagine: data.image
            };


            if (risposta.decisione) {
                rispostaTxt.textContent = "Sì";
            } else {
                rispostaTxt.textContent = "No";
            }

            rispostaImg.src = risposta.immagine;


            document.querySelector("#risultato").classList.remove("d-none");
        });
});