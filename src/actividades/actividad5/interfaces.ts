/* Fase 1 */
console.log('\n\n--- Fase 1. Modelado basico con interfaces ---\n\n');

//Modelado de la inteface Student
export interface Student {
    readonly id: string;
    name : string;
    email?: string;
    progress: number;
}

// Modelado de la integace Course
export interface Course {
    readonly id: string;
    title: string;
    units: number;
}

const student1: Student = {
    id: 'S001',
    name: 'Ana',
    progress: 85,
};

console.log(student1);


/* Fase 2 */
console.log('\n\n--- Fase 2. Inmutabilidad y colecciones legibles ---\n\n');

// Modelado de la inteface Enrollment
export interface Enrollment {
    readonly studentId: string;
    readonly courseId: string;
    status: 'active' | 'completed' | 'dropped';
}

const e2: Enrollment = { studentId: 'x', courseId: 'y', status: 'active' };

// Emplea readonly y ReadonlyArray para inmutabilidad
export const students: ReadonlyArray<Student> = [
    { id: 'S001', name: 'Ana', progress: 85 },
    { id: 'S002', name: 'Jalil', progress: 92 },
    { id: 'S003', name: 'Pedro', progress: 58 },
];

export const courses: ReadonlyArray<Course> = [
    { id: 'C001', title: 'TypeScript Basics', units: 5 },
    { id: 'C002', title: 'Advanced TypeScript', units: 7 },
];


/* Fase 3 */
console.log('\n\n--- Fase 3. Composicion: extends y segrecación de intefaces ---\n\n');

// Interface pequeña y cohesionadas; extiende cuando haga sentido.
export interface WithTiemstamp {
    readonly createdAt: Date;
    readonly updatedAt: Date;
}

export interface EnrolledStudent extends Student, WithTiemstamp {
    courseId: string;
}

const stdnt2: EnrolledStudent = {
    id: 'S004',
    name: 'Lucia',
    progress: 78,
    courseId: 'C001',
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2023-02-20'),
};

console.log(stdnt2);

/* Fase 4 */

export function formatStudent(s: Student): string {
    const p = Math.max(0, Math.min(100, s.progress)); // Clamp progress between 0 and 100
    return `${s.name} - ${p}%`;
}

// Parte 2

export function findCourseById(
    list: ReadonlyArray<Course>, id: string): Course | undefined {
    return list.find(c => c.id === id);
}

// Parte 3 
export function computeWorkload(list: ReadonlyArray<Course>): number {
    return list.reduce((acc, c) => acc + c.units, 0);
}


