
const inventarioLibros = [
  {
    disponible: true
    titulo: "WarHammer inicios",
    autor: "un man hay 2",
  },
  {
    disponible: false
    titulo: "WarHammer la caída de Orus",
    autor: "un man hay",
  },
  {
    disponible: false
    titulo: "Warhammer descendiente",
    autor: "otro man hay",
  }
];
inventarioLibros.push({
    disponible: true
  titulo: "Warhammer Vermintide Libro2",
  autor: "otro man más diferente a los manes de antes",
  
});
const librosDisponibles = inventarioLibros.filter(
  libro => libro.disponible === true
);
const { titulo, autor } = librosDisponibles[0];

console.log(`Como fan de Warhammer40k le recomendamos el libro "${titulo}", escrito por ${autor}.`);
