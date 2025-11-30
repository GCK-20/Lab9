import { BibliotecaService } from './servicios/BibliotecaService.js';
import { mostrarInfoFlecha } from './helpers/Funciones.js';
import { Libro } from './entidades/Libro.js';
import { Prestamo } from './entidades/Prestamo.js';

// Demostración función helper
console.log(mostrarInfoFlecha());

// Crear instancia del servicio
const biblioteca = new BibliotecaService();
console.log(biblioteca.infoSistema());

// Agregar datos usando diferentes métodos
biblioteca.agregarLibro("Cien años de soledad", "García Márquez", "123456");
biblioteca.registrarUsuario("Ana Torres", "001");

// Uso de método estático con función flecha
const libroDemo = Libro.crearLibroDemo();
biblioteca.libros.push(libroDemo);

// Buscar libros (con callback tradicional)
biblioteca.buscarLibroPorTitulo("soledad", function(resultados) {
  console.log("\nResultados de búsqueda (tradicional):");
  resultados.forEach(libro => console.log(libro.descripcion));
});

// Buscar usuarios (con callback flecha)
biblioteca.buscarUsuarioPorNombre("ana", resultados => {
  console.log("\nUsuarios encontrados (flecha):");
  resultados.forEach(user => console.log(user.nombre));
});

// Interactuar con métodos de instancia
const usuario = biblioteca.usuarios[0];
const libro = biblioteca.libros[0];

// Usar método tradicional
usuario.tomarPrestado(libro);

// Usar método flecha
usuario.devolverLibro(libro);

// Mostrar historial
usuario.mostrarHistorial();

//Simular un préstamo usando registrarPrestamo (arrow function)
const nuevoPrestamo = biblioteca.registrarPrestamo("123456", "001");

if (nuevoPrestamo) {
  console.log("\nPréstamo registrado con registrarPrestamo:");
  // Usamos el método infoPrestamo() que contiene una arrow function interna
  console.log(nuevoPrestamo.infoPrestamo());
} else {
  console.log("No se pudo registrar el préstamo (libro no disponible o datos inválidos).");
}

//Simular una devolución después de "20 días"
setTimeout(() => {
  // Retrocedemos artificialmente la fecha de préstamo 20 días atrás
  nuevoPrestamo.fechaPrestamo.setDate(nuevoPrestamo.fechaPrestamo.getDate() - 20);

  // Usamos el método tradicional registrarDevolucion()
  nuevoPrestamo.registrarDevolucion();

  console.log("\nDevolución registrada después de 20 días:");
  console.log(nuevoPrestamo.infoPrestamo());
}, 1000); // Simulación con 1 segundo de espera

//Buscar préstamos por usuario usando callback tradicional
biblioteca.buscarPrestamosPorUsuario("001", function(resultados) {
  console.log("\nPréstamos encontrados para el usuario con ID '001':");
  resultados.forEach(p => {
    console.log(p.infoPrestamo());
  });
});

//Calcular multas totales usando calcularMultasPendientes (arrow function con reduce)
const totalMultas = biblioteca.calcularMultasPendientes();
console.log(`\nMultas pendientes totales: $${totalMultas}`);