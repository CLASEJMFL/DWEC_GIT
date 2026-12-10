Ejercicio 4: Fetch, Cancelación y Concurrencia
Archivo: apellido1_apellido2_nombre_ejercicio4.js
Fetch local y control HTTP: Al pulsar #btn-cargar-tickets , ejecuta una función asíncrona
( async/await ) que solicite 'tickets.json' . Comprueba if (!respuesta.ok) lanzando un error
con el código HTTP. Informa en #log-red mientras la descarga esté pendiente; al completarse, limpia
el aviso, pinta la lista y guarda en localStorage .
Cancelación con AbortController: Emplea un AbortController pasando su signal al fetch() . Al
pulsar #btn-abortar-tickets , cancela la petición en curso con abort() y captura en el catch el
error AbortError para mostrar un aviso controlado en #log-red .
Redundancia con Promise.any: Al pulsar #btn-servidor-rapido , ejecuta Promise.any() con 3
promesas simulando nodos espejo: 1) una promesa que rechace inmediatamente con new
Error('Nodo Europa caído') , 2) una promesa con setTimeout de 900 ms que resuelva con
'Conectado a Nodo América (900ms)' , y 3) una promesa con setTimeout de 400 ms que
resuelva con 'Conectado a Nodo Asia (400ms)' . Muestra en #log-red la respuesta del primer
servidor disponible (y captura AggregateError en caso de fallo total).