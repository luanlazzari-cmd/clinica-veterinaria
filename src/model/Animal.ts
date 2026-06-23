type Especie = "cachorro" | "gato" | "passaro" | "reptil";
type Porte = "pequeno" | "medio" | "grande";

import { Dono } from "./Dono";

export class Animal {
  nome: string;
  idade: number;
  peso: number;
  especie: string;
  porte: string;
  dono: Dono;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    especie: string,
    porte: string,
    dono: Dono
  ) {
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.especie = especie;
    this.porte = porte;
    this.dono = dono;
  }

  getCategoriaVacina(): string {
    if (this.especie === "cachorro") {
      if (this.porte === "pequeno") return "V8-pequeno";
      if (this.porte === "medio") return "V8-medio";
      return "V10-grande";
    } else if (this.especie === "gato") {
      return "V4-felino";
    }

    return "";
  }

  imprimirFicha(): void {
    console.log("========== FICHA DO ANIMAL ==========");
    console.log("Nome   : " + this.nome);
    console.log("Espécie: " + this.especie);
    console.log("Porte  : " + this.porte);
    console.log("Peso   : " + this.peso + " kg");
    console.log("Idade  : " + this.idade + " anos");
    console.log(
      "Dono   : " +
        this.dono.nome +
        " | CPF: " +
        this.dono.cpf +
        " | Tel: " +
        this.dono.telefone
    );
    console.log("=====================================");
  }
}