let progress = 0;
let progressBar = document.getElementById("progress-bar");
let progressText = document.getElementById("progress-text");

let km = document.getElementById("km");
let village = document.getElementById("village");
let college = document.getElementById("college");
let dev = document.getElementById("dev");
let enterBtn = document.getElementById("enterBtn");
let gate = document.querySelector(".gate");
let gateWrapper = document.querySelector(".gate-wrapper");

let interval = setInterval(() => {
    progress++;
    progressBar.style.width = progress + "%";
    progressText.innerText = progress + "%";

    if(progress === 20) km.classList.add("show");
    if(progress === 40) village.classList.add("show");
    if(progress === 60) college.classList.add("show");
    if(progress === 80) dev.classList.add("show");

    if(progress >= 100){
        clearInterval(interval);

        gate.classList.add("open");
        gateWrapper.classList.add("light-on");

        setTimeout(() => {
            enterBtn.classList.add("show");
        }, 2000);
    }

}, 40);

enterBtn.addEventListener("click", function(){

    document.body.style.transition = "opacity 1s ease";
    document.body.style.opacity = "0";

    setTimeout(function(){
        window.location.href = "ranipur.html";
    }, 1000);

});