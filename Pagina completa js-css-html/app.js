let numero = document.getElementById('numero');
let botonA = document.getElementById('botonA');
let mensajeJuego = document.getElementById('mensajeJuego');

let seleccionarpaciones = document.getElementById('seleccionarpaciones');
let textoPasion = document.getElementById('textoPasion');
let imagenPasion = document.getElementById('imagenPasion');

let botonProfe = document.getElementById('botonProfe');

botonA.onclick = function() {
    let numeroIngresado = parseInt(numero.value);

    if (numeroIngresado === 19) {
        mensajeJuego.textContent = "¡Adivinaste! El 19 es mi número favorito";
    } else if (numeroIngresado < 19) {
        mensajeJuego.textContent = "El número es mayor, intenta de nuevo";
    } else if (numeroIngresado > 19) {
        mensajeJuego.textContent = "El número es menor, intenta de nuevo";
    } else {
        mensajeJuego.textContent = "Por favor ingresa un número válido";
    }
};

seleccionarpaciones.onchange = function() {
    let opcion = seleccionarpaciones.value;

    if (opcion === 'leer') {
        textoPasion.textContent = "Me gusta leer porque es una forma de ver diferentes perspectivas.";
        imagenPasion.src = "IMAGENES/libro.jpg";
    } else if (opcion === 'trotar') {
        textoPasion.textContent = "Me gusta Trotar porque es una actividad muy sana y fácil de realizar.";
        imagenPasion.src = "IMAGENES/trotar.jpg";
    } else if (opcion === 'escribir') {
        textoPasion.textContent = "Me gusta La escritura porque es la mejor forma de autoconocimiento.";
        imagenPasion.src = "IMAGENES/escribir.avif";
    } else {
        textoPasion.textContent = "Selecciona una opción del menú";
        imagenPasion.src = "IMAGENES/base.png";
    }
};

botonProfe.onclick = function() {
    alert("Me gusta la estetica de la documentacion y las deapositivas que hace");
};