Ejercicio 2: DOM, Eventos y Selección de RegEx
Archivo: apellido1_apellido2_nombre_ejercicio2.js
Validación de formulario: Asigna la expresión regular correcta del banco a cada propiedad en const
VALIDACIONES = { codigo, ip, hora } . Código exige el prefijo literal INC- seguido de 3 dígitos;
IP exige 4 bloques numéricos separados por puntos; y Hora exige formato 24 horas válido ( 00:00 a
23:59 ). Intercepta el submit de #form-ticket con e.preventDefault() , marca los inputs con
.err-border o .ok-border y lista los errores detectados en #errores-form .
Renderizado sin reflows: Crea dibujarCola(arrayTickets) para insertar elementos <li> dentro
de #lista-tickets mediante createDocumentFragment() o createElement() en una única
operación sobre el DOM (prohibido usar innerHTML += en bucle). Aplica las clases prio-critica ,
prio-alta , prio-media o prio-baja según la prioridad, añade ticket-cerrado si resuelto

=== true e incorpora el botón: <button class="btn-cerrar" data-
cod="${t.codigo}">Cerrar</button> .

Delegación de eventos y cálculo con .reduce(): Registra un único evento click en #lista-tickets
usando e.target.closest('.btn-cerrar') para marcar el ticket como resuelto en el array, añadir
la clase ticket-cerrado al <li> y actualizar #coste-pendiente sumando con .reduce()
exclusivamente el coste de los tickets abiertos ( !resuelto ).