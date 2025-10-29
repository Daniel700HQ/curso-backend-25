/*import { createServer } from 'http';

const users = [
  { id: 1, name: 'Ana', email: 'ana@mail.com' },
  { id: 2, name: 'Luis', email: 'luis@mail.com' },
  { id: 3, name: 'Carla', email: 'carla@mail.com' },
];

const server = createServer((req, res) => {
  const { method, url } = req;
  if (method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Node Intro! Visit /users to get a JSON list.');
    return;
  }

  if (method === 'GET' && url === '/users') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users, null, 2));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('❌ 404 - Route not found');
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log();
});*/

/*

import { createServer } from "http";
const users = [
  { id: 1, name: 'Ana', email: 'ana@mail.com' },
  { id: 2, name: 'Luis', email: 'luis@mail.com' },
  { id: 3, name: 'Carla', email: 'carla@mail.com' },
];

const server = createServer((req, res) => {
    /*const { method,url } = req;

    const method = req.method;
    const url = req.url;

    if (method === 'GET' && url === '/') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end('Welcome to node1');
        return;
    }

    if (method === 'GET' && url === '/users') {
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(users, null, 2));
        return;
    }

    res.writeHead(404, {'Content-Type' : 'text/plain'});
    res.end(' 404 - error');
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`servidor en http://localhost:${PORT}`);
});*/


import { createServer } from "http";
import { readFile } from "fs";

const users = [
  { id: 1, name: "Ana", email: "ana@mail.com" },
  { id: 2, name: "Luis", email: "luis@mail.com" },
  { id: 3, name: "Carla", email: "carla@mail.com" },
];

const server = createServer((req, res) => {
  const method = req.method;
  const url = req.url;

  if (method === "GET" && url === "/") {
    readFile("./package.json", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Error interno al cargar el archivo HTML");
        return;
      }
      res.writeHead(200, { "Content-Type": "image/jpg; charset=utf-8" });
      res.end(data);
    });
    return;

    reaf
  }

  if (method === "GET" && url === "/users") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users, null, 2));
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404 - Ruta no encontrada");
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
