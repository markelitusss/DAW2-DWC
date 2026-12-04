const perfil = document.getElementById("perfil");
const envio = document.getElementById("envio");

for (const i in envio.children) {
    if (i < 3) {
        envio.children[i].value = perfil.children[i].textContent;
    }
    else {
        break;
    }
}

envio.children[3].value = "Entregar por la tarde";

for (const i of envio.children) {
    console.log(i.value);
}

console.log(document.forms.length);