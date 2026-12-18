const ListaEnlazada = require('../v0.1/lista-enlazada');

class CatalogoRecursivo {
  constructor(categorias) {
    this.categorias = categorias;
  }

  mostrar(categorias, nivel) {
    const categoriasActuales = categorias || this.categorias;
    const nivelActual = nivel || 0;

    for (let i = 0; i < categoriasActuales.length; i++) {
      const categoria = categoriasActuales[i];
      const sangria = '  '.repeat(nivelActual);

      console.log(sangria + '- ' + categoria.nombre);

      if (categoria.productos) {
        for (let j = 0; j < categoria.productos.length; j++) {
          console.log(sangria + '  * ' + categoria.productos[j]);
        }
      }

      if (categoria.subcategorias && categoria.subcategorias.length > 0) {
        this.mostrar(categoria.subcategorias, nivelActual + 1);
      }
    }
  }
}

class OperacionesRecursivasLista {
  constructor(lista) {
    this.lista = lista;
  }

  contar(nodo, nivel) {
    const nodoActual = nodo === undefined ? this.lista.cabeza : nodo;
    const nivelActual = nivel || 0;
    const sangria = '  '.repeat(nivelActual);

    console.log(sangria + 'contar(' + (nodoActual === null ? 'null' : nodoActual.valor) + ')');

    // El nodo nulo es el caso base: desde allí comienza el retorno.
    if (nodoActual === null) {
      console.log(sangria + 'retorna 0');
      return 0;
    }

    const resultado = 1 + this.contar(nodoActual.siguiente, nivelActual + 1);
    console.log(sangria + 'retorna ' + resultado);
    return resultado;
  }

  buscar(valor, nodo, nivel) {
    const nodoActual = nodo === undefined ? this.lista.cabeza : nodo;
    const nivelActual = nivel || 0;
    const sangria = '  '.repeat(nivelActual);

    console.log(sangria + 'buscar(' + valor + ', '
      + (nodoActual === null ? 'null' : nodoActual.valor) + ')');

    if (nodoActual === null) {
      console.log(sangria + 'retorna false');
      return false;
    }

    if (nodoActual.valor === valor) {
      console.log(sangria + 'retorna true');
      return true;
    }

    const encontrado = this.buscar(valor, nodoActual.siguiente, nivelActual + 1);
    console.log(sangria + 'retorna ' + encontrado);
    return encontrado;
  }

  convertirAArreglo(nodo, nivel, resultado) {
    const nodoActual = nodo === undefined ? this.lista.cabeza : nodo;
    const nivelActual = nivel || 0;
    const valores = resultado || [];
    const sangria = '  '.repeat(nivelActual);

    console.log(sangria + 'convertirAArreglo('
      + (nodoActual === null ? 'null' : nodoActual.valor) + ')');

    if (nodoActual === null) {
      console.log(sangria + 'retorna [' + valores.join(', ') + ']');
      return valores;
    }

    valores.push(nodoActual.valor);
    const resultadoFinal = this.convertirAArreglo(
      nodoActual.siguiente,
      nivelActual + 1,
      valores
    );
    console.log(sangria + 'retorna [' + resultadoFinal.join(', ') + ']');
    return resultadoFinal;
  }
}

module.exports = {
  CatalogoRecursivo: CatalogoRecursivo,
  OperacionesRecursivasLista: OperacionesRecursivasLista
};

if (require.main === module) {
  const catalogo = new CatalogoRecursivo([
    {
      nombre: 'Alimentos',
      productos: ['Croquetas', 'Premios'],
      subcategorias: [
        {
          nombre: 'Para perros',
          productos: ['Croquetas de pollo'],
          subcategorias: []
        }
      ]
    },
    {
      nombre: 'Juguetes',
      productos: ['Pelota'],
      subcategorias: []
    }
  ]);

  console.log('Catálogo:');
  catalogo.mostrar();

  const lista = new ListaEnlazada();
  lista.agregarAlFinal('Luna');
  lista.agregarAlFinal('Milo');
  lista.agregarAlFinal('Nina');

  const operaciones = new OperacionesRecursivasLista(lista);
  console.log('\nTraza de conteo:');
  console.log('Cantidad:', operaciones.contar());
  console.log('\nTraza de búsqueda:');
  console.log('¿Está Milo?', operaciones.buscar('Milo'));
  console.log('\nTraza de conversión a arreglo:');
  console.log('Valores:', operaciones.convertirAArreglo());
}
