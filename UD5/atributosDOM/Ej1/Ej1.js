const festival = document.getElementById("festival");
const leiva = document.getElementById("leiva");

const izal = document.createElement("li");
izal.textContent = "Izal";

const amaral = document.createElement("li");
amaral.textContent = "Amaral";

const vetusta = document.createElement("li");
const morla = document.createTextNode("Vetusta Morla");
vetusta.append(morla);

const mclan = document.createElement("li");
mclan.textContent = "M Clan";

festival.append(izal);
festival.prepend(amaral);
leiva.before(vetusta);
leiva.after(mclan);