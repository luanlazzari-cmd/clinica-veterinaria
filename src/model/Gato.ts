import { Animal } from "./Animal";
import { EspecieAnimal, PorteAnimal } from "../types/enums";

export class Gato extends Animal {
  ehCastrado: boolean;
  pelagem: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    ehCastrado: boolean,
    pelagem: string,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string,
    porte: PorteAnimal = PorteAnimal.PEQUENO
  ) {
    super(nome, idade, peso, EspecieAnimal.GATO, porte, nomeDono, telefoneDono, cpfDono);
    this.ehCastrado = ehCastrado;
    this.pelagem = pelagem;
  }
}