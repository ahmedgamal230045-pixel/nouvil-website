let stars = document.getElementById("stars");
let moon2 = document.getElementById("moon2");
let mountains3 = document.getElementById("mountains3");
let mountains4 = document.getElementById("mountains4");
let river5 = document.getElementById("river5");
let boat6 = document.getElementById("boat6");
let mainText = document.querySelector(".main-text");

window.onscroll = function () {
    let value = window.scrollY;


    stars.style.left = value * 0.25 + 'px';
    moon2.style.top = value * 1.05 + 'px';


    mountains3.style.top = value * 0.5 + 'px';
    mountains4.style.top = value * 0.3 + 'px';


    river5.style.top = value * 0.15 + 'px';
    boat6.style.top = value * 0.15 + 'px';
    boat6.style.left = value * 1.5 + 'px';


    mainText.style.transform = `translateY(${(value * 0.5) - 50}px)`;
    if (value > 400) {
        mainText.style.display = 'none';
    } else {
        mainText.style.display = 'block';
    }


    if (value >= 100) {
        document.querySelector("header").style.background = "linear-gradient(90deg, #200016, #10001f)";
    } else {
        document.querySelector("header").style.background = "transparent";
    }
}