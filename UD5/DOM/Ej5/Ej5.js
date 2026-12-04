const pedido = {
    "codigo": "PED-305",
    "estado": "En reparto",
    "entrega": "Hoy"
}

document.getElementById("codigo").textContent = pedido.codigo;
document.getElementById("estado").textContent = pedido.estado;
document.getElementById("entrega").textContent = pedido.entrega;