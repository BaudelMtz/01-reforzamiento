//Fase 1
// 1. Crear un objeto denominado person
const person = {
    name: 'Tony Start',
    age: 42,
    key: 'Ironman'
};

// 2. Desestructurar person
const { name, age, key } = person;

// Imprime el valor de las propiedades
console.log(name, age, key);

// Imprime las propiedades como un nuevo objeto
console.log({ name, age, key });

// 3. Usar alias como nombre para almacenar el valor de las propiedades.
const { name: nameHero, age: ageHero, key: keyHero } = person;

console.log({ nameHero, ageHero, keyHero });

// Fase 2
// 4. Crear una interface denominada Hero
interface Hero {
  name: string;
  age: number;
  key: string;
  rank?: string;
}

// 5. Crear una función denominada useContext
const useContext = (hero: Hero) => {
  const { name, age, key, rank } = hero;
  return {
    keyName: key,
    user: {
      name: name,
      age: age,
    },
    rank: rank
  }
}

const contextOld = useContext(person);
console.log(contextOld);

// 6. Mejora de la función useContext
const useContext2 = ({ name, age, key, rank }: Hero) => {
  return {
    keyName: key,
    user: {
      name,
      age
    },
    rank
  };
};

// 7. Invocar la función useContext
const context = useContext2(person);

// 8. Desestructurar el objeto obtenido
const { keyName, user, rank } = context;

console.log({ keyName, user, rank });

// 9. Desestructura el objeto user y cambia los nombres de las propiedades por alias.
const { name: nameH, age: ageH } = user;

console.log({ keyName, nameH, ageH, rank });