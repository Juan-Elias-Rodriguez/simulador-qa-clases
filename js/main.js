// ===== Simulador de Ejecución QA (v5: clases y objetos) =====
// Ahora cada caso de prueba es un OBJETO creado con una clase.

// Constantes globales
const NOMBRE_APP = "Simulador de Ejecución QA";
const MINIMO_RELEASE = 90;   // % para aprobar el release
const MINIMO_REVISION = 70;  // % para pedir revisión
const MINIMO_CASOS = 1;      // la suite nunca se queda vacía


// ==================== 1. CLASE ====================

// Clase que modela un caso de prueba (la "fábrica" de objetos)
class CasoDePrueba {
  // Propiedades: id, nombre, modulo, prioridad (+ estado y ejecuciones)
  constructor(id, nombre, modulo, prioridad) {
    this.id = id;
    this.nombre = nombre;
    this.modulo = modulo;
    this.prioridad = prioridad;
    this.estado = "Pendiente";
    this.ejecuciones = 0;
  }

  // Método que modifica el estado del objeto: guarda el resultado y suma una ejecución
  registrarResultado(resultado) {
    this.estado = resultado;
    this.ejecuciones++;
  }

  // Método que informa sobre el estado del objeto
  describir() {
    return "#" + this.id + " " + this.nombre + " | Módulo: " + this.modulo +
      " | Prioridad: " + this.prioridad + " | Estado: " + this.estado +
      " | Ejecuciones: " + this.ejecuciones;
  }
}


// ==================== 2. OBJETOS Y ARRAY ====================

// Instancias creadas con new, guardadas en constantes
const caso1 = new CasoDePrueba(1, "Login con datos válidos", "Login", "Alta");
const caso2 = new CasoDePrueba(2, "Login con contraseña incorrecta", "Login", "Alta");
const caso3 = new CasoDePrueba(3, "Registro de usuario nuevo", "Registro", "Media");
const caso4 = new CasoDePrueba(4, "Recuperar contraseña", "Cuenta", "Media");
const caso5 = new CasoDePrueba(5, "Agregar producto al carrito", "Carrito", "Baja");

// La suite es un array de objetos
const casosDePrueba = [caso1, caso2, caso3, caso4, caso5];

// Próximo id disponible para los casos que se agreguen
let proximoId = casosDePrueba.length + 1;


// ==================== 3. ENTRADA DE DATOS ====================

// Pide un texto y no deja avanzar si está vacío
function pedirTexto(mensaje) {
  let texto;
  do {
    texto = prompt(mensaje);
    if (texto === null || texto.trim() === "") {
      alert("Este dato no puede quedar vacío.");
    }
  } while (texto === null || texto.trim() === "");
  return texto.trim();
}

// Pide un número entero dentro de un rango
function pedirNumero(mensaje, minimo, maximo) {
  let numero;
  do {
    numero = parseInt(prompt(mensaje + " (" + minimo + " a " + maximo + ")"));
    if (isNaN(numero) || numero < minimo || numero > maximo) {
      alert("Ingresá un número válido entre " + minimo + " y " + maximo + ".");
    }
  } while (isNaN(numero) || numero < minimo || numero > maximo);
  return numero;
}

// Pide una letra que esté entre las opciones válidas
function pedirOpcion(mensaje, opcionesValidas) {
  let opcion = "";
  let esValida = false;
  do {
    const respuesta = prompt(mensaje);
    opcion = "";
    if (respuesta !== null) {
      opcion = respuesta.trim().toUpperCase();
    }
    esValida = opcion.length === 1 && opcionesValidas.includes(opcion);
    if (!esValida) {
      alert("Opción inválida. Probá de nuevo.");
    }
  } while (!esValida);
  return opcion;
}

// Devuelve un array solo con los nombres de los casos (para buscar y validar repetidos)
const obtenerNombres = (lista) => lista.map((caso) => caso.nombre);

