let budget = 100;
let product = prompt("hoeveel kost het product");

//if (budget >= product){
//    resultaat.innerHTML = "u heeft genoeg geld";
//    resultaat.style.color = "green";
//}else{
//    resultaat.innerHTML = "helaas u heeft te weinig geld";
//    resultaat.style.color = "red";
//}

if (budget >= product){
    document.getElementById("resultaat").innerHTML = "u heeft genoeg geld";
    document.getElementById("resultaat").style.color = "green";
}else{
    document.getElementById("resultaat").innerHTML = "u heeft te weinig geld";
    document.getElementById("resultaat").style.color = "red";
}