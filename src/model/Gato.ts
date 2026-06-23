import { Animal } from "./Animal";

export class Gato extends Animal {
  private _ehCastrado: boolean;
  private _pelagem: string;

  public getEhCastrado(): boolean{
    return this._ehCastrado;
  }

  public getPelagem(): string{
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
    super(nome, idade, peso, "gato", "pequeno", nomeDono, telefoneDono, cpfDono);
    this._ehCastrado = ehCastrado;
    this._pelagem = pelagem;
  }
}
