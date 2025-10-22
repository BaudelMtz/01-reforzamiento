// Fase 1
// 1. Crear un array
const characterNames = ['Leonel Messi', 'Cristiano Ronaldo', 'Neimar Jr.'];

// 2. Obtener datos por medio de desestructuración
const [data1, data2, data3] = characterNames;

// Imprimimos el resultado para verificar
console.log({ data1, data2, data3 });

// 3. Obtener el dato de una sola propiedad
const [,, neimar] = characterNames;

console.log({ neimar });

//Fase 2
// 1. Crear la función
const returnsArrayFn = () => {
  return ['ABC', 123] as const; // Usamos `as const` para una tipificación estricta
};

// 2. Recuperar datos por invocación a la función
const [letters, numbers] = returnsArrayFn();

console.log(letters, numbers);

// Fase 3
// 1. Tarea: Implementar la función useState
// Usamos un tipo genérico <T> para que la función sea más flexible y pueda
// manejar cualquier tipo de valor, no solo strings.
const useState = <T>(initialValue: T) => {
    let value = initialValue;

    // La función anónima que se encarga de imprimir el nuevo valor
    const setValue = (newValue: T) => {
        console.log(newValue);
    };

    // Retornamos un arreglo (tupla) con el valor inicial y la función.
    // Usamos `as const` para que TypeScript infiera una tupla y no un simple arreglo,
    // lo cual permite que la desestructuración sea más precisa.
    return [value, setValue] as const;
};

// Ejemplo de uso esperado:
const [name, setName] = useState('Roberto carlos');
console.log(name); // Debería imprimir: Roberto carlos

setName('Ronaldiño Gaucho'); // Debería imprimir: Ronaldiño Gaucho
