// Ej. 27: añade 500 incidencias de prueba a db.json  ->  npm run seed
import { readFileSync, writeFileSync } from 'node:fs';
const db = JSON.parse(readFileSync('db.json', 'utf8'));
const cats = ['Hardware', 'Software', 'Red'];
const prios = ['Baja', 'Media', 'Alta'];
const base = Math.max(0, ...db.incidencias.map(i => i.id)) + 1;
for (let i = 0; i < 500; i++) {
  db.incidencias.push({
    id: base + i, titulo: `Incidencia de prueba ${base + i}`, descripcion: 'Generada automáticamente',
    categoria: cats[i % 3], estado: i % 4 === 0 ? 'cerrada' : 'abierta', prioridad: prios[i % 3],
    aula: `Aula ${100 + (i % 30)}`, votos: i % 7, destacada: false, tecnicoId: (i % 3) + 1, adjunto: null
  });
}
writeFileSync('db.json', JSON.stringify(db, null, 2));
console.log(`db.json ahora tiene ${db.incidencias.length} incidencias`);
