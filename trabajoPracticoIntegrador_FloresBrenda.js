const prompt = require ('prompt-sync')();
//Estructura de Datos 
// 1.a) 
/*Crear un array de objetos llamado libros que contenga al menos 10 libros. Cada libro debe tener la siguientes propiedades:
id (número)
título (string),
autor (string),
año (número),
género (string),
disponible (booleano).*/

const libros = [
    { id: 1, título: "Cien Años de Soledad", autor: "Gabriel García Márquez", año: 1967, género: "Realismo Mágico", disponible: true },
    { id: 2, título: "1984", autor: "George Orwell", año: 1949, género: "Distopía", disponible: false },
    { id: 3, título: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", año: 1605, género: "Novela", disponible: true },
    { id: 4, título: "El Resplandor", autor: "Stephen King", año: 1977, género: "Terror", disponible: true },
    { id: 5, título: "Matar a un Mockingbird", autor: "Harper Lee", año: 1960, género: "Ficción Literaria", disponible: false },
    { id: 6, título: "La Sombra del Viento", autor: "Carlos Ruiz Zafón", año: 2001 , género:"Misterio/Suspeso", disponible:true},
    { id :7 , título:"Harry Potter y la piedra filosofal" , autor:"J.K. Rowling" , año :1997 , género:"Fantasía" , disponible:false},
    { id :8 , título:"Crimen y Castigo" , autor:"Fyodor Dostoevsky" , año :1866 , género:"Novela Psicológica" , disponible:true},
    { id :9 , título:"El principito" , autor:"Antoine de Saint-Exupéry" , año :1943 , género:"Fábula" , disponible:false},
    { id :10 , título:"Orgullo y Prejuicio" , autor:"Jane Austen" , año :1813 , género:"Romance" , disponible:true}
];


/*1.b)Crear un array de objetos llamado usuarios con al menos 5 usuarios. Cada usuario debe tener: 
id (número)
nombre (string)
email (string)
librosPrestados (array de ids de libros).*/

const usuarios = [
    { id: 1, nombre: "Ana Pérez", email: "AnaPerez@gmail.com", librosPrestados: [2] },
    { id: 2, nombre: "Luis Gómez", email: "LuisGomez@gmail.com", librosPrestados: [4] }, 
    { id: 3, nombre: "María Rodríguez", email: "MariaRodriguez@gmail.com", librosPrestados: [6] },
    { id: 4, nombre: "Carlos Sánchez", email: "CarlosSánchez@gmail.com", librosPrestados: [8] },
    { id: 5, nombre: "Leon Toledano", email: "LeonToledano@gmail.com", librosPrestados: [10] },
];


//2.a)Implementar una función agregarLibro(id, titulo, autor, anio, genero) que agregue un nuevo libro al array libros.

function agregarLibro(id, título, autor, año, género) {
    const nuevoLibro = {
        id,
        título,
        autor,
        año,
        género,
        disponible: true
    };
    libros.push(nuevoLibro);
}

//2.b)Crear una función buscarLibro(criterio, valor) que permita buscar libros por título, autor o género utilizando el algoritmo de búsqueda lineal.

function buscarLibro(criterio, valor) {
//usamos .filter para buscar en el array libros
    return libros.filter(libro => libro[criterio].toLowerCase() === valor.toLowerCase());
}
//console.log(buscarLibro("título", "1984"));

//2.c)Desarrollar una función ordenarLibros(criterio) que ordene los libros por título o año utilizando el algoritmo de ordenamiento burbuja (bubble sort) y luego muestre los libros ordenados en la consola.

function ordenarLibros(criterio) {
// usamos .sort para ordenar el array libros
  return libros.sort((a, b) => {
// comparacion para ordenar
    if (a[criterio] > b[criterio]) {
      return 1;
// si son iguales
    }if (a[criterio] < b[criterio]) {
      return -1;
    }
  });
}

//console.log(ordenarLibros("año"));

//2.d) Desarrollar una función borrarLibro(id) que elimine el libro que se le pase por parámetro.

function borrarLibro(id) {
//buscamos el indice del libro a borrar
    const index = libros.findIndex(libro => libro.id === id);
//Validamos si el libro existe
    if (index !== -1) {
//Usamos .splice para eliminar el libro
        libros.splice(index, 1);
    }  
}
//borrarLibro(3); 
//console.log(libros);

//3.a)Implementar una función registrarUsuario(nombre, email) que agregue un nuevo usuario al array usuarios.

function registrarUsuario(nombre, email) {
    const nuevoUsuario = {
//Generamos un Usuario ID automatico
        id: usuarios.length + 1,
        nombre,
        email,
        librosPrestados: []
    };
//Agregamos el nuevo usuario al array usuarios usando .push
    usuarios.push(nuevoUsuario);
}
//Registrar un nuevo usuario
registrarUsuario("Sofia Martinez", "sofiaMartinez@gmail.com");
//console.log(usuarios);

//3.b)Implementar una función mostrarTodosLosUsuarios() que me devuelva el array completo de usuarios

function mostrarTodosLosUsuarios() {
    return usuarios;
}   
//console.log(mostrarTodosLosUsuarios());

//3.C)Crear una función buscarUsuario(email) que devuelva la información de un usuario dado su email

function buscarUsuario(email) {
//Usamos .find para buscar el usuario por email
    return usuarios.find(usuario => usuario.email.toLowerCase() === email.toLowerCase());
}   
//console.log(buscarUsuario("sofiaMartinez@gmail.com"));

//3.d)Implementar una función borrarUsuario(nombre, email) que elimine el usuario seleccionado.
function borrarUsuario(nombre, email) {
//Buscamos el indice del usuario a borrar
    const index = usuarios.findIndex(usuario => usuario.nombre.toLowerCase() === nombre.toLowerCase() && usuario.email.toLowerCase() === email.toLowerCase());
//Validamos si el usuario existe
    if (index !== -1) {
//Usamos .splice para eliminar el usuario
        usuarios.splice(index, 1);
    }
}
borrarUsuario("Sofia Martinez", "sofiaMartinez@gmail.com");
//console.log(usuarios);

//4.a)Desarrollar una función prestarLibro(idLibro, idUsuario) que marque un libro como no disponible y lo agregue a la lista de libros prestados del usuario.

function prestarLibro(idLibro, idUsuario) {
//Buscamos el libro y el usuario por sus IDs
    const libro = libros.find(libro => libro.id === idLibro);
    const usuario = usuarios.find(usuario => usuario.id === idUsuario);
//Validamos si el libro esta disponible y si el usuario existe
   if (libro?.disponible && usuario) {
        libro.disponible = false;
//Agregamos el ID del libro a la lista de libros prestados del usuario
        usuario.librosPrestados.push(idLibro);
    }
//Si el libro no esta disponible o el usuario no existe, no hacemos nada
}
prestarLibro(1,1);
//console.log(libros);
//console.log(usuarios);

//4.B)Implementar una función devolverLibro(idLibro, idUsuario) que marque un libro como disponible y lo elimine de la lista de libros prestados del usuario

function devolverLibro(idLibro, idUsuario) {
//Buscamos el libro y el usuario por sus IDs
    const libro = libros.find(libro => libro.id === idLibro);
    const usuario = usuarios.find(usuario => usuario.id === idUsuario);
//Validamos si el libro y el usuario existen
    if (libro && usuario) {
        libro.disponible = true;
//Eliminamos el ID del libro de la lista de libros prestados del usuario, usamos .filter para crear un nuevo array sin el ID del libro devuelto
        usuario.librosPrestados = usuario.librosPrestados.filter(id => id !== idLibro);
    }
}
devolverLibro(1,1);
//console.log(libros);
//console.log(usuarios);

//5.a)Crear una función generarReporteLibros() que utilice métodos avanzados de arrays (.map(), .filter(), .reduce()) para generar un reporte con la siguiente información: Cantidad total de libros,Cantidad de libros prestados,Cantidad de libros por género,Libro más antiguo y más nuevo.

function generarReporteLibros() {
//Cantidad total de libros
    const totalLibros = libros.length;
//Cantidad de libros prestados
    const librosPrestados = libros.filter(libro => !libro.disponible).length;
//Cantidad de libros por género
    const librosPorGenero = libros.reduce((acc, libro) => {
//Si el género ya existe en el acumulador, incrementamos su contador, si no, lo inicializamos en 1
        acc[libro.género] = (acc[libro.género] || 0) + 1;
        return acc;
    }, {});
//Libro más antiguo y más nuevo
//Usamos .reduce para encontrar el libro con el año más bajo y el más alto
    const libroMasAntiguo = libros.reduce((antiguo, libro) => (libro.año < antiguo.año ? libro : antiguo), libros[0]);
    const libroMasNuevo = libros.reduce((nuevo, libro) => (libro.año > nuevo.año ? libro : nuevo), libros[0]);  
    return {
        totalLibros,
        librosPrestados,
        librosPorGenero,
        libroMasAntiguo,
        libroMasNuevo
    };
}
//console.log(generarReporteLibros());

//6.a)Implementar una función librosConPalabrasEnTitulo() que identifique y muestre todos los libros cuyo título contiene más de una palabra (no títulos que contengan números ni otros caracteres).

function librosConPalabrasEnTitulo() {
//Usamos .filter para filtrar los libros cuyo título contiene más de una palabra usando una expresión regular
//Usamos \b para indicar el inicio y fin de una palabra y \s+ para indicar uno o más espacios entre palabras
//La expresión completa /\b[a-zA-Z]+\b(?:\s+\b[a-zA-Z]+\b)+/ busca títulos con al menos dos palabras compuestas solo por letras
//Usamos el método .test() para verificar si el título cumple con el patrón
    return libros.filter(libro => /\b[a-zA-Z]+\b(?:\s+\b[a-zA-Z]+\b)+/.test(libro.título));
}
//console.log(librosConPalabrasEnTitulo());

//En esteme ayude bastamte con Geminis, porque no entenda bien como hacer algunas cosas.

//6.b)La función debe devolver un array con los títulos de esos libros y mostrarlo en la consola.

function obtenerTitulosLibrosConPalabras() {
    const librosFiltrados = librosConPalabrasEnTitulo();
//Usamos .map para obtener solo los títulos de los libros filtrados
    return librosFiltrados.map(libro => libro.título);
}   
//console.log(obtenerTitulosLibrosConPalabras()); 

//7.a)Desarrollar una función calcularEstadisticas() que utilice el objeto Math para calcular y mostrar: Promedio de años de publicación de los libros, Año de publicación más frecuente,Diferencia en años entre el libro más antiguo y el más nuevo.

function calcularEstadisticas() {
//Promedio de años de publicación de los libros
//Usamos .reduce para sumar todos los años de publicación y luego dividimos por la cantidad de libros
    const totalAnios = libros.reduce((sum, libro) => sum + libro.año, 0);
//Calculamos el promedio redondeado
//Usamos Math.round para redondear el promedio
    const promedioAnios = Math.round(totalAnios / libros.length);
//Año de publicación más frecuente
//Usamos .reduce para crear un objeto que cuente la frecuencia de cada año de publicación
    const frecuenciaAnios = libros.reduce((acc, libro) => {
        acc[libro.año] = (acc[libro.año] || 0) + 1;
        return acc;
    }
    , {});
//Usamos Object.keys y .reduce para encontrar el año con la mayor frecuencia
    const añoMasFrecuente = Object.keys(frecuenciaAnios).reduce((año1, año2) => frecuenciaAnios[año1] > frecuenciaAnios[año2] ? año1 : año2);
    const años = libros.map(libro => libro.año);
    const añoMasAntiguo = Math.min(...años);
    const añoMasNuevo = Math.max(...años);
    const diferenciaAnios = añoMasNuevo - añoMasAntiguo;
    return {
        promedioAnios,
        añoMasFrecuente,
        diferenciaAnios
    };
}
//console.log(calcularEstadisticas());

//8.a)Crear una función normalizarDatos() que utilice métodos de strings para: Convertir todos los títulos a mayúsculas, Eliminar espacios en blanco al inicio y final de los nombres de autores, Formatear los emails de los usuarios a minúsculas.

function normalizarDatos() {
//Usamos .forEach para recorrer los arrays y modificar los datos
    libros.forEach(libro => {
        libro.título = libro.título.toUpperCase();
//Usamos .trim() para eliminar espacios en blanco al inicio y final
        libro.autor = libro.autor.trim();
    });
    usuarios.forEach(usuario => {
        usuario.email = usuario.email.toLowerCase();
    });
}   
normalizarDatos();
//console.log(libros);
//console.log(usuarios);

//9.a)Implementar una función menuPrincipal() que muestre un menú de opciones al usuario y permita interactuar con el sistema utilizando prompt()
//9.b)El menú debe incluir opciones para todas las funcionalidades anteriores y utilizar estructuras de control (if, switch, ciclos) para manejar la lógica.

function menuPrincipal() {
    let opcion;
    do {
        console.log("\n--- Menú Principal ---");
        console.log("1. Agregar Libro");
        console.log("2. Buscar Libro");
        console.log("3. Ordenar Libros");
        console.log("4. Borrar Libro"); 
        console.log("5. Registrar Usuario");
        console.log("6. Mostrar Todos los Usuarios");
        console.log("7. Buscar Usuario");
        console.log("8. Borrar Usuario");
        console.log("9. Prestar Libro");
        console.log("10. Devolver Libro");
        console.log("11. Generar Reporte de Libros");
        console.log("12. Calcular Estadísticas");
        console.log("13. Normalizar Datos");
        console.log("0. Salir");
        opcion = prompt("Seleccione una opción: ");
        switch (opcion) {
            case "1":
                const id = parseInt(prompt("ID del libro: "));
                const título = prompt("Título del libro: ");
                const autor = prompt("Autor del libro: ");
                const año = parseInt(prompt("Año de publicación: "));
                const género = prompt("Género del libro: ");
                agregarLibro(id, título, autor, año, género);
                console.log("Libro agregado exitosamente.");
                break;
            case "2":
                const criterio = prompt("Criterio de búsqueda (título, autor, género): ");
                const valor = prompt("Valor de búsqueda: ");
                const resultados = buscarLibro(criterio, valor);
                console.log("Resultados de la búsqueda:", resultados);
                break;
            case "3":
                const criterioOrden = prompt("Criterio de ordenamiento (título, año): ");
                const librosOrdenados = ordenarLibros(criterioOrden);
                console.log("Libros ordenados:", librosOrdenados);
                break;
            case "4":
                const idBorrar = parseInt(prompt("ID del libro a borrar: "));
                borrarLibro(idBorrar);
                console.log("Libro borrado exitosamente.");
                break;
            case "5":
                const nombreUsuario = prompt("Nombre del usuario: ");
                const emailUsuario = prompt("Email del usuario: ");
                registrarUsuario(nombreUsuario, emailUsuario);
                console.log("Usuario registrado exitosamente.");
                break;
            case "6":
                const todosUsuarios = mostrarTodosLosUsuarios();
                console.log("Lista de usuarios:", todosUsuarios);
                break;
            case "7":
                const emailBuscar = prompt("Email del usuario a buscar: ");
                const usuarioEncontrado = buscarUsuario(emailBuscar);
                console.log("Usuario encontrado:", usuarioEncontrado);
                break;
            case "8":
                const nombreBorrar = prompt("Nombre del usuario a borrar: ");
                const emailBorrar = prompt("Email del usuario a borrar: ");
                borrarUsuario(nombreBorrar, emailBorrar);
                console.log("Usuario borrado exitosamente.");
                break;
            case "9":
                const idLibroPrestar = parseInt(prompt("ID del libro a prestar: "));
                const idUsuarioPrestar = parseInt(prompt("ID del usuario: "));
                prestarLibro(idLibroPrestar, idUsuarioPrestar);
                console.log("Libro prestado exitosamente.");
                break;
            case "10":
                const idLibroDevolver = parseInt(prompt("ID del libro a devolver: "));
                const idUsuarioDevolver = parseInt(prompt("ID del usuario: "));
                devolverLibro(idLibroDevolver, idUsuarioDevolver);
                console.log("Libro devuelto exitosamente.");
                break;
            case "11":
                const reporteLibros = generarReporteLibros();
                console.log("Reporte de Libros:", reporteLibros);
                break;
            case "12":
                const estadisticas = calcularEstadisticas();
                console.log("Estadísticas de Libros:", estadisticas);
                break;
            case "13":
                normalizarDatos();
                console.log("Datos normalizados exitosamente.");
                break;
            case "0":
                console.log("Saliendo del sistema. ¡Hasta luego!");
                break;
            default:
                console.log("Opción inválida. Por favor, intente de nuevo.");
        }
    } while (opcion !== "0");
}   
menuPrincipal();
//Hecho con ayuda de Geminis.
