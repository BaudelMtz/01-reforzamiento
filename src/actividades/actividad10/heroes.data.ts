// 1. Exportamos los tipos para poder usarlos en otros archivos si es necesario
export type Owner = "DC" | "Marvel";

export interface Hero {
  id: number;
  name: string;
  owner: Owner;
  power: string;
}

// 2. Exportamos el arreglo de héroes para que esté disponible
export const heroes: Hero[] = [
  {
    id: 1,
    name: "Batman",
    owner: "DC",
    power: "Wealth",
  },
  {
    id: 2,
    name: "Spiderman",
    owner: "Marvel",
    power: "Spider abilities",
  },
  {
    id: 3,
    name: "Superman",
    owner: "DC",
    power: "Super strength",
  },
  {
    id: 4,
    name: "Flash",
    owner: "DC",
    power: "Super speed",
  },
  {
    id: 5,
    name: "Wolverine",
    owner: "Marvel",
    power: "Regeneration",
  },
];

// 3. Creamos y exportamos las funciones para buscar héroes
export const getHeroeByID = (id: number): Hero | undefined => {
  return heroes.find((hero) => hero.id === id);
};

export const getHeroeByOwner = (owner: Owner): Hero[] => {
  return heroes.filter((hero) => hero.owner === owner);
};
