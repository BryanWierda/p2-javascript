function kleuraanpassen(){

    //haal het element titel op uit het html document en sla het op in de variable "titel"
    let titel = document.getElementById("titel");
    titel.style.color = "blue";
    titel.innerHTML = "inhoud aangepast"

}

kleuraanpassen();