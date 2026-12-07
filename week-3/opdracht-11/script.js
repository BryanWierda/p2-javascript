let budget = 100;
let product = 60;

let resultaat = document.getElementById("budget")

if (budget >= product){
    resultaat.innerHTML = "u heeft genoeg geld";
    resultaat.style.color = "green";
}else{
    resultaat.innerHTML = "helaas u heeft te weinig geld";
    resultaat.style.color = "red";
}