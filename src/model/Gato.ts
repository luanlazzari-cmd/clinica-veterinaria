import { Animal } from "./Animal";
import { Dono } from "./Dono";

export class Gato extends Animal {
  ehCastrado: boolean;
  pelagem: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    ehCastrado: boolean,
    pelagem: string,
    dono: Dono
  ) {
    super(nome, idade, peso, "gato", "pequeno", dono);
    this.ehCastrado = ehCastrado;
    this.pelagem = pelagem;
  }
}