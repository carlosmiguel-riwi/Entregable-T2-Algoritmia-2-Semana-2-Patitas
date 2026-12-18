const assert = require('assert');
const Nodo = require('./nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  tamano() {
    return this.cantidad;
  }

  agregarAlInicio(valor) {
    const nuevoNodo = new Nodo(valor);
    nuevoNodo.siguiente = this.cabeza;
    this.cabeza = nuevoNodo;

    if (this.cola === null) {
      this.cola = nuevoNodo;
    }

    this.cantidad++;
  }

  agregarAlFinal(valor) {
    const nuevoNodo = new Nodo(valor);

    if (this.cola === null) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.cantidad++;
  }

  buscar(valor) {
    let nodoActual = this.cabeza;

    while (nodoActual !== null) {
      if (nodoActual.valor === valor) {
        return nodoActual;
      }

      nodoActual = nodoActual.siguiente;
    }

    return null;
  }

  eliminar(valor) {
    let nodoActual = this.cabeza;
    let nodoAnterior = null;

    while (nodoActual !== null) {
      if (nodoActual.valor === valor) {
        if (nodoAnterior === null) {
          this.cabeza = nodoActual.siguiente;
        } else {
          nodoAnterior.siguiente = nodoActual.siguiente;
        }

        if (nodoActual === this.cola) {
          this.cola = nodoAnterior;
        }

        this.cantidad--;

        if (this.cabeza === null) {
          this.cola = null;
        }

        return true;
      }

      nodoAnterior = nodoActual;
      nodoActual = nodoActual.siguiente;
    }

    return false;
  }

  toArray() {
    const valores = [];
    let nodoActual = this.cabeza;

    while (nodoActual !== null) {
      valores.push(nodoActual.valor);
      nodoActual = nodoActual.siguiente;
    }

    return valores;
  }
}

function probarListaEnlazada() {
  const lista = new ListaEnlazada();

  // La lista vacía permite buscar y eliminar sin fallar.
  assert.strictEqual(lista.estaVacia(), true);
  assert.strictEqual(lista.tamano(), 0);
  assert.strictEqual(lista.buscar('Luna'), null);
  assert.strictEqual(lista.eliminar('Luna'), false);

  // Las inserciones en una lista vacía actualizan cabeza y cola.
  lista.agregarAlFinal('Luna');
  assert.deepStrictEqual(lista.toArray(), ['Luna']);
  assert.strictEqual(lista.buscar('Luna').valor, 'Luna');
  lista.agregarAlInicio('Milo');
  lista.agregarAlFinal('Nina');
  assert.deepStrictEqual(lista.toArray(), ['Milo', 'Luna', 'Nina']);
  assert.strictEqual(lista.tamano(), 3);

  // Se elimina la primera coincidencia, incluso cuando hay repetidos.
  lista.agregarAlFinal('Luna');
  assert.strictEqual(lista.eliminar('Luna'), true);
  assert.deepStrictEqual(lista.toArray(), ['Milo', 'Nina', 'Luna']);

  // Eliminar cabeza, cola y único elemento mantiene la lista consistente.
  assert.strictEqual(lista.eliminar('Milo'), true);
  assert.strictEqual(lista.eliminar('Luna'), true);
  assert.deepStrictEqual(lista.toArray(), ['Nina']);
  assert.strictEqual(lista.eliminar('Nina'), true);
  assert.strictEqual(lista.estaVacia(), true);
  assert.strictEqual(lista.tamano(), 0);

  lista.agregarAlFinal('Sol');
  assert.deepStrictEqual(lista.toArray(), ['Sol']);
  assert.strictEqual(lista.eliminar('No existe'), false);
  assert.strictEqual(lista.tamano(), 1);

  console.log('Todas las pruebas de ListaEnlazada pasaron.');
}

module.exports = ListaEnlazada;

if (require.main === module) {
  probarListaEnlazada();
}
