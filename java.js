let temp = 20;

const tempDiv = document.getElementById("temp");
const btnPiu = document.getElementById("riscalda");
const btnMeno = document.getElementById("raffredda");

function aggiornaDisplay() {
    tempDiv.textContent = temp + " °C";
 
    if (temp > 30) {
        tempDiv.style.color = "red";
    } else if (temp < 10) {
        tempDiv.style.color = "blue";
    } else {
        tempDiv.style.color = "black";
    }
}

btnPiu.addEventListener("click", () => {
    if (temp < 40) {
        temp++;
        aggiornaDisplay();
    }
});

btnMeno.addEventListener("click", () => {
    if (temp > 0) {
        temp--;
        aggiornaDisplay();
    }
});
aggiornaDisplay();