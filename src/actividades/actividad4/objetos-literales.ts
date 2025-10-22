// Fase 1
console.log('\n\n--- Crear un objeto ---\n\n');
const student = {
  name: 'Ana',
  age: 20,
  active: true,
  major: 'Software Engineering',
};
console.log('Student:', student);

// Fase 2
console.log('\n\n--- Acceso, actualización y propiedades inexistentes ---\n\n');
// Acceso
console.log(student.name); // dot access
console.log(student['major']); // bracket access

// Modificación
student.age = 21; // update

// Tratar con propiedades inexistentes
console.log(student); // undefined

// Encadenamiento opcional + nullish coalescing
console.log(student);

// Fase 3
console.log('\n\n--- Métodos y this ---\n\n');
const course = {
  title: 'JS/TS Basics',
  enrolled: 25,
  add(n : number) { this.enrolled += n; },
  summary() { return `${this.title} (${this.enrolled} enrolled)`; }
};
course.add(5);
console.log(course.summary());

// Fase 4
console.log('\n\n--- Atajos y propiedades computadas ---\n\n');
const name = 'Jalil';
const group = 'IS-301';

// Shorthand: Creates an object { name: 'Jalil', group: 'IS-301' }
const profile = { name, group }; 
console.log(profile);

// Propiedad computada
const fieldKey = 'average';
const record = { [fieldKey]: 89, status: 'regular' }; // The property will be named 'average'
console.log(record);

// Fase 5
console.log('\n\n--- Copias superficiales y fusión (spread) ---\n\n');
const base = { x: 1, nested: { z: 2 } };

// Copia superficial
const shallowCopy = { ...base, x: 9 };
console.log('shallowCopy:', shallowCopy);

// Fusión
const preferences = { theme: 'dark' };
const user = { id: 7, name: 'Ana' };
const userProfile = { ...user, ...preferences }; // Merges user and preferences
console.log('userProfile:', userProfile);

// Warning: shared references
shallowCopy.nested.z = 100;
console.log(base.nested.z); // This will also be 100

// Fase 6
console.log('\n\n--- Arreglos de objetos + render en DOM ---\n\n');
// Crear un arreglo de objetos
const students = [
  { name: 'Ana', progress: 85, topic: 'Objetos' },
  { name: 'Luis', progress: 91, topic: 'Framework' },
  { name: 'Mia', progress: 72, topic: 'Destructuracion' },
];

// Render en DOM
const listHTML = `
  <section>
    <h2>Estudiantes</h2>
    <ul>
      ${students.map(s => `<li>${s.name} (${s.topic}) - ${s.progress}%</li>`).join('')}
    </ul>
  </section>
`;

// Exportar
export function rendeListHTML() {
  return listHTML;
}