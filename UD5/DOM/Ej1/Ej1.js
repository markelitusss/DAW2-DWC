console.log(document.nodeType);
console.log(document.nodeName);
console.log(document.nodeValue);

console.log(document.doctype.nodeType);
console.log(document.doctype.nodeName);
console.log(document.doctype.nodeValue);

console.log(document.getElementById("noticia").nodeType);
console.log(document.getElementById("noticia").nodeName);
console.log(document.getElementById("noticia").nodeValue);

for (const i of document.getElementById("noticia").childNodes) {
    console.log(i.nodeType);
    console.log(i.nodeName);
    console.log(i.nodeValue);
}

console.log(document.getElementById("noticia").childNodes)
console.log(document.getElementById("noticia").children)
