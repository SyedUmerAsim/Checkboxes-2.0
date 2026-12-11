function Start() {
    document.getElementsByClassName("Intro_screen")[0].style.display = "none"
    document.getElementsByClassName("Main_screen")[0].style.display = "block"
}

function Fifty_gridbn() {
    document.getElementById("Fifty_grid").style.display = "block"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
    document.getElementById("Select50_gridbn").style.display = "block"
    document.getElementById("Select100_gridbn").style.display = "none"
    document.getElementById("Select500_gridbn").style.display = "none"
}

function Hundred_gridbn() {
    document.getElementById("Hundred_grid").style.display = "block"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
    document.getElementById("Select100_gridbn").style.display = "block"
    document.getElementById("Select50_gridbn").style.display = "none"
    document.getElementById("Select500_gridbn").style.display = "none"
}

function Fivehundred_gridbn() {
    document.getElementById("Fivehundred_grid").style.display = "block"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Select500_gridbn").style.display = "block"
    document.getElementById("Select50_gridbn").style.display = "none"
    document.getElementById("Select100_gridbn").style.display = "none"
}

function Select50_gridbn() {
    document.getElementsByClassName("Main_screen")[0].style.display = "none"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
}

function Select100_gridbn() {
    document.getElementsByClassName("Main_screen")[0].style.display = "none"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
}

function Select500_gridbn() {
    document.getElementsByClassName("Main_screen")[0].style.display = "none"
    document.getElementById("Fifty_grid").style.display = "none"
    document.getElementById("Hundred_grid").style.display = "none"
    document.getElementById("Fivehundred_grid").style.display = "none"
}