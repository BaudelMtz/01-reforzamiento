// 1. Definimos el array de números
const miArray: number[] = [1, 2, 3, 4, 5, 6];

//2. Imprmimos el array
for (const myNumber of miArray) {
    console.log(myNumber, 'algo de texto');
}

//3. Agregamos datos al final del array
miArray.push(7);
miArray.push(8);

// 4. Imprimimos el array actualizado
console.log(miArray);

// 5. Creamos nuevo array usando spread
const miArray2 = [...miArray];

console.log(miArray2);

// 6. Agregamos nuevos datos al miArray2
miArray2.push(9);
miArray2.push(10);
miArray2.push(11);

console.log(miArray, miArray2);

// 7. Declaracion y tipado basico

// 1A) Dos formas equivalentes de tipar arreglos:
const numbersA: number[] = [1, 2, 3];      // Tipo de dato Numerico
const numbersB: Array<number> = [4, 5, 6]; // Tipo de dato Array numérico

// 1B) Arreglo de strings y mixtos con unión (opcional):
const tags: string[] = ['frontend', 'typescript'];      // Tipo string
const mixed: Array<number | string> = [1, 'two', 3]; // Permite datos tipo string y numericos

// - Evita any: tipa siempre el arreglo
console.log(numbersA, numbersB, tags, mixed);

// 8. Patrón inmutable: crea NUEVOS arreglos
const base: ReadonlyArray<number> = [10, 20, 25, 40, 50, 5, 30];

// toSorted requiere target moderno; usa copia + sort para asegurar compatibilidad:
const sortedCopy = [...base].sort((a, b) => a - b); // Crea una copia ordenada de menor a mayor.
const addedCopy = [...base, 40]; // Crea una copia de base y agrega el 40.
const filtered = base.filter(n => n > 15); // Crea una copia filtrada con numeros mayores a 15.

// Imprime los resultados:
console.log('base:', base,
    'sortedCopy:', sortedCopy,
    'addedCopy:', addedCopy,
    'filtered:', filtered);
