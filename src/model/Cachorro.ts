import { Animal, Especie, Porte } from "./Animal";

export class Cachorro extends Animal {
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
    super(nome, idade, peso, Especie.Cachorro, porte, nomeDono, telefoneDono, cpfDono);
    this._raca = raca;
    this._vacinado = vacinado;
  }

  private readonly _raca: string;
  private readonly _vacinado: boolean;

  get raca(): string {
    return this._raca;
  }

  get vacinado(): boolean {
    return this._vacinado;
  }

  override getCategoriaVacina(): string {
    let categoria = "V10-grande";

    if (this.porte === Porte.Pequeno) {
      categoria = "V8-pequeno";
    } else if (this.porte === Porte.Medio) {
      categoria = "V8-medio";
    }

    return categoria + (this._vacinado ? "-reforco" : "-primaria");
  }

  override imprimirFicha(): void {
    super.imprimirFicha();
    console.log("Raça   : " + this._raca);
    console.log("Vacina : " + (this._vacinado ? "Em dia" : "Pendente"));
  }
}
