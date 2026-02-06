let temp = 20;

function aggiornaDisplay() {
    document.getElementById("temp").textContent = temp + " °C";
}

function aumenta() {
    if (temp < 40) {
        temp++;
        aggiornaDisplay();
    }
}

function diminuisci() {
    if (temp > 0) {
        temp--;
        aggiornaDisplay();
    }
}