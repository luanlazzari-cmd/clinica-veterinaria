import { Animal } from "./Animal";

export class Cachorro extends Animal {
  private _raca: string;
  private _vacinado: boolean;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    porte: string,
    raca: string,
    vacinado: boolean,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string
  ) {
    super(nome, idade, peso, "cachorro", porte, nomeDono, telefoneDono, cpfDono);
    this._raca = raca;
    this._vacinado = vacinado;
  }

  get raca(): string {
    return this._raca;
  }

  get vacinado(): boolean {
    return this._vacinado;
  }

  override getCategoriaVacina(): string {
    return super.getCategoriaVacina() + (this._vacinado ? "-reforco" : "-primaria");
  }

  override imprimirFicha(): void {
    super.imprimirFicha();
    console.log("Raça   : " + this._raca);
    console.log("Vacina : " + (this._vacinado ? "Em dia" : "Pendente"));
  }
}
