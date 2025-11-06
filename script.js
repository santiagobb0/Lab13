const ejercicios = {
  estructurasDeDatos: {
    doblarNumeros: () => {
      const cantidad = parseInt(prompt("¿Cuántos números vas a ingresar?"));
      const numeros = [];
      for (let i = 0; i < cantidad; i++) {
        numeros.push(parseFloat(prompt(`Número ${i + 1}:`)));
      }
      const resultado = numeros.map(n => n * 2);
      console.log('Original:', numeros);
      console.log('Doblados:', resultado);
      return resultado;
    },

    filtrarT: () => {
      const cantidad = parseInt(prompt("¿Cuántos números vas a ingresar?"));
      const numeros = [];
      for (let i = 0; i < cantidad; i++) {
        numeros.push(parseFloat(prompt(`Número ${i + 1}:`)));
      }
      const resultado = numeros
        .filter(n => n >= 0)
        .map(n => n ** 2)
        .reduce((a, b) => a + b, 0);
      console.log("Suma de cuadrados de positivos:", resultado);
      return resultado;
    },

    reordenar: () => {
      const oracion = prompt("Ingresa una oración con palabras separadas por espacios:");
      const resultado = oracion
        .split(" ")
        .map(p => p.toUpperCase())
        .sort();
      console.log("Palabras ordenadas:", resultado);
      return resultado;
    },

    crearNombres: () => {
      const cantidad = parseInt(prompt("¿Cuántos nombres vas a ingresar?"));
      const nombres = [];
      for (let i = 0; i < cantidad; i++) {
        nombres.push(prompt(`Nombre ${i + 1}:`));
      }
      const setNombres = new Set(nombres);
      console.log("Nombres sin duplicados:", Array.from(setNombres));
      return setNombres;
    },

    tieneDobles: () => {
      const cantidad = parseInt(prompt("¿Cuántos elementos vas a ingresar?"));
      const arr = [];
      for (let i = 0; i < cantidad; i++) {
        arr.push(prompt(`Elemento ${i + 1}:`));
      }
      const tieneDup = new Set(arr).size !== arr.length;
      console.log(`¿Tiene duplicados?: ${tieneDup}`);
      return tieneDup;
    },

    calcularCompras: () => {
      const numProductos = parseInt(prompt("¿Cuántos productos tiene tu lista?"));
      const precios = new Map();
      for (let i = 0; i < numProductos; i++) {
        const producto = prompt(`Producto ${i + 1}:`);
        const precio = parseFloat(prompt(`Precio de ${producto}:`));
        precios.set(producto, precio);
      }
      let total = 0;
      for (let precio of precios.values()) {
        total += precio;
      }
      console.log("Precio total:", total.toFixed(2));
      return total;
    },

 contarPalabras() {
  const texto = prompt("Ingresa una frase o texto:");
  if (!texto) {
    alert("Vacio");
    return;
  }
  const palabras = texto
    .toLowerCase().split(" ").filter(p => p.trim() !== "");
  const mapa = new Map();
  for (const palabra of palabras) {
    mapa.set(palabra, (mapa.get(palabra) || 0) + 1);
  }
  let resultado = "Conteo de palabras:\n";
  for (const [palabra, cantidad] of mapa.entries()) {
    resultado += `${palabra} => ${cantidad}\n`;
  }
  alert(resultado);
  return mapa;
},

   invertir: () => {
  const cantidad = parseInt(prompt("¿Cuántos pares vas a ingresar?"));
  const original = new Map();

  for (let i = 0; i < cantidad; i++) {
    const clave = prompt(`Clave ${i + 1}:`);
    const valor = prompt(`Valor ${i + 1}:`);
    original.set(clave, valor);
  }

  const invertido = new Map();
  for (let [clave, valor] of original) {
    invertido.set(valor, clave);
  }
  let resultado = "Mapa invertido:\n";
  for (let [clave, valor] of invertido) {
    resultado += `${clave} => ${valor}\n`;
  }
  alert(resultado);
  return invertido;
},
  },
   crearAuto: () => {
      const marca = prompt("Marca del auto:");
      const modelo = prompt("Modelo del auto:");
      const año = parseInt(prompt("Año del auto:"));
      
      const auto = {
        marca,
        modelo,
        año,
        constructor() {
          return `Auto: ${this.marca} ${this.modelo} (${this.año})`;
        }
      };
      
      console.log(auto.constructor());
      return auto;
    },

    contarLetras: () => {
      const texto = prompt("Ingresa un texto:");
      const conteo = {};
      for (const letra of texto.toLowerCase()) {
        if (letra.match(/[a-záéíóúñ]/i)) { // solo letras
          conteo[letra] = (conteo[letra] || 0) + 1;
        }
      }
      console.log("Conteo de letras:", conteo);
      return conteo;
    },

    combinar: () => {
      const tiendaA = {};
      const tiendaB = {};

      const numA = parseInt(prompt("¿Cuántos productos tiene la tienda A?"));
      for (let i = 0; i < numA; i++) {
        const producto = prompt(`Producto A${i + 1}:`);
        const precio = parseFloat(prompt(`Precio de ${producto} en tienda A:`));
        tiendaA[producto] = precio;
      }

      const numB = parseInt(prompt("¿Cuántos productos tiene la tienda B?"));
      for (let i = 0; i < numB; i++) {
        const producto = prompt(`Producto B${i + 1}:`);
        const precio = parseFloat(prompt(`Precio de ${producto} en tienda B:`));
        tiendaB[producto] = precio;
      }

      const combinado = {};
      for (const producto in tiendaA) {
        combinado[producto] = tiendaA[producto].toFixed(2);
      }

      for (const producto in tiendaB) {
        if (combinado[producto]) {
          combinado[producto] = Math.min(
            parseFloat(combinado[producto]),
            tiendaB[producto]
          ).toFixed(2);
        } else {
          combinado[producto] = tiendaB[producto].toFixed(2);
        }
      }

      console.log("Catálogo combinado:", combinado);
      return combinado;
    },

    gestionarGente: () => {
      const cantidad = parseInt(prompt("¿Cuántos empleados vas a ingresar?"));
      const empleados = [];

      for (let i = 0; i < cantidad; i++) {
        const id = i + 1;
        const nombre = prompt(`Nombre del empleado ${id}:`);
        const area = prompt(`Área de ${nombre}:`);
        const salario = parseFloat(prompt(`Salario de ${nombre}:`));
        empleados.push({ id, nombre, area, salario });
      }
      const mapaAreas = new Map();

      for (const emp of empleados) {
        if (!mapaAreas.has(emp.area)) {
          mapaAreas.set(emp.area, { empleados: [], salarios: [] });
        }
        const datos = mapaAreas.get(emp.area);
        datos.empleados.push(emp.nombre);
        datos.salarios.push(emp.salario);
      }
      const resultado = {};
      for (const [area, datos] of mapaAreas) {
        const promedio =
          datos.salarios.reduce((a, b) => a + b, 0) / datos.salarios.length;
        resultado[area] = {
          empleados: datos.empleados,
          promedio: Math.round(promedio * 100) / 100,
        };
      }
      console.log("Resumen de empleados por área:", resultado);
      return resultado;
    },
};

document.getElementById("btnEjecutar").addEventListener("click", () => {
  const opcion = document.getElementById("menu").value;
  const salida = document.getElementById("resultado");

  if (!opcion) {
    salida.textContent = "Por favor selecciona un ejercicio.";
    return;
  }
  const ejecutar = ejercicios.estructurasDeDatos[opcion] || ejercicios[opcion];

  if (ejecutar) {
    const resultado = ejecutar();
    salida.textContent = typeof resultado === "object"
      ? JSON.stringify(resultado, null, 2)
      : resultado;
  } else {
    salida.textContent = "Ejercicio no encontrado.";
  }
});