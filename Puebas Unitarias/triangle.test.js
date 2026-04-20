const { clasificarTriangulo } = require('./triangle');

describe('clasificarTriangulo', () => {
  test('clasifica un triángulo equilátero válido', () => {
    // Arrange
    const a = 3;
    const b = 3;
    const c = 3;
    const esperado = 'Equilátero';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un isósceles con lados iguales en a y b', () => {
    // Arrange
    const a = 5;
    const b = 5;
    const c = 3;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un isósceles con lados iguales en a y c', () => {
    // Arrange
    const a = 5;
    const b = 3;
    const c = 5;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un isósceles con lados iguales en b y c', () => {
    // Arrange
    const a = 3;
    const b = 5;
    const c = 5;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un escaleno válido', () => {
    // Arrange
    const a = 4;
    const b = 5;
    const c = 6;
    const esperado = 'Escaleno';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('rechaza lados que no forman triángulo', () => {
    // Arrange
    const a = 1;
    const b = 2;
    const c = 3;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('rechaza la permutación donde a es igual a b + c', () => {
    // Arrange
    const a = 4;
    const b = 2;
    const c = 2;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('rechaza la permutación donde b es igual a a + c', () => {
    // Arrange
    const a = 2;
    const b = 4;
    const c = 2;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('rechaza la permutación donde c es igual a a + b', () => {
    // Arrange
    const a = 2;
    const b = 2;
    const c = 4;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('rechaza cuando un lado es apenas mayor que la suma de los otros dos en a', () => {
    // Arrange
    const a = 5;
    const b = 2;
    const c = 2;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('rechaza cuando un lado es apenas mayor que la suma de los otros dos en b', () => {
    // Arrange
    const a = 2;
    const b = 5;
    const c = 2;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('rechaza cuando un lado es apenas mayor que la suma de los otros dos en c', () => {
    // Arrange
    const a = 2;
    const b = 2;
    const c = 5;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('No es un triángulo');
  });

  test('acepta cuando un lado es apenas menor que la suma de los otros dos en a', () => {
    // Arrange
    const a = 3;
    const b = 2;
    const c = 2;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('acepta cuando un lado es apenas menor que la suma de los otros dos en b', () => {
    // Arrange
    const a = 2;
    const b = 3;
    const c = 2;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('acepta cuando un lado es apenas menor que la suma de los otros dos en c', () => {
    // Arrange
    const a = 2;
    const b = 2;
    const c = 3;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('rechaza lado con longitud 0', () => {
    // Arrange
    const a = 0;
    const b = 4;
    const c = 5;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('Longitudes no válidas');
  });

  test('rechaza lado negativo', () => {
    // Arrange
    const a = -1;
    const b = 4;
    const c = 5;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('Longitudes no válidas');
  });

  test('rechaza lados de punto flotante', () => {
    // Arrange
    const a = 2.5;
    const b = 2.5;
    const c = 2.5;

    // Act
    const accion = () => clasificarTriangulo(a, b, c);

    // Assert
    expect(accion).toThrow('Los lados deben ser enteros');
  });

  test('rechaza cuando faltan parámetros', () => {
    // Arrange
    const a = 3;
    const b = 3;

    // Act
    const accion = () => clasificarTriangulo(a, b);

    // Assert
    expect(accion).toThrow('Se requieren exactamente 3 parámetros');
  });

  test('rechaza cuando sobran parámetros', () => {
    // Arrange
    const valores = [3, 3, 3, 3];

    // Act
    const accion = () => clasificarTriangulo(...valores);

    // Assert
    expect(accion).toThrow('Se requieren exactamente 3 parámetros');
  });

  test('clasifica un isósceles casi equilátero', () => {
    // Arrange
    const a = 100;
    const b = 100;
    const c = 99;
    const esperado = 'Isósceles';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un escaleno casi isósceles', () => {
    // Arrange
    const a = 100;
    const b = 99;
    const c = 98;
    const esperado = 'Escaleno';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un triángulo muy pequeño', () => {
    // Arrange
    const a = 1;
    const b = 1;
    const c = 1;
    const esperado = 'Equilátero';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica un triángulo muy grande', () => {
    // Arrange
    const a = 1000000;
    const b = 1000000;
    const c = 1000000;
    const esperado = 'Equilátero';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica combinación largo-corto en orden 1', () => {
    // Arrange
    const a = 999999;
    const b = 500000;
    const c = 500001;
    const esperado = 'Escaleno';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica combinación largo-corto en orden 2', () => {
    // Arrange
    const a = 500000;
    const b = 999999;
    const c = 500001;
    const esperado = 'Escaleno';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });

  test('clasifica combinación largo-corto en order 3', () => {
    // Arrange
    const a = 500000;
    const b = 500001;
    const c = 999999;
    const esperado = 'Escaleno';

    // Act
    const resultado = clasificarTriangulo(a, b, c);

    // Assert
    expect(resultado).toBe(esperado);
  });
});