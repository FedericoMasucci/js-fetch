const url = "https://dog.ceo/api/breeds/image/random";
const immagine = document.querySelector("#immagine");


fetch(url).then(res => res.json()).then(data => {
    const img = data.message;
    immagine.src = img;
})