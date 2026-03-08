const celsius = document.getElementById("celsius");
const fahrenheit = document.getElementById("fahrenheit");
const kelvin = document.getElementById("kelvin");

celsius.addEventListener("input", function() {

let c = parseFloat(this.value);

fahrenheit.value = (c * 9/5 + 32).toFixed(2);
kelvin.value = (c + 273.15).toFixed(2);

});

fahrenheit.addEventListener("input", function() {

let f = parseFloat(this.value);

celsius.value = ((f - 32) * 5/9).toFixed(2);
kelvin.value = ((f - 32) * 5/9 + 273.15).toFixed(2);

});

kelvin.addEventListener("input", function() {

let k = parseFloat(this.value);

celsius.value = (k - 273.15).toFixed(2);
fahrenheit.value = ((k - 273.15) * 9/5 + 32).toFixed(2);

});

function clearFields(){
celsius.value = "";
fahrenheit.value = "";
kelvin.value = "";
}