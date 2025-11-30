export class Prestamo {
  constructor(libro, usuario) {
    //Propiedades
    this.libro = libro;                // Instancia de Libro
    this.usuario = usuario;            // Instancia de Usuario
    this.fechaPrestamo = new Date();  // Fecha en que se realizó el préstamo
    this.fechaDevolucion = null;      // Fecha en que se devolvió el libro
    this.multa = 0;                   // Multa acumulada por retraso
  }

  // Método tradicional para registrar la devolución del libro
  registrarDevolucion() {
    this.fechaDevolucion = new Date();  // Fecha actual como fecha de devolución
    this.libro.devolver();              // Llama al método devolver del libro, poniendo el libro como disponible
    this.multa = this.calcularMulta();  // Calcula la multa si hay retraso
  }

  // Método flecha para calcular la multa por retraso
  calcularMulta = () => {
    if (!this.fechaDevolucion) return 0;       // Si no se ha devuelto, no hay multa, si hay devolución, se hace lo que sigue
    const dias = this._diasTranscurridos();    // Calcula los días transcurridos desde el préstamo
    const retraso = dias - 15;                // Considera 15 días como período de préstamo sin multa
    return retraso > 0 ? retraso * 2 : 0;     // Multa de $2 por día de retraso
  };

  // Método tradicional privado para calcular días entre prestamo y devolución
  _diasTranscurridos() {
    const msPorDia = 1000 * 60 * 60 * 24;
    const tiempo = this.fechaDevolucion - this.fechaPrestamo;
    return Math.floor(tiempo / msPorDia);
  }

  // Método con funcion flecha interna para dar los detalles del préstamo
  infoPrestamo() {
    const resumen = () => {
        //Devolver un string con la información del préstamo
      return `Libro: ${this.libro.titulo}, Usuario: ${this.usuario.nombre}, Multa: $${this.multa}`;
    };
    return resumen();
  }
}