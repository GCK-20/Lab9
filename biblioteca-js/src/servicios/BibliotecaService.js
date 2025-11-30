import { Libro } from '../entidades/Libro.js';
import { Usuario } from '../entidades/Usuario.js';
import { formatearFechaTradicional } from '../helpers/Funciones.js';
import { Prestamo } from '../entidades/Prestamo.js';

export class BibliotecaService {
  constructor() {
    this.libros = [];
    this.usuarios = [];
    this.prestamos = []; // Lista de préstamos realizados agregado para el ejercicio (array prestamos)
    this.inicioSistema = new Date();
  }

  // Función tradicional
  agregarLibro(titulo, autor, isbn) {
    const libro = new Libro(titulo, autor, isbn);
    this.libros.push(libro);
    return libro;
  }

  // Función flecha asignada a propiedad
  registrarUsuario = (nombre, id) => {
    const usuario = new Usuario(nombre, id);
    this.usuarios.push(usuario);
    return usuario;
  };

  // Método que usa función tradicional externa
  infoSistema() {
    return `Sistema iniciado el: ${formatearFechaTradicional(this.inicioSistema)}`;
  }

  // Método con callback tradicional
  buscarLibroPorTitulo(titulo, callback) {
    const resultado = this.libros.filter(function(libro) {
      return libro.titulo.toLowerCase().includes(titulo.toLowerCase());
    });
    callback(resultado);
  }

  // Método con callback flecha
  buscarUsuarioPorNombre(nombre, callback) {
    const resultado = this.usuarios.filter(user => 
      user.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
    callback(resultado);
  }

  registrarPrestamo = (libroId, usuarioId) => { //Registra un nuevo préstamo si el libro y usuario existen
    const libro = this.libros.find(l => l.isbn === libroId);
    const usuario = this.usuarios.find(u => u.id === usuarioId);
    if (libro && usuario && libro.disponible) {
      const prestamo = new Prestamo(libro, usuario);
      this.prestamos.push(prestamo);
      usuario.tomarPrestado(libro);
      return prestamo;
   }
    return null; 
  };
  // Método tradicional con callback
  buscarPrestamosPorUsuario(usuarioId, callback) { //Busca todos los préstamos realizados por un usuario específico 
    const resultados = this.prestamos.filter(p => p.usuario.id === usuarioId); //
    callback(resultados);
  }

  //funcion flecha con reduce
  calcularMultasPendientes = () => { //Suma todas las multas pendientes de los préstamos
    return this.prestamos.reduce((total, p) => total + (p.multa || 0), 0);
  };


}