import { Animal } from "./Animal";
import { Dono } from "./Dono";

export class Cachorro extends Animal {
  raca: string;
  vacinado: boolean;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    porte: string,
    raca: string,
    vacinado: boolean,
    dono: Dono
  ) {
    super(nome, idade, peso, "cachorro", porte, dono);
    this.raca = raca;
    this.vacinado = vacinado;
  }

  override getCategoriaVacina(): string {
    return super.getCategoriaVacina() + (this.vacinado ? "-reforco" : "-primaria");
  }

  override imprimirFicha(): void {
    super.imprimirFicha();
    console.log("Raça   : " + this.raca);
    console.log("Vacina : " + (this.vacinado ? "Em dia" : "Pendente"));
  }
}