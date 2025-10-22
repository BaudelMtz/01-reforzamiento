// Fase 1
// 1. Definir function
function greet(name: string): string {
    return `Hola, ${name}!`;
}

// 2. Mandar a llamar a function e imprime
const message = greet('Messi');

console.log(message);

// Fase 2
// 3. Definir nueva function
const greet2 = (name: string): string => {
    return `Hola, ${name}!`;
}

// 4. Manadar a llamar a function greet22
const message2 = greet2('Neymar');

console.log(message, message2);

// 5. Tarea: Convierte la siguiente funcion a una funcion de arrow function
function getUser(){
    return {
        uid: 'ABC123',
        username: 'El_Papi1502'
    }
}

const user = getUser();
console.log(user);

// Respuesta:
const getUser2 = () => {
    return {
        uid: 'ABC123',
        username: 'El_Papi1502'
    }
}

// 7. Mandar a llamar a la funcion getUser
const user2 = getUser2();
console.log(user2);

//Fase3
const getStudent = () => ({
    uid: 'ABC123',
    username: 'El_Papi1502'
})

const student = getStudent();
console.log(student);

// Fase 4
const myNumber: number[] = [1, 2, 3, 4, 5];
myNumber.forEach((value) => {
    console.log({ value });
});

// Fase5
function greet3(name: string, title?: string): string {
    return title ? `Hola, ${title} ${name}!` : `Hola, ${name}!`;
}

function padLeft(text: string, count: number = 2, char: string = ' '): string {
    return char.repeat(count) + text;
}

function average(...values: number[]): number {
    return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
}

type FormatOpts = { upper?: boolean; trim?: boolean; prefix?: string };

function formatText(text: string, { upper = false, trim = true, prefix = '' }: FormatOpts): string {
    const cleaned = trim ? text.trim() : text;
    const core = upper ? cleaned.toUpperCase() : cleaned;
    return `${prefix}${core}`;
}

console.log(greet3('Ana'), greet3('Ana', 'Dr.'));
console.log(padLeft('TS', 3, '-'), average(10, 20, 30));
console.log(formatText(' hello', { upper: true, prefix: '>' }));