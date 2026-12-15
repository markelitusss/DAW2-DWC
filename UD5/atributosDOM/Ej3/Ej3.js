const recurso = document.getElementById("recurso");

for (const attr of recurso.attributes) {
    console.log(attr.name, attr.value);
}

recurso.setAttribute("href", "https://developer.mozilla.org/es/");
recurso.setAttribute("target", "_blank");
recurso.setAttribute("rel", "noopener");
recurso.removeAttribute("title");
console.log("Existe atributo title? " + recurso.hasAttribute("title"));