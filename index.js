const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let mascotas = [
  { id: 1, nombre: 'almendra', especie: 'Perro', edad: 3, adoptado: true },
  { id: 2, nombre: 'bigotes', especie: 'gato', edad:1, adoptado: false },
  {id: 3, nombre: 'max', especie: 'conejo', edad: 5, adoptado:true }
];

app.get('/mascotas', (req, res) => {
  res.json(mascotas);
});

app.get('/mascotas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const mascota = mascotas.find((m) => m.id === id);

  if (!mascota) {
    return res.status(404).json({ mensaje: 'Mascota no encontrada' });
  }

  res.json(mascota);
});

app.post('/mascotas', (req, res) => {
  const { nombre, especie, edad, adoptado } = req.body;

  if (!nombre || !especie || edad === undefined) {
    return res.status(400).json({ mensaje: 'Nombre, especie y edad son obligatorios' });
  }

  const nuevaMascota = {
    id: mascotas.length > 0 ? mascotas[mascotas.length - 1].id + 1 : 1,
    nombre,
    especie,
    edad,
    adoptado: adoptado ?? false
  };

  mascotas.push(nuevaMascota);
  res.status(201).json(nuevaMascota);
});

app.put('/mascotas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = mascotas.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: 'Mascota no encontrada' });
  }

  const { nombre, especie, edad, adoptado } = req.body;

  mascotas[index] = {
    id,
    nombre: nombre || mascotas[index].nombre,
    especie: especie || mascotas[index].especie,
    edad: edad !== undefined ? edad : mascotas[index].edad,
    adoptado: adoptado !== undefined ? adoptado : mascotas[index].adoptado
  };

  res.json(mascotas[index]);
});

app.delete('/mascotas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = mascotas.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: 'Mascota no encontrada' });
  }

  const mascotaEliminada = mascotas.splice(index, 1);
  res.json({
    mensaje: 'Mascota eliminada correctamente',
    mascota: mascotaEliminada[0]
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});