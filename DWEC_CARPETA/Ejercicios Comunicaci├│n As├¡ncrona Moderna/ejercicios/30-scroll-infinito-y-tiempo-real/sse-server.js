// Servidor mínimo para probar el Ej. 30B.  npm run sse
// Abre http://localhost:4000/emitir?id=1 para simular "otro técnico cierra la incidencia 1".
import http from 'node:http';
const clientes = new Set();
const cors = { 'Access-Control-Allow-Origin': 'http://localhost:5173' };
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost:4000');
  if (url.pathname === '/events') {
    res.writeHead(200, { ...cors, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write(': conectado\n\n');
    clientes.add(res);
    req.on('close', () => clientes.delete(res));
    return;
  }
  if (url.pathname === '/emitir') {
    const id = Number(url.searchParams.get('id') ?? 1);
    for (const c of clientes) c.write(`event: incidencia-cerrada\ndata: ${JSON.stringify({ id, tecnico: 'Marta' })}\n\n`);
    res.writeHead(200, cors); return res.end('enviado');
  }
  res.writeHead(404); res.end();
}).listen(4000, () => console.log('SSE en http://localhost:4000/events'));
