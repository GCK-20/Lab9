// Importa una función flecha desde un archivo de ayuda para formatear fechas.
import { formatearFechaFlecha } from '../helpers/Funciones.js';

// Define la clase Libro, que representa un libro en el sistema de biblioteca.
export class Libro {

  // Constructor tradicional: inicializa las propiedades del libro.
  constructor(titulo, autor, isbn) {
    this.titulo = titulo;      // Título del libro
    this.autor = autor;       // Autor del libro
    this.isbn = isbn;         // ISBN del libro
    this.disponible = true;   // Estado de disponibilidad (true = se puede prestar)
    this.fechaRegistro = new Date(); // Fecha de registro del libro
  }

  // Método tradicional: intenta prestar el libro.
  prestar() {
    if (this.disponible) {
      this.disponible = false;   // Marca el libro como no disponible
      return true;               // Indica que el préstamo fue exitoso
    }
    return false;                // Indica que el libro no estaba disponible
  }

  // Método flecha asignado a propiedad (no recomendado para métodos de instancia porque no hereda bien el contexto): devuelve el libro.
  devolver = () => {
    this.disponible = true;                         // Marca el libro como disponible
    console.log(`Libro devuelto: ${this.titulo}`);  // Mensaje de confirmación en consola
  };

  // Método que usa función helper flecha externa para formatear la fecha de registro.
  infoRegistro() {
    return `Registrado el: ${formatearFechaFlecha(this.fechaRegistro)}`;
  }

  // Getter tradicional: devuelve una descripción del libro.
  get descripcion() {
    return `${this.titulo} - ${this.autor}`;
  }

  // Método estático con función flecha: crea un libro de demostración.
  static crearLibroDemo = () => new Libro("Libro Demo", "Autor Demo", "000000");

  //Método flecha adicional: calcula días base de préstamo.
  diasPrestamo = () => this.disponible ? 0 : 15; // 0 si está disponible, 15 si está prestado.

  // Método tradicional adicional: verifica si el libro está disponible.
  estaDisponible() {
    return this.disponible; // Devuelve true si el libro está disponible, false si no.
  }

  //Método estático adicional con función flecha: valida que el ISBN tenga 6 dígitos numéricos.
  static validarISBN = (isbn) => /^\d{6}$/.test(isbn); // Retorna true si el ISBN es válido, false si no.

}
