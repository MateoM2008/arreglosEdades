let edadesIzquierda = [];
let edadesDerecha = [];

function agregarEdad() {
    let edad = recuperarInt("edad");
    if (isNaN(edad)|| edad==0) {
        alert("Ingrese una edad válida");
        return;
    }
    edadesIzquierda.push(edad);
    mostrarTextoEnCaja("edad", "");
    pintarArregloIzquierda();
}

function pintarArregloIzquierda() {
    let tabla = "";
    for (let i = 0; i < edadesIzquierda.length; i++) {
        tabla += "<tr>";
        tabla += "<td>" + edadesIzquierda[i] + "</td>";
        tabla += "<td>";
        tabla += "<button class='btn-eliminar' onclick='eliminarIzquierdo(" + i + ")'>";
        tabla += "Eliminar";
        tabla += "</button>";
        tabla += "</td>";
        tabla += "<td>";
        tabla += "<button class='btn-mover' onclick='moverHaciaDerecha(" + i + ")'>";
        tabla += "➜";
        tabla += "</button>";
        tabla += "</td>";
        tabla += "</tr>";
    }
    let cmpIzquierdo=document.getElementById("tablaIzquierda");
    cmpIzquierdo.innerHTML = tabla;

}

function pintarArregloDerecha() {
    let tabla = "";
    for (let i = 0; i < edadesDerecha.length; i++) {
        tabla += "<tr>";
        tabla += "<td>";
        tabla += "<button class='btn-mover' onclick='moverHaciaIzquierda(" + i + ")'>";
        tabla += "⬅";
        tabla += "</button>";
        tabla += "</td>";
        tabla += "<td>" + edadesDerecha[i] + "</td>";
        tabla += "<td>";
        tabla += "<button class='btn-eliminar' onclick='eliminarDerecho(" + i + ")'>";
        tabla += "Eliminar";
        tabla += "</button>";
        tabla += "</td>";
        tabla += "</tr>";
    }
    let cmpDerecho=document.getElementById("tablaDerecha");
    cmpDerecho.innerHTML = tabla;

}

function eliminarIzquierdo(indice) {
    edadesIzquierda.splice(indice, 1);
    pintarArregloIzquierda();

}
function eliminarDerecho(indice) {
    edadesDerecha.splice(indice, 1);
    pintarArregloDerecha();
}

function moverHaciaDerecha(indice) {
    edadesDerecha.push(edadesIzquierda[indice]);
    edadesIzquierda.splice(indice, 1);
    pintarArregloIzquierda();
    pintarArregloDerecha();

}

function moverHaciaIzquierda(indice) {
    edadesIzquierda.push(edadesDerecha[indice]);
    edadesDerecha.splice(indice, 1);
    pintarArregloIzquierda();
    pintarArregloDerecha();

}

function pintar () {
    pintarArregloIzquierda();
    pintarArregloDerecha();

};