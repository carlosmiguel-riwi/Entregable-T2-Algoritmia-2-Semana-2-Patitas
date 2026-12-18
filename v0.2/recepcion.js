class Recepcion {
  constructor() {
    this.turnosNormales = [];
    this.turnosUrgentes = [];
    this.atendidos = [];
    this.historial = [];
    this.rehacerHistorial = [];
    this.siguienteNumero = 1;
  }

  registrarTurno(nombre, esUrgente) {
    if (typeof nombre !== 'string' || nombre.trim() === '') {
      throw new Error('El nombre del paciente no puede estar vacío.');
    }

    this.historial.push(this.crearEstado());
    this.rehacerHistorial = [];

    const turno = {
      numero: this.siguienteNumero,
      nombre: nombre.trim(),
      urgente: esUrgente === true,
      llegada: Date.now()
    };

    this.siguienteNumero++;

    if (turno.urgente) {
      this.turnosUrgentes.push(turno);
    } else {
      this.turnosNormales.push(turno);
    }

    return turno;
  }

  atenderSiguiente() {
    if (this.turnosUrgentes.length === 0 && this.turnosNormales.length === 0) {
      return null;
    }

    this.historial.push(this.crearEstado());
    this.rehacerHistorial = [];

    let turno;

    // Las urgencias conservan su orden y pasan antes que los turnos normales.
    if (this.turnosUrgentes.length > 0) {
      turno = this.turnosUrgentes.shift();
    } else {
      turno = this.turnosNormales.shift();
    }

    const atendido = {
      numero: turno.numero,
      nombre: turno.nombre,
      urgente: turno.urgente,
      esperaMinutos: (Date.now() - turno.llegada) / 60000
    };

    this.atendidos.push(atendido);
    return atendido;
  }

  deshacer() {
    if (this.historial.length === 0) {
      return false;
    }

    this.rehacerHistorial.push(this.crearEstado());
    this.restaurarEstado(this.historial.pop());
    return true;
  }

  rehacer() {
    if (this.rehacerHistorial.length === 0) {
      return false;
    }

    this.historial.push(this.crearEstado());
    this.restaurarEstado(this.rehacerHistorial.pop());
    return true;
  }

  generarReporte() {
    const esperas = [];
    let sumaEsperas = 0;
    let esperaMinima = null;
    let esperaMaxima = null;

    for (let i = 0; i < this.atendidos.length; i++) {
      const atendido = this.atendidos[i];
      esperas.push({
        numero: atendido.numero,
        nombre: atendido.nombre,
        esperaMinutos: Number(atendido.esperaMinutos.toFixed(2))
      });
      sumaEsperas += atendido.esperaMinutos;

      if (esperaMinima === null || atendido.esperaMinutos < esperaMinima) {
        esperaMinima = atendido.esperaMinutos;
      }

      if (esperaMaxima === null || atendido.esperaMinutos > esperaMaxima) {
        esperaMaxima = atendido.esperaMinutos;
      }
    }

    return {
      cantidadAtendidos: this.atendidos.length,
      esperaPromedioMinutos: this.atendidos.length === 0
        ? 0
        : Number((sumaEsperas / this.atendidos.length).toFixed(2)),
      esperaMinimaMinutos: esperaMinima === null
        ? 0
        : Number(esperaMinima.toFixed(2)),
      esperaMaximaMinutos: esperaMaxima === null
        ? 0
        : Number(esperaMaxima.toFixed(2)),
      esperas: esperas
    };
  }

  crearEstado() {
    return {
      turnosNormales: this.turnosNormales.slice(),
      turnosUrgentes: this.turnosUrgentes.slice(),
      atendidos: this.atendidos.slice(),
      siguienteNumero: this.siguienteNumero
    };
  }

  restaurarEstado(estado) {
    // El historial conserva copias de las colas para deshacer y rehacer cambios.
    this.turnosNormales = estado.turnosNormales;
    this.turnosUrgentes = estado.turnosUrgentes;
    this.atendidos = estado.atendidos;
    this.siguienteNumero = estado.siguienteNumero;
  }
}

module.exports = Recepcion;

if (require.main === module) {
  const recepcion = new Recepcion();

  recepcion.registrarTurno('Luna', false);
  recepcion.registrarTurno('Milo', false);
  recepcion.registrarTurno('Nina', true);

  console.log('Atención inicial:', recepcion.atenderSiguiente());
  console.log('Deshacer atención:', recepcion.deshacer());
  console.log('Rehacer atención:', recepcion.rehacer());
  console.log('Reporte de espera:', recepcion.generarReporte());
}
