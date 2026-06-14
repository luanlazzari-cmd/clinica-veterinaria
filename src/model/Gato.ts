import { Animal, Porte } from "./Animal";

export class Gato extends Animal {
  private _ehCastrado: boolean;
  private _pelagem: string;
  
  public get ehCastrado(): boolean {
    return this._ehCastrado;
  }
  public set ehCastrado(value: boolean) {
    this._ehCastrado = value;
  }
  
  public get pelagem(): string {
    return this._pelagem;
  }

  constructor(
    nome: string,
    idade: number,
    peso: number,
    ehCastrado: boolean,
    pelagem: string,
    nomeDono: string,
    telefoneDono: string,
    cpfDono: string
  ) {
    const portePadrao: Porte = "pequeno"

    super(nome, idade, peso, "gato", portePadrao, nomeDono, telefoneDono, cpfDono);
    this._ehCastrado = ehCastrado;
    this._pelagem = pelagem;
  }
}
