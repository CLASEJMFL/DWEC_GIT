Ejercicio 2: Manipulación del DOM, Eventos y RegEx
Archivo: apellido1_apellido2_nombre_ejercicio2.js
Validación lógica de formulario: Selecciona las expresiones regulares correctas del banco y asígnalas
a const PATRONES = { matricula, vin, tarifa } . Matrícula exige 4 dígitos, guion y 3
consonantes mayúsculas; Bastidor exige 17 caracteres alfanuméricos válidos (sin I, O, Q); y Tarifa
exige parte entera numérica, punto decimal y exactamente 2 decimales. Intercepta el submit de

#form-vehiculo con e.preventDefault() , evalúa con .test() , aplica .input-mal o .input-
bien a cada input y escribe o limpia el aviso en su etiqueta <small> .

Renderizado optimizado sin reflows: Crea renderizarFlota(listaVehiculos) para generar
tarjetas <article class="card"> dentro de #contenedor-flota utilizando
createDocumentFragment() o createElement() para realizar una única inserción en el DOM
(prohibido concatenar innerHTML += en bucle). Asigna la clase bateria-baja si bateria < 20 o
bateria-ok en caso contrario, añade inactivo si disponible es false , e incluye el botón:
<button class="btn-toggle" data-mat="${v.matricula}">Cambiar Estado</button> .
Delegación de eventos y conteo con .reduce(): Registra un único evento click en el contenedor
padre #contenedor-flota usando e.target.closest('.btn-toggle') para alternar la propiedad
booleana disponible del vehículo en el array, mutar su clase visual inactivo y actualizar el
contador #contador-operativos calculando con .reduce() cuántos vehículos tienen disponible
=== true .