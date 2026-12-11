let age = Number(prompt("Wat is je leeftijd?"));

if (age < 18) {
    document.getElementById("leeftijd").innerHTML = "Je mag hier nog niet naar binnen!"
    document.getElementById("leeftijd").style.color = "red"
}

else if (age <=65){
    document.getElementById("leeftijd").innerHTML = "Welkom, volwassen bezoeker!"
    document.getElementById("leeftijd").style.color = "green"
}

else {
    document.getElementById("leeftijd").innerHTML = "welkom, senior bezoeker!"
    document.getElementById("leeftijd").style.color = "yellow"
}