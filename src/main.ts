//  Importaciones y Configuraciones Iniciales
import './style.css';

// Prácticas de conceptos básicos de TypeScript
// import './practicas/Reglas de Re-declaración e inicialización ';
// import './practicas/Hoisting y TDZ (Temporal Dead Zone)';
// import './practicas/Reasignación vs mutación (muy importante) ';
// import './practicas/Bucles y cierres (closures)';
// import './practicas/Alcance (scope)';

//Actividad 3: Template Strings y HTML
// import { renderFase4TemplateHtml1, templateHtmlReporte } from './actividades/actividad3/01-template-html';
// document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
//     <div>
//       <h1>Actividad 3: Template Strings y HTML</h1>
//       <section>
//         <h2>Fase 4: Tarjeta de Alumno</h2>
//         ${renderFase4TemplateHtml1()}
//       </section>
//       <section>
//         <h2>Fase 6: Reporte del Curso</h2>
//         ${templateHtmlReporte}
//       </section>
//   </div>  
// `;

// //Actividad 4: Objetos Literales
// import './actividades/actividad4/objetos-literales';
// import { rendeListHTML } from './actividades/actividad4/objetos-literales';
// document.querySelector<HTMLDivElement>('#app')!.innerHTML =`
//   <div>
//     ${ rendeListHTML() }
//   </div>`;

// //Acividad 5: Interfaces
// import './actividades/actividad5/interfaces';
// import { formatStudent, findCourseById, courses, computeWorkload } from './actividades/actividad5/interfaces';
// const curse = findCourseById(courses, 'C001');
// const hours = computeWorkload(courses);
// document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
//     <div>
//       <h1>Actividad 5: Interfaces</h1>
//       <section>
//         <h2>Fase 4: Formateo de Estudiante</h2>
//         <p>${formatStudent({ id: 'S005', name: 'David', progress: 88 })}</p>
//       </section>
//       <section>
//         <h2>Fase 6: Reporte del Curso</h2>
//         <p>Curso: ${curse ? curse.title : 'No encontrado'}</p>
//         <p>Carga de trabajo total: ${hours} horas</p>
//       </section>  
//   </div>  
// `;

// // Actividad 6: arreglos
//import './actividades/actividad6/arrays';

// // Actividad 7: funciones
//import './actividades/actividad7/functions';

// // Actividad 8: Desestructuración
//import './actividades/actividad8/destructuracion';

// // Actividad 9: Arreglos y desestructuración
// import './actividades/actividad9/arrays-desestructuracion';

// // Actividad 10: Interfaces y Números
//  import './actividades/actividad10/interfaces-nums';
//  import { getHeroeByID, getHeroeByOwner } from './actividades/actividad10/heroes.data';

// Invocar y mostrar resultados en consola
//  console.log('Heroe por ID 2:', getHeroeByID(2));
//  console.log("Heroe por Owner 'Marvel':", getHeroeByOwner('Marvel'));

// // Actividad 11: Promesas
// import './actividades/actividad11/promises';

// // Actividad 12: Fetch API
 import './actividades/actividad12/fetchAPI';

