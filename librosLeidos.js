// Arreglo global
let librosLeidos = [];

// Función para añadir libros a la colección
function agregarLibro(titulo) {
    librosLeidos.push(titulo); // Agregamos el título al final del arreglo
    console.log("✓ Libro agregado: " + titulo);
}

// Función para imprimir todos los libros en la consolaa
function mostrarLibrosLeidos() {
    if (librosLeidos.length === 0) {
        console.log("Aún no tienes libros en tu lista de lectura.");
    } else {
        console.log("--- Lista de Libros Leídos ---");
        // Usamos un ciclo for para recorrer el arreglo
        for (let i = 0; i < librosLeidos.length; i++) {
            console.log((i + 1) + ". " + librosLeidos[i]);
        }
    }
}

// Aqui es donde el codigo realmente cobra vida.
agregarLibro("El resplandor");
agregarLibro("El señor de los anillos");
agregarLibro("World of Warcraft: Arthas");

// Rresultado final
mostrarLibrosLeidos();