function Start() {
    document.getElementsByClassName("Intro_screen")[0].style.display = "none"
    document.getElementsByClassName("Main_screen")[0].style.display = "block"
}

function Fifty_gridbn() {
    document.getElementById("Fifty_grid").style.display = "block"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
    document.getElementById("Select_gridbn").style.display = "block"
}

function Hundred_gridbn() {
    document.getElementById("Hundred_grid").style.display = "block"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
    document.getElementById("Select_gridbn").style.display = "block"
}

function Fivehundred_gridbn() {
    document.getElementById("Fivehundred_grid").style.display = "block"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Select_gridbn").style.display = "block"
}