import { Animal, Porte } from "./Animal";

export class Cachorro extends Animal {
  private _raca: string;
  private _vacinado: boolean;

  public get raca(): string {
    return this._raca;
  }

  public get vacinado(): boolean {
    return this._vacinado;
  }
  public set vacinado(value: boolean) {
    this._vacinado = value;
  }

  constructor(
    nome: string,
    idade: number,
    peso: number,
    porte: Porte,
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

  override getCategoriaVacina(): string {
    return super.getCategoriaVacina() + (this.vacinado ? "-reforco" : "-primaria");
  }

  override imprimirFicha(): void {
    super.imprimirFicha();
    console.log("Raça   : " + this.raca);
    console.log("Vacina : " + (this.vacinado ? "Em dia" : "Pendente"));
  }
}
