/*
import { writeFileSync, readFile } from 'fs';
import { join } from 'path';

const filePath = join(process.cwd(), 'users.json');
console.log('Ruta del archivo:', filePath);

const users = [
  { id: 1, name: 'Ana', email: 'ana@mail.com' },
  { id: 2, name: 'Luis', email: 'luis@mail.com' },
  { id: 3, name: 'Carla', email: 'carla@mail.com' },
];


writeFileSync(filePath, JSON.stringify(users, null, 2));
console.log(`✅ Archivo users.json creado en:\n${filePath}`);

readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('❌ Error al leer el archivo:', err);
    return;
  }

  const parsedUsers = JSON.parse(data);
  console.log('📂 Contenido leído desde el archivo:', parsedUsers);
});

*/


import { writeFileSync, readFile } from 'fs';
import { join } from 'path';

const workingPath = join(process.cwd());
console.log(workingPath);
console.log(workingPath);
console.log(workingPath);
console.log(workingPath);
console.log(workingPath);
console.log(workingPath);

const filePath = join(workingPath, 'users.json');
console.log('Ruta del archivo:', filePath);
console.log('Ruta del archivo:', filePath);
console.log('Ruta del archivo:', filePath);
console.log('Ruta del archivo:', filePath);
console.log('Ruta del archivo:', filePath);

const users = [
  { id: 1, name: 'Ana', email: 'ana@mail.com' },
  { id: 2, name: 'Luis', email: 'luis@mail.com' },
  { id: 3, name: 'Carla', email: 'carla@mail.com' },
];


writeFileSync(filePath, JSON.stringify(users, null, 2));
console.log(`✅ Archivo users.json creado en:\n${filePath}`);
console.log(`✅ Archivo users.json creado en:\n${filePath}`);
console.log(`✅ Archivo users.json creado en:\n${filePath}`);
console.log(`✅ Archivo users.json creado en:\n${filePath}`);
console.log(`✅ Archivo users.json creado en:\n${filePath}`);

readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('❌ Error al leer el archivo:', err);
    return;
  }

  const parsedUsers = JSON.parse(data);
  console.log('📂 Contenido leído desde el archivo:', parsedUsers);
  console.log('📂 Contenido leído desde el archivo:', parsedUsers);
  console.log('📂 Contenido leído desde el archivo:', parsedUsers);
  console.log('📂 Contenido leído desde el archivo:', parsedUsers);
});