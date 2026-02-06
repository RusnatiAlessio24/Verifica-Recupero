let temp = 20;

const counterEl = document.getElementById("temp");

function aggiornaStile() {
  counterEl.textContent = temp;

  
  if (temp > 0) {
    counterEl.style.color = "green";
  } else if (temp < 0) {
    counterEl.style.color = "red";
  } else {
    counterEl.style.color = "black";
  }

  
  if (temp > 10) {
    counterEl.style.fontWeight = "bold";
  } else {
    counterEl.style.fontWeight = "normal";
  }
}

function incrementa() {
  temp++;
  aggiornaStile();
}

function decrementa() {
  temp--;
  aggiornaStile();
}
