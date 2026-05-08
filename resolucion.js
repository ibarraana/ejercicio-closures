function crearArticuloInventario(id, nombre, stockInicial) {

  // VALIDACIONES

  if (typeof id !== 'string' || id.trim() === '') {
    throw new Error("El ID del artículo es obligatorio y debe ser un string.");
  }

  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error("El nombre del artículo es obligatorio y debe ser un string.");
  }

  if (
    typeof stockInicial !== 'number' ||
    stockInicial < 0 ||
    !Number.isInteger(stockInicial)
  ) {
    throw new Error("El stock inicial debe ser un número entero no negativo.");
  }

  // VARIABLES PRIVADAS (CLOSURE)

  let stock = stockInicial;

  let ultimaActualizacion = Date.now();

  // OBJETO QUE DEVUELVE LA FUNCION

  return {

    obtenerStock: function () {
      return `Artículo: ${nombre} (ID: ${id}), Stock: ${stock}`;
    },

    agregarStock: function (cantidad) {

      if (
        typeof cantidad !== 'number' ||
        cantidad <= 0 ||
        !Number.isInteger(cantidad)
      ) {
        console.warn("La cantidad a añadir debe ser un número entero positivo.");
        return false;
      }

      stock += cantidad;

      ultimaActualizacion = Date.now();

      console.log(
        `${cantidad} unidades añadidas. Nuevo stock de ${nombre}: ${stock}`
      );

      return true;
    },

    removerStock: function (cantidad) {

      if (
        typeof cantidad !== 'number' ||
        cantidad <= 0 ||
        !Number.isInteger(cantidad)
      ) {
        console.warn("La cantidad a remover debe ser un número entero positivo.");
        return false;
      }

      if (cantidad > stock) {

        console.error(
          `No se puede remover ${cantidad} unidades de ${nombre}. Stock insuficiente: ${stock}`
        );

        return false;
      }

      stock -= cantidad;

      ultimaActualizacion = Date.now();

      console.log(
        `${cantidad} unidades removidas. Nuevo stock de ${nombre}: ${stock}`
      );

      return true;
    },

    obtenerUltimaActualizacion: function () {
      return ultimaActualizacion;
    }

  };

}


// ======================
// PRUEBAS
// ======================

try {

  const articulo1 = crearArticuloInventario(
    'ART-001',
    'Laptop Modelo X',
    10
  );

  console.log(articulo1.obtenerStock());

  articulo1.agregarStock(5);

  articulo1.removerStock(2);

  console.log(articulo1.obtenerStock());

  console.log(
    "Última actualización:",
    new Date(
      articulo1.obtenerUltimaActualizacion()
    ).toLocaleTimeString()
  );

  articulo1.removerStock(15);

  articulo1.agregarStock(0.5);

  console.log(articulo1.stock);

} catch (e) {

  console.error(
    "Error al crear/operar artículo:",
    e.message
  );

}