// Pide el nombre de un caso NUEVO: no deja repetir uno que ya está en la suite
function pedirNombreNuevo(mensaje, lista) {
  let nombre;
  do {
    nombre = pedirTexto(mensaje);
    if (obtenerNombres(lista).includes(nombre)) {
      alert("Ese caso ya está en la suite. Escribí otro.");
    }
  } while (obtenerNombres(lista).includes(nombre));
  return nombre;
}

// Pide los datos de un caso nuevo y devuelve el objeto creado con new
function crearCaso(mensaje, lista) {
  const nombre = pedirNombreNuevo(mensaje, lista);
  const modulo = pedirTexto("¿A qué módulo pertenece \"" + nombre + "\"? (ej: Login, Carrito)");
  const letra = pedirOpcion("Prioridad de \"" + nombre + "\": A = Alta | M = Media | B = Baja", "AMB");
  let prioridad = "Baja";
  if (letra === "A") {
    prioridad = "Alta";
  } else if (letra === "M") {
    prioridad = "Media";
  }
  const nuevo = new CasoDePrueba(proximoId, nombre, modulo, prioridad);
  proximoId++;
  return nuevo;
}


// ==================== 4. PROCESAMIENTO ====================

// Función flecha: calcula un porcentaje
const calcularPorcentaje = (parte, total) => (parte / total) * 100;

// Función expresada: decide el veredicto según el porcentaje
const obtenerVeredicto = function (porcentaje, bloqueados) {
  if (porcentaje >= MINIMO_RELEASE && bloqueados === 0) {
    return "✅ Listo para release";
  } else if (porcentaje >= MINIMO_REVISION) {
    return "⚠️ Requiere revisión antes del release";
  } else {
    return "❌ No apto: reportar los bugs al equipo de desarrollo";
  }
};


// ==================== 5. SALIDA DE RESULTADOS ====================

// Recorre el array con for...of y muestra cada objeto con su método describir()
function listarCasos(lista, titulo) {
  console.log("--- " + titulo + " ---");
  for (const caso of lista) {
    console.log(caso.describir());
  }
  console.log("Total: " + lista.length + " casos");
}

// Función flecha: muestra el resultado de un caso en la consola
const mostrarResultado = (caso) =>
  console.log("Caso " + caso.id + " (" + caso.nombre + "): " + caso.estado);

// Arma el resumen del ciclo y lo muestra
function mostrarResumen(tester, numeroCiclo, total, aprobados, fallidos, bloqueados) {
  const porcentaje = calcularPorcentaje(aprobados, total);
  const veredicto = obtenerVeredicto(porcentaje, bloqueados);

  const resumen = "Ciclo " + numeroCiclo + " | Tester: " + tester +
    "\nCasos ejecutados: " + total +
    "\nAprobados: " + aprobados +
    " | Fallidos: " + fallidos +
    " | Bloqueados: " + bloqueados +
    "\nPorcentaje de aprobación: " + porcentaje.toFixed(1) + "%" +
    "\nVeredicto: " + veredicto;

  console.log("--- Resumen del ciclo " + numeroCiclo + " ---");
  console.log(resumen);
  alert(resumen);
}


// ==================== 6. ARMADO DE LA SUITE (MÉTODOS DE ARRAY) ====================

// push agrega un objeto al final, unshift lo agrega al inicio
function agregarCasos(lista) {
  const nuevoAlFinal = crearCaso("Agregá un caso NUEVO al final de la suite:", lista);
  lista.push(nuevoAlFinal);
  console.log("Agregado al final (push): " + nuevoAlFinal.describir());

  const prioritario = crearCaso("Agregá un caso PRIORITARIO (entra al principio de la suite):", lista);
  lista.unshift(prioritario);
  console.log("Agregado al inicio (unshift): " + prioritario.describir());
}

// pop elimina el último objeto y lo guardamos en una variable para mostrarlo
function quitarUltimoCaso(lista) {
  if (lista.length > MINIMO_CASOS) {
    const eliminado = lista.pop();
    console.log("Se ha eliminado el elemento: " + eliminado.nombre);
    alert("Se ha eliminado el elemento: " + eliminado.nombre);
  } else {
    console.log("No se elimina nada: la suite no puede tener menos de " + MINIMO_CASOS + " casos.");
  }
}

