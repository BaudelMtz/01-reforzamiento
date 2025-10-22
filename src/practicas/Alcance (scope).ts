{
    const a = 1;   // solo aquí
    console.log(a); // use 'a' so it's read
    var c = 3;     // ¡sale del bloque!

    console.log(typeof a); // defined here
}

console.log(typeof (globalThis as any).b); // safe check for possibly-undeclared global
console.log(c);        // 3  ← var “escapa” del bloque