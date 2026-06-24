const url = "https://api.ipify.org/?format=json";
const indIp = document.querySelector(".ip");

fetch(url).then(res => res.json()).then(data => {
    console.log(data);
    indIp.textContent = data.ip;
})