// includes dice si existe, indexOf dice dónde está (sobre el array de nombres)
function buscarCaso(lista) {
  const buscado = pedirTexto("¿Qué caso querés buscar en la suite?\n(escribilo igual que en la lista, respetando mayúsculas)");
  const nombres = obtenerNombres(lista);
  if (nombres.includes(buscado)) {
    const posicion = nombres.indexOf(buscado);
    console.log('✅ Encontrado en la posición ' + posicion + ": " + lista[posicion].describir());
    alert('✅ "' + buscado + '" está en la suite, en la posición ' + posicion);
  } else {
    console.log('❌ "' + buscado + '" no está en la suite');
    alert('❌ "' + buscado + '" no está en la suite');
  }
}

// splice reemplaza el objeto de una posición concreta por uno nuevo
function reemplazarCaso(lista) {
  const indice = pedirNumero("¿Qué posición querés reemplazar? (la primera es la 0)", 0, lista.length - 1);
  const anterior = lista[indice];
  const nuevo = crearCaso('Nuevo caso para reemplazar a "' + anterior.nombre + '":', lista);
  lista.splice(indice, 1, nuevo);
  console.log('Posición ' + indice + ': "' + anterior.nombre + '" se reemplazó por "' + nuevo.nombre + '"');
}


// ==================== 7. CICLO DE PRUEBAS ====================

// Ejecuta la suite: cada objeto guarda su resultado con registrarResultado()
function ejecutarCiclo(tester, numeroCiclo, lista) {
  // Variables locales: solo existen dentro de esta función
  let aprobados = 0;
  let fallidos = 0;
  let bloqueados = 0;
  let numero = 1;

  console.log("=== Ciclo " + numeroCiclo + " ===");

  for (const caso of lista) {
    const resultado = pedirOpcion("Caso " + numero + " de " + lista.length + ": " + caso.nombre +
      " (prioridad " + caso.prioridad + ")" +
      "\nResultado: A = Aprobado | F = Fallido | B = Bloqueado", "AFB");

    switch (resultado) {
      case "A":
        aprobados++;
        caso.registrarResultado("✅ Aprobado");
        break;
      case "F":
        fallidos++;
        caso.registrarResultado("❌ Fallido");
        break;
      case "B":
        bloqueados++;
        caso.registrarResultado("⛔ Bloqueado");
        break;
    }
    mostrarResultado(caso);
    numero++;
  }

  mostrarResumen(tester, numeroCiclo, lista.length, aprobados, fallidos, bloqueados);
}


// ==================== PROGRAMA PRINCIPAL ====================

console.log("=== " + NOMBRE_APP + " ===");

const tester = pedirTexto("¿Cómo te llamás?");
alert("¡Hola " + tester + "! Primero vamos a armar la suite de casos de prueba.");

// Armado de la suite: se modifica el array de objetos
listarCasos(casosDePrueba, "Suite inicial");
quitarUltimoCaso(casosDePrueba);
agregarCasos(casosDePrueba);
buscarCaso(casosDePrueba);
reemplazarCaso(casosDePrueba);
listarCasos(casosDePrueba, "Suite final");

// Ejecución: se pueden hacer varios ciclos sobre la misma suite
let numeroCiclo = 0;
let continuar = "";

do {
  numeroCiclo++;
  ejecutarCiclo(tester, numeroCiclo, casosDePrueba);
  continuar = pedirOpcion("¿Querés ejecutar la suite otra vez? (S/N)", "SN");
} while (continuar === "S");

listarCasos(casosDePrueba, "Estado final de la suite");
console.log("Fin de la sesión. Ciclos ejecutados: " + numeroCiclo);
alert("¡Gracias " + tester + "! Ejecutaste " + numeroCiclo + " ciclo(s) de pruebas.");
