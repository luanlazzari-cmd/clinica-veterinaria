import { EspecieAnimal, PorteAnimal } from "../types/enums";

export class Animal {
  nome: string;
  idade: number;
  peso: number;
  especie: EspecieAnimal;
  porte: PorteAnimal;
  nomeDono: string;
  telefoneDono: string;
  cpfDono: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: EspecieAnimal,
    porte: PorteAnimal,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string
  ) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.especie = especie;
    this.porte = porte;
    this.nomeDono = nomeDono;
    this.telefoneDono = telefoneDono;
    this.cpfDono = cpfDono;
  }

  getCategoriaVacina(): string {
    if (this.especie === EspecieAnimal.CACHORRO) {
      if (this.porte === PorteAnimal.PEQUENO) return "V8-pequeno";
      if (this.porte === PorteAnimal.MEDIO) return "V8-medio";
      return "V10-grande";
    } else if (this.especie === EspecieAnimal.GATO) {
      return "V4-felino";
    }

    return "";
  }
}