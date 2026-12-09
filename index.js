function Start() {
    document.getElementsByClassName("Intro_screen")[0].style.display = "none"
    document.getElementsByClassName("Main_screen")[0].style.display = "block"
}

function fifty() {
    document.getElementById("fifty_grid").style.display = "block"
    document.getElementById("hundred_grid").style.display = "none"
    document.getElementById("fivehundred_grid").style.display = "none"
}

function hundred() {
    document.getElementById("hundred_grid").style.display = "block"
    document.getElementById("fifty_grid").style.display = "none"
    document.getElementById("fivehundred_grid").style.display = "none"
}

function fivehundred() {
    document.getElementById("fivehundred_grid").style.display = "block"
    document.getElementById("fifty_grid").style.display = "none"
    document.getElementById("hundred_grid").style.display = "none"
}