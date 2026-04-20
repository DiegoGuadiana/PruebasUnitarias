function clasificarTriangulo(a, b, c) {
  if (arguments.length !== 3) {
    throw new Error('Se requieren exactamente 3 parámetros');
  }

  if (![a, b, c].every(Number.isInteger)) {
    throw new Error('Los lados deben ser enteros');
  }

  if (a <= 0 || b <= 0 || c <= 0) {
    throw new Error('Longitudes no válidas');
  }

  if (a + b <= c || a + c <= b || b + c <= a) {
    throw new Error('No es un triángulo');
  }

  if (a === b && b === c) {
    return 'Equilátero';
  }

  if (a === b || a === c || b === c) {
    return 'Isósceles';
  }

  return 'Escaleno';
}

module.exports = { clasificarTriangulo };